---
title: "Code Optimization for Embedded Systems"
summary: "Covers speed/size/power trade-offs, ten compiler optimizations with before/after snippets, memory and struct-packing math, the volatile caveat, fixed-point Q8.8 arithmetic for FPU-less MCUs, cache-friendly loops, and GCC -O0/-O2/-Os/-O3 flags."
---

> [!NOTE]
> **Syllabus Alignment:** No Module 3 lecture PDF is present in the course vault; this topic aligns with Marilyn Wolf's *Computers as Components* (Chapter 5) and the official BACSE324 syllabus.

On a desktop PC, throwing more RAM or GHz hides sloppy code. On an embedded MCU, **every wasted cycle misses deadlines or drains the battery, and every wasted byte forces a costlier Flash/SRAM chip**.

---

## 1. The Optimization Triangle: Speed vs. Size vs. Power

- **Speed (WCET / Latency):** Fewer cycles executed — *often increases code size* (e.g., loop unrolling, inlining).

- **Code Size (Flash footprint):** Smaller binaries — *great for instruction-cache hit rate and cheap `32 KB` MCUs*.

- **Power / Energy:** Fewer memory fetches, fewer instructions, and faster return to **deep sleep** usually cut energy—*sometimes beating raw clock scaling*!

- **Golden rule:** **Measure/profile first** (the 80/20 rule: ~80% of runtime sits in ~20% of code!). Optimizing cold startup code wastes time and hurts readability.

---

## 2. Ten Classic Compiler Optimizations (Before & After)

### 2.1 Constant Folding

Evaluates constant expressions at **compile time** instead of runtime.

```c
// Before                         // After
int period = 1000 / 4 * 2;        int period = 500;
```

### 2.2 Constant Propagation

Substitutes known constant values forward into later expressions (unlocking more folding!).

```c
// Before                         // After
int a = 8;                        int a = 8;
int b = a * 3 + 1;                int b = 25;
```

### 2.3 Dead Code Elimination (DCE)

Removes unreachable branches and computations whose results are never used.

```c
// Before                         // After
int tmp = x * 9;   /* unused */   return 0;
if (0) { do_debug(); }
return 0;
```

### 2.4 Common Subexpression Elimination (CSE)

Computes an identical subexpression **once**, saves it in a register, and reuses it.

```c
// Before                         // After
y = (a * b) + c;                  t = a * b;
z = (a * b) - d;                  y = t + c;
                                  z = t - d;
```

### 2.5 Strength Reduction

Replaces expensive operations (`*`, `/`, `%`) with cheaper equivalents (`<<`, `>>`, `&`, `+`).

```c
// Before                         // After (unsigned x)
y = x * 8;                        y = x << 3;
q = x / 4;                        q = x >> 2;
r = x % 16;                       r = x & 0x0F;
```

### 2.6 Algebraic Simplification

Applies identity/annihilation math rules to drop redundant operations.

```c
// Before                         // After
y = x * 1 + 0;                    y = x;
z = x * 0;                        z = 0;
w = x ^ x;                        w = 0;
```

### 2.7 Loop-Invariant Code Motion (LICM / Hoisting)

Moves expressions that **do not change** inside a loop **outside** before the loop runs.

```c
// Before                         // After
for (i = 0; i < n; i++) {         int k = a * b + offset;
    out[i] = in[i] + a*b+offset;  for (i = 0; i < n; i++) {
}                                     out[i] = in[i] + k;
                                  }
```

### 2.8 Loop Unrolling

Duplicates the loop body `k` times to slash branch and counter-increment overhead (**trades Flash size for speed**!).

```c
// Before (100 branches)          // After (25 branches, 4x unrolled)
for (i = 0; i < 100; i++)         for (i = 0; i < 100; i += 4) {
    sum += a[i];                      sum += a[i] + a[i+1] + a[i+2] + a[i+3];
                                  }
```

### 2.9 Function Inlining (`static inline`)

Replaces a tiny function call with its body directly—eliminating stack-frame/branch overhead (best for small hot helpers; bloating large functions hurts cache!).

```c
// Before (call + ret overhead)   // After (0 call overhead)
int sq(int x) { return x*x; }     static inline int sq(int x) { return x*x; }
y = sq(v);                        y = v * v;
```

### 2.10 Register Allocation & Instruction Scheduling

- **Register allocation:** Maps hot loop variables to CPU registers (`R0–R12`) instead of spilling them to slower SRAM (typically formulated as **graph coloring** on live ranges).

- **Instruction scheduling:** Reorders independent instructions to fill pipeline load-use delay slots and prevent stalls.

