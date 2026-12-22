---
title: "Fundamental Principle of Counting"
summary: "Product and sum rules, the slot method and complement counting, with solved problems from easy to placement level."
---

# Fundamental Principle of Counting

## The idea

Counting questions ask "in how many ways?". You almost never list the ways. You break the job into **stages** or **cases** and combine the counts.

- **Product rule (AND):** if a job has stage 1 with $m$ ways and then stage 2 with $n$ ways for **each** choice in stage 1, the job has $m \times n$ ways.
- **Sum rule (OR):** if a job can be done by case A ($m$ ways) or case B ($n$ ways), and no way belongs to both, there are $m + n$ ways.

**Why the product rule works:** picture a table with one row per stage-1 choice and one column per stage-2 choice. Every cell is one complete way, so there are $m \times n$ cells.

| Signal word | Operation |
| --- | --- |
| and, then, followed by | multiply |
| or, either | add |
| at least one | total minus "none" |

## Methods and shortcuts

### Slot method

Draw one blank per position. Write how many choices each blank has. Multiply.

```text
3-digit number from 0-9, no repeats:   [ 9 ] [ 9 ] [ 8 ]  = 648
                                        no 0
```

> [!TIP]
> Fill the **most restricted slot first** (leading digit not 0, last digit even). If you fill it last, the number of choices depends on what you used earlier and the product rule breaks.

### Complement

$$\text{wanted} = \text{total} - \text{unwanted}$$

Use it for "at least one". "None" is one simple case, while "at least one" is many cases.

### Repetition allowed

$n$ choices in each of $r$ positions gives $n^r$. Read carefully to see which number is the base. 5 letters into 3 boxes: each **letter** chooses a box, so $3^5$.

## Solved problems

### 1. Outfits (easy)

4 shirts, 3 trousers, 2 pairs of shoes. How many outfits?

Three stages in sequence: $4 \times 3 \times 2 = 24$.

### 2. Routes there and back

3 roads join A to B and 4 roads join B to C. In how many ways can you go A to C and return without using any road twice?

- Going: $3 \times 4 = 12$.
- Returning: C to B has $4 - 1 = 3$ unused roads, B to A has $3 - 1 = 2$.
- Total: $12 \times 3 \times 2 = 72$.

### 3. Three-digit numbers

Digits 0 to 5, no repetition.

Hundreds: 5 (not 0). Tens: 5 (0 is back, one digit gone). Units: 4. Total $5 \times 5 \times 4 = 100$.

### 4. Even three-digit numbers

Same digits, and the number must be even. The units digit is restricted, and 0 behaves differently, so split into cases.

- Units = 0: hundreds 5, tens 4, so $20$.
- Units = 2 or 4: units 2 ways, hundreds 4 (not 0, not the units digit), tens 4, so $32$.
- Total $20 + 32 = 52$.

### 5. Password with at least one vowel

4 letters from 26, repetition allowed, at least one vowel.

$$26^4 - 21^4 = 456976 - 194481 = 262495$$

### 6. Number of divisors

How many positive divisors does $360$ have?

$360 = 2^3 \times 3^2 \times 5^1$. A divisor picks the power of 2 (0 to 3, so 4 ways), of 3 (3 ways) and of 5 (2 ways): $4 \times 3 \times 2 = 24$.

In general, for $p^a q^b r^c$ the count is $(a+1)(b+1)(c+1)$.

### 7. Letters into post boxes

5 different letters, 3 post boxes. Each letter has 3 choices: $3^5 = 243$.

### 8. Numbers containing a 7 (placement level)

How many numbers from 100 to 999 contain at least one 7?

- All three-digit numbers: 900.
- With no 7: hundreds 8 (not 0, not 7), tens 9, units 9, so 648.
- Answer: $900 - 648 = 252$.

### 9. Sum of all numbers formed (placement level)

Find the sum of all 4-digit numbers made from 1, 2, 3, 4 without repetition.

- There are $4! = 24$ numbers.
- Each digit appears in each place $24 / 4 = 6$ times.
- Each place therefore totals $6 \times (1+2+3+4) = 60$.
- Sum $= 60 \times 1111 = 66660$.

**Shortcut:** sum $= (n-1)! \times (\text{sum of digits}) \times 11\ldots1$ (with $n$ ones). It needs distinct non-zero digits.

## Practice set

1. How many 3-digit numbers have all digits different?
2. A coin is tossed 5 times. How many different outcome sequences?
3. How many 4-digit palindromes are there?
4. Three dice are thrown. In how many outcomes does at least one die show 6?
5. In how many ways can 3 prizes go to 5 students if nobody gets two?

**Answers:** 1) 648. 2) 32. 3) 90. 4) $216 - 125 = 91$. 5) $5 \times 4 \times 3 = 60$.

## More worked patterns

### Divisible by 3 or 5

How many numbers from 1 to 1000 are divisible by 3 or 5?

$$\lfloor 1000/3 \rfloor + \lfloor 1000/5 \rfloor - \lfloor 1000/15 \rfloor = 333 + 200 - 66 = 467$$

This is the sum rule with the overlap removed once.

### Every box used

5 different letters into 3 boxes so that **no box is empty**.

- All ways: $3^5 = 243$.
- Remove ways that miss a particular box: $3 \times 2^5 = 96$.
- Ways missing two boxes were removed twice, add them back: $3 \times 1^5 = 3$.
- Answer: $243 - 96 + 3 = 150$.

### Neighbours must differ

4 flags in a row, 3 colours, adjacent flags different: $3 \times 2 \times 2 \times 2 = 24$. Each flag after the first only avoids its left neighbour.

### Four-digit multiples of 5 from 5000 to 9999, all digits distinct

Units digit is restricted (0 or 5) and it clashes with the first digit (5 to 9).

- Units 0: first digit 5 choices, then $8 \times 7 = 56$, so 280.
- Units 5: first digit 6, 7, 8, 9 (4 choices), then 56, so 224.
- Total 504.

## Which tool to use

| Question looks like | Tool |
| --- | --- |
| Fill positions with independent choices | slot method |
| "Either ... or" | sum rule, subtract overlap |
| "At least one" | complement |
| "Every box must be used" | subtract and add back (inclusion and exclusion) |
| Order of chosen items matters | permutations |
| Only the set matters | combinations |

## Common mistakes

- Adding when stages happen together, or multiplying when they are alternative cases.
- Forgetting that 0 cannot lead a number.
- Writing $5^3$ instead of $3^5$ for letters into boxes. Ask: **who is choosing?**
- Double counting by splitting into cases that overlap.

## Exam notes

**Memorise**

- AND multiplies, OR adds (only for non-overlapping cases).
- Repetition allowed: $n^r$. Not allowed: $n(n-1)\cdots(n-r+1)$.
- At least one = total $-$ none.
- Divisors of $p^a q^b$: $(a+1)(b+1)$.

**Likely questions**

- *When can the sum rule not be used directly?* When the cases overlap. Then $\vert A \cup B \vert = \vert A \vert + \vert B \vert - \vert A \cap B \vert$.
- *How many numbers from 1 to 100 are divisible by 2 or 5?* $50 + 20 - 10 = 60$.
- *Why fill the restricted place first?* So that every later place has a fixed number of choices.
