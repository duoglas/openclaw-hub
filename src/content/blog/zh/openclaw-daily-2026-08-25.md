---
title: "8 月 25 日性能数据核查｜每千瓦吞吐量和单次响应速度能排在同一列吗？"
description: "分开读 Jalapeño 测试、Groq 3 LPX、Jetson 新品、NVLink Fusion 和旧款开发板介绍。用两台虚构机器说明总吞吐领先也可能更耗电。"
pubDate: 2026-08-25
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "zh"
---

给设备排榜之前，把每个数字的分母圈出来。每秒、每千瓦和相对上一代不是同一种比较。

## 今日要闻（5条）

### 1. 单位功耗的产出

[OpenAI 8 月 25 日测试](https://openai.com/zh-Hans-CN/index/jalapeno-first-results/)报告 Jalapeño 系统的单位功耗吞吐和延迟。引用厂商结果应保留模型、负载与对照系统，不作独立实测结论。

### 2. 生成速度的适用范围

[8 月 24 日 Groq 3 LPX 公告](https://nvidianews.nvidia.com/news/nvidia-groq-3-lpx-now-in-full-production-with-world-class-speed-for-agentic-ai)讨论智能体编程等对延迟敏感的任务。生成阶段的速度不包括用户等待工具返回结果的全部时间。

### 3. 两倍是和谁比

[8 月 25 日 Orin Nano 2 公告](https://nvidianews.nvidia.com/news/nvidia-announces-jetson-orin-nano-2-robotics-computer-to-redefine-entry-level-edge-ai)用上一代作推理性能对照。比较采购备选时，先确认自己的旧设备是否就是公告中的基准。

### 4. 相似的名字

[7 月 28 日 Jetson 指南](https://blogs.nvidia.com/blog/build-ai-with-nvidia-jetson/)介绍 Orin Nano Super 等设备。记录测试板时保留完整型号，不能只写 Nano。

### 5. 互连不是模型跑分

[NVLink Fusion 首发材料](https://nvidianews.nvidia.com/news/nvidia-nvlink-fusion-semi-custom-ai-infrastructure-partner-ecosystem)日期是 2025 年 5 月 18 日，重点是半定制基础设施和伙伴生态，不是本周新出的推理榜。

## 实战案例

假设相同任务与质量下，甲每秒完成 120 件、耗电功率 3 kW，乙每秒完成 100 件、功率 2 kW。按总量甲领先；除以功率后，甲每千瓦每秒 40 件，乙 50 件。若另有单次响应时限，仍需记录逐次延迟，两列平均数都答不了。
