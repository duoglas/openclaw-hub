---
title: "AI Agent Monitoring: What We Track, How We Alert, and What Broke"
description: "Real monitoring setup for production AI agents. Metrics that matter, alert thresholds that work, and the incidents that taught us what to track."
pubDate: 2026-12-27
tags: ["monitoring", "ai-agent", "production", "real-data", "alerts", "metrics", "2026"]
author: "Kuoo Team"
---

## Why Most AI Monitoring Is Useless

Most AI agent monitoring tracks:
- Uptime (is the service running?)
- Response time (is it fast?)
- Error rate (is it failing?)

These are infrastructure metrics. They tell you if the agent is *alive*, not if it's *working*.

We had an agent that was "up" and "fast" but was giving wrong answers 40% of the time. Our monitoring didn't catch it. A customer did.

Here's what we actually track now, and why.

## The Metrics That Matter

### 1. Task Completion Rate

**What it measures**: Percentage of agent requests that result in a correct, complete answer.

**How we measure it**: 
- Agent generates a response
- User confirms (thumbs up/down) or provides feedback
- Weekly manual review of 50 random interactions
- Correct = user confirmed OR no follow-up questions

**Our numbers**:
- Week 1: 62% completion rate
- Week 4: 78% completion rate
- Week 8: 85% completion rate (current)

**Alert threshold**: < 70% triggers investigation

**Why it matters**: An agent that's "up" but gives wrong answers is worse than no agent. Users lose trust and stop using it.

### 2. Context Retention

**What it measures**: Does the agent remember previous interactions in a conversation?

**How we measure it**:
- Multi-turn conversations tracked
- Agent asked to reference previous context
- Success = agent correctly recalls and uses context

**Our numbers**:
- Single-turn: 94% success
- 2-3 turns: 87% success
- 4+ turns: 71% success

**Alert threshold**: < 60% on multi-turn conversations

**Why it matters**: Context loss is the most common user complaint. "It forgot what I said" kills adoption.

### 3. Tool Usage Accuracy

**What it measures**: When the agent uses a tool (API call, database query, file operation), does it use it correctly?

**How we measure it**:
- Every tool call logged with parameters
- Success = tool returned expected result
- Failure = tool errored or returned wrong data

**Our numbers**:
- File operations: 96% accuracy
- API calls: 89% accuracy
- Database queries: 82% accuracy

**Alert threshold**: < 80% on any tool category

**Why it matters**: Tool failures are silent. The agent might say "I've completed the task" when the tool actually failed.

### 4. Hallucination Rate

**What it measures**: Percentage of responses containing fabricated information.

**How we measure it**:
- Weekly manual review of 100 random responses
- Fact-check against known sources
- Hallucination = invented data, wrong facts, made-up APIs

**Our numbers**:
- Week 1: 23% hallucination rate
- Week 4: 12% hallucination rate
- Week 8: 8% hallucination rate (current)

**Alert threshold**: > 15% triggers immediate review

**Why it matters**: Hallucinations destroy trust. One wrong answer can make users abandon the agent entirely.

### 5. Cost Per Task

**What it measures**: Actual API/token cost to complete a task.

**How we measure it**:
- Token usage tracked per request
- Cost calculated per model pricing
- Aggregated daily, weekly, monthly

**Our numbers**:
- Simple tasks: $0.03 average
- Complex tasks: $0.18 average
- Multi-step tasks: $0.42 average

**Alert threshold**: > $0.50 per task triggers optimization review

**Why it matters**: Costs add up fast. An agent that costs $0.50 per task and handles 1000 tasks/day costs $500/day. You need to know.

## The Alerting System

### Tier 1: Immediate (Page Someone)

- Service down (uptime < 99%)
- Hallucination rate > 25%
- Tool accuracy < 70%
- Cost per task > $1.00

**Response time**: 15 minutes
**Action**: Investigate immediately, consider disabling agent

