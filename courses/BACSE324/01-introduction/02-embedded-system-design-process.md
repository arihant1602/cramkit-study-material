---
title: "Embedded System Design Process"
summary: "Explains Marilyn Wolf's five-step top-down and bottom-up embedded design methodology, functional and non-functional requirements, structured specification, hardware/software architecture, component design, co-design, and system integration."
---

## 1. Intuition: Why Embedded Systems Need a Structured Design Process

Building a hobby LED blinker on a breadboard can be improvised in ten minutes. Building a medical infusion pump, a drone flight controller, or an automotive dashboard—where hardware, firmware, mechanics, cost, power, and safety deadlines all interlock—cannot. If you jump straight to writing C code or ordering PCBs, you almost always discover painful surprises late in the project: the chosen MCU ran out of RAM, the battery lasts two hours instead of two weeks, or the display flickers whenever GPS packets arrive.

A **structured design process** prevents these failures by forcing engineers to separate *what* the system must do from *how* it will be built, moving systematically from abstract customer goals down to working silicon and tested firmware—with constant feedback from real-world hardware constraints.

---

## 2. Marilyn Wolf's Five-Step Design Process (Top-Down and Bottom-Up)

The BACSE324 course follows the classic five-stage methodology from Marilyn Wolf's *Computers as Components*. Crucially, the process is **bidirectional**:

- **Top-down design** starts from the highest level of abstraction (**Requirements**) and successively refines it down into concrete hardware and software (**System Integration**).
- **Bottom-up feedback** flows back *upward* whenever real component limits, timing measurements, cost quotes, or integration bugs force revisions to an earlier decision (for example, discovering a chosen LCD module exceeds the power budget forces you back to Architecture or even Requirements).

```mermaid
flowchart TD
    R["1. Requirements (What is needed & constraints)"]
    S["2. Specification (Precise unambiguous contract)"]
    A["3. Architecture Design (HW + SW block structure)"]
    C["4. Component Design (Build PCB, FPGA, firmware modules)"]
    I["5. System Integration (Assemble, debug, verify, validate)"]

    R -->|"Top-down"| S
    S -->|"Top-down"| A
    A -->|"Top-down"| C
    C -->|"Top-down"| I

    I -.->|"Bottom-up feedback"| C
    C -.->|"Bottom-up feedback"| A
    A -.->|"Bottom-up feedback"| S
    S -.->|"Bottom-up feedback"| R
```

> [!IMPORTANT]
> **Why Both Directions Matter:** Pure top-down design fails when high-level designers ignore physical reality (e.g., assuming an infinite-speed bus or a free 16-bit ADC). Pure bottom-up design fails when engineers cobble together cool chips without ensuring they satisfy the customer's actual goals. Real engineering iterates: refine top-down, check feasibility bottom-up!

### What Major Goals Must the Design Process Balance?

Every stage keeps four overarching engineering objectives in view:
1. **Manufacturing cost:** Keep the per-unit bill of materials (BOM) and assembly cost inside target.
2. **Performance (deadlines & responsiveness):** Hit both hard real-time deadlines and soft user-level latency targets.
3. **Power consumption:** Meet battery-life or thermal-dissipation budgets.
4. **Correctness & Reliability:** Deliver the right function safely, even under unexpected inputs or environmental stress.

---

## 3. Step 1: Requirements Analysis

**Requirements** are informal, plain-language descriptions gathered from customers, stakeholders, regulations, and marketing teams. They describe **what** the system must accomplish and the **constraints** it must obey—*without* dictating internal implementation details like which exact CPU or sorting algorithm to use.

### 3.1 Functional vs. Non-Functional Requirements