```asm
; Before (stall waiting for LDR!)     ; After (independent ADD fills slot!)
LDR  R1, [R0]                         LDR  R1, [R0]
ADD  R2, R1, #5   ; <-- STALLS!       ADD  R4, R3, #1   ; unrelated work
ADD  R4, R3, #1                       ADD  R2, R1, #5   ; R1 now ready!
```

---

## 3. Memory, Data Types, and the `volatile` Rule

### 3.1 Keep Read-Only Data Out of SRAM (`const` / `code`)

- Always declare lookup tables, strings, and font bitmaps **`const`** (on ARM/PIC → placed in `.rodata` Flash) or **`code`** (on Keil C51 8051 → placed in ROM, preserving tiny `128 B` internal RAM!).

### 3.2 Struct Alignment and Padding (Worked Math — 32-bit ARM)

32-bit CPUs align fields to their natural size (`char`=1 B, `short`=2 B, `int`=4 B). Ordering fields poorly silently wastes RAM!

```c
struct Bad {          /* Total = 12 bytes (4 bytes WASTED padding!) */
    char  a;          /* offset 0 (1 B)  + 3 B pad (offsets 1..3) */
    int   b;          /* offset 4 (4 B)                           */
    char  c;          /* offset 8 (1 B)  + 1 B pad (offset 9)     */
    short d;          /* offset 10 (2 B)                          */
};

struct Good {         /* Total = 8 bytes (0 bytes wasted -> 33.3% RAM saved!) */
    int   b;          /* offset 0 (4 B) */
    short d;          /* offset 4 (2 B) */
    char  a;          /* offset 6 (1 B) */
    char  c;          /* offset 7 (1 B) */
};
```

- **Simple rule:** Order struct members from **largest to smallest** alignment (`8 B → 4 B → 2 B → 1 B`).

- **Avoid `__attribute__((packed))` unless matching a wire protocol:** Unaligned accesses trigger multi-cycle splits or **HardFaults** on strict ARM cores!

- **Bitfields** (`uint8_t flag : 1;`): Pack boolean status flags into 1 byte instead of 8 bytes (small mask/shift code cost).

### 3.3 Integer Width Matters (`uint8_t` vs. `int`)

- **On 8-bit MCUs (8051, PIC16, AVR):** Using `int` (16-bit) for a `0..100` loop counter **doubles** RAM, registers, and instructions! Always use `uint8_t` / `unsigned char`.

- **On 32-bit MCUs (ARM Cortex-M):** Native word size is `32-bit`, so `uint32_t` loop counters avoid extra sign/zero-extension instructions (`UXTB`)—use `uint8_t` mainly for large *arrays* to save RAM!

### 3.4 The Crucial `volatile` Keyword

Optimizers assume variables only change when the current code writes them—which is **FALSE** for hardware registers and ISR-shared flags!

```c
/* BUG without volatile: compiler hoists read out -> infinite loop! */
while (*UART_STATUS_REG == 0);

/* CORRECT: tells compiler "re-read from memory EVERY single time!" */
volatile uint32_t *const UART_STATUS_REG = (volatile uint32_t *)0x40011000UL;
while (*UART_STATUS_REG == 0);
```

- **Use `volatile` for:** (1) memory-mapped hardware peripheral registers, (2) global variables modified inside an **ISR**, and (3) variables shared between RTOS threads (alongside proper atomic/mutex locks!).

---

## 4. Cache, Energy, and Fixed-Point Arithmetic

### 4.1 Cache-Friendly Loop Ordering (Row-Major C Arrays)

C stores 2D arrays **row-by-row**. Iterating `a[i][j]` with **`j` as the inner loop** accesses contiguous memory (high spatial locality / cache hits); swapping `i` and `j` strides across rows causing cache thrashing!

- **Loop tiling (blocking):** Breaks huge matrices into small cache-sized sub-blocks to boost temporal locality in DSP/image filters.

### 4.2 Fixed-Point Arithmetic (Avoiding Software `float` on FPU-less MCUs)

Many 8-bit/Cortex-M0+/M3 MCUs have **no hardware FPU** — a single software `float` multiply takes 50–150+ cycles! **Q-format fixed-point** stores fractional numbers inside fast integers using an implied scale factor $2^f$.

