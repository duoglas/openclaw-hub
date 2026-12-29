---
title: "OpenClaw and Telegram: test whether a repeated update creates a second ticket"
description: "Run a local SQLite exercise with two fictional bots, repeated deliveries and a reopened database. Separate ticket uniqueness from confirmation that a reply reached the user."
pubDate: 2026-02-10
noindex: true
tags: ["openclaw", "telegram", "automation", "guide"]
category: "tutorial"
lang: "en"
---

A person can send “change my address” twice. A delivery system can also deliver one update twice. Deduplicating by message text cannot distinguish those cases.

The [Telegram Bot API Update definition](https://core.telegram.org/bots/api#update) describes `update_id` as a way to recognize repeated updates. This example models an adjacent ticket receiver, not an assertion about OpenClaw internals. It assumes the receiving layer exposes the original update identifier.

## Try a temporary database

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

Expect `[('A', 41), ('A', 42), ('B', 41)]`. Bot A’s repeated 41 creates no extra row. Bot B’s 41 remains independent. Reopening the database tests persistence beyond an in-memory set. Replace the final event with `('A', 41)` and only two rows should remain.

## Three tickets do not prove three replies

Suppose the receiver commits the row but the outgoing response fails. A later uniqueness conflict proves that the ticket exists. It does not establish successful notification. Keep delivery state separately and reconcile any previous send before deciding whether another reply is necessary.

This exercise tests storage only. If no update arrives, start with the [Telegram troubleshooting guide](/en/blog/openclaw-telegram-troubleshooting-guide/). Combining separate inquiries about a single order requires [business counting rules](/en/blog/telegram-ai-automation-for-business-playbook/) instead.
