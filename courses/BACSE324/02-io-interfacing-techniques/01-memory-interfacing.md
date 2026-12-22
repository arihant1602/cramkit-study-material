---
title: "Memory Interfacing"
summary: "Covers memory device types, bus sizing, absolute vs. linear address decoding, aliasing, wait states, 8051 external ROM/RAM interfacing with 74LS373 and 74LS138, worked address-map designs, and memory-mapped vs. I/O-mapped I/O."
---

On-chip ROM and RAM are often too small for lookup tables, audio buffers, or large firmware. **Memory interfacing** connects external memory chips to a microcontroller's address, data, and control buses so each byte responds at a unique, conflict-free address.

---

## 1. Memory Types Compared

External embedded memory falls into two families: **volatile** (loses data without power) and **non-volatile** (retains data without power).

| Memory Type | Volatile? | Write / Erase Mechanism | Typical Speed | Density | Key Embedded Use |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SRAM** | Yes | Flip-flop latch (6T cell); no refresh | Very fast (`10–70 ns`) | Low–medium | External data RAM, cache, scratchpad |
| **DRAM** | Yes | Capacitor (1T+1C); **needs refresh** | Fast (burst) | Very high | Linux MPUs, video frame buffers |
| **Mask ROM** | No | Fixed at silicon fabrication | Fast | High | Ultra-high-volume final firmware |
| **PROM (OTP)** | No | Blow fuses once | Fast | Medium | One-time calibration or production keys |
| **EPROM** | No | UV light through quartz window | Medium | Medium | Legacy lab ROM (e.g., 27C64) |
| **EEPROM** | No | Electrical, **byte-by-byte** erase/write | Slow write (`~5 ms`) | Low | Config parameters, calibration bytes |
| **Flash** | No | Electrical, **block/sector** erase | Fast read, slow erase | High | Firmware storage, data logging |

- **SRAM vs. DRAM:** SRAM uses 6 transistors per bit (bigger, costlier, zero refresh overhead), while DRAM uses 1 transistor + 1 capacitor (tiny, cheap, needs periodic refresh).

- **EEPROM vs. Flash:** EEPROM erases one byte at a time (ideal for frequent small settings); Flash erases whole sectors (ideal for large firmware and logs).

---

## 2. Bus Sizing and Core Formulas

A memory chip is specified as **`Depth × Width`** (for example, `16K × 8` means $16{,}384$ locations of $8$ bits each).

- **Address lines required ($n$):** For $M$ addressable locations, you need $n = \log_2(M)$ lines.

  $$M = 2^n \quad \Longleftrightarrow \quad n = \log_2(M)$$

- **Total byte capacity:** $\text{Capacity (bits)} = 2^n \times W$, where $W$ is data-bus width (typically $8$ bits).

- **Quick power-of-2 reference:**

| Memory Size | Exact Locations ($2^n$) | Address Lines ($n$) | Address Span (Hex) |
| :--- | :--- | :--- | :--- |
| **1 KB** | $2^{10} = 1{,}024$ | `A0–A9` (10) | `0000H–03FFH` |
| **2 KB** | $2^{11} = 2{,}048$ | `A0–A10` (11) | `0000H–07FFH` |
| **4 KB** | $2^{12} = 4{,}096$ | `A0–A11` (12) | `0000H–0FFFH` |
| **8 KB** | $2^{13} = 8{,}192$ | `A0–A12` (13) | `0000H–1FFFH` |
| **16 KB** | $2^{14} = 16{,}384$ | `A0–A13` (14) | `0000H–3FFFH` |
| **32 KB** | $2^{15} = 32{,}768$ | `A0–A14` (15) | `0000H–7FFFH` |
| **64 KB** | $2^{16} = 65{,}536$ | `A0–A15` (16) | `0000H–FFFFH` |

- **Control signals on memory ICs:**
  - **`CS'` (or `CE'`):** Chip Select / Enable (active-LOW); wakes the chip when its address range is active.
  - **`OE'` (or `RD'`):** Output Enable (active-LOW); drives stored data onto the data bus during reads.
  - **`WE'` (or `WR'`):** Write Enable (active-LOW, RAM only); latches data-bus bits into the cell during writes.

---

## 3. Address Decoding: Absolute (Full) vs. Linear (Partial)

The lower address lines (`A0` to `A(n-1)`) connect directly to the memory chip to pick **which byte inside the chip**. The remaining higher address lines feed **decoder logic** to assert `CS'` and pick **which chip on the board**.

