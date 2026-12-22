---
title: "Axioms, Probability Spaces, and Conditional Probability"
summary: "Foundations of probability theory covering sample spaces, events, Kolmogorov's axioms and derived rules, counting methods, conditional probability, and pairwise versus mutual independence."
---

## 1. Plain-Language Intuition

Probability is the mathematical language for quantifying uncertainty. Whenever you perform an action whose exact outcome cannot be predicted with certainty beforehand—tossing a coin, rolling dice, receiving a packet across a noisy link, or testing a manufactured chip—you still know the collection of all *possible* outcomes, and you want a consistent way to assign each outcome (or group of outcomes) a likelihood between $0$ (impossible) and $1$ (certain).

Rather than relying on vague guesswork, modern probability theory builds everything from three simple, rock-solid rules (Kolmogorov's axioms). Just like Euclidean geometry derives every theorem about triangles from a handful of axioms, probability derives the complement rule, the addition rule, conditional probability, and independence straight from those three axioms.

---

## 2. Experiments, Sample Spaces, and Events

### 2.1 Deterministic vs. Random Experiments

An **experiment** is any repeatable procedure or observation with well-defined possible outcomes.

- A **deterministic experiment** produces the exact same outcome every time under identical conditions (for example, dropping a dense ball in a vacuum or adding $2 + 3$).
- A **random (non-deterministic) experiment** can produce different outcomes across repeated trials even when conditions appear identical, although the *set* of all possible outcomes is known in advance (for example, flipping two coins, counting server crashes in a day, or measuring the lifetime of a battery).

### 2.2 Sample Space

The **sample space** $\Omega$ (also commonly written $S$) is the set of all mutually exclusive, collectively exhaustive outcomes (called **sample points**, $\omega \in \Omega$) of a random experiment.

Sample spaces are classified by size:

| Type | Cardinality | Examples |
| :--- | :--- | :--- |
| **Finite discrete** | Finite number of elements | Single die: $\Omega = \{1, 2, 3, 4, 5, 6\}$; two coins: $\Omega = \{HH, HT, TH, TT\}$ |
| **Countably infinite discrete** | Can be put in 1-to-1 correspondence with $\mathbb{N}$ | Number of coin tosses until the first Head: $\Omega = \{1, 2, 3, \ldots\}$ |
| **Uncountable (continuous)** | Contains an interval (or higher-dimensional region) of real numbers | Battery lifetime in hours: $\Omega = [0, \infty)$; angle of a spinner: $\Omega = [0, 2\pi)$ |

### 2.3 Events and the $\sigma$-Algebra Intuition

An **event** is a subset of the sample space to which we can legitimately assign a probability. If the observed outcome $\omega$ belongs to $A$, we say *event $A$ occurred*.

- **Elementary (simple) event**: a singleton subset $\{\omega\}$.
- **Compound event**: a subset containing two or more outcomes (for example, rolling an even number: $E = \{2, 4, 6\}$).
- **Impossible event**: the empty set $\emptyset$, which contains no outcomes.
- **Sure (certain) event**: the entire sample space $\Omega$, which always occurs.

When $\Omega$ is finite (with $n = |\Omega|$ elements), *every* subset can be assigned a probability, so the collection of all events is simply the power set $\mathcal{P}(\Omega)$, which has $2^{|\Omega|}$ events. For example, tossing one coin gives $\Omega = \{H, T\}$ and $2^2 = 4$ possible events: $\emptyset, \{H\}, \{T\}, \{H, T\}$.

> [!NOTE]
> **Why do we need a $\sigma$-algebra?** When $\Omega$ is uncountable (like the real interval $[0, 1]$), mathematical paradoxes (such as Vitali sets) make it impossible to assign a consistent, countably additive probability to *every* conceivable subset of $\Omega$. To avoid these pathological sets, we restrict our attention to a well-behaved family of subsets $\mathcal{F} \subseteq \mathcal{P}(\Omega)$ called a **$\sigma$-algebra** (or $\sigma$-field).

**Formal Definition ($\sigma$-algebra).** A collection $\mathcal{F}$ of subsets of $\Omega$ is a $\sigma$-algebra if it satisfies three closure properties:

1. **Contains the whole space:** $\Omega \in \mathcal{F}$.
2. **Closed under complements:** If $A \in \mathcal{F}$, then $A^c = \Omega \setminus A \in \mathcal{F}$.
3. **Closed under countable unions:** If $A_1, A_2, A_3, \ldots \in \mathcal{F}$, then $\bigcup_{i=1}^{\infty} A_i \in \mathcal{F}$.

From these three axioms it immediately follows that $\emptyset = \Omega^c \in \mathcal{F}$, and (by De Morgan's laws) $\mathcal{F}$ is also closed under countable intersections $\bigcap_{i=1}^{\infty} A_i = \left(\bigcup_{i=1}^{\infty} A_i^c\right)^c \in \mathcal{F}$ and finite unions/intersections (by taking trailing sets to be $\emptyset$ or $\Omega$).

For $\Omega = \mathbb{R}$, the standard choice is the **Borel $\sigma$-algebra** $\mathcal{B}(\mathbb{R})$, the smallest $\sigma$-algebra containing all open intervals $(a, b)$—which automatically includes closed intervals, half-open intervals, single points, and countable unions/intersections of them.

> [!WARNING]
> **Notation difference to watch for:** Standard textbooks (Ross, Rohatgi & Saleh, Montgomery & Runger) write the sample space as $\Omega$ (or $S$) and the event collection ($\sigma$-algebra) as $\mathcal{F}$. Some VIT lecture slides reverse the symbols—writing $S$ for the sample space and $\Omega = P(S)$ for the power set of all events. Always check which symbol denotes the sample space and which denotes the family of events in a given problem statement.

---

## 3. Set Operations and De Morgan's Laws

Because events are sets, logical combinations of events map directly to set operations:

| Logical Description | Set Notation | Meaning |
| :--- | :--- | :--- |
| "$A$ or $B$ (or both)" | $A \cup B$ | Union: outcomes in $A$, in $B$, or in both |
| "$A$ and $B$" | $A \cap B$ | Intersection: outcomes in both $A$ and $B$ |
| "not $A$" | $A^c$ (or $A'$ or $\bar{A}$) | Complement: outcomes in $\Omega$ that are not in $A$ |
| "$A$ but not $B$" | $A \setminus B = A \cap B^c$ | Set difference |
| "exactly one of $A$ or $B$" | $A \triangle B = (A \setminus B) \cup (B \setminus A)$ | Symmetric difference |
| "$A$ implies $B$" | $A \subseteq B$ | Whenever $A$ occurs, $B$ must occur |
| "$A$ and $B$ cannot both happen" | $A \cap B = \emptyset$ | **Mutually exclusive (disjoint)** events |
| "at least one of $A_1, \ldots, A_n$ happens" | $\bigcup_{i=1}^{n} A_i = \Omega$ | **Collectively exhaustive** events |

A collection $\{A_1, A_2, \ldots, A_n\}$ that is both **pairwise mutually exclusive** ($A_i \cap A_j = \emptyset$ for all $i \ne j$) and **collectively exhaustive** ($\bigcup_{i=1}^n A_i = \Omega$) forms a **partition** of $\Omega$.

### Essential Set Identities

- **Distributive Laws:**
  $$A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$$
  $$A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$$
- **De Morgan's Laws (two events):**
  $$(A \cup B)^c = A^c \cap B^c \qquad \text{and} \qquad (A \cap B)^c = A^c \cup B^c$$
- **De Morgan's Laws (countable family):**
  $$\left(\bigcup_{i=1}^{\infty} A_i\right)^c = \bigcap_{i=1}^{\infty} A_i^c \qquad \text{and} \qquad \left(\bigcap_{i=1}^{\infty} A_i\right)^c = \bigcup_{i=1}^{\infty} A_i^c$$

Read De Morgan's laws in plain English to avoid ever forgetting them:
- "Neither $A$ nor $B$ occurs" is the same as "not $A$, and not $B$."
- "Not both $A$ and $B$ occur" is the same as "at least one of $A$ or $B$ fails to occur."

---

## 4. Interpretations of Probability

Before writing the formal axioms, it helps to know the three major ways people *interpret* the number $P(A)$:

| Interpretation | Core Formula / Idea | Strength | Limitation |
| :--- | :--- | :--- | :--- |
| **Classical (Laplacian)** | $P(A) = \dfrac{\lvert A \rvert}{\lvert \Omega \rvert}$ when outcomes are equally likely | Exact and effortless for fair coins, dice, cards, and symmetric draws | Fails for loaded dice, unequal probabilities, or infinite sample spaces |
| **Relative Frequency (Empirical)** | $P(A) = \lim_{n \to \infty} \dfrac{n_A}{n}$ across $n$ independent trials | Grounded in real-world experiments and data | The limit is a conceptual idealization; cannot run infinitely many trials or model one-off events |
| **Axiomatic (Kolmogorov)** | Any function $P: \mathcal{F} \to \mathbb{R}$ satisfying 3 axioms | Completely rigorous; works for finite, countable, and uncountable spaces | Does not by itself specify *which* numbers to assign to elementary events (modelling does that) |

*(A fourth viewpoint, the **subjective / Bayesian** interpretation, treats $P(A)$ as a rational degree of belief updated as new evidence arrives—this becomes central in Bayes' theorem.)*

---

## 5. Probability Space and Kolmogorov's Axioms

### 5.1 Formal Definition

A **probability space** is a triple $(\Omega, \mathcal{F}, P)$ consisting of:

1. A non-empty **sample space** $\Omega$.
2. A **$\sigma$-algebra** $\mathcal{F}$ of events on $\Omega$.
3. A **probability measure** $P : \mathcal{F} \to \mathbb{R}$ satisfying **Kolmogorov's three axioms**:

   - **Axiom 1 (Non-negativity):** For every event $A \in \mathcal{F}$,
     $$P(A) \ge 0.$$
   - **Axiom 2 (Normalization):** For the sample space $\Omega$,
     $$P(\Omega) = 1.$$
   - **Axiom 3 (Countable Additivity / $\sigma$-additivity):** For any countable sequence of pairwise mutually exclusive events $A_1, A_2, A_3, \ldots \in \mathcal{F}$ (meaning $A_i \cap A_j = \emptyset$ whenever $i \ne j$),
     $$P\!\left(\bigcup_{i=1}^{\infty} A_i\right) = \sum_{i=1}^{\infty} P(A_i).$$

Notice what is *not* listed as an axiom: $P(A) \le 1$, $P(\emptyset) = 0$, and $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ are all **theorems proved from** these three axioms!

---

## 6. Derived Properties and Complete Proofs

### Theorem 1: Probability of the Empty Set
$$P(\emptyset) = 0.$$

**Proof.** Take the sequence $A_1 = \Omega$ and $A_i = \emptyset$ for all $i \ge 2$. These events are pairwise disjoint since $\Omega \cap \emptyset = \emptyset$ and $\emptyset \cap \emptyset = \emptyset$. Also $\bigcup_{i=1}^{\infty} A_i = \Omega$. By Axiom 3 and Axiom 2:
$$1 = P(\Omega) = P(\Omega) + \sum_{i=2}^{\infty} P(\emptyset) = 1 + \sum_{i=2}^{\infty} P(\emptyset).$$
Subtracting $1$ gives $\sum_{i=2}^{\infty} P(\emptyset) = 0$. Since $P(\emptyset) \ge 0$ by Axiom 1, we must have $P(\emptyset) = 0$. $\blacksquare$

### Theorem 2: Finite Additivity
If $A_1, A_2, \ldots, A_n$ are pairwise mutually exclusive, then
$$P\!\left(\bigcup_{i=1}^{n} A_i\right) = \sum_{i=1}^{n} P(A_i).$$

**Proof.** Set $A_i = \emptyset$ for all $i > n$. The extended sequence is still pairwise disjoint and has the same union. Applying Axiom 3 and Theorem 1 ($P(\emptyset) = 0$) gives
$$P\!\left(\bigcup_{i=1}^{n} A_i\right) = \sum_{i=1}^{n} P(A_i) + \sum_{i=n+1}^{\infty} 0 = \sum_{i=1}^{n} P(A_i). \qquad \blacksquare$$

### Theorem 3: Complement Rule
For any event $A \in \mathcal{F}$,
$$P(A^c) = 1 - P(A).$$

**Proof.** Since $A$ and $A^c$ are disjoint ($A \cap A^c = \emptyset$) and $A \cup A^c = \Omega$, finite additivity and Axiom 2 yield:
$$1 = P(\Omega) = P(A \cup A^c) = P(A) + P(A^c) \implies P(A^c) = 1 - P(A). \qquad \blacksquare$$

### Theorem 4: Difference Rule and Monotonicity
If $A \subseteq B$, then:
$$P(B \setminus A) = P(B) - P(A) \qquad \text{and} \qquad P(A) \le P(B).$$

**Proof.** Because $A \subseteq B$, we can decompose $B$ into two disjoint pieces: $B = A \cup (B \setminus A)$ with $A \cap (B \setminus A) = \emptyset$. By finite additivity:
$$P(B) = P(A) + P(B \setminus A) \implies P(B \setminus A) = P(B) - P(A).$$
By Axiom 1, $P(B \setminus A) \ge 0$, so $P(B) - P(A) \ge 0$, giving $P(A) \le P(B)$. $\blacksquare$

*(For general events $A, B$ not necessarily satisfying $A \subseteq B$, note that $B \setminus A = B \setminus (A \cap B)$, and $A \cap B \subseteq B$, so $P(B \setminus A) = P(B \cap A^c) = P(B) - P(A \cap B)$.)*

### Theorem 5: Upper Bound
For every event $A \in \mathcal{F}$,
$$0 \le P(A) \le 1.$$

**Proof.** The lower bound $0 \le P(A)$ is Axiom 1. Since $A \subseteq \Omega$, Theorem 4 and Axiom 2 give $P(A) \le P(\Omega) = 1$. $\blacksquare$

### Theorem 6: Inclusion-Exclusion Principle (Addition Rule)

**For two events $A, B$:**
$$P(A \cup B) = P(A) + P(B) - P(A \cap B).$$

**Proof.** Write $A \cup B$ as the disjoint union $A \cup (B \setminus A)$. By finite additivity:
$$P(A \cup B) = P(A) + P(B \setminus A).$$
Using $P(B \setminus A) = P(B) - P(A \cap B)$ (since $A \cap B \subseteq B$):
$$P(A \cup B) = P(A) + P(B) - P(A \cap B). \qquad \blacksquare$$

*Intuition:* Adding $P(A) + P(B)$ counts the overlap $A \cap B$ twice, so we subtract $P(A \cap B)$ once.

**For three events $A, B, C$:**
$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C).$$

**Proof.** Group $(A \cup B) \cup C$ and apply the two-event rule twice along with the distributive law $(A \cup B) \cap C = (A \cap C) \cup (B \cap C)$:
$$
\begin{aligned}
P(A \cup B \cup C) &= P(A \cup B) + P(C) - P((A \cup B) \cap C) \\
&= [P(A) + P(B) - P(A \cap B)] + P(C) - P((A \cap C) \cup (B \cap C)) \\
&= P(A) + P(B) + P(C) - P(A \cap B) - [P(A \cap C) + P(B \cap C) - P(A \cap B \cap C)] \\
&= P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C). \qquad \blacksquare
\end{aligned}
$$

### Theorem 7: Boole's Inequality (Union Bound)
For any finite or countable collection of events $A_1, A_2, \ldots$ (not necessarily disjoint):
$$P\!\left(\bigcup_{i} A_i\right) \le \sum_{i} P(A_i).$$

*Proof sketch:* Construct disjoint sets $D_1 = A_1$, $D_2 = A_2 \setminus A_1$, $D_3 = A_3 \setminus (A_1 \cup A_2)$, and in general $D_i = A_i \setminus \bigcup_{j=1}^{i-1} A_j$. Then $\bigcup_i A_i = \bigcup_i D_i$ (disjointly) and $D_i \subseteq A_i$, so by Axiom 3 and monotonicity:
$$P\!\left(\bigcup_i A_i\right) = \sum_i P(D_i) \le \sum_i P(A_i). \qquad \blacksquare$$

---

## 7. Counting Refresher (Combinatorics)

In finite equally likely probability spaces, $P(A) = |A| / |\Omega|$, so accurate counting solves the problem.

### 7.1 Fundamental Counting Principle (Multiplication Rule)
If step 1 can be performed in $m$ ways and, for each choice in step 1, step 2 can be performed in $n$ ways, then the two steps together can be performed in $m \times n$ ways.

### 7.2 Permutations vs. Combinations

| Method | Order Matters? | Repetition Allowed? | Formula | Example |
| :--- | :--- | :--- | :--- | :--- |
| **Permutation with repetition** | Yes | Yes | $n^r$ | 4-digit PIN from digits $0$–$9$: $10^4 = 10{,}000$ |
| **Permutation without repetition** | Yes | No | $^nP_r = \dfrac{n!}{(n - r)!}$ | Podium (1st, 2nd, 3rd) from 10 runners: $^{10}P_3 = 720$ |
| **Permutation of multiset (identical objects)** | Yes | Fixed counts $n_1, \ldots, n_k$ | $\dfrac{n!}{n_1!\,n_2!\cdots n_k!}$ | Arrangements of `MISSISSIPPI` ($11$ letters: 1 M, 4 I, 4 S, 2 P): $\dfrac{11!}{1!\,4!\,4!\,2!} = 34{,}650$ |
| **Combination without repetition** | No | No | $^nC_r = \dbinom{n}{r} = \dfrac{n!}{r!(n - r)!}$ | Committee of 4 from 9 people: $\binom{9}{4} = 126$ |
| **Combination with repetition (stars and bars)** | No | Yes | $\dbinom{n + r - 1}{r}$ | Choosing 3 scoops from 5 flavors (duplicates allowed): $\binom{7}{3} = 35$ |

*(Recall $0! = 1$, $\binom{n}{0} = \binom{n}{n} = 1$, and symmetry $\binom{n}{r} = \binom{n}{n - r}$.)*

### 7.3 Multinomial Coefficient
The number of ways to partition $n$ distinct objects into $k$ labeled groups of sizes $n_1, n_2, \ldots, n_k$ (with $\sum_{i=1}^k n_i = n$) is
$$\binom{n}{n_1, n_2, \ldots, n_k} = \frac{n!}{n_1!\,n_2!\cdots n_k!}.$$

---

## 8. Conditional Probability and the Multiplication Rule

### 8.1 Plain-Language Intuition

Suppose you are told that event $B$ has *already occurred*. That new information shrinks the universe of possible outcomes from $\Omega$ down to $B$. Any outcome outside $B$ now has probability $0$, so to ask for the updated probability of $A$, we ask: *what fraction of $B$'s probability lies inside $A \cap B$?*

### 8.2 Formal Definition

For events $A, B \in \mathcal{F}$ with $P(B) > 0$, the **conditional probability of $A$ given $B$** is
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$

If $P(B) = 0$, $P(A \mid B)$ is undefined under this elementary definition.

### 8.3 Conditional Probability Is Itself a Valid Probability Measure

Fixing an event $B$ with $P(B) > 0$, the function $Q(A) = P(A \mid B)$ satisfies all three Kolmogorov axioms on $(\Omega, \mathcal{F})$:

1. **Non-negativity:** Since $P(A \cap B) \ge 0$ and $P(B) > 0$, $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)} \ge 0$.
2. **Normalization:** $P(\Omega \mid B) = \dfrac{P(\Omega \cap B)}{P(B)} = \dfrac{P(B)}{P(B)} = 1$. (And $P(B \mid B) = 1$.)
3. **Countable additivity:** If $A_1, A_2, \ldots$ are pairwise disjoint, then $A_1 \cap B, A_2 \cap B, \ldots$ are also pairwise disjoint, and $\left(\bigcup_i A_i\right) \cap B = \bigcup_i (A_i \cap B)$. Therefore:
   $$P\!\left(\bigcup_{i=1}^{\infty} A_i \,\middle|\, B\right) = \frac{P\!\left(\bigcup_{i=1}^{\infty} (A_i \cap B)\right)}{P(B)} = \frac{\sum_{i=1}^{\infty} P(A_i \cap B)}{P(B)} = \sum_{i=1}^{\infty} P(A_i \mid B). \qquad \blacksquare$$

