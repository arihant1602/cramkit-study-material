---
title: "C2F2T Literature by Modelling Technique"
summary: "Analytical models, Petri nets, integer linear programming and other approaches, each with a worked example."
---

# C2F2T Literature by Modelling Technique

## The idea in plain language

There are a few standard mathematical tools for describing a cloud-fog-thing system. Each answers a different kind of question.

## The four groups

| Technique | What it is | Best at | Weakness |
|---|---|---|---|
| **Analytical models** | Equations: queuing, probability, Markov chains, reliability formulas | Quick, closed-form performance and energy estimates | Needs simplifying assumptions |
| **Petri net models** | Places, transitions and tokens; stochastic variants add timing | Concurrency, synchronisation, failures and repair | State space grows very fast |
| **Integer linear programming (ILP)** | Integer variables, linear objective and constraints | Optimal placement and allocation | NP-hard in general, slow for large cases |
| **Other approaches** | Game theory, heuristics, simulation, machine learning, formal methods | Large or strategic problems | No single guarantee |

## Analytical model: queuing

For a single server with Poisson arrivals at rate $\lambda$ and exponential service at rate $\mu$ (M/M/1), with $\lambda < \mu$, the mean time in the system is

$$T = \frac{1}{\mu - \lambda}$$

**Example.** A fog node serves 50 tasks per second and receives 40 per second: $T = 1/(50-40) = 0.1$ s. Split the load over two such nodes (20 each): $T = 1/(50-20) = 33.3$ ms. Halving the load cut the delay to one third, because utilisation fell from 80% to 40%.

## Analytical model: reliability

Components that must **all** work are in **series**:

$$R_{series} = \prod_i R_i$$

Redundant components where **one** is enough are in **parallel**:

$$R_{parallel} = 1 - \prod_i (1 - R_i)$$

**Example.** A video security system needs a camera (0.95), a fog device (0.98), detection software (0.99) and storage (0.97).

$$R = 0.95 \times 0.98 \times 0.99 \times 0.97 = 0.894$$

With two cameras covering the same view: camera block $= 1 - 0.05^2 = 0.9975$, so $R = 0.9975 \times 0.98 \times 0.99 \times 0.97 = 0.939$. The system is always weaker than its weakest series part, so add redundancy there.

## Petri net

A **place** holds tokens (a state or resource), a **transition** fires when all its input places have tokens, consuming them and producing tokens in output places.

```mermaid
flowchart LR
    P1(("Task waiting")) --> T1["Start"]
    P2(("Fog CPU free")) --> T1
    T1 --> P3(("Task running"))
    P3 --> T2["Finish"]
    T2 --> P4(("Result ready"))
    T2 --> P2
```

With 3 tokens in "Task waiting" and 2 in "Fog CPU free", only 2 tasks can start; the third waits until a "Finish" returns a CPU token. Stochastic Petri nets attach random firing delays to study performance and availability.

## Integer linear programming

Place three services on a fog node with 5 units of capacity, or else in the cloud.

| Service | Size | Delay in fog (ms) | Delay in cloud (ms) |
|---|---|---|---|
| A | 2 | 10 | 60 |
| B | 3 | 25 | 70 |
| C | 2 | 15 | 40 |

Let $x_i = 1$ if service $i$ runs in the fog.

$$\min \sum_i \left(d_i^{f} x_i + d_i^{c} (1 - x_i)\right) \quad \text{subject to} \quad 2x_A + 3x_B + 2x_C \le 5, \; x_i \in \{0,1\}$$

Checking all 8 choices, all three in fog needs 7 units (infeasible). The best feasible choice is A and B in fog, C in cloud: delay $10 + 25 + 40 = 75$ ms using exactly 5 units.

## Markov availability model

A two-state Markov chain describes a fog node that fails at rate $\lambda_f$ and is repaired at rate $\mu_r$.

```mermaid
stateDiagram-v2
    Up --> Down: failure
    Down --> Up: repair
```

In steady state the flow each way balances, $\pi_{up} \lambda_f = \pi_{down} \mu_r$, with $\pi_{up} + \pi_{down} = 1$, giving

$$\pi_{up} = \frac{\mu_r}{\lambda_f + \mu_r}$$

With one failure per 200 hours and repair in 4 hours, $\lambda_f = 0.005$ and $\mu_r = 0.25$, so availability is $0.25 / 0.255 = 0.980$. Markov chains are analytical models, and they are also what a stochastic Petri net with exponential delays turns into when solved.

## Common mistakes

- Using $1/(\mu - \lambda)$ when $\lambda \ge \mu$; the queue then grows without limit.
- Adding reliabilities instead of multiplying.
- Calling an optimisation with fractional placement an ILP.

## Exam notes

**Memorise**

- [ ] Four groups; series and parallel formulas; M/M/1 delay
- [ ] Place, transition, token
- [ ] ILP form: variables, objective, constraints

**Likely questions**

1. **Which technique captures concurrency and failures well?**
   Petri nets.
2. **Why is ILP hard to scale?**
   The number of integer combinations grows exponentially.
3. **Compute reliability of two 0.9 parts in series and in parallel.**
   0.81 and 0.99.
