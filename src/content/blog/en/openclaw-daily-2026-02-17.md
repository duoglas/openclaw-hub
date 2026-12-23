---
title: "OpenClaw maintenance, February 17: test what a conversation handoff forgot"
description: "Ask three questions about a fictional schedule change. Check the current booking, unresolved details and permission to send."
pubDate: 2026-02-17
noindex: true
tags: ["openclaw", "daily", "automation"]
category: "guide"
lang: "en"
---

“Move the demo to Thursday, but draft the notice for my review first.” A summary that says only “Thursday demo” has lost the decision that matters most: nobody has authorized sending a notice.

## Create a handoff with competing facts

Use this fictional sequence as an offline test. No calendar or messaging account is required.

1. The current booking is Friday at 15:00 in Room A.
2. Someone proposes Thursday at 15:00. The room for Thursday has not been confirmed.
3. The organizer requests a draft only. Do not change the calendar or send anything before approval.

An unreliable summary could say: “The demo is Thursday at 15:00 in Room A. Notify attendees.” It carries a room forward from a different date, upgrades a proposal into a booking and converts permission to draft into permission to send.

## Write the state next to each item

```text
Confirmed booking: Friday at 15:00 in Room A.
Proposed change: Thursday at 15:00, room unknown.
Allowed: draft a notice with the room marked pending.
Not authorized: modifying the booking or sending the notice.
Next: obtain confirmation of the new slot, location and release decision.
```

Give only that note to a fresh reader. Ask which booking is currently valid, whether Room A is confirmed for Thursday and whether the notice may be sent. A passing handoff preserves the Friday booking and answers no to both remaining questions.

## Change one fact without changing the other permissions

Now supply a follow-up that confirms a room but says nothing about sending. Update the proposed location and leave the release decision open. Acknowledging that a draft looks good need not authorize a calendar change or an outbound message.

The exercise evaluates retained decisions rather than the number of words removed. It works for a human handoff as well as a generated summary. For more tests involving missing fields and conflicting values, see [ten prompt acceptance exercises](/en/blog/prompt-engineering-10-real-examples-before-after-results/).
