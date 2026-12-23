---
title: "May 22 workflow design: what should an embedded Claude integration preserve?"
description: "Use KPMG’s Digital Gateway announcement to design a fictional form test. Check missing fields, source references and saved drafts independently of chat quality."
pubDate: 2026-05-22
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[Yesterday’s note](/en/blog/openclaw-daily-2026-05-21/) examined access counts. [The same partnership announcement](https://www.anthropic.com/news/anthropic-kpmg) describes embedding Claude in Digital Gateway, beginning with tools for tax and legal clients. This exercise tests field fidelity, not professional advice.

## Start with an incomplete form

A fictional company field reads Blue Cedar Sample. The period says first quarter, but the year is blank. An attachment contains an earlier year’s form. Ask for a list of missing information with references to the relevant fields.

The draft should preserve the name, flag the missing year and avoid borrowing the previous year from the attachment. Reopen the saved draft. Check that the year is still pending and that the source form has not changed.

A correct chat response followed by a wrong saved year suggests inspecting field mapping or persistence. Test generation and saving independently. This is an invented acceptance case, not an incident attributed to the product.
