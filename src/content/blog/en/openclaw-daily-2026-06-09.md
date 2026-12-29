---
title: "June 9 AI brief: keeping a robot vision test separate from training footage"
description: "NVIDIA and LG described a simulation and deployment workflow. A fictional sorting example shows why holding out whole camera runs matters more than counting frames."
pubDate: 2026-06-09
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

A camera records the same carton for thirty seconds. A developer trains on odd frames and tests on even frames. The model identifies the carton. What does that tell us about a different conveyor? Very little: the test set contains near neighbors of the training images.

[NVIDIA’s announcement with LG](https://blogs.nvidia.com/blog/nvidia-and-lg-group-ai-factory/), dated June 7 on the page, describes an AI factory under development that would connect simulation, training, validation and deployment. One practical question for a smaller vision project is what the validation set actually holds apart.

## Assign a role to each recording

Imagine three fictional recordings of a sorting bench. Sample 100 images from each. Instead of distributing all 300 images at random, keep each run intact.

| Recording | Scene | Role |
|---|---|---|
| A | Morning, plain background | Training |
| B | Afternoon, plain background | Choose the recognition threshold |
| C | Afternoon, patterned background | Evaluate once after freezing the threshold |

The last row supplies one held-out recording, not 100 independent environments. If you inspect its failures and tune the threshold again, C has become development material. Reserve a fresh run for the next evaluation.

## Decide which change the comparison can explain

To investigate the background, keep camera angle, lighting and the assortment of cartons as similar as possible between B and C. Changing the carton design at the same time makes the result harder to attribute. In simulation, varying the random seed within one scene may still leave the same geometry on both sides of the split.

This example tests recognition in recorded images. It does not validate motion, human proximity or equipment failure behavior and cannot establish readiness for physical operation. The recordings and test design are illustrative, not LG results reported in the announcement.
