---
title: "March 29 AI brief correction: how many model calls can a two-cent order afford?"
description: "Replace an unsupported startup deadline with a unit-cost calculation. Use the published GPT-5.4 mini launch rates to distinguish two attempts from two retries."
pubDate: 2026-03-29
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

The old brief suggested that AI companies faced a common deadline to prove profitability. We could not substantiate that timetable. For a specific service, a more useful question is which assumption makes one paid task lose money.

[OpenAI’s March 17 announcement](https://openai.com/zh-Hans-CN/index/introducing-gpt-5-4-mini-and-nano/) listed GPT-5.4 mini at $0.75 per million input tokens and $4.50 per million output tokens. The following fictional order uses those historical rates, not a current quote or a company ledger.

## Start with two cents of revenue

Assume a single charge of $0.02 for an accepted order. Each attempt uses 4,000 input tokens and 1,000 output tokens with no cache discount. Input costs $0.003 and output costs $0.0045, for a total of $0.0075 per attempt.

| Total attempts | Model charges | Revenue less model charges |
|---|---:|---:|
| 1 | $0.0075 | $0.0125 |
| 2 | $0.0150 | $0.0050 |
| 3 | $0.0225 | −$0.0025 |

After an initial failure there is room for one more equal-sized attempt under these assumptions. Configuring two retries instead of two attempts would add a third charge. If an unsuccessful order earns nothing, change the revenue assumption as well.

## What the remainder does not cover

Review time, payment fees, storage and idle capacity are still missing. An additional fixed cost of $0.006 per order would already push the second attempt below break-even. The [next exercise](/en/blog/openclaw-daily-2026-03-30/) checks how a mixed order book can disguise those losses.
