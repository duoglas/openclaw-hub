---
title: "8 月 18 日指标审读｜从 Cosmos 到 Spectrum，五种数字为什么不能放在同一张速度榜？"
description: "把多模态能力、交换带宽、机架数量、CPU 工作负载和设施效率对应到各自的对象。通过一组单位检查，避免将硬件规格误用为应用性能。"
pubDate: 2026-08-18
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "zh"
---

前一版把几项旧消息集中列出，缺少可比较的指标。本次按测量对象重读五份资料。它们描述的是不同层级的问题。

## 今日要闻（5条）

### 1. 模态不是速度

[Cosmos 3 发布材料](https://nvidianews.nvidia.com/news/nvidia-launches-cosmos-3-the-open-frontier-foundation-model-for-physical-ai)列出文本、图像、视频和声音等能力。支持的输入输出种类不能换算成每秒能完成的任务。

### 2. 比特和字节

[Spectrum-6 说明](https://blogs.nvidia.com/blog/nvidia-spectrum-six-arrives-in-gigascale-ai-factories/)用 Tb/s 表示交换系统容量。写成同一数量的 TB/s 会把结果放大八倍。

### 3. 部件数量

[NVL72 机架说明](https://nvidianews.nvidia.com/news/nvidia-vera-rubin-platform)给出 GPU 和 CPU 的配置。即使设备数量翻倍，任务也未必可以完全并行。

### 4. 工作负载

[Vera CPU 文章](https://blogs.nvidia.com/blog/vera-cpu-eda/)提到芯片设计验证与模拟的早期测试。该工作负载上的提升不代表网页响应速度。

### 5. 单位能耗产出

[DSX 参考设计](https://nvidianews.nvidia.com/news/nvidia-releases-vera-rubin-dsx-ai-factory-reference-design-and-omniverse-dsx-digital-twin-blueprint-with-broad-industry-support)把基础设施效率作为目标。比较时还需相同的电力测量范围。

## 实战案例

试着给“系统快两倍”补上四项：相对谁、运行什么、计时起点和结束条件。缺少其中一项时，先写回能核实的原始规格。采购需要的是同一任务的可比较时间，而不是把五个最大数字拼在一起。
