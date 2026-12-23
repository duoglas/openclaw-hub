---
title: "March 30 cost exercise: how a healthy average hides losses on long documents"
description: "Hold model rates and order prices fixed, then change the mix of short forms and long files. Calculate when a seemingly healthy batch no longer covers model charges."
pubDate: 2026-03-30
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

The old March 30 archive repeated most of the previous edition and even carried over Sunday’s weekday label. March 30 was Monday. Rather than report the same claim twice, this exercise builds on the [single-order calculation](/en/blog/openclaw-daily-2026-03-29/) by changing the mix of tasks.

## Keep the price fixed and vary input size

[OpenAI’s March 17 announcement](https://openai.com/zh-Hans-CN/index/introducing-gpt-5-4-mini-and-nano/) listed GPT-5.4 nano at $0.20 per million input tokens and $1.25 per million output tokens. Assume each fictional order earns $0.01, takes one call and passes inspection. Every response contains 800 output tokens. Only input length changes.

| Order type | Input tokens | Model cost per order | Orders |
|---|---:|---:|---:|
| Short form | 5,000 | $0.002 | 90 |
| Long document | 80,000 | $0.017 | 10 |

Revenue is $1. Short forms cost $0.18 and long documents cost $0.17. The batch appears to leave $0.65 after model charges. Yet the long documents alone earn only $0.10 against $0.17 of model costs, a shortfall of $0.07.

## Stress the mix instead of changing the model

Now take 40 short forms and 60 long documents. Keep the same total order count and selling price. The model charges become `40 × 0.002 + 60 × 0.017 = 1.10` dollars, exceeding the entire dollar of revenue. Neither the model nor its rates changed.

Consider separate quotes or an explicit budget review for unusually long documents. Silently cutting off part of the input would change the service the customer ordered. The example excludes storage, human review and retries, so the remainder is not company profit.
