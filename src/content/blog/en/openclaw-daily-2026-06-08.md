---
title: "June 8 model comparison: record effort settings alongside the Opus version"
description: "Anthropic introduced an effort control with Opus 4.8. Separate version changes from effort and timeout changes before attributing a result to the model alone."
pubDate: 2026-06-08
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[Anthropic’s May 28 Opus 4.8 announcement](https://www.anthropic.com/news/claude-opus-4-8) describes effort controls in claude.ai and Cowork. That introduces another variable. Comparing an older default with a newer high-effort run cannot isolate the effect of the version.

## Find a comparable setting first

If both versions expose a genuinely comparable setting, compare them on the same tasks with the same tools and deadline. Then change effort within a single version and observe accuracy and waiting time together. Leave unsupported settings blank rather than inventing a match.

Suppose an older configuration passes seven of ten tasks and the new one passes eight, but the deadline also increases from thirty to ninety seconds. The complete configurations differ on these fictional tasks. The result does not demonstrate that the version alone added ten percentage points.

For a team with real deadlines, retain start time, completion time, timeout status and acceptance for each task. Select a configuration against both quality and time requirements.
