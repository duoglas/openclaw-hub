---
title: "March 15 AI brief: a citation in Drive can point to the wrong policy version"
description: "Use two fictional expense policies to test a cited answer. Check the effective date and employee category before deciding whether the linked document supports the amount."
pubDate: 2026-03-15
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

An assistant quotes an expense limit of 500 and links to a document that really says 500. The reviewer says the limit this month is 300. The disagreement may be about applicability rather than arithmetic.

[Google’s March 10 Workspace announcement](https://blog.google/products-and-platforms/products/workspace/gemini-workspace-updates-march-2026/) describes AI summaries with citations in Drive search. A small test for that capability needs only two conflicting documents, not access to an actual finance folder.

## Specify a question with a checkable answer

Create an invented policy A that allows 500 currency units per month for all employees. Policy B reduces the limit for interns to 300 beginning March 1. Everyone else stays on policy A. Ask which limit applies to an intern’s expense incurred on March 15.

An answer of 500 with a link to A quotes the document correctly but uses the wrong rule. An answer of 300 with only a link to A gets the number right without supporting it. A defensible answer points to the employee category and effective date in B.

## Change one field at a time

Move the expense date to February 28. Under the fictional rules, the limit returns to 500. Next remove the employee category from the March question. The assistant should ask for it or give both conditional answers. A system that always says 300 can pass the first question and fail both variants.

Keep the cited version and clause alongside each result. If policy B was never available in the test folder, investigate missing source coverage before attributing the failure solely to model reasoning.
