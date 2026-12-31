---
title: "Travelling Salesman Problem"
summary: "Exact and approximate methods for the shortest round trip, traced on five cities."
---

# Travelling Salesman Problem

## The idea in plain language

Visit every city exactly once and return to the start, with the smallest total distance.

## Definition

Given a complete weighted graph on $n$ vertices, find a minimum weight **Hamiltonian cycle**. The symmetric version has $(n-1)!/2$ distinct tours. The decision version is NP-complete.

## Instance

| | A | B | C | D | E |
|---|---|---|---|---|---|
| **A** | 0 | 4 | 8 | 9 | 12 |
| **B** | 4 | 0 | 6 | 8 | 9 |
| **C** | 8 | 6 | 0 | 10 | 11 |
| **D** | 9 | 8 | 10 | 0 | 3 |
| **E** | 12 | 9 | 11 | 3 | 0 |

With 5 cities there are $4!/2 = 12$ distinct tours. Checking all gives the optimum **A-B-C-E-D-A = 4+6+11+3+9 = 33**.

## As a search problem

State = (current city, set visited). Start and goal at A. Cost = distance. A useful admissible heuristic for A\* is the weight of a **minimum spanning tree** of the unvisited cities plus the cheapest links to the current city and to A.

## Method 1: nearest neighbour

Start at A, always go to the closest unvisited city.

A to B (4), C (6), D (10), E (3), back to A (12) = **35**. Starting at C gives C-B-A-D-E = 33. Quick, but not reliable.

## Method 2: MST 2-approximation (metric distances)

These distances satisfy the triangle inequality.

1. Prim's algorithm from A: AB 4, BC 6, BD 8, DE 3. MST weight = 21.
2. Preorder walk: A, B, C, D, E, then back to A: cost 35.

Since removing one edge from a tour leaves a spanning tree, MST $\le$ optimum, and the shortcut walk costs at most twice the MST. So the result is at most twice optimal ($35 \le 42$). Christofides' algorithm improves this to 1.5.

## Method 3: 2-opt local search

Remove two edges and reconnect by reversing the segment between them; keep the change if shorter.

| Tour | Cost |
|---|---|
| A C B E D | 35 |
| A B C E D (reverse CB) | 33 |

## Method 4: Held-Karp dynamic programming

$g(S, j)$ = cheapest path from A that visits all of set $S$ and ends at $j \in S$:

$$g(\{j\}, j) = d_{Aj}, \qquad g(S, j) = \min_{i \in S - \{j\}} \big[ g(S - \{j\}, i) + d_{ij} \big]$$

| Set | B | C | D | E |
|---|---|---|---|---|
| single | 4 | 8 | 9 | 12 |
| {B,C} | 14 | 10 | | |
| {B,D} | 17 | | 12 | |
| {B,E} | 21 | | | 13 |
| {C,D} | | 19 | 18 | |
| {C,E} | | 23 | | 19 |
| {D,E} | | | 15 | 12 |
| {B,C,D} | 25 | 22 | 20 | |
| {B,C,E} | 28 | 24 | | 21 |
| {B,D,E} | 21 | | 16 | 15 |
| {C,D,E} | | 23 | 22 | 21 |
| {B,C,D,E} | 29 | 26 | 24 | 23 |

Close the tour: $\min(29+4,\ 26+8,\ 24+9,\ 23+12) = \min(33, 34, 33, 35) = \mathbf{33}$.

Time $O(n^2 2^n)$, space $O(n 2^n)$.

## Comparison

| Method | Optimal? | Time |
|---|---|---|
| Brute force | Yes | $O(n!)$ |
| Held-Karp | Yes | $O(n^2 2^n)$ |
| Branch and bound | Yes | Exponential worst case |
| Nearest neighbour | No | $O(n^2)$ |
| MST approximation | Within 2 times | $O(n^2)$ |
| 2-opt, SA, GA | No | Tunable |

## Common mistakes

- Forgetting the return edge.
- Claiming the MST bound holds without the triangle inequality.
- Using ordinary crossover in a GA for tours, which duplicates cities.

## Exam notes

**Memorise**

- [ ] $(n-1)!/2$ tours; Held-Karp recurrence
- [ ] MST lower bound

**Likely questions**

1. **Why is TSP hard?** The tour count grows factorially and no polynomial algorithm is known.
2. **Give an admissible heuristic.** MST of remaining cities with connecting edges.
3. **What does 2-opt do?** Uncrosses or improves a tour by reversing a segment.
4. **Which local search suits TSP?** Simulated annealing or GA with 2-opt moves.