### Tier 2: Daily Summary (Email)

- Completion rate < 75%
- Context retention < 70%
- Any tool accuracy < 85%
- Cost per task > $0.30

**Response time**: Next business day
**Action**: Review and optimize

### Tier 3: Weekly Report (Dashboard)

- All metrics trending
- Comparison to previous week
- Top failure cases
- Cost breakdown

**Response time**: Weekly review meeting
**Action**: Strategic decisions

## What Broke (And What It Taught Us)

### Incident 1: The Silent Failure

**What happened**: Agent was "up" and "fast" but completion rate dropped to 45%. Nobody noticed for 3 days.

**Root cause**: Model update changed the response format. Agent was technically working, but responses were unusable.

**Fix**: Added completion rate monitoring. Now alerts at < 70%.

**Lesson**: Uptime doesn't mean usefulness. Track task completion, not just service health.

### Incident 2: The Memory Leak

**What happened**: Context retention dropped from 87% to 34% over 2 weeks. Gradual decline, nobody noticed.

**Root cause**: Memory leak in the conversation state manager. Old conversations weren't being cleared.

**Fix**: Added context retention monitoring. Now alerts at < 60% on multi-turn.

**Lesson**: Gradual degradation is invisible without tracking. Monitor trends, not just point values.

### Incident 3: The Cost Spiral

**What happened**: Cost per task jumped from $0.12 to $0.67 overnight.

**Root cause**: A developer changed the prompt to include full file contents instead of summaries. Token usage exploded.

**Fix**: Added cost-per-task monitoring. Now alerts at > $0.50.

**Lesson**: Prompt changes have cost implications. Monitor costs, not just quality.

## Our Monitoring Stack

### Metrics Collection
- **Prometheus**: Time-series metrics (completion rate, response time, cost)
- **Loki**: Log aggregation (all agent interactions)
- **Grafana**: Dashboards and visualization

### Alerting
- **PagerDuty**: Tier 1 alerts (immediate)
- **Email**: Tier 2 alerts (daily summary)
- **Dashboard**: Tier 3 reports (weekly)

### Dashboards
- **Real-time**: Current completion rate, error rate, cost
- **Historical**: 7-day and 30-day trends
- **Per-agent**: Breakdown by agent type and use case

## What We Don't Track (And Why)

### Response Time (Mostly)

We track it, but it's not a primary metric. Fast but wrong is worse than slow but correct. We only alert if response time > 10 seconds.

### User Satisfaction (Surveys)

We send surveys, but response rate is 12%. Not enough data to be useful. We rely on completion rate and feedback instead.

### Model Accuracy (Benchmarks)

We don't run benchmarks on every model update. We test on real tasks, not synthetic tests. Benchmarks don't predict real-world performance.

## The Setup Guide

If you're setting up AI agent monitoring, start with these:

### Week 1: Basic Health
- Uptime monitoring
- Error rate tracking
- Response time tracking

### Week 2: Quality Metrics
- Task completion rate
- Tool usage accuracy
- Hallucination rate (manual review)

### Week 3: Business Metrics
- Cost per task
- User feedback tracking
- Context retention

### Week 4: Optimization
- Trend analysis
- Alert threshold tuning
- Dashboard refinement

**Total time to set up**: ~20 hours
**Total cost**: ~$50/month (monitoring tools)

## The Bottom Line

Monitoring AI agents is different from monitoring services. You need to track:

1. **Quality** (completion rate, hallucination rate)
2. **Accuracy** (tool usage, context retention)
3. **Cost** (per-task, per-user, per-month)

Infrastructure metrics (uptime, response time) are necessary but not sufficient. An agent can be "up" and "fast" and still be useless.

Track what matters. Alert on what breaks. Learn from what fails.

---

*Monitoring setup based on production experience with 3 AI agents over 8 months. Metrics and thresholds from actual incident response. Tools: Prometheus, Loki, Grafana, PagerDuty.*
