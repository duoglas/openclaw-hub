---
title: "February 14 analytics exercise: both pages improved but aggregate CTR fell"
description: "Calculate a fictional Search Console example from clicks and impressions. Separate improvements within groups from changes in traffic mix and avoid averaging percentages."
pubDate: 2026-02-14
noindex: true
tags: ["openclaw", "daily", "automation"]
category: "guide"
lang: "en"
---

[Google’s Search Console performance guide](https://support.google.com/webmasters/answer/7576553?hl=en) defines click-through rate as clicks divided by impressions. The following two mutually exclusive groups are fictional, not traffic figures for this site.

| Group | Earlier clicks / impressions | Later clicks / impressions |
|---|---:|---:|
| A | 90 / 900 | 11 / 100 |
| B | 2 / 100 | 27 / 900 |

A improves from 10% to 11%. B improves from 2% to 3%. Yet the combined rate falls from 92/1000, or 9.2%, to 38/1000, or 3.8%. Total impressions are unchanged. More impressions now belong to the lower-rate group.

## Hold the mix constant

Using the earlier impression weights of 90% and 10%, the later standardized rate is `0.9 × 11% + 0.1 × 3% = 10.2%`. This is not the observed site rate. It isolates the effect of changing composition.

In an actual review, align dates, filters and aggregation rules. Do not assume every exported page row adds up to the complete property total. Mark unavailable days as unknown rather than replacing them with zero.