Consequently, **every derived probability identity works identically when conditioning on $B$** (keep $B$ fixed on the right of the vertical bar!):
- $P(A^c \mid B) = 1 - P(A \mid B)$
- $P(A_1 \cup A_2 \mid B) = P(A_1 \mid B) + P(A_2 \mid B) - P(A_1 \cap A_2 \mid B)$
- If $A_1 \subseteq A_2$, then $P(A_1 \mid B) \le P(A_2 \mid B)$.

### 8.4 Multiplication Rule (Chain Rule)

Rearranging the definition of conditional probability immediately gives the **multiplication rule**:
$$P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A)$$
(whenever the conditioning events have positive probability).

Extending inductively to $n$ events $A_1, A_2, \ldots, A_n$ (assuming $P(A_1 \cap \cdots \cap A_{n-1}) > 0$) yields the **chain rule of probability**:
$$P(A_1 \cap A_2 \cap \cdots \cap A_n) = P(A_1)\,P(A_2 \mid A_1)\,P(A_3 \mid A_1 \cap A_2) \cdots P(A_n \mid A_1 \cap \cdots \cap A_{n-1}).$$

---

## 9. Independence

### 9.1 Definition for Two Events

Two events $A$ and $B$ are **statistically independent** (written $A \perp B$) if and only if
$$P(A \cap B) = P(A)\,P(B).$$

