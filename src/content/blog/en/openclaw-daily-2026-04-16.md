---
title: "April 16 AI brief: which files should leave an agent workspace?"
description: "Use an invented two-file delivery to test missing outputs, unexpected drafts and empty files. A sandbox does not decide which artifacts a recipient should receive."
pubDate: 2026-04-16
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[OpenAI’s April 15 Agents SDK announcement](https://openai.com/zh-Hans-CN/index/the-next-evolution-of-the-agents-sdk/) describes work across files and native sandbox execution. A sandbox defines where work takes place. A delivery manifest defines which results should leave that workspace.

## Exercise a two-file contract

Request `summary.txt` and `totals.csv`. The resulting directory contains a completed summary, an empty totals file and an unfinished `notes.txt`. A check for at least two files would accept the directory.

Compare names first. Nothing requested is missing, but there is an unexpected draft. Check content next. The totals file exists but has no rows. Finally, use two invented input amounts, 7 and 9, and require both the spreadsheet and the summary to report 16.

## Decide what to retain after a failed check

Keep diagnostics available for review without treating the entire working directory as a delivery attachment. Set aside the extra draft, regenerate the missing content and compare the two outputs again. Even correct files do not authorize a recipient or a send operation. This exercise describes acceptance criteria and does not send anything.
