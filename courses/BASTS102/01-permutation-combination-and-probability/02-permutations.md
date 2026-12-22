---
title: "Permutations"
summary: "Ordered arrangements: nPr, repeated letters, together and apart restrictions, ordering conditions and the rank of a word."
---

# Permutations

## The idea

A **permutation** is an arrangement where **order matters**. AB and BA are different. Seats, ranks, words and passwords are permutations.

The number of ways to arrange $r$ objects chosen from $n$ distinct objects is

$$^nP_r = n(n-1)(n-2)\cdots(n-r+1) = \frac{n!}{(n-r)!}$$

**Why:** fill $r$ slots. The first has $n$ choices, the next $n-1$, and so on. That is the product rule.

- $n! = n(n-1)\cdots 1$, and $0! = 1$ (there is one way to arrange nothing).
- All $n$ objects: $n!$.

| $n$ | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- |
| $n!$ | 6 | 24 | 120 | 720 | 5040 | 40320 |

## Methods and shortcuts

| Situation | Method | Why it works |
| --- | --- | --- |
| Repeated objects ($p$ alike, $q$ alike) | $\dfrac{n!}{p!\,q!}$ | Swapping identical objects gives the same word, so each word was counted $p!\,q!$ times |
| Certain items together | Glue them into one block, then arrange inside the block | A block sits somewhere, its insides are independent |
| Two items not together | Total $-$ together | Complement |
| No two of a group together | Arrange the others first, then place the group in the gaps | Different gaps guarantee they never touch |
| $k$ items in a fixed relative order | $\dfrac{n!}{k!}$ | All $k!$ orders are equally frequent; keep one |

```text
Gap method with 4 others (O):   _ O _ O _ O _ O _     5 gaps
```

## Solved problems

### 1. All letters distinct (easy)

Arrangements of TRIANGLE (8 different letters): $8! = 40320$.

### 2. Repeated letters

LEVEL has L twice, E twice, V once: $\dfrac{5!}{2!\,2!} = 30$.

BANANA has A three times, N twice: $\dfrac{6!}{3!\,2!} = 60$.

### 3. Together and not together

5 people A, B, C, D, E in a row.

- A and B together: glue them. 4 units give $4!$, inside the block $2!$: $24 \times 2 = 48$.
- A and B not together: $120 - 48 = 72$.

### 4. Vowels together

MONDAY: vowels O, A as one block leaves 5 units. $5! \times 2! = 240$.

### 5. Relative order

Arrangements of GARDEN with vowels A, E in alphabetical order.

Half of all words have A before E: $\dfrac{6!}{2!} = 360$.

### 6. Rank of a word (placement level)

Find the rank of MATHS when all its arrangements are listed in dictionary order.

Sorted letters: A, H, M, S, T.

| Position | Unused letters smaller than the actual letter | Words skipped |
| --- | --- | --- |
| 1 (M) | A, H | $2 \times 4! = 48$ |
| 2 (A) | none | 0 |
| 3 (T) | H, S | $2 \times 2! = 4$ |
| 4 (H) | none | 0 |

Rank $= 48 + 4 + 1 = 53$.

**Why:** every word starting with a smaller letter at that position comes before ours, and there are $(\text{letters left})!$ of them. Add 1 for the word itself.

### 7. No two girls adjacent

4 boys and 3 girls in a row. Arrange boys: $4!$. There are 5 gaps, place 3 girls: $^5P_3 = 60$. Total $24 \times 60 = 1440$.

### 8. Alternate seating

3 boys and 3 girls alternate. Pattern is BGBGBG or GBGBGB (2 ways), then $3! \times 3!$: $2 \times 36 = 72$.

If the counts differ by one (4 boys, 3 girls), only one pattern works: $4!\,3! = 144$.

### 9. Numbers greater than 3000

4-digit numbers from 1, 2, 3, 4, 5 without repetition. First digit is 3, 4 or 5 (3 ways), then $^4P_3 = 24$. Total 72.

## Practice set

1. Arrangements of SUCCESS.
2. Arrangements of ORANGE that begin and end with a vowel.
3. In how many ways can gold, silver and bronze go to 10 runners?
4. Arrangements of AAABB.
5. 4 maths books and 3 physics books (all different) in a row with the physics books together.

**Answers:** 1) $7!/(3!\,2!) = 420$. 2) $3 \times 2 \times 4! = 144$. 3) $^{10}P_3 = 720$. 4) 10. 5) Block of physics books and 4 maths books: $5! \times 3! = 720$.

> [!TIP]
> Always check whether the order **inside a block** is allowed to change. It multiplies the answer.

## More worked patterns

### Fixed order of three letters

Arrangements of A, B, C, D, E with A before B before C: $5!/3! = 20$.

### Exactly two between

6 people in a row, two particular people with exactly 2 people between them.

- Position pairs differing by 3: (1,4), (2,5), (3,6), that is 3.
- The two can swap: $\times 2$. The other 4: $4!$.
- Total $3 \times 2 \times 24 = 144$.

**General:** exactly $k$ between among $n$ gives $(n - k - 1) \times 2 \times (n-2)!$.

### Identical letters kept apart

Arrangements of ARRANGE (A twice, R twice) with the R's not together.

- All: $7!/(2!\,2!) = 1260$.
- R's together: RR is one letter, $6!/2! = 360$.
- Answer: $1260 - 360 = 900$.

### Nobody in the right place

5 letters into 5 addressed envelopes, one each, with **every** letter wrong. This is a **derangement**: $D_n = (n-1)(D_{n-1} + D_{n-2})$ with $D_1 = 0, D_2 = 1$.

| $n$ | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| $D_n$ | 0 | 1 | 2 | 9 | 44 |

So 44 ways. **Why the recursion:** letter 1 goes to one of $n-1$ wrong envelopes, say $k$. Either letter $k$ goes to envelope 1 (the other $n-2$ are deranged) or it does not (the remaining $n-1$ are deranged).

## Common mistakes

- Forgetting the internal arrangements of a glued block.
- Using "total $-$ together" for **three** people with "no two together". The complement of "no two adjacent" is "at least one pair adjacent", not "all three together". Use the gap method.
- Forgetting to divide for repeated letters.
- Counting both alternating patterns when group sizes differ.

## Exam notes

**Memorise**

- $^nP_r = n!/(n-r)!$, repeats $n!/(p!\,q!\,r!)$.
- Together: block. No two together: gaps. Fixed order: divide by $k!$.
- Rank: at each position, (smaller unused letters) $\times$ (remaining)!, then add 1. Divide by repeat factorials if letters repeat.

**Likely questions**

- *Permutation or combination for a lock code?* Permutation, because order matters.
- *Value of $^nP_0$ and $^nP_n$?* $1$ and $n!$.
- *Arrangements of APPLE?* $5!/2! = 60$.
