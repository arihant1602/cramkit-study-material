---
title: "Error Correction: Hamming Code"
summary: "Covers FEC vs ARQ, deriving the Hamming redundancy bound 2^r >= m + r + 1, power-of-two parity placement, syndrome-based single-bit correction, extended SECDED Hamming code, two Python-verified worked examples ((7,4) and (12,8)), and burst-error interleaving."
---

# Error Correction: Hamming Code

Detecting an error only lets the receiver throw the frame away and ask for a resend — which works poorly on **one-way links** (broadcasts) or **ultra-long-delay links** (deep-space probes, satellites). **Forward Error Correction (FEC)** embeds enough mathematical redundancy so the receiver **locates and fixes** corrupted bits *immediately*, with zero retransmission!

---

## 1. FEC vs. ARQ

| Feature | ARQ *(Error Detection + Retransmission)* | FEC *(Error Correction — e.g., Hamming)* |
| --- | --- | --- |
| **Action on error** | Discard frame; ask sender to resend | **Fix bits directly** at receiver |
| **Overhead on clean link** | Very low (e.g., 32-bit CRC per 1,500 B) | Higher (continuous redundant bits) |
| **Return channel needed?** | **Yes** (for ACKs / timeouts) | **No** (works simplex / multicast) |
| **Best suited for** | Low-BER, low-RTT links (Ethernet, TCP) | High-RTT (space/sat), real-time, ECC RAM |

---

## 2. Derivation of Hamming Code Sizing Bound

- **Goal:** Correct **any single-bit error** ($t = 1$) in an $n$-bit codeword containing $m$ data bits and $r$ parity bits ($n = m + r$).

- **Distance requirement:** For single-bit correction, $d_{\min} \ge 2t + 1 = \mathbf{3}$.

- **Pigeonhole / Syndrome derivation:**
  - The $r$ parity check bits form an $r$-bit binary number (**syndrome**), giving exactly **$2^r$** possible values.
  - Those $2^r$ values must uniquely distinguish:
    - **$1$** state representing **"no error"** (`000...0`), AND
    - **$n = m + r$** states, one for a single-bit flip at **each** of the $n$ codeword positions.
  - Therefore:

$$2^r \ge m + r + 1$$

- **Common Hamming Code Sizes:**

| Data Bits ($m$) | Min Parity Bits ($r$) | Codeword ($n = m + r$) | Notation | Check ($2^r \ge m + r + 1$) | Efficiency ($m/n$) |
| --- | --- | --- | --- | --- | --- |
| $4$ | $3$ | $7$ | **Hamming (7, 4)** | $8 \ge 8$ *(perfect!)* | $57.1\%$ |
| $8$ | $4$ | $12$ | **Hamming (12, 8)** | $16 \ge 13$ | $66.7\%$ |
| $11$ | $4$ | $15$ | **Hamming (15, 11)** | $16 \ge 16$ *(perfect!)* | $73.3\%$ |
| $64$ *(ECC RAM)* | $7$ *(+1 SECDED = 8)* | $71$ *(72)* | **Hamming (72, 64)** | $128 \ge 72$ | $88.9\%$ |

---

## 3. Why Parity Bits Sit at Powers of Two

Number all codeword positions **$1, 2, 3, \dots, n$** (1-indexed!).

- **Parity positions:** $r_1, r_2, r_4, r_8, \dots$ sit at powers of two ($2^0, 2^1, 2^2, 2^3, \dots$).
- **Data positions:** Fill all remaining slots ($3, 5, 6, 7, 9, 10, 11, 12, \dots$).

- **Why this works like magic:** Write every position index in binary:

| Position | Binary Index | Covered by $r_1$ *(bit 0 = 1)* | Covered by $r_2$ *(bit 1 = 1)* | Covered by $r_4$ *(bit 2 = 1)* | Covered by $r_8$ *(bit 3 = 1)* |
| --- | --- | --- | --- | --- | --- |
| `1` ($r_1$) | `0001` | Yes | — | — | — |
| `2` ($r_2$) | `0010` | — | Yes | — | — |
| `3` ($d$) | `0011` | Yes | Yes | — | — |
| `4` ($r_4$) | `0100` | — | — | Yes | — |
| `5` ($d$) | `0101` | Yes | — | Yes | — |
| `6` ($d$) | `0110` | — | Yes | Yes | — |
| `7` ($d$) | `0111` | Yes | Yes | Yes | — |
| `8` ($r_8$) | `1000` | — | — | — | Yes |
| `9` ($d$) | `1001` | Yes | — | — | Yes |
| `10` ($d$) | `1010` | — | Yes | — | Yes |
| `11` ($d$) | `1011` | Yes | Yes | — | Yes |
| `12` ($d$) | `1100` | — | — | Yes | Yes |

