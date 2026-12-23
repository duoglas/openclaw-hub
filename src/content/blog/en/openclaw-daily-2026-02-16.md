---
title: "OpenClaw maintenance, February 16: score the task after a model fallback"
description: "Use four fictional tickets to distinguish a backup model response from an accepted result. Count calls, recovered tasks and unresolved writes."
pubDate: 2026-02-16
noindex: true
tags: ["openclaw", "daily", "automation"]
category: "guide"
lang: "en"
---

A backup model answers after the primary request times out. That proves something returned. If the next step is a database import, a paragraph of advice might still be unusable.

## Define acceptance independently of the provider

Suppose each classification must return only `ticket` and `priority`. The ticket must match the input and the priority must come from the allowed set. Apply the same test to both paths. All rows below are synthetic and assume that both services have been approved for this type of data.

| Ticket | Primary | Backup | Accepted? |
|---|---|---|---|
| T1 | Valid fields | Not called | Yes |
| T2 | Timeout | Valid fields | Yes |
| T3 | Timeout | Advice in prose | No |
| T4 | Valid fields | Not called | Yes |

Four tickets received some output. Three passed the contract. The primary was called four times and the backup twice. The backup recovered one of two attempted handoffs. Six calls are not six completed tasks, and a response on every ticket is not a perfect completion rate.

## Distinguish a timeout from an authorization decision

A missing permission, an impermissible data transfer or a service restriction is a reason to stop and consult the responsible owner. It is not a reason to try another provider. Even an approved backup needs the appropriate data scope and tool permissions for this particular task.

A timeout after a write is a separate problem. The original service may have updated the ticket even if the acknowledgment was lost. Check for an existing result using the task reference before considering another write. A second notification does not undo the first one.

## What to carry into a pilot review

Record the number of attempted calls, the number of tasks meeting the contract and the extra cost incurred by the backup separately. Include time spent waiting on the original request in the user's elapsed time. For a numerical example of that last point, see [measuring throughput with failed requests included](/en/blog/local-llm-benchmark-qwen-vs-llama-vs-mistral-real-tasks/).
