---
title: "Product and Process Metrics"
summary: "Product, process and reliability metrics, their relationship, with computed examples."
---

# Product and Process Metrics

## The idea in plain language

**Product metrics** measure the thing built; **process metrics** measure how it is built. Good processes tend to produce good products, and product numbers reveal where the process needs fixing.

| | Product | Process |
|---|---|---|
| Examples | Complexity, coupling, defect density, reliability | DRE, productivity, review yield, schedule variance |
| Time | Snapshot of an artifact | Trend across projects |
| Used for | Judging quality | Improving the process |

## Product metrics

**Requirements:** specification ambiguity $Q = n_{ui}/n_r$, where $n_r$ is total requirements and $n_{ui}$ those reviewers interpret identically. Closer to 1 is better.

**Design (OO, CK suite):** WMC (weighted methods per class), DIT (depth of inheritance), NOC (children), CBO (coupling between objects), RFC (response for class), LCOM (lack of cohesion).

**Code:** LOC, cyclomatic complexity, **Halstead**:

$$V = N \log_2 \eta \qquad N = N_1 + N_2 \qquad \eta = \eta_1 + \eta_2$$

$\eta_1, \eta_2$ unique operators and operands; $N_1, N_2$ total occurrences. Difficulty $D = \frac{\eta_1}{2} \cdot \frac{N_2}{\eta_2}$, effort $E = D \cdot V$.

**Worked example.** $\eta_1=10$, $\eta_2=15$, $N_1=40$, $N_2=60$: $\eta = 25$, $N = 100$, $V = 100 \log_2 25 = 464.4$, $D = 5 \times 4 = 20$, $E = 9{,}288$.

**Reliability:**

$$MTBF = MTTF + MTTR \qquad Availability = \frac{MTTF}{MTTF + MTTR}$$

With MTTF 300 h and MTTR 6 h: MTBF 306 h, availability $300/306 = 98.04\%$.

## Process metrics

- **DRE** $= E/(E+D)$. Per phase: $DRE_i = E_i/(E_i + E_{i+1})$, where $E_{i+1}$ are errors from phase $i$ found in the next phase.
- **Cost of quality** (prevention, appraisal, internal and external failure).

**Worked example.** Design reviews find 30 defects and coding finds 10 design defects that slipped through: $DRE = 30/40 = 0.75$.

**Cost of quality:** prevention 4, appraisal 6, internal failure 5, external failure 15 (lakh): total 30, failure share $20/30 = 66.7\%$. Spending more on prevention and appraisal usually lowers failure cost.

## Relationship in practice

A module with high $V(G)$ and high CBO (product) shows many escaped defects (product) and a weak review DRE (process). Action: refactor and add inspections; then check both numbers again.

## Size oriented quality and design metrics

**Fan-in and fan-out** measure how a module is connected. Card and Glass structural complexity of module $i$ is $S(i) = f_{out}^2(i)$; data complexity is $D(i) = v(i)/[f_{out}(i)+1]$, where $v$ is the number of input and output variables; system complexity is $C(i) = S(i) + D(i)$.

**Example:** $f_{out} = 3$, $v = 8$: $S = 9$, $D = 8/4 = 2$, $C = 11$.

## Maintenance and testing metrics

- **SMI** for stability, $(M_T - (F_a + F_c + F_d))/M_T$.
- Test coverage and defect arrival rate.

## Product and process together

| Product signal | Process response |
|---|---|
| Rising defect density | Strengthen reviews |
| Rising complexity | Add a refactoring step |
| Falling availability | Improve deployment and rollback practice |

Collect both at every release and compare trends.

## Common mistakes

- Confusing MTTF with MTBF.
- Using metrics to rank people.
- Measuring without a decision attached.

## Exam notes

**Memorise**

- [ ] CK metrics
- [ ] Halstead volume
- [ ] MTBF and availability

**Likely questions**

1. **LCOM high means?**
   Low cohesion, consider splitting.
2. **Is DRE a process metric?**
   Yes.
3. **Availability for MTTF 990, MTTR 10?**
   99%.