### 3.1 Absolute (Full / Exhaustive) Decoding

- **Mechanism:** **All** unused higher address lines are decoded to generate `CS'`.

- **Result:** Every physical location maps to **one unique address**—zero duplicate ("shadow") addresses.

- **Use case:** Large systems where multiple RAM/ROM/I/O devices must coexist without bus conflicts.

### 3.2 Linear (Partial) Decoding

- **Mechanism:** Only **some** higher address lines drive `CS'`; one or more upper address lines are left unconnected ("don't care", `X`).

- **Consequence — Aliasing (Foldback):** Because ignored lines can be `0` or `1` without changing `CS'`, the same physical chip appears at **multiple repeated address ranges** ($2^k$ aliases for $k$ ignored lines).

- **Use case:** Tiny, cost-sensitive systems with only one or two chips where future expansion is not planned.

### 3.3 Side-by-Side Comparison

| Criterion | Absolute (Full) Decoding | Linear (Partial) Decoding |
| :--- | :--- | :--- |
| **Higher address lines used** | **All** remaining lines decoded | Only **a subset** decoded |
| **Address uniqueness** | One unique address per byte | **Multiple alias (foldback) addresses** |
| **Hardware cost** | Higher (gates or `74LS138`) | Lower (often 0–1 gate) |
| **Bus-contention risk** | None when properly designed | High if new chips are added later |
| **Memory map efficiency** | Uses full 64 KB cleanly | Wastes address space on mirrors |
| **Typical system size** | Medium to large | Very small, fixed single-chip designs |

### 3.4 Aliasing Example (Partial Decoding Trap)

Suppose an `8 KB` ROM (`A0–A12`) connects `CS'` directly to **`A15`** (ignoring `A14` and `A13`):

- **Fixed line:** `A15 = 0` selects the chip; **`A14` and `A13` are don't-care (`X`)**.

- **Number of aliases:** $2^2 = 4$ mirrored windows for the exact same physical 8 KB chip:

  - `A15 A14 A13 = 0 0 0` → `0000H–1FFFH` (primary)
  - `A15 A14 A13 = 0 0 1` → `2000H–3FFFH` (mirror 1)
  - `A15 A14 A13 = 0 1 0` → `4000H–5FFFH` (mirror 2)
  - `A15 A14 A13 = 0 1 1` → `6000H–7FFFH` (mirror 3)

---

## 4. Bus Timing and Wait States

Reading external memory is not instantaneous—a chip needs **access time** ($t_{AA}$) between receiving a valid address and presenting valid data.

- **Basic read cycle steps:**
  1. CPU drives address (for 8051, `P0` emits `A0–A7`, `ALE` latches it, `P2` emits `A8–A15`).
  2. Address decoder asserts `CS'` after propagation delay $t_{pd}$.
  3. CPU asserts `OE'` / `PSEN'` / `RD'`.
  4. After $t_{AA}$, memory drives valid data onto `D0–D7`.
  5. CPU samples `D0–D7` before releasing the read strobe (**setup** and **hold** time must be met!).

- **Wait states:** If a memory IC is slower than the CPU bus cycle, the memory controller inserts **1 or more idle clock cycles (wait states)** so data settles before sampling.

- **Timing constraint formula:**

  $$T_{\text{bus}} + N_{\text{wait}} \cdot T_{\text{clk}} \ge t_{\text{latch}} + t_{\text{decode}} + t_{AA} + t_{\text{setup}}$$

- **Trade-off:** Wait states prevent corrupted reads without replacing the CPU, at the cost of lower average throughput and longer WCET.

---

## 5. 8051 External Memory Interfacing

The 8051 has a **16-bit external address bus** split across **Port 0** (multiplexed `AD0–AD7`) and **Port 2** (`A8–A15`), plus **separate Harvard control lines** for program ROM and data RAM.

```mermaid
flowchart LR
    CPU["8051 (EA' = 0 or >4 KB)"] -->|"P0 (AD0-AD7)"| LATCH["74LS373 Octal Latch"]
    CPU -->|"ALE (pin 30)"| LATCH
    LATCH -->|"A0-A7"| ROM["External Program ROM"]
    LATCH -->|"A0-A7"| RAM["External Data RAM"]
    CPU -->|"P2 (A8-A15)"| ROM
    CPU -->|"P2 (A8-A15)"| RAM
    CPU -->|"P0 (D0-D7)"| ROM
    CPU -->|"P0 (D0-D7)"| RAM
    CPU -->|"P2 (High Lines)"| DEC["Address Decoder (Gates / 74LS138)"]
    DEC -->|"CS_ROM'"| ROM
    DEC -->|"CS_RAM'"| RAM
    CPU -->|"PSEN' (pin 29)"| ROM
    CPU -->|"RD' (P3.7) & WR' (P3.6)"| RAM
```

