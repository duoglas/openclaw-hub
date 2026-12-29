---
title: "June 6 CVPR reading note: two billion simulated grasps are not two billion objects"
description: "Separate training records, distinct objects and held-out combinations in NVIDIA’s GraspGen-X overview. A small example contrasts two different 200-record tests."
pubDate: 2026-06-06
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[NVIDIA’s June CVPR research overview](https://blogs.nvidia.com/blog/cvpr-research-grasping-driving-agent-training/) describes generating two billion simulated grasps for GraspGen-X across object shapes and synthetic gripper configurations. The unit is a simulated grasp. It is not a distinct object or a successful real-world delivery.

## Equal sample sizes can test different questions

Imagine ten objects observed from one hundred angles each, for 1,000 records. Put eighty views of each object in training and twenty in testing. The test has 200 records, but every object also appears in training. This can test unfamiliar views without demonstrating generalization to unfamiliar objects.

Alternatively, hold out every record for two objects. The test still contains 200 records, but now those object identities are new. Testing an unfamiliar gripper would require another grouping decision.

This is a reading exercise, not a description of the paper’s actual split. Before citing a generalization result, check what remained unseen and whether the reported sample count refers to observations, objects or combinations.
