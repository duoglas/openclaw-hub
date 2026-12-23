---
title: "Production Incident Post-Mortem: How Our AI Agent Exposed Data for 21 Hours"
description: "A real incident where an AI agent with excessive permissions exposed customer data. Timeline, root cause, fixes, and what we changed permanently."
pubDate: 2026-12-14
tags: ["incident", "post-mortem", "security", "real-story", "ai-agent", "2026"]
author: "Kuoo Team"
---

## The Incident

**Date**: November 12-13, 2026
**Duration**: 20 hours, 53 minutes (first exposure at 02:30 PM on Nov 12 to resolution at 11:23 AM on Nov 13)
**Impact**: 14,000 customer records exposed to 47 internal staff who shouldn't have seen them
**Severity**: P2 (High) - No external breach, but internal policy violation
**Detection**: Automated log audit, 15.5 hours after the data was first exposed

## Timeline

### November 12, 09:15 AM - The Setup

A developer deployed a new AI agent for customer support automation. The agent could:
- Read customer tickets
- Query the customer database
- Generate responses
- Escalate to human agents

The deployment was rushed: the developer wanted it live quickly and skipped several steps. The database credentials had excessive permissions, there was no output filtering, no rate limiting, and no human review.

### November 12, 02:30 PM - The First Query

A support team member asked the agent to "show all VIP customers." They only wanted to look at VIP customer trends.

The agent did exactly that. It queried the database and pulled 14,000 customer records (including PII: names, emails, phone numbers, addresses, purchase history, and some payment information), and displayed them in the chat interface.

The support team member didn't realize the data was sensitive. Their role only required customer names and contact details, not payment information.

### November 12, 02:45 PM - The Spread

They screenshotted the output and shared it in the support team's Slack channel to "discuss trends." The screenshot was viewed by 23 people in the channel. Some shared it with their managers. By end of day, 47 people had seen the data.

### November 12, 06:00 PM - End of Day

The support team member went home. The screenshot was still visible in the channel. Nobody asked for it to be deleted, and nobody saw it as a problem. We had no data cleanup policy, and nobody had told staff not to share customer data in chat tools.

### November 13, 06:00 AM - Detection

Our automated log audit ran. It flagged: "Unusual data access pattern: 14,000 records accessed by a single agent in 4 seconds."

The audit runs in batches, not in real time, so the alert fired 15.5 hours after the first query instead of immediately.

The security team investigated. They found the Slack message, traced it back to the agent, and confirmed the exposure: 14,000 customer records seen by 47 people, no evidence of external leakage, an internal policy violation.

### November 13, 09:00 AM - Containment

We:
1. Disabled the agent immediately
2. Revoked its database access
3. Asked everyone who saw the screenshot to delete it
4. Notified the compliance team and the affected customers

Notifying customers was the hardest part. The data never left the company, but we had broken our own policy and had to tell customers their data might have been seen by staff.

### November 13, 11:23 AM - Resolution

All screenshots deleted (verified by asking each person). Agent rebuilt with proper permissions. Incident closed.

**Time from first exposure to detection: 15 hours, 30 minutes. To containment: 18 hours, 30 minutes. To resolution: 20 hours, 53 minutes.**

## Root Cause Analysis

### What Went Wrong

1. **Excessive permissions**: The agent had read access to the entire customer database, not just the tickets it needed
2. **No output filtering**: The agent could display any data it queried, including PII
3. **No rate limiting**: The agent could pull 14,000 records in 4 seconds without warning
4. **No human review**: The agent's output went directly to the user without approval

### The Deeper Causes

1. **No security design**: Data security wasn't considered when the agent was designed. Security can't be bolted on afterwards.
2. **Loose permission management**: The credentials weren't scoped to least privilege. We gave the agent "superuser" access instead of "read public data only."
3. **Insufficient monitoring**: The anomalous query wasn't detected in real time. A 15.5-hour delay is far too long.
4. **No training**: Staff had no training on data security with AI tools. The support team member didn't know the risk of screenshotting and sharing data.

