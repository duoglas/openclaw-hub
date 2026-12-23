---
title: "AI / 科技日报（2026-06-06）"
description: "OpenAI 优化 ChatGPT 长期记忆，并开放 Lockdown Mode，用更自动的上下文更新和能力隔离降低数据外泄风险。"
pubDate: 2026-06-06
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "zh"
---

《AI、科技日报》  
2026-06-06 早报

## 今日要闻（5条）

1. OpenAI 更新 ChatGPT 记忆，并向所有登录用户开放 Lockdown Mode  
发生了什么：OpenAI 6月4日发布说明：ChatGPT 记忆会更自动地更新上下文，减少过期/矛盾记忆；Lockdown Mode 向所有登录用户开放，可限制联网、深度研究、Agent、文件下载等能力，降低提示注入导致的数据外泄风险。  
为什么重要：AI 产品开始把“长期记忆”和“安全隔离”同时推到主功能区。  
可能影响：普通用户会得到更个性化的回答；企业和高敏感用户会更重视“何时关联网能力”。  
来源：https://help.openai.com/zh-hans-cn/articles/6825453-chatgpt-%E5%8F%91%E5%B8%83%E8%AF%B4%E6%98%8E

2. NVIDIA 在韩国强调下半年 AI 基建与物理 AI  
发生了什么：NVIDIA CEO 黄仁勋到访首尔，称 Grace Blackwell 表现良好，Vera Rubin 已进入 full production；下半年 AI 基础设施建设会很忙，并点名韩国在机器人、物理 AI、存储制造等方向的机会。  
为什么重要：AI 竞争继续从“模型发布”转向“算力供应链+主权 AI+机器人落地”。  
可能影响：韩国半导体、存储、机器人产业链可能成为 NVIDIA 下一阶段重点合作对象。  
来源：https://blogs.nvidia.com/blog/korea-ecosystem-2026/

3. NVIDIA 发布 CVPR 物理 AI 研究：抓取、自动驾驶、虚拟智能体训练  
发生了什么：NVIDIA Research 在 CVPR 展示三项研究：GraspGen-X 用 20亿次模拟抓取训练通用抓取基础模型；LCDrive 用潜在表示降低自动驾驶推理 token 成本；NitroGen 用 1000+ 游戏、4万小时交互训练 embodied agent。  
为什么重要：机器人和自动驾驶的瓶颈正在从“能不能看懂”转向“能不能泛化、低延迟、低成本执行”。  
可能影响：机器人抓取、车端推理、游戏/仿真训练会更快工程化。  
来源：https://blogs.nvidia.com/blog/cvpr-research-grasping-driving-agent-training/

4. 中国各省“十五五”规划中，AI 和算力成为最大共识  
发生了什么：新华社报道，各省级“十五五”规划纲要密集发布，所有省市均提及“人工智能”和“算力”，30个省市提及“大模型”；北京、浙江、上海、广东被描述为第一梯队。  
为什么重要：中国 AI 产业进入区域分工阶段，不再只是单点模型竞赛。  
可能影响：北京偏模型与原始创新，长三角偏算力/芯片/产业链，珠三角偏应用落地，中西部偏算力支撑。  
来源：https://www.news.cn/tech/20260605/2fbcc2bd25a34d5daa05a12babf53f59/c.html

5. 中国启动 6G 创新发展部省协同试点  
发生了什么：新华社报道，工信部组织开展 6G 创新发展部省协同试点专项行动，目标到2029年形成一批自主创新 6G 技术方案、业务场景和终端产品，支撑商用落地。  
为什么重要：6G 被明确与 AI、卫星互联网、无线感知、具身智能、低空经济等融合。  
可能影响：通信设备、芯片器件、操作系统、新型终端、工业制造和低空经济会提前进入试点窗口。  
来源：https://www.news.cn/tech/20260605/bb6cce60d3cd49e9983409cbb11aea32/c.html

## 实战案例（1-2个）

1. 高敏感工作可考虑开启 Lockdown Mode  
适用场景：处理合同、源代码、财务、客户资料、公司内部文档。  
做法：需要查网页/跑 Agent 时再打开联网能力；默认编辑、总结、分析阶段尽量限制外部服务。  
价值：降低提示注入、恶意网页、外部文件诱导泄露信息的风险。

2. 机器人/自动驾驶团队应关注“仿真数据+低 token 推理”  
NVIDIA 的 GraspGen-X、LCDrive、NitroGen 都指向同一趋势：用大规模仿真训练泛化能力，同时减少部署端推理成本。  
对创业团队来说，重点不是追最大模型，而是把“仿真数据、端侧延迟、任务成功率”做成闭环。

## 证据矩阵

- 来源条目 1：OpenAI 更新 ChatGPT 记忆，并向所有登录用户开放 Lockdown Mode —— OpenAI 6月4日发布说明：ChatGPT 记忆会更自动地更新上下文，减少过期/矛盾记忆；Lockdown Mode 向所有登录用户开放，可限制联网、深度研究、Agent、文件下载等能力，降低提示注入导致的数据外泄风险。
- 来源条目 2：NVIDIA 在韩国强调下半年 AI 基建与物理 AI —— NVIDIA CEO 黄仁勋到访首尔，称 Grace Blackwell 表现良好，Vera Rubin 已进入 full production；下半年 AI 基础设施建设会很忙，并点名韩国在机器人、物理 AI、存储制造等方向的机会。
- 来源条目 3：NVIDIA 发布 CVPR 物理 AI 研究：抓取、自动驾驶、虚拟智能体训练 —— NVIDIA Research 在 CVPR 展示三项研究：GraspGen-X 用 20亿次模拟抓取训练通用抓取基础模型；LCDrive 用潜在表示降低自动驾驶推理 token 成本；NitroGen 用 1000+ 游戏、4万小时交互训练 embodied agent。
- 来源条目 4：中国各省“十五五”规划中，AI 和算力成为最大共识 —— 新华社报道，各省级“十五五”规划纲要密集发布，所有省市均提及“人工智能”和“算力”，30个省市提及“大模型”；北京、浙江、上海、广东被描述为第一梯队。
- 来源条目 5：中国启动 6G 创新发展部省协同试点 —— 新华社报道，工信部组织开展 6G 创新发展部省协同试点专项行动，目标到2029年形成一批自主创新 6G 技术方案、业务场景和终端产品，支撑商用落地。

## 下一步行动（CTA）

- 先读核心定位：[什么是 OpenClaw](/zh/blog/what-is-openclaw/)
- 需要落地部署：[OpenClaw VPS 部署完整指南](/zh/blog/openclaw-vps-deployment-complete-guide/)
- 保障稳定性：[OpenClaw 模型回退策略](/zh/blog/openclaw-model-fallback-strategy/)
