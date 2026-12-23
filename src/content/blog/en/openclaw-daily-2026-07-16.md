---
title: "July 16 model customization: record the base, the derivative and the live endpoint"
description: "Read NVIDIA’s Nemotron Labs examples as a catalog problem. Keep an earlier evaluation reproducible when a stable application name starts pointing to another model."
pubDate: 2026-07-16
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[NVIDIA’s July 14 Nemotron Labs article](https://blogs.nvidia.com/blog/nemotron-open-models-ai-trust-control-customize/) discusses organizations adapting open models to particular uses. Two teams saying they use Nemotron need not share the same weights, tools or settings.

## Replace an ambiguous entry

Imagine a test record that says “support model passed Monday.” On Friday a maintainer changes the model behind the support application. The application name stays the same. The record no longer identifies what passed.

Give the base version an identifier such as `base-1`, the derivative `support-3` and the application endpoint `desk`. When the endpoint switches to `support-4`, add a dated assignment rather than editing Monday’s evaluation. A single derivative may serve multiple endpoints.

These are invented labels. Distribution rights and source-data permissions require separate review. Loading a model inside an organization does not itself establish permission to publish it.
