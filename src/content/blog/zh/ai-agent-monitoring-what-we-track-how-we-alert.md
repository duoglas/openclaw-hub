---
title: "AI 智能体说工单建好了，怎么验收？用 SQLite 查漏单、重单和错单"
description: "用六个模拟请求检查智能体的任务完成率：接口受理却没落单、请求超时但写入成功、重复建单、投错队列和暂时查不到回执，分别该怎么记。"
pubDate: 2026-12-27
tags: ["监控", "AI智能体", "告警", "指标"]
author: "Kuoo 团队"
lang: zh
---

客服让智能体建一张售后工单。对话里显示“已提交”，客服没再追问。到了交班时间，接班人要的却是工单号：单子在哪个队列？能不能接着处理？有没有因为超时重试，给同一个客户开了两张单？

如果监控把“没再追问”当作成功，这几种情况在报表里看起来完全一样。要拆开它们，可以先做一次小型对账。下面用六条构造的请求测试统计逻辑，不接线上系统，也不把示例数字当作真实业务表现。

## 先把验收条件写成一句话

每个原始请求都应该在售后队列 `Support` 中留下且只留下一张工单。统计时按原始请求编号计数，重试不增加分母。到了约定的处理截止时间，再从工单系统核对结果。

| 编号 | 调用方看到的结果 | 对账结果 | 交班时怎么处理 |
|---|---|---|---|
| A | 已受理 | 售后一张 | 交给售后跟进 |
| B | 已受理 | 完整查询后仍为零张 | 查写入链路，先别直接补单 |
| C | 超时 | 售后一张 | 补回工单号，避免重试 |
| D | 已受理 | 售后两张 | 核对重复单，查重试记录 |
| E | 已受理 | 只有财务队列的一张 | 处理错投，检查队列映射 |
| F | 已受理 | 对账服务不可用 | 保留待核实状态，恢复后复查 |

B 和 F 在界面上都可能显示空白，含义却不同。只有查全了、过了处理期限、查询结果足够新，才能说 B 漏单。F 缺的是证据，不能拿它给智能体判成功或失败。

## 在本机做一次对账

把下面的代码存为 `ticket_check.py`，执行 `python3 ticket_check.py`。只用 Python 标准库，数据库放在内存里，退出后不会留下工单。这里用 `readable` 模拟能否查询，没必要真把服务停掉。

```python
import sqlite3
from collections import Counter

replies = dict.fromkeys('ABCDEF', 'accepted')
replies['C'] = 'timeout'
db = sqlite3.connect(':memory:')
db.execute('CREATE TABLE tickets (request_id TEXT, queue TEXT)')
db.executemany('INSERT INTO tickets VALUES (?, ?)', [
    ('A', 'Support'), ('C', 'Support'), ('D', 'Support'),
    ('D', 'Support'), ('E', 'Billing'),
])
db.commit()

def outcome(key, readable=True):
    if not readable:
        return 'unknown'
    rows = db.execute('SELECT queue FROM tickets WHERE request_id = ?',
                      (key,)).fetchall()
    return 'success' if rows == [('Support',)] else 'failure'

results = {k: outcome(k, k != 'F') for k in replies}
counts = Counter(results.values())
assert results == dict(A='success', B='failure', C='success',
                       D='failure', E='failure', F='unknown')
print('accepted', list(replies.values()).count('accepted'))
for name in ('success', 'failure', 'unknown'):
    print(name, counts[name])
```

预期输出：

```text
accepted 5
success 2
failure 3
unknown 1
```

这里最容易写错的是那句 `rows == [('Support',)]`。如果只检查“能查到售后单”，D 就会过关。如果只检查“总共一张”，E 也会过关。把完整结果和期望列表比较，两个条件就都保住了。

## 周报里该写 33%、40% 还是 83%？

三种算法都能从这六条记录算出来，但回答的问题不同：

- 5/6 ≈ 83.3%：接口明确回复受理的比例。超时的 C 没算进去，漏单的 B 却算进去了。
- 2/5 = 40%：在能查清结果的五个请求中，成功了两个。若查不到的总是较复杂的任务，这个比例不代表全部请求。
- 2/6 ≈ 33.3%：全部请求里，已经证实成功的占比。另有一条未知，所以这只是下限。

交班时可以直接写：“共 6 个请求，核实了 5 个。2 个完成，漏单、重单、错投各 1 个，另有 1 个待查。” 接班人既知道要处理什么，也知道下一次更新时该改哪条记录。若 F 最终成功，这批的完成率就是 3/6；否则仍是 2/6。这个范围只反映未知结果，不是置信区间。

## 两个改动，检查监控有没有看错对象

1. 把 C 的 `timeout` 改成 `accepted`。受理数应该从 5 变成 6，完成数仍为 2。仅仅补回一条接口响应，不应该凭空多出一张工单。
2. 删掉第二条 D 的工单记录。原断言应当失败，因为重单消失了。再把断言里的 `D='failure'` 改成 `D='success'`，完成数应变成 3。若删除前后报表没变化，查一下有没有在计数前就按请求号去重，把重单证据丢掉了。

## 接入实际系统时，分开报两种警

查不到回执突然增多，先排查对账账号权限、分页、同步延迟和读取服务。已经查实的重单增多，再检查超时重试是否沿用了同一个请求编号、目标接口是否支持幂等写入。两类告警需要的处理动作不同，不宜合成一个“智能体成功率下降”。

监控记录保留必要的请求标识、判定时间和原因码即可，不必复制客户对话。回执迟到时更新原请求，别当成新任务再加一次。这个内存实验没有模拟跨系统延迟，也没有测试模型本身。遇到“回复是否有帮助”这类不能靠查单验收的任务，要另定抽样评审标准，不能把用户沉默算作认可。
