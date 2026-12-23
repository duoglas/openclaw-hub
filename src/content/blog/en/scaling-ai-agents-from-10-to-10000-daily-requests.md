---
title: "Scaling an AI queue from 10 to 10,000 daily requests: model the burst"
description: "Run a small Python queue simulation to see why two batches of 100 jobs have different wait times. Separate queue delay from service time and the final completion clock."
pubDate: 2026-12-29
tags: ["scaling", "ai-agent", "infrastructure", "2026"]
author: "Kuoo Team"
lang: en
---

Ten thousand requests per day average about 0.116 requests per second. That number tells you little about the wait at 09:00 if hundreds of scheduled reports start together. Before buying capacity, check the arrival pattern.

This exercise replaces an unsupported account of production growth. All workloads below are synthetic. The simulation uses no GPU, model or paid API.

## Predict the first few starts

Suppose four independent workers each take exactly 12 seconds per job. With all jobs ready at time zero, the first four start immediately. The fifth starts at second 12 and the ninth at second 24. With 100 jobs in the queue, the final group starts at second 288 and completes at second 300.

Now deliver ten jobs at the beginning of each minute for ten minutes. Each group clears in 36 seconds. There are 24 idle seconds before the next arrival. The same amount of work can produce a very different wait for the last person in line.

## Simulate a first-come, first-served queue

The Python 3 function stores the next available time for each worker. All arrivals in a bucket occur at the start of its minute. The returned pair is the longest wait before execution and the clock time of the final completion, in seconds from the start of the exercise.

```python
def simulate(arrivals, workers, seconds):
    if workers < 1 or seconds <= 0 or any(n < 0 for n in arrivals):
        raise ValueError('invalid workload')
    free = [0] * workers
    waits = []
    for minute, count in enumerate(arrivals):
        now = 60 * minute
        for _ in range(count):
            slot = min(range(workers), key=free.__getitem__)
            start = max(now, free[slot])
            waits.append(start - now)
            free[slot] = start + seconds
    return max(waits, default=0), max(free)

for name, loads in [('spread', [10] * 10), ('burst', [100] + [0] * 9)]:
    print(name, sum(loads), simulate(loads, 4, 12))
```

```text
spread 100 (24, 576)
burst 100 (288, 300)
```

The spread workload finishes later on the clock, at second 576. That does not mean anyone waited 576 seconds. The final group arrived at second 540. Its last job waited 24 seconds and ran for 12. The maximum time from arrival to completion is 36 seconds for spread arrivals and 300 seconds for the burst.

## Test the assumptions before using this for capacity planning

- Collect submission, start, completion and cancellation times. Completed work alone omits abandoned requests and jobs rejected before execution.
- Check whether additional workers keep the same service time. Shared GPU memory, batching and upstream quotas can invalidate the independent-worker assumption.
- Track attempts separately from user tasks. One task can incur multiple paid retries, but should not receive multiple successes in the user-facing tally.

Try changing four workers to eight. Under the same fixed service time, the final burst group starts at second 144. If higher concurrency slows each worker, measure that new service time before trusting the projection. This toy model does not predict a hardware requirement or a production percentile. For the related problem of missing failed requests in a benchmark, see [counting timeouts in useful throughput](/en/blog/local-llm-benchmark-qwen-vs-llama-vs-mistral-real-tasks/).
