---
title: "April 26 capacity exercise: why an idle inference service can sit behind a growing queue"
description: "Calculate preparation and inference capacity independently. A fictional two-stage queue shows why extra model capacity may not help and why a backlog survives an upgrade."
pubDate: 2026-04-26
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[Amazon’s Meta announcement](https://www.aboutamazon.com/news/aws/meta-aws-graviton-ai-partnership) mentions coordination of multi-step agent work. After the [core-count exercise](/en/blog/openclaw-daily-2026-04-25/), consider an invented pipeline. None of these timings comes from the companies.

## Ninety jobs arrive each minute

Each job needs two seconds on one CPU worker before reaching inference. Two parallel workers, with no switching overhead, can prepare `2 × 60 ÷ 2 = 60` jobs per minute. The inference stage can accept 120 but receives only sixty.

Under a steady-flow approximation, the first queue grows by thirty jobs per minute. After ten minutes about 300 jobs are waiting. Doubling inference capacity would do nothing to remove the preparation bottleneck.

## Check the old queue after expansion

With four workers, preparation and inference both have a theoretical limit of 120 jobs per minute. Ninety new jobs still arrive each minute, leaving room for thirty old jobs. Draining a backlog of 300 takes about another ten minutes, not an instant. Real arrivals, retries and variable service times can change the result.
