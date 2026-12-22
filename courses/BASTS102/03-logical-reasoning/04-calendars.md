---
title: "Calendars"
summary: "Odd days, leap years, finding the weekday of a date and which years repeat a calendar."
---

# Calendars

## Odd days

The week repeats every 7 days, so only the remainder matters. **Odd days** $=$ (number of days) mod 7.

| Period | Days | Odd days |
| --- | --- | --- |
| Ordinary year | 365 | 1 |
| Leap year | 366 | 2 |
| 100 years | 24 leap, 76 ordinary | 5 |
| 200 years | | 3 |
| 300 years | | 1 |
| 400 years | | 0 |

**Why 100 years give 5:** $76 \times 1 + 24 \times 2 = 124$, and $124 \bmod 7 = 5$. The 400th year is leap, so 400 years give $4 \times 5 + 1 = 21$, which is 0.

## Leap year rule

A year is leap if it is divisible by 4, except century years, which must be divisible by 400. So 2000 was leap, 1900 and 2100 are not.

## Month odd days (ordinary year)

| Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 | 0 | 3 | 2 | 3 | 2 | 3 | 3 | 2 | 3 | 2 | 3 |

In a leap year February contributes 1.

## Finding the weekday

Count odd days of: completed centuries, completed years after that, completed months, then the date. Take mod 7.

| Remainder | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Day | Sun | Mon | Tue | Wed | Thu | Fri | Sat |

This works because 1 January of year 1 (Gregorian count) is a Monday.

## Solved problems

### 1. Weekday of 15 August 1947

- 1600 years: 0 odd days. Next 300 years: 1.
- Years 1901 to 1946: 11 leap and 35 ordinary, $35 + 22 = 57$, giving 1.
- Jan to Jul 1947: $3+0+3+2+3+2+3 = 16$, giving 2.
- Date 15: 1.
- Total $1 + 1 + 2 + 1 = 5$: **Friday**.

### 2. 26 January 1950

- 1900 years as before: 1.
- Years 1901 to 1949: 12 leap, 37 ordinary, $37 + 24 = 61$, giving 5.
- Date 26: 5.
- Total $1+5+5 = 11$, $11 \bmod 7 = 4$: **Thursday**.

### 3. Next year's New Year

1 January 2025 was a Wednesday. 2025 is ordinary, so 1 January 2026 is **Thursday**.

### 4. Days later

22 December 2026 is a Tuesday. 100 days later: $100 \bmod 7 = 2$, so **Thursday** (1 April 2027).

### 5. Same calendar

Two years share a calendar if they start on the same weekday **and** both are leap or both ordinary. Add odd days year by year until the total is a multiple of 7.

| Year | Next with the same calendar |
| --- | --- |
| 2023 | 2034 |
| 2024 | 2052 |
| 2025 | 2031 |
| 2026 | 2037 |

A leap year's calendar usually returns after 28 years.

### 6. Last day of a century

The odd days of 100, 200, 300, 400 years are 5, 3, 1, 0: Friday, Wednesday, Monday, Sunday. So the last day of a century can **never** be Tuesday, Thursday or Saturday.

### 7. Friday the 13th

In 2026 the 13th is a Friday in **February, March and November**.

### 8. Months with identical start

In an ordinary year, January and October start on the same day because the odd days from January to September total a multiple of 7: $3+0+3+2+3+2+3+3+2 = 21$. Similarly February, March and November match.

### 9. Relative dates (placement level)

The 5th of a month is a Tuesday. What day is 4 days after the 21st?

21st $-$ 5th $= 16$ days, plus 4 $= 20$. $20 \bmod 7 = 6$. Tuesday plus 6 is **Monday**.

## Practice set

1. Odd days in 61 days.
2. Weekday of 15 August 2026 (1 January 2026 is Thursday).
3. Leap years from 1 to 100.
4. If today is Sunday, what is the day after 45 days?

**Answers:** 1) 5. 2) Days elapsed $31+28+31+30+31+30+31+14 = 226$, $226 \bmod 7 = 2$, **Saturday**. 3) 24. 4) Wednesday.

## Extra worked problems

| Date | Working clue | Day |
| --- | --- | --- |
| 26 January 2026 | 25 days after Thursday 1 January, $25 \bmod 7 = 4$ | Monday |
| 1 January 2027 | 2026 is ordinary, one day after Thursday | Friday |
| 29 February 2000 | 59 days after Saturday 1 January 2000, $59 \bmod 7 = 3$ | Tuesday |

## Shifting a date by one year

The same date next year moves **1** weekday ahead, or **2** if a 29 February lies between the two dates.

- 1 March 2023 to 1 March 2024 crosses 29 February 2024: 2 days.
- 1 March 2024 to 1 March 2025 does not: 1 day.

## Common mistakes

- Treating 1900 as a leap year.
- Including the current year or month among the completed ones.
- Using 28 February odd days for a leap year date after February.
- Matching only the start day when finding the same calendar.

## Exam notes

**Memorise:** odd days table, month codes, leap rule.

**Likely questions**

- *Odd days in 400 years?* 0, so the calendar repeats every 400 years.
- *Probability a random leap year has 53 Mondays?* $2/7$.
- *Is 2100 a leap year?* No.
