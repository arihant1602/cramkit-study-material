---
title: "Decomposition, Work Breakdown Structure and Size Estimation"
summary: "Four ways to build a WBS, LOC and function point estimation, and make or buy decisions with worked numbers."
---

# Decomposition, Work Breakdown Structure and Size Estimation

## The idea in plain language

A big thing is hard to estimate; small things are easier. **Decomposition** splits the product or the process into parts, estimates each, and adds them up.

## Work breakdown structure (WBS)

A hierarchical split of the project's work. Rules:

- **100 percent rule**: children add up to exactly the parent.
- Lowest level items (**work packages**) have an owner, effort and a clear done test.
- Items do not overlap.

### Four approaches, for a food delivery platform

**1. Process based** (by lifecycle activity)

```mermaid
flowchart TD
  P["Food delivery platform"] --> A["Requirements"]
  P --> B["Design"]
  P --> C["Coding"]
  P --> D["Testing"]
  P --> E["Deployment"]
  B --> B1["UI design"]
  B --> B2["Database design"]
  B --> B3["API design"]
```

**2. Product based** (by parts of the product)

| 1. Customer app | 2. Restaurant portal | 3. Delivery partner app | 4. Platform services |
|---|---|---|---|
| 1.1 Browse and search | 2.1 Onboarding | 3.1 Registration | 4.1 Payments |
| 1.2 Cart and order | 2.2 Menu management | 3.2 Accept deliveries | 4.2 Order routing |
| 1.3 Live tracking | 2.3 Order queue | 3.3 Navigation | 4.3 Notifications |
| 1.4 Feedback | 2.4 Earnings report | 3.4 Payouts | 4.4 Admin console |

**3. Geographical based** (by location; useful for roll out)

- 1. Central (Bengaluru): platform services, security, data.
- 2. City 1 (Chennai): restaurant onboarding, partner hiring, local pilot.
- 3. City 2 (Hyderabad): onboarding, training, launch.

**4. Role based** (by who does the work)

| Role | Work |
|---|---|
| Product manager | Requirements, priorities, acceptance |
| UX designer | Flows, screens, usability tests |
| Backend developer | Services, database, payments |
| Mobile developer | Customer and partner apps |
| QA engineer | Test plan, automation, load tests |
| Operations | Deployment, monitoring, support |

| Approach | Best for | Weak point |
|---|---|---|
| Process | Familiar lifecycles | Hides which features are late |
| Product | Tracking features, estimation | Cross cutting work (security) can fall through |
| Geographical | Distributed teams and roll outs | Duplicated work |
| Role | Staffing | Hides dependencies |

## Three point LOC estimation

For each function estimate optimistic $a$, most likely $m$, pessimistic $b$:

$$S = \frac{a + 4m + b}{6}$$

### Worked example 1: exam platform modules

| Module | $a$ | $m$ | $b$ | Expected LOC |
|---|---|---|---|---|
| Authentication | 1500 | 2000 | 2900 | 2067 |
| Exam taking | 3200 | 4000 | 5400 | 4100 |
| Grading | 2100 | 2800 | 3800 | 2850 |
| Reports | 1200 | 1800 | 2600 | 1833 |
| **Total** | | | | **10850** |

With past productivity 620 LOC per person-month and a loaded cost of 80000 per person-month:

- Effort $= 10850/620 = 17.5$ person-months.
- Cost $= 17.5 \times 80000 = 1400000$.

## Function point estimation

Count five information domain values and weight each by complexity.

| Domain | Simple | Average | Complex |
|---|---|---|---|
| External inputs (EI) | 3 | 4 | 6 |
| External outputs (EO) | 4 | 5 | 7 |
| External inquiries (EQ) | 3 | 4 | 6 |
| Internal logical files (ILF) | 7 | 10 | 15 |
| External interface files (EIF) | 5 | 7 | 10 |

$$FP = UFP \times \left(0.65 + 0.01 \sum_{i=1}^{14} F_i\right)$$

