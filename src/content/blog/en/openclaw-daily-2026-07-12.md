---
title: "July 12 agent evaluation: why a Nemotron score can change without retraining"
description: "Read NVIDIA and LangChain’s Deep Agents account as a system comparison. A four-cell design shows which run is missing when both model and harness change."
pubDate: 2026-07-12
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[NVIDIA’s July 8 article](https://blogs.nvidia.com/blog/nemotron-langchain-agents-open-stack/) says LangChain tuned its Deep Agents harness for Nemotron 3 Ultra without retraining the model. The evaluated system includes both the model and the workflow around it. A score attached only to the model name drops an important condition.

## Which cell is missing?

Imagine models A and B and two harnesses, original and tuned. The available results are A with the original harness and B with the tuned harness. Even identical test questions leave two variables changed.

Run B with the original harness to measure how B responds to the tuning. Compare A and B on the original harness to study model differences there. If A also supports the tuned harness, the fourth cell tests whether the change helps both models.

Record incompatible combinations as unavailable rather than zero. Preserve task definitions, tool access and deadlines. Those details distinguish a complete-system comparison from a component test.
