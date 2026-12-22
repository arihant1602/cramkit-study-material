---
title: "Error Detection: Internet Checksum and CRC"
summary: "Covers single-bit vs burst errors, Hamming distance bounds, parity and 2D parity, the 16-bit Internet Checksum with end-around carry and weaknesses, CRC GF(2) polynomial arithmetic, burst-error detection theorems, hardware shift registers, and three Python-verified CRC examples."
---

# Error Detection: Internet Checksum and CRC

Electrical noise, lightning, crosstalk, and wireless fading inevitably flip bits inside real frames. Rather than trusting corrupted payloads blindly, protocols append **redundant check bits** so receivers detect errors immediately and discard (or request retransmission of) damaged frames.

---

## 1. Error Types and Hamming Distance

### 1.1 Single-Bit vs. Burst Errors

- **Single-bit error:** Exactly **1 bit** in a frame flips (`0 -> 1` or `1 -> 0`). Rare on wired/wireless channels where noise lasts longer than one nanosecond bit.

- **Burst error (length $L$):** Two or more corrupted bits spanning a window of $L$ bits — counted from the **first** corrupted bit to the **last** corrupted bit (middle bits need *not* all be flipped!).
  - *Example:* If bits 3 and 7 flip, burst length $= 7 - 3 + 1 = \mathbf{5\text{ bits}}$.

### 1.2 Hamming Distance ($d_{\min}$)

- **Definition:** The **Hamming distance** $d(u, v)$ between two equal-length bit strings is the number of positions in which they differ (count of `1`s in $u \oplus v$).

- **Minimum Hamming distance ($d_{\min}$):** The smallest distance between *any* two distinct valid codewords in a code.

- **Fundamental coding bounds:**
  - **Detect up to $s$ bit errors:** $d_{\min} \ge s + 1$ (so flipping $\le s$ bits can never turn one valid codeword into another).
  - **Correct up to $t$ bit errors:** $d_{\min} \ge 2t + 1$ (spheres of radius $t$ around valid codewords never overlap).

---

## 2. Simple Parity and 2D Parity

- **Single Parity Bit (Even or Odd):**
  - Appends 1 bit so total count of `1`s is even (even parity) or odd (odd parity).
  - $d_{\min} = 2$ $\rightarrow$ detects **all odd** numbers of bit errors ($1, 3, 5, \dots$).
  - **Misses** *all* even-count errors ($2, 4, 6, \dots$) — catches only $\approx 50\%$ of burst errors!

- **Two-Dimensional (2D) Parity:**
  - Arranges data bytes as a matrix; computes a parity bit for **every row** and **every column** (plus corner parity).
  - Detects **1-, 2-, and 3-bit errors** (and **corrects** any single-bit error via the unique bad row + bad column intersection!).
  - **Blind spot:** A **4-bit rectangular** error pattern (two flipped bits in two same rows & columns) cancels both row and column checks and slips through!

---

## 3. The Internet Checksum (RFC 1071)

Used in **IPv4 headers**, **TCP**, and **UDP** because it computes extremely fast in ordinary software with simple integer addition.

### 3.1 Ones'-Complement Arithmetic Rules

- **Negative representation:** Invert every bit (`~x`). Zero has two forms (`+0 = 0x0000`, `-0 = 0xFFFF`).

- **End-around carry:** When adding 16-bit unsigned words, any carry bit spilling past bit 15 (`sum >> 16`) wraps back around and is **added into the LSB**! Repeat until no carry remains.

### 3.2 Exact Sender & Receiver Algorithms

- **Sender:**
  - Split data into **16-bit words** (pad final odd byte with `0x00`).
  - Set checksum field to `0x0000`.
  - Sum all 16-bit words using **ones'-complement addition** (fold carries back in).
  - Store the **bitwise complement** (`~sum & 0xFFFF`) in the checksum field.

- **Receiver:**
  - Sum all received 16-bit words **including the checksum field itself** using ones'-complement addition.
  - Because $S + \overline{S} = \text{0xFFFF}$, accept **only if** the folded sum equals **`0xFFFF`** (complement = **`0x0000`**).

---

### 3.3 Worked Checksum Example 1 (No Carry Overflow)

