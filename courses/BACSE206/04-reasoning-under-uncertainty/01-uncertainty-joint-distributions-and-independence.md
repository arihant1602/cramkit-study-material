---
title: "Uncertainty, Probability, Joint Distributions and Independence"
summary: "Why agents need probability, the axioms, full joint distributions and conditional independence."
---

# Uncertainty, Probability, Joint Distributions and Independence

## The idea in plain language

A logical agent wants facts that are definitely true. The real world rarely gives them: sensors are noisy, knowledge is incomplete and outcomes vary. A doctor cannot prove a toothache means a cavity, but can say it is likely. **Probability** expresses a degree of belief, and **utility** expresses preference. **Decision theory = probability theory + utility theory.**

## Why plain logic fails

| Problem | Meaning |
|---|---|
| Laziness | Too much work to list every condition and exception |
| Theoretical ignorance | The science is incomplete |
| Practical ignorance | We have not run all the tests |

## Notation

- **Sample space** $\Omega$: all possible worlds $\omega$, with $0 \le P(\omega) \le 1$ and $\sum_\omega P(\omega) = 1$.
- **Proposition** (event): a set of worlds; $P(\phi) = \sum_{\omega \models \phi} P(\omega)$.
- **Random variable**: capital letter with a domain, such as $Weather$ with {sunny, rain, cloudy}. Boolean: $Cavity$, written $cavity$ or $\lnot cavity$.
- **Distribution**: bold $\mathbf{P}(Weather) = \langle 0.6, 0.1, 0.3\rangle$ (sunny, rain, cloudy in that order).
- **Density** for continuous variables: probability is area under the curve.

## Axioms (Kolmogorov)

1. $0 \le P(a) \le 1$
2. $P(\text{true}) = 1$, $P(\text{false}) = 0$
3. $P(a \lor b) = P(a) + P(b) - P(a \land b)$

Useful consequences:

$$P(\lnot a) = 1 - P(a), \qquad P(a) \le P(a\lor b)$$

**Why obey them?** De Finetti showed that an agent whose beliefs break the axioms can be offered a set of bets it is guaranteed to lose.

## Prior and conditional probability

- **Prior (unconditional)**: $P(a)$, belief with no other information.
- **Posterior (conditional)**: $P(a \mid b)$, belief once $b$ is known.

$$P(a\mid b) = \frac{P(a\land b)}{P(b)}, \quad P(b) > 0$$

**Product rule**: $P(a \land b) = P(a\mid b)\,P(b)$.

**Chain rule**:

$$P(x_1, \dots, x_n) = \prod_{i=1}^{n} P(x_i \mid x_{i-1}, \dots, x_1)$$

**Total probability**: for mutually exclusive, exhaustive $B_i$: $P(A) = \sum_i P(A\mid B_i)P(B_i)$.

## Worked example 1: two dice

36 equally likely outcomes.

| Event | Outcomes | Probability |
|---|---|---|
| Sum is 7 | 6 | 1/6 |
| Doubles | 6 | 1/6 |
| Sum 7 and doubles | 0 | 0 |
| Sum 7 or doubles | 12 | 1/3 |
| Sum 8 given first die is 5 | second die 3 | 1/6 |

## Worked example 2: inclusion and exclusion

In a class $P(Python) = 0.7$, $P(Java) = 0.5$, $P(both) = 0.3$.

- $P(\text{at least one}) = 0.7 + 0.5 - 0.3 = 0.9$
- $P(\text{neither}) = 0.1$
- $P(Java \mid Python) = 0.3/0.7 = 0.429$

## Worked example 3: check consistency

An agent says $P(a) = 0.4$, $P(b) = 0.3$, $P(a\land b) = 0$, $P(a \lor b) = 0.8$. Axiom 3 requires $0.7$. The beliefs are inconsistent.


## Full joint distributions and independence

A **full joint distribution** gives the probability of every combination of all variables. From it you can answer **any** question. The catch: it grows exponentially. **Independence** is how we shrink it.

## Operations

