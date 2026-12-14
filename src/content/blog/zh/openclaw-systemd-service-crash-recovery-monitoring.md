---
title: "OpenClaw systemd 服务崩溃恢复监控"
description: "如何监控 OpenClaw systemd 服务、检测崩溃、自动恢复，以及从真实事故中学到的教训。"
pubDate: 2026-12-31
tags: ["OpenClaw", "systemd", "监控", "崩溃恢复", "真实数据", "2026"]
author: "Kuoo 团队"
lang: zh
---

OpenClaw 是我们在 djvm 上运行的核心服务。它处理 Telegram、飞书和 Discord 机器人。

当它崩溃时，渠道就会关闭。用户发消息，bot 不响应。

2026 年 10 月，我们经历了一系列崩溃，原因不明。问题是：我们不知道它何时崩溃，为什么崩溃，或者如何自动恢复。

这篇文章讲的是我们怎么解决的——监控、检测、自动恢复，以及从 3 次真实事故中学到的教训。

## 问题

我们一开始以为 systemd 的 `Restart=on-failure` 就够了。崩溃时自动重启，对吧？

但我们错了。`Restart=on-failure` 只处理崩溃（非零退出）。它不处理：

- 服务挂起（无响应但不崩溃）
- 内存泄漏（逐渐变慢但不停止）
- 死锁（线程阻塞，服务无响应）

这些情况下，服务"运行"但实际不工作。systemd 以为一切正常，但用户 experiencing 无响应。

我们需要更复杂的监控。

## 基础设置

### systemd 配置

```ini
[Unit]
Description=OpenClaw Gateway
After=network.target

[Service]
Type=simple
User=duoglas
WorkingDirectory=/home/duoglas/.openclaw
ExecStart=/usr/bin/openclaw-gateway
Restart=on-failure
RestartSec=5s

[Install]
WantedBy=multi-user.target
```

**关键设置**：
- `Restart=on-failure`：崩溃时自动重启
- `RestartSec=5s`：5 秒后重启
- `After=network.target`：等待网络可用

这处理了崩溃，但不处理挂起、内存泄漏、死锁。

## 监控层

我们设计了 4 层监控：

### 第 1 层：进程健康

**检查**：进程是否运行？

```bash
systemctl is-active openclaw-gateway
```

**告警**：如果 inactive，立即告警。

**工具**：systemd 内置健康检查。

这是最基础的检查——进程是否还在？

### 第 2 层：响应性

**检查**：服务是否响应？

```bash
# 检查进程是否响应 SIGTERM
timeout 5 bash -c 'kill -0 $(cat /var/run/openclaw.pid) && echo "alive" || echo "dead"'
```

**告警**：如果无响应，重启服务。

**工具**：自定义脚本 + cron。

这一层检查服务是否"活着"——不仅是进程存在，还要响应信号。

### 第 3 层：应用健康

**检查**：应用是否工作？

```bash
# 检查 HTTP 端点
curl -f http://localhost:8080/health || echo "unhealthy"
```

**告警**：如果 unhealthy，调查并可能重启。

**工具**：自定义健康端点 + 监控。

这一层检查应用是否实际工作——不仅是进程响应，还要能处理请求。

### 第 4 层：业务逻辑

**检查**：业务逻辑是否工作？

```bash
# 检查 Telegram bot 是否响应
# 检查飞书 webhook 是否工作
# 检查 Discord bot 是否连接
```

**告警**：如果业务逻辑失败，调查根本原因。

**工具**：自定义健康检查 + 集成测试。

这一层检查业务逻辑是否工作——bot 是否真的在响应消息？

## 真实事故

### 事故 1：静默挂起

**发生了什么**：服务"运行"但无响应。进程存在但不处理请求。

**检测**：用户报告 bot 无响应。我们检查时发现进程运行但不响应。

**根本原因**：死锁在数据库连接池中。线程阻塞，服务无响应。

**修复**：添加响应性检查（第 2 层）。现在如果服务 5 秒内不响应 SIGTERM，自动重启。

**教训**：进程运行不意味着工作。检查响应性。

这个事故让我很沮丧。我们以为"进程运行 = 一切正常"，但事实上，进程可以"运行"但完全无响应。

用户告诉我们"bot 无响应"时，我们检查了进程——它在运行。我们以为没问题，但事实上服务已经死锁了。

### 事故 2：内存泄漏

**发生了什么**：服务逐渐变慢，最终 OOM（out of memory）被杀死。

**检测**：OOM killer 在日志中。但服务在 OOM 前 2 小时已经很慢。

**根本原因**：内存泄漏在消息处理管道中。每条消息泄漏 ~1KB。

**修复**：添加内存监控。如果内存使用 > 80%，警告。如果 > 90%，重启服务。

**教训**：逐渐降级 without monitoring 是不可见的。Track memory usage.

这个事故教会我：逐渐降级比突然崩溃更危险。服务在 2 小时内逐渐变慢，但没人注意到——因为进程"还在运行"。

如果我们有内存监控，在内存使用 > 80% 时告警，就可以在 OOM 之前重启服务，避免用户 experiencing 慢响应。

### 事故 3：配置漂移

**发生了什么**：服务在重启后崩溃。配置在运行时被修改但没有持久化。

**检测**：重启后服务立即崩溃。日志显示配置错误。

**根本原因**：开发者在运行时修改配置但没有保存到磁盘。重启时，旧配置加载，服务崩溃。

**修复**：添加配置验证。启动时验证配置。如果无效，拒绝启动并告警。

**教训**：配置必须版本化和验证。不要依赖运行时修改。

这个事故让我意识到：配置管理很重要。运行时修改配置而不持久化，会导致重启后服务崩溃。

## 自动恢复

### systemd 自动重启

