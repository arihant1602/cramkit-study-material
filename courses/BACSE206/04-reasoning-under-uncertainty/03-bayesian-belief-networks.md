---
title: "Bayesian Belief Networks"
summary: "Structure, conditional probability tables, the factorisation, construction and independence rules."
---

# Bayesian Belief Networks

## The idea in plain language

A Bayesian network is a picture of **what directly influences what**, plus a small table of numbers at each node. Together they define the whole joint distribution using far fewer numbers.

## Definition

- A **directed acyclic graph** whose nodes are random variables.
- An arrow $X \to Y$ means $X$ directly influences $Y$.
- Each node has a **conditional probability table (CPT)** $P(X_i \mid Parents(X_i))$.

**Joint distribution**:

$$P(x_1, \dots, x_n) = \prod_{i=1}^{n} P(x_i \mid parents(X_i))$$

## Example network

```mermaid
flowchart TD
  B["Burglary"] --> A["Alarm"]
  E["Earthquake"] --> A
  A --> J["JohnCalls"]
  A --> M["MaryCalls"]
```

$P(b) = 0.001$, $P(e) = 0.002$

| B | E | $P(a\mid B,E)$ |
|---|---|---|
| T | T | 0.95 |
| T | F | 0.94 |
| F | T | 0.29 |
| F | F | 0.001 |

| A | $P(j\mid A)$ | $P(m\mid A)$ |
|---|---|---|
| T | 0.90 | 0.70 |
| F | 0.05 | 0.01 |

**Size**: $1+1+4+2+2 = 10$ numbers instead of $2^5-1 = 31$. In general $n$ nodes with at most $k$ Boolean parents need at most $n\cdot 2^k$.

## Example joint entry

Alarm sounds, no burglary, no earthquake, both call:

$$P(j,m,a,\lnot b,\lnot e) = 0.9\times0.7\times0.001\times0.999\times0.998 = 0.000628$$

## Constructing a network

1. Choose the variables.
2. Order them, **causes before effects**.
3. For each, pick the smallest set of earlier variables that makes it independent of the other earlier ones; these are its parents.
4. Fill the CPT.

A bad order (effects first, such as MaryCalls, JohnCalls, Alarm, Burglary, Earthquake) gives a correct but denser network with harder to estimate numbers.

## Independence in a network

- A node is independent of its **non-descendants** given its **parents**.
- A node is independent of all others given its **Markov blanket**: parents, children and children's other parents.

| Pattern | Name | Ends independent when |
|---|---|---|
| $X \to Z \to Y$ | chain | $Z$ is observed |
| $X \leftarrow Z \to Y$ | common cause | $Z$ is observed |
| $X \to Z \leftarrow Y$ | common effect (v-structure) | $Z$ and its descendants are **not** observed |

This rule is called **d-separation**.

**Explaining away**: burglary and earthquake are independent, but once the alarm is heard, learning of an earthquake lowers the belief in burglary.

## Reasoning types

| Type | Direction | Example |
|---|---|---|
| Causal (predictive) | cause to effect | $P(j\mid b)$ |
| Diagnostic | effect to cause | $P(b\mid j)$ |
| Intercausal | between causes | $P(b\mid a, e)$ |
| Mixed | both | $P(a\mid j, \lnot e)$ |

## Worked example: a small network from scratch

$Study$ and $Health$ are independent causes of $Pass$. $P(study)=0.6$, $P(health)=0.9$.

| Study | Health | $P(pass)$ |
|---|---|---|
| T | T | 0.9 |
| T | F | 0.6 |
| F | T | 0.4 |
| F | F | 0.1 |

**Predict**: $P(pass) = 0.6(0.9)(0.9) + 0.6(0.1)(0.6) + 0.4(0.9)(0.4) + 0.4(0.1)(0.1) = 0.67$.

**Diagnose**: $P(study \mid pass) = (0.486 + 0.036)/0.67 = 0.779$, and $P(study\mid\lnot pass) = 0.078/0.33 = 0.236$.

**Intercausal**: $P(study\mid pass, \lnot health) = 0.036/(0.036+0.004) = 0.9$. Passing despite poor health makes study even more likely than passing alone did.

**d-separation check**: before anything is observed, the path Study to Pass to Health is blocked at the v-structure, so the two are independent. Observing Pass opens it.

## Common mistakes

- Drawing a cycle.
- Reading a missing arrow as full independence. It means conditional independence given suitable nodes.
- Writing CPT rows that do not cover all parent combinations.

## Exam notes

**Memorise**

- [ ] DAG plus CPTs; product formula; Markov blanket

**Likely questions**

1. **What is a CPT?** The distribution of a node for every parent assignment.
2. **How many numbers for a Boolean node with 3 Boolean parents?** 8.
3. **Give the Markov blanket of Alarm.** Burglary, Earthquake, JohnCalls, MaryCalls.
4. **What is explaining away?** Confirming one cause reduces belief in another.
