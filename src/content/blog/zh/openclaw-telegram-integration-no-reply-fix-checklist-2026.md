---
title: "OpenClaw 的 Telegram 机器人不回复：409 冲突和 Webhook 积压怎么区分？"
description: "从 Telegram 更新的接收方式入手，判断轮询冲突、Webhook 投递失败和接收后处理失败。用两次队列读数演示如何决定下一步。"
pubDate: 2026-03-02
tags: ["openclaw", "telegram", "troubleshooting", "webhook", "409", "guide"]
category: "guide"
lang: "zh"
---

收到一条 `409 Conflict`，先看完整错误是在说另一个 `getUpdates` 请求，还是在说当前设置了 Webhook。两个错误可能使用同一个状态码，处理方式不同。

## 先确认谁在收更新

[Telegram Bot API](https://core.telegram.org/bots/api#getting-updates)把 `getUpdates` 和 Webhook 列为互斥的接收方式。[OpenClaw 的 Telegram 文档](https://docs.openclaw.ai/channels/telegram)说明默认采用长轮询，也可以配置 Webhook。默认值不是这台实例的现状。

- **提示另一个轮询请求。** 对照部署清单，核实正式实例、旧主机和测试环境有没有同时接收同一机器人的更新。先确认负责人和预期接收者，不要再开一个临时轮询脚本做测试。
- **提示 Webhook 已设置。** 先确认是否本来就应由 Webhook 接收。若是，轮询报错不能证明现有 Webhook 故障。不要把删除 Webhook 当成连通性检查。
- **没有冲突，但 Webhook 消息延迟。** 请有权限的维护人从现有管理工具读取 `getWebhookInfo` 的待投递数量和最近错误时间。不需要在聊天里传递令牌、回调地址或完整响应。

## 怎样读积压变化

模拟读数：10:00 有 12 条待投递，10:05 有 17 条，最近一次错误发生在 10:04。五分钟内净增加五条，并不代表恰好有五条失败。期间可能新增九条，同时成功投递四条。先按错误时间对照接收端记录。

若队列回到零，仍要检查同一条测试消息有没有进入处理器、是否产生回复，以及回复是否送到预期会话。若只有群聊失败而私聊正常，转到[按会话范围排查](/zh/blog/openclaw-telegram-troubleshooting-guide/)。重试前先考虑[重复更新与工单去重](/zh/blog/openclaw-telegram-automation-playbook/)。
