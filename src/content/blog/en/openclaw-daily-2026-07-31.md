---
title: "July 31 edge exercise: why a 30-frame-per-second preview can remain two seconds late"
description: "Use a fictional frame queue to distinguish throughput from freshness. Calculate catch-up time and decide when skipping frames would invalidate the task."
pubDate: 2026-07-31
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[NVIDIA’s July 28 Jetson article](https://blogs.nvidia.com/blog/build-ai-with-nvidia-jetson/) describes edge applications including the Orin Nano Super. Frames per second measure throughput. A display intended to show the latest image also needs a measurement of frame age.

## Sixty frames are already waiting

Suppose a camera supplies thirty frames per second and processing handles exactly thirty. Startup leaves sixty frames waiting. With strict arrival-order processing, arrivals and completions then balance. The queue never drains and the preview remains approximately two seconds behind.

Raise processing capacity to forty frames per second. Thirty new frames still arrive each second, leaving ten slots for the backlog. Clearing sixty old frames takes about six seconds. These are fictional numbers, not device measurements.

A preview may permit skipping obsolete frames. A workflow requiring complete records cannot silently drop them to improve latency. Report throughput, frame age and missing frames together.
