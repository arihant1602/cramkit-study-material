---
title: "Restoring and Non-Restoring Division"
summary: "The two shift based algorithms for unsigned binary division with flowcharts, register traces and signed number handling."
---

# Restoring and Non-Restoring Division

Binary division is long division: shift, try to subtract the divisor, record a quotient bit.

$$\text{Dividend} = \text{Quotient} \times \text{Divisor} + \text{Remainder}, \qquad 0 \le R < M$$

Registers for n-bit unsigned numbers: **Q** = dividend (becomes quotient), **M** = divisor, **A** = $n+1$ bits, starts 0 (becomes remainder).

## 1. Restoring Division

Repeat n times:

1. Shift A,Q left by one.
2. $A = A - M$.
3. If A is negative (sign bit 1): set $Q_0 = 0$ and **restore** $A = A + M$. Else set $Q_0 = 1$.

```mermaid
flowchart TD
    S["A = 0, Q = dividend, M = divisor, Count = n"] --> L["Shift AQ left"]
    L --> Su["A = A - M"]
    Su --> T{"A negative?"}
    T -->|"yes"| R["Q0 = 0 and A = A + M"]
    T -->|"no"| O["Q0 = 1"]
    R --> C["Count = Count - 1"]
    O --> C
    C --> E{"Count = 0?"}
    E -->|"no"| L
    E -->|"yes"| D["Q = quotient, A = remainder"]
```

## 2. Worked Example 1: 13 / 3 (restoring), n = 4

$M = 00011$, $-M = 11101$, $Q = 1101$. The `_` marks the quotient bit not yet set.

| Count | Step | A | Q |
|:---:|:---:|:---:|:---:|
| init | start | 00000 | 1101 |
| 1 | shift left AQ | 00001 | 101_ |
|  | A = A - M | 11110 | 101_ |
|  | A negative: Q0 = 0, restore | 00001 | 1010 |
| 2 | shift left AQ | 00011 | 010_ |
|  | A = A - M | 00000 | 010_ |
|  | A positive: Q0 = 1 | 00000 | 0101 |
| 3 | shift left AQ | 00000 | 101_ |
|  | A = A - M | 11101 | 101_ |
|  | A negative: Q0 = 0, restore | 00000 | 1010 |
| 4 | shift left AQ | 00001 | 010_ |
|  | A = A - M | 11110 | 010_ |
|  | A negative: Q0 = 0, restore | 00001 | 0100 |

Quotient `0100` = 4, remainder `00001` = 1.

## 3. Worked Example 2: 23 / 5 (restoring), n = 5

| Count | Step | A | Q |
|:---:|:---:|:---:|:---:|
| init | start | 000000 | 10111 |
| 1 | shift left AQ | 000001 | 0111_ |
|  | A = A - M | 111100 | 0111_ |
|  | A negative: Q0 = 0, restore | 000001 | 01110 |
| 2 | shift left AQ | 000010 | 1110_ |
|  | A = A - M | 111101 | 1110_ |
|  | A negative: Q0 = 0, restore | 000010 | 11100 |
| 3 | shift left AQ | 000101 | 1100_ |
|  | A = A - M | 000000 | 1100_ |
|  | A positive: Q0 = 1 | 000000 | 11001 |
| 4 | shift left AQ | 000001 | 1001_ |
|  | A = A - M | 111100 | 1001_ |
|  | A negative: Q0 = 0, restore | 000001 | 10010 |
| 5 | shift left AQ | 000011 | 0010_ |
|  | A = A - M | 111110 | 0010_ |
|  | A negative: Q0 = 0, restore | 000011 | 00100 |

Quotient 4, remainder 3.

## 4. Non-Restoring Division

Restoring wastes an addition. Note that restoring then subtracting next time is $2(A + M) - M = 2A + M$. So we can **keep the negative A** and add M next time.

Repeat n times:

1. If A is positive: shift AQ left, $A = A - M$. If A is negative: shift AQ left, $A = A + M$.
2. If the new A is positive set $Q_0 = 1$, else 0.

**At the end**, if A is negative, do $A = A + M$ to get a correct remainder.

```mermaid
flowchart TD
    S["A = 0, Count = n"] --> T{"Sign of A"}
    T -->|"positive"| P["Shift AQ left, A = A - M"]
    T -->|"negative"| N["Shift AQ left, A = A + M"]
    P --> Q["Q0 = 1 if A positive, else 0"]
    N --> Q
    Q --> C{"Count done?"}
    C -->|"no"| T
    C -->|"yes"| F{"A negative?"}
    F -->|"yes"| Fx["A = A + M"]
    F -->|"no"| D["Done"]
    Fx --> D
```

