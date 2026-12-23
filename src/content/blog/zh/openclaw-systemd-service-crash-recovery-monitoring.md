---
title: "OpenClaw 显示 active，机器人却不回消息：分三步排查 systemd 和网关"
description: "先查 systemd 管理的是哪个实例，再用带超时的 RPC 探测确认网关能否响应，最后核对消息回执。附只读命令、结果判断和恢复后的验收方法。"
pubDate: 2026-12-31
tags: ["openclaw", "systemd", "监控", "崩溃恢复", "2026"]
author: "Kuoo 团队"
lang: zh
---

机器人不回消息，终端却显示 `active`。先别重启。`active` 说明服务管理器认为这个单元处于活动状态，没说明你查的是不是收消息的那个实例，也没说明网关能回答请求。

旧稿把 `kill -0` 当作响应测试，这一点有误。[Linux 的 kill(2) 手册](https://man7.org/linux/man-pages/man2/kill.2.html)写明，信号编号为 0 时不会发送信号，只做存在性与权限检查。给这条命令套一层 `timeout`，限制的是检查命令的运行时间，仍然没有向网关发出请求。也不要改用终止信号做健康检查。

## 第一步：找到真正托管网关的单元

在运行 OpenClaw 的 Linux 主机上，以安装服务的账号做只读检查。用户服务和系统服务属于两个管理范围。以下两行分别查看，不能因为其中一行没有输出，就认定网关不存在。

```bash
systemctl --user list-units --type=service --all 'openclaw*'
systemctl list-units --type=service --all 'openclaw*'
```

这个模式只查名称以 `openclaw` 开头的已加载单元。自定义名称、容器、手动运行的进程都可能不在其中。若用户会话提示无法连接总线，先核对登录账号与会话，不要把它记成网关故障。

假设你已确认下列示例名称，且它是用户服务。名称不同请替换；若是系统服务，去掉 `--user`。

```bash
unit='openclaw-gateway.service'
systemctl --user show "$unit" -p ActiveState -p SubState -p MainPID -p NRestarts -p Result
systemctl --user is-enabled "$unit"
```

`is-enabled` 是启用状态，不是当前运行状态。`NRestarts` 要看一段时间内有没有增长；单次读到一个非零值，不能证明服务还在循环崩溃。如果用户和系统范围各有一个同名单元，先核清它们的用途。不要把两个实例一起停掉。

## 第二步：让网关回答一次请求

先看当前安装版本的帮助。以下选项依据 OpenClaw 2026.10.10 的 `gateway status --help`，不是一次线上故障演练。

```bash
openclaw gateway status --help
```

确认帮助有 `--require-rpc` 和 `--timeout`，并确认当前配置指向上一步的目标，再运行：

```bash
openclaw gateway status --require-rpc --timeout 5000
```

这个版本的超时单位是毫秒。`--require-rpc` 让 RPC 检查失败时命令返回非零；`--no-probe` 则会跳过该检查。两者不能作为同一项验收。探测失败时先区分目标地址、权限、连接和超时，不能一律归为死锁。不要把令牌贴进工单或公开终端记录。

## 第三步：核对一条消息走到了哪里

在获准使用的测试会话里发送一条不含隐私、带唯一编号的消息，记录发送时间。按同一编号核对接收、处理、发送和目标端实际出现的结果。若链路没有可查的编号，就保留未知，不要重复发送可能触发写入的任务。

| 已经确认 | 仍然缺什么 | 下一步 |
|---|---|---|
| 单元活动，RPC 失败 | 网关可用性 | 核对探测目标和错误类型 |
| RPC 成功，找不到入站记录 | 消息是否到达 | 核对渠道绑定、事件订阅或轮询归属 |
| 有入站记录，没有输出 | 处理是否结束 | 查队列等待、模型调用和任务超时 |
| 显示发送成功，对端没收到 | 实际送达 | 核对目标会话和平台回执 |

修复后，复查同一实例的重启计数，再完成一次端到端测试。若只是进程重新启动，记录“进程已恢复”；等目标会话实际收到回复，再写“消息链路已恢复”。更多状态解释见 [systemctl 手册](https://man7.org/linux/man-pages/man1/systemctl.1.html)与 [OpenClaw Gateway 文档](https://docs.openclaw.ai/cli/gateway)。
