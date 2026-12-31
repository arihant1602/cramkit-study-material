---
title: "Cloud Usage Monitor and Amazon CloudWatch"
summary: "Agent based usage monitoring and how CloudWatch metrics and alarms work."
---

# Cloud Usage Monitor and Amazon CloudWatch

## The idea in plain language

You cannot bill, scale or fix what you do not measure. A **usage monitor** is a lightweight program that collects usage data. **CloudWatch** is AWS's monitoring service.

## Cloud usage monitor

A cloud usage monitor is a lightweight and autonomous software program responsible for **collecting and processing IT resource usage data**. It forwards data to a log database.

Three agent based forms:

| Form | How it works |
|---|---|
| **Monitoring agent** | An intermediary, event driven service agent that sits in the communication path and analyses dataflows. Used to measure network traffic and messages |
| **Resource agent** | A processing module that collects data through event driven interaction with specialised resource software, for events such as start, stop, scale |
| **Polling agent** | A processing module that periodically polls a resource to collect data such as uptime and downtime |

```mermaid
flowchart LR
    CS["Consumer"] --> MA["Monitoring agent"] --> S["Cloud service"]
    VIM["Hypervisor or VIM"] -->|"events"| RA["Resource agent"]
    PA["Polling agent"] -->|"periodic poll"| VM["Virtual server"]
    MA --> DB["Log database"]
    RA --> DB
    PA --> DB
```

## Amazon CloudWatch

CloudWatch collects **metrics**, **logs** and events, shows **dashboards** and raises **alarms**.

| Term | Meaning |
|---|---|
| Namespace | Container for metrics, such as `AWS/EC2` |
| Metric | A time series, such as `CPUUtilization` |
| Dimension | Name-value pair that identifies the series, such as `InstanceId` |
| Period | Length of time each data point covers |
| Statistic | Average, Sum, Minimum, Maximum, SampleCount, percentiles |
| Alarm | Watches a metric and changes state |

Points to know:

- EC2 **basic monitoring** publishes every 5 minutes; **detailed monitoring** every 1 minute (extra cost).
- EC2 does not report memory or disk space use by default. Install the **CloudWatch agent** for that.
- Alarm states: `OK`, `ALARM`, `INSUFFICIENT_DATA`.
- An alarm can notify through SNS, trigger an Auto Scaling policy or act on an instance.
- **M out of N**: the alarm fires when at least M of the last N data points breach the threshold.

## Worked example 1: statistics

CPU data points (%) are 62, 75, 81, 86, 78, 90, 93, 88.

- Average: $653/8 = 81.6\%$
- Maximum 93%, Minimum 62%

## Worked example 2: alarm evaluation

Threshold: greater than 80%. Compare "2 out of 3" with "3 out of 3".

| Period | Value | Breaches in last 3 | 2 of 3 | 3 of 3 |
|---|---|---|---|---|
| 1 | 62 | 0 | OK | OK |
| 2 | 75 | 0 | OK | OK |
| 3 | 81 | 1 | OK | OK |
| 4 | 86 | 2 | ALARM | OK |
| 5 | 78 | 2 | ALARM | OK |
| 6 | 90 | 2 | ALARM | OK |
| 7 | 93 | 2 | ALARM | OK |
| 8 | 88 | 3 | ALARM | ALARM |

The first is faster; the second ignores short dips and spikes. The table treats the first two periods as having no breaches among missing earlier points. In a real alarm, missing data handling is configurable.

## Worked example 3: creating an alarm

```bash
aws cloudwatch put-metric-alarm \
  --alarm-name high-cpu \
  --namespace AWS/EC2 --metric-name CPUUtilization \
  --dimensions Name=InstanceId,Value=i-0123456789abcdef0 \
  --statistic Average --period 300 \
  --evaluation-periods 3 --datapoints-to-alarm 2 \
  --threshold 80 --comparison-operator GreaterThanThreshold \
  --alarm-actions arn:aws:sns:ap-south-1:111122223333:ops
```

The instance ID and topic are placeholders for your own.

## Why monitoring comes first

The same usage data serves several mechanisms:

| Consumer of data | Uses it to |
|---|---|
| Automated scaling listener | Decide to add or remove instances |
| Pay-per-use monitor | Bill the consumer |
| SLA monitor | Check the promised availability |
| Administrator | Find faults and plan capacity |

A good monitor is light: if collecting data costs much CPU or network, it distorts the thing it measures. A shorter period gives faster reaction but more data and more noise.

## Common mistakes

- Expecting memory metrics from EC2 without the agent.
- Confusing CloudWatch (performance monitoring) with CloudTrail (record of API calls, for audit).
- Alarming on a single data point and getting noisy alerts.

## Exam notes

**Memorise**

- [ ] Monitoring, resource and polling agents
- [ ] Metric, dimension, period, statistic, alarm states

**Likely questions**

1. **Which agent form checks uptime periodically?**
   Polling agent.
2. **Difference between CloudWatch and CloudTrail?**
   Metrics and logs of performance versus an audit history of API activity.
3. **What does an alarm action do?**
   Sends a notification or triggers scaling or instance actions.
