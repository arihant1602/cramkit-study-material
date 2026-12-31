---
title: "Risk Management and the RMMM Plan"
summary: "Risk types, identification, the risk table, risk exposure, RMMM and the risk information sheet."
---

# Risk Management and the RMMM Plan

## The idea in plain language

A **risk** is a possible future problem. It has **uncertainty** (may not happen) and **loss** (hurts if it does). Risk management finds risks early and prepares.

**Reactive** strategy: fix after it happens. **Proactive** strategy: plan before.

## Categories

| Category | Threatens | Example |
|---|---|---|
| Project risk | Schedule and budget | Key developer leaves |
| Technical risk | Quality and feasibility | Server cannot take sale traffic |
| Business risk | Viability of the product | Customers keep using a rival |
| Known | Found by careful review | Unrealistic deadline |
| Predictable | From past experience | Staff turnover |
| Unpredictable | Very hard to foresee | A new law overnight |

Business risks include **market**, **strategic**, **sales**, **management** and **budget** risk.

## Steps

```mermaid
flowchart LR
  I["Identify"] --> P["Project: probability and impact"] --> R["Rank in a risk table"] --> M["RMMM"] --> I
```

**Identification** uses checklists of product size, business impact, stakeholder traits, process, environment, technology and staff. Write each as condition and consequence: "Given that only one person knows the payment code, then release may slip if they leave."

## Building the risk table

1. List risks. 2. Give each a category. 3. Estimate probability. 4. Rate impact: 1 catastrophic, 2 critical, 3 marginal, 4 negligible. 5. Sort by probability and impact. 6. Draw a **cutoff line**; risks above it get RMMM plans.

## Risk exposure

$$RE = P \times C$$

$P$ probability, $C$ cost if it happens.

**Worked example 1.** A plan relies on 20 reusable components. If reuse fails, each needs 45 hours of new work at \$1,200 per hour. The probability of failure is 0.6. $C = 20 \times 45 \times 1200 = 1{,}080{,}000$ dollars, $RE = 0.6 \times 1{,}080{,}000 = 648{,}000$ dollars.

| Risk | P | C (\$) | RE (\$) | Rank |
|---|---|---|---|---|
| Component reuse fails | 0.6 | 1,080,000 | 648,000 | 3 |
| Senior developer leaves | 0.3 | 2,500,000 | 750,000 | 2 |
| Payment gateway change | 0.1 | 8,000,000 | 800,000 | 1 |

A rare but expensive risk can outrank a likely one.

**Risk reduction leverage:**

$$RRL = \frac{RE_{before} - RE_{after}}{\text{cost of reduction}}$$

Spending \$50,000 to lower probability from 0.5 to 0.2 on a \$400,000 loss: $(200{,}000 - 80{,}000)/50{,}000 = 2.4$. Above 1 is worth doing.

## RMMM

- **Mitigation**: act **before**, to lower probability or impact.
- **Monitoring**: watch **indicators** to see whether the risk is becoming real.
- **Management (contingency)**: act **after** it happens.

### Worked example 2: staff leaving

| Part | Actions |
|---|---|
| Mitigation | Pair programming, documentation standards, competitive terms, backup owner for each module |
| Monitoring | Morale in one-to-ones, attrition rate, knowledge held by one person |
| Management | Reassign backup owner, start hiring, adjust schedule, hand over sessions |

Risk strategies in general: **avoid**, **mitigate**, **transfer** (insurance, outsourcing) and **accept**.

## Risk information sheet (RIS)

| Field | Sample |
|---|---|
| Risk ID, date | R-04, 12 March |
| Probability, impact | 70%, high |
| Description | Peak sale traffic exceeds server capacity |
| Refinement or context | Current server handles 500 users; sales may bring 5,000 |
| Mitigation and monitoring | Load test monthly; watch response time |
| Management and contingency | Move to cloud autoscaling; queue users |
| Trigger | Response time above 3 s |
| Status, owner | Open, infrastructure lead |

## Scenario to risk types

| Situation in a food delivery project | Risk type |
|---|---|
| Developers are new trainees | Personnel (project) risk |
| Client keeps changing features | Requirements (project) risk |
| Team leads move to another company | Staff turnover (project) risk |
| Extra cloud services push costs up | Budget risk |
| Users stay with a rival app | Market (business) risk |
| Server cannot take festival traffic | Technical risk |
| New data protection rule | Legal or compliance risk |

## Risk projection table

| Risk | Category | Probability | Impact | Priority |
|---|---|---|---|---|
| Server overload in sales | Technical | 70% | 2 | 1 |
| Late GST rule change | Business | 40% | 2 | 2 |
| Branch manager conflict | Project | 50% | 3 | 3 |

Draw the cutoff below priority 2; those two get full RMMM plans and the third is only watched.

## RMMM plan against RIS

The **RMMM plan** is the document collecting mitigation, monitoring and management for all important risks. A **risk information sheet** records one risk each, which many teams use in place of a single plan.

## Common mistakes

- Confusing mitigation with contingency.
- Listing problems that already happened as risks.
- Ranking by probability only.

## Exam notes

**Memorise**

- [ ] $RE = P \times C$, impact scale
- [ ] RMMM meaning
- [ ] RIS fields

**Likely questions**

1. **Type of "client keeps changing features"?**
   Project (requirements) risk.
2. **Monitoring against mitigation?**
   Watching against reducing.
3. **What is the cutoff line?**
   The point in the sorted table above which risks are actively managed.
