---
title: "Basics of Probability"
summary: "Sample space and events, the classical formula, addition and complement rules, with coins, dice, cards and balls."
---

# Basics of Probability

## The idea

Probability measures how likely something is, from 0 (impossible) to 1 (certain).

- **Experiment:** an action with uncertain result.
- **Sample space $S$:** all possible outcomes.
- **Event $E$:** a subset of $S$.

If all outcomes are **equally likely**:

$$P(E) = \frac{n(E)}{n(S)} = \frac{\text{favourable outcomes}}{\text{total outcomes}}$$

## Rules

| Rule | Formula | Why |
| --- | --- | --- |
| Complement | $P(\text{not } E) = 1 - P(E)$ | $E$ and not-$E$ split $S$ |
| Addition | $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ | The overlap was counted twice |
| Mutually exclusive | $P(A \cup B) = P(A) + P(B)$ | Overlap is empty |
| Odds in favour $a:b$ | $P = \dfrac{a}{a+b}$ | $a$ favourable to $b$ unfavourable |

## Facts you must know

- **$n$ coins:** $2^n$ outcomes. $P(\text{exactly } r \text{ heads}) = \binom{n}{r}/2^n$.
- **Two dice:** 36 outcomes. Ways to get each sum:

| Sum | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ways | 1 | 2 | 3 | 4 | 5 | 6 | 5 | 4 | 3 | 2 | 1 |

- **Cards:** 52 = 4 suits of 13. Spades and clubs black, hearts and diamonds red. Face cards are J, Q, K: 12 in all. 4 aces.

> [!IMPORTANT]
> Treat coins, dice and balls as **distinct**. With two dice, (1,2) and (2,1) are two outcomes.

## Solved problems

### 1. Two coins (easy)

At least one head: $S = \{HH, HT, TH, TT\}$, so $3/4$. Or $1 - P(TT) = 1 - 1/4$.

### 2. Sum of 7

Two dice: $6/36 = 1/6$.

### 3. Prime sum

Primes 2, 3, 5, 7, 11 give $1 + 2 + 4 + 6 + 2 = 15$ ways: $15/36 = 5/12$.

### 4. King or heart

$\dfrac{4}{52} + \dfrac{13}{52} - \dfrac{1}{52} = \dfrac{16}{52} = \dfrac{4}{13}$.

### 5. Two red balls

Bag: 5 red, 4 blue, 3 green. Draw 2 together.

$$P = \frac{\binom{5}{2}}{\binom{12}{2}} = \frac{10}{66} = \frac{5}{33}$$

One red and one blue: $\dfrac{5 \times 4}{66} = \dfrac{10}{33}$.

### 6. Exactly two heads in three tosses

$\binom{3}{2}/2^3 = 3/8$.

### 7. Divisible by 4 or 6

A number is picked from 1 to 100. Multiples of 4: 25. Of 6: 16. Of 12: 8. So $(25 + 16 - 8)/100 = 33/100$.

### 8. 53 Sundays in a leap year

366 days $=$ 52 weeks $+$ 2 days. The 2 extra days can be Sun-Mon, Mon-Tue, up to Sat-Sun: 7 equally likely pairs, 2 contain Sunday. $P = 2/7$. For an ordinary year, $1/7$.

### 9. Letters together

The letters of APPLE are arranged at random. Probability that the two P's are together:

- Total: $5!/2! = 60$.
- Together: PP as one block with A, L, E: $4! = 24$.
- $P = 24/60 = 2/5$.

### 10. Shared day of the week (placement level)

3 people. Probability that at least two were born on the same weekday:

$$1 - \frac{7 \times 6 \times 5}{7^3} = 1 - \frac{30}{49} = \frac{19}{49}$$

## Practice set

1. Two dice show the same number.
2. The product of two dice is even.
3. Two cards drawn together are both aces.
4. At least one head in 4 tosses.
5. 6 red and 4 white balls, 3 drawn: all red.

**Answers:** 1) $1/6$. 2) $3/4$. 3) $6/1326 = 1/221$. 4) $15/16$. 5) $20/120 = 1/6$.

## Using counting in probability

Three dice. Probability all three faces are different:

$$P = \frac{6 \times 5 \times 4}{6^3} = \frac{120}{216} = \frac{5}{9}$$

## Steps for any probability question

1. Write what one outcome looks like.
2. Count all outcomes $n(S)$ and check they are equally likely.
3. Count favourable outcomes, using the same idea of order as in step 2.
4. If "at least" appears, try the complement.
5. Sanity check: between 0 and 1, and sensible in size.

| Question words | Operation |
| --- | --- |
| $A$ and $B$ | multiply (use conditional probability if dependent) |
| $A$ or $B$ | add, subtract the overlap |
| neither | $1 - P(A \cup B)$ |
| at least one | $1 - P(\text{none})$ |
| exactly one | $P(A) + P(B) - 2P(A \cap B)$ |

## Common mistakes

- Treating outcomes as equally likely when they are not. "Sum is 7" and "sum is 2" are not equally likely.
- Adding probabilities of overlapping events without subtracting the overlap.
- Counting the numerator with order and the denominator without (or the reverse).
- Getting a value above 1 and not noticing.

## Exam notes

**Memorise**

- $P = n(E)/n(S)$, $0 \le P \le 1$, $P(\bar{E}) = 1 - P(E)$.
- Addition rule; two-dice table; card counts.
- Leap year 53 of a given day $2/7$, ordinary $1/7$.

**Likely questions**

- *Define mutually exclusive events.* They cannot occur together: $P(A \cap B) = 0$.
- *Odds against are 3:2. Probability of the event?* $2/5$.
- *Probability of a face card?* $12/52 = 3/13$.
