---
title: "April 3 model sizing: what do E, MoE and Dense mean for a Gemma 4 memory budget?"
description: "Read Google’s four model labels before estimating memory. Distinguish effective size from resident weights and calculate a conditional packing example in GiB."
pubDate: 2026-04-03
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[Google’s April 2 Gemma 4 announcement](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/) lists E2B, E4B, 26B MoE and 31B Dense. The first two are labeled Effective. Treating every number as the same definition of resident parameters would make a poor download plan.

## Calculate a conditional estimate

Suppose a particular artifact holds 31 billion parameters on the device, packed at exactly four bits each. Weights alone occupy `31 × 10⁹ × 4 ÷ 8 = 15.5 × 10⁹` bytes, about 14.44 GiB. That arithmetic neither guarantees such a file exists nor demonstrates that a 16 GiB device will run it.

A mixture-of-experts model may use only some experts for a given step. An inactive expert does not necessarily occupy zero memory. Loading and placement depend on the implementation.

## Obtain three facts before downloading

Check the actual artifact size, which weights reside together on the device and the extra cache required at the intended context and concurrency. Try alternative assumptions in the [memory estimator](/en/tools/#memory), then verify against the actual runtime.
