---
title: "Framing: PPP and HDLC"
summary: "Covers why framing is needed, byte-oriented sentinel (BISYNC, PPP) and byte-counting (DDCMP) framing, byte stuffing with DLE and 0x7D/0x20, bit-oriented HDLC framing with I/S/U frames and bit stuffing, clock-based SONET framing, and worked examples."
---

# Framing: PPP and HDLC

The Physical Layer delivers an endless, unpunctuated stream of bits (`0110100111010010`). **Framing** teaches the receiver exactly where each message begins and ends so upper layers receive complete, intact **frames** instead of scrambled fragments.

---

## 1. Why Framing Is Needed

- **Intuition:** Reading a book with no spaces, periods, or paragraph breaks turns sentences into unreadable soup. Frames act like sentences wrapped with unmistakable start/end markers.

- **Key challenges:**
  - **Boundary detection:** Receiver must lock onto the start and end of every frame reliably.
  - **Data transparency:** Arbitrary binary payloads (images, executables, floats) might accidentally contain the exact start/end pattern!
  - **Error recovery:** If noise destroys a boundary marker, the receiver must resynchronize cleanly on the next frame.

- **Three fundamental framing paradigms:**
  - **Byte-Oriented Framing:** Sentinel characters (**BISYNC**, **PPP**) or byte-count headers (**DDCMP**).
  - **Bit-Oriented Framing:** Bit-pattern flag + bit stuffing (**HDLC**, SDLC).
  - **Clock-Based Framing:** Fixed-duration frames locked to a master clock (**SONET/SDH**).

---

## 2. Byte-Oriented Framing (Sentinel & Byte-Counting)

### 2.1 Sentinel Approach — Classic BISYNC

- **Concept:** Marks frame boundaries with special ASCII control bytes:
  - `SYN` (synchronization), `STX` (start of text), `ETX` (end of text), `DLE` (data link escape).

- **Frame layout:** `SYN | SYN | Header | STX | Body (Payload) | ETX | CRC`

- **Byte (Character) Stuffing with `DLE`:**
  - **Sender rule:** Whenever `ETX`, `STX`, or `DLE` appears inside the payload, insert an extra **`DLE`** right before it (just like escaping `\"` inside a C string!).
  - **Receiver rule:** Upon seeing `DLE`, strip that escape `DLE` and treat the *very next* byte as literal data (never as a delimiter).

- **Worked BISYNC stuffing example:**
  - Original payload: `A  DLE  B  ETX  C`
  - Stuffed payload: `A  DLE DLE  B  DLE ETX  C`
  - Unstuffed at receiver: sees `DLE DLE` → outputs literal `DLE`; sees `DLE ETX` → outputs literal `ETX` → recovers `A  DLE  B  ETX  C`.

---

### 2.2 Modern Byte-Oriented Protocol — PPP (RFC 1662)

**Point-to-Point Protocol (PPP)** carries IPv4/IPv6 over dedicated serial links, DSL (`PPPoE`), and point-to-point ISP trunks.

```text
+------+------+------+----------+---------------------------+----------+------+
| Flag | Addr | Ctrl | Protocol |     Payload (Data)        | Checksum | Flag |
|  8b  |  8b  |  8b  |   16b    |  variable (def. 1500 B)   | 16b/32b  |  8b  |
+------+------+------+----------+---------------------------+----------+------+
  0x7E   0xFF   0x03
```

- **Field breakdown:**
  - **Flag (`0x7E` = `01111110`, 1 B):** Marks start and end of frame.
  - **Address (`0xFF`, 1 B):** Default broadcast value (unused on 2-node link).
  - **Control (`0x03`, 1 B):** Unnumbered information default (unused in basic mode).
  - **Protocol (2 B):** Demux key identifying the L3 payload (e.g., `0x0021` IPv4, `0x0057` IPv6, `0xC021` LCP).
  - **Payload (variable, default max 1,500 B):** Negotiable MRU (Maximum Receive Unit).
  - **Checksum / FCS (2 B default, or 4 B):** Despite the label "checksum," it is actually a **CRC** (CRC-16 or CRC-32)!

- **Dynamic Negotiation via LCP (Link Control Protocol):**
  - Uniquely, PPP's frame format is **negotiable** rather than hardcoded.
  - Peers exchange LCP frames inside PPP itself to agree on MRU payload size, 2 B vs 4 B FCS, compression, and authentication (`PAP`/`CHAP`).

