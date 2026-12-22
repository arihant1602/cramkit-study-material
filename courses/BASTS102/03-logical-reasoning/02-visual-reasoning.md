---
title: "Visual Reasoning"
summary: "Figure series and matrices, mirror and water images, paper folding and counting squares, rectangles and triangles."
---

# Visual Reasoning

## The idea

The rule is hidden in shapes. Check one **attribute at a time**: shape, number, position, rotation, shading, size.

## Figure series

| Attribute | Typical rule |
| --- | --- |
| Rotation | 45 or 90 degrees each step, clockwise or anticlockwise |
| Position | element moves round the corners |
| Count | one more line or dot each step |
| Shading | alternates |
| Alternate terms | two series interleaved |

### Rotation example

```text
step 1   step 2   step 3   step 4   step 5 = ?
  ↑        →        ↓        ←          ↑
```

The arrow turns 90 degrees clockwise each step, so step 5 points up again (period 4).

### Moving dot example

A dot moves round a square one corner clockwise each step, starting top left. After step 10 it is at the position of step $((10-1) \bmod 4) + 1 = 2$, the **top right**.

## Matrix puzzle

![Three rows of shapes holding one, two and three dots, last cell missing](figure-matrix.svg)

Read along rows and down columns.

- Each **row** keeps the same outer shape.
- Each **column** keeps the same number of dots.

So the missing cell is a **triangle with three dots**.

## Mirror and water images

- **Mirror image** (mirror at the side): left and right swap.
- **Water image** (reflection below): top and bottom swap.

| Capital letters unchanged by | Letters |
| --- | --- |
| Mirror | A H I M O T U V W X Y |
| Water | B C D E H I K O X |
| Both | H I O X |

**Why:** a letter is unchanged when it has the matching axis of symmetry.

For a word, a mirror also **reverses the order** of letters. So TOM in a mirror reads M, O, T from the left.

**Clock in a mirror:** reflected time $= 11{:}60 - \text{time}$. So 3:25 appears as 8:35, because a mirror sends each hand from angle $\theta$ to $360 - \theta$.

## Paper folding and punching

Each fold doubles the layers, so one punch away from every fold gives $2^k$ holes after $k$ folds.

```text
fold left half over right     then top over bottom      punch once
+-----+-----+                    +-----+                  +-----+
|     |     |        -->         |     |       -->        |  o  |
|     |     |                    +-----+                  +-----+
+-----+-----+
unfold: 4 holes, placed symmetrically about both fold lines
+-----+-----+
|  o  |  o  |
+-----+-----+
|  o  |  o  |
+-----+-----+
```

A punch **on** a fold line makes one hole across two layers there, so it opens into fewer holes.

## Counting figures

| Figure | Count | Reason |
| --- | --- | --- |
| Squares in $n \times n$ grid | $\dfrac{n(n+1)(2n+1)}{6}$ | $n^2 + (n-1)^2 + \cdots + 1$ squares by size |
| Rectangles in $m \times n$ grid | $\dbinom{m+1}{2}\dbinom{n+1}{2}$ | pick 2 lines in each direction |
| Triangles from one vertex with $k$ lines to the base | $\dbinom{k+2}{2}$ | any 2 of the $k+2$ rays make a triangle |

Triangles in an equilateral triangle divided into $n$ parts per side:

| $n$ | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Triangles | 1 | 5 | 13 | 27 | 48 |

## Solved problems

1. **Squares in a 3 x 3 grid:** $9 + 4 + 1 = 14$.
2. **Squares in a 5 x 5 grid:** 55.
3. **Rectangles in a 3 x 3 grid:** $\binom42^2 = 36$.
4. **Grid 5 wide, 3 high:** rectangles $\binom62\binom42 = 90$. Squares $5\times3 + 4\times2 + 3\times1 = 26$.
5. **Triangle with 3 lines from the apex to the base:** $\binom52 = 10$ triangles.
6. **Triangle divided into 4 per side:** 27, counting upward $10+6+3+1 = 20$ and downward $6 + 1 = 7$.
7. **Word image:** which of AMMA, TOOT, MOM look identical in a side mirror? A word looks the same if every letter is symmetric and the word is a palindrome: all three.
8. **Mirror clock:** a clock shows 7:10 in a mirror. Real time $= 11{:}60 - 7{:}10 = 4{:}50$.
9. **Folding:** a square folded three times and punched once away from folds has $2^3 = 8$ holes.

## Practice set

1. Water image: which of BOOK, DICE, TAXI stays unchanged?
2. Squares in a 4 x 4 grid.
3. Rectangles in a 2 x 3 grid.
4. An arrow turns 45 degrees clockwise per step starting up. Direction at step 4?

**Answers:** 1) BOOK and DICE (all letters have a horizontal axis). 2) 30. 3) $3 \times 6 = 18$. 4) 135 degrees from up: pointing down-right.

## Alternate and odd one out series

- **Interleaved series:** circle, triangle, circle, square, circle, pentagon, ?. Odd places are circles; even places gain one side each time. The 7th is a **circle** and the 8th a **hexagon**.
- **Odd one out:** in a set of L, T, F and rotated L shapes, check rotation against reflection. A rotated shape matches by turning on paper; a reflected shape does not.

```text
L shape      rotated 90 clockwise     mirrored (cannot be made by turning)
|                 +---                        |
|                 |                           |
+--                                         --+
```

## Method for answer options

1. Fix one attribute, such as dot position.
2. Cross out options that break it.
3. Move to the next attribute until one option is left.

## Common mistakes

- Looking at all attributes at once.
- Forgetting to reverse letter order in mirror images of words.
- Counting only the smallest squares or triangles.
- Missing downward triangles.

## Exam notes

**Memorise:** symmetry lists, $11{:}60$ rule, $2^k$ holes, grid formulas.

**Likely questions**

- *Which capital letters look the same in a mirror and in water?* H, I, O, X.
- *How many rectangles on a chessboard?* $\binom92^2 = 1296$.
- *How many squares on a chessboard?* 204.
