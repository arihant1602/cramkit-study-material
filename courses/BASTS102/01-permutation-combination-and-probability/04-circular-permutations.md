---
title: "Circular Permutations"
summary: "Arrangements around a circle: the (n-1)! rule, necklaces, adjacency restrictions, numbered seats and table shapes."
---

# Circular Permutations

## The idea

Around a round table only **relative positions** matter. If everybody shifts one seat left, each person has the same neighbours, so it is the same arrangement.

```text
      A                  D
   D     B     =      C     A      (rotated: same arrangement)
      C                  B
```

For $n$ distinct objects:

| Case | Count |
| --- | --- |
| Circle, clockwise and anticlockwise different (people) | $(n-1)!$ |
| Circle that can be flipped over (necklace, garland) | $\dfrac{(n-1)!}{2}$ for $n \ge 3$ |
| Circle with numbered or marked seats | $n!$ |

**Why $(n-1)!$:** $n!$ line-ups wrap into circles, and the $n$ rotations of one circle give $n$ different line-ups, so $n!/n = (n-1)!$. Equivalently: **seat one person first** to fix the circle, then arrange the other $n-1$ in a line.

**Why halve for necklaces:** turning a necklace over turns clockwise order into anticlockwise order.

## Method

1. Fix one object (usually a restricted one).
2. The remaining seats are now all different, so count them as a line.
3. Apply block or gap tricks as in a row.

> [!IMPORTANT]
> A circle of $n$ objects has $n$ gaps. A row of $n$ objects has $n+1$ gaps.

## Solved problems

### 1. Round table (easy)

6 people: $(6-1)! = 120$.

### 2. Necklace

7 different beads: $6!/2 = 360$.

### 3. Two together

8 people, A and B adjacent. Block them: 7 units in a circle give $6!$, and the block has $2!$ orders: $720 \times 2 = 1440$.

### 4. Two apart

Total $7! = 5040$, minus 1440: $3600$.

Direct check: fix A; B has 5 non-adjacent seats out of 7; others $6!$: $5 \times 720 = 3600$.

### 5. Men and women alternate

5 men and 5 women. Seat the men: $4!$. The 5 gaps are now distinct, so the women take $5!$: $24 \times 120 = 2880$.

### 6. No two women together

6 men, 4 women. Men: $5! = 120$. Women into 6 gaps: $^6P_4 = 360$. Total $43200$.

### 7. Choose, then seat

Seat 5 out of 8 people at a round table: $\binom{8}{5} \times 4! = 56 \times 24 = 1344$.

### 8. Numbered chairs

6 people on 6 numbered chairs: $6! = 720$. Numbers destroy rotational symmetry.

### 9. Opposite seats

8 people round a table with A directly opposite B. Fix A. B has exactly 1 seat. The other 6 fill 6 seats: $6! = 720$.

### 10. Square table (placement level)

8 people at a square table with 2 seats on each side. Rotating by one **side** (2 seats) looks the same, rotating by one seat does not. There are 4 such rotations:

$$\frac{8!}{4} = 10080$$

**General rule:** divide $n!$ by the number of rotations that leave the table looking the same.

### 11. Alike beads

3 identical red and 3 identical blue beads in a necklace. Formulas fail when beads repeat, so list the patterns by the longest run of red:

```text
RRRBBB     (reds in one run)
RRBRBB     (runs 2 and 1)
RBRBRB     (alternate)
```

Answer: 3.

## Practice set

1. 5 people at a round table.
2. 8 different flowers in a garland.
3. 7 people round a table with two particular people together.
4. 4 men and 4 women alternate round a table.

**Answers:** 1) 24. 2) $7!/2 = 2520$. 3) $5! \times 2 = 240$. 4) $3! \times 4! = 144$.

## Deriving the answers by the gap idea

Take 8 people with A and B apart. Seat the other 6 first: $5! = 120$ circles. They leave **6** gaps. Put A and B in two different gaps: $6 \times 5 = 30$. Total $120 \times 30 = 3600$, matching problem 4.

## Row against circle

| Task with $n$ people | Row | Round table |
| --- | --- | --- |
| Arrange all | $n!$ | $(n-1)!$ |
| Two together | $2(n-1)!$ | $2(n-2)!$ |
| Two apart | $n! - 2(n-1)!$ | $(n-1)! - 2(n-2)!$ |
| Gaps left by $n$ others | $n+1$ | $n$ |

### Check with small numbers

For 3 people A, B, C the formula gives $2! = 2$: clockwise order ABC or ACB. All 6 line-ups collapse into these two, three each.

### Couples

3 couples round a table with each couple together: treat each couple as a block, $(3-1)! = 2$ circles, and each block has 2 orders: $2 \times 2^3 = 16$.

## Common mistakes

- Using $(n-1)!$ for numbered seats.
- Halving for people at a table. Swapping left and right neighbours gives a new seating, unless the question says only the set of neighbours matters.
- Dividing by rotation twice: after seating the first group, the second group is **linear**.
- Using $\binom{n}{r} (r-1)!/2$ for people instead of beads.

## Exam notes

**Memorise**

- Circle $(n-1)!$, necklace $(n-1)!/2$, numbered $n!$.
- Choose $r$ from $n$ around a circle: $\binom{n}{r}(r-1)!$.
- Alternate with $n$ of each: $(n-1)!\,n!$.

**Likely questions**

- *In how many ways can 5 people sit at a round table so that no two arrangements give everyone the same pair of neighbours?* Mirror images now count once: $4!/2 = 12$.
- *Why is one person fixed?* To remove rotational duplicates.
- *Round table of 6 with 3 particular people together?* $3! \times 3! = 36$.
