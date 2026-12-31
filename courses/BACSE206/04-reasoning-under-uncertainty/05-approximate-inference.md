---
title: "Approximate Inference by Sampling"
summary: "Prior sampling, rejection sampling, likelihood weighting and Gibbs sampling with worked numbers."
---

# Approximate Inference by Sampling

## The idea in plain language

When exact inference is too costly, **simulate the network many times** and count. More samples give better estimates.

## The network used

```mermaid
flowchart TD
  C["Cloudy"] --> S["Sprinkler"]
  C --> R["Rain"]
  S --> W["WetGrass"]
  R --> W
```

| Table | Values |
|---|---|
| $P(c)$ | 0.5 |
| $P(s\mid C)$ | $c$: 0.1, $\lnot c$: 0.5 |
| $P(r\mid C)$ | $c$: 0.8, $\lnot c$: 0.2 |
| $P(w\mid S,R)$ | TT: 0.99, TF: 0.9, FT: 0.9, FF: 0 |

## Prior (direct) sampling

Sample variables in topological order. For each, draw $u$ in [0,1) and set it true if $u$ is below its probability given the sampled parents. A full assignment occurs with exactly its joint probability.

| Random numbers (C, S, R, W) | C | S | R | W |
|---|---|---|---|---|
| 0.32, 0.15, 0.65, 0.07 | T | F | T | T |
| 0.54, 0.37, 0.06, 0.51 | F | T | T | T |
| 0.04, 0.43, 0.07, 0.09 | T | F | T | T |
| 0.42, 0.83, 0.12, 0.22 | T | F | T | T |
| 0.63, 0.95, 0.58, 0.40 | F | F | F | F |
| 0.98, 0.05, 0.86, 0.29 | F | T | F | T |
| 0.14, 0.12, 0.31, 0.82 | T | F | T | T |
| 0.18, 0.58, 0.64, 0.37 | T | F | T | T |

## Rejection sampling

To estimate $P(r\mid w)$, discard samples where W is false. Seven remain; 6 have rain: estimate $6/7 = 0.857$. The exact value is 0.708. Eight samples are far too few.

Weakness: if evidence is rare, almost everything is rejected.

## Likelihood weighting

Never sample evidence variables: **fix** them, and give each sample a weight equal to the product of $P(\text{evidence} \mid parents)$.

Estimate $P(r \mid s, w)$. Sample C and R only; weight $= P(s\mid C)\times P(w\mid s, R)$.

| Random (C, R) | C | R | Weight |
|---|---|---|---|
| 0.30, 0.60 | T | T | 0.1(0.99) = 0.099 |
| 0.80, 0.10 | F | T | 0.5(0.99) = 0.495 |
| 0.20, 0.90 | T | F | 0.1(0.90) = 0.090 |
| 0.70, 0.40 | F | F | 0.5(0.90) = 0.450 |
| 0.90, 0.95 | F | F | 0.5(0.90) = 0.450 |

$$\hat P(r\mid s,w) = \frac{0.099+0.495}{1.584} = 0.375$$

The exact value is 0.320. No sample is wasted, but with much evidence most weights become tiny.

## Gibbs sampling (Markov chain Monte Carlo)

Fix the evidence, start with random values elsewhere, then repeatedly resample one non-evidence variable **given its Markov blanket**.

For evidence $s, w$, the needed distributions are:

| Distribution | Value |
|---|---|
| $P(c\mid s, r)$ | 0.444 |
| $P(c\mid s, \lnot r)$ | 0.048 |
| $P(r\mid c, s, w)$ | 0.815 |
| $P(r\mid \lnot c, s, w)$ | 0.216 |

For example $P(c\mid s,r) \propto 0.5\cdot0.1\cdot0.8 = 0.04$ and $P(\lnot c\mid s,r)\propto 0.5\cdot0.5\cdot0.2 = 0.05$, giving $0.04/0.09 = 0.444$.

Count the fraction of visited states with R true. It converges to the posterior; discard an initial **burn-in**. Near deterministic CPTs make the chain mix slowly.

## Code

```python
import random

random.seed(0)
hits = total = 0.0
for _ in range(100000):
    c = random.random() < 0.5
    r = random.random() < (0.8 if c else 0.2)
    w = (0.1 if c else 0.5) * (0.99 if r else 0.90)
    total += w
    hits += w * r
print(round(hits / total, 2))
```

Output: `0.32`.

## Comparison

| Method | Uses evidence | Waste | Problem |
|---|---|---|---|
| Prior sampling | No | none | Only priors |
| Rejection | Discards mismatches | High | Rare evidence |
| Likelihood weighting | Fixes and weights | None | Small weights |
| Gibbs | Fixes, walks | Burn-in | Slow mixing |

## Common mistakes

- Sampling an evidence variable in likelihood weighting.
- Weighting by variables that are not evidence.
- Sampling children before parents.

## Exam notes

**Memorise**

- [ ] Four methods and their weights or counts

**Likely questions**

1. **Why approximate?** Exact inference is NP-hard.
2. **What is the weight in likelihood weighting?** Product of evidence likelihoods given parents.
3. **What does Gibbs condition on?** The Markov blanket.
4. **Error shrinks how?** Roughly as $1/\sqrt{N}$.