When $P(B) > 0$, this is equivalent to $P(A \mid B) = P(A)$: learning that $B$ happened does not change the probability of $A$. Similarly, when $P(A) > 0$, it is equivalent to $P(B \mid A) = P(B)$. Defining independence via the product formula $P(A \cap B) = P(A)P(B)$ is preferred because it remains well-defined even when $P(A) = 0$ or $P(B) = 0$.

### 9.2 Independence of Complements

**Theorem.** If $A$ and $B$ are independent, then $(A, B^c)$, $(A^c, B)$, and $(A^c, B^c)$ are also independent pairs.

**Proof for $(A, B^c)$:** Partition $A$ into disjoint events $A = (A \cap B) \cup (A \cap B^c)$. Then:
$$P(A \cap B^c) = P(A) - P(A \cap B) = P(A) - P(A)P(B) = P(A)(1 - P(B)) = P(A)P(B^c).$$
By symmetry, $A^c \perp B$. Applying the same result again to $A^c$ and $B$ gives $A^c \perp B^c$. $\blacksquare$

### 9.3 Independence vs. Mutual Exclusivity (Critical Distinction!)

Students routinely confuse *independent* with *mutually exclusive*, yet for events with nonzero probability, they are **completely opposite** concepts!

| Property | Mutually Exclusive | Independent |
| :--- | :--- | :--- |
| **Mathematical condition** | $A \cap B = \emptyset$ (so $P(A \cap B) = 0$) | $P(A \cap B) = P(A)\,P(B)$ |
| **Meaning in words** | "If $A$ occurs, $B$ **cannot** occur" | "Knowing $A$ occurred gives **no information** about $B$" |
| **Effect on $P(B \mid A)$** (when $P(A) > 0$) | $P(B \mid A) = 0$ | $P(B \mid A) = P(B)$ |
| **Addition rule** | $P(A \cup B) = P(A) + P(B)$ | $P(A \cup B) = P(A) + P(B) - P(A)P(B)$ |
| **Visual (Venn diagram)** | Circles do not overlap at all | Circles overlap so the shared fraction matches the product of areas |

