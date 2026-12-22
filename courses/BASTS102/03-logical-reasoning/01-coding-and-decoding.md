---
title: "Coding and Decoding"
summary: "Letter shifts, reverse alphabet, position sums, substitution and sentence codes, with a method for cracking each."
---

# Coding and Decoding

## The idea

A word or sentence is rewritten by a hidden **rule**. Find the rule from the example, then apply it (**coding**) or reverse it (**decoding**).

## Positions you must know

| A | B | C | D | E | F | G | H | I | J | K | L | M |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
| Z | Y | X | W | V | U | T | S | R | Q | P | O | N |
| 26 | 25 | 24 | 23 | 22 | 21 | 20 | 19 | 18 | 17 | 16 | 15 | 14 |

- **EJOTY** gives 5, 10, 15, 20, 25.
- **Opposite letters** (A-Z, B-Y, M-N) have positions adding to **27**.
- Shifts wrap around: after Z comes A (work modulo 26).

## Method

1. Write positions under the word and under the code.
2. Look at the **difference** letter by letter: constant, alternating or growing?
3. If differences look random, check: reversed order, opposite letters, swapped pairs.
4. Test the rule on **every** letter before using it.

| Rule type | Example |
| --- | --- |
| Constant shift | CAT to DBU (+1) |
| Alternating shift | +2, −1, +2, −1 |
| Progressive shift | +1, +2, +3 |
| Opposite letters | BOOK to YLLP |
| Reversal plus shift | reverse, then +1 |
| Numbers | sum or product of positions |

## Solved problems

### 1. Constant shift (easy)

MANGO is written NBOHP (+1). APPLE is **BQQMF**.

### 2. Alternating shift

With +2, −1 alternately, TIGER becomes:

| Letter | T | I | G | E | R |
| --- | --- | --- | --- | --- | --- |
| Shift | +2 | −1 | +2 | −1 | +2 |
| Code | V | H | I | D | T |

Answer **VHIDT**.

### 3. Progressive shift

HOUSE with shifts +1 to +5: H→I, O→Q, U→X, S→W, E→J: **IQXWJ**.

### 4. Opposite letters

BOOK: B(2)→Y(25), O(15)→L(12), K(11)→P(16): **YLLP**. Likewise WIZARD becomes DRAZIW, which happens to be the word backwards.

### 5. Decoding

A code shifts each letter by +3. What is FDW? Shift back by 3: **CAT**.

### 6. Reverse then shift

PLANT reversed is TNALP. Add 1: **UOBMQ**.

### 7. Number codes

If CAT = 24 (sum of positions), then DOG $= 4 + 15 + 7 = 26$.

If BAD = 21, the rule could be (sum of positions) x (number of letters): $(2+1+4) \times 3 = 21$.

> [!TIP]
> One example can fit several rules. Use a second example or the options to decide.

### 8. Sentence coding

In a code language:

- "pit na sa" means "sky is blue"
- "na ko re" means "blue and green"
- "sa lo" means "sky high"

Find the code for "is".

- Sentences 1 and 2 share word "blue" and code **na**, so na = blue.
- Sentences 1 and 3 share "sky" and **sa**, so sa = sky.
- What remains in sentence 1 is **pit** = is.

### 9. Substitution chain

If white is called blue, blue is called red, red is called yellow, what is the colour of blood?

Blood is red, and red is called **yellow**. Answer the real property first, then translate once.

### 10. Conditional coding (placement level)

Letters R, E, A, T code to 5, 2, 8, 3. Condition: if the first and last letters are both vowels, swap their codes.

- TEAR: T and R are not both vowels, so **3 2 8 5**.
- EAT: first E is a vowel, last T is not, so **2 8 3**.
- ARE: first A and last E are both vowels. Normal code 8 5 2, swapped: **2 5 8**.

## Practice set

1. If KING is coded LJOH, code FORT.
2. If each letter is replaced by its opposite, code KING.
3. CLOUD with +3.
4. Find the value of ZEBRA as a sum of positions.

**Answers:** 1) GPSU. 2) PRMT. 3) FORXG. 4) $26+5+2+18+1 = 52$.

## Extra worked problems

1. **Shift by two:** DELHI with +2 is **FGNJK**.
2. **Position sum:** CODE $= 3 + 15 + 4 + 5 = 27$.
3. **Digit substitution:** if ROSE is 6821 and CHAIR is 73456, then each letter has a fixed digit: R 6, O 8, S 2, E 1, C 7, H 3, A 4, I 5. SEARCH is **214673**.

## Cracking order when stuck

| Look at | Sign |
| --- | --- |
| word length | longer code means letters are added or doubled |
| same letters in the code | substitution keeps repeats in the same places |
| first code letter against **last** word letter | reversal |
| code letters far down the alphabet for early letters | opposite letters |

## Common mistakes

- Checking only the first two letters of the pattern.
- Miscounting when wrapping past Z.
- Applying the rule in the coding direction when the question asks to decode.
- In sentence codes, assuming word order is preserved. It usually is not.

## Exam notes

**Memorise:** positions, EJOTY, opposite pairs sum to 27.

**Likely questions**

- *Opposite of G?* $27 - 7 = 20$, T.
- *Shift +1 on ZOO?* APP.
- *How do you solve sentence codes?* Compare two sentences, match the common word with the common code, eliminate.
