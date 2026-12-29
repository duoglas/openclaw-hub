---
title: "3 月 24 日算力效率｜比较每瓦产出之前，先核对电表装在哪里"
description: "从 NVIDIA DSX 参考设计中的能效目标出发，比较两套虚构服务的每焦耳合格输出。演示为什么只记录加速器功率可能颠倒排序。"
pubDate: 2026-03-24
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "zh"
---

[NVIDIA 3 月 16 日的 DSX 参考设计公告](https://nvidianews.nvidia.com/news/nvidia-releases-vera-rubin-dsx-ai-factory-reference-design-and-omniverse-dsx-digital-twin-blueprint-with-broad-industry-support)讨论了提高单位功率产出。实际评估时，一个很小的范围差异就能改变结论：两边记录的功率是不是都包含主机和配套设施？

## 两台虚构服务的计算

甲每秒输出 1200 个合格 token，加速器功率 600 W。乙每秒 1000 个，加速器功率 550 W。用每秒产出除以瓦数，得到每焦耳约 2.00 和 1.82 个 token，甲领先。

现在按完整服务测量，甲总功率 1000 W，乙总功率 700 W。保持产出不变，结果变成 1.20 和约 1.43，排序反过来了。这里没有测量公告中的设备，只用假数演示边界影响。

## 把采样时间对齐

同一段时间内累计通过验收的输出，再除以这段时间的总能耗。不能拿峰值生成速度除以空闲时的功率。若两边使用不同分词器，单位 token 也未必对应相同工作量，可以改用每千瓦时完成的合格任务数。
