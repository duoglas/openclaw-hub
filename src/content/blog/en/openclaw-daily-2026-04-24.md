---
title: "April 24 AI brief: per-token latency is not the duration of a Codex task"
description: "Separate output length, generation speed and tool waits. A fictional timing example shows how producing fewer tokens can still make the completed task arrive later."
pubDate: 2026-04-24
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[OpenAI’s April 23 GPT-5.5 announcement](https://openai.com/zh-Hans-CN/index/introducing-gpt-5-5/) discusses per-token latency and token consumption on Codex tasks. The company’s statements do not substitute for measuring a particular workflow. This correction also avoids using unverified third-party adoption figures as performance evidence.

## Split the clock into intervals

Suppose each task spends two seconds preparing to generate, then takes 0.02 seconds per output token. Tool waits do not overlap generation. Task A produces 500 tokens and waits one second for a tool. Task B produces 300 tokens and waits seven seconds.

A takes `2 + 500 × 0.02 + 1 = 13` seconds. B takes `2 + 300 × 0.02 + 7 = 15` seconds. B produces 40% fewer tokens but finishes two seconds later. These are teaching numbers, not measurements of specific models.

## Stop the clock at an acceptable result

When tools and generation overlap, do not sum the same interval twice. Measure elapsed time from submission to acceptance and keep tool waits as diagnostic context. Compare the same tasks under both conditions. Preserve failures and timeouts instead of reporting only the fastest successful samples.
