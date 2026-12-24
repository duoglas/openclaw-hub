---
title: "June 27 search acceptance: the index finished, so why is the old rule still first?"
description: "Use three fictional documents to separate ingestion, candidate retrieval, ranking and citation. Diagnose a wrong return window without blaming every failure on the index."
pubDate: 2026-06-27
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[Yesterday’s indexing note](/en/blog/openclaw-daily-2026-06-26/) covered speed. [NVIDIA’s AWS overview](https://blogs.nvidia.com/blog/nvidia-aws-ai-production-scale/) also discusses retrieval for grounded generation. A completed index does not guarantee that the right version ranks first.

## Write a question with a known answer

Use three fictional pages. A gives the old seven-day return window. B changes the window to fourteen days for purchases after June 1. C covers delivery. Ask about a purchase made on June 8.

Check whether B can be found directly by document identifier, whether it appears in the top three semantic results, whether it ranks first when the consumer takes only one result, and whether the final answer cites B and says fourteen days.

A result order of A, C, B includes the right document but fails a first-result-only workflow. If B ranks first and the answer still says seven days, inspect context assembly and evidence use instead. A separate record for each stage gives the reviewer a much narrower repair task.

## Case-Level FAQ

### Did ChatGPT dictation change the question before retrieval?

Compare typed text with voice input using the same fictional purchase. If the dictation model turns June 8 into May 8, a seven-day answer may follow from the wrong date rather than a ranking error. Repeat with the corrected transcript. In an OpenClaw comparison, keep the [model fallback chain](/en/blog/openclaw-model-fallback-strategy/) fixed.

### What if a personal finance test needs a different data boundary?

For a hypothetical cohort of US Plus users, use mock statements with distinct account IDs. Include a highly relevant page from another mock account: returning it is an isolation failure even if the amount is right. The cohort is an example, not a claim about product eligibility. Map [the agent’s role](/en/blog/what-is-openclaw/) and [the host storing the test index](/en/blog/openclaw-vps-deployment-complete-guide/) before testing.