**Theorem.** Let $A$ and $B$ be events with $P(A) > 0$ and $P(B) > 0$. If $A$ and $B$ are mutually exclusive, then they are **NOT** independent.

**Proof.** Suppose $A$ and $B$ are mutually exclusive. Then $A \cap B = \emptyset$, so $P(A \cap B) = 0$. However, because $P(A) > 0$ and $P(B) > 0$, their product is strictly positive: $P(A)P(B) > 0$. Hence $P(A \cap B) \ne P(A)P(B)$, so $A$ and $B$ are dependent. $\blacksquare$

*Edge case:* Can two events be *both* mutually exclusive and independent? **Only** if at least one of them has probability $0$ (for example, $A = \emptyset$ and any event $B$: $A \cap B = \emptyset$ gives $P(A \cap B) = 0 = 0 \cdot P(B) = P(A)P(B)$).

### 9.4 Pairwise Independence vs. Mutual Independence

For three events $A, B, C$:

- **Pairwise independence** requires the 3 pairwise conditions:
  $$P(A \cap B) = P(A)P(B), \qquad P(A \cap C) = P(A)P(C), \qquad P(B \cap C) = P(B)P(C).$$
- **Mutual (joint) independence** requires ALL 4 conditions—the 3 pairwise conditions **plus** the triple condition:
  $$P(A \cap B \cap C) = P(A)\,P(B)\,P(C).$$

