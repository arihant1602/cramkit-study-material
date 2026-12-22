---
title: "Pipes and Cisterns"
summary: "Inlets, outlets and leaks as positive and negative work, alternate operation, capacity and diameter problems."
---

# Pipes and Cisterns

## The idea

This is time and work with one twist: some workers **undo** the work.

- **Inlet** fills: rate $+\frac{1}{x}$.
- **Outlet or leak** empties: rate $-\frac{1}{y}$.
- Net rate $=$ sum of signed rates. Positive means filling, negative means emptying.

$$\text{Time to fill} = \frac{\text{capacity}}{\text{net rate}}$$

## Method

1. Capacity = LCM of all the times.
2. Give each pipe units per hour, with a minus sign for outlets.
3. Add for the pipes that are open in each period.

| Situation | Result | Why |
| --- | --- | --- |
| Two inlets $x$, $y$ | $\dfrac{xy}{x+y}$ | rates add |
| Inlet $x$, outlet $y > x$ | $\dfrac{xy}{y-x}$ | rates subtract |
| Fills in $x$, but in $y$ with a leak | leak empties in $\dfrac{xy}{y-x}$ | leak rate $= \frac1x - \frac1y$ |
| Pipe diameter $d$ | rate $\propto d^2$ | flow depends on the cross-section area (same water speed) |

## The overflow trap

In alternate fill and empty questions, the tank can become full **in the middle of a filling hour**, before the outlet ever gets its turn. So:

1. Find the net gain per cycle.
2. Repeat whole cycles only while the level stays below (capacity minus the fill in one turn).
3. Finish turn by turn.

## Solved problems

### 1. Two inlets (easy)

Pipes fill in 10 h and 15 h: $\dfrac{10 \times 15}{25} = 6$ h.

### 2. Inlet and outlet

Fill 12 h, empty 18 h: $\dfrac{12 \times 18}{6} = 36$ h.

### 3. Three pipes

A fills in 20 h, B in 30 h, C empties in 15 h. LCM 60: $+3 + 2 - 4 = 1$. Time **60** h.

### 4. A pipe closed early

A fills in 24 min, B in 32 min. Both are opened and B is closed after $x$ minutes so the tank is full in 18 min.

A works all 18 min: $\frac{18}{24} = \frac34$. B must give $\frac14$: $\frac{x}{32} = \frac14$, so $x = 8$ min.

### 5. Leak

Fills in 8 h; with a leak in 10 h. Leak rate $= \frac18 - \frac1{10} = \frac1{40}$. It empties a full tank in **40** h.

### 6. Alternate inlets

Pipes fill in 12 and 15 min, opened for 1 minute each, starting with the first. LCM 60: rates 5 and 4.

- 2 minutes give 9 units. After 12 minutes: 54 units.
- Minute 13 (first pipe): 59 units.
- 1 unit left at 4 per minute: $\frac14$ minute.
- Total **13.25** min.

### 7. Alternate fill and empty (placement level)

Inlet fills in 4 h, outlet empties in 6 h; they are opened alternately for 1 h, inlet first. LCM 12: $+3$, $-2$.

- Net $+1$ every 2 h. After 18 h the level is 9 units.
- Hour 19 is the inlet: $9 + 3 = 12$. Full.
- Answer **19 h**, not $12 \times 2 = 24$ h.

### 8. Diameter

A pipe of diameter 4 cm fills a tank in 5 min. A 2 cm pipe has a quarter of the area, so it takes **20** min.

### 9. Capacity (placement level)

A leak empties a full tank in 6 h. An inlet admitting 4 litres a minute is opened and the tank now empties in 8 h. Find the capacity.

- $\frac16 - r = \frac18$, so the inlet rate $r = \frac{1}{24}$ tank per hour: it fills in 24 h.
- Capacity $= 4 \times 60 \times 24 = 5760$ litres.

## Practice set

1. Two pipes fill in 5 h and 20 h. Together?
2. Inlet 9 h, outlet 12 h, both open. Time to fill?
3. Pipes of 12 h and 15 h run together for 3 h, then the second is closed. How much longer for the first?
4. A fills in 10 min, B empties in 15 min. Both open?

**Answers:** 1) 4 h. 2) 36 h. 3) $\left(1 - \frac{3}{12} - \frac{3}{15}\right) \times 12 = 6.6$ h. 4) 30 min.

## Extra worked problems

### Close one pipe midway

Pipes fill in 20 and 30 min. Both run for 4 min, then the first is closed. Done $= 4 \times \frac1{12} = \frac13$. The second needs $\frac23 \times 30 = 20$ min more.

### Emptying a part full tank

A tank is $\frac25$ full. A fill pipe needs 15 min for a whole tank, a drain needs 10. With both open the net rate is $\frac1{15} - \frac1{10} = -\frac1{30}$, so it **empties** in $\frac25 \times 30 = 12$ min.

### Two in, one out

Inlets of 10 h and 12 h, outlet of 15 h. Net $= \frac1{10} + \frac1{12} - \frac1{15} = \frac7{60}$. Time $= \frac{60}{7}$ h.

## Reading the question

| Phrase | Meaning |
| --- | --- |
| "opened alternately" | one at a time, check the overflow trap |
| "closed after $x$ minutes" | that pipe works only $x$ minutes |
| "leak at the bottom" | empties the whole tank |

## Common mistakes

- Giving an outlet a positive sign.
- Ignoring the overflow trap.
- Taking rate proportional to the diameter instead of its square.
- Mixing minutes and hours in capacity questions.

## Exam notes

**Memorise**

- Net rate $=$ inlets $-$ outlets.
- Leak time $= \dfrac{xy}{y-x}$.
- Rate $\propto d^2$.

**Likely questions**

- *A tank has net rate negative. What happens to a full tank?* It empties in capacity $\div \vert \text{net rate} \vert$.
- *A pipe fills 1/3 of a tank in 4 h. Full tank?* 12 h.
- *Why can the answer to alternate fill and empty not be capacity divided by average rate?* The level first touches full during a filling turn, earlier than the average suggests.
