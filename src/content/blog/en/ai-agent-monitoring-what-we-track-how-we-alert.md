---
title: "Did the agent finish the job? Test the receipt, not the reply"
description: "Run a small SQLite experiment to distinguish accepted requests from completed tasks, catch duplicate writes, and track outcomes that are still unknown."
pubDate: 2026-12-27
tags: ["monitoring", "ai-agent", "automation", "metrics", "alerts"]
author: "Kuoo Team"
lang: en
---

An agent gets a timeout while creating a ticket. Should it retry? If the write already committed, a second request could create another ticket. If the agent simply says “done,” it might leave the user with none. The first useful question is whether the ticket exists under the original request ID.

Here is a small experiment you can run without an API key. It tests the **outcome counter**, not a model. The rows are synthetic; no production success rates or customer incidents are being reported.

## Write the acceptance rule first

For this exercise a task requests exactly one ticket in a specified queue. A separate reader can check the final ticket list after the processing deadline. Count each original task once, including retries. An acknowledgement from the tool only says that it accepted the request.

| Task | Tool reply | Final observation | Outcome |
|---|---|---|---|
| A | accepted | One ticket in Support | Success |
| B | accepted | No ticket | Failure |
| C | timeout | One ticket in Support | Success |
| D | accepted | Two tickets in Support | Failure |
| E | accepted | One ticket in Billing instead | Failure |
| F | accepted | Reader unavailable | Unknown |

The difference between B and F matters. In B, a complete and authoritative read found nothing after the deadline. In F, the monitor could not read the result. Treating both as failures makes a monitoring outage look like an agent regression. Treating both as successes hides lost work.

## Reproduce the count with Python 3

Save the following as `ticket_check.py` and run `python3 ticket_check.py`. It uses only the standard library and an in-memory database. The list of replies is separate from the stored tickets so you can vary either side independently.

```python
import sqlite3
from collections import Counter

replies = dict.fromkeys('ABCDEF', 'accepted')
replies['C'] = 'timeout'
db = sqlite3.connect(':memory:')
db.execute('CREATE TABLE tickets (request_id TEXT, queue TEXT)')
db.executemany('INSERT INTO tickets VALUES (?, ?)', [
    ('A', 'Support'), ('C', 'Support'), ('D', 'Support'),
    ('D', 'Support'), ('E', 'Billing'),
])
db.commit()

def outcome(key, readable=True):
    if not readable:
        return 'unknown'
    rows = db.execute('SELECT queue FROM tickets WHERE request_id = ?',
                      (key,)).fetchall()
    return 'success' if rows == [('Support',)] else 'failure'

results = {k: outcome(k, k != 'F') for k in replies}
counts = Counter(results.values())
assert results == dict(A='success', B='failure', C='success',
                       D='failure', E='failure', F='unknown')
print('accepted', list(replies.values()).count('accepted'))
for name in ('success', 'failure', 'unknown'):
    print(name, counts[name])
```

Expected output:

```text
accepted 5
success 2
failure 3
unknown 1
```

There are five acknowledgements, but **only two verified successes**. Counting acknowledgements also misses C, a genuine success. The two counters answer different questions; subtracting one from the other does not tell you how many jobs were lost.

## Which number belongs on the dashboard?

- **Verified successes over all tasks:** 2/6. This is a lower bound, not an estimate of how the unread task turned out.
- **Observation coverage:** 5/6. The monitor could determine the outcome of five tasks.
- **Success among observed tasks:** 2/5. Do not extrapolate this to all traffic if hard tasks are also harder to verify.

If F eventually succeeds, the final fraction is 3/6. If it fails, it stays at 2/6. With the other five outcomes fixed, the range is therefore 33.3%–50%. This is a bound on missing outcomes in this batch, **not** a statistical confidence interval.

## Try to break the counter

Delete the second D row from the fixture. The assertion should fail because D now qualifies as a success. Change its expected result to `success` and check that the count rises to three. A check that only looked for *at least one* matching ticket would never notice the duplicate.

Next, change C's reply to `accepted` without touching the database. The acknowledgement count should increase to six, with no change in task outcomes. If your dashboard moves both numbers together, inspect whether the outcome metric is really independent of the transport response.

## Moving beyond the fixture

Keep a stable request ID across retries and use the destination's idempotency mechanism where supported. If a lookup is stale, paginated incompletely, or denied by permissions, don't treat an empty result as proof of absence. Keep the task pending until its deadline, then mark it unknown unless the destination can provide a conclusive result. Reconcile late receipts against the original ID rather than counting them as new tasks.

Alert separately on missing observations and on verified failures. A burst of unreadable receipts calls for checking the reader; a burst of duplicate tickets calls for checking retries. Store the request ID, outcome and reason code in the monitoring stream, not the ticket contents.

The SQLite example assumes immediate local visibility and a single queue rule. It does not simulate network timing, prove a remote service is idempotent, or measure answer quality. For a task such as drafting a good reply, define a review rubric instead of treating silence as agreement.
