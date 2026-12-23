---
title: "August 2 AI brief: a longer answer changes the GPT-5.6 API budget"
description: "Recalculate 10,000 fictional calls at the Luna and Terra rates announced July 30. See why doubling output adds 60% to this example instead of doubling the bill."
pubDate: 2026-08-02
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

A reporting template gets twice as long. The budget still assumes 500 output tokens per request. Even with a perfectly transcribed rate card, the estimate now understates the cost of producing the reports.

[OpenAI’s July 30 pricing announcement](https://openai.com/zh-Hans-CN/index/advancing-the-price-performance-frontier-with-gpt-5-6/) listed GPT-5.6 Luna at $0.20 per million input tokens and $1.20 per million output tokens. Terra was $2 and $12 respectively. The announcement said Sol pricing was unchanged. These are historical rates for this exercise, not a current quotation.

## Separate the two directions of usage

Assume 10,000 API calls with 2,000 input tokens and 500 output tokens each. That gives 20 million input tokens and 5 million output tokens. Exclude caching, tools and extra attempts.

| API | Input charge | Output charge | Total |
|---|---:|---:|---:|
| Luna | 20 × $0.20 = $4 | 5 × $1.20 = $6 | $10 |
| Terra | 20 × $2 = $40 | 5 × $12 = $60 | $100 |

Output accounts for one fifth of the tokens but 60% of the charges in both examples. Change only the output length to 1,000 tokens. The input charges stay fixed and the output charges double. The revised totals are $16 and $160. The bill rises by 60%, not 100%.

## Keep two comparisons separate

The tenfold difference in these bills assumes identical volumes. A model that requires more attempts or returns longer answers can change the comparison per accepted report. Record actual attempts and count each accepted report once.

The API rate card also does not determine a monthly app subscription. OpenAI distinguished the API changes from unchanged ChatGPT and Codex subscription prices in this announcement. To reproduce the arithmetic, start with 10,000 requests, 2,000 input tokens and 500 output tokens in the [cost calculator](/en/tools/#cost). Set caching and fixed charges to zero, then change the output field alone.
