---
title: "Prompt A/B tests: what two identical scoreboards hide"
description: "Compare two prompts on the same 24 tasks. A small Python example reveals which tasks regressed and why equal pass rates can lead to different decisions."
pubDate: 2026-12-30
tags: ["ab-testing", "prompt-engineering", "experiments", "results", "2026"]
author: "Kuoo Team"
lang: en
---

Prompt A passed 12 of 24 tasks. Prompt B passed 18. Would you ship B if you knew it had stopped handling three cases that A got right?

You cannot recover that information from the two totals. You need the task IDs. This walkthrough uses **two constructed datasets** to show what a paired evaluation can tell you. It is not a report of historical production experiments. The previous claim of 47 tests is not used as evidence here.

## Pick a task with a checkable answer

Suppose a support tool turns a message into a JSON object. For the input “I was charged twice for order 0072,” you expect exactly two fields: `queue` set to `billing` and `order_id` set to the string `0072`. Converting the ID to a number loses the leading zeros.

- **A:** “Return the support queue and order ID as JSON. Use billing, delivery or other for the queue. Use null for a missing ID.”
- **B:** Use A and append “Copy the order ID as a string, preserving leading zeros.”

Before running either version, freeze the expected answers. Include cases without an ID, ordinary IDs and IDs with leading zeros. Decide what counts as a pass: for example, parse one JSON object, reject extra fields and compare both values and types. A fluent explanation outside the JSON then fails the same way for both prompts.

Keep the model revision, decoding settings, tools and task text fixed. Use separate contexts and alternate which prompt runs first. Save one paired result per independent task, including invalid outputs. Do not drop a row because one side returned malformed JSON.

## Read the disagreements

These are hypothetical outcomes, not outputs from the prompts above. Each column represents a separate 24-task scenario.

| Outcome on the same task | Set 1 | Set 2 |
|---|---:|---:|
| Both pass | 12 | 9 |
| Only A passes (regression) | 0 | 3 |
| Only B passes (gain) | 6 | 9 |
| Both fail | 6 | 3 |

Both sets improve by **25 percentage points**. In Set 1, B fixes six cases without breaking any previously passing case in this sample. In Set 2, B fixes nine but breaks three. If one of those three routes a billing dispute to the wrong team, the aggregate improvement may be beside the point.

## Check the arithmetic with Python

Save as `paired.py` and run `python3 paired.py`. The script expands the four counts into paired pass/fail rows. For real data, join by unique task ID first; the order of two independently sorted result files is not a reliable join key.

```python
from math import comb

def paired(both, lost, gained, neither):
    counts = (both, lost, gained, neither)
    if any(type(x) is not int or x < 0 for x in counts) or not sum(counts):
        raise ValueError('need nonnegative counts and at least one task')
    rows = [(1, 1)] * both + [(1, 0)] * lost + [(0, 1)] * gained + [(0, 0)] * neither
    a, b = map(sum, zip(*rows))
    n = gained + lost
    tail = sum(comb(n, k) for k in range(min(gained, lost) + 1))
    p = min(1.0, 2 * tail / 2**n)
    return a, b, len(rows), lost, round(p, 5)

print(paired(12, 0, 6, 6))
print(paired(9, 3, 9, 3))
```

The columns are A passes, B passes, total tasks, regressions and a two-sided exact McNemar p-value.

```text
(12, 18, 24, 0, 0.03125)
(12, 18, 24, 3, 0.146)
```

Under the null, conditional on a disagreement, either version is equally likely to win. With independent pairs, six wins in one direction and none in the other has a two-sided probability of `2 / 64`. The second set has twice as many disagreements and a less one-sided split. If you chose a 5% threshold in advance, only the first clears it. The second result does not prove a tie. Neither result tells you the probability that B is better.

## What to do with the three regressions

Inspect the lost task IDs before changing the prompt. If the input lacked an order number and B turned a date into an ID, add a missing-ID acceptance case. Keep the old failures as regression tests and use a fresh holdout to estimate performance after tuning.

Repeated samples of one ticket are not independent tickets. Near-duplicates from one incident also distort this calculation. If the two versions saw different users rather than the same tasks, this paired test does not apply. For a rollout, report failure severity, latency and [cost per verified success](/en/blog/cutting-ai-costs-67-percent-optimization-journey/) alongside the scores.