**Words:** `0x4500`, `0x0073`, `0x0000`

- **Sender sum:**
  - `0x4500 + 0x0073 + 0x0000 = 0x4573` (no carry beyond 16 bits).

- **Ones' complement (Checksum):**
  - `0xFFFF - 0x4573 =` **`0xBA8C`**

- **Transmitted words:** `0x4500`, `0x0073`, `0x0000`, **`0xBA8C`**

- **Receiver verification:**
  - `0x4500 + 0x0073 + 0x0000 + 0xBA8C =` **`0xFFFF`** (complement = `0x0000` $\rightarrow$ **Accepted!**).

---

### 3.4 Worked Checksum Example 2 (WITH End-Around Carry!)

**Words:** `0xF203`, `0xF4F5`, `0xF6F7`

- **Step 1 (Add first two words):**
  - `0xF203 + 0xF4F5 = 0x1E6F8` (carry = `1`).
  - Fold carry: `0xE6F8 + 0x0001 = 0xE6F9`.

- **Step 2 (Add third word):**
  - `0xE6F9 + 0xF6F7 = 0x1DDF0` (carry = `1`).
  - Fold carry: `0xDDF0 + 0x0001 =` **`0xDDF1`**.
  - *(Equivalently, add all at once: `0x2DDEF` $\rightarrow$ `0xDDEF + 0x0002 = 0xDDF1`!)*

- **Step 3 (Checksum):**
  - `~0xDDF1 = 0xFFFF - 0xDDF1 =` **`0x220E`**.

- **Receiver verification:**
  - `0xF203 + 0xF4F5 + 0xF6F7 + 0x220E = 0x2FFFD` (carry = `2`).
  - Fold carry: `0xFFFD + 0x0002 =` **`0xFFFF`** (complement = `0x0000` $\rightarrow$ **Accepted!**).

---

### 3.5 Weaknesses and Why It Survives

- **Cancelling-error blind spot (defeats checksum!):**
  - Corrupt `0x4500` $\to$ `0x4504` (`+4`) and `0x0073` $\to$ `0x006F` (`-4`).
  - Sum stays `0x4504 + 0x006F + 0x0000 + 0xBA8C =` **`0xFFFF`** — **2 errors go completely undetected!**
  - Also blind to **swapped 16-bit words** (addition is commutative!).