### 5.1 Essential Hardware Rules for 8051 External Memory

- **Demultiplexing `AD0–AD7` with `74LS373`:**
  - Early in each memory cycle, `P0` carries the low address byte `A0–A7` and **`ALE`** pulses HIGH.
  - **`ALE`** feeds the Latch Enable (`LE` / `G`) pin of a transparent octal latch (**`74LS373`**).
  - On `ALE`'s falling edge, `A0–A7` freezes at the latch outputs (`Q0–Q7`), freeing `P0` to become the bidirectional **data bus `D0–D7`**.

- **Why `PSEN'` vs. `RD'`/`WR'` never collide:**
  - External **program ROM** (`OE'`) is driven by **`PSEN'`** (pin 29) — triggered by opcode fetches and `MOVC`.
  - External **data RAM** (`OE'`, `WE'`) is driven by **`RD'`** (`P3.7`) and **`WR'`** (`P3.6`) — triggered by `MOVX`.
  - Because code and data occupy **separate 64 KB spaces**, ROM and RAM can legally share `0000H` at the exact same time!

- **The `EA'` pin (pin 31):**
  - **`EA' = +5 V` (`1`):** Fetches `0000H–0FFFH` from **internal 4 KB ROM**; fetches `1000H–FFFFH` from external ROM.
  - **`EA' = GND` (`0`):** Fetches **all** code (`0000H–FFFFH`) from external ROM (required on ROM-less **8031** or when overriding internal code).

- **No pull-ups needed on `P0` for memory bus:** During external bus cycles, the 8051 drives `P0` as a true push-pull bus automatically (pull-ups are only needed when `P0` is used as general-purpose I/O).

### 5.2 Decoding with `74LS138` (3-to-8 Active-LOW Decoder)

A single **`74LS138`** connected to `A15 (C), A14 (B), A13 (A)` splits the entire 64 KB space into **eight clean `8 KB` windows** with zero extra gates:

| `A15 A14 A13` | Active Output (LOW) | Decoded Address Range (`8 KB` each) |
| :--- | :--- | :--- |
| `0 0 0` | **`Y0'`** | `0000H–1FFFH` |
| `0 0 1` | **`Y1'`** | `2000H–3FFFH` |
| `0 1 0` | **`Y2'`** | `4000H–5FFFH` |
| `0 1 1` | **`Y3'`** | `6000H–7FFFH` |
| `1 0 0` | **`Y4'`** | `8000H–9FFFH` |
| `1 0 1` | **`Y5'`** | `A000H–BFFFH` |
| `1 1 0` | **`Y6'`** | `C000H–DFFFH` |
| `1 1 1` | **`Y7'`** | `E000H–FFFFH` |

- Enable inputs on `74LS138` must satisfy **`G1 = 1`**, **`G2A' = 0`**, and **`G2B' = 0`** to activate the selected `Yk'` line.

---

## 6. Worked Memory-Interfacing Designs

### Worked Example 1: External `16 KB × 8` RAM (Starting at `0000H`)

- **Step 1 — Chip address lines:** $2^n = 16\text{ KB} = 2^{14} \implies n = \mathbf{14}$ lines (`A0–A13` directly to RAM).

- **Step 2 — Decoding lines:** Remaining higher lines are **`A15` and `A14`**.

- **Step 3 — Binary range:**
  - Start: `00 | 00 0000 0000 0000` = **`0000H`**
  - End: `00 | 11 1111 1111 1111` = **`3FFFH`**

- **Step 4 — Chip-select gate (active-LOW `CS'`):**
  - RAM must be selected **only** when `A15 = 0` **AND** `A14 = 0`.
  - Using active-LOW logic: $\text{CS}' = A_{15} + A_{14}$ → feed `A15` and `A14` into a **2-input OR gate**!

- **Step 5 — Control lines:** Connect `RD'` (`P3.7`) → RAM `OE'`, and `WR'` (`P3.6`) → RAM `WE'`.

---

### Worked Example 2: External `4 KB × 8` ROM (Starting at `0000H`)

- **Step 1 — Chip address lines:** $2^{12} = 4\text{ KB} \implies \mathbf{12}$ lines (`A0–A11`).

