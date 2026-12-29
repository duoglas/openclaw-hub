---
title: "June 14 service archive: announcement dates cannot measure a user’s outage"
description: "Read Anthropic’s suspension and restoration notices separately. Four fictional observations illustrate when a duration can be bounded and when it must remain unknown."
pubDate: 2026-06-14
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[Anthropic’s June 12 statement](https://www.anthropic.com/news/fable-mythos-access) concerned suspended access to Fable 5 and Mythos 5. A [July 1 update](https://www.anthropic.com/news/redeploying-fable-5) later reported restored access. The second document postdates this issue. The difference between announcement dates is not every user’s downtime.

## Bound a single interruption

Imagine four observations: success at 10:00, failures at 10:05 and 10:15, then success at 10:20. Assuming one continuous interruption, the start lies between 10:00 and 10:05 and recovery between 10:15 and 10:20. The plausible duration is approximately ten to twenty minutes.

Without that continuity assumption, service could have recovered between the failures. Preserve failed observations and unobserved intervals instead of reporting the fifteen-minute midpoint as measured downtime.

This exercise uses no account records. A conclusion about a particular product, region or distribution channel needs observations from that scope.