In general, $n$ events $A_1, \ldots, A_n$ are **mutually independent** if for *every* subset of indices $\{i_1, \ldots, i_k\} \subseteq \{1, \ldots, n\}$ with $k \ge 2$,
$$P(A_{i_1} \cap A_{i_2} \cap \cdots \cap A_{i_k}) = P(A_{i_1})\,P(A_{i_2})\cdots P(A_{i_k}).$$
That is a total of $\sum_{k=2}^n \binom{n}{k} = 2^n - n - 1$ equations!

**Classic Counterexample (Pairwise Independent $\not\Rightarrow$ Mutually Independent):**

Toss two fair coins independently, so $\Omega = \{HH, HT, TH, TT\}$ with each outcome having probability $\frac{1}{4}$. Define:
- $A = \{\text{first coin is } H\} = \{HH, HT\}$, so $P(A) = \frac{2}{4} = \frac{1}{2}$.
- $B = \{\text{second coin is } H\} = \{HH, TH\}$, so $P(B) = \frac{2}{4} = \frac{1}{2}$.
- $C = \{\text{both coins show the same face}\} = \{HH, TT\}$, so $P(C) = \frac{2}{4} = \frac{1}{2}$.

Check all pairs:
- $A \cap B = \{HH\} \implies P(A \cap B) = \frac{1}{4} = \frac{1}{2} \cdot \frac{1}{2} = P(A)P(B)$. (Independent!)
- $A \cap C = \{HH\} \implies P(A \cap C) = \frac{1}{4} = \frac{1}{2} \cdot \frac{1}{2} = P(A)P(C)$. (Independent!)
- $B \cap C = \{HH\} \implies P(B \cap C) = \frac{1}{4} = \frac{1}{2} \cdot \frac{1}{2} = P(B)P(C)$. (Independent!)

Now check the triple intersection:
- $A \cap B \cap C = \{HH\} \implies P(A \cap B \cap C) = \frac{1}{4}$.
- Yet $P(A)\,P(B)\,P(C) = \frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{8}$.

Since $\frac{1}{4} \ne \frac{1}{8}$, events $A, B, C$ are **pairwise independent** but **NOT mutually independent**! Intuitively, knowing $A$ and $B$ both happened *forces* both coins to be $H$, which completely determines $C$ ($P(C \mid A \cap B) = 1 \ne \frac{1}{2}$).

---

## 10. Fully Worked Examples

