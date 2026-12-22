---
title: "Simplification Using Karnaugh Maps"
summary: "Drawing two to five variable maps, grouping rules, prime implicants, SOP and POS minimisation and dont care conditions."
---

# Simplification Using Karnaugh Maps

A **Karnaugh map (K-map)** is a truth table redrawn so that neighbouring cells differ in **one** variable. Two neighbouring 1s then combine as $XA + XA' = X$, and you can see this by eye.

## 1. Cell Numbering

Rows and columns follow **Gray code** (00, 01, 11, 10), not binary order.

| AB / CD | 00 | 01 | 11 | 10 |
| :---: | :---: | :---: | :---: | :---: |
| **00** | m0 | m1 | m3 | m2 |
| **01** | m4 | m5 | m7 | m6 |
| **11** | m12 | m13 | m15 | m14 |
| **10** | m8 | m9 | m11 | m10 |

The map wraps around: left edge touches right edge, top touches bottom, and the **four corners** are mutual neighbours.

## 2. Grouping Rules

1. Group only 1s (for SOP), in rectangles of size 1, 2, 4, 8 or 16.
2. Make each group as **large** as possible.
3. Use as **few** groups as possible.
4. Every 1 must be covered. Cells may be reused.
5. In a group, keep the variables that stay constant; drop those that change.

In a 4-variable map a group of $2^k$ cells gives a term with $4 - k$ literals.

| Term | Meaning |
| :--- | :--- |
| Implicant | Any legal group |
| Prime implicant | A group that cannot be made larger |
| Essential prime implicant | The only prime implicant covering some 1 |

**Method:** take all essential prime implicants first, then cover what remains with the fewest, largest groups.

## 3. Worked Example 1: Three Variables

$F(A,B,C) = \Sigma m(1,3,5,6,7)$

| A / BC | 00 | 01 | 11 | 10 |
|:---:|:---:|:---:|:---:|:---:|
| **0** | 0 | 1 | 1 | 0 |
| **1** | 0 | 1 | 1 | 1 |

- The four cells with $C = 1$ (m1, m3, m7, m5) give $C$.
- m6 and m7 give $AB$.

$$F = AB + C$$

## 4. Worked Example 2: Four Variables

$F(A,B,C,D) = \Sigma m(0,1,2,4,5,7,8,9,10,12,13)$

| AB / CD | 00 | 01 | 11 | 10 |
|:---:|:---:|:---:|:---:|:---:|
| **00** | 1 | 1 | 0 | 1 |
| **01** | 1 | 1 | 1 | 0 |
| **11** | 1 | 1 | 0 | 0 |
| **10** | 1 | 1 | 0 | 1 |

| Group | Cells | Term |
| :--- | :--- | :--- |
| Columns CD = 00 and 01 (8 cells) | 0,1,4,5,8,9,12,13 | $C'$ |
| Four corners | 0,2,8,10 | $B'D'$ |
| Pair | 5,7 | $A'BD$ |

$$F = C' + B'D' + A'BD$$

## 5. POS: Group the Zeros

Grouping the 0s gives $F'$ in SOP form. Apply De Morgan to get $F$ in POS.

For Example 2 the zeros are cells 3, 6, 11, 14, 15:

$$F' = B'CD + BCD' + ACD$$

$$F = (B + C' + D')(B' + C' + D)(A' + C' + D')$$

## 6. Dont Care Conditions

A **dont care** (X or d) is an input that never occurs, or whose output does not matter. Put it in a group only when that makes the group bigger. It never **needs** to be covered.

### Worked Example 3

$F = \Sigma m(0,2,5,7,8,10,13,15) + d(1,4)$

| AB / CD | 00 | 01 | 11 | 10 |
|:---:|:---:|:---:|:---:|:---:|
| **00** | 1 | X | 0 | 1 |
| **01** | X | 1 | 1 | 0 |
| **11** | 0 | 1 | 1 | 0 |
| **10** | 1 | 0 | 0 | 1 |

- Corners 0,2,8,10 give $B'D'$.
- Cells 5,7,13,15 give $BD$.
- Neither dont care is needed.

$$F = B'D' + BD = (B \oplus D)'$$

With NAND gates only: invert B and D with NANDs, form NAND(B', D') and NAND(B, D), and NAND those two results. That is 5 two-input NAND gates.

### Worked Example 4: dont cares that help

$F = \Sigma m(1,3,7,11,15) + d(0,2,5)$

| AB / CD | 00 | 01 | 11 | 10 |
|:---:|:---:|:---:|:---:|:---:|
| **00** | X | 1 | 1 | X |
| **01** | 0 | X | 1 | 0 |
| **11** | 0 | 0 | 1 | 0 |
| **10** | 0 | 0 | 1 | 0 |

- Column CD = 11 (3,7,15,11) gives $CD$.
- Row AB = 00 (0,1,3,2), using two dont cares, gives $A'B'$.

$$F = CD + A'B'$$

Both $A'B'$ and $A'D$ cover cell 1, so $CD + A'D$ is an equally small answer.

## 7. Five Variables

Draw two 4-variable maps, one for $A = 0$ and one for $A = 1$. Cells in the same position on the two maps are neighbours. A group present in both drops $A$.

For larger functions use the Quine-McCluskey tabular method: repeatedly merge terms differing in one bit, then choose a minimum cover.

## 8. Verify Any Answer

Compare the full truth tables. This checks examples 2, 3 and 4.

```python
def bit(m, i):
    return (m >> (3 - i)) & 1

def check(expr, ones, dc=()):
    for m in range(16):
        a, b, c, d = (bit(m, i) for i in range(4))
        if m not in dc and expr(a, b, c, d) != (m in ones):
            return False
    return True

n = lambda x: 1 - x
print(check(lambda a,b,c,d: n(c) | n(b)&n(d) | n(a)&b&d,
            {0,1,2,4,5,7,8,9,10,12,13}))
print(check(lambda a,b,c,d: (b|n(c)|n(d)) & (n(b)|n(c)|d) & (n(a)|n(c)|n(d)),
            {0,1,2,4,5,7,8,9,10,12,13}))
print(check(lambda a,b,c,d: n(b)&n(d) | b&d, {0,2,5,7,8,10,13,15}, {1,4}))
print(check(lambda a,b,c,d: c&d | n(a)&n(b), {1,3,7,11,15}, {0,2,5}))
```

Output:

```text
True
True
True
True
```

## Common Mistakes

- Ordering rows 00, 01, 10, 11. The order must be 00, 01, 11, 10.
- Groups of 3 or 6 cells, or diagonal groups.
- Missing the wrap-around and corner groups.
- Adding a group just to cover a dont care.
- Writing the POS factors without complementing each literal.

## Exam notes

**Memorise:** the cell numbering table, the grouping rules, the definitions of prime and essential prime implicants.

**Likely questions**

- *Minimise and realise with NAND.* Get minimal SOP, then draw NAND-NAND.
- *Why Gray code?* So that physically adjacent cells differ in exactly one variable.
- *Is the minimal form unique?* Not always (Example 4).
- *Size of a group giving one literal in 4 variables?* 8 cells.
