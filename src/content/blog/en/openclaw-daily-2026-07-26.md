---
title: "July 26 AI brief: what a 200 MW expansion tells you about daily electricity use"
description: "Read the NAVER Sejong target in megawatts, then calculate megawatt-hours from a fictional load profile. Check the meter boundary before estimating a bill or GPU power."
pubDate: 2026-07-26
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

A project announcement gives a capacity of 200 megawatts. A finance worksheet asks for electricity use over a day. Copying the number across misses both the duration and the varying load.

[NVIDIA’s July 23 account of its Korean partnerships](https://blogs.nvidia.com/blog/ai-summit-korea-partners-and-nvidia/) describes plans by NAVER, Brookfield and NVIDIA to expand the AI facility at GAK Sejong to 200 MW, representing roughly 100,000 GPUs. The figures describe an expansion target. They do not provide a daily meter trace for the facility.

## Reconcile a fictional day

Suppose a meter at a single fixed boundary reports the following average power levels. These values are invented to illustrate the units and do not describe actual operations in Sejong.

| Interval | Duration | Average power | Energy |
|---|---:|---:|---:|
| Midnight to 08:00 | 8 hours | 80 MW | 640 MWh |
| 08:00 to 20:00 | 12 hours | 150 MW | 1,800 MWh |
| 20:00 to midnight | 4 hours | 110 MW | 440 MWh |

The total is 2,880 MWh. Dividing by 24 hours yields an average of 120 MW. A flat 200 MW for a full day would instead give 4,800 MWh. The difference of 1,920 MWh reflects two different assumptions, not demonstrated energy savings.

## Locate the meter before comparing numbers

A campus reading may include cooling and power distribution. An IT equipment reading has a different boundary. Dividing a campus power target by a planned device count cannot establish the measured draw of one GPU.

For an electricity budget, request readings at a defined boundary and the applicable time-of-use rates. Check separately for peak demand or contracted capacity charges. For device selection, ask for measurements of the relevant hardware under the intended workload. Neither question is answered by the expansion headline alone.