### Example 1: Counting / Selection Without Replacement
A project team of $4$ people is chosen uniformly at random from $5$ engineers and $4$ designers ($9$ people total). Find the probability that the team contains:
(a) all engineers, (b) exactly $2$ engineers and $2$ designers, (c) at least one designer.

**Solution.**
Total number of unordered teams of $4$ from $9$:
$$|\Omega| = \binom{9}{4} = \frac{9 \times 8 \times 7 \times 6}{4 \times 3 \times 2 \times 1} = 126.$$

- **(a) All engineers:** Choose $4$ from the $5$ engineers and $0$ from the $4$ designers:
  $$P(\text{all engineers}) = \frac{\binom{5}{4}\binom{4}{0}}{\binom{9}{4}} = \frac{5 \times 1}{126} = \frac{5}{126} \approx 0.0397.$$
- **(b) Exactly $2$ engineers and $2$ designers:**
  $$P(2\text{E}, 2\text{D}) = \frac{\binom{5}{2}\binom{4}{2}}{\binom{9}{4}} = \frac{10 \times 6}{126} = \frac{60}{126} = \frac{10}{21} \approx 0.4762.$$
- **(c) At least one designer:** Use the complement rule! The complement of "at least one designer" is "no designers" (i.e., all engineers):
  $$P(\ge 1\text{ designer}) = 1 - P(\text{all engineers}) = 1 - \frac{5}{126} = \frac{121}{126} \approx 0.9603.$$

---

### Example 2: Birthday Match in a 30-Day Month
In a group of $3$ people born in April ($30$ equally likely days, ignoring leap-year subtleties and assuming independent birthdays), find the probability that at least two people share the same birthday.

**Solution.**
Total ordered birthday triples: $|\Omega| = 30^3 = 27{,}000$.

Let $A$ be the event that at least two share a birthday. Then $A^c$ is the event that all $3$ have *distinct* birthdays:
- Person 1: $30$ choices.
- Person 2: $29$ choices.
- Person 3: $28$ choices.

$$P(A^c) = \frac{30 \times 29 \times 28}{30^3} = \frac{29 \times 28}{900} = \frac{812}{900} = \frac{203}{225}.$$
By the complement rule:
$$P(A) = 1 - \frac{203}{225} = \frac{22}{225} \approx 0.0978 \text{ (about } 9.78\%\text{)}.$$

*(Notice how much cleaner the complement is than enumerating "exactly 2 match" plus "all 3 match"!)*

---

### Example 3: 3-Event Inclusion-Exclusion
In a survey of $100$ students, $52$ know C ($C$), $45$ know Python ($P$), and $38$ know Java ($J$). Also $20$ know C and Python, $16$ know Python and Java, $15$ know C and Java, and $7$ know all three languages. If a student is selected uniformly at random, find the probability they know:
(a) at least one of the three languages, (b) none of the three, (c) exactly one of the three languages.

**Solution.**
Dividing counts by $100$ gives probabilities directly:
- **(a) At least one:** By 3-event inclusion-exclusion:
  $$|C \cup P \cup J| = 52 + 45 + 38 - 20 - 16 - 15 + 7 = 135 - 51 + 7 = 91.$$
  So $P(C \cup P \cup J) = \dfrac{91}{100} = 0.91$.
- **(b) None of the three:** By De Morgan's law and complement:
  $$P(C^c \cap P^c \cap J^c) = P((C \cup P \cup J)^c) = 1 - 0.91 = 0.09.$$
- **(c) Exactly one:** Subtract pairwise overlaps and add back the triple overlap appropriately:
  - Only C: $|C| - |C \cap P| - |C \cap J| + |C \cap P \cap J| = 52 - 20 - 15 + 7 = 24$.
  - Only Python: $45 - 20 - 16 + 7 = 16$.
  - Only Java: $38 - 16 - 15 + 7 = 14$.
  - Sanity check all disjoint regions: Only 1 ($24 + 16 + 14 = 54$) + Exactly 2 ($(20-7)+(16-7)+(15-7) = 13+9+8 = 30$) + All 3 ($7$) + None ($9$) $= 54 + 30 + 7 + 9 = 100$. Correct!

  So $P(\text{exactly one}) = \dfrac{24 + 16 + 14}{100} = \dfrac{54}{100} = 0.54$.

---

### Example 4: Algebraic Conditional Probabilities
Let $A$ and $B$ be events with $P(A) = \frac{3}{5}$, $P(B) = \frac{2}{5}$, and $P(A \cap B) = \frac{1}{5}$. Compute:
(i) $P(A \mid B)$, (ii) $P(B \mid A)$, (iii) $P(A^c \mid B)$, (iv) $P(A^c \mid B^c)$, and determine whether $A$ and $B$ are independent.

**Solution.**
First find $P(A \cup B)$:
$$P(A \cup B) = \frac{3}{5} + \frac{2}{5} - \frac{1}{5} = \frac{4}{5}.$$

- **(i)** $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)} = \dfrac{1/5}{2/5} = \dfrac{1}{2}$.
- **(ii)** $P(B \mid A) = \dfrac{P(A \cap B)}{P(A)} = \dfrac{1/5}{3/5} = \dfrac{1}{3}$.
- **(iii)** Since $P(\cdot \mid B)$ is a valid probability measure:
  $$P(A^c \mid B) = 1 - P(A \mid B) = 1 - \frac{1}{2} = \frac{1}{2}.$$
  *(Check directly: $P(A^c \cap B) = P(B) - P(A \cap B) = \frac{2}{5} - \frac{1}{5} = \frac{1}{5}$, divided by $P(B) = \frac{2}{5}$ gives $\frac{1}{2}$.)*
