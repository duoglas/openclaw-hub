---
title: "8 月 13 日 AI 日报｜从 Spectrum-6 到自动驾驶：五条消息分别能证明什么？"
description: "回看 NVIDIA 的五篇原文，更正重复段落与错配的标题。用一个交换系统带宽的换算题，分清设备容量、单条连接和应用实际传输时间。"
pubDate: 2026-08-13
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "zh"
---

旧英文稿把同一段工业软件消息贴在两个标题下，其中一处本来应该说明 BMS 的计算集群。修订版将两种语言按同一组来源重排，未能对应的条目改为有原文的 SIGGRAPH 回顾。以下是截至本期可追溯的五篇厂商文章，并非 8 月 13 日当天的五项发布。

## 今日要闻（5条）

### 1. 8 月 4 日：Alpamayo 2 Super 商用范围

[NVIDIA 的模型公告](https://blogs.nvidia.com/blog/alpamayo-2-super-open-model-now-available/)称 Alpamayo 2 Super 可用于商业用途。对准备评估的团队，应先查所取版本的许可。允许商用不能替代整车的测试和准入。

### 2. 7 月 21 日：Spectrum-6 交换系统

[网络产品说明](https://blogs.nvidia.com/blog/nvidia-spectrum-six-arrives-in-gigascale-ai-factories/)把 102.4 Tb/s 列为交换系统容量。这个数字没有说明某一台服务器、某个端口或一个文件传输进程能获得多少带宽。

### 3. 7 月 20 日：BMS 的第二套计算集群

[关于 Bristol Myers Squibb 的报道](https://blogs.nvidia.com/blog/bristol-myers-squibb-building-life-science-industrys-most-advanced-ai-factory-on-nvidia-vera-rubin/)写的是正在部署第二套 DGX SuperPOD，由八套 DGX Vera Rubin NVL72 系统构成。这里的八是系统数，不是八座数据中心，也不是已经验收完成的日期。

### 4. 7 月 20 日：SIGGRAPH 图形与仿真主题

[大会报道](https://blogs.nvidia.com/blog/siggraph-news-2026/)讨论了神经渲染、世界模型和仿真。用于视觉测试时，画面看上去更真实和场景的几何关系正确是两项要求，不能只凭展示视频给后者打分。

### 5. 6 月 10 日：Halos OS 与系统安全

[原文](https://blogs.nvidia.com/blog/halos-os-robotaxi-safety/)讨论了 Halos Core 及其在系统中的位置。组件层面的认证不能直接扩大为所有使用该组件的车辆均获批准。文章后来在 9 月更新了平台名称，本期不将改名算成 8 月的新进展。

## 实战案例

把第二条的数字换算一下。以十进制计，102.4 Tb/s 除以 8 是 12.8 TB/s。这个换算只改变单位，不会为某台主机分配一条同样快的连接。

假设实验环境里一条独立链路是 100 Gb/s，传送一个 250 GB 文件。忽略开销，最快也要 `250 × 8 ÷ 100 = 20` 秒。若测得的是 80 Gb/s 有效吞吐量，则要 25 秒。采购验收时记录接收端实际字节数和耗时，别用交换系统总容量替代单条链路的读数。
