---
title: "Combinations"
summary: "Unordered selections: nCr, key identities, committees, geometry counting, grouping and distributing identical objects."
---

# Combinations

## The idea

A **combination** is a selection where **order does not matter**. The team {A, B} is the same as {B, A}.

$$^nC_r = \binom{n}{r} = \frac{n!}{r!\,(n-r)!}$$

**Derivation:** first count ordered picks, $^nP_r$. Each set of $r$ objects appears $r!$ times in that list, once for each order. So $^nC_r = {}^nP_r / r!$.

## Shortcuts and why they work

| Identity | Reason |
| --- | --- |
| $\binom{n}{r} = \binom{n}{n-r}$ | Choosing who goes in is the same as choosing who stays out |
| $\binom{n}{r} = \binom{n-1}{r-1} + \binom{n-1}{r}$ | A particular item is either picked or not |
| $\binom{n}{0} + \binom{n}{1} + \cdots + \binom{n}{n} = 2^n$ | Each item is in or out |
| $\binom{n}{2} = \dfrac{n(n-1)}{2}$ | Pairs: handshakes, matches, lines |

Calculate $\binom{n}{r}$ as a short fraction: $\binom{9}{3} = \dfrac{9 \times 8 \times 7}{3 \times 2 \times 1} = 84$.

**Permutation or combination?** Swap two chosen items. If the result is a new outcome, use permutations; if not, combinations.

## Solved problems

### 1. Committee (easy)

3 members from 8: $\binom{8}{3} = 56$.

### 2. Exactly 2 women

5 men, 4 women, committee of 4 with exactly 2 women: $\binom{4}{2}\binom{5}{2} = 6 \times 10 = 60$.

### 3. At least one woman

Same group: all committees minus all-men committees.

$$\binom{9}{4} - \binom{5}{4} = 126 - 5 = 121$$

### 4. Handshakes

15 people each shake hands once with each other: $\binom{15}{2} = 105$.

### 5. Diagonals

A 12-sided polygon: every pair of vertices gives a segment, minus the 12 sides. $\binom{12}{2} - 12 = 54$.

Shortcut: $\dfrac{n(n-3)}{2}$, because each vertex joins $n-3$ non-neighbours and each diagonal is counted twice.

### 6. Triangles with collinear points

10 points, 4 of them on one line: $\binom{10}{3} - \binom{4}{3} = 120 - 4 = 116$.

For **lines** instead: $\binom{n}{2} - \binom{k}{2} + 1$.

### 7. Parallelograms

5 parallel lines crossing 4 other parallel lines: choose 2 from each set, $\binom{5}{2}\binom{4}{2} = 60$.

### 8. Equal groups

Divide 9 people into three **unnamed** groups of 3:

$$\frac{\binom{9}{3}\binom{6}{3}\binom{3}{3}}{3!} = \frac{84 \times 20}{6} = 280$$

Divide by $3!$ because the groups have no names. If they are Red, Blue and Green teams, do not divide: 1680.

### 9. Identical objects (stars and bars)

10 identical chocolates among 4 children.

- Any child may get zero: $\binom{10+4-1}{4-1} = \binom{13}{3} = 286$.
- Each gets at least one: give one each first, or use $\binom{10-1}{4-1} = \binom{9}{3} = 84$.

```text
**|***||*****     means children get 2, 3, 0, 5
```

Every distribution is a row of 10 stars and 3 bars, so we only choose where the bars go.

### 10. Select then arrange (placement level)

5-letter words with exactly 2 vowels from EQUATION, no repeats. Vowels: E, U, A, I, O. Consonants: Q, T, N.

$$\binom{5}{2} \times \binom{3}{3} \times 5! = 10 \times 1 \times 120 = 1200$$

## Practice set

1. Choose 4 books from 10.
2. 6 boys and 4 girls, choose 3 boys and 2 girls.
3. Diagonals of an octagon.
4. 12 points, 5 collinear: number of different straight lines.
5. Words with 2 of 7 consonants and 2 of 5 vowels (4 letters, all different).

**Answers:** 1) 210. 2) $20 \times 6 = 120$. 3) 20. 4) $66 - 10 + 1 = 57$. 5) $21 \times 10 \times 24 = 5040$.

## More worked patterns

### Two cards of the same suit

$4 \times \binom{13}{2} = 4 \times 78 = 312$.

### Minimum condition on one variable

Non-negative solutions of $x + y + z = 10$ with $x \ge 2$. Put $x = x' + 2$, so $x' + y + z = 8$: $\binom{10}{2} = 45$.

**Why this works:** hand out the compulsory items first, then distribute the rest freely.

### At least 3 men

Choose 5 from 6 men and 5 women with at least 3 men.

| Men | Women | Ways |
| --- | --- | --- |
| 3 | 2 | $20 \times 10 = 200$ |
| 4 | 1 | $15 \times 5 = 75$ |
| 5 | 0 | $6 \times 1 = 6$ |

Total 281.

### Rectangles in a grid

A grid 7 squares wide and 5 high has 8 vertical and 6 horizontal lines. A rectangle is 2 of each: $\binom{8}{2}\binom{6}{2} = 28 \times 15 = 420$.

## When to split into cases

- "At least" or "at most" with a small range: add the cases.
- "At least one": use the complement, it is one subtraction.
- Cases must not overlap. Label each case by the **exact** number chosen from one group.

## Common mistakes

- "At least one woman" as $\binom{4}{1}\binom{8}{3}$. This counts committees with two women twice. Use the complement.
- Forgetting to divide by the factorial of the number of equal unnamed groups.
- Using stars and bars on **different** objects. Different objects to $k$ people is $k^n$.
- Selecting and forgetting to arrange when a "word" or "line-up" is asked.

## Exam notes

**Memorise**

- $\binom{n}{r} = \dfrac{n!}{r!(n-r)!}$; symmetry; Pascal rule; total subsets $2^n$.
- Diagonals $n(n-3)/2$.
- Identical into distinct: $\binom{n+k-1}{k-1}$ (zero allowed), $\binom{n-1}{k-1}$ (none empty).

**Likely questions**

- *If $\binom{n}{8} = \binom{n}{12}$, find $n$.* $n = 8 + 12 = 20$.
- *Difference between $^nP_r$ and $^nC_r$?* $^nP_r = {}^nC_r \times r!$.
- *In how many ways can you choose at least one of 5 fruits?* $2^5 - 1 = 31$.