- **(iv)** By De Morgan's law, $A^c \cap B^c = (A \cup B)^c$, so:
  $$P(A^c \cap B^c) = 1 - P(A \cup B) = 1 - \frac{4}{5} = \frac{1}{5}.$$
  Also $P(B^c) = 1 - P(B) = 1 - \frac{2}{5} = \frac{3}{5}$. Therefore:
  $$P(A^c \mid B^c) = \frac{P(A^c \cap B^c)}{P(B^c)} = \frac{1/5}{3/5} = \frac{1}{3}.$$
- **Independence check:** $P(A)\,P(B) = \frac{3}{5} \cdot \frac{2}{5} = \frac{6}{25} \ne \frac{1}{5} = P(A \cap B)$ (equivalently, $P(A \mid B) = \frac{1}{2} \ne \frac{3}{5} = P(A)$). So $A$ and $B$ are **dependent**.

---

### Example 5: Two Fair Dice with Conditioning
Two standard fair 6-sided dice are rolled. Find the probability that the sum is at least $8$, given that at least one die shows a $5$.

**Solution.**
Sample space $|\Omega| = 36$ equally likely ordered pairs $(d_1, d_2)$.
Let $B = \{\text{at least one } 5\}$ and $A = \{\text{sum} \ge 8\}$.

List $B$ carefully (do **not** double-count $(5, 5)$!):
$$B = \{(1,5), (2,5), (3,5), (4,5), (5,1), (5,2), (5,3), (5,4), (5,5), (5,6), (6,5)\}.$$
So $|B| = 11$ (not $12$!).

Now select the pairs in $B$ whose sum is at least $8$:
$$A \cap B = \{(3,5), (4,5), (5,3), (5,4), (5,5), (5,6), (6,5)\}.$$
So $|A \cap B| = 7$.

Therefore:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{7/36}{11/36} = \frac{7}{11} \approx 0.6364.$$

---

### Example 6: Multiplication Rule Without Replacement
A batch of $18$ microchips contains $14$ good chips and $4$ defective chips. Three chips are drawn sequentially **without replacement** for inspection; the batch is accepted only if all three are good. Find the acceptance probability.

**Solution.**
Let $G_i$ be the event that the $i$-th drawn chip is good. By the chain rule:
$$P(G_1 \cap G_2 \cap G_3) = P(G_1)\,P(G_2 \mid G_1)\,P(G_3 \mid G_1 \cap G_2) = \frac{14}{18} \cdot \frac{13}{17} \cdot \frac{12}{16}.$$
Simplify:
$$\frac{14}{18} \cdot \frac{13}{17} \cdot \frac{12}{16} = \frac{7}{9} \cdot \frac{13}{17} \cdot \frac{3}{4} = \frac{7 \times 13}{3 \times 17 \times 4} = \frac{91}{204} \approx 0.4461.$$

*(Check via combinations: $\dfrac{\binom{14}{3}}{\binom{18}{3}} = \dfrac{364}{816} = \dfrac{91}{204}$. Exact match!)*

---

### Example 7: Testing Pairwise vs. Mutual Independence in Three Coin Tosses
Three fair coins are tossed ($|\Omega| = 8$). Define:
- $E$: first two coins match.
- $F$: last two coins match.
- $G$: first and last coins match.

Determine whether $E, F, G$ are pairwise independent and whether they are mutually independent.

**Solution.**
- $E = \{HHH, HHT, TTH, TTT\} \implies P(E) = \frac{4}{8} = \frac{1}{2}$.
- $F = \{HHH, HTT, THH, TTT\} \implies P(F) = \frac{4}{8} = \frac{1}{2}$.
- $G = \{HHH, HTH, THT, TTT\} \implies P(G) = \frac{4}{8} = \frac{1}{2}$.

Check pairwise intersections:
- $E \cap F = \{HHH, TTT\} \implies P(E \cap F) = \frac{2}{8} = \frac{1}{4} = P(E)P(F)$.
- $E \cap G = \{HHH, TTT\} \implies P(E \cap G) = \frac{2}{8} = \frac{1}{4} = P(E)P(G)$.
- $F \cap G = \{HHH, TTT\} \implies P(F \cap G) = \frac{2}{8} = \frac{1}{4} = P(F)P(G)$.

So $E, F, G$ **are pairwise independent**.

Now check the triple intersection:
- $E \cap F \cap G = \{HHH, TTT\} \implies P(E \cap F \cap G) = \frac{2}{8} = \frac{1}{4}$.
- Yet $P(E)P(F)P(G) = \frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{8}$.

Since $\frac{1}{4} \ne \frac{1}{8}$, they are **NOT mutually independent**. (If the first two match and the last two match, transitivity *guarantees* the first and last match!)

---

## 11. Common Mistakes and Misconceptions

1. **Confusing mutually exclusive with independent.**
   - *Why students fall for it:* Both words sound like "separate" or "unrelated."
   - *Fix:* If two positive-probability events cannot occur together ($A \cap B = \emptyset$), then observing $A$ *100% rules out* $B$—maximum possible dependence!

