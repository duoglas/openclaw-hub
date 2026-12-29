---
title: "Ten prompt rewrites with acceptance tests for one support ticket"
description: "Use a fictional support ticket to separate timing errors, unsupported claims and invalid JSON fields. Run a Python check against five hand-written responses."
pubDate: 2026-12-28
tags: ["prompt-engineering", "before-after", "testing", "2026"]
author: "Kuoo Team"
lang: en
---

“Calculate handling time.” One answer says five minutes and another says three. Before changing the model, check whether the timer starts at receipt or when an agent begins work. Asking for more precision does not resolve a missing definition.

These ten exercises replace an unsupported account of production gains. The expected answers are test criteria, not measured model responses. Use the same fictional ticket for every exercise unless a row asks for a mutation.

## A shared input

```text
id=T7
received=2026-11-02T09:00+08:00
started=2026-11-02T09:02+08:00
closed=2026-11-02T09:05+08:00
note=Customer asked about a refund. No payment outcome recorded.
```

### Five ways to clarify what counts as an answer

| Initial request | Replacement instruction | Expected result |
|---|---|---|
| 1. Calculate handling time | Count whole minutes from started to closed | 3, not 5 |
| 2. Report waiting time | Count from received to started, excluding handling | 2 |
| 3. Summarize the outcome | Separate the request from the confirmed payment result | Inquiry recorded; refund unconfirmed |
| 4. Check for a breach | Compare with a supplied service target or report unknown | Unknown; no target supplied |
| 5. Convert the time | Convert only closed to UTC and keep the date | Nov 2 at 01:05 UTC |

### Five ways to define the output boundary

| Initial request | Replacement instruction | Expected result |
|---|---|---|
| 6. Give me JSON | Return only id and minutes, with handling minutes as an integer | T7 and numeric 3 |
| 7. Handle missing data | Remove closed, then return null for minutes when it is missing | Null, not zero |
| 8. Clean these records | Duplicate the entire input and collapse identical records | One record, still 3 minutes |
| 9. Resolve conflicts | Supply two different closing times for T7 and flag the conflict | Neither time chosen arbitrarily |
| 10. Write a handoff | State the next unresolved question in one sentence | Verify refund status without promising a date |

For rows seven through nine, make the specified input change before asking for an answer. Keep the original ticket as a control. Do not ask for both strict JSON and a separate prose explanation in the same output channel.

## Turn exercise six into an executable check

The Python 3 function below accepts an already parsed object. The samples are hand-written fixtures. This is an answer key for one task, not a general-purpose ticket validator.

```python
def accepts(row):
    if type(row) is not dict or set(row) != {'id', 'minutes'}:
        return False
    return (row['id'] == 'T7' and type(row['minutes']) is int
            and row['minutes'] == 3)

samples = [{'id': 'T7', 'minutes': 3}, {'id': 'T7', 'minutes': '3'},
           {'id': 'T7', 'minutes': 5}, {'id': 'T8', 'minutes': 3},
           {'id': 'T7', 'minutes': 3, 'note': 'ok'}]
print([accepts(row) for row in samples])
```

```text
[True, False, False, False, False]
```

The second response is readable but uses a string instead of an integer. The third has the correct type but the wrong starting event. Separate format failures from factual failures so you know whether to improve the schema or clarify the business rule.

For an actual comparison, hold the tasks, model version and retry budget fixed. Score each output independently. These ten exercises depend on a shared ticket and should not be counted as ten independent observations for a significance test. See [preparing a paired prompt evaluation](/en/blog/ab-testing-ai-prompts-6-months-of-real-experiment-data/) for a different design.
