---
title: "August 13 AI brief: five NVIDIA claims and a bandwidth calculation"
description: "Five dated sources replace a duplicated report. A worked example distinguishes switch capacity from the time to transfer a 250 GB file."
pubDate: 2026-08-13
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

The previous English edition repeated the same industrial software paragraph under two different headings, including one about Bristol Myers Squibb. This correction aligns both languages to the dated articles below and replaces an unmatched item with a documented SIGGRAPH recap. These are five vendor reports available by the issue date, not five launches on August 13.

## Top 5 Stories

### 1. August 4: commercial use of Alpamayo 2 Super

[NVIDIA’s model announcement](https://blogs.nvidia.com/blog/alpamayo-2-super-open-model-now-available/) describes commercial availability. Review the license for the exact release being considered. Commercial use rights do not establish vehicle approval or readiness for operation.

### 2. July 21: the Spectrum-6 switch system

[The networking announcement](https://blogs.nvidia.com/blog/nvidia-spectrum-six-arrives-in-gigascale-ai-factories/) gives 102.4 Tb/s as a switch system figure. It does not tell a buyer what bandwidth will be available to a single port, server or file transfer.

### 3. July 20: a second computing cluster for BMS

[The Bristol Myers Squibb announcement](https://blogs.nvidia.com/blog/bristol-myers-squibb-building-life-science-industrys-most-advanced-ai-factory-on-nvidia-vera-rubin/) describes a second DGX SuperPOD being deployed with eight DGX Vera Rubin NVL72 systems. Eight counts systems, not data centers. Deployment in progress is not a dated acceptance record.

### 4. July 20: rendering and simulation at SIGGRAPH

[NVIDIA’s conference report](https://blogs.nvidia.com/blog/siggraph-news-2026/) covers neural rendering, world models and simulation. In a visual evaluation, realism and correct scene geometry are distinct requirements. A convincing demonstration video alone cannot establish the latter.

### 5. June 10: the role of Halos OS

[The system safety article](https://blogs.nvidia.com/blog/halos-os-robotaxi-safety/) describes the role of Halos Core. A certification claim about a component cannot establish approval for every vehicle incorporating it. A later September naming update on the page is not an August product event.

## Practical Cases

Take the switch figure from item two. In decimal units, 102.4 terabits per second divided by eight gives 12.8 terabytes per second. Converting units does not allocate a connection of that size to a particular host.

Consider instead a fictional 100 Gb/s link and a 250 GB file. Ignoring overhead, the lower bound is `250 × 8 / 100 = 20` seconds. At an effective transfer rate of 80 Gb/s it takes 25 seconds. For an acceptance test, record the bytes received at the destination and the elapsed time. A switch-wide specification does not measure either one.
