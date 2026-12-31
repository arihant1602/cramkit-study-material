---
title: "Optimization Preliminaries and the Case for Optimization in Fog"
summary: "Variables, domains, constraints and objectives, multi-objective handling, and why fog systems need optimization."
---

# Optimization Preliminaries and the Case for Optimization in Fog

## The idea in plain language

Optimisation means choosing the **best** option among those that are **allowed**. In fog computing the choices are things like where to run a task and how much bandwidth to give it.

## Definition

An optimisation problem has:

1. A list of **variables** $x = (x_1, \dots, x_n)$.
2. A **domain** $D_i$ of valid values for each variable.
3. A list of **constraints** $C_1, \dots, C_m$, each restricting the allowed combinations of some variables.
4. An **objective function** $f: D_1 \times \dots \times D_n \to \mathbb{R}$.

A **solution** satisfies all domains and constraints. An **optimal** solution has the highest $f$ (or lowest, for minimisation, where $f$ is called a **cost function**). Minimising $f$ is the same as maximising $-f$.

## From practical problem to formal problem

"Reduce power use in the fog" is a practical problem, not yet an optimisation problem. **Formalising** it means choosing variables, domains, constraints and objective, while dropping unimportant detail. It is a trade-off between generality and simplicity or tractability. Jumping straight to an algorithm without formalising prevents reasoning about complexity and reuse of known methods.

## Multiple objectives

Real fog problems have conflicting objectives $f_1, \dots, f_q$. Three standard treatments:

| Method | How | Note |
|---|---|---|
| Bounds | Require $f_s \ge l_s$ for all but one, optimise the last | Turns goals into constraints |
| Scalarisation | Combine into one function, for example a weighted sum or product | Depends on weights and scaling |
| Pareto optimality | Find solutions not dominated by any other | Gives a set of trade-offs |

Solution $A$ **dominates** $B$ if $A$ is at least as good in every objective and strictly better in at least one.

## Why optimise in fog computing

- The whole reason for fog is better quality: **lower latency** for end devices and **more computing power with little battery drain**.
- Deployments have many device types and interactions.
- They are **dynamic**: devices come and go, links fail.
- So the best design cannot be fixed by hand; it must be computed.

## Worked example: formalising an offloading choice

A phone has two tasks. For task $i$, $x_i = 0$ means run locally and $x_i = 1$ means offload.

| Task | Local energy (J) | Offload energy (J) | Local time (s) | Offload time (s) |
|---|---|---|---|---|
| 1 | 4 | 1 | 2.0 | 0.8 |
| 2 | 1 | 2 | 0.5 | 0.9 |

- Variables: $x_1, x_2$. Domains: $\{0,1\}$.
- Constraint: total time (run one after another) at most 2 s.
- Objective: minimise energy.

| $(x_1,x_2)$ | Time | Energy | Feasible |
|---|---|---|---|
| (0,0) | 2.5 | 5 | No |
| (1,0) | 1.3 | 2 | Yes |
| (0,1) | 2.9 | 6 | No |
| (1,1) | 1.7 | 3 | Yes |

Optimum: offload task 1 only, with 2 J.

## Exact and heuristic methods

| Problem form | Typical method | Guarantee |
|---|---|---|
| Linear objective and constraints, continuous variables | Linear programming | Optimal, fast |
| Integer or binary variables | ILP by branch and bound | Optimal, may be slow |
| Convex non-linear | Gradient or interior point methods | Global optimum |
| Non-convex or very large | Heuristics and meta-heuristics | Good, not guaranteed |

## Why size matters

With $n$ tasks and $m$ possible places there are $m^n$ placements. Ten tasks on 5 nodes give $5^{10} \approx 9.8$ million, which a computer can enumerate. Thirty tasks give about $9.3 \times 10^{20}$, which it cannot. This explains the frequent use of heuristics in fog computing, especially for decisions made while the system is running.

## Common mistakes

- Giving an objective without variables and domains.
- Calling a constraint an objective.
- Saying a multi-objective problem has one best solution without choosing weights or bounds.

## Exam notes

**Memorise**

- [ ] Variables, domains, constraints, objective
- [ ] Bounds, scalarisation, Pareto
- [ ] Why fog needs optimisation

**Likely questions**

1. **Define an optimisation problem.**
   Find values within domains, satisfying constraints, that maximise or minimise an objective.
2. **What is a Pareto-optimal solution?**
   One that no other solution dominates.
3. **Why not design fog systems by hand?**
   They are large, heterogeneous and dynamic.