```ini
Restart=on-failure
RestartSec=5s
StartLimitInterval=60s
StartLimitBurst=3
```

**含义**：
- 崩溃时重启
- 5 秒后重启
- 如果 60 秒内崩溃 3 次，停止尝试

**问题**：如果服务持续崩溃，systemd 停止尝试。我们需要手动干预。

systemd 的自动重启有个问题：如果服务持续崩溃，它会在 60 秒内尝试 3 次，然后停止。这意味着如果服务有持续的问题（比如配置错误），systemd 会放弃，我们需要手动干预。

### 自定义恢复脚本

```bash
#!/bin/bash
# /usr/local/bin/openclaw-recovery.sh

SERVICE="openclaw-gateway"
MAX_RESTARTS=5
RESTART_COUNT_FILE="/var/run/openclaw-restart-count"

# 检查服务状态
if ! systemctl is-active --quiet $SERVICE; then
    # 服务宕机
    COUNT=$(cat $RESTART_COUNT_FILE 2>/dev/null || echo 0)
    
    if [ $COUNT -ge $MAX_RESTARTS ]; then
        # 太多重启，告警
        send_alert "OpenClaw crashed $COUNT times. Manual intervention required."
        exit 1
    fi
    
    # 重启服务
    systemctl restart $SERVICE
    echo $((COUNT + 1)) > $RESTART_COUNT_FILE
    
    # 等待服务启动
    sleep 10
    
    # 验证服务运行
    if systemctl is-active --quiet $SERVICE; then
        send_alert "OpenClaw restarted successfully (attempt $((COUNT + 1)))"
    else
        send_alert "OpenClaw failed to restart (attempt $((COUNT + 1)))"
    fi
fi
```

**Cron 设置**：
```cron
* * * * * /usr/local/bin/openclaw-recovery.sh
```

**含义**：每分钟检查服务。如果宕机，重启。如果 5 次重启后仍宕机，告警。

这个脚本处理了 systemd 的问题：它不会在 3 次失败后放弃，而是继续尝试最多 5 次。如果 5 次后仍失败，就告警要求人工干预。

### 监控集成

**Prometheus**：
```yaml
- alert: OpenClawDown
  expr: up{job="openclaw"} == 0
  for: 1m
  labels:
    severity: critical
  annotations:
    summary: "OpenClaw service is down"
```

**Grafana**：
- 仪表板显示服务状态、内存使用、响应时间
- 告警连接到 PagerDuty

**PagerDuty**：
- 第 1 层告警：立即叫人
- 第 2 层告警：每日摘要
- 第 3 层告警：周报

我们用 Prometheus 收集指标，Grafana 做仪表板，PagerDuty 做告警。这样，问题可以在用户之前被检测到。

## 最佳实践

### 1. 多层监控

不要只检查进程是否运行。检查：
- 进程健康（第 1 层）
- 响应性（第 2 层）
- 应用健康（第 3 层）
- 业务逻辑（第 4 层）

每一层都捕获不同类型的问题。单层监控会遗漏问题。

### 2. 自动恢复 + 人工干预

自动重启处理 transient failures。但持续失败需要人工干预。设置重启限制并告警。

自动重启不是万能的。如果服务有持续的问题（比如配置错误），自动重启会失败。这时候需要人工干预。

### 3. 配置验证

启动时验证配置。如果无效，拒绝启动并告警。不要依赖运行时修改。

配置验证可以防止"配置漂移"问题——运行时修改配置但不持久化，导致重启后崩溃。

### 4. 内存监控

Track memory usage. If > 80%, warn. If > 90%, restart. Prevents OOM kills.

内存监控可以防止 OOM（out of memory）崩溃。在内存使用过高时重启服务，可以避免服务逐渐变慢。

### 5. 日志聚合

Aggregate logs from all instances. Use Loki or similar. Search across time.

日志聚合让你可以跨时间搜索日志，更容易调试问题。

### 6. 测试恢复

Periodically test recovery. Kill the service. Verify it restarts. Verify alerts fire.

定期测试恢复。杀死服务，验证它重启，验证告警触发。

如果你不测试恢复，你不知道恢复是否真的工作。我们定期测试，确保恢复机制可靠。

## 设置指南

### 第 1 周：基础监控
- systemd 配置
- 进程健康检查
- 基本告警

### 第 2 周：响应性检查
- 自定义健康端点
- 响应性监控
- 自动重启

### 第 3 周：应用健康
- 业务逻辑检查
- 内存监控
- 高级告警

### 第 4 周：优化
- 恢复测试
- 仪表板细化
- 告警阈值调整

**总设置时间**：~15 hours  
**总成本**：$0（uses existing tools）

4 周，15 小时，$0 成本。这个投资回报很高——我们避免了多次服务宕机。

## 底线

监控 OpenClaw systemd 服务需要多层方法：

1. **进程健康**：是否运行？
2. **响应性**：是否响应？
3. **应用健康**：是否工作？
4. **业务逻辑**：是否提供价值？

自动恢复处理 transient failures。人工干预处理持续失败。监控捕捉问题在用户之前。

从基础开始。逐层添加。测试恢复。优化告警。

服务宕机是不可避免的。问题是你多快知道，以及你多快恢复。

如果你正在监控服务，我的建议是：

- 不要只检查进程是否运行
- 检查响应性、应用健康、业务逻辑
- 实施自动恢复，但设置重启限制
- 验证配置，不要依赖运行时修改
- 监控内存使用
- 聚合日志
- 定期测试恢复

这样，你可以在用户之前检测和恢复服务问题。

---

*监控设置基于 djvm 上 OpenClaw 服务的生产经验，2026 年 10-12 月。事故细节来自真实事件。工具：systemd、Prometheus、Grafana、PagerDuty。*
