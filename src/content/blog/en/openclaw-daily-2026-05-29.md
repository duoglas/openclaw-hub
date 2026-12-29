---
title: "May 29 Claude update: when does a mid-task formatting change take effect?"
description: "Use a Messages API update to design a three-batch acceptance test. Track the effective instruction, output units and whether earlier results require conversion."
pubDate: 2026-05-29
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[Anthropic’s May 28 Opus 4.8 description](https://www.anthropic.com/news/claude-opus-4-8) discusses system entries within a Messages API sequence for updating instructions during work. Changing an instruction does not retroactively rewrite delivered output.

## Test three batches

The first batch returns `12.00` in currency units with two decimal places. Before the second batch, the authorized owner changes the requirement to integer cents from that point forward. The same amount should appear as `1200` in batches two and three, with the unit recorded alongside it.

Adding the displayed numbers directly mixes units. Convert each batch according to its format version before aggregation. The three equal amounts total 3,600 cents, not 2,412 cents.

If the new requirement is retrospective, create an explicit conversion task for batch one. Retain the instruction version used for every batch so that a reviewer can distinguish an old valid output from a new formatting error. This is a data-contract exercise, not a live API result.
