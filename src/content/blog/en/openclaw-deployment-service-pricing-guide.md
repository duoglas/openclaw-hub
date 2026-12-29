---
title: "Pricing an OpenClaw deployment: separate setup, support allowances and usage charges"
description: "Build a fictional Telegram ticketing quote from acceptance criteria. Compare first-month and first-year cost and avoid paying twice for included support hours."
pubDate: 2026-02-10
noindex: true
tags: ["openclaw", "deployment", "pricing", "service"]
category: "guide"
lang: "en"
---

A setup quote of CNY 1,800 cannot be compared directly with a support plan of CNY 400 per month. Specify the deliverable first. Our example connects one Telegram entry point to a test queue and excludes production orders.

## Make the setup fee auditable

| One-time item | Hours | Evidence the buyer can inspect |
|---|---:|---|
| Prepare the environment | 3 | The buyer can open the service in their environment |
| Integrate and test exceptions | 4 | Records for normal delivery, a duplicate and a failed attempt |
| Handover | 2 | The buyer independently disables and restores the test service |

Nine hours at CNY 200 total CNY 1,800. If [one ticket per repeated update](/en/blog/openclaw-telegram-automation-playbook/) is required, put that test in the initial scope instead of treating acceptance failures as billable incidents.

## Two common overcharges

Suppose the CNY 400 monthly retainer includes two hours. Hosting costs another 100 and model usage is provisionally 150. The first month costs `1800 + 400 + 100 + 150 = 2450`. With constant usage, the first year costs `1800 + 12 × 650 = 9600`. Multiplying the first invoice by twelve charges setup twelve times.

In a month with three support hours at an excess rate of CNY 200, bill just one extra hour. A single such overage raises the annual total to CNY 9,800. Agree on rounding before a thirty-minute call becomes an invoice dispute.

These are hypothetical prices. Replace the usage estimate with the [model cost calculator](/en/tools/#cost) after normalizing currency. Specify taxes, ownership of third-party bills and how configuration will be handed back when support ends.