| Category | Meaning | Examples (GPS Moving Map) | Examples (Smart Thermostat) |
| :--- | :--- | :--- | :--- |
| **Functional Requirements** | Define *inputs, outputs, and transformations*—what the system **does** | Receive GPS lat/lon signals; search map database; render roads & icons; respond to zoom/pan buttons | Measure room temperature; compare to setpoint; toggle HVAC relay; display current & target temperatures |
| **Non-Functional Requirements** | Define *how well* and *under what constraints* it must do it (qualities & limits) | Update screen within 0.25 s; manufacturing cost ≤ `$30`; battery life ≥ 8 h; fits in palm (`< 200 g`) | Control loop every 1 s; accuracy ±0.5 °C; idle power `< 0.5 W`; BOM ≤ `$15`; wall-mount enclosure |

The four principal **non-functional requirements** emphasized in Wolf's framework are:
1. **Performance:** Often a mix of **soft** user-level metrics (e.g., approximate time to pan a map feels smooth) and **hard** real-time deadlines (e.g., audio/sensor sample must be captured before the next arrives).
2. **Cost:** Divided into:
   - **Manufacturing cost:** Recurring cost of components, PCB, enclosure, assembly, and testing per unit.
   - **Non-Recurring Engineering (NRE) cost:** One-time cost of designing the product (engineering salaries, software licenses, prototypes, certifications, tooling/masks).
3. **Physical size and weight:** Dictates PCB dimensions, enclosure style, heat sinking, and battery size. A rack-mounted factory PLC has generous space; a smartwatch has millimeter-level limits that ripple into chip selection and antenna design.
4. **Power consumption:** Critical in battery-powered systems (often specified directly as **minimum battery life**, e.g., "12 months on two AA cells") and still important in mains-powered systems due to cooling cost, enclosure temperature, and energy regulations.

> [!NOTE]
> Other common non-functional requirements in industry include **reliability/safety** (e.g., MTBF, IEC 61508 / ISO 26262 compliance), **security**, **environmental tolerance** (temperature/humidity/IP67 rating), and **time-to-market**.

### 3.2 The Structured Requirements Form

