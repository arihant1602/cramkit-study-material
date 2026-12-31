---
title: "Integrated C2F2T: Introduction and Review Methodology"
summary: "The cloud-to-fog-to-thing system, why it must be modelled, and how literature on it is systematically reviewed."
---

# Integrated C2F2T: Introduction and Review Methodology

## The idea in plain language

**C2F2T** stands for **Cloud-to-Fog-to-Thing**. It treats cloud, fog and IoT devices as **one system** instead of three separate ones. Because such a system is too large and costly to build just to try ideas, researchers **model** it mathematically. The textbook chapter surveys that modelling literature.

## Definition

An integrated C2F2T system combines IoT devices that produce data and act, fog nodes that process near them, and cloud data centres that provide large-scale storage and computation, managed so that work can be placed anywhere along the continuum.

```mermaid
flowchart LR
    T["Thing layer: sense and actuate"] --> F["Fog layer: filter, aggregate, quick decisions"]
    F --> C["Cloud layer: store, train, global analytics"]
    C --> F
    F --> T
```

## Why integration is needed

| Layer alone | Weakness |
|---|---|
| Things only | Too little compute, memory and energy |
| Cloud only | Latency, bandwidth, outages, privacy |
| Fog only | Limited capacity and no global view |

## Why model

- Predict performance before buying hardware.
- Compare designs under the same assumptions.
- Find bottlenecks, energy use and failure risks.
- Choose placement of services.

The drawback: a model is only as good as its assumptions, and it should be validated by simulation or measurement.

## Review methodology

The literature review asks three questions:

1. Which **modelling techniques** are used?
2. Which **use-case scenarios** are modelled?
3. Which **metrics** are used to evaluate the models?

A systematic review then proceeds as follows.

```mermaid
flowchart TB
    Q["Define research questions"] --> S["Build search string and choose digital libraries"]
    S --> R["Retrieve papers"]
    R --> F["Apply inclusion and exclusion criteria"]
    F --> Cl["Classify by technique, scenario and metric"]
    Cl --> A["Analyse trends and gaps"]
```

The answers give three views of the same set of papers, covered in the next three topics. The headline result is that **analytical models** are by far the most common technique, with far fewer studies using **Petri nets** or **integer linear programming**.

## Worked example: applying inclusion and exclusion

Suppose a search returns 120 records.

| Step | Removed | Remaining |
|---|---|---|
| Remove duplicates | 25 | 95 |
| Screen titles and abstracts (not about all three layers) | 55 | 40 |
| Full-text reading (no model presented) | 22 | 18 |

So 18 of 120 records (15%) enter the classification. Writing the criteria down in advance makes the review repeatable and reduces bias. The counts here are invented to show the process.

## What makes a study C2F2T

- It includes the thing, fog and cloud layers, or their interaction.
- It gives a model, not only an architecture picture.
- It reports at least one measurable metric.

## Reading a modelling study critically

For every paper placed in the review, extract the same fields so that studies can be compared.

| Field | Question |
|---|---|
| Layers | Does it really include things, fog and cloud? |
| Technique | Which mathematical tool is used? |
| Scenario | Which application is assumed? |
| Metrics | What is measured? |
| Assumptions | Arrival pattern, failure independence, fixed topology? |
| Validation | Simulation, test bed, numerical results only? |
| Gap | What is left out? |

## Why the dominance of analytical models matters

Analytical models are quick to build and solve, which explains their popularity. The risk is that they assume steady, independent behaviour, while real fog systems have bursts, mobility and correlated failures. A review therefore points out both what is popular and what is under-explored: state-based and optimisation models, security metrics, and validation against real deployments.

## Common mistakes

- Expanding C2F2T wrongly. It is cloud to fog to thing.
- Calling any literature survey systematic; a systematic one fixes questions, search and criteria first.
- Mixing technique (how you model) with metric (what you measure).

## Exam notes

**Memorise**

- [ ] C2F2T meaning and three layers
- [ ] Three review questions: technique, scenario, metric
- [ ] Analytical models dominate

**Likely questions**

1. **Why model a C2F2T system?**
   Real deployments are costly; models let designs be compared and predicted.
2. **What are the three dimensions of the review?**
   Modelling technique, use-case scenario and metric.
3. **Which technique is most used?**
   Analytical modelling.
