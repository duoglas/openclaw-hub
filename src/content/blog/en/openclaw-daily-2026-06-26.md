---
title: "June 26 retrieval engineering: faster indexing need not mean faster answers"
description: "Read the NVIDIA and AWS vector indexing claim against its CPU-only baseline. Separate document readiness, retrieval latency and answer generation before timing a search."
pubDate: 2026-06-26
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[NVIDIA’s June 23 AWS article](https://blogs.nvidia.com/blog/nvidia-aws-ai-production-scale/) discusses cuVS and vector indexing for Amazon OpenSearch Serverless. The reported improvement of up to ten times concerns building a vector index against CPU-only builds. It is not a promise that an individual search will finish ten times faster.

## Locate the wait

Imagine a knowledge base whose nightly index used to take 100 minutes to build. Even if a new run finishes in ten, the ninety minutes saved first affect when fresh documents become searchable. Queries against already indexed material may take exactly as long as before.

Record three intervals: submission to searchable document, question to retrieved candidates, and candidates to complete answer. A missing correction from yesterday points first to the ingestion interval. A slow answer on every query calls for checking the other two.

Hold the collection and query set fixed and verify index completeness. A faster run that skipped half the material is not a valid comparison.
