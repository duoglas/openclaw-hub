---
title: "March 27 metering exercise: how many requests fit into 100 million tokens?"
description: "Convert a fictional daily token count into model calls and user tasks under two assumptions. Then change the input and output mix to see why the bill changes too."
pubDate: 2026-03-27
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

The archive cited a large aggregate usage figure without the underlying reporting definition. Rather than infer an audience from it, try a daily ledger with explicit assumptions.

## Same tokens, different workloads

At 1,000 tokens per model call, 100 million tokens represent 100,000 calls. At 5,000 tokens each, they represent 20,000 calls. If the second service uses two calls per submitted task, that yields 10,000 tasks. One user may still submit many tasks.

Retries consume calls without creating new users. Without a mapping from tasks to calls and people, token volume cannot establish an audience count.

## Now change the bill

[OpenAI’s March 17 nano launch rates](https://openai.com/zh-Hans-CN/index/introducing-gpt-5-4-mini-and-nano/) were $0.20 per million input tokens and $1.25 per million output tokens. With 80 million input and 20 million output tokens and no caching, the charge is `80 × 0.20 + 20 × 1.25 = 41` dollars. Splitting the same total evenly costs $72.50.

Reconcile direction, model and billing rules before comparing aggregate consumption. Equal token counts need not imply equal spending.
