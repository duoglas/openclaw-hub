---
title: "AI / 科技日报（2026-08-13）"
description: "NVIDIA 发布 Alpamayo 2 Super，面向 Robotaxi 和自动驾驶，已在 Hugging Face 可用，并支持商业用途。"
pubDate: 2026-08-13
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "zh"
---

《AI、科技日报》  
2026-08-13 早报

## 今日要闻（5条）

1. NVIDIA 开放自动驾驶推理模型 Alpamayo 2 Super 商用

发生了什么：NVIDIA 发布 Alpamayo 2 Super，面向 Robotaxi 和自动驾驶，已在 Hugging Face 可用，并支持商业用途。官方称该模型基于 Cosmos 3 Super Reasoner，采用强化学习后训练，可用于自动驾驶长尾场景推理、合成数据、教师模型蒸馏等。

为什么重要：自动驾驶难点正从“识别物体”转向“理解复杂情境并作出可解释决策”。开放商用许可意味着车企、供应商可以在自有数据和安全流程中二次训练。

可能影响：自动驾驶研发门槛下降；“云端大模型推理 + 车端小模型部署”的路线会更常见；Robotaxi 竞争会更依赖数据闭环和安全验证能力。

来源：NVIDIA 官方博客，L1，已直抓。

2. NVIDIA 推出 Spectrum-6，AI 工厂进入“网络瓶颈”竞争阶段

发生了什么：NVIDIA 官方称 Spectrum-6 以太网交换系统开始进入全球超大规模 AI 工厂，带宽达到 102.4Tbps，是上一代容量的 2 倍，并将服务 Vera Rubin 平台。CoreWeave、Microsoft、Nebius、OCI、Tesla 等被列为早期采用方。

为什么重要：大模型训练和推理不只拼 GPU，跨 GPU 通信、集群同步和网络韧性正在决定 AI 工厂效率。

可能影响：云厂商会继续加码 AI 网络基础设施；企业使用大模型 API 的成本和速度，未来可能更多受“算力集群网络效率”影响。

来源：NVIDIA 官方博客，L1，已直抓。

3. Bristol Myers Squibb 部署 Vera Rubin AI 药物研发集群

发生了什么：NVIDIA 官方披露，BMS 正部署第二套 DGX SuperPOD，基于 8 套 DGX Vera Rubin NVL72 系统，用于药物发现、模型训练、预测和 agentic 工作流。官方称新系统每兆瓦性能最高可达替换基础设施的 10 倍。

为什么重要：AI 制药正在从“少数专家使用超算”转向“全体科学家可用的统一 AI 平台”。这代表 AI 在生命科学里开始进入生产流程，而不是单点试验。

可能影响：药企研发流程会更依赖预测优先、自动筛选和智能体工作流；算力平台厂商会更深入绑定药企研发基础设施。

来源：NVIDIA 官方博客，L1，已直抓。

4. 中国“AI+汽车”进入规模化应用与安全标准并行阶段

发生了什么：新华网报道，AI 正在推动汽车从交通工具转向智能终端和移动生活空间。文中提到华为乾崑智驾累计辅助驾驶里程超 122 亿公里、搭载豆包大模型的智能汽车超过 700 万辆；同时，中国《智能网联汽车 自动驾驶系统安全要求》（GB 44721—2026）拟于 2027 年 7 月 1 日实施。

为什么重要：中国智能汽车竞争焦点已从硬件配置转向模型、数据、座舱智能体和安全标准。

可能影响：高阶辅助驾驶会继续下沉到更多车型；车企宣传会更强调“端到端”“VLA”“智能座舱”；监管和强制标准会压缩激进功能上线空间。

来源：新华网，L2，已直抓。

5. Robotaxi 安全焦点从感知能力转向系统级可认证

发生了什么：NVIDIA 官方文章强调，Robotaxi 规模化部署不只需要感知和决策能力，还需要安全可认证操作系统、标准化软硬件接口、可验证 AI 护栏和上路前大规模验证。文章提到 Halos OS / DRIVE Hyperion 作为安全基础。

为什么重要：Robotaxi 的商业化关键不是“能不能跑 demo”，而是能否向监管、认证机构和公众证明系统在故障、边界条件、长尾场景下可靠。

可能影响：Robotaxi 产业会更重视安全栈、验证工具链和责任边界；只靠模型能力讲故事会越来越难。

来源：NVIDIA 官方博客，L1，已直抓。

## 实战案例

1. 普通开发者：边缘 AI / 机器人开发门槛继续下降

NVIDIA Jetson 官方案例强调，Jetson Orin Nano Super 等开发套件可用于计算机视觉、AI agent、机器人原型和边缘 AI 项目，官方标注 Orin Nano Super 具备 67 TOPS AI 性能。

可用启发：如果你只是想做本地视觉识别、小机器人、边缘推理，不一定从云端大模型 API 开始。先用小模型 + 本地设备跑通闭环，更便宜，也更可控。

来源：NVIDIA 官方博客，L1，已直抓。

2. 普通用户：买智能车时别只看“AI 大模型”宣传

新华网报道显示，智能座舱正在从语音助手升

## 证据矩阵

- 来源条目 1：NVIDIA 开放自动驾驶推理模型 Alpamayo 2 Super 商用 —— NVIDIA 发布 Alpamayo 2 Super，面向 Robotaxi 和自动驾驶，已在 Hugging Face 可用，并支持商业用途。官方称该模型基于 Cosmos 3 Super Reasoner，采用强化学习后训练，可用于自动驾驶长尾场景推理、合成数据、教师模型蒸馏等。
- 来源条目 2：NVIDIA 推出 Spectrum-6，AI 工厂进入“网络瓶颈”竞争阶段 —— NVIDIA 官方称 Spectrum-6 以太网交换系统开始进入全球超大规模 AI 工厂，带宽达到 102.4Tbps，是上一代容量的 2 倍，并将服务 Vera Rubin 平台。CoreWeave、Microsoft、Nebius、OCI、Tesla 等被列为早期采用方。
- 来源条目 3：Bristol Myers Squibb 部署 Vera Rubin AI 药物研发集群 —— NVIDIA 官方披露，BMS 正部署第二套 DGX SuperPOD，基于 8 套 DGX Vera Rubin NVL72 系统，用于药物发现、模型训练、预测和 agentic 工作流。官方称新系统每兆瓦性能最高可达替换基础设施的 10 倍。
- 来源条目 4：中国“AI+汽车”进入规模化应用与安全标准并行阶段 —— 新华网报道，AI 正在推动汽车从交通工具转向智能终端和移动生活空间。文中提到华为乾崑智驾累计辅助驾驶里程超 122 亿公里、搭载豆包大模型的智能汽车超过 700 万辆；同时，中国《智能网联汽车 自动驾驶系统安全要求》（GB 44721—2026）拟于 2027 年 7 月 1 日实施。
- 来源条目 5：Robotaxi 安全焦点从感知能力转向系统级可认证 —— NVIDIA 官方文章强调，Robotaxi 规模化部署不只需要感知和决策能力，还需要安全可认证操作系统、标准化软硬件接口、可验证 AI 护栏和上路前大规模验证。文章提到 Halos OS / DRIVE Hyperion 作为安全基础。

## 下一步行动（CTA）

- 先读核心定位：[什么是 OpenClaw](/zh/blog/what-is-openclaw/)
- 需要落地部署：[OpenClaw VPS 部署完整指南](/zh/blog/openclaw-vps-deployment-complete-guide/)
- 保障稳定性：[OpenClaw 模型回退策略](/zh/blog/openclaw-model-fallback-strategy/)