- **Marginalisation**: $\mathbf{P}(Y) = \sum_{z} \mathbf{P}(Y, z)$.
- **Conditioning**: $\mathbf{P}(Y) = \sum_z \mathbf{P}(Y\mid z)P(z)$.
- **General query**: $\mathbf{P}(X \mid e) = \alpha \sum_y \mathbf{P}(X, e, y)$, where $y$ are hidden variables and $\alpha$ normalises.

## Worked example

Variables: $R$ rain, $T$ heavy traffic, $U$ umbrellas seen. All Boolean.

| R | T | U | P |
|---|---|---|---|
| T | T | T | 0.216 |
| T | T | F | 0.024 |
| T | F | T | 0.054 |
| T | F | F | 0.006 |
| F | T | T | 0.056 |
| F | T | F | 0.224 |
| F | F | T | 0.084 |
| F | F | F | 0.336 |

The entries sum to 1.

**Marginals**: $P(r) = 0.216+0.024+0.054+0.006 = 0.3$. $P(t) = 0.216+0.024+0.056+0.224 = 0.52$. $P(u) = 0.41$.

**Union**: $P(r\lor t) = 0.3 + 0.52 - 0.24 = 0.58$.

**Conditional**: $P(r\mid t) = 0.24/0.52 = 0.4615$.

**With normalisation**, $\mathbf{P}(R\mid t, u)$:

- $\langle P(r,t,u), P(\lnot r,t,u)\rangle = \langle 0.216, 0.056\rangle$
- $\alpha = 1/0.272$
- Result $\langle 0.794, 0.206\rangle$

Traffic alone gave 0.46; adding umbrellas raised belief in rain to 0.79.

## Size problem

$n$ Boolean variables need $2^n$ entries ($2^n - 1$ independent numbers) and $O(2^n)$ time per query. With 30 variables that is over a billion.

## Independence

$A$ and $B$ are **independent** if

$$P(a \mid b) = P(a) \quad\text{or equivalently}\quad P(a, b) = P(a)\,P(b)$$

Coin tosses are independent. Independence lets the table factor: 10 coins need 10 numbers instead of $2^{10} - 1$.

## Conditional independence

$X$ and $Y$ are conditionally independent given $Z$ if

$$\mathbf{P}(X, Y \mid Z) = \mathbf{P}(X\mid Z)\,\mathbf{P}(Y \mid Z)$$

In the table, traffic and umbrellas are **not** independent: $P(t)P(u) = 0.52\times0.41 = 0.2132$ but $P(t,u) = 0.272$. Given rain they are: $P(t\mid r) = 0.24/0.3 = 0.8$, $P(u\mid r) = 0.27/0.3 = 0.9$ and $P(t,u\mid r) = 0.216/0.3 = 0.72 = 0.8\times0.9$.

The common cause, rain, explains the link.

### Compact form

$$\mathbf{P}(R,T,U) = \mathbf{P}(R)\,\mathbf{P}(T\mid R)\,\mathbf{P}(U\mid R)$$

Numbers needed: $1 + 2 + 2 = 5$ instead of 7. With one cause and $n$ effects, $2n+1$ instead of $2^{n+1}-1$.

## Naive Bayes

$$\mathbf{P}(Cause, E_1, \dots, E_n) = \mathbf{P}(Cause)\prod_i \mathbf{P}(E_i\mid Cause)$$

It assumes effects are independent given the cause. Often untrue but works well for text classification.

## Common mistakes

- Adding probabilities of events that overlap.
- Confusing $P(a\mid b)$ with $P(b\mid a)$.
- Reading $P(a \mid b)=0.8$ as "if b then a holds 80% of the time even with more evidence". New evidence changes it.
- Assuming independence implies conditional independence, or the reverse. Neither follows.
- Forgetting $\alpha$, so the results do not sum to 1.

## Exam notes

**Memorise**

- [ ] Three axioms; product, chain and total probability rules
- [ ] Marginalisation, normalisation
- [ ] Conditional independence definition

**Likely questions**

1. **Why probability in AI?** To handle laziness and ignorance.
2. **Prior versus posterior?** Before and after evidence.
3. **What is decision theory?** Probability plus utility.
4. **Why not store the joint?** It is exponential.
5. **Define conditional independence.** $P(X,Y\mid Z) = P(X\mid Z)P(Y\mid Z)$.