2. **Assuming $P(A \mid B) = P(B \mid A)$ (prosecutor's fallacy).**
   - *Why students fall for it:* English phrasing blurs "probability of $A$ given $B$" with "probability of $B$ given $A$."
   - *Fix:* Notice their denominators differ: $P(A \mid B) = P(A \cap B)/P(B)$ versus $P(B \mid A) = P(A \cap B)/P(A)$. They are equal only when $P(A) = P(B)$ (or $P(A \cap B) = 0$).

3. **Double-counting $(5, 5)$ or $(6, 6)$ in two-dice conditioning.**
   - *Why students fall for it:* Counting $6$ pairs with first die $= 5$ plus $6$ pairs with second die $= 5$ gives $12$ instead of $11$.
   - *Fix:* Use inclusion-exclusion: $6 + 6 - 1 = 11$.

4. **Using $P(A^c \mid B^c) = 1 - P(A \mid B)$.**
   - *Why students fall for it:* Trying to take the complement of *both* sides of the bar.
   - *Fix:* The complement rule only flips the event on the **left** of the bar: $P(A^c \mid B) = 1 - P(A \mid B)$, and $P(A^c \mid B^c) = 1 - P(A \mid B^c)$. To get $P(A^c \mid B^c)$, compute $P((A \cup B)^c) / P(B^c)$.

5. **Thinking $P(A \cup B) = P(A) + P(B)$ holds for all events.**
   - *Why students fall for it:* Forgetting to check disjointness.
   - *Fix:* Always write $- P(A \cap B)$ first; only drop it once you explicitly verify $A \cap B = \emptyset$.

6. **Forgetting the triple-intersection check for mutual independence.**
   - *Why students fall for it:* Checking only $P(A \cap B) = P(A)P(B)$, $P(A \cap C) = P(A)P(C)$, and $P(B \cap C) = P(B)P(C)$.
   - *Fix:* Remember that mutual independence of $3$ events requires **4** equations, including $P(A \cap B \cap C) = P(A)P(B)P(C)$.

7. **Forgetting whether a selection is ordered or unordered, with or without replacement.**
   - *Fix:* In classical probability $P(A) = |A|/|\Omega|$, you can choose *either* ordered or unordered counting as long as you use the **exact same convention** in both numerator and denominator. Mixing them produces wildly wrong fractions.

---

## 12. Exam Notes

### Memorisation Checklist

- [ ] Probability space triple $(\Omega, \mathcal{F}, P)$ and the 3 properties of a $\sigma$-algebra (contains $\Omega$, closed under complement, closed under countable union).
- [ ] Kolmogorov's 3 axioms: $P(A) \ge 0$, $P(\Omega) = 1$, countable additivity for pairwise disjoint events.
- [ ] Know how to prove from the axioms: $P(\emptyset) = 0$, $P(A^c) = 1 - P(A)$, monotonicity ($A \subseteq B \implies P(A) \le P(B)$), $0 \le P(A) \le 1$, and $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
- [ ] De Morgan's laws: $(A \cup B)^c = A^c \cap B^c$ and $(A \cap B)^c = A^c \cup B^c$.
- [ ] 3-event inclusion-exclusion: add singles, subtract pairs, add triple.
- [ ] Conditional probability $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$ ($P(B) > 0$) and chain rule.
- [ ] Independence: $P(A \cap B) = P(A)P(B)$, plus $A \perp B \implies A \perp B^c$.
- [ ] Mutual exclusivity vs. independence (incompatible when both probabilities $> 0$).
- [ ] Pairwise independence does not imply mutual independence (know the 2-coin or 3-coin counterexample!).

### Likely Exam Questions and Short Answers

1. **Q: State Kolmogorov's axioms and prove that $P(A) \le 1$ for every event $A$.**
   **A:** Axioms: (1) $P(A) \ge 0$, (2) $P(\Omega) = 1$, (3) $P(\bigcup_{i=1}^\infty A_i) = \sum_{i=1}^\infty P(A_i)$ for pairwise disjoint $A_i$. Since $\Omega = A \cup A^c$ disjointly, finite additivity gives $1 = P(\Omega) = P(A) + P(A^c)$. Because $P(A^c) \ge 0$ by Axiom 1, $P(A) = 1 - P(A^c) \le 1$.

2. **Q: If $A$ and $B$ are mutually exclusive with $P(A) = 0.3$ and $P(B) = 0.4$, are they independent? Justify.**
   **A:** No. Mutually exclusive implies $P(A \cap B) = 0$, whereas $P(A)P(B) = 0.3 \times 0.4 = 0.12 \ne 0$.

3. **Q: Give an example of three events that are pairwise independent but not mutually independent.**
   **A:** Toss two fair coins. Let $A = \{HH, HT\}$, $B = \{HH, TH\}$, $C = \{HH, TT\}$. Each has probability $\frac{1}{2}$ and every pairwise intersection is $\{HH\}$ with probability $\frac{1}{4} = \frac{1}{2}\cdot\frac{1}{2}$, but $P(A \cap B \cap C) = P(\{HH\}) = \frac{1}{4} \ne \frac{1}{8} = P(A)P(B)P(C)$.

4. **Q: Can two events satisfy both mutual exclusivity and independence simultaneously?**
   **A:** Yes, **only** if at least one event has probability $0$ (so $P(A \cap B) = 0 = P(A)P(B)$).

5. **Q: Prove that if $A$ and $B$ are independent, then $A$ and $B^c$ are independent.**
   **A:** $A = (A \cap B) \cup (A \cap B^c)$ disjointly, so $P(A \cap B^c) = P(A) - P(A \cap B) = P(A) - P(A)P(B) = P(A)(1 - P(B)) = P(A)P(B^c)$.

6. **Q: Why is a $\sigma$-algebra introduced instead of just assigning probabilities to every subset of $\Omega$?**
   **A:** For uncountable sample spaces like $\mathbb{R}$ or $[0, 1]$, non-measurable subsets exist for which no countably additive probability measure can be consistently assigned. Restricting events to a $\sigma$-algebra (such as the Borel $\sigma$-algebra) guarantees complements and countable unions/intersections remain measurable without paradoxes.
