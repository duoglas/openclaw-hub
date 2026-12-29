---
title: "March 2 recovery drill: why an eighteen-minute recovery can still miss its target"
description: "Separate recovery time from the recovery point with a fictional backup timeline. A service may be available again while the restored data remains older than allowed."
pubDate: 2026-03-02
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

The previous issue mentioned a cloud interruption whose circumstances were not established. This exercise makes no claim about its location, cause or losses. [AWS’s disaster recovery overview](https://aws.amazon.com/what-is/disaster-recovery/) supplies the definitions, not evidence of that incident.

## Run two clocks

Suppose a records service stops at 10:00 and normal queries work again at 10:18. The latest usable copy represents 09:48. The agreed recovery time objective is twenty minutes and the recovery point objective is five minutes.

- Eighteen minutes elapsed before service returned. The time objective was met.
- The copy leaves twelve minutes between its recovery point and the interruption. If that is the only recoverable state, the five-minute data objective was missed.

This does not prove that twelve minutes of transactions disappeared. There may have been no new records, or a separate ledger might support replay. Identify the last confirmed business record and reconcile missing identifiers before declaring the exercise complete. A successful query alone establishes neither data freshness nor completeness.