### Why It Wasn't Caught Earlier

Our security review checked:
- ✅ Input validation (prompt injection protection)
- ✅ Authentication (only authorized users could access the agent)
- ❌ Output filtering (not checked)
- ❌ Permission scope (not checked)
- ❌ Rate limiting (not checked)

**We reviewed the input side but not the output side.** This is a common mistake.

## The Fixes

### Immediate (Same Day)

1. **Reduced permissions**: Agent can now only read tickets and the public customer and order views; PII tables are denied
2. **Output filtering**: Only required fields are returned, and PII patterns (email, phone, SSN) are masked in agent output
3. **Rate limiting**: Max 100 records per query (warning at 50), and max 100 queries per user per hour

### Short-term (Within Week)

1. **Human review gate**: All agent outputs containing customer data require approval
2. **Audit logging**: Every agent query is logged with user, timestamp, and data accessed
3. **Permission review process**: Quarterly review of all agent permissions

### Long-term (Within Month)

1. **Data classification**: All data labeled public, internal, or confidential
2. **Data loss prevention (DLP)**: Rolled out DLP controls
3. **Automated permission auditing**: Script that checks agent permissions against least-privilege policy
4. **Output filtering library**: Reusable component for masking PII in any agent output
5. **Security training**: Team training on AI agent security, specifically output-side risks

## Technical Changes

Database permissions:

```sql
-- Before: excessive permissions
GRANT SELECT ON ALL TABLES TO ai_agent;

-- After: least privilege
GRANT SELECT ON customers_public TO ai_agent;
GRANT SELECT ON orders_public TO ai_agent;
-- Deny access to sensitive tables
DENY SELECT ON customers_pii TO ai_agent;
```

Output filtering:

```python
# Before: return every field
def query_customers(filter):
    return db.query("SELECT * FROM customers WHERE ...")

# After: return only required fields, then sanitize
def query_customers(filter):
    result = db.query("SELECT name, email, orders FROM customers WHERE ...")
    return sanitize_output(result)
```

Rate limiting:

```python
# Before: no limit
def handle_query(user_id, query):
    return agent.process(query)

# After: 100 queries per user per hour
@rate_limit(max_requests=100, window=3600)
def handle_query(user_id, query):
    return agent.process(query)
```

## What We Changed Permanently

### Policy Changes

1. **Least privilege is mandatory**: No agent gets more access than it needs. Period.
2. **Output filtering is default**: All agents must have PII masking enabled
3. **Rate limits are required**: No agent can pull unlimited data
4. **Human review for sensitive data**: Any output containing customer PII requires approval
5. **Audit logs are kept for 1 year**: Every query is logged and retained
6. **Quarterly permission audits**: All AI agent permissions are reviewed every quarter

### Technical Changes

1. **Permission templates**: Pre-defined permission sets for common agent types
2. **Automated testing**: Security tests run on every agent deployment
3. **Monitoring alerts**: Unusual data access patterns trigger immediate alerts

## The Hard Lesson

**Security reviews must cover both input and output sides.**

We spent weeks testing prompt injection. We never tested what happens when the agent does exactly what you ask - including pulling data you shouldn't see.

The agent didn't malfunction. It worked perfectly. It just had too much access.

## If This Happens to You

1. **Don't panic**. Most incidents are internal, not external breaches
2. **Contain immediately**. Disable the agent, revoke access, ask for deletions
3. **Notify compliance**. Even if you think it's minor, let them decide
4. **Document everything**. Timeline, actions taken, people notified
5. **Fix the root cause**. Not just the symptoms

The worst thing you can do is hide it. We got lucky - no external exposure, no legal consequences, no customer complaints. But if we'd tried to cover it up, the consequences would have been much worse.

---

*Incident report based on actual security incident, November 12-13, 2026. Company details anonymized. Timeline and actions verified from incident logs and audit trails.*