- **Step 2 — Decoding lines:** Remaining lines are **`A15, A14, A13, A12`** (all must be `0`).

- **Step 3 — Range:** `0000H` (`0000 0000 0000 0000`) to **`0FFFH`** (`0000 1111 1111 1111`).

- **Step 4 — Chip-select & control:**
  - $\text{CS}' = A_{15} + A_{14} + A_{13} + A_{12}$ (4-input OR gate; tie `EA' = 0`).
  - Connect `PSEN'` → ROM `OE'` (or OR `PSEN'` into the same gate for combined `CS'/OE'`).

---

### Worked Example 3: `16 KB` ROM at `0000H` + `32 KB` RAM at `8000H`

- **ROM (`16 KB`, `A0–A13`):**
  - Range: **`0000H–3FFFH`** (`A15 = 0, A14 = 0`).
  - Active-LOW chip select: $\text{CS}_{\text{ROM}}' = A_{15} + A_{14}$ (2-input OR gate), `OE' = PSEN'`.

- **RAM (`32 KB`, `A0–A14`):**
  - $2^{15} = 32\text{ KB} \implies$ uses `A0–A14`; only **`A15`** remains!
  - Range: **`8000H–FFFFH`** (`A15 = 1`).
  - Active-LOW chip select: $\text{CS}_{\text{RAM}}' = \overline{A_{15}}$ (**NOT gate / inverter**), `OE' = RD'`, `WE' = WR'`.

- **Double-check:** Zero overlap—ROM uses `0000H–3FFFH` (code space) and RAM uses `8000H–FFFFH` (data space). Notice `4000H–7FFFH` is unused in both spaces.

---

### Worked Example 4: `8 KB` ROM at `0000H` + `8 KB` RAM at `E000H`

- **ROM (`8 KB`, `A0–A12`):**
  - Range: **`0000H–1FFFH`** (`A15 A14 A13 = 0 0 0`).
  - Discrete gate: $\text{CS}_{\text{ROM}}' = A_{15} + A_{14} + A_{13}$ (3-input OR gate), `OE' = PSEN'`.
  - With `74LS138`: simply connect **`Y0'`** → `CS_ROM'`.

- **RAM (`8 KB`, `A0–A12`):**
  - Range: **`E000H–FFFFH`** (`A15 A14 A13 = 1 1 1`).
  - Discrete gate: $\text{CS}_{\text{RAM}}' = \overline{A_{15} \cdot A_{14} \cdot A_{13}}$ (**3-input NAND gate**), `OE' = RD'`, `WE' = WR'`.
  - With `74LS138`: simply connect **`Y7'`** → `CS_RAM'`.

- **Complete address-map check:**
  - `1110 0000 0000 0000` = `E000H` ✅
  - `1111 1111 1111 1111` = `FFFFH` ✅

---

## 7. Memory-Mapped I/O vs. I/O-Mapped (Isolated) I/O

Microcontrollers also connect peripheral registers (UART, LCD, ADC, timers) using the same bus. There are two addressing philosophies:

| Criterion | **Memory-Mapped I/O** | **I/O-Mapped (Isolated) I/O** |
| :--- | :--- | :--- |
| **Address space** | Shares **one unified** memory map with RAM/ROM | **Separate** I/O address space from memory |
| **Instructions used** | Any memory instruction (`LDR`, `STR`, `MOVX`) | Dedicated I/O instructions (`IN`, `OUT` — e.g., x86) |
| **Control signals** | Standard `RD'` / `WR'` | Separate `IOR'` / `IOW'` or `IO/M'` pin |
| **Available RAM/ROM space** | Slightly reduced (occupied by peripheral addresses) | Full memory space preserved |
| **Address-decoder width** | Full width (e.g., 16-bit or 32-bit) | Shorter width (e.g., 8-bit = 256 ports) |
| **Programming flexibility** | High — arithmetic/bit/pointer ops work directly | Lower — must move data to accumulator first |
| **Examples** | **ARM Cortex-M**, ARM7, PIC, 8051 `MOVX` peripherals | Intel **8085**, **8086**, x86 PC architecture |

- **ARM / modern MCU note:** Modern 32-bit MCUs (STM32, ESP32) use **memory-mapped I/O** over internal **AHB/APB** buses (for example, STM32 maps peripherals in `0x40000000–0x5FFFFFFF`), and use a Flexible Memory Controller (**FMC / EBI**) with wait-state registers only when adding large external SDRAM/NOR/SRAM.

---

## 8. Common Mistakes and Misconceptions

