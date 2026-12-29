---
title: "April 4 billing correction: why ten six-second jobs can incur ten minutes of charges"
description: "Withdraw an unsupported rental-price comparison and calculate two instance lifecycles. A per-start minimum is not a minimum charge for every application request."
pubDate: 2026-04-04
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

The archive quoted a broad GPU rental increase without matching region, configuration and term. We withdraw that figure. [The EC2 On-Demand pricing page](https://aws.amazon.com/cn/ec2/pricing/on-demand/) distinguishes per-second and hourly billing and describes a sixty-second minimum. Confirm the rules for the specific operating system and product.

## Compare two execution plans

Assume an eligible instance billed by the second with a sixty-second minimum per independent start. Ten jobs take six seconds each. Ignore startup and cleanup for this example.

- Start and terminate a separate instance for each job. Ten minimum charges total 600 seconds.
- Run all ten jobs sequentially in one instance before terminating it. Sixty seconds of work incur one sixty-second minimum.

Both arrangements perform one minute of useful computation. The difference comes from separate billing lifecycles, not a one-minute surcharge on every request.

Isolation, simultaneous deadlines or significant startup overhead may rule out reuse. Retain the start and stop times for each instance before reconciling charges. This example does not establish a market-wide GPU price change.
