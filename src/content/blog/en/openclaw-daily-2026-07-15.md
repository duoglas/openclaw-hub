---
title: "July 15 API migration exercise: the same model name does not preserve an amount field"
description: "Use Amazon’s Bedrock rollout as context for a local adapter compatibility check. Two fictional objects reveal a missing field, a unit change and the danger of defaulting to zero."
pubDate: 2026-07-15
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[Amazon’s July 9 entry](https://www.aboutamazon.com/news/aws/bedrock-openai-models) confirms GPT-5.6 availability on Bedrock. Identical model names do not guarantee identical downstream adapter contracts. These are fictional internal objects, not provider schemas.

## Two adapters, one amount

The old adapter returns `{"amount_cents": 1250}`. The new one returns `{"result": {"amount": "12.50", "currency": "USD"}}`. If both contracts specify US dollars, the amounts agree. An old consumer that substitutes zero for a missing top-level field would silently turn a paid order into a free one.

Locate the field and confirm currency and unit before converting with decimal arithmetic. The result should be 1,250 cents. Without a currency or an agreed default, request clarification rather than assuming dollars.

Add a genuine zero amount and a missing amount as separate regression cases. The first should pass. The second should report missing information. Returning zero in both cases fails the adapter check.
