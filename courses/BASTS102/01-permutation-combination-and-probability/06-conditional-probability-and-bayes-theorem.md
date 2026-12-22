---
title: "Conditional Probability, Independence and Bayes Theorem"
summary: "Probability with extra information, multiplication rule, independent events, total probability, Bayes theorem and expected value."
---

# Conditional Probability, Independence and Bayes Theorem

## The idea

**Conditional probability** $P(A \mid B)$ is the chance of $A$ when we already know $B$ happened. The sample space shrinks to $B$.

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad P(B) > 0$$

Rearranged, it is the **multiplication rule**: $P(A \cap B) = P(B)\,P(A \mid B)$.

## Independent events

$A$ and $B$ are **independent** if knowing one does not change the other: $P(A \cap B) = P(A)\,P(B)$.

| Property | Independent | Mutually exclusive |
| --- | --- | --- |
| Meaning | No influence | Cannot both happen |
| $P(A \cap B)$ | $P(A)P(B)$ | 0 |
| Example | Two separate coin tosses | Head and tail on one toss |

For independent events:

- At least one $= 1 - (1-p_1)(1-p_2)(1-p_3)$.
- Exactly one of two $= p_1(1-p_2) + p_2(1-p_1)$.

## Total probability and Bayes

If $B_1, B_2, \ldots, B_n$ split the sample space (exactly one happens):

$$P(A) = \sum_i P(B_i)\,P(A \mid B_i)$$

$$P(B_k \mid A) = \frac{P(B_k)\,P(A \mid B_k)}{\sum_i P(B_i)\,P(A \mid B_i)}$$

**Derivation:** $P(B_k \mid A) = P(B_k \cap A)/P(A)$. Put the multiplication rule on top and total probability below.

```mermaid
flowchart LR
  S["Start"] -->|"0.5"| M1["Machine 1"]
  S -->|"0.3"| M2["Machine 2"]
  S -->|"0.2"| M3["Machine 3"]
  M1 -->|"0.02"| D1["Defective"]
  M2 -->|"0.03"| D2["Defective"]
  M3 -->|"0.04"| D3["Defective"]
```

Multiply along a path, add across paths.

## Expected value

$$E = \sum_i x_i\,p_i$$

It is the long-run average. A game is fair when expected winning equals the entry fee.

## Solved problems

### 1. Without replacement (easy)

Two cards, both aces: $\dfrac{4}{52} \times \dfrac{3}{51} = \dfrac{1}{221}$.

### 2. Two shooters

A hits with $3/5$, B with $2/3$, independently.

- At least one: $1 - \dfrac{2}{5} \times \dfrac{1}{3} = \dfrac{13}{15}$.
- Exactly one: $\dfrac{3}{5} \times \dfrac{1}{3} + \dfrac{2}{5} \times \dfrac{2}{3} = \dfrac{7}{15}$.

### 3. A problem gets solved

Three students solve it with $1/2, 1/3, 1/4$: $1 - \dfrac{1}{2} \times \dfrac{2}{3} \times \dfrac{3}{4} = \dfrac{3}{4}$.

### 4. Two children

At least one is a boy. Probability both are boys: the reduced space is BB, BG, GB, so $1/3$.

### 5. Dice with information

The sum is 8. Probability that a die shows 3: outcomes (2,6), (3,5), (4,4), (5,3), (6,2); two contain 3. $P = 2/5$.

### 6. Two bags

Bag I: 3 red, 2 black. Bag II: 1 red, 4 black. A bag is chosen at random and a red ball appears. Probability it came from bag I:

$$\frac{\frac{1}{2}\cdot\frac{3}{5}}{\frac{1}{2}\cdot\frac{3}{5} + \frac{1}{2}\cdot\frac{1}{5}} = \frac{3}{4}$$

### 7. Defective item (placement level)

Machines make 50%, 30%, 20% of items with 2%, 3%, 4% defective. An item is defective. Probability it came from machine 3:

- $P(D) = 0.5 \times 0.02 + 0.3 \times 0.03 + 0.2 \times 0.04 = 0.027$.
- $P(M_3 \mid D) = 0.008 / 0.027 = 8/27$.

### 8. Dice game

You pay 30 and receive 10 times the number shown. Expected receipt $= 10 \times 3.5 = 35$, so expected gain $= 5$.

### 9. At least one six

In 4 throws: $1 - (5/6)^4 = 671/1296$.

### 10. First head wins (placement level)

A and B toss alternately, A first. A wins on toss 1, 3, 5 and so on:

$$P(A) = \frac{1}{2} + \left(\frac{1}{2}\right)^3 + \left(\frac{1}{2}\right)^5 + \cdots = \frac{1/2}{1 - 1/4} = \frac{2}{3}$$

**Shortcut:** first player's chance $= p/(1 - q^2)$.

### 11. Contradicting witnesses

A tells the truth $3/4$ of the time, B $4/5$. They contradict when exactly one lies: $\dfrac{3}{4}\cdot\dfrac{1}{5} + \dfrac{1}{4}\cdot\dfrac{4}{5} = \dfrac{7}{20}$.

## Practice set

1. Two cards drawn one by one without replacement: both hearts.
2. A solves with $3/4$, B with $4/5$: at least one solves.
3. A die showed 6 first. Probability the sum of two throws is at least 10.
4. A box has a two-headed coin with chance $1/3$ of being picked, otherwise a fair coin. Two tosses both show heads. Probability the two-headed coin was picked.

**Answers:** 1) $1/17$. 2) $19/20$. 3) $1/2$. 4) $(1/3)/(1/3 + 2/3 \times 1/4) = 2/3$.

## A tree worked fully

A bag has 5 white and 3 black balls. Two are drawn one after another without replacement.

```mermaid
flowchart LR
  S["Bag 5W 3B"] -->|"5/8"| W["First white"]
  S -->|"3/8"| B["First black"]
  W -->|"4/7"| WW["WW"]
  W -->|"3/7"| WB["WB"]
  B -->|"5/7"| BW["BW"]
  B -->|"2/7"| BB["BB"]
```

$$P(\text{second white}) = \frac{5}{8}\cdot\frac{4}{7} + \frac{3}{8}\cdot\frac{5}{7} = \frac{35}{56} = \frac{5}{8}$$

The second draw has the **same** chance as the first when you do not know the first result. By symmetry every position in the draw order is alike.

## Common mistakes

- Confusing $P(A \mid B)$ with $P(B \mid A)$. P(defective given machine 3) is 0.04; P(machine 3 given defective) is $8/27$.
- Multiplying without reducing the deck when there is no replacement.
- Calling mutually exclusive events independent. They are strongly dependent.

## Exam notes

**Memorise**

- $P(A \mid B) = P(A \cap B)/P(B)$; independence $P(A \cap B) = P(A)P(B)$.
- Total probability, Bayes, $E = \sum x_i p_i$.

**Likely questions**

- *State Bayes theorem.* The formula above, for events that partition the sample space.
- *Can two events with non-zero probability be both independent and mutually exclusive?* No, since $P(A)P(B) > 0$ but the overlap is 0.
- *When do you use total probability?* When an outcome can arise through several distinct causes.
