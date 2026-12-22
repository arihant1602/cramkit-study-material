---
title: "Clocks"
summary: "Angles between the hands, coincidences and right angles, fast and slow clocks, mirror times and striking."
---

# Clocks

## The idea

| Hand | Speed |
| --- | --- |
| Minute | $360^\circ$ in 60 min $= 6^\circ$/min |
| Hour | $360^\circ$ in 720 min $= 0.5^\circ$/min |
| Relative | $5.5^\circ$/min |

One minute space is $6^\circ$; one hour space is $30^\circ$.

## Angle formula

At $H$ hours $M$ minutes, hour hand is at $30H + 0.5M$, minute hand at $6M$:

$$\theta = \left\vert 30H - 5.5M \right\vert$$

If $\theta > 180$, take $360 - \theta$.

## Time for a given angle

Between $H$ and $H+1$ o'clock, solve $30H - 5.5M = \pm\theta$:

$$M = \frac{2}{11}\,(30H \mp \theta)$$

| Position | $\theta$ | Times in 12 h | Times in 24 h | Gap |
| --- | --- | --- | --- | --- |
| Overlap | 0 | 11 | 22 | $65\frac{5}{11}$ min |
| Straight opposite | 180 | 11 | 22 | $65\frac{5}{11}$ min |
| Right angle | 90 | 22 | 44 | $32\frac8{11}$ min |

**Why 11 and not 12:** the minute hand gains $360^\circ$ on the hour hand every $720/11$ min, and $720 \div (720/11) = 11$.

## Fast and slow clocks

- A clock gaining $g$ minutes per hour shows $60 + g$ minutes for every 60 true minutes.
- True time elapsed $=$ shown elapsed $\times \dfrac{60}{60+g}$.
- A correct clock's hands meet every $65\frac5{11}$ min. If a faulty clock's hands meet every $x$ true minutes, it gains when $x < 65\frac5{11}$ and loses when larger.

## Solved problems

### 1. Angle (easy)

At 3:40: $\vert 90 - 220 \vert = 130^\circ$. At 7:20: $\vert 210 - 110 \vert = 100^\circ$.

### 2. More angles

At 9:30: $\vert 270 - 165 \vert = 105^\circ$. At 12:30 use $H = 0$: $\vert 0 - 165 \vert = 165^\circ$.

### 3. Overlap between 4 and 5

$M = \frac{2}{11}\times 120 = \frac{240}{11} = 21\frac9{11}$. Time 4:21 and 9/11 min.

### 4. Right angle between 5 and 6

$M = \frac2{11}(150 \mp 90)$, so $10\frac{10}{11}$ or $43\frac7{11}$ min past 5.

### 5. Opposite between 2 and 3

$M = \frac2{11}(60 + 180) = \frac{480}{11}$: 2:43 and 7/11 min.

### 6. Gaining clock

A clock gains 5 minutes every hour and is set right at 8 am. What is the true time when it shows 9 pm?

Shown elapsed $= 13$ h $= 780$ min. True $= 780 \times \frac{60}{65} = 720$ min. True time **8 pm**.

### 7. Faulty clock from overlaps (placement level)

The hands of a clock coincide every 64 minutes of correct time. How much does it gain or lose per day?

- In 64 true minutes it shows $\frac{720}{11}$ minutes, a gain of $\frac{720}{11} - 64 = \frac{16}{11}$ min.
- Per day: $\frac{16}{11} \times \frac{1440}{64} = \frac{360}{11} = 32\frac8{11}$ min **gain**.

### 8. Mirror time

The clock reads 3:25 in reality; its mirror image shows $11{:}60 - 3{:}25 = 8{:}35$.

### 9. Striking clock

A clock takes 5 s to strike 6. How long to strike 12?

6 strikes have 5 **gaps**, so 1 s each. 12 strikes have 11 gaps: **11 s**.

### 10. Hour hand sweep

From 8 am to 2 pm is 6 hours: $6 \times 30 = 180^\circ$.

## Practice set

1. Angle at 5:15.
2. When do the hands overlap between 1 and 2?
3. A clock loses 2 min per hour, set right at noon. What does it show at 6 pm true time?
4. How many times are the hands at right angles from noon to midnight?

**Answers:** 1) $\vert 150 - 82.5 \vert = 67.5^\circ$. 2) $\frac{60}{11} = 5\frac5{11}$ min past 1. 3) 5:48. 4) 22.

## Extra worked problems

### More angles

At 2:15: $\vert 60 - 82.5 \vert = 22.5^\circ$. At 6:10: $\vert 180 - 55 \vert = 125^\circ$.

### Overlap between 7 and 8

$M = \frac2{11} \times 210 = \frac{420}{11} = 38\frac2{11}$ min past 7.

### Opposite between 3 and 4

$M = \frac2{11}(90 + 180) = \frac{540}{11} = 49\frac1{11}$ min past 3.

### Choosing the sign

For a given angle there are usually two times in the hour: before the minute hand catches the hour hand and after it passes. Keep only answers with $0 \le M < 60$.

## Common mistakes

- Forgetting that the hour hand moves between hour marks.
- Counting overlaps as 12 per 12 hours, or right angles as 48 per day.
- Counting strikes instead of gaps.
- Leaving a reflex angle when the smaller one is asked.

## Exam notes

**Memorise:** $\theta = \vert 30H - 5.5M \vert$; overlap 22, straight 22, right 44 per day; correct overlap gap $65\frac5{11}$.

**Likely questions**

- *Angle moved by the minute hand in 20 min?* $120^\circ$.
- *How often do the hands coincide between 11 and 1?* Once, at 12.
- *Relative speed of the hands?* $5.5^\circ$ per minute.