- **Why IP/TCP/UDP still use it:**
  - Fast integer addition in software (zero lookup tables or hardware shifts needed).
  - Acts only as a **secondary "last line of defense"** above strong link-layer CRCs (like Ethernet's CRC-32) — catching rare router-RAM flips or driver bugs.
  - *(Note: IPv6 dropped the L3 header checksum entirely to speed up routers, relying on L2 CRC + L4 checksums!)*

---

## 4. Cyclic Redundancy Check (CRC)

**CRC** is the gold-standard link-layer error-detection code (used in Ethernet, Wi-Fi, PPP, HDLC, ZIP, PNG). It treats bit strings as polynomials over the finite field **GF(2)**.

### 4.1 GF(2) Polynomial Arithmetic Rules

- **Mapping:** Bit string $b_{n-1} b_{n-2} \dots b_1 b_0$ represents polynomial $b_{n-1} x^{n-1} + \dots + b_1 x + b_0$.
  - Example: `10011` $\iff$ $x^4 + x + 1$ (degree $k = 4$, length $= k + 1 = 5$ bits).

- **Addition & Subtraction = Bitwise XOR:**
  - No carries, no borrows!
  - `1 + 1 = 0`, `1 - 1 = 0`, `1 + 0 = 1`, `0 + 0 = 0`.
  - Division shifts the divisor right and XORs whenever the current leading bit is `1`.

### 4.2 Sender & Receiver Procedure

Given $m$-bit message $M(x)$ and degree-$k$ generator polynomial $G(x)$ (`k + 1` bits long):

- **Sender:**
  - Append **$k$ zero bits** to $M$ (forming $M(x) \cdot x^k$).
  - Divide $M(x) \cdot x^k$ by $G(x)$ in GF(2).
  - The **$k$-bit remainder** is the **CRC / FCS** ($R(x)$).
  - Transmit codeword $T(x) = M(x) \cdot x^k \oplus R(x)$ (simply replace the $k$ trailing zeros with $R$).
  - *Invariant:* $T(x)$ is **guaranteed evenly divisible by $G(x)$**!

- **Receiver:**
  - Divide received $T'(x) = T(x) \oplus E(x)$ by $G(x)$ (where $E(x)$ is the channel error polynomial).
  - Since $T(x) \bmod G(x) = 0$, the remainder (**syndrome**) equals $E(x) \bmod G(x)$.
  - **Remainder $= 0$:** Accept frame as (most likely) error-free.
  - **Remainder $\ne 0$:** Error guaranteed — **drop frame!**

*(Undetected error happens **if and only if** $E(x) \ne 0$ is an exact multiple of $G(x)$!)*

---

### 4.3 Hardware Shift-Register Implementation

- A degree-$k$ CRC runs in hardware using a **$k$-bit shift register** and **XOR gates** positioned before bit stage $i$ wherever $G(x)$ has coefficient $x^i = 1$.
- Message bits clock in MSB-first at **full line speed** (even 100 Gbps!).
- After the last bit shifts through, the register directly holds the $k$-bit FCS — ideal for NIC trailers.

---

### 4.4 Standard CRC Polynomials & Burst-Error Guarantees

| Name | Generator Polynomial $G(x)$ | Check Bits ($k$) | Where Used |
| --- | --- | --- | --- |
| **CRC-8** | $x^8 + x^2 + x + 1$ | 8 | ATM HEC, SMBus, IoT sensors |
| **CRC-10** | $x^{10} + x^9 + x^5 + x^4 + x + 1$ | 10 | ATM AAL3/4 |
| **CRC-16-CCITT** | $x^{16} + x^{12} + x^5 + 1$ | 16 | PPP, HDLC, Bluetooth, X.25 |
| **CRC-32 (IEEE 802.3)** | $x^{32}+x^{26}+x^{23}+x^{22}+x^{16}+x^{12}+x^{11}+x^{10}+x^8+x^7+x^5+x^4+x^2+x+1$ | 32 | Ethernet, Wi-Fi, ZIP, PNG, GZIP |

#### Four Algebraic Detection Guarantees (Degree-$r$ Generator $G(x)$)

- **All single-bit errors** ($E(x) = x^i$):
  - **$100\%$ detected** if $G(x)$ has $\ge 2$ terms and constant term $+1$ (cannot divide $x^i$).

- **All double-bit errors** ($E(x) = x^i + x^j = x^j(x^{i-j} + 1)$):
  - **$100\%$ detected** if $G(x)$ does not divide $x^t + 1$ for any $1 \le t < n$ (true for primitive/standard generators up to max frame length).

- **All odd-count bit errors:**
  - **$100\%$ detected** if $(x + 1)$ divides $G(x)$ (equivalently, $G(x)$ has an **even number of `1` bits**).

- **Burst errors of length $L$:**
  - **$L \le r$:** **$100\%$ detected** (degree of burst polynomial $< r$).
  - **$L = r + 1$:** Detected with probability **$1 - 2^{-(r - 1)}$** (for CRC-32: $99.99999995\%$).
  - **$L > r + 1$:** Detected with probability **$1 - 2^{-r}$** (for CRC-32: $99.99999998\%$).

---

## 5. Three Fully Worked CRC Examples (Python-Verified)

### CRC Example 1: `M = 1101011011`, `G(x) = x⁴ + x + 1` (`10011`, $k = 4$)

- **Step 1 (Append 4 zeros):** `D = 11010110110000` (14 bits).

- **Step 2 (GF(2) long division step by step, 10 quotient bits):**

| Step $i$ | Window (5 bits) | Quotient Bit | Operation | Resulting 5-bit Window |
| --- | --- | --- | --- | --- |
| 0 | `11010` | `1` | `11010 ^ 10011` | `01001` |
| 1 | `10011` | `1` | `10011 ^ 10011` | `00000` |
| 2 | `00001` | `0` | bring down `1` (no XOR) | `00001` |
| 3 | `00010` | `0` | bring down `0` (no XOR) | `00010` |
| 4 | `00101` | `0` | bring down `1` (no XOR) | `00101` |
| 5 | `01011` | `0` | bring down `1` (no XOR) | `01011` |
| 6 | `10110` | `1` | `10110 ^ 10011` | `00101` |
| 7 | `01010` | `0` | bring down `0` (no XOR) | `01010` |
| 8 | `10100` | `1` | `10100 ^ 10011` | `00111` |
| 9 | `01110` | `0` | bring down `0` (no XOR) | **`01110`** |

- **Step 3 (FCS & Transmitted Frame):**
  - Last 4 bits = **`FCS = 1110`**.
  - **Transmitted codeword:** `T =` **`11010110111110`**.

- **Step 4 (Receiver clean check):** Dividing `11010110111110` by `10011` yields remainder **`0000`** $\rightarrow$ **No error!**

- **Step 5 (Simulated flip at bit 5 from left):**
  - Corrupted frame: `T' = 1101`**`1`**`110111110`.
  - Dividing `T'` by `10011` yields syndrome **`1010` $\ne$ `0000`** $\rightarrow$ **Error detected!**

---

### CRC Example 2: `M = 100100`, `G(x) = x³ + x² + 1` (`1101`, $k = 3$)

- **Step 1 (Append 3 zeros):** `D = 100100000` (9 bits).

- **Step 2 (GF(2) division):**

| Step $i$ | Window (4 bits) | Quotient | Operation | Result |
| --- | --- | --- | --- | --- |
| 0 | `1001` | `1` | `1001 ^ 1101` | `0100` |
| 1 | `1000` | `1` | `1000 ^ 1101` | `0101` |
| 2 | `1010` | `1` | `1010 ^ 1101` | `0111` |
| 3 | `1110` | `1` | `1110 ^ 1101` | `0011` |
| 4 | `0110` | `0` | no XOR | `0110` |
| 5 | `1100` | `1` | `1100 ^ 1101` | **`0001`** |

- **Result:** **`FCS = 001`**, **`T = 100100001`**, clean receiver remainder = **`000`**.
- **Flip bit 3:** `T' = 10`**`1`**`100001` $\rightarrow$ syndrome = **`110` $\ne$ `000`** $\rightarrow$ **Error detected!**

---

### CRC Example 3: `M = 11010011101100`, `G(x) = x³ + x + 1` (`1011`, $k = 3$)

- **Step 1 (Append 3 zeros):** `D = 11010011101100000` (17 bits).

- **Step 2 (GF(2) division):**
  - `i=0`: `1101 ^ 1011 = 0110` (`q=1`)
  - `i=1`: `1100 ^ 1011 = 0111` (`q=1`)
  - `i=2`: `1110 ^ 1011 = 0101` (`q=1`)
  - `i=3`: `1011 ^ 1011 = 0000` (`q=1`)
  - `i=4,5,6`: `0001`, `0011`, `0110` (`q=0,0,0`)
  - `i=7`: `1101 ^ 1011 = 0110` (`q=1`)
  - `i=8`: `1101 ^ 1011 = 0110` (`q=1`)
  - `i=9`: `1100 ^ 1011 = 0111` (`q=1`)
  - `i=10`: `1110 ^ 1011 = 0101` (`q=1`)
  - `i=11`: `1010 ^ 1011 = 0001` (`q=1`)
  - `i=12,13`: `0010`, `0100` (`q=0,0`)

- **Result:** **`FCS = 100`**, **`T = 11010011101100100`**, clean receiver remainder = **`000`**.
- **Flip bit 10:** `T' = 110100111`**`1`**`1100100` $\rightarrow$ syndrome = **`001` $\ne$ `000`** $\rightarrow$ **Error detected!**

### Quick Python CRC Verifier (Tested)

```python
def crc_remainder(bits: str, gen: str) -> str:
    k = len(gen) - 1
    buf = list(bits)
    for i in range(len(bits) - k):
        if buf[i] == "1":
            for j in range(len(gen)):
                buf[i + j] = "0" if buf[i + j] == gen[j] else "1"
    return "".join(buf[-k:])

msg, gen = "1101011011", "10011"
fcs = crc_remainder(msg + "0" * (len(gen) - 1), gen)
tx = msg + fcs
assert fcs == "1110" and crc_remainder(tx, gen) == "0000"
```

---

## 6. Comparison: Internet Checksum vs. CRC

| Aspect | Internet Checksum | CRC (e.g., CRC-32) |
| --- | --- | --- |
| **Arithmetic** | 16-bit ones'-complement addition | GF(2) polynomial division (XOR) |
| **Typical Layer** | L3 (IPv4) / L4 (TCP, UDP) | L2 (Ethernet, Wi-Fi, PPP, HDLC) |
| **Best Implementation** | Software (fast integer CPU ops) | Hardware (shift registers + XOR gates) |
| **Burst Error Protection** | Weak (cancelling errors slip through) | **Excellent** (100% up to degree $r$) |
| **Order-Swap Sensitivity** | Blind to swapped 16-bit words | Catches reordered bytes |

---

## 7. Common Mistakes and Misconceptions

- **Mistake 1: Appending `len(G)` zeros instead of `len(G) - 1` zeros.**
  - *Fix:* Generator degree $k = \text{len}(G) - 1$. Append exactly **$k$** zeros (e.g., 5-bit `10011` has $k = 4 \implies$ append **4** zeros!).

- **Mistake 2: Using normal binary subtraction (with borrows) instead of XOR in CRC.**
  - *Fix:* GF(2) has **no carries and no borrows** — `0 - 1 = 1` and `1 - 1 = 0`.

- **Mistake 3: Dropping the end-around carry in the Internet Checksum.**
  - *Fix:* Truncating to 16 bits without adding the overflow bit back breaks verification!

- **Mistake 4: Thinking a zero CRC remainder *proves* zero errors.**
  - *Fix:* It proves only that the error pattern $E(x)$ is not a non-zero non-multiple of $G(x)$ — an astronomically tiny chance ($2^{-32} \approx 2.3 \times 10^{-10}$ for long bursts with CRC-32) can still evade detection.

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Detect $s$ errors: $d_{\min} \ge s + 1$; Correct $t$ errors: $d_{\min} \ge 2t + 1$
- [ ] Internet Checksum: 16-bit ones'-complement sum + end-around carry + invert; receiver sum must equal **`0xFFFF`**
- [ ] Cancelling errors (`+k` in one word, `-k` in another) defeat the Internet Checksum
- [ ] CRC: degree $k = \text{len}(G) - 1$; append $k$ zeros; XOR division; transmit `M + FCS`; clean remainder = **`0`**
- [ ] Burst errors of length $L$: $L \le r \to 100\%$; $L = r + 1 \to 1 - 2^{-(r-1)}$; $L > r + 1 \to 1 - 2^{-r}$
- [ ] Factor `(x + 1)` catches all odd-count errors; constant term `+1` catches all single-bit errors

### Likely Exam Questions & Short Answers

1. **Why does the Internet Checksum fail to detect certain double-bit errors?**
   Because addition cancels opposing flips at identical bit positions across two words (`+2^i` in word A and `-2^i` in word B), leaving the sum — and checksum verification — unchanged.

2. **Compute the Internet Checksum for `0x4500`, `0x0073`, and `0x0000`.**
   Sum $= \text{0x4573}$ (no carry); ones' complement $= \text{0xFFFF} - \text{0x4573} = \text{0xBA8C}$.

3. **Find the CRC FCS for `M = 1101011011` with `G(x) = x⁴ + x + 1` (`10011`).**
   Append 4 zeros (`11010110110000`), divide by `10011` in GF(2) $\implies$ **`FCS = 1110`**, transmitted codeword **`11010110111110`**.

4. **State the probability of detecting a burst error of length $L$ using a degree-$r$ CRC generator.**
   $100\%$ for $L \le r$; $1 - 2^{-(r-1)}$ for $L = r + 1$; $1 - 2^{-r}$ for $L > r + 1$.

5. **Why does Ethernet use CRC-32 in hardware rather than the 16-bit Internet Checksum?**
   Shift-register XOR hardware computes CRC-32 at full line rate with far stronger burst-error detection ($100\%$ up to 32-bit bursts), whereas the checksum is designed for cheap software checks in IP/TCP/UDP headers.
