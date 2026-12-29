---
title: "OpenClaw under systemd: check the unit, the RPC and the final reply"
description: "Diagnose an active OpenClaw service that is not replying. Identify the correct systemd manager, check gateway RPC and verify message delivery before restarting."
pubDate: 2026-02-23
tags: ["openclaw", "systemd", "deployment", "monitoring", "vps", "guide"]
author: "Kuoo Team"
category: "guide"
lang: en
---

If systemd reports `active` while a bot stays silent, creating another service can make the problem harder to diagnose. First find the instance that owns the channel. Then check whether its gateway answers a request and whether a message reaches the intended conversation.

These checks assume Linux with systemd. They do not install a unit, change boot settings or stop a process. The CLI options were checked against OpenClaw 2026.10.10 help, not a live incident.

## Identify the service manager

Run these as the account that installed the service. The first command asks the user manager; the second asks the system manager.

```bash
systemctl --user list-units --type=service --all 'openclaw*'
systemctl list-units --type=service --all 'openclaw*'
```

This lists loaded services matching a naming pattern. A custom name, a container or an interactive process may be absent. A user bus error tells you about the session used for the check, not necessarily the health of the bot. If both managers list a gateway, identify their owners and purposes before touching either.

For a confirmed user unit, replace the example name below. For a system unit, omit `--user`.

```bash
unit='openclaw-gateway.service'
systemctl --user show "$unit" -p ActiveState -p SubState -p MainPID -p NRestarts -p Result
systemctl --user is-enabled "$unit"
```

Record two samples of the restart count and their timestamps. A growing count calls for investigating repeated exits. A nonzero snapshot alone does not show an ongoing loop. Enabled and active are also different states: enabling a service is not proof that it is running now. See the [systemctl manual](https://man7.org/linux/man-pages/man1/systemctl.1.html).

## Test a request rather than a process ID

A successful `kill -0` checks process existence and permission to signal it. It sends no signal and asks the application to do no work. The [Linux kill(2) manual](https://man7.org/linux/man-pages/man2/kill.2.html) describes that distinction. A hung application can still pass the check. Do not send a termination signal as a health probe.

Inspect the CLI installed on the machine:

```bash
openclaw gateway status --help
```

If it supports the following options and its configured target is the instance you identified, request a bounded gateway check:

```bash
openclaw gateway status --require-rpc --timeout 5000
```

On the version above, the timeout is in milliseconds. `--require-rpc` makes an RPC failure produce a nonzero exit status. `--no-probe` skips RPC and cannot establish the same result. A failed check can reflect the wrong target, missing authorization or a connection problem; it does not diagnose a deadlock. Consult the [gateway CLI reference](https://docs.openclaw.ai/cli/gateway) for your release. Keep credentials out of diagnostic excerpts.

## Locate the last confirmed event

In an authorized test conversation, send a harmless message with a unique reference. Follow it through the chain below. If you cannot correlate events, record the gap rather than replaying an action that might have side effects.

| Last observation | Question to answer next |
|---|---|
| Unit active, RPC failed | Was the probe directed at the right gateway with the right permissions? |
| RPC successful, no inbound message | Did the channel deliver the event to this instance? |
| Inbound event recorded, no response generated | Did queueing, model processing or a downstream operation time out? |
| Outbound operation accepted, no visible reply | Which conversation received it, and what does the provider receipt say? |

After a repair, repeat the same checks against the same unit. A stable process and a successful RPC support a gateway recovery claim. A visible test reply in the intended conversation supports the separate claim that delivery works. Neither test guarantees recovery after the next boot; verify that during a planned maintenance window.
