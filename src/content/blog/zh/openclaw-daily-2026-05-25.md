---
title: "AI / 科技日报（2026-05-25）"
description: "2026-05-25 早间版；Anthropic：AI 找漏洞进入“修复瓶颈”阶段；发生了什么：Anthropic 5月22日发布 Project Glasswing 初步更新，称其与约50个合作伙伴使用 Claude Mythos Pr。"
pubDate: 2026-05-25
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "zh"
---

《AI、科技日报》  
2026-05-25 早间版

## 今日要闻（5条）

1. Anthropic：AI 找漏洞进入“修复瓶颈”阶段

发生了什么：Anthropic 5月22日发布 Project Glasswing 初步更新，称其与约50个合作伙伴使用 Claude Mythos Preview，已发现超过1万个高危或严重漏洞；在开源扫描中，Mythos Preview 估计发现6202个高危/严重漏洞，其中已独立评估的样本真阳性率为90.6%。

为什么重要：AI 安全能力从“辅助分析”进入“规模化发现漏洞”。真正瓶颈不再是发现，而是验证、披露、修补。

可能影响：安全团队会更依赖 AI 扫描；开源维护者和企业安全团队压力上升；漏洞披露、补丁节奏、责任边界会成为行业焦点。

状态：已确认  
来源：Anthropic 官方

2. NVIDIA：GTC Taipei/COMPUTEX 预热，AI 基础设施继续加速

发生了什么：NVIDIA 官方博客持续更新 GTC Taipei at COMPUTEX 信息。NVIDIA Vera Rubin NVL72、Jetson Thor、Alpamayo 获 COMPUTEX 2026 Best Choice Awards；黄仁勋将在6月1日台北主题演讲。

为什么重要：NVIDIA 的重点从单颗 GPU 扩展到“AI 工厂”：机柜级系统、边缘机器人、自动驾驶平台一起推进。

可能影响：企业 AI 成本会继续围绕“每 token 成本、能耗、机柜级部署”竞争；机器人和自动驾驶开发者会更关注 Jetson Thor、Alpamayo 生态。

状态：已确认  
来源：NVIDIA 官方博客

3. OpenAI：Codex 更新，AI 编程助手更像“长期任务代理”

发生了什么：OpenAI 版本说明显示，5月21日 Codex 更新包括 Appshots、Goal mode 全量可用、浏览器标注改进、远程锁屏使用等能力。

为什么重要：AI 编程助手正在从“问答/补全”升级到“持续执行目标”的开发代理。

可能影响：普通开发者会更少写长提示，更多定义目标和验收标准；前端、浏览器调试、远程任务处理会变得更自动化。

状态：已确认  
来源：OpenAI Help Center 官方版本说明

4. Amazon Leo：低轨卫星网络已部署300+颗，下一次发射定于5月29日

发生了什么：Amazon 官方更新称，Amazon Leo 已完成11次任务，首年部署超过300颗低轨卫星；下一次 LA-07 任务计划于5月29日发射29颗卫星。

为什么重要：低轨卫星互联网竞争继续升温，Amazon 正从试验走向规模部署。

可能影响：偏远地区宽带、航空/海事连接、灾害通信会有更多选择；也会加剧轨道资源、频谱、商业定价竞争。

状态：已确认  
来源：Amazon 官方新闻页

5. 中国：AI 正加速进入教育、文旅、养老、影视等生活场景

发生了什么：新华网5月21日报道，2026世界数字教育大会聚焦“人工智能+教育”；同时提到人形机器人服务、AI 眼镜文旅体验、养老智能监测、AI 漫剧制作等案例。

为什么重要：中国 AI 落地不只在大模型厂商，也在教育、服务业、养老、内容生产等场景扩散。

可能影响：普通用户会更快接触到 AI 硬件和 AI 服务；行业侧会更重视数据治理、体验设计和线下交付能力。

状态：已确认  
来源：新华网

## 实战案例

1. 安全团队：AI 漏洞扫描要配“人工验证池”

Anthropic Glasswing 的关键启示是：AI 能大量发现疑似漏洞，但修复链路会卡在复现、定级、披露、打补丁。

可执行建议：企业不要只买 AI 扫描工具，还要同步建立 triage 流程：  
- 先按资产重要性排序  
- 高危项人工复现  
- 建立披露/补丁 SLA  
- 防止 AI 生成低质量漏洞报告淹没团队

2. 开发者：把 Codex 当“带验收标准的任务执行器”

OpenAI Codex 的 Goal mode 更适合这样用：  
“目标是什么 + 成功标准是什么 + 不允许做什么 + 如何验证”。

比如：  
“修复登录页移动端错位；成功标准是 375px、390px、430px 宽度下按钮不溢出；不要改接口；最后跑截图检查。”

## 证据矩阵

- 来源条目 1：Anthropic：AI 找漏洞进入“修复瓶颈”阶段 —— Anthropic 5月22日发布 Project Glasswing 初步更新，称其与约50个合作伙伴使用 Claude Mythos Preview，已发现超过1万个高危或严。
- 来源条目 2：NVIDIA：GTC Taipei/COMPUTEX 预热，AI 基础设施继续加速 —— NVIDIA 官方博客持续更新 GTC Taipei at COMPUTEX 信息。NVIDIA Vera Rubin NVL72、Jetson Thor、Alpamayo 获。
- 来源条目 3：OpenAI：Codex 更新，AI 编程助手更像“长期任务代理” —— OpenAI 版本说明显示，5月21日 Codex 更新包括 Appshots、Goal mode 全量可用、浏览器标注改进、远程锁屏使用等能力。
- 来源条目 4：Amazon Leo：低轨卫星网络已部署300+颗，下一次发射定于5月29日 —— Amazon 官方更新称，Amazon Leo 已完成11次任务，首年部署超过300颗低轨卫星；下一次 LA-07 任务计划于5月29日发射29颗卫星。
- 来源条目 5：中国：AI 正加速进入教育、文旅、养老、影视等生活场景 —— 新华网5月21日报道，2026世界数字教育大会聚焦“人工智能+教育”；同时提到人形机器人服务、AI 眼镜文旅体验、养老智能监测、AI 漫剧制作等案例。

## 下一步行动（CTA）

- 先读核心定位：[什么是 OpenClaw](/zh/blog/what-is-openclaw/)
- 需要落地部署：[OpenClaw VPS 部署完整指南](/zh/blog/openclaw-vps-deployment-complete-guide/)
- 保障稳定性：[OpenClaw 模型回退策略](/zh/blog/openclaw-model-fallback-strategy/)
