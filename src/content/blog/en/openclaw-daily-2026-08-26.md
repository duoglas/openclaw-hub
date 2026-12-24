---
title: "August 26 procurement notes: which announcements actually change an invoice?"
description: "Trace the Jalapeño launch and tests alongside capacity plans, model prices and seat credits. Reconcile a hypothetical invoice without counting speculative savings."
pubDate: 2026-08-26
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

A supplier changing hardware, a platform changing rates and a customer paying less need not happen on the same date.

## Top 5 Stories

### 1. OpenAI and Broadcom introduce Jalapeño

[OpenAI and Broadcom’s June 24 announcement](https://openai.com/zh-Hans-CN/index/openai-broadcom-jalapeno-inference-chip/) introduces Jalapeño. Log a product launch without translating expected efficiency into an API discount.

### 2. OpenAI tests Jalapeño on DeepSeek R1 and other models

[The August 25 report](https://openai.com/zh-Hans-CN/index/jalapeno-first-results/) adds tests including GPT-OSS 120B and DeepSeek R1. That updates the performance record rather than introducing another processor.

### 3. OpenAI outlines the Pike County buildout

[The Pike County announcement](https://openai.com/zh-Hans-CN/index/openai-joins-ports-pike-project/) describes future capacity and construction stages. Planned facilities do not create a credit on a customer invoice.

### 4. OpenAI cuts Luna and Terra prices separately

[The July 30 pricing notice](https://openai.com/zh-Hans-CN/index/advancing-the-price-performance-frontier-with-gpt-5-6/) specifies separate reductions for Luna and Terra. Reprice only matching usage for the applicable period.

### 5. ChatGPT Business closes its introductory credit offer

[The ChatGPT Business notice](https://openai.com/zh-Hans-CN/index/premium-seats-chatgpt-business/) was updated August 25 to confirm premium seats were live and the first-addition workspace credit offer had ended. Do not book it against a new order.

## Evidence Matrix

- [OpenAI, June 24](https://openai.com/zh-Hans-CN/index/openai-broadcom-jalapeno-inference-chip/): The first inference accelerator in the partnership is a hardware milestone. There is no customer rate to enter from this announcement.
- [OpenAI, August 25](https://openai.com/zh-Hans-CN/index/jalapeno-first-results/): The vendor reports 1.5–1.9 times the work per watt at peak throughput across three models versus its comparison system. This is not a percentage reduction in token charges.
- [OpenAI, August 17](https://openai.com/zh-Hans-CN/index/openai-joins-ports-pike-project/): The first 800 MW are expected in 2028. Keep that forecast out of the current billing period.
- [OpenAI, July 30](https://openai.com/zh-Hans-CN/index/advancing-the-price-performance-frontier-with-gpt-5-6/): GPT-5.6 Luna fell 80% and Terra 20%. Check the model identifier on each usage line before selecting the multiplier.
- [OpenAI, August 25 update](https://openai.com/zh-Hans-CN/index/premium-seats-chatgpt-business/): Premium seat availability continued after the offer ended. A new seat alone is not proof of an awarded workspace credit.

## Practical Cases

Suppose Terra usage after the change would have cost $200 at the old rate, plus $60 in other charges. Apply the 20% reduction only to Terra: $160 plus $60 totals $220. Without a separate credit receipt or a contractual hardware discount, record only $40 saved.

## Case-Level FAQ

These are purchasing tests, not additional launch reports.

### Can the inference chip replace our current servers?

OpenAI tested GPT-OSS 120B, DeepSeek R1 and Kimi K2.5 1T. Measure throughput per watt at your own latency limit and include idle capacity in the [host budget](/en/blog/openclaw-vps-deployment-complete-guide/).

### Does faster generation shorten an agentic AI job?

[NVIDIA’s Groq 3 LPX release](https://nvidianews.nvidia.com/news/nvidia-groq-3-lpx-now-in-full-production-with-world-class-speed-for-agentic-ai) describes an extension to Vera Rubin. Test low latency and token throughput with long context and real tool waits. Charge retries to the [fallback model](/en/blog/openclaw-model-fallback-strategy/) that handled them.

### Should a flagged account count as confirmed misuse?

No. In a covert influence review, keep provenance for each cross-platform match. Separate risk scoring from account enforcement and require review before attributing activity.

### What would validate an AI4Chip savings estimate?

For an EDA proposal, separate chip design hours from manufacturing yield. Compare accepted dies per wafer under matched conditions before pricing a yield gain.

### Does edge AI guarantee privacy?

For an intelligent driving prototype, map device-side compute and outbound telemetry independently. A local model can still send logs. Identify [which component runs the agent](/en/blog/what-is-openclaw/) first.

### How would you compare two proposed boards?

Treat O100 and D100 as unverified labels, not performance claims. Run the same local model offline and record latency, power and failed tasks before requesting a quote.

### Can an admin plugin authorize a purchase?

Keep usage reporting read-only. Check [permissions](/en/blog/openclaw-security-hardening-2026/), require separate approval for spending and retain an audit record of the final amount.

## Today’s Bottom Line

- Apply 0.8 to eligible Terra charges, not to the entire invoice.
- Keep the unchanged $60 line separate so the $40 saving can be reproduced.
- Leave hardware gains out of the ledger unless a contract changes the amount due.

## What to Watch Tomorrow

- Match the next export to the model ID and rate effective date.
- Check for a posted workspace credit rather than relying on an old promotion.
- Compare successful task counts before and after retries to see whether cost per completion fell.

## Next-Step CTA

Reconcile one invoice line: divide the total cost of all attempts by the number of accepted tasks. If none completed, report the spend and the failure count, and mark cost per completion as undefined.
