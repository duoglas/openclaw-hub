---
title: "August 4 edge memory exercise: does a 90 GB file fit a 128 GB device?"
description: "Separate total memory, resident model size, concurrent work and temporary allocations. A fictional peak shows why file size alone cannot establish runtime fit."
pubDate: 2026-08-04
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[NVIDIA’s July 28 Jetson article](https://blogs.nvidia.com/blog/build-ai-with-nvidia-jetson/) mentions 128 GB of memory for AGX Thor. The other numbers below are hypothetical, not hardware measurements.

## Measure residency instead of copying download size

Suppose the system and display already consume 18 GB and the loaded model occupies 90 GB. That leaves 20 GB. The 90 GB figure is an assumed resident measurement. A similarly sized download would not establish it.

At 8 GB per concurrent job, two jobs consume another 16 GB and leave four. A simultaneous 6 GB temporary allocation raises demand to 130 GB, exceeding the nominal capacity by two.

Use consistent GB or GiB units. Record idle, loaded and concurrent peak states. If temporary storage does not coexist with the job caches, summing unrelated peaks would overstate demand. The important measurement is what must be resident at the same moment.
