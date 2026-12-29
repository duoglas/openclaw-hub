---
title: "June 23 AI brief: how much storage does a one-kilometer climate grid need?"
description: "Use the JUPITER climate example to estimate output size on a small fictional grid. Separate spatial resolution, saved time slices and data precision from forecast accuracy."
pubDate: 2026-06-23
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

A one-kilometer resolution describes a spatial scale. It does not specify a file size or promise that tomorrow’s rainfall will land within a kilometer of a forecast location.

In a [June 22 account of JUPITER at Forschungszentrum Jülich](https://blogs.nvidia.com/blog/jupiter-exascale-supercomputing-science/), NVIDIA describes global climate work using ICON, including interactions between the ocean, atmosphere and land. We can borrow the spatial scale for a storage exercise without pretending to reproduce the model’s actual grid or simulation.

## Start with a square on paper

Take a fictional flat region 100 kilometers on each side. For each cell, save three variables at four bytes each, for one instant and one vertical level. Ignore coordinates, headers and compression.

| Cell width | Cell count | Bytes per saved slice |
|---|---:|---:|
| 2 km | 50 × 50 = 2,500 | 30,000 |
| 1 km | 100 × 100 = 10,000 | 120,000 |

Halving the width doubles the number of cells in each direction. The saved slice therefore grows by a factor of four. At the finer resolution, 24 hourly snapshots take 2,880,000 bytes. Saving every fifteen minutes gives 96 slices and 11,520,000 bytes for the same day.

## What prevents a direct extrapolation?

A global simulation need not use square cells. It can have many vertical levels, different numeric formats for different variables and multiple output schedules. Its internal calculation step need not equal the interval between saved files. Ask for the output variable list and inspect a representative file before estimating storage, including coordinates and compression.

Then ask what a downstream reader must recover. A daily regional mean may be enough for a dashboard. It cannot reconstruct a short peak at a single location. Deciding which questions will need answers is part of the storage design, not merely a choice of disk size.