- **Key consequence:** Each parity bit $r_{2^j}$ independently validates **bit $j$** of the flipped position's binary number!
- When a single bit at position $p$ flips, *every* parity bit whose index bit is `1` in $p$'s binary representation fails — so reading the parity check bits **$(c_r \dots c_4 c_2 c_1)_2$** literally spells out the integer **$p$**!

---

## 4. Step-by-Step Encoding and Decoding Rules

### 4.1 Sender (Encoding)

- **Step 1:** Find the smallest $r$ such that $2^r \ge m + r + 1$.
- **Step 2:** Place parity placeholders at $1, 2, 4, 8, \dots$ and fill remaining slots sequentially with data bits.
- **Step 3:** Compute each parity bit $r_k$ so the XOR of all positions it covers equals:
  - **`0`** for **even parity** (total `1`s in the group is even), OR
  - **`1`** for **odd parity** (total `1`s in the group is odd).

### 4.2 Receiver (Syndrome Decoding)

- **Step 1:** Recompute parity checks $c_1, c_2, c_4, \dots$ across **all** covered bits (including the received parity bit itself!).
  - For **even parity:** $c_k = \bigoplus$ of group (`0` = OK, `1` = parity failed).
  - For **odd parity:** $c_k = 1 \oplus \bigoplus$ of group (`0` = OK, `1` = parity failed).

- **Step 2:** Assemble the binary **syndrome** $S = (c_{2^{r-1}} \dots c_4 c_2 c_1)_2$ (MSB = highest parity bit!).

- **Step 3:** Interpret $S$:
  - **$S = 0$:** No single-bit error detected; accept codeword.
  - **$S = p > 0$:** Flip bit at **1-indexed position $p$** to correct it!

- **Step 4:** Remove power-of-two parity positions to extract the original $m$ data bits.

---

## 5. Worked Example 1: Hamming (7, 4) — Data `1011` (Even Parity)

*(Verified in Python! Matches Lab Experiment 3 format.)*

### Encoding

- **Step 1 (Size):** $m = 4 \implies 2^3 = 8 \ge 4 + 3 + 1 = 8 \implies r = 3$, $n = 7$.

- **Step 2 (Place bits left-to-right):**

| Position | `1` | `2` | `3` | `4` | `5` | `6` | `7` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Label | $r_1$ | $r_2$ | $d_1$ | $r_4$ | $d_2$ | $d_3$ | $d_4$ |
| Value | `?` | `?` | **`1`** | `?` | **`0`** | **`1`** | **`1`** |

- **Step 3 (Compute even-parity bits via XOR):**
  - $r_1$ covers `{3, 5, 7}`: $1 \oplus 0 \oplus 1 = \mathbf{0}$
  - $r_2$ covers `{3, 6, 7}`: $1 \oplus 1 \oplus 1 = \mathbf{1}$
  - $r_4$ covers `{5, 6, 7}`: $0 \oplus 1 \oplus 1 = \mathbf{0}$

- **Transmitted 7-bit codeword:** **`0 1 1 0 0 1 1`**

### Error Injection at Position 5 & Correction

- **Received word (bit 5 flipped `0 -> 1`):** `0 1 1 0` **`1`** `1 1`

- **Recompute syndrome checks (even parity):**
  - $c_1$ (pos `1, 3, 5, 7`): $0 \oplus 1 \oplus 1 \oplus 1 = \mathbf{1}$
  - $c_2$ (pos `2, 3, 6, 7`): $1 \oplus 1 \oplus 1 \oplus 1 = \mathbf{0}$
  - $c_4$ (pos `4, 5, 6, 7`): $0 \oplus 1 \oplus 1 \oplus 1 = \mathbf{1}$

- **Syndrome:** $c_4 c_2 c_1 = \mathbf{101_2 = 5_{10}}$.

- **Correction:** Flip bit **5** (`1 -> 0`) $\rightarrow$ **`0 1 1 0 0 1 1`**.

- **Extract data (pos `3, 5, 6, 7`):** **`1011`** (exact recovery!).

---

## 6. Worked Example 2: Hamming (12, 8) — Data `10011010` (Even Parity)

