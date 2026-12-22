---
title: "Direction Sense"
summary: "Tracking turns and distances on a grid, shortest distance, shadows and rotated direction maps."
---

# Direction Sense

## Compass

```text
          N
     NW   |   NE
          |
  W ------+------ E
          |
     SW   |   SE
          S
```

Bearings clockwise from North: N 0, E 90, S 180, W 270.

## Turns

| Facing | Right turn | Left turn |
| --- | --- | --- |
| N | E | W |
| E | S | N |
| S | W | E |
| W | N | S |

Clockwise turns **add** degrees, anticlockwise turns **subtract**; reduce modulo 360.

## Method

1. Draw the starting point as $(0, 0)$: East is $+x$, North is $+y$.
2. After each move, update the coordinates and facing.
3. Answer: distance $\sqrt{x^2 + y^2}$ (Pythagoras), direction from the signs of $x, y$.

Triples to spot: 3-4-5, 5-12-13, 8-15-17, 7-24-25.

## Shadows

| Time | Sun | Shadow falls |
| --- | --- | --- |
| Morning | East | West |
| Evening | West | East |
| Noon (overhead case) | above | none |

## Solved problems

### 1. Basic (easy)

4 km north, then 3 km east: distance $\sqrt{16 + 9} = 5$ km, to the north-east.

### 2. Right turns

10 m north, right 6 m, right 10 m. Position: $(0,10) \to (6,10) \to (6,0)$. **6 m east**.

### 3. Left turns

5 km south, left 4 km, left 8 km. South: $(0,-5)$. Left of south is east: $(4,-5)$. Left of east is north: $(4,3)$. Distance **5 km**, north-east, facing north.

### 4. Rotations

Facing north, turn 135 degrees clockwise, then 180 anticlockwise: $0 + 135 - 180 = -45$, that is $315^\circ$: **north-west**.

### 5. Morning shadow

Just after sunrise, a person's shadow falls to their left. Shadow points west, so west is on the left, so the person faces **north**.

### 6. Evening shadow

In the evening a person's shadow falls to their left. Shadow points east; east on the left means facing **south**.

### 7. Rotated map

A map is turned so that south-east appears as north. What does north-east appear as?

South-east (135) became 0: rotate by $-135$. North-east (45) becomes $45 - 135 = -90$: **west**.

### 8. Three points

A is 8 km east of B. C is 6 km north of B. Then $AC = \sqrt{64+36} = 10$ km, and C is north-west of A.

### 9. Four legs (placement level)

Start, walk 12 m north, 5 m east, 24 m south, 10 m west.

$x = 5 - 10 = -5$, $y = 12 - 24 = -12$. Distance **13 m**, south-west of the start.

### 10. Meeting of two walkers

Two people start together. One walks 9 km north, the other 12 km west. Distance between them: $\sqrt{81 + 144} = 15$ km.

## Practice set

1. 7 m east, then 24 m north. Distance from start?
2. Facing east, turn left, left, right. Facing?
3. 15 km south, 8 km west. Direction and distance?
4. In the morning two people face each other; the shadow of one falls to their right. Which way does the other face?

**Answers:** 1) 25 m. 2) East to North to West to North: **north**. 3) 17 km south-west. 4) Shadow west on the right means the first faces south, so the other faces **north**.

## Extra worked problems

### Closing the loop

A walks 6 km east, 8 km north, 6 km west. The east and west legs cancel, so A is **8 km north** of the start.

### Diagonal legs

Walk 10 km north-east, then 10 km south-east. The north parts cancel and the east parts add: distance $2 \times 10 \times \cos 45^\circ = 10\sqrt2 \approx 14.14$ km, due **east**.

### Final facing only

Facing south: right, right, left. South to West to North to West: **west**. Distances do not change the facing.

### Relative position chain

P is north of Q, R is east of Q, S is north of R with $RS = QP$. Then P, Q, R, S form a rectangle, so S is **east of P**.

## Common mistakes

- Turning left or right relative to the page instead of the walker's facing.
- Giving the facing direction when the question asks where the person is.
- Reporting direction of start from end instead of end from start.

## Exam notes

**Memorise:** turn table, shadow rule, common triples.

**Likely questions**

- *Where does a shadow fall at sunset?* East.
- *Net effect of two right turns?* Facing the opposite way.
- *"Direction of A with respect to B" means?* Stand at B and look towards A.
