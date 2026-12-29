---
title: "July 4 AI brief: why 48 GPU-hours might not fit an eight-GPU job"
description: "Compare three rental windows with the same total GPU-hours. The Sharon AI and Firmus announcements describe capacity plans, not a reservation for any customer."
pubDate: 2026-07-04
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

A job needs eight compatible GPUs in one pool for six uninterrupted hours. The dashboard shows 48 GPU-hours available. Can the job start? The total is necessary, but it leaves out the shape of the reservation.

[NVIDIA’s July 1 partnership announcement](https://blogs.nvidia.com/blog/nvidia-unlocks-ai-compute-at-scale-capital-partners-to-power-ai-infrastructure-buildout/) describes Sharon AI deploying up to 40,000 GB300 GPUs. It also describes a Firmus campus in Batam, Indonesia, expected to scale to as many as 170,000 GPUs. A deployment ceiling and a future campus target are not a list of idle machines available to a particular tenant.

## Three offers with the same total

Consider these fictional alternatives. The job cannot pause, resize or span separate pools. Hardware compatibility is assumed for the calculation.

| Offer | Concurrent GPUs | Continuous window | GPU-hours | Fits? |
|---|---:|---:|---:|---|
| A | 4 | 12 hours | 48 | Too few devices |
| B | 12 | 4 hours | 48 | Too little time |
| C | 8 | 6 hours | 48 | Meets both requirements exactly |

Offer C still leaves no margin for staging data or exporting results. If each of those operations holds the same devices for fifteen minutes, the reservation must span 6.5 hours, or 52 GPU-hours. If staging happens elsewhere, do not bill that time twice.

## Write the reservation as one complete request

Specify the permitted region, device and memory requirements, simultaneous count, interconnect, start and end times with time zone, preemption policy and overrun handling. Ask which terms are confirmed and which remain on a waiting list. An hourly price comparison only makes sense across offers that satisfy the same constraints.

The [previous brief on cloud revenue sharing](/en/blog/openclaw-daily-2026-07-03/) examined how a payment might be allocated. This exercise addresses a separate decision: whether the work will fit into a bookable interval at all.