*(Verified in Python!)*

### Encoding

- **Step 1 (Size):** $m = 8$. Try $r = 3$: $8 < 12$ (fails). Try $r = 4$: $2^4 = 16 \ge 8 + 4 + 1 = 13$ $\implies r = 4$, $n = 12$.

- **Step 2 (Place data bits `d1..d8 = 10011010`):**

| Pos | `1` | `2` | `3` | `4` | `5` | `6` | `7` | `8` | `9` | `10` | `11` | `12` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Role | $r_1$ | $r_2$ | $d_1$ | $r_4$ | $d_2$ | $d_3$ | $d_4$ | $r_8$ | $d_5$ | $d_6$ | $d_7$ | $d_8$ |
| Bit | `?` | `?` | `1` | `?` | `0` | `0` | `1` | `?` | `1` | `0` | `1` | `0` |

- **Step 3 (Compute even-parity bits):**
  - $r_1$ covers `{3, 5, 7, 9, 11}`: $1 \oplus 0 \oplus 1 \oplus 1 \oplus 1 = \mathbf{0}$
  - $r_2$ covers `{3, 6, 7, 10, 11}`: $1 \oplus 0 \oplus 1 \oplus 0 \oplus 1 = \mathbf{1}$
  - $r_4$ covers `{5, 6, 7, 12}`: $0 \oplus 0 \oplus 1 \oplus 0 = \mathbf{1}$
  - $r_8$ covers `{9, 10, 11, 12}`: $1 \oplus 0 \oplus 1 \oplus 0 = \mathbf{0}$

- **Transmitted 12-bit codeword:** **`0 1 1 1 0 0 1 0 1 0 1 0`**

### Error Injection at Position 10 & Correction

- **Received word (bit 10 flipped `0 -> 1`):** `0 1 1 1 0 0 1 0 1` **`1`** `1 0`

- **Syndrome checks:**
  - $c_1$ (`1,3,5,7,9,11`): $0 \oplus 1 \oplus 0 \oplus 1 \oplus 1 \oplus 1 = \mathbf{0}$
  - $c_2$ (`2,3,6,7,10,11`): $1 \oplus 1 \oplus 0 \oplus 1 \oplus 1 \oplus 1 = \mathbf{1}$
  - $c_4$ (`4,5,6,7,12`): $1 \oplus 0 \oplus 0 \oplus 1 \oplus 0 = \mathbf{0}$
  - $c_8$ (`8,9,10,11,12`): $0 \oplus 1 \oplus 1 \oplus 1 \oplus 0 = \mathbf{1}$

- **Syndrome:** $c_8 c_4 c_2 c_1 = \mathbf{1010_2 = 10_{10}}$.

- **Correction:** Flip bit **10** (`1 -> 0`) $\rightarrow$ `011100101010` $\rightarrow$ extract data = **`10011010`**!

---

## 7. Extended Hamming Code — SECDED

Standard Hamming has $d_{\min} = 3$: **a double-bit error silently miscorrects a third healthy bit!** Adding **one overall even-parity bit $p_0$** (at position `0`, covering *every* bit in the codeword) bumps distance to **$d_{\min} = 4$** — yielding **SECDED** (*Single Error Correction, Double Error Detection*, used in server ECC RAM!).

| Syndrome $S$ | Overall Parity Check $p_{\text{all}}$ | Diagnosis | Action |
| --- | --- | --- | --- |
| $S = 0$ | `0` (even) | **No error** | Accept codeword |
| $S \ne 0$ | `1` (odd) | **1-bit error** (in pos $S$) | **Correct** bit $S$! |
| $S = 0$ | `1` (odd) | **1-bit error in $p_0$ itself** | Flip $p_0$; data intact |
| $S \ne 0$ | `0` (even) | **Double-bit error!** | **Uncorrectable** — raise alert / request resend |

- **Double-bit check on (7, 4) + $p_0$:**
  - Valid codeword `0110011` has four `1`s $\implies p_0 = 0$ (`0 0110011`).
  - Flip positions **3 and 5** $\implies$ `0 0100111`.
  - Syndrome $S = 110_2 = 6 \ne 0$, overall parity $= 0$ (even, four `1`s!) $\implies$ **Uncorrectable double error caught!**

---

## 8. Handling Burst Errors: Interleaving & Reed–Solomon

Hamming corrects only **1 bit per codeword** — a 4-bit noise burst wrecks it. Real systems solve bursts in two ways:

