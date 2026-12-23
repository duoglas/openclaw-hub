---
title: "3 月 18 日 GTC 硬件拆解｜NVL72 里的 72 指什么？"
description: "按 NVIDIA 3 月 16 日公告核对机架内 Rubin GPU 与 Vera CPU 数量。用两机架清单练习部件计数，避免将整个平台与单种机架重复相加。"
pubDate: 2026-03-18
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "zh"
---

[NVIDIA 的 Vera Rubin 平台公告](https://nvidianews.nvidia.com/news/nvidia-vera-rubin-platform)同时列出 GPU 机架、CPU 机架以及其他用途的机架。读到 NVL72 时，关键是先看它对应哪一层。公告描述的一套 NVL72 机架集成 72 个 Rubin GPU 和 36 个 Vera CPU。

## 两个机架怎么填资产表？

假设只订两套上述配置，没有单独增购 CPU 机架。按规格展开，得到 144 个 GPU 和 72 个 CPU。资产表可以保留两条整机记录，再给每条挂上子部件清单。汇总 GPU 时只数部件，不把整机行再乘一次 72。

一种常见误算是把公告中另外介绍的 CPU 机架当成每套 NVL72 的必配附件。除非报价确实列明，不能因为两个产品出现在同一份公告里就替采购单增加设备。

## 数量正确还差哪一步？

交付验收时分别核对订购数量、实际到货和可使用数量。即使两套都到货，其中一套尚未完成验收，也不能直接报告已有 144 个 GPU 可供任务使用。这里计算的是标称部件数，不是性能测试。
