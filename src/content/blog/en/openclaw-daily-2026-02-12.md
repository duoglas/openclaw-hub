---
title: "February 12 browser exercise: a refreshed list can move the row you wanted"
description: "Use a fictional read-only order list to separate a temporary element reference from a stable record identifier. Test reordered rows, ambiguous matches and missing results."
pubDate: 2026-02-12
noindex: true
tags: ["openclaw", "daily", "automation"]
category: "guide"
lang: "en"
---

Two records are both named Sample. You want number 42, initially in the second row. A refresh moves number 57 into that position. A perfectly successful click on row two can now open the wrong record.

[OpenClaw’s browser tools documentation](https://docs.openclaw.ai/tools/browser/agent-tools) explains that a page snapshot provides element references and advises obtaining a fresh snapshot when a reference fails. The important decision is what to do with the new observation.

## Three refreshed lists

1. Exactly one row has number 42. Locate that row again and verify the name and number in the read-only detail view.
2. Two rows have number 42 under different projects. Without the intended project, stop rather than guessing from display order.
3. No row has number 42. Check the current project and filter scope. If it is still absent, report it missing instead of opening the nearest number.

Two shuffled lists on paper are enough to test the decision rule. A script whose only acceptance condition is “opened the second row” fails before it reaches a real browser. Action completion and target identity require separate checks.
