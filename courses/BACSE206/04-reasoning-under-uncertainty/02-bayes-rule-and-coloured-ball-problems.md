---
title: "Bayes' Rule, Priors, Posteriors and Coloured Ball Problems"
summary: "Updating beliefs with evidence, with medical test and bag of balls problems."
---

# Bayes' Rule, Priors, Posteriors and Coloured Ball Problems

## The idea in plain language

We usually know how likely a **symptom is given a disease**, but want how likely the **disease is given the symptom**. Bayes' rule flips the direction.

## The rule

From the product rule, $P(a \land b) = P(a\mid b)P(b) = P(b\mid a)P(a)$, so

$$P(Cause\mid Effect) = \frac{P(Effect\mid Cause)\,P(Cause)}{P(Effect)}$$

| Term | Name |
|---|---|
| $P(Cause)$ | **Prior** (anterior) probability |
| $P(Effect\mid Cause)$ | Likelihood |
| $P(Effect)$ | Evidence |
| $P(Cause\mid Effect)$ | **Posterior** probability |

With several causes $C_i$: $P(C_i\mid e) = \dfrac{P(e\mid C_i)P(C_i)}{\sum_j P(e\mid C_j)P(C_j)}$.

Causal knowledge $P(e\mid c)$ tends to be **stable**, while $P(c\mid e)$ changes when the disease becomes more common. That is why we store the causal direction.

## Worked example 1: medical test

Prevalence 1%. Sensitivity $P(+\mid d) = 0.95$. Specificity $P(-\mid\lnot d) = 0.90$.

$$P(+) = 0.95\times0.01 + 0.10\times0.99 = 0.0095 + 0.099 = 0.1085$$

$$P(d\mid +) = \frac{0.0095}{0.1085} = 0.0876$$

Under 9%, although the test looks good. Most positives come from the large healthy group.

Out of 10,000 people: 100 ill, 95 test positive; 9,900 healthy, 990 test positive. $95/(95+990) = 0.0876$.

## Worked example 2: sequential updating

A second, conditionally independent test is also positive. Use the posterior as the new prior:

$$P(d\mid ++) = \frac{0.95\times0.0876}{0.95\times0.0876 + 0.10\times0.9124} = 0.477$$

The belief went 1% to 8.8% to 47.7%.

The general combined form, with conditional independence:

$$\mathbf{P}(C\mid e_1, e_2) = \alpha\, \mathbf{P}(C)\,\mathbf{P}(e_1\mid C)\,\mathbf{P}(e_2\mid C)$$

## Uses

| Use | Cause and effect |
|---|---|
| Diagnosis | Disease and symptoms |
| Spam filtering | Spam and words |
| Fault finding | Broken part and sensor readings |
| Robot localisation | Position and sensor data |
| Classification | Class and features (naive Bayes) |

## MAP and ML

- **Maximum a posteriori**: choose the cause maximising $P(e\mid c)P(c)$.
- **Maximum likelihood**: maximise $P(e\mid c)$ only; same as MAP with a uniform prior.

In example 1, after one positive test ML says ill ($0.95 > 0.10$), MAP says healthy ($0.0095 < 0.099$).


## Coloured ball problems

Ball problems are practice for the three rules: **product**, **total probability** and **Bayes**. Decide first what is hidden (which bag, which ball moved) and what is observed (colour drawn).

## Recipe

1. Name the hidden cases and their priors.
2. Write the likelihood of the observation in each case.
3. Multiply and add to get the total.
4. Divide to get posteriors.

## Problem 1: three bags

| Bag | Chosen with | Red | Blue |
|---|---|---|---|
| A | 1/2 | 3 | 2 |
| B | 1/3 | 1 | 4 |
| C | 1/6 | 4 | 1 |

**(a) Probability of drawing red**

$$P(r) = \tfrac12\cdot\tfrac35 + \tfrac13\cdot\tfrac15 + \tfrac16\cdot\tfrac45 = \tfrac12$$

**(b) A red ball was drawn. Which bag?**

| Bag | Prior | $P(r\mid bag)$ | Joint | Posterior |
|---|---|---|---|---|
| A | 1/2 | 3/5 | 3/10 | **3/5** |
| B | 1/3 | 1/5 | 1/15 | 2/15 |
| C | 1/6 | 4/5 | 2/15 | 4/15 |

**(c) If instead it was blue**: posteriors A 2/5, B 8/15, C 1/15.

## Problem 2: with and without replacement

A bag has 5 red, 3 green, 2 blue. Draw two without replacement.

- Both red: $\frac{5}{10}\cdot\frac{4}{9} = \frac29$
- Same colour: $\frac{20 + 6 + 2}{90} = \frac{28}{90}$, so different colours $= 1 - \frac{28}{90} = \frac{31}{45}$
- Second ball red: $\frac{5}{10}\cdot\frac49 + \frac{5}{10}\cdot\frac59 = \frac12$, the same as the first.

With replacement, both red would be $\frac12\cdot\frac12 = \frac14$: draws are independent.

## Problem 3: transfer between urns

Urn 1: 4 red, 3 black. Urn 2: 2 red, 3 black. Move one random ball from urn 1 to urn 2, then draw from urn 2.

$$P(red) = \tfrac47\cdot\tfrac36 + \tfrac37\cdot\tfrac26 = \tfrac{12}{42}+\tfrac{6}{42} = \tfrac37$$

Given the drawn ball is red, the transferred ball was red with probability $\dfrac{12/42}{18/42} = \dfrac23$.

## Problem 4: two draws from an unknown bag

Using the bags of problem 1: choose a bag, draw, replace, draw again, both red. Draws are independent **given the bag**.

| Bag | $P(rr\mid bag)$ | Joint | Posterior |
|---|---|---|---|
| A | 9/25 | 9/50 | 3/5 |
| B | 1/25 | 1/75 | 2/45 |
| C | 16/25 | 8/75 | 16/45 |

$P(rr) = 3/10$. The probability that a third draw is red:

$$\tfrac35\cdot\tfrac35 + \tfrac{2}{45}\cdot\tfrac15 + \tfrac{16}{45}\cdot\tfrac45 = \tfrac{49}{75} \approx 0.653$$

Past draws changed our belief about the bag, so the draws are not independent overall.

## Code to check

```python
from fractions import Fraction as F

prior = [F(1, 2), F(1, 3), F(1, 6)]
red = [F(3, 5), F(1, 5), F(4, 5)]
total = sum(p * r for p, r in zip(prior, red))
print(total, [str(p * r / total) for p, r in zip(prior, red)])
```

Output: `1/2 ['3/5', '2/15', '4/15']`.

## Common mistakes

- **Base rate neglect**: ignoring the prior.
- Using specificity where the false positive rate (1 minus specificity) is needed.
- Updating twice with evidence that is not independent.
- Choosing the bag uniformly when priors are given.
- Not reducing the counts when not replacing.
- Forgetting the extra ball in the receiving urn.

## Exam notes

**Memorise**

- [ ] Bayes' formula and the four names
- [ ] Total probability then Bayes

**Likely questions**

1. **Define prior and posterior.** Belief before and after the evidence.
2. **Why is the posterior low for rare diseases?** False positives outnumber true ones.
3. **Are draws without replacement independent?** No.
4. **What is the chance the second ball is red without knowing the first?** Same as the first.
5. **Given the bag, are replaced draws independent?** Yes.
