---
title: "AI / 科技日报（2026-06-30）"
description: "截至 2026-06-30 07:30；NVIDIA 官方称，Palantir 新智能引擎将使用 NVIDIA Nemotron 开放模型，面向美国政府机构和关键基础设施运营方，支持在隔离、可审计、客户自有基础设施中部署。"
pubDate: 2026-06-30
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "zh"
---

《AI、科技日报》
截至 2026-06-30 07:30

## 今日要闻（5条）

1. NVIDIA + Palantir：把 Nemotron 开放模型带进美国政府安全环境

发生了什么：
NVIDIA 官方称，Palantir 新智能引擎将使用 NVIDIA Nemotron 开放模型，面向美国政府机构和关键基础设施运营方，支持在隔离、可审计、客户自有基础设施中部署。

为什么重要：
这是“开放模型 + 主权/安全部署”的典型路线。政府、能源、交通、医疗等高敏行业不一定愿意把数据交给闭源云端模型，开放模型正在成为替代方案。

可能影响：
企业级 AI 竞争会从“谁的模型最强”转向“谁能在安全、合规、私有环境里跑起来”。对国产算力和行业大模型也有参考价值。

状态：已确认
主来源：NVIDIA 官方博客

---

2. Claude 模型在 Azure 上通过 NVIDIA GB300 Blackwell Ultra 正式可用

发生了什么：
NVIDIA 官方称，Anthropic Claude 模型已在 Microsoft Foundry 中正式可用，运行在 Azure 上的 NVIDIA GB300 Blackwell Ultra GPU 基础设施上。

为什么重要：
这说明头部大模型正在进一步进入企业云原生工作流。Claude 不只是聊天工具，而是被包装成 Azure 企业客户可直接调用的“智能体底座”。

可能影响：
企业部署 AI Agent 的门槛下降。微软、NVIDIA、Anthropic 的联盟也会继续挤压中小模型服务商的生存空间。

状态：已确认
主来源：NVIDIA 官方博客

---

3. Anthropic 推出 Claude Tag：AI 正在进入 Slack 团队协作场景

发生了什么：
Anthropic 发布 Claude Tag，先从 Slack 开始。企业团队可以在频道里 @Claude，让它读取授权频道和工具上下文，异步完成任务、跟进事项，并在权限范围内积累团队记忆。

为什么重要：
这是 AI 从“个人助手”进入“团队成员”的信号。它强调多人协作、频道记忆、异步执行和权限隔离，不再只是单人对话框。

可能影响：
未来企业协作软件会内置更多“可被 @ 的 AI 同事”。但同时，权限、审计、数据隔离会变成采购 AI 工具的核心问题。

状态：已确认
主来源：Anthropic 官方新闻稿

---

4. OpenAI 更新 ChatGPT：语音听写、个人金融、Codex Remote 等功能继续扩展

发生了什么：
OpenAI 版本说明显示，6月下旬 ChatGPT 更新包括：改进听写模型、美国用户个人金融体验扩展到 Plus 和 Android、Codex Remote 正式可用、GPT-4.5 在 ChatGPT 中退役。

为什么重要：
ChatGPT 的方向很清晰：从“问答产品”变成日常工作和生活入口。语音、金融、远程开发、任务管理都在被整合进同一个产品。

可能影响：
普通用户会更频繁把 ChatGPT 用在真实事务里。开发者则需要注意 Codex Remote、插件、远程工作区带来的权限和安全边界。

状态：已确认
主来源：OpenAI Help Center 版本说明

---

5. 中国发布“异算方舟”国产计算系统软件生态全栈平台

发生了什么：
新华网报道，中国科学院计算机网络信息中心、中国科学技术大学、中国科学院力学研究所、中科曙光等联合发布“异算方舟”。平台面向国产异构算力环境，包含算法库、代码转换大模型、自动化仿真智能体等能力。

为什么重要：
国产 AI 生态不只缺芯片，也缺软件迁移、科学计算工具链和应用适配。“异算方舟”瞄准的是国产 GPU 上科学软件能不能真正跑起来。

可能影响：
如果落地顺利，AI for Science、工程仿真、国产 GPU 适配会更容易规模化。但目前公开信息主要来自媒体报道，产业化效果仍需后续验证。

状态：已确认
主来源：新华网

---

## 实战案例（1-2个）

1. 团队协作：Claude Tag 的价值在“频道上下文”

适合场景：
产品、研发、运营、客服团队。

怎么用：
把 AI 放进指定 Slack 频道，只授权它访问必要工具和数据。团队成员直接 @Claude 分派任务，比如整理需求、追踪 bug、分析指标、生成周报。

关键启发：
AI Agent 真正有用，不是因为“更会聊天”，而是因为它能在正确权限内拿到上下文，并能异步推进任务。

---

2. 工程计算：异算方舟瞄准“国产 GPU 软件迁移”

适合场景：
科学计算、工程仿真、国产算力适配团队。

怎么用：
先选一个可复现的算法库、仿真任务或数据处理链路，验证代码转换、运行性能、依赖兼容和结果一致性，再决定是否扩大迁移范围。

关键启发：
国产算力替代不是只买硬件，软件栈、工具链、自动化迁移和验证指标才决定能否真正投入生产。

## 证据矩阵

- 来源条目 1：NVIDIA + Palantir：把 Nemotron 开放模型带进美国政府安全环境 —— NVIDIA 官方称，Palantir 新智能引擎将使用 NVIDIA Nemotron 开放模型，面向美国政府机构和关键基础设施运营方，支持在隔离、可审计、客户自有基础设施中部署。
- 来源条目 2：Claude 模型在 Azure 上通过 NVIDIA GB300 Blackwell Ultra 正式可用 —— NVIDIA 官方称，Anthropic Claude 模型已在 Microsoft Foundry 中正式可用，运行在 Azure 上的 NVIDIA GB300 Blackwell Ultra GPU 基础设施上。
- 来源条目 3：Anthropic 推出 Claude Tag：AI 正在进入 Slack 团队协作场景 —— Anthropic 发布 Claude Tag，先从 Slack 开始。企业团队可以在频道里 @Claude，让它读取授权频道和工具上下文，异步完成任务、跟进事项，并在权限范围内积累团队记忆。
- 来源条目 4：OpenAI 更新 ChatGPT：语音听写、个人金融、Codex Remote 等功能继续扩展 —— OpenAI 版本说明显示，6月下旬 ChatGPT 更新包括：改进听写模型、美国用户个人金融体验扩展到 Plus 和 Android、Codex Remote 正式可用、GPT-4.5 在 ChatGPT 中退役。
- 来源条目 5：中国发布“异算方舟”国产计算系统软件生态全栈平台 —— 新华网报道，中国科学院计算机网络信息中心、中国科学技术大学、中国科学院力学研究所、中科曙光等联合发布“异算方舟”。平台面向国产异构算力环境，包含算法库、代码转换大模型、自动化仿真智能体等能力。

## 下一步行动（CTA）

- 先读核心定位：[什么是 OpenClaw](/zh/blog/what-is-openclaw/)
- 需要落地部署：[OpenClaw VPS 部署完整指南](/zh/blog/openclaw-vps-deployment-complete-guide/)
- 保障稳定性：[OpenClaw 模型回退策略](/zh/blog/openclaw-model-fallback-strategy/)