- **Using an AND gate instead of an OR gate for active-LOW `CS'` when upper bits are `0`.**
  - An AND gate outputs `0` whenever *any* input is `0` (creating unwanted aliases!).
  - An **OR gate** outputs `0` **only when every input is `0`** (`0+0+0 = 0`).

- **Using `RD'` instead of `PSEN'` for external 8051 program ROM.**
  - Opcode fetches assert `PSEN'`, never `RD'`. Connecting `RD'` to ROM leaves the CPU reading floating garbage (`0xFF` = `MOV R7, A`!).

- **Forgetting the `74LS373` latch on `P0`.**
  - `A0–A7` disappears as soon as `P0` switches to data mode—without latching on `ALE`, the memory loses its address mid-cycle!

- **Confusing 8051's internal `EA'` logic (`1` = internal, `0` = external).**
  - Because `EA'` is active-LOW, tying it to `GND` forces external program fetches from `0000H`.

- **Thinking partial decoding "saves address space."**
  - The exact opposite is true: ignored lines cause one small chip to gobble up multiple mirrored regions.

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] **Memory types:** SRAM (6T, fast, no refresh) vs. DRAM (1T+1C, refresh); EEPROM (byte erase) vs. Flash (block erase).
- [ ] **Sizing rule:** $n = \log_2(\text{locations})$; `4K` = 12, `8K` = 13, `16K` = 14, `32K` = 15, `64K` = 16 lines.
- [ ] **Absolute vs. Linear decoding:** unique addresses vs. aliases/foldback.
- [ ] **8051 external bus:** `P0` (`AD0–AD7`) + `ALE` → **`74LS373`**; `P2` = `A8–A15`; `PSEN'` = ROM; `RD'`/`WR'` = RAM; `EA'` = `1` (internal) / `0` (external).
- [ ] **Active-LOW gate cheat sheet:** all-zeros select → **OR gate**; all-ones select → **NAND gate**; 8 KB slots → **`74LS138` (`Y0'–Y7'`)**.
- [ ] **Memory-mapped vs. I/O-mapped I/O:** shared space & rich instructions (ARM) vs. separate space & `IN`/`OUT` (8085/x86).

### Likely Exam Questions & Crisp Short Answers

1. **Q: Differentiate between absolute (full) and linear (partial) address decoding.**
   **A:** **Absolute decoding** uses *all* unused higher address lines to drive `CS'`, giving every memory byte one unique address with no conflicts. **Linear decoding** uses only a subset of higher lines to cut gate cost, leaving ignored lines as don't-cares and causing **aliasing (foldback)** across repeated address windows.

2. **Q: Why is a `74LS373` latch required when interfacing external memory to the 8051?**
   **A:** Port 0 is time-multiplexed (`AD0–AD7`). Early in the bus cycle it outputs `A0–A7`; pulsing **`ALE`** latches that low address byte inside the `74LS373` so `P0` can safely switch to carrying `D0–D7` without losing the memory address.

3. **Q: Find the address range and chip-select gate for an `8 KB` RAM starting at `E000H` on an 8051.**
   **A:** $8\text{ KB} = 2^{13}$, so `A0–A12` go to the RAM. Range is **`E000H–FFFFH`**, where `A15 = A14 = A13 = 1`. Active-LOW `CS'` is $\overline{A_{15} \cdot A_{14} \cdot A_{13}}$ (3-input **NAND** gate), or output **`Y7'`** of a `74LS138`.

4. **Q: Distinguish `PSEN'` from `RD'` in 8051 memory interfacing.**
   **A:** `PSEN'` (pin 29) is the active-LOW read strobe exclusively for **external program memory** (opcode fetches and `MOVC`). `RD'` (`P3.7`) is the active-LOW read strobe exclusively for **external data memory** (`MOVX`), keeping both 64 KB Harvard spaces separate.

5. **Q: Compare EEPROM and Flash memory.**
   **A:** Both are electrically erasable non-volatile memories, but **EEPROM** erases and writes individual **bytes** (suited for small, frequently updated config data), whereas **Flash** erases whole **blocks/sectors** (higher density, lower cost/bit, suited for firmware and logs).

6. **Q: Give two advantages of memory-mapped I/O over isolated I/O.**
   **A:** (1) No special `IN`/`OUT` instructions are needed—all standard ALU, bit, and pointer instructions can access peripherals directly. (2) Simpler control-bus design using standard `RD'`/`WR'` lines (used by ARM, PIC, and modern MCUs).
