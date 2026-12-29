---
title: "7 月 12 日 Agent 评测｜Nemotron 没重新训练，为什么跑分仍会变化？"
description: "读 NVIDIA 与 LangChain 的 Deep Agents 评测说明，分清模型权重与外层工作流。用四格对照找出缺少哪一次运行就不能单独归因。"
pubDate: 2026-07-12
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "zh"
---

[NVIDIA 7 月 8 日的文章](https://blogs.nvidia.com/blog/nemotron-langchain-agents-open-stack/)称，LangChain 针对 Nemotron 3 Ultra 调整了 Deep Agents 的运行框架，相关改进没有重新训练模型。原文谈的是模型和运行框架一起完成任务的表现。仅按模型名称抄一列分数，会丢失影响结果的重要条件。

## 比较表里缺了哪一格？

设有甲、乙两个模型和原版、调整版两套框架。已有的结果是甲配原版、乙配调整版。两条结果即使使用完全一样的试题，仍同时改变了两个因素。

要看乙受框架影响多大，就补乙配原版。要看在原版框架下模型差异多大，就比较甲配原版和乙配原版。如果甲也能使用调整版，第四格还能检查改动是不是只对乙有效。

不要把不兼容的组合记成零分。记录无法运行的原因，保留任务、工具范围和截止时间。这样才能解释是在比较完整系统，还是只比较其中一个部件。
