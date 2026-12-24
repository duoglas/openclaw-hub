---
title: "Correction to AI coding claims on X: why 55.8% faster and 19% longer cannot be netted out"
description: "Replace unverified social quotations with two published study descriptions. Check the participants, task and denominator before turning a coding speed claim into a forecast."
pubDate: 2026-02-11
tags: ["agentic-engineering", "news", "karpathy", "vibe-coding", "ai-industry", "x-twitter"]
category: "news"
lang: "en"
---

An earlier version presented wording about agentic engineering as direct quotations from X without adequate original-post references. Those quotations are withdrawn. We also withdraw the attribution of a fixed code-generation percentage to Karpathy. A better question for a purchasing decision is what the developers actually did.

## Two different experiments

| Source | Task and participants | Reported outcome |
|---|---|---|
| [Peng and colleagues, February 2023 preprint](https://arxiv.org/abs/2302.06590) | Recruited developers implemented a JavaScript HTTP server as quickly as possible | The group with GitHub Copilot completed the task 55.8% faster |
| [METR, July 10, 2025 write-up](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) | Sixteen experienced developers contributed 246 real issues from open-source repositories they knew well | Allowing the AI tools of that period increased completion time by 19% |

The first comparison uses a bounded implementation task. The second involves maintenance across familiar repositories. The tools, work and comparison conditions differ. The METR row refers to the original study, not subsequent research linked from the page.

## Ask what the percentage divides by

Imagine a task falls from fifty minutes to forty. The reduction is `(50 − 40) ÷ 50 = 20%` of the original time. With identical jobs back to back and no other delays, capacity rises from 1.2 to 1.5 jobs per hour, a 25% increase. Both numbers describe the same fictional observation. Neither is a recalculation of the studies above.

When saving a claim from a social feed, capture the original link, date, task, participants, tool version, clock boundaries and treatment of failures. Without the post, avoid quotation marks. Without the timing rule, leave the figure out of a forecast.

## Before buying seats

Separate a new feature from a maintenance task in an established repository. Record reading, generation, review and rework for each. Time to first draft omits much of the work a maintainer cares about. Try the [team pilot worksheet](/en/blog/agentic-engineering-team-adoption/) to see the difference.
