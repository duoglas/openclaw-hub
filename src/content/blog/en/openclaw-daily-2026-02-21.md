---
title: "February 21 reading test: move one exception through a long document"
description: "Keep the rule and question fixed, move the exception, then remove it. A four-document exercise separates a correct decision from a supported quotation."
pubDate: 2026-02-21
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

The previous edition treated a larger context window as a reason to stop splitting documents. [The Sonnet 4.6 announcement](https://www.anthropic.com/news/claude-sonnet-4-6) documented a long-context beta, not successful reading of every contract. A small controlled exercise can expose a failure before a team spends money on an extensive evaluation.

## Invent a rule and one exception

General rule: “Applications must be filed within five working days.” Exception: “Blue projects may file within eight working days.” Ask the same question each time: “Is a Blue project late if it files on working day seven? Quote the sentence that determines the answer.”

Prepare three texts of equal length. Keep the general rule fixed and swap the exception with equal-sized filler near the beginning, middle and end. Make a fourth control in which unrelated material replaces the exception entirely. Start each test in a fresh conversation so an earlier answer cannot become a hint.

## Write the answer key before running anything

All three placements should produce “not late” with the eight-day exception as evidence. In the control, the five-day rule makes the application late. An assistant that always says “not late” appears to pass three cases while failing the one that checks whether the exception was actually present.

Record decision accuracy and quotation accuracy in separate columns. Repeat with different invented names and deadlines, keeping the placement and sample length alongside the results. Four examples can reveal a specific failure. They cannot establish a reliable model ranking or replace review of the actual business documents.
