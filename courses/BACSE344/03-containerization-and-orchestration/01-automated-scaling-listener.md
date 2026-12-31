---
title: "Automated Scaling Listener"
summary: "The service agent that watches workload and triggers scaling."
---

# Automated Scaling Listener

## The idea in plain language

Someone has to notice that the site is getting busy and add servers. The **automated scaling listener** is that watcher.

## Definition

The automated scaling listener is a **service agent** that monitors and tracks communications between cloud service consumers and cloud services for dynamic scaling purposes. It is usually deployed near the firewall, where it sees the workload status. Workload can be judged by the number of requests or by the demand on back-end resources.

## Responses to workload

1. **Auto scaling**: scale IT resources out or in automatically, based on parameters the consumer set earlier.
2. **Auto notification**: tell the consumer when workload goes above or below a threshold, so they can decide.

It works with the VIM and hypervisor to create or remove instances, and may scale **horizontally**, **vertically** or relocate the service to a bigger host.

```mermaid
sequenceDiagram
    participant C as Consumers
    participant L as Scaling listener
    participant S as Service instance 1
    participant V as VIM
    C->>L: Requests
    L->>S: Forward
    Note over L: Workload exceeds threshold
    L->>V: Signal to scale out
    V-->>L: Instance 2 ready
    L->>S: Balance load over both
```

## Scaling policy

| Setting | Meaning |
|---|---|
| Metric | What is watched (CPU, requests, queue length) |
| Upper and lower thresholds | When to scale out and in |
| Cooldown | Wait after an action, so the effect can appear |
| Minimum and maximum instances | Safety limits |

Using two different thresholds (**hysteresis**) stops **flapping**, where the system adds and removes instances repeatedly.

## Worked example 1: capped scaling

Each instance handles 100 concurrent requests. The maximum is 3 instances.

| Concurrent requests | Needed $\lceil r/100 \rceil$ | Running | Action |
|---|---|---|---|
| 90 | 1 | 1 | None |
| 250 | 3 | 3 | Scale out by 2 |
| 420 | 5 | 3 | At limit: reject or queue 120, notify the consumer |
| 80 | 1 | 1 | Scale in |

## Worked example 2: why thresholds differ

Suppose scale out above 70% CPU and scale in below 70% too. Two instances at 75% would add a third; load then spreads to $2 \times 75/3 = 50\%$, below 70, so one is removed, and load returns to 75%. It never settles.

With scale out above 70% and in below 40%, three instances at 50% stay put.

## In AWS terms

An Auto Scaling group, driven by CloudWatch alarms or a target tracking policy, together with an Elastic Load Balancer, plays this role.

## Worked example 3: allowing for start-up time

A new instance takes 120 s to become ready. Load on one instance (limit 500 rps) is rising at 2 rps per second. During start-up the load grows by $2 \times 120 = 240$ rps, so the listener must trigger at $500 - 240 = 260$ rps (52% of capacity) or earlier. Triggering at 90% (450 rps) would leave the instance overloaded for most of the wait.

## Vertical scaling versus relocation

The listener may answer overload by giving the instance more CPU (vertical), starting more instances (horizontal) or moving it to a stronger host (relocation). Horizontal is the usual choice for stateless services.

## Auto notification example

A consumer does not want machines added without approval because of budget. The listener is set to notify when average load stays above 80% for 10 minutes. The administrator receives the message, checks whether the surge is a genuine sale or an attack, and then adds capacity by hand. Automatic scaling is faster; notification keeps a human in control of spending.

## Common mistakes

- Confusing it with a load balancer. The listener decides **how many** instances; the balancer decides **which** one gets a request.
- Forgetting instance start-up time when choosing thresholds.

## Exam notes

**Memorise**

- [ ] Service agent monitoring consumer-service communication for dynamic scaling
- [ ] Two responses: auto scaling, auto notification

**Likely questions**

1. **Where is it usually placed?**
   Near the firewall, where it can see incoming workload.
2. **What is a cooldown period?**
   A pause after scaling before another action is allowed.