## 5. Worked Example 3: 11 / 3 (non-restoring), n = 4

| Count | Step | A | Q |
|:---:|:---:|:---:|:---:|
| init | start | 00000 | 1011 |
| 1 | shift left AQ | 00001 | 011_ |
|  | A was positive: A = A - M | 11110 | 011_ |
|  | set Q0 = 0 | 11110 | 0110 |
| 2 | shift left AQ | 11100 | 110_ |
|  | A was negative: A = A + M | 11111 | 110_ |
|  | set Q0 = 0 | 11111 | 1100 |
| 3 | shift left AQ | 11111 | 100_ |
|  | A was negative: A = A + M | 00010 | 100_ |
|  | set Q0 = 1 | 00010 | 1001 |
| 4 | shift left AQ | 00101 | 001_ |
|  | A was positive: A = A - M | 00010 | 001_ |
|  | set Q0 = 1 | 00010 | 0011 |

Quotient 3, remainder 2.

## 6. Worked Example 4: 23 / 5 (non-restoring), n = 5

| Count | Step | A | Q |
|:---:|:---:|:---:|:---:|
| init | start | 000000 | 10111 |
| 1 | shift left AQ | 000001 | 0111_ |
|  | A was positive: A = A - M | 111100 | 0111_ |
|  | set Q0 = 0 | 111100 | 01110 |
| 2 | shift left AQ | 111000 | 1110_ |
|  | A was negative: A = A + M | 111101 | 1110_ |
|  | set Q0 = 0 | 111101 | 11100 |
| 3 | shift left AQ | 111011 | 1100_ |
|  | A was negative: A = A + M | 000000 | 1100_ |
|  | set Q0 = 1 | 000000 | 11001 |
| 4 | shift left AQ | 000001 | 1001_ |
|  | A was positive: A = A - M | 111100 | 1001_ |
|  | set Q0 = 0 | 111100 | 10010 |
| 5 | shift left AQ | 111001 | 0010_ |
|  | A was negative: A = A + M | 111110 | 0010_ |
|  | set Q0 = 0 | 111110 | 00100 |
| end | A negative: A = A + M | 000011 | 00100 |

Same answer as restoring: quotient 4, remainder 3.

## 7. Code for Both

```python
def divide(q, m, n, restoring):
    a, mask = 0, (1 << (n + 1)) - 1
    ops = 0
    for _ in range(n):
        negative = a >> n
        a = ((a << 1) | (q >> (n - 1))) & mask
        q = (q << 1) & ((1 << n) - 1)
        a = (a + m if (negative and not restoring) else a - m) & mask
        ops += 1
        if a >> n:
            if restoring:
                a = (a + m) & mask
                ops += 1
        else:
            q |= 1
    if a >> n:
        a = (a + m) & mask
        ops += 1
    return q, a, ops

for x, y, n in [(13, 3, 4), (11, 3, 4), (23, 5, 5)]:
    print(x, y, "restoring", divide(x, y, n, True), "non-restoring", divide(x, y, n, False))
print(all(divide(x, y, 6, r)[:2] == divmod(x, y) for x in range(64) for y in range(1, 64) for r in (True, False)))
```

Output:

```text
13 3 restoring (4, 1, 7) non-restoring (4, 1, 5)
11 3 restoring (3, 2, 6) non-restoring (3, 2, 4)
23 5 restoring (4, 3, 9) non-restoring (4, 3, 6)
True
```

The third number counts additions and subtractions.

## 8. Signed Division

Divide the magnitudes, then:

- Quotient is negative if the signs differ.
- Remainder takes the sign of the **dividend**.

Example: $-13 / 3$ gives quotient $-4$, remainder $-1$, since $-4 \times 3 - 1 = -13$.

**Divide by zero** must be detected first. It raises an exception on many machines (ARM integer divide returns 0 by default).

## Comparison

| Point | Restoring | Non-restoring |
| :--- | :--- | :--- |
| Additions per bit | 1 or 2 | 1 |
| Total for n bits | up to 2n | n, plus 1 final |
| Control | Simple | Slightly more |
| Final correction | No | If A negative |

## Common Mistakes

- A with only n bits. It needs n + 1 for the sign.
- Deciding add or subtract from the sign **after** the shift. Use the sign before it.
- Forgetting the final correction.
- Swapping which register holds the quotient.

## Exam notes

**Memorise:** both flowcharts.

**Likely questions**

- *Why is non-restoring faster?* It never performs a separate restore step.
- *Where are the results?* Q quotient, A remainder.
- *Cycles for n-bit dividend?* n.
