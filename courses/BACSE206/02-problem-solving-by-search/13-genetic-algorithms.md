---
title: "Genetic Algorithms"
summary: "Population based search with selection, crossover and mutation, worked through one full generation."
---

# Genetic Algorithms

## The idea in plain language

Keep a **population** of candidate solutions. Better ones are more likely to become parents. Children mix parts of two parents, and now and then a random change appears. Over generations, quality tends to improve.

## Terms

| Term | Meaning |
|---|---|
| Chromosome | Encoded solution, such as a bit string or a permutation |
| Gene | One position in it |
| Fitness | Quality score, higher is better |
| Selection | Choosing parents by fitness |
| Crossover | Combining two parents |
| Mutation | Small random change |
| Elitism | Copying the best unchanged to the next generation |

## Algorithm

```mermaid
flowchart TD
  A["Random population"] --> B["Evaluate fitness"]
  B --> C{"Good enough or out of time?"}
  C -- "yes" --> D["Return best"]
  C -- "no" --> E["Select parents"]
  E --> F["Crossover"]
  F --> G["Mutate"]
  G --> B
```

## Selection methods

- **Roulette wheel**: probability $f_i / \sum f$.
- **Tournament**: pick $k$ at random, keep the best.
- **Rank**: probability by rank, avoids one super individual taking over.

## Crossover and mutation

| Operator | Example |
|---|---|
| Single point | 11\|001 and 01\|110 give 11110 and 01001 |
| Two point | swap the middle segment |
| Uniform | each bit from either parent at random |
| Order crossover (permutations) | keep a slice of one parent, fill the rest in the other's order |
| Bit flip mutation | 01110 to 01100 |
| Swap mutation | swap two cities in a tour |

## Worked example: maximise f(x) = x(40 - x), 0 to 31

Encode $x$ in 5 bits. The true best is $x = 20$, $f = 400$.

### Initial population and fitness

| String | $x$ | $f(x)$ | $f/\sum f$ | Cumulative | Expected copies |
|---|---|---|---|---|---|
| 00101 | 5 | 175 | 0.155 | 0.155 | 0.62 |
| 11110 | 30 | 300 | 0.266 | 0.421 | 1.06 |
| 01001 | 9 | 279 | 0.247 | 0.668 | 0.99 |
| 11001 | 25 | 375 | 0.332 | 1.000 | 1.33 |

Sum = 1129, average = 282.25. Expected copies = $4 f_i / \sum f$.

### Selection

Random numbers 0.20, 0.50, 0.80, 0.30 pick, from the cumulative column: **11110, 01001, 11001, 11110**.

### Crossover

| Pair | Point | Children |
|---|---|---|
| 11110 and 01001 | after bit 2 | 11001, 01110 |
| 11001 and 11110 | after bit 3 | 11010, 11101 |

### Mutation

Flip the second bit of 11101 to get **10101**.

### New generation

| String | $x$ | $f(x)$ |
|---|---|---|
| 11001 | 25 | 375 |
| 01110 | 14 | 364 |
| 11010 | 26 | 364 |
| 10101 | 21 | 399 |

Sum = 1502, average = 375.5. The average rose from 282.25 and the best from 375 to 399, one short of optimum.

## Code

```python
import random

random.seed(1)
fit = lambda x: x * (40 - x)
pop = [5, 30, 9, 25]
for gen in range(30):
    best = max(pop, key=fit)
    new = [best]                                  # elitism
    while len(new) < len(pop):
        a, b = random.choices(pop, weights=[fit(p) + 1 for p in pop], k=2)
        k = random.randint(1, 4)
        mask = (1 << (5 - k)) - 1
        child = (a & ~mask) | (b & mask)
        if random.random() < 0.3:
            child ^= 1 << random.randrange(5)
        new.append(child)
    pop = new
best = max(pop, key=fit)
print(best, fit(best))
```

With elitism the best value never gets worse. Results depend on the random seed.

## Strengths and weaknesses

| Strengths | Weaknesses |
|---|---|
| Needs only a fitness function | No guarantee of optimum |
| Explores many regions at once | Many parameters to tune |
| Easy to parallelise | Premature convergence if diversity is lost |

**Encoding is the key design choice**: crossover should combine useful building blocks. For TSP, naive single point crossover creates tours with repeated cities, so use order crossover.

## Common mistakes

- Using roulette wheel with negative fitness values; shift or use ranking.
- Forgetting the mutation step.
- Using bit crossover for permutations.

## Exam notes

**Memorise**

- [ ] Initialise, evaluate, select, crossover, mutate, replace
- [ ] Roulette probability $f_i/\sum f$

**Likely questions**

1. **Purpose of mutation?** Keeps diversity and reaches new regions.
2. **What is premature convergence?** The population becomes alike before finding a good solution.
3. **How is a GA different from hill climbing?** It keeps a population and combines solutions.
4. **What is elitism?** Retaining the best individuals.
