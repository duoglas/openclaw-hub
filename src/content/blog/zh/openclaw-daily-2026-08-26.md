---
title: "8 月 26 日采购复盘｜如何防止一块芯片、一次测试和两条价格消息被算成四笔节省？"
description: "按时间梳理 Jalapeño 的发布与测试，再对照项目容量、模型降价和席位优惠。用一份模拟支出表区分已经兑现的节省与尚无依据的预测。"
pubDate: 2026-08-26
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "zh"
---

成本预测表里最难填的一列往往是生效日期。供应商换了硬件、服务商改了费率和客户实际少付钱，未必发生在同一天。

## 今日要闻（5条）

### 1. 处理器首发

[OpenAI 与 Broadcom 6 月 24 日公告](https://openai.com/zh-Hans-CN/index/openai-broadcom-jalapeno-inference-chip/)介绍 Jalapeño 和双方合作。登记一次产品发布即可，不把预期效率直接折算为 API 折扣。

### 2. 同一产品的新证据

[8 月 25 日测试报告](https://openai.com/zh-Hans-CN/index/jalapeno-first-results/)补充 GPT-OSS 120B、DeepSeek R1 等模型的测试。它更新的是性能依据，不是第二款处理器。

### 3. 基础设施投入

[派克县项目公告](https://openai.com/zh-Hans-CN/index/openai-joins-ports-pike-project/)提出长期容量与分期建设预期。未来设施的规模不是当前客户可以抵扣的金额。

### 4. 可用于试算的费率

[7 月 30 日模型调价说明](https://openai.com/zh-Hans-CN/index/advancing-the-price-performance-frontier-with-gpt-5-6/)分别列出 Luna、Terra 的降幅。只有匹配型号、用量和生效时段的明细才能重算。

### 5. 失效的抵扣

[ChatGPT Business 原公告](https://openai.com/zh-Hans-CN/index/premium-seats-chatgpt-business/)在 8 月 25 日更新：高级席位已上线，首次添加席位的工作空间额度优惠已结束。不能拿旧标题给新订单预扣优惠。

## 实战案例

假设新费率生效后的账期，Terra 用量按旧价应付 200 美元，其他费用 60 美元。仅对 Terra 按 20% 降幅重算，得到 160 加 60，共 220 美元。没有额外的席位抵扣凭据，也没有合同约定硬件提速后再降价，所以只记 40 美元节省。

## 下一步行动（CTA）

核对自建服务成本时，先用[OpenClaw 简介](/zh/blog/what-is-openclaw/)划清软件范围，再对照[VPS 部署指南](/zh/blog/openclaw-vps-deployment-complete-guide/)列主机费用。若启用[模型回退](/zh/blog/openclaw-model-fallback-strategy/)，把备用调用按实际型号另计。