To prevent vague, forgotten requirements, Wolf recommends filling out a standardized **requirements form**. (Notice that the BACSE324 lecture slide lists the 8 body fields starting at *Purpose*; Wolf's full form also includes *Name* as the header field—knowing all 9 ensures complete coverage.)

| Field | What It Captures |
| :--- | :--- |
| **Name** | Short descriptive title of the system |
| **Purpose** | One- to two-sentence summary of why the system exists and who uses it |
| **Inputs** | Types of data entering the system (analog voltages, digital buttons, serial packets, RF signals) |
| **Outputs** | Data, display visuals, audio, or physical actuation signals leaving the system |
| **Functions** | Detailed description of *what* the system produces from its inputs (functional requirements) |
| **Performance** | Latency, throughput, refresh rate, soft targets, and hard deadlines |
| **Manufacturing cost** | Target per-unit production/BOM cost (distinct from retail price and NRE!) |
| **Power** | Supply source, voltage, peak/average power limit, or required battery life |
| **Physical size and weight** | Target dimensions, form factor, enclosure constraints, and maximum mass |

### 3.3 Worked Example: Requirements Form for a Handheld GPS Moving Map

Following Wolf's classic moving-map case study (the same example introduced in the BACSE324 Module 1 slides):

| Field | GPS Moving Map Requirements |
| :--- | :--- |
| **Name** | GPS Moving Map |
| **Purpose** | Consumer-grade handheld navigation device that displays the user's current position over a topographic/road map in real time |
| **Inputs** | Power button; two control buttons (zoom/pan menu); GPS RF signals via antenna (providing latitude, longitude, and time fixes) |
| **Outputs** | Backlit color LCD (400 × 600 pixels) showing map roads, landmarks, labels, and user marker |
| **Functions** | Acquire GPS fixes; look up matching map tiles in stored database; render road geometry and symbols for the active zoom level; shift/scale view on button presses; indicate battery/signal status |
| **Performance** | Screen must refresh and display new position within **0.25 s** after a GPS fix or user button press; initial position lock within 60 s (cold start) |
| **Manufacturing cost** | Target **≤ `$30`** per unit (BOM + assembly; roughly `$100`–`$120` retail price rule-of-thumb) |
| **Power** | Maximum **100 mW** average active draw (e.g., ≥ 8 hours continuous use from compact Li-ion or alkaline pack) |
| **Physical size and weight** | Must fit comfortably in one hand / pocket (e.g., `120 mm × 70 mm × 20 mm`), mass **≤ 200 g** |

> [!TIP]
> **Cost Sanity Check:** Students frequently confuse **manufacturing cost** with **selling price**. As a rough consumer-electronics rule of thumb, retail price is typically `3×` to `5×` manufacturing cost to cover NRE amortization, distribution, warranty, marketing, and margin. If a customer says "it should sell for `$100`," your target manufacturing cost is closer to `$20`–`$33`!

### 3.4 Worked Example 2: Requirements Form for a Smart Greenhouse Controller

| Field | Smart Greenhouse Environmental Controller |
| :--- | :--- |
| **Name** | AutoGreen Node |
| **Purpose** | Automatically regulate temperature and humidity inside a small greenhouse and log conditions to a cloud dashboard |
| **Inputs** | Temperature/humidity sensor (digital I2C/1-wire), ambient light level (ADC), soil-moisture probe (ADC), 3 keypad buttons (menu/up/down), Wi-Fi setpoint commands |
| **Outputs** | 16×2 character LCD, exhaust-fan relay, misting-pump relay, alert buzzer/LED, periodic JSON telemetry over Wi-Fi |
| **Functions** | Sample sensors periodically; display live readings; trigger fan if $T > T_{\text{max}}$ and pump if soil moisture $< M_{\text{min}}$ with hysteresis to prevent relay chatter; send alerts on fault or out-of-range conditions |
| **Performance** | Sensor sampling every **2 s**; relay shutoff response **≤ 500 ms** on over-temperature fault; telemetry upload every 60 s (soft) |
| **Manufacturing cost** | Target **≤ `$18`** per unit at 1,000-unit volume |
| **Power** | 5 V DC wall adapter, **≤ 2.5 W** peak (optional backup coin/Li-ion RTC retains schedule for 72 h) |
| **Physical size and weight** | Dust/splash-resistant IP54 wall-mount box, `110 mm × 85 mm × 40 mm`, mass **≤ 250 g** |

### 3.5 Checking Requirements for Quality

Good requirements must be **consistent** (no contradictions, e.g., asking for 10 W radio range *and* 1-year coin-cell life), **unambiguous**, **complete**, **verifiable/testable** (say "update within 250 ms," *not* "feel snappy"), and **feasible**.

---

## 4. Step 2: Specification

If requirements are written for the *customer* (what they want in plain English), the **specification** is the precise, unambiguous engineering **contract** between the customer/system architect and the hardware/software developers. It removes every fuzzy phrase from the requirements—defining exact data formats, state transitions, timing bounds, failure modes, and interface behavior—so that developers can build and testers can write pass/fail checks without guessing.

### 4.1 Informal vs. Formal Specifications

| Aspect | Informal Specification | Formal Specification |
| :--- | :--- | :--- |
| **Notation** | Structured prose, tables, rough block sketches | Mathematical/executable notations: FSMs, UML diagrams, Data/Control Flow Graphs (DFG/CDFG), Petri nets, temporal logic (LTL), Simulink/Stateflow models |
| **Ambiguity** | Prone to misinterpretation ("shortly after," "handle errors gracefully") | Mathematically precise—only one valid meaning |
| **Verification** | Manual reviews and inspection | Automated consistency checking, simulation, model checking, and test-vector generation |
| **Effort & Readability** | Fast to write; easy for non-engineers to read | Higher learning curve; harder for end users to read directly |
| **When Used** | Early drafts, non-critical UI details | Safety-critical logic, protocols, control modes, concurrency, timing contracts |

In practice, most embedded teams combine **semi-formal visual models** (like **UML** and **Finite State Machines**) with **clear tabular specs** for pinouts, protocols, and timing.

### 4.2 UML Intuition and Essential Diagrams

The **Unified Modeling Language (UML)** gives embedded designers a standard visual language for specifying structure and behavior before coding. Four UML diagram types are most relevant to embedded systems:

1. **Use-Case Diagram:** Shows *actors* (users, external sensors, cloud servers) and the high-level interactions they trigger (e.g., User zooms map; GPS satellite sends fix).
2. **Class Diagram:** Shows static software/system objects, their attributes, methods, and relationships (e.g., `Display`, `GPSReceiver`, `MapDatabase`, `Renderer`—showing *who owns or uses whom*).
3. **Sequence Diagram:** Shows **time-ordered message exchanges** among components for a single scenario—ideal for capturing protocols, interrupts, and latency budgets!
4. **State Machine Diagram (`stateDiagram-v2`):** Shows discrete **states**, **events/triggers**, **guard conditions**, and **actions**—the workhorse for specifying embedded control logic (e.g., thermostat modes, bootloader states, washing-machine cycles).

Below is a concrete **sequence diagram** specifying one refresh cycle of the GPS moving map, and a **state machine** specifying a thermostat/greenhouse relay with **hysteresis** (preventing rapid on/off chatter around a threshold):

```mermaid
sequenceDiagram
    participant GPS as "GPS Receiver"
    participant UI as "UI / Controller"
    participant DB as "Map Database"
    participant R as "Renderer"
    participant LCD as "Display (Frame Buffer)"

    GPS->>UI: "New Fix (lat, lon, timestamp)"
    UI->>DB: "queryTiles(lat, lon, zoom)"
    DB-->>UI: "Road & Landmark Vectors"
    UI->>R: "render(vectors, marker, zoom)"
    R->>LCD: "writePixels(frameBuffer)"
    LCD-->>UI: "frameComplete (must finish <= 250 ms)"
```

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Cooling : T > Tset + 1.0 C
    Cooling --> Idle : T < Tset - 1.0 C
    Idle --> Fault : Sensor timeout or CRC error
    Cooling --> Fault : Sensor timeout or CRC error
    Fault --> Idle : Valid read and reset
```

*Why hysteresis matters in the specification:* Without the ±1.0 °C deadband, noise hovering around `30.0 °C` would click the relay on and off dozens of times per minute, burning out the relay contacts and compressor. A precise specification catches that *before* a single line of firmware is written!

---

## 5. Step 3: Architecture Design

While the specification tells you *what* the system must do, **architecture design** decides *how* the system is organized into major interacting **components** to satisfy both functional and non-functional requirements (cost, speed, power, size).

Wolf emphasizes refining the design in **two layers**:
1. **System Architecture:** A high-level functional block diagram showing major subsystems and data flows without yet committing every block to hardware vs. software.
2. **Hardware Architecture & Software Architecture:** Splitting those responsibilities cleanly—choosing which functions run as **hardware** (dedicated IC, FPGA/ASIC accelerator, frame buffer, timer) and which run as **software** (tasks/modules executing on a CPU).

### 5.1 Worked Example: GPS Moving Map Architecture (System → HW + SW)

First, the **System Architecture** (matching the functional pipeline from Module 1 slides):

```mermaid
flowchart LR
    ANT["GPS Antenna"] --> GPS["GPS Receiver"]
    GPS --> SE["Search Engine"]
    DB["Map Database"] --> SE
    SE --> REN["Renderer"]
    UI["User Interface"] --> REN
    REN --> DISP["Display"]
```

Next, refine this into **Hardware Architecture** (physical chips connected by a bus) and **Software Architecture** (logical modules and timing triggers):

**Hardware Architecture:**

```mermaid
flowchart TB
    BUS["System Bus (Address / Data / Control)"]
    CPU["CPU (MCU / Embedded Processor)"]
    MEM["Memory (Flash: Code + Map DB, SRAM: Work RAM)"]
    FB["Frame Buffer (Video RAM)"]
    DISP["LCD Display"]
    GPS["GPS Receiver IC"]
    ANT["Antenna"]
    PIO["Panel I/O (Buttons & Backlight)"]

    CPU <--> BUS
    MEM <--> BUS
    FB <--> BUS
    GPS <--> BUS
    PIO <--> BUS
    ANT --> GPS
    FB --> DISP
```

*Key architectural decision:* Notice the dedicated **Frame Buffer** separating the LCD refresh from the CPU. If the CPU had to push pixels continuously to the LCD, it would waste CPU cycles and miss GPS/button deadlines; giving the LCD its own frame buffer lets hardware scan out pixels smoothly while the CPU updates the *next* frame.

**Software Architecture:**

```mermaid
flowchart LR
    POS["Position (GPS Fix)"] --> UI["User Interface Task"]
    TMR["Hardware Timer Tick"] --> UI
    TMR --> REN["Renderer Task"]
    UI --> SEARCH["Database Search Module"]
    SEARCH --> REN
    REN --> PIX["Pixels (to Frame Buffer)"]
```

*Key architectural decision:* Both the **User Interface** and **Renderer** are triggered by a periodic **Timer** (ensuring predictable refresh intervals and button polling), while **Database Search** runs on demand whenever the user moves to a new region or changes zoom level. This cleanly separates slow storage lookups from steady display updates.

### 5.2 Key Questions Resolved During Architecture Design

- **Processor choice:** 8-bit MCU (8051/PIC), 32-bit MCU (ARM Cortex-M), or MPU (Cortex-A)?
- **Memory hierarchy:** How much internal Flash/SRAM vs. external NOR/NAND/SD card/DRAM?
- **Hardware vs. Software partitioning:** Should CRC, PWM, motor commutation, or FFT run in software or dedicated hardware peripherals/FPGA?
- **OS choice:** Bare-metal super-loop, interrupt-driven foreground/background, RTOS (FreeRTOS, Zephyr, eCos), or embedded Linux?
- **Interconnects:** Internal bus (AHB/APB) and external interfaces (SPI, I2C, UART, CAN, Ethernet, Wi-Fi/BLE).
- **Power architecture:** Battery chemistry, buck vs. LDO regulators, sleep domains, wake-up sources.

---

## 6. Step 4: Designing Hardware and Software Components

Once the architecture locks down the block diagram and interfaces (e.g., "GPS IC speaks UART at 9600 baud; Renderer outputs RGB565 pixels over SPI DMA"), engineering teams build the actual **hardware** and **software** components **in parallel** so they conform to both the architecture and the specification.

### 6.1 Hardware Component Design

- **Component selection & sourcing:** Picking exact part numbers meeting temperature, voltage, availability, lifecycle, and BOM cost targets (reading datasheets and errata carefully!).
- **Schematic capture:** Drawing electrical connections, decoupling capacitors, pull-up/pull-down resistors, crystal load caps, level shifters, ESD/surge protection, and debug headers (JTAG/SWD/UART).
- **PCB layout & DFM:** Placing parts for short high-speed/clock traces, solid ground planes, thermal vias, RF antenna keep-out zones, EMI compliance, and **Design for Manufacturability (DFM)** / **Testability (DFT)** (test pads for probes).
- **Custom logic (if needed):** Writing Verilog/VHDL RTL for an FPGA or ASIC accelerator, simulating testbenches, and synthesizing timing-closed bitstreams.
- **Mechanical/Enclosure CAD:** Confirming connector cutouts, button travel, display window, heat dissipation, and size/weight limits match Step 1.

### 6.2 Software Component Design

- **Board Support Package (BSP) & Startup Code:** Reset handler, vector table, clock/PLL setup, watchdog config, memory initialization (`.data` copy, `.bss` zeroing).
- **Device Drivers / HAL:** Low-level register-level drivers for GPIO, timers, ADC, UART, SPI, I2C, DMA, Flash, and wireless stacks, exposing clean hardware-independent APIs.
- **OS / Scheduler Integration:** Configuring bare-metal super-loop or RTOS tasks, priorities, stack sizes, tick rates, mutexes, and message queues.
- **Application Modules:** Implementing core algorithms (control loops, DSP, map search, renderer, UI, telemetry serialization) with unit tests runnable on the host PC where possible.
- **Build & Cross-Compilation Toolchain:** Host compiler (e.g., `arm-none-eabi-gcc`, Keil C51, XC8), linker script mapping code/data into exact Flash/SRAM addresses, static analyzers, and version control.

### 6.3 Hardware/Software Co-Design (Intuition)

Historically, hardware teams finished a board first and "threw it over the wall" to software teams—leading to late, expensive surprises (e.g., "why did you forget to wire an interrupt pin from the IMU?"). **Hardware/Software Co-Design** breaks down that wall by designing both together:

```mermaid
flowchart LR
    SPEC["System Specification"] --> PART["HW/SW Partitioning (Trade-off: Cost, Power, WCET, Area)"]
    PART --> HW["Hardware Path (ASIC / FPGA / PCB + Timing Model)"]
    PART --> SW["Software Path (Firmware / RTOS + Virtual Prototype)"]
    HW <--> COSIM["Co-Simulation / Emulation (Test SW on HW model early)"]
    SW <--> COSIM
    COSIM --> INT["System Integration"]
```

- **Partitioning rule of thumb:** Put high-rate, bit-level, highly parallel, or hard-timing operations (PWM generation, quadrature decoding, AES encryption, video codecs) in **hardware**; put complex branching, UI, protocols, and frequently changing business logic in **software**.
- **Reuse:** Real projects rarely design every block from scratch—they integrate pre-verified **IP cores** (ARM cores, USB controllers), standard **COTS** (commercial off-the-shelf) modules, and open-source RTOS/driver libraries to cut NRE and time-to-market.

---

## 7. Step 5: System Integration, Testing, and Debugging

**System integration** is where hardware components, PCBs, drivers, RTOS tasks, and application modules come together into a single working product—and it is famously **the hardest and most unpredictable phase** of embedded engineering!

### 7.1 Why System Integration Is Hard

Even when every unit passes its own isolated test, integration exposes subtle cross-layer bugs:
- **Timing & Race Interactions:** Two drivers that worked alone now contend for the same SPI bus or interrupt line, causing missed deadlines or data corruption.
- **Electrical/Physical Surprises:** Motor PWM noise couples into an ADC line; a brown-out dip resets the MCU only when the Wi-Fi radio transmits; an I2C pull-up resistor is too weak at 400 kHz.
- **Limited Observability & Controllability:** Inside a packaged board, probing internal signals is hard, and attaching a debugger may alter real-time timing (the "probe effect").
- **Assumption Mismatches:** Hardware wired a button active-LOW while software expected active-HIGH; one team used little-endian framing while the other sent big-endian.

### 7.2 Phased (Incremental) Bench Bring-Up

Never power up a brand-new board and flash the entire application at once! Design the architecture so integration happens **in phases**:

1. **Power & Visual Inspection (Smoke Test):** Check for solder bridges/shorts with a multimeter *before* powering; apply current-limited bench supply; verify all voltage rails (e.g., 5 V, 3.3 V, 1.8 V) and ripple on an oscilloscope.
2. **Clock, Reset & Debug Probe:** Confirm crystal/PLL oscillation, reset pin release, and JTAG/SWD connection; flash a minimal "blink LED" program to prove CPU execution and toolchain sanity.
3. **Peripheral-by-Peripheral Bring-Up:** Bring up UART debug console first (giving you visibility!), then test timers, ADC, Flash/memory, sensors, display, radio, and actuators one by one with small diagnostic tests.
4. **Driver + RTOS Integration:** Combine drivers under the scheduler and verify CPU load, stack high-water marks, interrupt latency, and shared-bus locking.
5. **Full Application & Stress Testing:** Run real workloads under worst-case conditions—temperature extremes, low battery voltage, noisy inputs, packet drops, and long-duration soak tests (24–72+ hours).
6. **Alpha & Beta Testing:**
   - **Alpha testing:** Internal engineers/QA test early integrated prototypes in lab and simulated field conditions (often using **Hardware-in-the-Loop, HIL**, rigs).
   - **Beta testing:** Selected external end users test near-production units in real operating environments to catch usability, durability, and rare real-world edge cases before mass production.

### 7.3 Verification vs. Validation

This pair is an all-time favorite exam distinction:

| Concept | Guiding Question | Focus | Example (GPS Moving Map) |
| :--- | :--- | :--- | :--- |
| **Verification** | *"Are we building the system **right**?"* | Checking conformance against the **specification** and design artifacts | Does `Renderer` complete a frame within 250 ms? Do unit tests, static analysis, and timing checks pass? |
| **Validation** | *"Are we building the **right** system?"* | Checking that the finished product actually satisfies **real user needs / requirements** in the real world | Can a hiker actually read the screen in bright sunlight, hold it comfortably, and navigate accurately across town for 8 hours? |

A system can pass **verification** perfectly and still fail **validation** (e.g., a crisp 250 ms display that is unreadable outdoors because nobody specified anti-glare brightness!).

### 7.4 Common Integration Debugging Tools

- **JTAG / SWD In-Circuit Debugger:** Step through instructions, inspect registers/RAM, set hardware breakpoints and watchpoints.
- **Logic Analyzer:** Captures dozens of digital channels simultaneously and decodes UART, SPI, I2C, CAN, and timing relationships.
- **Oscilloscope:** Inspects *analog* reality—power-rail droop, signal ringing, rise times, PWM duty cycle, noise, and crystal waveforms.
- **In-Circuit Emulator (ICE) / Instruction Trace (ETM):** Non-intrusive real-time execution trace without halting the CPU.
- **Simulator / Emulator:** Executes target binaries on a host PC (e.g., Keil uVision Simulator for 8051) before physical hardware arrives.

---

## 8. Common Mistakes and Misconceptions

1. **Treating "Requirements" and "Specification" as synonyms.**
   *Why students fall for it:* Both describe what the system should do.
   *Truth:* Requirements are *informal, customer-facing* statements of needs and constraints; the specification is *precise, unambiguous, and developer-facing*—written carefully enough to build and verify pass/fail against.

2. **Putting implementation choices inside Requirements.**
   *Mistake:* Writing "Use an STM32F407 running FreeRTOS" inside the requirements form.
   *Truth:* Unless mandated by the customer (e.g., existing certified platform), chip/OS choices belong in **Architecture Design**, not Requirements—putting them too early locks out cheaper or lower-power solutions.

3. **Confusing the Requirements Form's "Manufacturing Cost" with retail price or NRE.**
   *Truth:* Manufacturing cost is the *per-unit recurring cost* to build and test the hardware (BOM + assembly). Retail price is typically 3–5× higher; NRE is a separate one-time development cost.

4. **Thinking the design flow is strictly one-way (waterfall only).**
   *Truth:* Wolf explicitly draws **bottom-up dashed arrows** between every adjacent stage. Discovering a bottleneck in Component Design or Integration legitimately sends you back to refine Architecture or Specification.

5. **Skipping phased integration ("big-bang integration").**
   *Mistake:* Wiring all sensors, radios, motors, and full RTOS app at once, then staring at a dead board.
   *Truth:* Incremental bring-up isolates whether a failure is power, clock, soldering, driver, pinout, or logic—saving days of guesswork.

6. **Swapping Verification and Validation.**
   *Memory trick:* **V**eri**f**ication checks the speci**f**ication ("built right?"); Va**l**idation checks real-**l**ife user needs ("right product?").

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] **Wolf's 5 steps (order + bidirectional arrows):** Requirements ↔ Specification ↔ Architecture Design ↔ Designing Hardware & Software Components ↔ System Integration.
- [ ] **Top-down vs. Bottom-up:** refinement downward vs. physical-constraint/bug feedback upward.
- [ ] **Functional vs. Non-functional requirements:** *what* it does vs. *constraints* (performance [hard/soft], cost [manufacturing vs. NRE], size & weight, power/battery life).
- [ ] **Requirements form fields (all 9):** Name, Purpose, Inputs, Outputs, Functions, Performance, Manufacturing cost, Power, Physical size and weight.
- [ ] **UML diagrams:** Use-Case (actors/goals), Class (static structure/relationships), Sequence (time-ordered interactions), State Machine (states/events/guards/actions).
- [ ] **Architecture split:** System architecture → Hardware architecture (CPU, bus, memory, frame buffer, peripherals) + Software architecture (tasks, modules, timer triggers).
- [ ] **Co-design:** HW/SW partitioning (high-rate/parallel → HW; complex branching/UI → SW), co-simulation, IP/COTS reuse.
- [ ] **Integration:** Phased bring-up, alpha vs. beta testing, Verification vs. Validation, debugging tools (JTAG/SWD, logic analyzer, oscilloscope, simulator).

### Likely Exam Questions & Crisp Short Answers

1. **Q: Draw and explain the five stages of the embedded system design process, distinguishing top-down and bottom-up flow.**
   **A:** The stages are Requirements → Specification → Architecture Design → Hardware/Software Component Design → System Integration. **Top-down** moves downward, refining abstract customer needs into concrete hardware and software blocks. **Bottom-up** sends feedback upward whenever physical realities (cost, timing, power, integration bugs) require revising higher-level decisions.

2. **Q: What are the key fields of a structured embedded system requirements form?**
   **A:** Name, Purpose, Inputs, Outputs, Functions, Performance (hard deadlines and soft targets), Manufacturing cost (recurring per-unit cost, distinct from NRE), Power (watts or battery life), and Physical size and weight.

3. **Q: Distinguish between requirements and specification.**
   **A:** Requirements capture *what* the customer needs in informal, readable language (including non-functional constraints like cost and size). Specification translates those needs into a precise, unambiguous, often formal (e.g., UML/FSM) engineering contract that guides design and defines pass/fail verification tests.

4. **Q: Why do we refine a system architecture into separate hardware and software architectures?**
   **A:** The system architecture defines *what major functional blocks exist* (e.g., search engine, renderer, GPS). Refining it into hardware architecture assigns physical components and interconnects (CPU, bus, memory, frame buffer, I/O), while software architecture organizes tasks, modules, data flows, and timing triggers—enabling parallel HW/SW component development and trade-off verification.

5. **Q: What is hardware/software co-design, and why is it preferred over sequential design?**
   **A:** HW/SW co-design develops hardware and software concurrently with shared partitioning and co-simulation rather than finalizing hardware before starting software. It cuts time-to-market, avoids costly board respins from missed pin/interrupt assumptions, and lets engineers trade off cost, power, and speed across the HW/SW boundary.

6. **Q: Why is system integration particularly challenging in embedded systems, and how do engineers manage it?**
   **A:** Integration uncovers cross-layer electrical, timing, bus-contention, and assumption bugs that isolated unit tests miss, compounded by limited observability and real-time probe effects. Engineers manage it by designing for testability up front and performing **phased bring-up** (power/smoke → clock/debug → UART → individual peripherals → RTOS → full stress/alpha/beta tests).

7. **Q: Differentiate verification from validation.**
   **A:** **Verification** confirms the product matches its engineering specification ("building the system right," e.g., timing analysis, unit tests). **Validation** confirms the finished product satisfies actual stakeholder needs in real-world operation ("building the right system," e.g., field/beta trials).
