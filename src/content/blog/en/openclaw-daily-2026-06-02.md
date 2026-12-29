---
title: "June 2 cloud archive: what exactly became available on Amazon Bedrock?"
description: "Read the June 1 AWS announcement by product. Distinguish a model response from a coding workflow and use a second list to expose an ordering bug before migration."
pubDate: 2026-06-02
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[The June 1 AWS announcement](https://aws.amazon.com/cn/blogs/machine-learning/openai-models-and-codex-on-amazon-bedrock-are-now-generally-available/) lists GPT-5.5, GPT-5.4 and Codex as generally available on Amazon Bedrock. The first two are models. The third is a coding tool. Recording all three as models leaves the reviewer unsure whether to inspect one response or a working implementation.

## Give the migration two acceptance targets

Ask for repeated product identifiers in `A, B, A, C, B`. Return each duplicate once, ordered by first appearance. A model response should contain `A, B` with evidence of which model served it.

For a coding workflow, request an implementation and tests for arbitrary lists. Try `B, A, A, B`. The correct answer is `B, A`. An implementation that emits identifiers when they repeat would return `A, B`. The first example alone misses the bug.

Finally verify access for the intended region and account. A dated availability announcement cannot establish that a particular team completed its migration.