- **Bit Interleaving:**
  - Write $k$ Hamming codewords into rows of a matrix, then **transmit column by column**!
  - A burst of $k$ consecutive flipped bits hits **at most 1 bit per codeword** — so Hamming fixes every single one after de-interleaving!

- **Reed–Solomon (RS) Codes:**
  - Operate on **multi-bit symbols** (e.g., 8-bit bytes) instead of single bits — ideal for fixing burst errors on QR codes, CDs/DVDs, 5G, and deep-space probes.

---

## 9. Common Mistakes and Misconceptions

- **Mistake 1: Reading the syndrome backwards (`c1 c2 c4` instead of `c4 c2 c1`).**
  - *Fix:* $c_1$ is the **LSB** ($2^0$), $c_4$ is bit $2^2$, $c_8$ is bit $2^3$. Always write `(c_8 c_4 c_2 c_1)_2`!

- **Mistake 2: Putting `0`-indexed positions instead of `1`-indexed.**
  - *Fix:* In standard Hamming, parity positions are **`1, 2, 4, 8`**, never `0, 1, 3, 7` (position `0` means *no error*!).

- **Mistake 3: Forgetting to include the received parity bit $r_k$ when computing syndrome $c_k$.**
  - *Fix:* At the *sender*, XOR only the data positions in group $k$. At the *receiver*, XOR the **entire** group including $r_k$!

- **Mistake 4: Assuming Hamming fixes 2-bit errors.**
  - *Fix:* Standard Hamming has $d_{\min} = 3$ — it fixes **1-bit** errors only, and actually *corrupts* a 3rd bit on double-bit errors unless extended with $p_0$ (SECDED).

---

## 10. Exam Notes

### Memorisation Checklist

- [ ] Sizing inequality: **$2^r \ge m + r + 1$** ($m = 4 \to r = 3$; $m = 8 \to r = 4$; $m = 11 \to r = 4$)
- [ ] Parity bits at **1-indexed powers of 2**: $1, 2, 4, 8, \dotsc$
- [ ] Coverage: $r_1$ = odd positions (`1,3,5,7,9,11`), $r_2$ = (`2,3,6,7,10,11`), $r_4$ = (`4,5,6,7,12`), $r_8$ = (`8,9,10,11,12`)
- [ ] Syndrome MSB-first: `(c_8 c_4 c_2 c_1)_2` = exact flipped position (`0` = no error)
- [ ] SECDED: add overall parity $p_0$ ($d_{\min} = 4$) to detect 2-bit errors ($S \ne 0$ and overall parity OK)
- [ ] Interleaving spreads a burst error across multiple single-error-correcting codewords

### Likely Exam Questions & Short Answers

1. **Derive the minimum number of parity bits $r$ needed to single-bit-error-correct an $m$-bit message.**
   An $n = m + r$-bit codeword has $n$ single-bit error locations plus $1$ no-error state ($m + r + 1$ states). An $r$-bit syndrome produces $2^r$ patterns, so $2^r \ge m + r + 1$.

2. **How many parity bits are required for a 16-bit data word in standard Hamming code?**
   Test $r = 4$: $2^4 = 16 < 16 + 4 + 1 = 21$ (fails). Test $r = 5$: $2^5 = 32 \ge 16 + 5 + 1 = 22$ $\implies$ **$r = 5$ parity bits** (codeword length $21$).

3. **Why does standard Hamming code miscorrect a double-bit error, and how does SECDED solve it?**
   Standard Hamming has $d_{\min} = 3$, so two bit flips place a received word at distance 1 from a *different* valid codeword, flipping a healthy 3rd bit. Adding one overall parity bit $p_0$ raises $d_{\min}$ to $4$; a double error yields $S \ne 0$ with valid overall parity, flagging it as uncorrectable.

4. **Encode `1011` with even-parity Hamming (7,4) and decode `0110111`.**
   Encoded codeword: `0110011`. Syndrome for `0110111`: $c_4=1, c_2=0, c_1=1 \Rightarrow 101_2 = 5$. Flip position 5 $\rightarrow$ `0110011` $\rightarrow$ data **`1011`**.

5. **How does interleaving enable Hamming codes to tolerate burst errors?**
   By transmitting columns of a matrix of $k$ Hamming codewords, a burst of $k$ consecutive flipped bits hits at most 1 bit per codeword, letting Hamming correct every affected bit after de-interleaving.
