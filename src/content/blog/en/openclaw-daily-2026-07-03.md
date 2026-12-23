---
title: "July 3 AI brief: why GPU counts cannot price a cloud revenue share"
description: "Separate hardware sales from eligible cloud revenue in NVIDIA’s July 1 announcement. A two-pool invoice illustrates how including unrelated capacity changes the result."
pubDate: 2026-07-03
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

A hardware supplier sells equipment to a cloud operator. The operator then rents time on that equipment to customers. If the supplier participates in cloud revenue, which payments enter the calculation?

[NVIDIA’s July 1 announcement](https://blogs.nvidia.com/blog/nvidia-unlocks-ai-compute-at-scale-capital-partners-to-power-ai-infrastructure-buildout/) describes a revenue-sharing and credit-support arrangement. It says NVIDIA earns standard product revenue and a share of cloud revenue on supported capacity. Sharon AI and Firmus are among the early participants. The wording about supported capacity matters: a cloud operator can have other pools of equipment on its books.

## Trace the money through two pools

Imagine a fictional operator charging a flat $2 per GPU-hour. Ignore discounts and refunds to isolate the effect of the contract boundary.

| Pool | Billed GPU-hours | Customer charges | Eligible in this example? |
|---|---:|---:|---|
| Partnership capacity | 600 | $1,200 | Yes |
| Independently owned capacity | 400 | $800 | No |

Suppose the exercise contract assigns 10% of eligible revenue to a partner. The payment is $120. Applying that percentage to the entire $2,000 invoice would instead produce $200, an $80 overstatement. The percentage is invented for the illustration and does not describe NVIDIA’s terms.

There is a second way to overcount. The $120 is allocated from the customer payments in this example. Adding it to the $2,000 would make the customer appear to have spent $2,120. No such additional payment occurred.

## What a deployment number leaves out

The announcement describes Sharon AI deploying up to 40,000 GB300 GPUs. Even a confirmed delivery count would not reveal this month’s billed hours, the eligible pool, the treatment of credits or the contractual percentage. An equipment figure cannot fill those gaps.

For a cloud buyer, compare the pool identifier and billing unit on the actual invoice. A change in the supplier’s financing arrangement does not establish a change in the rate charged to the customer.
