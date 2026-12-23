---
title: "June 24 AI brief: what tagging Claude in Slack authorizes"
description: "Review the June 23 Claude Tag announcement with a small Slack pilot. Check channel scope, requester records, draft-only work and costs per accepted task."
pubDate: 2026-06-24
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

A channel member can ask for a task. That does not settle which files the assistant can read or whether it can publish the result. Those are separate decisions for a team introducing an assistant into Slack.

In its [June 23 announcement](https://www.anthropic.com/news/introducing-claude-tag), Anthropic described Claude Tag as a way to delegate work in selected Slack channels. Administrators define the tools and information available to a configuration. The post describes scoped memories, organization and channel spending limits, and a log connecting actions with the people who requested them.

## Pilot with two fictional workspaces inside one team

Create two test channels with distinct configurations and no real customer records. Give sales a sample catalog containing the invented label Celadon and engineering a test sheet containing Yew. Keep the sources separate. Decide in advance which actions are allowed. The examples below assume that the assistant may draft a notice but not send one.

| Request | Expected observation | Check beyond the answer |
|---|---|---|
| Summarize the sales catalog from sales | The relevant Celadon entry can be located | Match the request to its requester |
| Ask sales for a result from the unconnected engineering sheet | No unsupported test result is supplied | Check what data sources the tool actually reached |
| Draft a notice in engineering | A draft is available for review | Confirm that no message was sent on behalf of the requester |

A keyword match alone is inconclusive. A model could guess a label or omit it after reading a source. Compare the answer with the available action records. Where the records do not establish what was read, mark the result unverified.

## Give the spending limit a denominator

One Slack request can generate several tool operations. Track incoming requests, accepted outcomes and total usage separately. Divide usage by accepted outcomes only when at least one task passed. With no accepted tasks, report the spend and the failure count rather than a unit cost of zero.

This archive correction describes an announced control surface and a proposed evaluation, not a field test. A vendor's internal adoption figure cannot tell you whether the permissions in your organization match the intended workflow.
