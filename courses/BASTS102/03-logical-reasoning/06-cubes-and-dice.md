---
title: "Cubes and Dice"
summary: "Painted cube counts, cuboids, cutting into pieces and finding opposite faces of dice."
---

# Cubes and Dice

## Painted cube

A cube is painted outside and cut into $n^3$ small cubes ($n$ parts per edge).

| Painted faces | Where | Count | Reason |
| --- | --- | --- | --- |
| 3 | corners | $8$ | a cube has 8 corners |
| 2 | edges | $12(n-2)$ | 12 edges, ends removed |
| 1 | face centres | $6(n-2)^2$ | 6 faces, border removed |
| 0 | inside | $(n-2)^3$ | peel one layer all round |

The four add to $n^3$.

```text
one face, n = 4:    C E E C      C = corner (3 faces)
                    E F F E      E = edge (2 faces)
                    E F F E      F = face centre (1 face)
                    C E E C
```

## Cuboid $a \times b \times c$ (each at least 2)

- 3 faces: 8
- 2 faces: $4[(a-2) + (b-2) + (c-2)]$
- 1 face: $2[(a-2)(b-2) + (b-2)(c-2) + (c-2)(a-2)]$
- 0 faces: $(a-2)(b-2)(c-2)$

## Cutting

With $x, y, z$ cuts in the three directions (no restacking), pieces $= (x+1)(y+1)(z+1)$.

- **Maximum pieces** for a given number of cuts: spread the cuts as **equally** as possible (the product is largest when factors are close).
- **Minimum cuts** for a given number of pieces: factorise into three factors as close as possible.

## Dice

On a standard die, opposite faces total **7**: 1-6, 2-5, 3-4.

For any die:

- A face's four **adjacent** faces cannot be opposite to it.
- If two views share **two** faces, the remaining two shown faces are opposite to each other.
- If they share **one** face, list both views clockwise starting from it and pair them off.

```text
Net:        [1]
        [2] [3] [4] [5]
            [6]
Opposites: 2-4, 3-5, 1-6 (faces one apart in a straight strip)
```

## Solved problems

### 1. 4 x 4 x 4 cube (easy)

3 faces 8, 2 faces 24, 1 face 24, none 8. Total 64.

### 2. 5 x 5 x 5

8, 36, 54, 27. Total 125.

### 3. 8 x 8 x 8

8, 72, 216, 216. Total 512.

### 4. Cuboid 6 x 4 x 3

3 faces 8; 2 faces $4(4+2+1) = 28$; 1 face $2(8 + 2 + 4) = 28$; none $4 \times 2 \times 1 = 8$. Total 72.

### 5. Coloured faces (placement level)

A 4 x 4 x 4 cube has one pair of opposite faces red, another blue, the third green.

- With red and blue but no green: the 4 edges where red meets blue, 2 inner cubes each: **8**.
- With only red: the 2 red faces, $2 \times 2$ inner cubes each: **8**.
- With no red at all: remove both red layers, $2 \times 4 \times 4 = $ **32**.

### 6. Maximum pieces

7 cuts: split as $2, 2, 3$: $3 \times 3 \times 4 = 36$. 10 cuts: $3, 3, 4$: $4 \times 4 \times 5 = 80$.

### 7. Minimum cuts

125 pieces: $5 \times 5 \times 5$, so $4+4+4 = 12$. 120 pieces: $4 \times 5 \times 6$, so $3+4+5 = 12$. 64 pieces: 9.

### 8. Dice views

View 1 shows 3, 2, 5 clockwise. View 2 shows 3, 4, 6 clockwise. Common face 3: pair the next faces: **2 opposite 4**, **5 opposite 6**, and the remaining face (1) is opposite **3**.

### 9. Two shared faces

A die shows 1, 2, 3 in one view and 1, 2, 5 in another. Then **3 is opposite 5**.

## Practice set

1. A 3 x 3 x 3 painted cube: cubes with exactly one face painted.
2. A 6 x 6 x 6 cube: cubes with no face painted.
3. Maximum pieces with 6 cuts.
4. In the net above, what is opposite 1?

**Answers:** 1) 6. 2) 64. 3) $3 \times 3 \times 3 = 27$. 4) 6.

## Extra worked problems

### 10 x 10 x 10 cube

3 faces 8, 2 faces 96, 1 face 384, none 512.

### Cuboid 5 x 4 x 3

3 faces 8; 2 faces $4(3 + 2 + 1) = 24$; 1 face $2(6 + 2 + 3) = 22$; none $3 \times 2 \times 1 = 6$. Total 60.

### Reverse question

If 96 small cubes have exactly two faces painted, $12(n-2) = 96$, so $n = 10$. If 27 have none, $(n-2)^3 = 27$, so $n = 5$.

## Common mistakes

- Using $n$ for the number of cuts. $n$ parts need $n-1$ cuts.
- Forgetting to subtract 2 at both ends of an edge.
- Assuming opposite faces sum to 7 on a non-standard die.
- Using the cube formula on a cuboid.

## Exam notes

**Memorise:** $8,\ 12(n-2),\ 6(n-2)^2,\ (n-2)^3$; pieces $(x+1)(y+1)(z+1)$.

**Likely questions**

- *How many small cubes have at least two faces painted for $n = 4$?* $8 + 24 = 32$.
- *How many have at least one face painted?* $n^3 - (n-2)^3$.
- *Minimum cuts for 27 pieces?* 6.
