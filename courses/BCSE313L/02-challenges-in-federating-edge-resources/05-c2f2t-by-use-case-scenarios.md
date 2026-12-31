---
title: "C2F2T Literature by Use-Case Scenarios"
summary: "Common application scenarios for cloud-fog-thing models and how to analyse each by technique, metric and objective."
---

# C2F2T Literature by Use-Case Scenarios

## The idea in plain language

The second way of sorting the literature is by **what the model is about**. A health wearable and a traffic sensor use the same three layers but care about different things.

## The main scenario families

| Scenario | Things | Fog role | Cloud role |
|---|---|---|---|
| Smart cities and traffic | Road sensors, cameras, phones | Detect congestion, control signals | City-wide planning |
| Healthcare | Wearables, bedside monitors | Detect emergencies, keep data private | Records, model training |
| Smart living and homes | Appliances, meters, locks | Automation, voice and presence handling | Remote access, history |
| Industry | Machine sensors | Control and fault detection | Predictive maintenance models |
| Generic or computation offloading | Mobile devices | Run offloaded tasks | Overflow capacity |

## How to analyse a scenario

For any case, state four things: **goal**, **modelling technique**, **metrics**, and the **expected finding**. The table below is a study guide showing sensible choices, not a record of particular papers.

| Case | Goal | Suitable model | Key metrics | Expected finding |
|---|---|---|---|---|
| Energy use of devices in a cloud-IoT system | Cut device energy | Analytical energy model | Joules per task, battery life | Offloading saves energy when computation is heavy and data is small |
| Crowdsensing in smart traffic | Gather road data from phones | Queuing or game-theoretic model | Coverage, latency, bandwidth, incentive cost | Aggregating in fog cuts traffic and delay |
| Smart living space with cloud access | Automation that survives outages | Analytical or Petri net | Response time, availability | Local control keeps basic functions when the Internet fails |
| Wearable IoT for healthcare | Timely alerts | Queuing plus energy model | Latency, energy, accuracy, privacy | Gateway pre-processing extends battery life and speeds alarms |
| Fault tolerance | Keep service despite failures | Markov chain or stochastic Petri net | Reliability, availability, recovery time | Redundant fog nodes raise availability at extra cost |

> [!WARNING]
> Your textbook chapter lists specific published studies with their own findings. If your faculty expects those, read that table in the book; the entries here are general engineering analysis.

## Worked example 1: wearable battery life

A wearable battery holds 2 Wh. Sending raw data continuously draws 40 mW on average; processing locally and sending only features draws 25 mW.

- Raw: $2000 \text{ mWh} / 40 \text{ mW} = 50$ h.
- Pre-processed: $2000 / 25 = 80$ h.

A 60% longer life.

## Worked example 2: fault tolerance

One fog node has availability 0.99. Two independent nodes where either can serve: $1 - 0.01^2 = 0.9999$. Expected downtime per year falls from $0.01 \times 8760 = 87.6$ h to $0.876$ h. This assumes failures are independent; a shared power cut breaks that assumption.

## Worked example 3: crowdsensing traffic

500 phones each send 1 kB per second. Raw upload is 500 kB/s, or 4 Mbps. If a fog node sends one 2 kB summary per second for its road segment, the upload is 2 kB/s, a 250-fold reduction.

## Writing a scenario analysis in full

Take wearable healthcare as a model answer.

- **Objective**: detect abnormal heart behaviour quickly while keeping the wearable alive for days.
- **System**: wearable (thing), phone or home gateway (fog), hospital cloud.
- **Modelling technique**: a queue for the gateway to find alert delay, and an energy model for the wearable.
- **Metrics**: end-to-end latency, energy per hour, detection accuracy, availability.
- **Variables**: sampling rate, what is processed where, upload period.
- **Expected finding**: moving feature extraction to the gateway cuts both traffic and alarm delay; very high sampling raises accuracy slightly but costs battery.
- **Limitation**: assumes the patient stays in range of the gateway.

Use the same seven headings for any other scenario and the answer stays complete and comparable.

## Common mistakes

- Naming a technique without tying it to the goal.
- Using the same metrics for every scenario.
- Ignoring mobility in traffic and crowdsensing cases.

## Exam notes

**Memorise**

- [ ] Smart city, healthcare, smart living, industry, offloading
- [ ] Goal, technique, metric, finding as the answer template

**Likely questions**

1. **Which metrics matter most for wearable healthcare?**
   Latency, energy, accuracy and privacy.
2. **How is fault tolerance modelled?**
   With reliability formulas, Markov chains or stochastic Petri nets.
3. **What does fog add to smart traffic?**
   Local aggregation and fast control decisions.
4. **Why keep smart home control local?**
   It continues working when the Internet link is down.
