---
title: "Risk Management"
summary: "Identifying, projecting, prioritising and handling software risks, with risk exposure and RMMM plans."
---

# Risk Management

## The idea in plain language

A **risk** is a possible future problem. It has two properties: it **might** happen (uncertainty) and it would **hurt** (loss). Risk management deals with it before it becomes a fire.

## Reactive versus proactive

- **Reactive**: fix problems after they happen.
- **Proactive**: find and plan for them early.

## Categories

| Category | Threatens | Example |
|---|---|---|
| Project risk | Schedule, cost | Staff leaving |
| Technical risk | Quality, feasibility | New untested technology |
| Business risk | Product viability | Market changes (market, strategic, sales, management, budget risk) |

Also: **known** (found by careful review), **predictable** (from past experience), and **unpredictable**.

## The process

```mermaid
flowchart LR
  I["Identify"] --> P["Project: likelihood and impact"] --> R["Refine and prioritise"] --> M["Mitigate, monitor, manage"]
  M -.-> I
```

### 1. Identification

Use a **risk item checklist**: product size, business impact, stakeholder characteristics, process definition, development environment, technology, staff size and experience.

### 2. Projection (estimation)

Make a **risk table**: description, category, probability, impact (1 catastrophic, 2 critical, 3 marginal, 4 negligible). Sort by probability then impact, draw a **cutoff line**, and manage everything above it.

### 3. Risk exposure

$$RE = P \times C$$

$P$ = probability, $C$ = cost if it happens.

### 4. Refinement

Write each in **condition, transition, consequence** form: given that (condition), there is concern that (transition) may occur, leading to (consequence).

### 5. RMMM: mitigation, monitoring, management

- **Mitigation**: reduce the chance in advance.
- **Monitoring**: watch for warning signs.
- **Management and contingency**: what to do if it happens.

Strategies: **avoid**, **transfer** (insurance, contract), **reduce**, **accept**.

A record per risk is a **risk information sheet**.

### Risk leverage

$$RRL = \frac{RE_{before} - RE_{after}}{\text{cost of the reduction}}$$

Above 1 means the action is worth more than it costs; higher is better.

## Worked example 1: risk table for the food delivery app

| Risk | $P$ | Cost $C$ | $RE = P \times C$ | Impact |
|---|---|---|---|---|
| Peak load failure | 0.40 | 300000 | 120000 | 2 |
| Key developer leaves | 0.20 | 500000 | 100000 | 2 |
| Data breach | 0.05 | 2000000 | 100000 | 1 |
| Scope creep | 0.60 | 150000 | 90000 | 3 |
| Payment gateway API change | 0.30 | 200000 | 60000 | 3 |

Priority by RE: peak load, then developer and breach, then scope, then gateway. A rare but catastrophic risk (breach) may still go to the top.

### Leverage of actions

| Action | Effect | Cost | RRL |
|---|---|---|---|
| Load test early | $P$ from 0.4 to 0.1 | 30000 | $(120000-30000)/30000 = 3.0$ |
| Change control board | $P$ from 0.6 to 0.3 | 10000 | $(90000-45000)/10000 = 4.5$ |

## Worked example 2: reuse risk

A plan assumes 40 reusable components, but there is a 0.7 chance only 75 percent fit. The other 25 percent (10 components) must be built. Each is 120 lines at 15 per line.

$$C = 10 \times 120 \times 15 = 18000 \qquad RE = 0.7 \times 18000 = 12600$$

CTC form: *Condition*: reusable components must meet the design standard. *Transition*: some may not. *Consequence*: only 75 percent are integrated and 10 are written new.

### RMMM plan

| Part | Action |
|---|---|
| Mitigate | Review candidate components in week 2 against interface standards |
| Monitor | Track components accepted versus rejected each sprint |
| Manage | Contingency time for 10 components; negotiate scope |

## Risk information sheet, example

| Field | Content |
|---|---|
| Risk ID | R-04 |
| Date | week 2 |
| Probability | 0.40 |
| Impact | critical |
| Description | The booking service fails under peak load |
| Context | Traffic concentrates in the first minutes of a sale |
| Mitigation | Early load test, request queue, caching |
| Trigger | Response time above 2 s at 50 percent of target load |
| Contingency | Add servers, throttle searches |
| Status | Open, load test scheduled |
| Owner | Lead developer |

## Triggers

A **trigger** is a measurable sign that starts the contingency plan. Without one, teams argue about whether the risk has occurred.

## Refined exposure across a release

If mitigation costs 30000 and lowers the peak load probability from 0.4 to 0.1:

| | Without | With |
|---|---|---|
| Exposure | 120000 | 30000 |
| Spend | 0 | 30000 |
| Expected total | 120000 | 60000 |

The action halves the expected total cost.

## Common mistakes

- Listing problems that already happened as risks. Those are issues.
- Ranking by probability alone.
- Writing RMMM with only mitigation.
- Never revisiting the list.

## Exam notes

**Memorise**

- [ ] Project, technical, business risks
- [ ] $RE = P \times C$, RRL, impact 1 to 4
- [ ] RMMM, CTC

**Likely questions**

1. **What are the two characteristics of a risk?**
   Uncertainty and loss.
2. **If $P=0.25$ and $C=80000$, find RE.**
   $20000$.
3. **Expand RMMM.**
   Risk mitigation, monitoring and management.
4. **What is a cutoff line in a risk table?**
   Risks above it get active management; those below are watched.
