---
title: "March 28 cost comparison: when does owning equipment break even with renting it?"
description: "Solve a fictional monthly cost equation with a 300-hour crossover. Switch to accepted work per unit of cost when the machines do not deliver equal throughput."
pubDate: 2026-03-28
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[AWS’s EC2 On-Demand pricing guide](https://aws.amazon.com/cn/ec2/pricing/on-demand/) describes time-based purchasing. The figures below are fictional currency units, not AWS rates or market prices for any GPU.

## Assume equal useful output per hour

Ownership costs 600 per month in depreciation and maintenance plus one per running hour. Rental costs three per hour with no monthly charge. At `h` hours the two costs are `600 + h` and `3h`. They meet at 300 hours.

At 100 hours, ownership costs 700 and rental costs 300. At 400 hours, ownership costs 1,000 and rental costs 1,200. Mistaking booked hours for productive hours can change the conclusion.

## If one machine works faster

Run equivalent jobs, measure billable time and count accepted outputs. Compare cost per accepted item rather than hourly rates. Include storage, transfer, backups and operator time on the appropriate side. The 300-hour crossover belongs to this particular set of assumptions, not to infrastructure purchases in general.
