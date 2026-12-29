---
title: "April 11 local model exercise: does an offline coding assistant deliver a useful change?"
description: "Turn the Gemma 4 offline coding scenario into five checkable examples. Evaluate generated code, boundary behavior and offline operation as separate questions."
pubDate: 2026-04-11
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[Google’s April 2 Gemma 4 announcement](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/) discusses offline code generation. A small invented requirement can test a local assistant without exposing a working repository.

## Define a function with a clear contract

Accept a list of integer currency amounts in cents. Negative values represent refunds. An empty list returns zero. Reject strings and fractional amounts rather than silently skipping them. Keep some cases outside the prompt.

| Input | Expected result |
|---|---|
| `[1200, -500, 800]` | 1500 |
| `[]` | 0 |
| `[-25]` | −25 |
| `[100, "20"]` | Reject |
| `[100, 0.5]` | Reject |

The first example catches a refund converted to an absolute value. The last two expose coercion and silent truncation. Passing one addition problem is not enough.

## Record three outcomes

Check whether the assistant supplied a readable implementation. Review it and test the behavior in an isolated exercise directory with independently written cases. Separately record whether generation itself completes in a prepared offline environment. A function that works without networking does not establish that its authoring assistant ran locally. This is a test design, not a reported Gemma run.
