---
title: "February 19 OpenClaw brief: model selection and long context need separate checks"
description: "Read the v2026.2.17 notes as two distinct capabilities. Use a four-cell acceptance table to record which model and input size were actually confirmed."
pubDate: 2026-02-19
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

Sonnet 4.6 appears in a model picker after an upgrade. Can the team now send an entire manual? The menu establishes that the client recognizes an option. It does not identify the model used for a particular request or establish that the intended input size is available.

[OpenClaw’s v2026.2.17 release notes](https://github.com/openclaw/openclaw/releases/tag/v2026.2.17) list two changes separately. One concerns Sonnet 4.6 support across aliases and defaults, including compatibility handling. Another provides opt-in support for the one-million-token context beta for Opus and Sonnet. The release page records February 18 UTC. A version label is not necessarily the publication date.

## Record two independent observations

| Target model confirmed | Intended length accepted | Defensible conclusion |
|---|---|---|
| No | No | Only the release notes have been checked |
| Yes | No | Selection confirmed, length unknown |
| No | Yes | The long input was accepted, actual model unknown |
| Yes | Yes | Both checks passed for this sample and environment |

“No” means unconfirmed here, not necessarily failed. If the actual model is unavailable, leave that field unknown instead of inferring it from an alias. Record only the minimum non-sensitive observations, not an entire runtime report.

Even the final row does not show that the model understood an exception buried on page 80. That requires a reading test with a known answer. This table is a proposed acceptance method, not a report of a deployment we tested.
