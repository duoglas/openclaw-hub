---
title: "OpenClaw 接入 Telegram：重复收到同一条更新，怎样验证只建一张工单？"
description: "用本地 SQLite 模拟两个机器人与重复投递，验证工单去重、重启后的结果以及编号冲突。区分接收记录、建单结果和用户收到回复。"
pubDate: 2026-02-10
noindex: true
tags: ["openclaw", "telegram", "automation", "guide"]
category: "tutorial"
lang: "zh"
---

同一个人连续发送两次“我要改地址”，和系统把同一条更新投递两次，应该得到不同的处理。只按消息正文去重，会吞掉真实的第二次请求。

[Telegram Bot API 的 Update 定义](https://core.telegram.org/bots/api#update)说明 `update_id` 可用于识别重复更新。下面设计的是接在 OpenClaw 旁边的假想工单接收器，不是对其内置去重机制的描述。前提是接入层能拿到原始更新编号。

## 在临时目录里跑一次

```python
import sqlite3, tempfile
from pathlib import Path
with tempfile.TemporaryDirectory() as folder:
    path = Path(folder) / 'tickets.db'
    db = sqlite3.connect(path)
    db.execute('CREATE TABLE tickets(bot TEXT, uid INTEGER, PRIMARY KEY(bot, uid))')
    for event in [('A', 41), ('A', 41), ('B', 41), ('A', 42)]:
        db.execute('INSERT INTO tickets VALUES (?, ?) ON CONFLICT(bot, uid) DO NOTHING', event)
    db.commit()
    db.close()
    db = sqlite3.connect(path)
    print(db.execute('SELECT * FROM tickets ORDER BY bot, uid').fetchall())
    db.close()
```

预期输出 `[('A', 41), ('A', 42), ('B', 41)]`。A 的 41 号重复了一次，B 的 41 号是另一条工单。关闭并重新连接后再查，可以排除只在内存集合里做了去重。把最后一项改成 `('A', 41)`，输出应只剩两行。

## 三行工单不等于三条回复

若写库成功后消息发送失败，重新投递时遇到唯一键冲突，只能说明工单存在，不能据此跳过必要的回复核查。实际接入时应另记回执状态，先核对已有发送结果，再决定是否补发。

这个练习只验证数据库里的唯一性。未收到更新时，先看[消息无回复排查](/zh/blog/openclaw-telegram-troubleshooting-guide/)。业务要按订单合并多次咨询时，还需要另一套[会话和订单统计规则](/zh/blog/telegram-ai-automation-for-business-playbook/)。
