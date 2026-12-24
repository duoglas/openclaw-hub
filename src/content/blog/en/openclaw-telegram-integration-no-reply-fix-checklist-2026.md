---
title: "OpenClaw Telegram bot not replying: separate a 409 conflict from a webhook backlog"
description: "Identify the intended update receiver before changing Telegram settings. Two fictional queue readings show why a growing backlog is not a count of failed deliveries."
pubDate: 2026-03-02
tags: ["openclaw", "telegram", "troubleshooting", "webhook", "409", "guide"]
category: "guide"
lang: "en"
---

Read the explanation accompanying `409 Conflict`. A competing `getUpdates` request and an active webhook can both prevent polling. They call for different decisions.

## Identify the receiver

The [Telegram Bot API](https://core.telegram.org/bots/api#getting-updates) specifies that polling and webhooks are mutually exclusive. [OpenClaw’s Telegram documentation](https://docs.openclaw.ai/channels/telegram) describes long polling as the default and webhooks as optional. A default is not proof of the current deployment mode.

- **The message mentions another polling request.** Check whether the current host, an old deployment and a development instance are consuming the same bot’s updates. Identify the intended owner before intervening. Starting another polling script can itself create a conflict.
- **The message mentions an active webhook.** Establish whether webhook delivery is intentional. Failed polling alone does not show that the configured webhook is broken. Deleting it is not a connectivity test.
- **No conflict appears, but webhook delivery is late.** Have an authorized operator read the pending count and recent error time from `getWebhookInfo` using existing administrative tooling. Do not share the credential, callback address or raw response in a chat.

## Read the backlog as a balance

Suppose twelve updates are pending at 10:00 and seventeen at 10:05, with the last error at 10:04. The queue grew by five. That does not mean exactly five deliveries failed. Nine new arrivals and four successful deliveries produce the same change. Compare the error time with the receiving service’s records.

Even an empty queue does not prove a reply arrived. Trace a test message through processing, reply creation and delivery. For group-only symptoms, use the [conversation scope tests](/en/blog/openclaw-telegram-troubleshooting-guide/). Before replaying work, review [duplicate updates and ticket creation](/en/blog/openclaw-telegram-automation-playbook/).