Each of the 14 value adjustment factors $F_i$ is rated 0 (none) to 5 (essential): backup and recovery, data communications, distributed processing, performance, heavily used environment, online data entry, entry over multiple screens, online master file update, complex inputs and outputs and files, complex processing, reusable code, conversion and installation, multiple sites, ease of change.

### Worked example 2: function points

| Domain | Simple | Average | Complex | Weighted total |
|---|---|---|---|---|
| EI | 6 | 8 | 2 | $6(3)+8(4)+2(6) = 62$ |
| EO | 4 | 5 | 1 | $4(4)+5(5)+1(7) = 48$ |
| EQ | 5 | 3 | 0 | $5(3)+3(4) = 27$ |
| ILF | 3 | 4 | 1 | $3(7)+4(10)+1(15) = 76$ |
| EIF | 2 | 1 | 0 | $2(5)+1(7) = 17$ |
| **UFP** | | | | **230** |

Factor ratings 4, 3, 4, 3, 3, 5, 2, 3, 3, 2, 3, 2, 1, 4 give $\sum F_i = 42$, so VAF $= 0.65 + 0.42 = 1.07$ and $FP = 230 \times 1.07 = 246.1$.

At 9 FP per person-month: effort $= 246.1/9 = 27.3$ person-months. At 80000 per person-month: cost $\approx 2187556$ (about 8889 per FP). With an assumed 50 LOC per FP, size $\approx 12305$ LOC. LOC per FP varies a lot by language.

## Use case based estimation

Count use cases and actors, weight them, adjust for technical and environmental factors, then multiply by hours per use case point. It suits object oriented projects with written use cases.

## Make, buy, reuse or contract

Draw a decision tree and pick the lowest expected cost:

$$\text{Expected cost} = \sum_i P_i \times C_i$$

Assumed figures, in thousands:

| Option | Branches (probability, cost) | Expected |
|---|---|---|
| Build | 0.4 easy 500; 0.6 hard 620 | 572 |
| Reuse | 0.5 minor change 360; 0.5 major change (0.3 at 420, 0.7 at 600) | 453 |
| Buy | 0.8 small change 400; 0.2 large change 700 | 460 |
| Contract | 0.6 no change 440; 0.4 change 640 | 520 |

Reuse: $0.5(360) + 0.5(0.3 \times 420 + 0.7 \times 600) = 180 + 273 = 453$. **Reuse** is cheapest, but only slightly below buy, so check non cost factors: vendor support and risk.

## Use case points, worked

Karner's method. Weights: actors simple 1, average 2, complex 3; use cases with at most 3 transactions 5, 4 to 7 transactions 10, more than 7 transactions 15.

| Item | Count and weight | Points |
|---|---|---|
| Use cases | 4 simple, 6 average, 2 complex | $20 + 60 + 30 = 110$ |
| Actors | 2 simple, 1 average, 3 complex | $2 + 2 + 9 = 13$ |

Unadjusted $UUCP = 123$. Technical factor $TCF = 0.6 + 0.01 \times 40 = 1.00$ and environment factor $ECF = 1.4 - 0.03 \times 18 = 0.86$ (factor totals 40 and 18 assumed).

$$UCP = 123 \times 1.00 \times 0.86 = 105.8$$

At the often used default of 20 hours per point, effort is about 2116 hours.

## Common mistakes

- Using $(a+m+b)/3$ instead of the weighted $(a+4m+b)/6$.
- Forgetting the 0.65 and the 0.01 in the FP formula.
- A WBS listing only phases when the question asks for product based.
- Mixing person-months with calendar months.

## Exam notes

**Memorise**

- [ ] Four WBS approaches, 100 percent rule
- [ ] $(a+4m+b)/6$
- [ ] FP weights and formula
- [ ] Expected value for make or buy

**Likely questions**

1. **Find FP if UFP = 200 and $\sum F_i = 35$.**
   $200 \times (0.65 + 0.35) = 200$.
2. **What is a work package?**
   The lowest level WBS item with an owner and estimate.
3. **What does $\sum F_i = 0$ give?**
   VAF 0.65, so FP is 65 percent of UFP.
4. **Name one advantage of product based WBS.**
   Progress maps directly onto features the customer sees.