- **Worked `Q8.8` example** (16-bit signed integer: 8 integer bits, 8 fractional bits, scale = $2^8 = \mathbf{256}$, resolution = $1/256 = 0.003906$):
  - **Exact case (`2.5 × 3.25 = 8.125`):**
    - Encode: `2.5 × 256 = 640` (`0x0280`); `3.25 × 256 = 832` (`0x0340`).
    - Multiply in 32-bit to avoid overflow: $640 \times 832 = 532{,}480$ (`0x00082000`).
    - Rescale (`>> 8`): $532{,}480 \gg 8 = 2{,}080$ (`0x0820`) → $2080 / 256 = \mathbf{8.12500}$ (exact!).
  - **Rounding case (`1.75 × 1.30 = 2.275`):**
    - Encode: `1.75 → 448` (`1.75000`); `1.30 → round(332.8) = 333` (`1.30078`).
    - `(448 × 333) >> 8 = 582` → $582 / 256 = \mathbf{2.27344}$ (error = **`-0.00156`** — blazingly fast integer math!).

---

## 5. GCC Optimization Flags & Hand-Tuning Assembly

| Flag | Goal | Code Size | Speed | Debugging Ease | When to Use |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`-O0`** | None | Largest | Slowest | **Best** | Early step-through debugging |
| **`-Og`** | Debug-friendly | Small–med | Good | **Very good** | Daily embedded development |
| **`-O2`** | Balanced speed | Medium | **Fast** | Fair (reordered) | **Standard production default** |
| **`-Os`** | **Minimum size** | **Smallest** | Good | Fair | Tight Flash (`32 KB` MCUs) |
| **`-O3`** | Max speed (unroll/vec.) | Larger | Fastest* | Hard | Hot DSP kernels (*check Flash/cache!) |

- **When to hand-tune assembly:** Only **after** profiling proves the compiler missed a SIMD/barrel-shifter/special instruction in a tiny hot kernel. Modern GCC/Clang beat humans almost everywhere else!

---

## 6. Common Mistakes and Misconceptions

- **Forgetting `volatile` on ISR flags or MMIO registers.**
  - Code works at `-O0` in lab, then **breaks completely when switched to `-O2` release builds**!

- **Using `float` for simple `PID` or scaling on an 8051 or Cortex-M0+.**
  - Software floating-point pulls in kilobytes of library code and burns huge cycle counts—use `Q`-format fixed-point!

- **Enabling `-O3` blindly on a small-Flash MCU.**
  - Aggressive unrolling/inlining can blow Flash limits and even *slow down* code via instruction-cache misses.

- **Ignoring struct member order.**
  - Randomly mixing `char` and `int` silently inflates RAM usage by `33–50%`!

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] **10 compiler opts:** Constant folding, propagation, DCE, CSE, strength reduction, algebraic simplification, LICM, loop unrolling, inlining, register allocation / instruction scheduling.
- [ ] **Memory:** `const`/`code` in Flash; struct largest-to-smallest (no silent padding!); `uint8_t` on 8-bit vs. `uint32_t` counter on 32-bit; **`volatile`** for MMIO & ISR flags.
- [ ] **Q8.8 fixed-point:** scale `× 256`, widen to 32-bit for multiply, rescale with `>> 8`.
- [ ] **GCC flags:** `-O0` (debug), `-Og`, **`-O2`** (balanced), **`-Os`** (size), `-O3` (max speed).

### Likely Exam Questions & Crisp Short Answers

1. **Q: Differentiate between constant folding and strength reduction with one example each.**
   **A:** **Constant folding** evaluates constant expressions at compile time (`int x = 10 * 5;` → `50`). **Strength reduction** replaces an expensive runtime op with a cheaper equivalent (`y = x * 8;` → `y = x << 3;`).

2. **Q: Why does a polling loop `while (flag == 0);` work at `-O0` but hang at `-O2` when `flag` is set by an ISR?**
   **A:** At `-O2`, the compiler sees nothing inside the loop modifies `flag`, so it reads `flag` once into a register and loops forever. Declaring **`volatile uint8_t flag;`** forces a fresh memory read every iteration.

3. **Q: Compute the size of `struct { char a; int b; char c; short d; }` on a 32-bit naturally aligned CPU, and minimize it.**
   **A:** Unoptimized: `1 (+3 pad) + 4 + 1 (+1 pad) + 2 =` **`12 bytes`**. Reordered largest-to-smallest (`int b; short d; char a; char c;`): `4 + 2 + 1 + 1 =` **`8 bytes`** (saves `33.3%`).

4. **Q: State the trade-off of loop unrolling and function inlining.**
   **A:** Both improve **speed** by cutting loop-branch or call/return overhead, at the cost of **increased Flash code size** (and possible I-cache pressure if overused).

5. **Q: Perform `2.5 × 3.25` using signed `Q8.8` fixed-point multiplication.**
   **A:** `2.5 × 256 = 640`, `3.25 × 256 = 832`. Product $= 640 \times 832 = 532{,}480$. Right-shift 8 bits: $532{,}480 \gg 8 = 2{,}080 \implies 2080 / 256 = \mathbf{8.125}$.
