---
title: "Advanced Time and Work Problems"
summary: "Heavier calculations: leaving before completion, growing and shrinking teams, rotating pairs and more-days-than-together puzzles."
---

# Advanced Time and Work Problems

## Toolkit

| Pattern | Set up |
| --- | --- |
| A leaves $k$ days **before the end** | A works $T - k$, B works $T$ |
| One more worker joins each day | work $= 1 + 2 + \cdots + n = \dfrac{n(n+1)}{2}$ |
| Workers leave each day | arithmetic series with negative difference |
| Rotating pairs | find work per full rotation, then walk the remainder |
| A takes $a$ days more than the pair, B takes $b$ more | pair takes $\sqrt{ab}$ |

### Why the square-root rule holds

Let the pair take $x$ days. Then A takes $x+a$ and B takes $x+b$:

$$\frac{1}{x+a} + \frac{1}{x+b} = \frac1x$$

$$x(2x + a + b) = (x+a)(x+b) \implies 2x^2 + ax + bx = x^2 + ax + bx + ab \implies x^2 = ab$$

## Steps for a hard question

1. Define one unit of work (LCM).
2. Draw a timeline showing who works when.
3. Write one equation: sum of work pieces $=$ total.
4. Check by plugging the answer back.

```text
day: 1 ........ T-5 | T-4 ..... T
A:   working        | gone
B:   working        | working
```

## Solved problems

### 1. Leaves before the end

A takes 20 days, B 30. They start together but A leaves 5 days before the work is finished. Total time $T$?

$$\frac{T-5}{20} + \frac{T}{30} = 1 \implies 3T - 15 + 2T = 60 \implies T = 15$$

Check: A $10/20 = 1/2$, B $15/30 = 1/2$.

### 2. One more worker each day

A job needs 55 man-days. One man starts and one more joins every day. $\dfrac{n(n+1)}{2} = 55$ gives $n = 10$ days.

### 3. Workers dropping out (placement level)

150 workers were to finish a job in $n$ days. Four leave on the second day, four more on the third, and so on. It takes 8 days longer. Find the actual duration.

- Planned work $= 150n$ worker-days.
- Actual: $150 + 146 + 142 + \cdots$ for $n + 8$ days.
- Sum $= \dfrac{(n+8)}{2}\,[300 - 4(n+7)] = (n+8)(136 - 2n)$.
- $(n+8)(136-2n) = 150n \implies 2n^2 + 30n - 1088 = 0 \implies n^2 + 15n - 544 = 0 \implies n = 17$.
- Actual duration $= 17 + 8 = 25$ days.

### 4. Square-root rule

A alone takes 9 days more than A and B together; B alone takes 4 more. Together: $\sqrt{9 \times 4} = 6$ days. So A takes 15 and B takes 10.

### 5. Rotating pairs

A takes 10 days, B 12, C 15. Day 1: A and B, day 2: B and C, day 3: C and A, then repeat.

LCM 60: A 6, B 5, C 4. The three days give $11 + 9 + 10 = 30$. Two rotations give 60: **6** days.

### 6. Days saved

A is three times as efficient as B and takes 40 days less.

Times are $t$ and $3t$, so $2t = 40$, $t = 20$. B takes 60. Together: $\dfrac{20 \times 60}{80} = 15$ days.

### 7. Part done, then joined

A does 40% of a job in 8 days. B then joins and the two finish the rest in 6 days. B alone?

- A's rate $= 0.4/8 = 1/20$.
- Pair rate $= 0.6/6 = 1/10$.
- B's rate $= 1/10 - 1/20 = 1/20$: **20** days.

### 8. Mixed efficiencies and hours

A works 6 h a day and finishes in 10 days (60 h). B works 8 h a day and takes 15 days (120 h). Working together 8 h a day:

$$\frac{1}{\;\frac{1}{60} + \frac{1}{120}\;} = 40 \text{ h} = 5 \text{ days of 8 h}$$

**Rule:** convert everything to **hours** before combining rates.

## Practice set

1. A takes 12 days, B 24. Together?
2. A takes 12, B 24. They work together 4 days, then A leaves. How many more days for B?
3. One man joins each day and the job needs 78 man-days. Duration?
4. A takes 16 days more than the pair and B 25 more. Time for the pair?

**Answers:** 1) 8 days. 2) 12 days. 3) 12 days. 4) 20 days.

## Extra worked problems

### The other worker leaves

A takes 24 days, B 16. They start together; B leaves 4 days before the work ends. $\frac{T}{24} + \frac{T-4}{16} = 1$ gives $2T + 3T - 12 = 48$, so $T = 12$.

### Fill and drain as work

A builder raises a wall in 6 days; another, removing it, takes 10. Working at the same time the wall is complete in $\frac{6 \times 10}{4} = 15$ days.

## Choosing the equation

| The question gives | Unknown | Equation |
| --- | --- | --- |
| who leaves and when | total time | sum of each worker's share $= 1$ |
| team changes daily | number of days | series sum $=$ man-days |
| comparisons of times | one worker's time | write all times using one variable |

## Common mistakes

- "A leaves 5 days before completion" read as "A works 5 days".
- Forgetting the first term or the count of terms in the series.
- Accepting a negative root of the quadratic.
- Combining rates measured in different hours per day.

## Exam notes

**Memorise**

- $\sqrt{ab}$ rule, $n(n+1)/2$ for joining workers.
- Always build a timeline.

**Likely questions**

- *When does the pair time equal $\sqrt{ab}$?* When $a$ and $b$ are the extra days each takes over the pair.
- *Work done by 1, 2, 3 and 4 workers on 4 successive days?* 10 worker-days.
- *How do you verify an answer?* Add each worker's fraction; the total must be 1.
