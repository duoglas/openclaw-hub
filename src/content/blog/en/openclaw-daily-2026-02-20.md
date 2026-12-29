---
title: "February 20 document exercise: why a 940,000-token file can exceed a million-token plan"
description: "Reserve space for instructions, tool results, replies and revisions. A fictional packing list shows why a document smaller than the nominal window can still exceed the budget."
pubDate: 2026-02-20
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

A 940,000-token manual appears to leave 60,000 tokens in a million-token window. That margin may disappear before the workflow has finished gathering evidence and drafting an answer.

[Anthropic’s February 17 announcement](https://www.anthropic.com/news/claude-sonnet-4-6) described Sonnet 4.6’s million-token context window as a beta capability. This exercise assumes a shared planning ceiling of one million. Check actual accounting, output limits and access separately for the service you use.

## Pack the rest of the job first

| Reservation | Tokens |
|---|---:|
| Instructions and formatting rules | 12,000 |
| Material returned during the task | 35,000 |
| Planned answer | 16,000 |
| Revision margin | 10,000 |

The reservations total 73,000. That leaves 927,000 for the manual. The proposed file exceeds the plan by 13,000. Even removing the entire revision margin leaves a gap of 3,000. Check whether the same appendix was included twice before silently dropping the final pages.

## Decide what belongs together

Keep a definition and the exceptions that modify it in the same batch if the answer depends on comparing them. Process independent appendices separately. Leave a page-range inventory so the final reviewer can account for material that was split off.

If the initial estimate came from a page count, obtain a count suitable for the intended interface before applying this arithmetic. Scans, dense tables and prose do not justify the same tokens-per-page assumption. The result is a capacity plan, not a measured limit for every account.