- **PPP Byte Stuffing (RFC 1662 — Escape `0x7D`, XOR `0x20`):**
  - **Flag byte:** `0x7E` (`01111110`).
  - **Control Escape byte:** `0x7D` (`01111101`).
  - **Sender rule:** Replace any payload byte equal to `0x7E`, `0x7D` (or negotiated ASCII control chars `< 0x20`) with the 2-byte pair **`0x7D` followed by `(byte XOR 0x20)`**:
    - `0x7E` $\rightarrow$ **`0x7D 0x5E`** (since `0x7E ^ 0x20 = 0x5E`).
    - `0x7D` $\rightarrow$ **`0x7D 0x5D`** (since `0x7D ^ 0x20 = 0x5D`).
  - **Receiver rule:** Discard `0x7D` and XOR the following byte with `0x20` to restore the original byte.

> [!NOTE]
> **Two Course-Level Byte-Stuffing Conventions:**
> `Module-2.pdf` illustrates stuffing conceptually using `DLE`/`STX`/`ETX` (BISYNC style). Real-world **PPP (RFC 1662)** uses Flag `0x7E`, Escape `0x7D`, and **XOR `0x20`**. Knowing both prepares you for any exam prompt!

---

### 2.3 Byte-Counting Approach — DDCMP

- **Concept (DEC's DECNET):** Instead of sentinel characters or stuffing, include a **Count** field in the header telling the receiver the exact number of payload bytes to read.

```text
+------+------+------+-------+----------+----------+---------+-------+
| SYN  | SYN  | Class| Count |  Header  |  Header  |  Body   |  CRC  |
|  8b  |  8b  |  8b  |  14b  |  fields  |   CRC    | Count B |       |
+------+------+------+-------+----------+----------+---------+-------+
```

- **Strength:** Zero stuffing overhead; binary payloads stay completely untouched.

- **Fatal flaw — Framing Error (Count Corruption):**
  - If a bit flip corrupts the `Count` field from `100` to `108`, the receiver reads **8 bytes into the next frame**, losing synchronization across *multiple subsequent frames* until the next `SYN` resync!

---

## 3. Bit-Oriented Framing — HDLC

**High-Level Data Link Control (HDLC)**, standardized by ISO, treats every frame as an **arbitrary sequence of bits** with zero dependence on 8-bit character boundaries (supporting 7-bit, 13-bit, or any-length payloads).

### 3.1 HDLC Frame Format

```text
+----------+----------+----------+-----------------+----------+----------+
|   Flag   | Address  | Control  |   Information   |   FCS    |   Flag   |
|    8b    |  8b (+)  | 8b/16b   |    variable     | 16b/32b  |    8b    |
+----------+----------+----------+-----------------+----------+----------+
  01111110                                           (CRC)      01111110
```

- **Flag (`01111110`, 8 bits):** Marks both start and end. Idle links send continuous `01111110` flags to keep receiver clocks locked.
- **Address (8 bits, extendable):** Identifies secondary station (needed on multi-drop links).
- **Control (8 or 16 bits):** Defines the frame type and carries sequence/ACK numbers.
- **Information (variable):** Payload data (omitted in S-frames and most U-frames).
- **FCS (16 or 32 bits):** Frame Check Sequence (CRC-16 or CRC-32).

### 3.2 Three HDLC Frame Types (Identified by Control Field Leading Bits)

| Frame Type | Control Field Prefix | Purpose | Key Subfields / Subtypes |
| --- | --- | --- | --- |
| **I-Frame** *(Information)* | Starts with **`0`** | Carries user data + piggybacked ACKs | `N(S)` (send seq #), `P/F` (Poll/Final), `N(R)` (ACK seq #) |
| **S-Frame** *(Supervisory)* | Starts with **`10`** | Flow & error control (no data) | `RR` (Receive Ready), `RNR` (Not Ready), `REJ` (GBN), `SREJ` (SR) |
| **U-Frame** *(Unnumbered)* | Starts with **`11`** | Link setup, teardown, mode control | `SABM`, `DISC`, `UA` (Unnumbered ACK), `FRMR` (Frame Reject) |

### 3.3 Exact Bit-Stuffing and Unstuffing Rules

Because the flag is **`01111110`** (six consecutive `1`s), HDLC forbids **six consecutive `1`s** anywhere inside the frame body:

- **Sender rule (Bit Stuffing):**
  - Scan the payload + header + FCS (everything *between* the two flags).
  - Every time you emit **five consecutive `1`s**, immediately **insert a `0` bit** right after the fifth `1` — *even if the next data bit is already `0`!*

- **Receiver rule (Bit Unstuffing):**
  - Count consecutive `1`s after the opening flag.
  - After **five consecutive `1`s**, inspect the **6th bit**:
    - If 6th bit is **`0`** $\rightarrow$ **delete (unstuff)** it and keep reading data!
    - If 6th bit is **`1`**, check the **7th bit**:
      - If 7th bit is **`0`** (`01111110`) $\rightarrow$ **valid end-of-frame Flag!**
      - If 7th bit is **`1`** (`01111111`, seven `1`s) $\rightarrow$ **Abort / Transmission Error!** Discard the frame and wait for the next `01111110` flag.

> [!IMPORTANT]
> **Why stuff a `0` even when the next data bit is ALREADY `0`?**
> Because the *receiver* always blindly deletes the bit after five `1`s if it is `0`. If the sender skipped stuffing `111110`, the receiver would mistakenly delete the real data `0`, turning `111110` into `11111` and corrupting the message!

---

## 4. Clock-Based Framing — SONET Overview

**SONET** (*Synchronous Optical Network*) uses **no sentinels and no stuffing**.

- **Mechanism:** Every frame lasts an exact **$125\ \mu\text{s}$** ($8{,}000\text{ frames/second}$, matching $8\text{ kHz}$ voice sampling!).
  - Base STS-1 frame = $9\text{ rows} \times 90\text{ bytes} = \mathbf{810\text{ bytes}} = 6{,}480\text{ bits}$.
  - Line rate $= 8{,}000 \times 6{,}480 = \mathbf{51.84\text{ Mbps}}$.

- **Synchronization:** First two bytes contain a fixed pattern; the receiver locks onto it repeatedly every $810$ bytes (clock phase stays exact!).

- **Benefit:** Zero variable expansion from bit/byte stuffing — deterministic timing and ultra-low hardware complexity at multi-Gbps optical speeds.

---

## 5. Fully Worked Stuffing Examples

### Example 1: PPP Byte Stuffing (RFC 1662, `0x7D` + XOR `0x20`)

**Problem:** Stuff the hexadecimal payload: `41  7E  42  7D  7E  43` (with `Flag = 0x7E`, `Escape = 0x7D`).

**Solution:**
- `41` $\rightarrow$ normal byte $\rightarrow$ `41`
- `7E` $\rightarrow$ matches Flag $\rightarrow$ `7D` followed by `0x7E ^ 0x20 = 0x5E` $\rightarrow$ **`7D 5E`**
- `42` $\rightarrow$ normal byte $\rightarrow$ `42`
- `7D` $\rightarrow$ matches Escape $\rightarrow$ `7D` followed by `0x7D ^ 0x20 = 0x5D` $\rightarrow$ **`7D 5D`**
- `7E` $\rightarrow$ matches Flag $\rightarrow$ **`7D 5E`**
- `43` $\rightarrow$ normal byte $\rightarrow$ `43`

- **Stuffed payload:** `41  7D 5E  42  7D 5D  7D 5E  43` (6 bytes expanded to 9 bytes; wrapped between outer `7E` flags).

---

### Example 2: HDLC Bit Stuffing — `110111111001`

**Problem:** Apply HDLC bit stuffing to `110111111001` and show the complete transmitted frame.

**Solution:**
- Scan left to right counting consecutive `1`s:
  - `1 1 0` → reset count to `0`
  - `1 1 1 1 1` → **five consecutive `1`s reached!** Insert **`0`**
  - Remaining bits: `1 0 0 1`

- **Stuffed body:** `11011111` **`0`** `1001` (`1101111101001`, 13 bits).

- **Complete frame:** `01111110 1101111101001 01111110` (verify: zero occurrences of `01111110` inside the body!).

---

### Example 3: HDLC Bit Stuffing — `1111110111110` (Edge Case!)

**Problem:** Stuff `1111110111110` (notice the trailing `111110`!) and unstuff it back.

**Solution:**
- First run: `11111` (5 ones) → insert **`0`** → then emit next `1` and `0` (`11111`**`0`**`10`).
- Second run: `11111` (5 ones) → **still insert `0`** right before the final `0`! → `11111`**`0`**`0`.

- **Stuffed output:** **`111110101111100`** (15 bits, +2 stuffed zeros).

- **Unstuffing verification:**
  - Read `11111` + next bit **`0`** → strip `0`; read `10` → `1111110`.
  - Read `11111` + next bit **`0`** → strip `0`; read final `0` → `111110`.
  - Recovered: **`1111110111110`** (exact match!).

---

## 6. Comparison Table: Framing Approaches

| Aspect | BISYNC / PPP (Byte-Oriented) | DDCMP (Byte-Count) | HDLC (Bit-Oriented) | SONET (Clock-Based) |
| --- | --- | --- | --- | --- |
| **Boundary marker** | Sentinel (`STX`/`ETX` or `0x7E`) | Length field in header | Flag bit pattern `01111110` | Fixed $125\ \mu\text{s}$ clock slot |
| **Transparency method** | Byte stuffing (`DLE` / `0x7D`+XOR) | None needed | Bit stuffing (after five `1`s) | None needed |
| **Arbitrary bit lengths?** | No (multiples of 8 bits only) | No (bytes only) | **Yes** (any bit count) | Byte/container aligned |
| **Worst-case overhead** | Up to $2\times$ payload (all flags) | Fixed header only | Up to $+20\%$ (all `1`s) | Fixed overhead bytes |
| **Corrupted delimiter risk** | Loses 1–2 frames; fast resync | **Severe** (loses sync across frames) | Fast resync at next `01111110` | Very resilient |
| **Frame format negotiation** | PPP supports LCP negotiation | Fixed | Fixed (modes via U-frames) | Fixed synchronous |

---

## 7. Common Mistakes and Misconceptions

- **Mistake 1: Skipping bit stuffing on `111110`.**
  - *Fix:* Always stuff a `0` after **any** five consecutive `1`s in the body — regardless of whether the next data bit is `0` or `1`.

- **Mistake 2: Forgetting to escape the escape character itself.**
  - *Fix:* In BISYNC, `DLE` becomes `DLE DLE`. In PPP, `0x7D` becomes `0x7D 0x5D` (not left raw!).

- **Mistake 3: Thinking PPP's "Checksum" field is the 1's-complement Internet Checksum.**
  - *Fix:* PPP's FCS/checksum field is actually a **CRC** (CRC-16 default, CRC-32 optional).

- **Mistake 4: Stuffing the opening and closing `01111110` flags in HDLC.**
  - *Fix:* Flags are *never* stuffed — stuffing applies strictly to the bits *between* the flags.

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] 3 framing classes: *byte-oriented* (BISYNC, PPP, DDCMP), *bit-oriented* (HDLC), *clock-based* (SONET)
- [ ] PPP: Flag `0x7E`, Addr `0xFF`, Ctrl `0x03`, Protocol `16b`, Payload (1500 B def), CRC `16b/32b`; **LCP** negotiates frame options
- [ ] PPP byte stuffing: `0x7E -> 0x7D 0x5E`, `0x7D -> 0x7D 0x5D` (XOR `0x20`); BISYNC: prefix `DLE`
- [ ] DDCMP flaw: corrupted byte-count destroys synchronization across multiple frames
- [ ] HDLC: Flag `01111110`; **I-frame** (`0`), **S-frame** (`10`: RR/RNR/REJ/SREJ), **U-frame** (`11`)
- [ ] HDLC stuffing: insert `0` after five `1`s; receiver sees `01111110` = flag, `01111111` (seven `1`s) = error/abort
- [ ] SONET base frame: $810\text{ B}$ every $125\ \mu\text{s}$ ($51.84\text{ Mbps}$)

### Likely Exam Questions & Short Answers

1. **Apply BISYNC character stuffing to `A DLE B ETX C` and PPP byte stuffing to `0x7E 0x7D 0x41`.**
   BISYNC: `A DLE DLE B DLE ETX C`. PPP: `7D 5E 7D 5D 41`.

2. **Why does HDLC insert a `0` after five consecutive `1`s even when the next data bit is `0`?**
   The receiver unstuffs unconditionally whenever a `0` follows five `1`s. Skipping insertion would make the receiver delete the legitimate data `0` and corrupt the frame.

3. **How does an HDLC receiver react to seven consecutive `1`s (`01111111`)?**
   Seven consecutive `1`s cannot occur in valid stuffed data or a valid flag (`01111110`), so the receiver treats it as an abort/error, discards the frame, and scans for the next `01111110` flag to resynchronize.

4. **Why is byte-counting framing (DDCMP) fragile compared to sentinel framing?**
   If noise flips a bit in the header's byte-count field, the receiver mislocates the end of the current frame and reads into subsequent frames, breaking framing across multiple frames until resynchronization.

5. **What is the role of LCP in PPP?**
   The Link Control Protocol exchanges control messages encapsulated in PPP frames to establish the link and dynamically negotiate parameters like Maximum Receive Unit (MRU), 2 B vs 4 B FCS, and authentication.
