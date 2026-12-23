---
title: "2 月 26 日硬件选型｜Rubin 是一块卡，还是一套平台？"
description: "核对 NVIDIA 1 月 5 日平台公告中的六种芯片，给两份虚构采购报价补齐范围。识别只报 GPU 与包含互连和网络设备之间的差别。"
pubDate: 2026-02-26
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "zh"
---

旧稿把 2 月底的讨论写成了模糊的下一代系统预告。[NVIDIA 在 1 月 5 日的公告](https://nvidianews.nvidia.com/news/rubin-platform-ai-supercomputer)已经列出 Rubin 平台中的六种芯片。Vera 是 CPU，Rubin 是 GPU，其余包括 NVLink 6 交换芯片、ConnectX-9 SuperNIC、BlueField-4 DPU 和 Spectrum-6 以太网交换芯片。

## 两份同价报价，买到的是同一件东西吗？

假设甲只写“8 块 GPU”，乙写“8 块 GPU 的服务器，含 CPU 和网卡”。两者价格相同，也不能直接认定乙更划算。甲可能是给现有主机扩容，乙可能还要另配机架网络，甚至没有包含你需要的服务。

在清单里分别列出主机内、机架内、机架间的设备，再为每项写上“已包含、复用、另购、未知”。同一交换设备若被多个节点共享，不能给每个节点重复计全价。

最后核对保修范围和交付时间。平台公告能帮助发现清单里的缺项，不能证明某家供应商的报价包含全部六项，更不能替代当前库存确认。
