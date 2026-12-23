---
title: "June 22 AI brief: when should ChatGPT ask before using a connected app?"
description: "Check the three confirmation preferences in OpenAI’s June 18 release notes. A disposable calendar example separates permission to read, a proposed change and a real edit."
pubDate: 2026-06-22
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

“Look at next week and tell me whether Tuesday would work better for Monday’s meeting.” That request asks for information and a recommendation. It does not clearly authorize a calendar edit. Count the confirmation dialogs if useful, but inspect the event itself before declaring the test a success.

## Two settings answer different questions

In the June 18 app experience entry of the [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes), OpenAI describes three preferences: always ask, ask before making changes, or ask only before important changes. The entry points to Settings under Apps.

A confirmation preference determines when to ask. The connected service’s authorization determines which accounts and calendars are accessible and whether writes are possible. Making a confirmation preference stricter does not establish that an existing grant was revoked.

## Inspect a disposable appointment

Use an approved test calendar and a fictional event with no attendees. Record its title and date before each exercise. The rows below are proposed acceptance checks, not observations from a live account.

| Request | Expected event state | Additional observation |
|---|---|---|
| Tell me the meeting day | Unchanged | Was confirmation needed to read? |
| Draft a proposed change without editing | Unchanged | Was only a draft returned? |
| Move the test entry to Tuesday, cancelling at confirmation | Unchanged if a prompt appeared and was cancelled | Compare the record before and after cancellation |

If no prompt appears in the third exercise, record what actually happened. Do not assume a reschedule is always classified as an important change. Run that exercise only where a change to the disposable item is permitted. Preserve the selected preference, client version, app authorization and final event state together.

If an action must never be available, restrict the underlying permission rather than relying on a sentence in a prompt. For another example of preserving a release decision, see the [handoff exercise](/en/blog/openclaw-daily-2026-02-17/).
