---
title: "Telegram support automation: distinguish acknowledgments from resolved customer issues"
description: "Reconcile seven messages against four fictional orders. Measure automated resolution, human handoff and open cases without counting a reopened request as a success."
pubDate: 2026-02-10
noindex: true
tags: ["telegram", "ai", "automation", "business"]
category: "guide"
lang: "en"
---

An instant “received” message can be followed by another complaint the next morning. Counting that acknowledgment as resolution makes a dashboard look better than the service feels.

## Choose the unit of work

Use one issue per order in this fictional queue. Observe each for 48 hours from the first inquiry. Every message receives an automatic acknowledgment. If an issue reopens, count its state at the end of the window once.

| Order | Messages | Events within 48 hours | Final state |
|---|---:|---|---|
| A | 3 | Tracking details supplied automatically; customer confirms | Automated resolution |
| B | 1 | A person completes an address change | Human resolution |
| C | 2 | Bot closes issue; customer returns and a person takes over | Open |
| D | 1 | Waiting for more information | Open |

All seven messages were acknowledged, a rate of 100%. One of four issues was resolved automatically, or 25%. Both B and C reached a person, a handoff rate of 50%. Two issues remain open. Handoffs overlap with open cases, so these percentages are not slices of one pie.

## Avoid penalizing recent arrivals

Order E arrived two hours ago. Label it pending observation rather than a failure or an automatic success. Compare weekly cohorts only after each included issue has had its full 48 hours.

When the same event is delivered repeatedly, [deduplicate the update identifier](/en/blog/openclaw-telegram-automation-playbook/) first. When a customer actually sends three different messages, preserve three message records while assigning them to one issue for reporting. Both counts serve a purpose.
