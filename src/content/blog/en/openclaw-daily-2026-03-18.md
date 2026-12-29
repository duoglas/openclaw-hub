---
title: "March 18 GTC hardware breakdown: what does the 72 in NVL72 count?"
description: "Read the rack specification in NVIDIA’s Vera Rubin announcement. Expand a fictional two-rack order into components without counting both a parent asset and its children."
pubDate: 2026-03-18
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[NVIDIA’s March 16 platform announcement](https://nvidianews.nvidia.com/news/nvidia-vera-rubin-platform) discusses GPU racks, CPU racks and other specialized racks. The NVL72 rack described in the release integrates 72 Rubin GPUs and 36 Vera CPUs. Those are component counts for a particular rack, not a bill of materials for every deployment.

## Expand a two-rack order

Assume two racks of that configuration with no separate CPU rack ordered. The nominal totals are 144 GPUs and 72 CPUs. An inventory can retain two parent rows with component records underneath. Sum the child rows for GPU totals rather than multiplying the parent quantities again.

A separate CPU rack mentioned elsewhere in the announcement is not automatically a required accessory for every NVL72 purchase. Check the actual quotation before adding it to the order.

## Count usable equipment separately

Record ordered, delivered and accepted quantities independently. If both racks arrive but one has not passed acceptance, the delivery count alone cannot establish 144 usable GPUs. This calculation describes the published configuration, not measured throughput.
