---
title: "Toward a Taxonomy of Optimization Problems in Fog Computing"
summary: "Classifying problems by context, metrics, layers, life-cycle phase and algorithm, with worked classifications and scenario analysis."
---

# Toward a Taxonomy of Optimization Problems in Fog Computing

## The idea in plain language

A **taxonomy** is a set of labelled drawers. To compare two research papers or two designs, put each in the drawers below.

## The dimensions

| Dimension | Values |
|---|---|
| Context or domain | Streaming, offloading, robotics, health and so on |
| Metrics | Performance, resource usage, energy, cost, quality attributes |
| Layers | Cloud, edge resources, end devices |
| Life-cycle phase | Design, deployment, run time |
| Optimisation algorithm | Exact, heuristic, distributed, non-linear and so on |

## Classified examples from the literature

| Work | Context | Metrics | Layers | Phase | Algorithm |
|---|---|---|---|---|---|
| Do et al. | Video streaming from a central cloud through edge nodes | Utility of data rates, data-centre capacity and energy | Cloud, edge | Design or deployment | Distributed iterative method (ADMM-inspired) |
| Sardellitti et al. | Computation offloading in mobile edge computing | Device energy, transfer and execution time, edge compute share | Edge, devices | Run time | Iterative heuristic with successive convex approximation |
| Mushunuri et al. | Cooperating robots sharing tasks | Communication cost, battery, CPU capacity | Edge, devices | Run time | Non-linear optimisation (COBYLA) |

## Common algorithmic traits

Non-linear and sometimes non-convex formulations, heuristics for hard problems, and distributed algorithms.

## Future research

**Co-optimisation** of several subsystems, **balancing multiple objectives** more robustly than a simple weighted sum, a better understanding of which **algorithms** suit which problems, and **evaluation** with shared benchmarks and realistic simulators.

## Scenario analysis: two classic problems

| Point | Video streaming service | Offloading in mobile edge computing |
|---|---|---|
| Variables | Bit rate per user, what to cache where | Offload or not, radio channel, edge CPU share |
| Constraints | Link and cache capacity, server load | Deadline, battery, edge capacity |
| Objectives | Maximise quality of experience, minimise backbone traffic and energy | Minimise device energy and latency |
| Difficulty | Changing popularity | Interference between users (non-convex) |
| Method | Caching heuristics, distributed optimisation | Heuristics, convex approximation, game theory |
| Layers | Cloud and edge | Edge and devices |

## Worked example: weighted sum with normalisation

Four deployment options, both objectives to be minimised.

| Option | Latency (ms) | Energy (J) |
|---|---|---|
| S1 | 40 | 9 |
| S2 | 60 | 6 |
| S3 | 90 | 5 |
| S4 | 70 | 8 |

S4 is **dominated** by S2 (worse in both). S1, S2, S3 are Pareto-optimal. Normalise each objective to 0 to 1 with $(v - v_{min})/(v_{max} - v_{min})$ and minimise $w\,L' + (1-w)\,E'$.

| Option | $L'$ | $E'$ | $w=0.5$ | $w=0.8$ | $w=0.2$ |
|---|---|---|---|---|---|
| S1 | 0.0 | 1.0 | 0.500 | 0.20 | 0.80 |
| S2 | 0.4 | 0.25 | 0.325 | 0.37 | 0.28 |
| S3 | 1.0 | 0.0 | 0.500 | 0.80 | 0.20 |

Balanced weights choose S2, latency-heavy weights S1, energy-heavy weights S3.

## Choosing algorithms in a constrained, remote setting

For farm monitoring with poor connectivity and unreliable power: objectives are low energy, high availability and timely irrigation alerts. Use simple **priority-based or greedy** scheduling on the fog node for real-time tasks, batch long-term analytics for when power and link are good, and a meta-heuristic only offline for planning.

## A third classification of your own

**Problem:** place video analytics for campus cameras.

| Dimension | Value |
|---|---|
| Context | Surveillance |
| Metrics | Latency (constraint), bandwidth (objective), energy |
| Layers | Edge resources and cloud |
| Phase | Deployment time, with run-time rebalancing |
| Algorithm | ILP for initial placement, greedy at run time |

Writing a table like this shows at once what a study ignores, here the end devices and privacy.

## Why a taxonomy is useful

Similar-sounding papers often solve different problems. Classification exposes this, shows which combinations are crowded (edge and device offloading) and which are rare (all three layers together), and lets a solution for one problem be reused for another with the same structure.

## Common mistakes

- Summing metrics with different units without normalising.
- Keeping dominated options.
- Recommending an algorithm without stating the constraint that drives it.

## Exam notes

**Memorise**

- [ ] Five taxonomy dimensions
- [ ] Three literature examples or your own two scenarios
- [ ] Dominance and normalisation

**Likely questions**

1. **How would you classify a fog optimisation problem?**
   By context, metrics, layers, phase and algorithm.
2. **Analyse offloading as an optimisation problem.**
   Give variables, constraints, objectives and method.
3. **Name a future research direction.**
   Co-optimisation of networking and computing.
