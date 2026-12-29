---
title: "March 24 infrastructure exercise: where was the power meter placed?"
description: "Use two fictional services to compare accepted tokens per joule. Moving from accelerator power to whole-service power reverses the ranking without changing output."
pubDate: 2026-03-24
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[NVIDIA’s March 16 DSX reference design announcement](https://nvidianews.nvidia.com/news/nvidia-releases-vera-rubin-dsx-ai-factory-reference-design-and-omniverse-dsx-digital-twin-blueprint-with-broad-industry-support) discusses output relative to power. A comparison can change direction if the power readings cover different equipment.

## Calculate two boundaries

Service A produces 1,200 accepted tokens per second at 600 watts of accelerator power. Service B delivers 1,000 at 550 watts. Dividing tokens per second by watts yields about 2.00 and 1.82 tokens per joule. A leads.

Now measure the complete services at 1,000 watts for A and 700 watts for B. Holding output constant, the figures become 1.20 and about 1.43. B leads. These invented inputs illustrate accounting boundaries, not performance of the announced hardware.

## Align the measurement interval

Count accepted output over an interval and divide by total energy consumed during that same interval. Peak generation speed divided by idle power would not describe either operating state. If the services use different tokenizers, consider accepted tasks per kilowatt-hour instead. A token may not represent equivalent work across systems.
