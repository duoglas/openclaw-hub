---
title: "Local LLM benchmarks: count timeouts before you rank models"
description: "Build a small, repeatable scorecard for Qwen, Llama or Mistral. Separate speed from correctness, check the denominators and include every timeout."
pubDate: 2026-12-24
tags: ["benchmark", "local-llm", "qwen", "llama", "mistral", "2026"]
author: "Kuoo Team"
lang: en
---

A local model finishes six tasks in a second each and times out twice. Another takes two seconds on every task. Which one gets more work done in a minute?

If each timeout holds the only worker for ten seconds, the first model occupies it for 26 seconds, the second for 16. A dashboard that drops timeouts will tell you the opposite story about speed.

This is a **scoring exercise with synthetic rows**, not a head-to-head run of Qwen, Llama and Mistral. No score below belongs to a named model. The previous model ranking is withdrawn from this guide because the published category counts do not support it.

## Check the denominator before the hardware

Consider a table that says eight code reviews, one pass/fail mark per review, 92% success. Seven passes give 87.5%; eight give 100%. There is no whole number of passes in between. A 92% result could refer to a different unit, such as individual findings, but then the table needs that denominator.

Write `passes / attempted tasks` next to every percentage. If a review has twelve checks and eleven pass, that is 11/12 checks, not eleven successful reviews. Decide before testing whether a missed critical check fails the whole task.

## Run a scoring fixture first

This example models a single worker processing eight tasks in order. Each tuple holds a terminal status and elapsed seconds until the worker is free. A wrong answer takes time too. Save as `score.py` and run `python3 score.py`.

```python
from math import isfinite

def score(rows):
    if not rows:
        raise ValueError('empty run')
    for status, seconds in rows:
        if status not in ('pass', 'wrong', 'timeout'):
            raise ValueError('unknown status')
        if not isfinite(seconds) or seconds <= 0:
            raise ValueError('invalid duration')
    passed = sum(s == 'pass' for s, _ in rows)
    timeouts = sum(s == 'timeout' for s, _ in rows)
    elapsed = sum(t for _, t in rows)
    return passed, len(rows), timeouts, elapsed, round(60 * passed / elapsed, 2)

fast = [('pass', 1)] * 6 + [('timeout', 10)] * 2
steady = [('pass', 2)] * 7 + [('wrong', 2)]
print(score(fast))
print(score(steady))
```

Columns: passes, attempts, timeouts, occupied seconds, verified successes per minute.

```text
(6, 8, 2, 26, 13.85)
(7, 8, 0, 16, 26.25)
```

The first worker returns successful answers faster individually. The second delivers more correct answers per occupied minute. Neither statement tells you how long people waited in a queue.

Change the first worker's timeout duration from ten seconds to three, leaving the outcomes fixed. It now delivers 30 successes per occupied minute, overtaking the other worker while still failing more tasks. That is a sensitivity check, not evidence that shortening a real deadline preserves outcomes. Rerun the model to test that assumption.

## Collect rows you can defend

For an actual comparison, record one row per task and model. Keep the task identifier, model artifact and quantization, runtime build, prompt template, context size, output cap, sampling settings, hardware, offload setting, deadline and terminal status. A model family name alone is not a version.

1. **Freeze the task list.** Use the same inputs and acceptance checks. For an extraction task, compare parsed fields against a reference. For code, use a fixed test suite in an isolated environment. Keep timed-out requests in the file.
2. **Separate cold and warm runs.** Measure model load separately. Alternate model order across runs to reduce the influence of thermal throttling. Record whether prompt caching was enabled.
3. **Time the full operation.** First-token latency is useful for an interactive editor. Completion time includes the rest of generation. If a client times out but the worker continues, use the worker's actual release time for this particular score.
4. **Check coverage.** Join runs by task ID and inspect missing or duplicate rows. A missing log is not a measured timeout. Recover it or label the run incomplete.

For parallel servers, use the wall-clock interval for the whole batch instead of adding overlapping request times. For an interactive workflow, publish the timeout count and latency distribution alongside throughput. With eight observations, a percentile near the extreme tells you very little beyond the slowest case.

If the faster configuration drops a particular class of tasks, inspect the [paired results](/en/blog/ab-testing-ai-prompts-6-months-of-real-experiment-data/) before calling it an upgrade.
