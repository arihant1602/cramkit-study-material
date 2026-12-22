---
title: "Time, Work and Efficiency"
summary: "The LCM unit method for workers with different efficiencies, pairs, joining and leaving, and alternate day work."
---

# Time, Work and Efficiency

## The idea

A job is a fixed amount of work. A worker who finishes it in $n$ days does $\frac{1}{n}$ of it each day. **Rates add, times do not.**

$$\text{Work} = \text{Rate} \times \text{Time}, \qquad \text{Rate of A and B together} = \frac{1}{a} + \frac{1}{b}$$

**Efficiency** means work done per unit time. For the same job, efficiency and time are inversely proportional.

## The LCM method

1. Take **total work** = LCM of all the given days.
2. Each worker's efficiency = total work $\div$ their days (units per day).
3. Add efficiencies of whoever is working.
4. Time = remaining work $\div$ current efficiency.

**Why it works:** the size of "one job" is arbitrary. Choosing the LCM makes every rate a whole number, so you avoid fractions.

```text
A: 12 days, B: 18 days  ->  total = LCM(12,18) = 36 units
A = 3 units/day, B = 2 units/day, together 5 units/day -> 36/5 days
```

## Shortcuts

| Situation | Shortcut | Reason |
| --- | --- | --- |
| Two workers, $a$ and $b$ days | $\dfrac{ab}{a+b}$ | $1 \div (\frac1a + \frac1b)$ |
| A alone when together $t$ and B alone $b$ | $\dfrac{tb}{b-t}$ | $\frac1a = \frac1t - \frac1b$ |
| Efficiency ratio $m:n$ | time ratio $n:m$ | same work |
| A is $p\%$ more efficient than B | $t_A = t_B \times \dfrac{100}{100+p}$ | rate is $(100+p)\%$ |

> [!WARNING]
> "60% more efficient" does **not** mean "takes 60% less time". The time is divided by 1.6, which is 37.5% less.

## Solved problems

### 1. Working together (easy)

A takes 12 days, B takes 18. Together: $\dfrac{12 \times 18}{30} = \dfrac{36}{5} = 7.2$ days.

### 2. Find the partner

A and B together take 10 days; A alone takes 15. LCM 30: together 3, A 2, so B does 1 unit a day and needs **30** days.

### 3. Twice as efficient

A is twice as efficient as B and together they take 14 days. Let B do 1 unit a day, A does 2. Work $= 3 \times 14 = 42$. A alone: **21** days; B alone: **42** days.

### 4. Percentage efficiency

A is 60% more efficient than B, who takes 32 days. A takes $32 / 1.6 = 20$ days.

### 5. Pairs

A and B take 12 days, B and C 15, C and A 20. LCM 60: pair rates 5, 4, 3.

- $2(A+B+C) = 12$, so all three do 6 units: **10** days.
- A $= 6 - 4 = 2$, so **30** days. B $= 6 - 3 = 3$, so **20** days. C $= 6 - 5 = 1$, so **60** days.

### 6. Someone leaves

A takes 20 days, B 30. They work 6 days together and A leaves. How long does B take to finish?

LCM 60: A 3, B 2. In 6 days: $5 \times 6 = 30$ units. Remaining 30 units at 2 per day: **15** days.

### 7. Alternate days

A takes 8 days, B 12. They work on alternate days, A first. LCM 24: A 3, B 2.

- Every 2 days: 5 units. After 8 days: 20 units.
- Day 9 (A): 3 units, total 23.
- Day 10 (B): 1 unit left at 2 per day, half a day.
- Total **9.5** days.

**Method:** count whole cycles first, then walk through the last cycle day by day.

### 8. Helpers on every third day (placement level)

A takes 10 days, B 15, C 30. A works daily; B and C join on every third day. LCM 30: A 3, B 2, C 1.

- Days 1, 2 give 3 each, day 3 gives 6: 12 units per 3 days.
- After 6 days: 24. Day 7: 27. Day 8: 30.
- Total **8** days.

## Practice set

1. A takes 6 days, B 12. Together?
2. A and B take 4 days; B alone takes 12. A alone?
3. A takes 10, B 15; alternate days with A first. Total time?
4. A takes 15 days, B 10 days. Together?

**Answers:** 1) 4 days. 2) 6 days. 3) 12 days. 4) 6 days.

## Extra worked problems

### A helper leaves early

A takes 20 days, B 30. They work together for 5 days, then B continues alone. LCM 60: A 3, B 2. Done in 5 days: 25 units. Remaining 35 at 2 per day: **17.5** days.

### Faster partner

A is 50% more efficient than B, and B takes 18 days. B does 2 units a day, so A does 3. Work $= 36$. Together $36/5 = 7.2$ days.

### Fraction done

A takes 10 days, B 15. In 4 days together they do $4 \left(\frac1{10} + \frac1{15}\right) = \frac23$ of the job.

## How to choose the unit

| Data given | Best unit of work |
| --- | --- |
| Days for each worker | LCM of the days |
| Efficiency ratio | one ratio part per day |
| Fractions done in some days | the whole job $= 1$ |

## Common mistakes

- Averaging the two times. Two workers together are always faster than the faster one.
- Forgetting who started in alternate-day questions.
- Using the full efficiency after a worker has left.
- Treating a fraction of the final day as a full day.

## Exam notes

**Memorise**

- Rate $= 1/\text{time}$; rates add.
- LCM method and $\dfrac{ab}{a+b}$.
- Three pairs: add all three pair rates and halve.

**Likely questions**

- *If A is thrice as efficient as B, what is the time ratio?* $1:3$.
- *Why use LCM?* To make every daily rate a whole number.
- *Three workers take 10, 12, 15 days. Together?* LCM 60: $6+5+4 = 15$, so 4 days.
