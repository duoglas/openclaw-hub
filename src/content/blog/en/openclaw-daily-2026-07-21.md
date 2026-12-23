---
title: "July 21 CPU sizing: fifty requests per second do not imply fifty cores"
description: "Estimate processor demand from core time per request. Separate waiting from CPU work and calculate a simple utilization allowance before testing peak traffic."
pubDate: 2026-07-21
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[NVIDIA’s Vera CPU description](https://nvidianews.nvidia.com/news/nvidia-launches-vera-cpu-purpose-built-for-agentic-ai) identifies data processing and agentic inference as workloads. A request rate alone does not give a core count. The missing quantity is CPU time consumed by each request.

## Convert milliseconds into core-seconds

Suppose fifty requests arrive each second and each consumes forty milliseconds of single-core equivalent time. Demand is `50 × 0.040 = 2` core-seconds per second. To target average utilization no higher than 70%, divide two by 0.70 and round up to three cores.

A further 300 milliseconds waiting for a remote response should not automatically count as CPU work if the processor is idle during that wait. The delay matters for connections and concurrency, which require separate estimates.

Three cores are an average-capacity estimate under these assumptions. Bursts, serial stages, shared resources and system overhead can invalidate it. Check peak queues and response times before selecting real hardware.
