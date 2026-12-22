---
title: "Basics of the Physical Layer"
summary: "Covers analog and digital signals, sine wave parameters, Hz vs bps bandwidth, transmission modes, bit rate vs baud rate, impairments and decibels, Nyquist and Shannon capacity theorems with derivations and numericals, and guided vs unguided media."
---

# Basics of the Physical Layer

Everything higher up in networking — HTTP requests, TCP segments, IP packets, Ethernet frames — ultimately has to leave a computer as **physical energy**: voltages pulsing down copper wires, flashes of infrared light racing through glass fibers, or radio waves oscillating through the air. **Layer 1 (the Physical Layer)** handles that conversion from abstract bits (`0` and `1`) to real-world signals and back again.

---

## 1. Role and Characteristics of the Physical Layer

The Physical Layer accepts a raw stream of bits from the Data Link Layer and turns it into signals suited to the transmission medium. It defines four classes of specification:

1. **Mechanical:** Physical dimensions, cable types, and plug/socket geometry (e.g., 8P8C/RJ-45 plug, LC fiber connector).
2. **Electrical / Optical:** Voltage levels, current, laser wavelength, optical power, and impedance (e.g., 100 Ω twisted pair, 50 Ω/75 Ω coax).
3. **Functional:** Meaning of each pin or signal line (e.g., transmit pair vs. receive pair).
4. **Procedural (Timing):** Order of events to initiate transmission, bit duration, and clock synchronization.

Crucially, the Physical Layer has **no concept of frames, MAC addresses, IP addresses, or packet boundaries**. If lightning flips a bit in transit, Layer 1 happily delivers the flipped bit upward; error detection and recovery belong to Layer 2 and higher.

---

## 2. Analog vs. Digital Data and Signals

Both **data** (information itself) and **signals** (electromagnetic representation sent on a wire) can be either **analog** (continuous values over time) or **digital** (discrete levels representing binary states):

| Conversion | Meaning | Real-World Example |
| --- | --- | --- |
| **Digital data → Digital signal** | Line encoding (NRZ, Manchester) | Ethernet over Cat6 LAN cable, USB |
| **Digital data → Analog signal** | Modulation (ASK, FSK, PSK, QAM) | Wi-Fi, 5G cellular, cable modem (DOCSIS) |
| **Analog data → Digital signal** | Sampling & quantization (PCM) | VoIP microphone converting voice to digital packets |
| **Analog data → Analog signal** | Carrier modulation (AM, FM) | Traditional FM radio broadcast |

- **Periodic signal:** Repeats an identical pattern every fixed interval $T$ (e.g., a pure sine wave carrier).
- **Aperiodic signal:** Never repeats strictly (e.g., arbitrary user data or human speech).
- **Fourier intuition (crucial!):** By Fourier's theorem, *any* composite signal — including a sharp-edged digital square wave — is a sum of infinitely many pure **sine waves** of different frequencies, amplitudes, and phases. A physical wire always attenuates high frequencies, which **rounds off square edges**. Sending faster digital bits requires higher-frequency harmonics to survive, which is why **frequency bandwidth (Hz)** directly caps **data rate (bps)**!

---

## 3. Sine Wave Parameters

A pure periodic sine wave is fully specified by:

$$s(t) = A \sin(2\pi f t + \phi) = A \sin\!\left(\frac{2\pi t}{T} + \phi\right)$$

| Parameter | Symbol | Unit | Meaning |
| --- | --- | --- | --- |
| **Peak Amplitude** | $A$ | Volts (V), Amperes (A), or Watts (W) | Maximum absolute deviation from zero; corresponds to signal strength/power |
| **Frequency** | $f$ | Hertz (Hz = cycles/s) | Number of complete oscillations per second |
| **Period** | $T$ | Seconds (s) | Time required for one complete cycle: $T = \frac{1}{f}$ |
| **Phase** | $\phi$ | Radians or degrees | Horizontal shift relative to time $t = 0$ ($2\pi\text{ rad} = 360^\circ$) |
| **Wavelength** | $\lambda$ | Meters (m) | Physical distance occupied by one complete cycle in the medium: $\lambda = v \cdot T = \frac{v}{f}$ |

Here $v$ is the propagation speed in the medium ($\approx 3.0 \times 10^8\text{ m/s}$ in vacuum/air, $2.3 \times 10^8\text{ m/s}$ in copper, $2.0 \times 10^8\text{ m/s}$ in optical fiber).

Below, compare a reference wave $y = \sin(x)$, a higher-frequency half-amplitude wave $y = 0.5\sin(2x)$, and a $90^\circ$ ($\pi/2 \approx 1.57\text{ rad}$) phase-shifted wave $y = \sin(x + 1.57)$:

```plot
x: 0, 6.28
y: -1.3, 1.3
y = sin(x)
y = 0.5 * sin(2 * x)
y = sin(x + 1.57)
```

---

## 4. Bandwidth: Hz vs. bps

The word **bandwidth** carries **two distinct meanings** in networking — never confuse them in an exam:

| Meaning | Unit | Definition | Concrete Example |
| --- | --- | --- | --- |
| **Analog (Signal) Bandwidth** | **Hertz (Hz)** | Width of the range of frequencies a channel passes reliably: $B = f_{\text{high}} - f_{\text{low}}$ | Classic telephone voice channel: $3300\text{ Hz} - 300\text{ Hz} = \mathbf{3{,}000\text{ Hz}}$ |
| **Digital (Data-Link) Bandwidth** | **Bits per second (bps)** | Maximum rate at which digital bits can be pushed onto the link | Gigabit Ethernet: $\mathbf{1\text{ Gbps}} = 10^9\text{ bps}$ |

They are linked mathematically by the **Nyquist** and **Shannon** theorems (Section 8): a wider analog bandwidth in **Hz** enables a proportionally higher digital data rate in **bps**.

---

## 5. Transmission Modes and Signaling Types

### 5.1 Simplex, Half-Duplex, and Full-Duplex

| Mode | Directionality | Simultaneous Both Ways? | Real-World Examples |
| --- | --- | --- | --- |
| **Simplex** | One-way only (A → B) | No (fixed direction forever) | FM radio, TV broadcast, keyboard-to-PC |
| **Half-Duplex** | Both ways, *one at a time* | No (must take turns) | Walkie-talkie, legacy Ethernet hub, standard Wi-Fi (802.11) |
| **Full-Duplex** | Both ways *simultaneously* | Yes (two separate paths/frequencies/echo cancellation) | Telephone call, modern switched Ethernet (100BASE-TX/1000BASE-T) |

### 5.2 Serial vs. Parallel Transmission

- **Parallel Transmission:** Sends $n$ bits simultaneously over $n$ separate wires (e.g., old printer cables, internal CPU/PCI buses). *Limitation over long distances:* **Clock skew** (bits arrive at slightly different times), electromagnetic **crosstalk** between adjacent wires, and high cable cost.
- **Serial Transmission:** Sends bits one after another down a single channel. Dominates all modern networking (Ethernet, fiber, USB, PCIe, SATA) because a single carefully shielded differential pair or fiber runs cleanly at multi-Gbps speeds with zero inter-wire skew!
  - *Asynchronous serial:* Frames each byte with start/stop bits; no shared clock line.
  - *Synchronous serial:* Sends a continuous bit stream synchronized via an embedded clock (e.g., Manchester, 8b/10b, 64b/66b encoding — detailed in Module 2).

### 5.3 Baseband vs. Broadband

- **Baseband:** Transmits a *single* digital signal directly onto the medium **without** shifting it to a high-frequency carrier. Uses the **entire bandwidth** of the medium for one channel at a time (e.g., classic Ethernet LANs). Often supports bidirectional links via time-sharing or separate wire pairs.
- **Broadband:** Modulates digital or analog data onto **multiple high-frequency analog carrier waves** using FDM so many independent channels (TV channels, internet upstream/downstream) coexist simultaneously on one cable (e.g., DOCSIS coaxial cable broadband).

---

## 6. Bit Rate vs. Baud Rate (Symbol Rate)

- **Bit Rate ($R_b$, bps):** Number of **bits** transmitted per second. Each bit has duration $T_b = \frac{1}{R_b}$.
- **Baud Rate / Symbol Rate ($R_s$, baud or symbols/s):** Number of **signal changes (symbols)** transmitted per second.

If a modulation scheme defines $M$ distinct distinguishable symbols (combinations of amplitude, phase, or voltage levels), each symbol encodes $n = \log_2 M$ bits:

$$R_b = R_s \cdot \log_2 M \iff R_s = \frac{R_b}{\log_2 M}$$

| Modulation / Signaling | Distinct Symbols ($M$) | Bits per Symbol ($\log_2 M$) | Relationship ($R_b$ vs. $R_s$) |
| --- | --- | --- | --- |
| Binary NRZ / BPSK | $2$ | $1$ | $R_b = R_s$ |
| 4-PAM / QPSK | $4$ | $2$ | $R_b = 2 R_s$ |
| 16-QAM | $16$ | $4$ | $R_b = 4 R_s$ |
| 64-QAM | $64$ | $6$ | $R_b = 6 R_s$ |
| 256-QAM | $256$ | $8$ | $R_b = 8 R_s$ |

> [!IMPORTANT]
> **Baud ≠ bps** whenever $M > 2$! Modern Wi-Fi and fiber transceivers achieve huge bit rates inside limited frequency bands by packing many bits into each symbol (e.g., 1024-QAM carries 10 bits per symbol).

---

## 7. Transmission Impairments and Decibels

No physical medium is perfect. Every signal suffers three fundamental impairments:

### 7.1 Attenuation (Signal Weakening) and Decibels (dB)

**Attenuation** is the progressive loss of signal energy over distance (due to resistance in copper, absorption/scattering in fiber, inverse-square spreading in air). Engineers compensate with **amplifiers** (analog) or **repeaters/regenerators** (digital — which cleanly reconstruct `0`s and `1`s instead of amplifying noise along with the signal!).

Because signal powers span many orders of magnitude, engineers express ratios in **decibels (dB)**:

$$\text{Gain/Loss (dB)} = 10 \log_{10}\!\left(\frac{P_2}{P_1}\right) = 20 \log_{10}\!\left(\frac{V_2}{V_1}\right)$$

*(The factor of $20$ for voltage follows from $P \propto V^2$, so $10\log_{10}(V_2^2/V_1^2) = 20\log_{10}(V_2/V_1)$ assuming identical impedance.)*

- Negative dB = **loss (attenuation)** ($P_2 < P_1$).
- Positive dB = **gain (amplification)** ($P_2 > P_1$).
- **Key mental anchors:** $+3\text{ dB} \approx 2\times$ power; $-3\text{ dB} \approx 0.5\times$ power; $+10\text{ dB} = 10\times$ power; $-10\text{ dB} = 0.1\times$ power; $+20\text{ dB} = 100\times$ power.
- **Cascaded stages simply ADD in dB:** $\text{dB}_{\text{total}} = \text{dB}_1 + \text{dB}_2 + \dotsb + \text{dB}_k$.
- **Absolute power in dBm** (referenced to $1\text{ mW}$): $P_{\text{dBm}} = 10 \log_{10}\!\left(\frac{P}{1\text{ mW}}\right)$.

### 7.2 Distortion (Delay / Phase Distortion)

Occurs only in **composite signals** (like square digital pulses). Different frequency components travel through a medium at slightly different speeds, so they arrive **out of phase** relative to one another. The received waveform smears and can spill into neighboring bit slots (**inter-symbol interference, ISI**).

### 7.3 Noise and Signal-to-Noise Ratio (SNR)

**Noise** is unwanted random or external energy added to the signal. Four major types:

| Noise Type | Cause | Mitigation |
| --- | --- | --- |
| **Thermal Noise** *(Johnson–Nyquist)* | Random agitation of electrons due to temperature; unavoidable floor $N = k_B T B$ *(where $k_B = 1.380649 \times 10^{-23}\text{ J/K}$, $T$ in Kelvin, $B$ in Hz)* | Lower receiver temperature, reduce bandwidth, raise signal power |
| **Induced Noise** | Motors, power lines, fluorescent lamps acting like transmitting antennas inducing current in cables | Keep data cables away from AC lines; use shielding or fiber |
| **Crosstalk** | Electromagnetic coupling between adjacent wire pairs inside the same cable bundle (NEXT = Near-End, FEXT = Far-End) | Twisting pairs at different twist rates per pair, shielding |
| **Impulse Noise** | Short, high-energy spikes (lightning, power surges, relay switching) | Error-correcting codes, interleaving, surge arrestors, optical fiber |

**Signal-to-Noise Ratio (SNR)** quantifies signal quality:

$$\text{SNR} = \frac{P_{\text{signal}}}{P_{\text{noise}}} \qquad \text{(dimensionless linear power ratio)}$$

$$\text{SNR}_{\text{dB}} = 10 \log_{10}(\text{SNR}) \iff \text{SNR} = 10^{\,\text{SNR}_{\text{dB}}/10}$$

---

## 8. Theoretical Data-Rate Limits: Nyquist and Shannon

Two classic theorems tell us the **absolute physical speed limit** of any communication channel of analog bandwidth $B$ (in Hz).

### 8.1 Nyquist Bit Rate (Noiseless Channel)

Harry Nyquist proved that over an ideal **noiseless** low-pass channel of bandwidth $B$ Hz, the maximum distortion-free symbol rate without inter-symbol interference (ISI) is **$2B$ symbols per second**. If each symbol chooses from $M$ discrete voltage/phase levels (carrying $\log_2 M$ bits per symbol), the maximum bit rate is:

$$C_{\text{Nyquist}} = 2B \log_2 M \quad (\text{bps})$$

- **Intuition:** You can always push higher data rates on a noiseless wire by doubling $M$ ($2 \to 4 \to 8 \to 16$ levels). In a truly noiseless universe, $C \to \infty$ as $M \to \infty$!
- **Why reality stops you:** Any real channel contains noise. Cramming too many voltage levels into a fixed voltage swing shrinks the spacing between adjacent levels until noise causes the receiver to misread one level as its neighbor!

### 8.2 Shannon–Hartley Capacity (Noisy Channel)

Claude Shannon proved in 1948 that for a channel of bandwidth $B$ Hz disturbed by Additive White Gaussian Noise (AWGN) with linear power ratio $\text{SNR} = P_s / P_n$, the maximum achievable error-free bit rate (for *any* coding or modulation scheme!) is:

$$C_{\text{Shannon}} = B \log_2(1 + \text{SNR}) \quad (\text{bps})$$

#### Intuition Behind the Formula (Derivation Sketch)

Suppose the noise has average power $N$ and the signal has average power $S$, so the total received signal+noise waveform has average power $S + N$, giving RMS amplitude $\sqrt{S + N}$. Noise blurs any transmitted level within an uncertainty band of RMS width $\sqrt{N}$. Therefore, the receiver can reliably distinguish approximately:

$$M_{\text{eff}} \approx \frac{\text{Total RMS Amplitude}}{\text{Noise RMS Amplitude}} = \sqrt{\frac{S + N}{N}} = \sqrt{1 + \text{SNR}}$$

distinct amplitude levels per symbol! Substituting $M_{\text{eff}} = \sqrt{1 + \text{SNR}}$ directly into Nyquist's formula gives:

$$C = 2B \log_2\!\left(\sqrt{1 + \text{SNR}}\right) = 2B \cdot \frac{1}{2} \log_2(1 + \text{SNR}) = B \log_2(1 + \text{SNR})$$

*(Note: Shannon's rigorous proof uses high-dimensional vector geometry / sphere packing of band-limited Gaussian waveforms to show arbitrarily low error probability is achievable below $C$ and impossible above $C$.)*

**Normalized Spectral Efficiency ($C/B$ vs. linear SNR):** The curve below plots $y = \frac{\log(1+x)}{\log(2)} = \log_2(1 + \text{SNR})$ in bits/s/Hz. Notice the **diminishing returns**: doubling bandwidth doubles capacity linearly, whereas doubling power adds at most **1 bit/s/Hz** at high SNR!

```plot
x: 0, 100
y: 0, 7.5
y = log(1 + x) / log(2)
```

### 8.3 Combining Both Theorems in Real Design

To design an actual system, **both** limits must hold simultaneously:
1. Compute the absolute ceiling $C_{\text{Shannon}} = B \log_2(1 + \text{SNR})$.
2. Equate $2B \log_2 M = C_{\text{Shannon}}$ to find the maximum useful number of signal levels:
   $$M_{\max} = \sqrt{1 + \text{SNR}}$$
3. In practice, systems pick a power-of-2 constellation $M \le M_{\max}$ (so each symbol carries an integer number of bits $n = \log_2 M$) and add error-correcting codes (FEC) to operate close to Shannon's bound.

> [!CAUTION]
> **#1 Exam Trap:** **NEVER plug $\text{SNR}_{\text{dB}}$ directly into Shannon's formula!** Always convert $\text{SNR}_{\text{dB}}$ to the linear ratio first using $\text{SNR} = 10^{\text{SNR}_{\text{dB}}/10}$. (For example, `30 dB` means `SNR = 1000`, NOT `30`!)

---

## 9. Guided (Wired) Transmission Media

Guided media confine electromagnetic or optical signals inside a physical conductor.

### 9.1 Twisted-Pair Cable (Copper)

Two insulated copper wires twisted around each other in a helix to form a balanced differential pair.
- **Why twist?** External electromagnetic noise strikes both wires nearly equally over each full twist cycle, so the **receiver subtracts the two voltages** (differential signaling) and cancels the noise while doubling the desired signal! Varying twist rates across the 4 pairs inside one cable minimizes internal **crosstalk**.
- **UTP (Unshielded Twisted Pair):** No foil shield; cheaper, lighter, flexible; dominates office/home Ethernet LANs.
- **STP (Shielded Twisted Pair):** Wraps individual pairs and/or the whole bundle in metallic foil/braid; better EMI immunity in factories/data centers, costlier, requires proper grounding.

| Category | Max Frequency | Standard Ethernet Speed | Max Distance (Full Speed) | Typical Use |
| --- | --- | --- | --- | --- |
| **Cat5e** | $100\text{ MHz}$ | $1\text{ Gbps}$ (1000BASE-T) | $100\text{ m}$ | Legacy/budget office LANs |
| **Cat6** | $250\text{ MHz}$ | $1\text{ Gbps}$ ($10\text{ Gbps}$ to $55\text{ m}$) | $100\text{ m}$ ($55\text{ m}$ @ 10G) | Modern standard office/campus wiring |
| **Cat6a** | $500\text{ MHz}$ | $10\text{ Gbps}$ (10GBASE-T) | $100\text{ m}$ | High-speed enterprise/Wi-Fi 6/7 uplinks |
| **Cat7** | $600\text{ MHz}$ | $10\text{ Gbps}$ (shielded) | $100\text{ m}$ | Shielded industrial/data-center runs |
| **Cat8** | $2{,}000\text{ MHz}$ | $25/40\text{ Gbps}$ | $30\text{ m}$ | Short switch-to-server data-center links |

Connector: **RJ-45 (8P8C)**.

### 9.2 Coaxial Cable (Copper)

Consists of four concentric layers sharing a common axis (*co-axial*): inner solid/stranded copper conductor → insulating dielectric → braided metallic outer shield (serves as return path and EMI cage) → protective plastic jacket.
- Higher noise immunity and bandwidth than UTP; supports longer unrepeated runs than twisted pair.
- **50 Ω coax:** Baseband digital (legacy 10BASE2/10BASE5 Ethernet).
- **75 Ω coax:** Broadband analog/DOCSIS cable TV and cable broadband internet (RG-6, RG-59).
- Connectors: **BNC** (50 Ω), **F-type** (75 Ω cable TV).

### 9.3 Optical Fiber (Glass / Plastic)

Transmits pulses of infrared light through an ultra-pure glass **core** wrapped inside a slightly lower-refractive-index **cladding** ($n_{\text{core}} > n_{\text{cladding}}$), surrounded by a buffer coating and strength jacket.

- **Physical principle — Total Internal Reflection (TIR):** By Snell's law, any light ray hitting the core–cladding boundary at an angle greater than the **critical angle**:
  $$\theta_c = \arcsin\!\left(\frac{n_{\text{cladding}}}{n_{\text{core}}}\right)$$
  bounces 100% back inside the core with virtually zero leakage, guiding light around gentle bends!
- **Numerical Aperture:** $\text{NA} = \sqrt{n_{\text{core}}^2 - n_{\text{cladding}}^2}$ (measures light-gathering cone).
- **Standard low-loss optical windows:** `850 nm` (short-range MMF), `1310 nm` (low chromatic dispersion), `1550 nm` (lowest attenuation, $\approx 0.2\text{ dB/km}$ — ideal for long-haul and DWDM undersea cables!).

| Fiber Type | Core Diameter | Light Source | Modes / Dispersion | Typical Distance | Use Case |
| --- | --- | --- | --- | --- | --- |
| **MMF — Step-Index** | $50\text{–}62.5\ \mu\text{m}$ | LED (cheap) | Many zigzag paths; high **modal dispersion** limits speed × distance | $< 300\text{–}550\text{ m}$ | Legacy short building links |
| **MMF — Graded-Index** | $50\ \mu\text{m}$ | VCSEL laser / LED | Core index bends rays gradually so outer rays travel faster in lower-index glass, reducing dispersion | Up to $\sim 550\text{ m}$ @ 10G | Inside buildings & data-center racks |
| **SMF — Single-Mode** | $8\text{–}10\ \mu\text{m}$ | Laser diode (LD) | One single straight-ish mode; **zero modal dispersion**; massive reach & capacity | $10\text{ km}$–$100\text{+ km}$ (amplified: transoceanic) | ISP backbones, metro rings, FTTH, subsea cables |

- **Key advantages of fiber:** Immense bandwidth (Tbps per fiber with DWDM), ultra-low attenuation ($\approx 0.2\text{ dB/km}$ at 1550 nm), **complete immunity to EMI, crosstalk, and lightning**, light weight, hard to tap covertly.
- **Disadvantages:** Higher transceiver/splicing cost, unidirectional (typically paired fibers or bi-directional WDM), fragile under tight bends.

---

## 10. Unguided (Wireless) Transmission Media

Unguided media radiate electromagnetic waves freely through air, vacuum, or water using antennas.

- **Propagation modes:**
  - *Ground-wave propagation* ($< 2\text{ MHz}$): hugs Earth's curvature (AM radio).
  - *Sky-wave propagation* ($2\text{–}30\text{ MHz}$): bounces off the ionosphere around the globe (shortwave radio).
  - *Line-of-sight (LOS) propagation* ($> 30\text{ MHz}$): travels in straight lines between antennas within horizon/direct view (FM, TV, Wi-Fi, microwaves, satellite).

| Medium | Approximate Band | Directionality | Wall Penetration | Typical Distance | Applications |
| --- | --- | --- | --- | --- | --- |
| **Radio Waves** | $3\text{ kHz}$–$1\text{ GHz}$ *(note)* | Omnidirectional | Good | Meters to km | AM/FM radio, multicast, IoT (LoRa/Sub-GHz), TV |
| **Microwaves** | $1\text{ GHz}$–$300\text{ GHz}$ | Directional (LOS; parabolic/phased array) | Poor–Moderate (high freq blocked by walls/rain fade) | km (terrestrial) to $35{,}786\text{ km}$ (GEO sat) | Terrestrial backhaul towers, satellites (GEO/MEO/LEO), Wi-Fi (2.4/5/6 GHz), 4G/5G, Bluetooth |
| **Infrared (IR)** | $300\text{ GHz}$–$400\text{ THz}$ | Short-range LOS | **None** (blocked by walls — adds room privacy!) | Few meters | TV remotes, short-range optical sensors |

> [!NOTE]
> *Spectrum classification nuance:* Textbooks such as Forouzan classify `3 kHz–1 GHz` as radio waves and `1–300 GHz` as microwaves, while everyday networking notes (including `Module-1.pdf`) informally group **Wi-Fi (2.4/5/6 GHz)** and **cellular** under "radio waves." Both usages are understood — when answering exams, state the frequency band explicitly (e.g., 2.4/5 GHz ISM microwave/radio band).

**Unique challenge of unguided media:** Because the air is a **shared broadcast medium**, simultaneous transmissions collide and interfere. Wireless systems require medium-access coordination (CSMA/CA in Wi-Fi, scheduled time/frequency resource blocks in 5G) and must handle **multipath fading** (signals bouncing off walls and arriving out of phase) and **free-space path loss** ($\propto d^2$).

---

## 11. Guided Media Comparison & Campus Selection Challenge

| Property | Twisted Pair (UTP) | Coaxial Cable | Optical Fiber (SMF) | Radio / Microwave | Infrared |
| --- | --- | --- | --- | --- | --- |
| **Cost** | Very Low | Low–Medium | Medium–High | Medium–High (towers/spectrum) | Very Low |
| **Bandwidth** | Up to $10\text{–}40\text{ Gbps}$ | High ($1\text{–}10\text{ Gbps}$ DOCSIS) | **Extreme** (multi-Tbps w/ DWDM) | Moderate–High (shared) | Moderate |
| **Attenuation / Reach** | High ($\le 100\text{ m}$) | Medium ($\sim 500\text{ m}$–km w/ amps) | **Very Low** ($0.2\text{ dB/km}$, $100\text{+ km}$) | High (distance + rain fade) | Very short (few m) |
| **EMI Immunity** | Low–Moderate (twisting helps) | Good (braided shield) | **Complete** (glass, no electricity) | Vulnerable to interference | Immune to RF EMI; blocked by sunlight |
| **Installation Ease** | Very Easy | Moderate | Harder (fusion splicing) | Easy for mobile hosts | Very Easy |

### Worked Media Selection Scenarios (from Course Activity)

- **(a) Two buildings 2 km apart needing very high bandwidth and lightning immunity:** **Single-mode optical fiber** — exceeds UTP's 100 m reach, offers multi-Gbps+ bandwidth, and is immune to lightning/EMI.
- **(b) Moving student laptops in a hostel common room:** **Wi-Fi (IEEE 802.11, 2.4/5/6 GHz wireless)** — supports mobility without cables.
- **(c) Desktop PC 5 m from a switch in a low-interference office:** **Cat6 UTP twisted pair** — cheapest, easiest to terminate, handles 1–10 Gbps effortlessly at 5 m.
- **(d) Two ground stations via an orbiting satellite:** **Microwaves (directional line-of-sight)** — penetrates atmosphere and focuses energy via high-gain dish antennas.

---

## 12. Fully Worked Numericals

### Numerical 1: Sine Wave Period and Wavelength Across Media

**Problem:** A $100\text{ MHz}$ sine wave travels through (a) free space ($3.0 \times 10^8\text{ m/s}$), (b) copper ($2.3 \times 10^8\text{ m/s}$), and (c) optical fiber ($2.0 \times 10^8\text{ m/s}$). Find its period $T$ and wavelength $\lambda$ in each medium.

**Solution:**
- Period (independent of medium): $T = \frac{1}{f} = \frac{1}{100 \times 10^6\text{ Hz}} = 10^{-8}\text{ s} = \mathbf{10\text{ ns}}$.
- Free space: $\lambda = \frac{3.0 \times 10^8}{100 \times 10^6} = \mathbf{3.00\text{ m}}$.
- Copper: $\lambda = \frac{2.3 \times 10^8}{100 \times 10^6} = \mathbf{2.30\text{ m}}$.
- Optical fiber: $\lambda = \frac{2.0 \times 10^8}{100 \times 10^6} = \mathbf{2.00\text{ m}}$.

### Numerical 2: Bit Rate vs. Baud Rate

**Problem:** (a) A 16-QAM modem transmits at $1{,}000\text{ baud}$. Find its bit rate. (b) A 64-QAM link transmits at $20\text{ Mbaud}$. Find its bit rate.

**Solution:**
- (a) 16-QAM has $M = 16 \implies \log_2 16 = 4\text{ bits/symbol}$.
  $$R_b = 1{,}000 \times 4 = \mathbf{4{,}000\text{ bps} = 4\text{ kbps}}$$
- (b) 64-QAM has $M = 64 \implies \log_2 64 = 6\text{ bits/symbol}$.
  $$R_b = 20 \times 10^6 \times 6 = \mathbf{120\text{ Mbps}}$$

### Numerical 3: Decibel Cascade & dBm Output Power

**Problem:** A signal enters a transmission chain at $P_{\text{in}} = 10\text{ mW}$. It passes through Cable 1 (loss $-4\text{ dB}$), an amplifier (gain $+12\text{ dB}$), and Cable 2 (loss $-6\text{ dB}$). Find the output power in **dBm** and **mW**.

**Solution:**
1. Input in dBm: $P_{\text{in,dBm}} = 10 \log_{10}(10\text{ mW} / 1\text{ mW}) = \mathbf{+10\text{ dBm}}$.
2. Net dB change: $-4 + 12 - 6 = \mathbf{+2\text{ dB}}$.
3. Output in dBm: $P_{\text{out,dBm}} = 10 + 2 = \mathbf{+12\text{ dBm}}$.
4. Output in mW:
   $$P_{\text{out}} = 10 \times 10^{2/10} = 10 \times 1.58489 = \mathbf{15.85\text{ mW}}$$

### Numerical 4: Thermal Noise Power

**Problem:** Compute the thermal noise power in watts and dBm inside a $1\text{ MHz}$ receiver channel at room temperature $T = 300\text{ K}$ ($k_B = 1.380649 \times 10^{-23}\text{ J/K}$).

**Solution:**
$$N = k_B T B = (1.380649 \times 10^{-23}) \times 300 \times 10^6 = \mathbf{4.142 \times 10^{-15}\text{ W}}$$
Converting to dBm ($1\text{ mW} = 10^{-3}\text{ W}$):
$$N_{\text{dBm}} = 10 \log_{10}\!\left(\frac{4.142 \times 10^{-15}}{10^{-3}}\right) = 10 \log_{10}(4.142 \times 10^{-12}) = \mathbf{-113.83\text{ dBm}}$$

### Numerical 5: Nyquist Theorem (Noiseless Channel)

**Problem:** (a) A noiseless $3\text{ kHz}$ channel uses $M = 8$ signal levels. What is the maximum bit rate? (b) A noiseless $20\text{ kHz}$ channel must carry $120\text{ kbps}$. How many signal levels $M$ are required?

**Solution:**
- (a) $C = 2B \log_2 M = 2 \times 3{,}000 \times \log_2 8 = 6{,}000 \times 3 = \mathbf{18{,}000\text{ bps} = 18\text{ kbps}}$.
- (b) $120{,}000 = 2 \times 20{,}000 \times \log_2 M \implies \log_2 M = \frac{120{,}000}{40{,}000} = 3 \implies M = 2^3 = \mathbf{8\text{ levels}}$.

### Numerical 6: Shannon Capacity (Noisy Telephone Line)

**Problem:** A voice-grade telephone channel has analog bandwidth $B = 3{,}000\text{ Hz}$ and $\text{SNR}_{\text{dB}} = 30\text{ dB}$. Find its theoretical maximum bit rate.

**Solution:**
1. Convert dB to linear SNR: $\text{SNR} = 10^{30/10} = 10^3 = \mathbf{1{,}000}$.
2. Apply Shannon:
   $$C = B \log_2(1 + \text{SNR}) = 3{,}000 \times \log_2(1001) = 3{,}000 \times 9.9672 = \mathbf{29{,}901.7\text{ bps} \approx 29.9\text{ kbps}}$$

### Numerical 7: Combined Shannon + Nyquist Design

**Problem:** A channel has bandwidth $B = 1\text{ MHz}$ and $\text{SNR}_{\text{dB}} = 20\text{ dB}$.
1. Find the Shannon capacity limit $C$.
2. Determine the maximum theoretical number of signal levels $M$ via Nyquist.
3. Choose the largest practical power-of-2 constellation $M$ and compute its achieved bit rate.

**Solution:**
1. Linear SNR: $\text{SNR} = 10^{20/10} = 100$.
   $$C = 10^6 \times \log_2(1 + 100) = 10^6 \times \log_2(101) = \mathbf{6.658\text{ Mbps}}$$
2. Equating $2B \log_2 M = C$:
   $$M_{\max} = \sqrt{1 + \text{SNR}} = \sqrt{101} \approx \mathbf{10.05\text{ levels}}$$
3. Largest power of 2 satisfying $M \le 10.05$ is **$M = 8$** (3 bits/symbol). Note $M = 16$ would demand $2(1\text{ MHz})(4) = 8\text{ Mbps} > 6.658\text{ Mbps}$, violating Shannon!
   - Achieved bit rate with $M = 8$: $R_b = 2 \times 10^6 \times \log_2 8 = \mathbf{6.0\text{ Mbps}}$.

### Numerical 8: Optical Fiber Critical Angle and Numerical Aperture

**Problem:** An optical fiber has core refractive index $n_1 = 1.48$ and cladding index $n_2 = 1.46$. Find the critical angle $\theta_c$ for total internal reflection and its numerical aperture $\text{NA}$.

**Solution:**
$$\theta_c = \arcsin\!\left(\frac{1.46}{1.48}\right) = \arcsin(0.98649) = \mathbf{80.57^\circ}$$
$$\text{NA} = \sqrt{1.48^2 - 1.46^2} = \sqrt{2.1904 - 2.1316} = \sqrt{0.0588} = \mathbf{0.2425}$$

---

## 13. Common Mistakes and Misconceptions

1. **"Plugging $\text{SNR}_{\text{dB}}$ directly into $B\log_2(1 + \text{SNR})$."**
   - *Fix:* Always convert first: $\text{SNR} = 10^{\text{SNR}_{\text{dB}}/10}$.
2. **"Power halved is $-6\text{ dB}$."**
   - *Fix:* Power uses $10\log_{10}$ so half power is **$-3\text{ dB}$**. Voltage uses $20\log_{10}$ so half voltage is **$-6\text{ dB}$**.
3. **"A digital square wave only occupies one frequency."**
   - *Fix:* Sharp transitions contain infinitely many high-frequency sine harmonics; real cables bandwidth-limit them, rounding edges and causing distortion.
4. **"Baud rate always equals bit rate."**
   - *Fix:* True only for binary signaling ($M = 2$). For $M$-level signaling, $R_b = R_s \log_2 M$.
5. **"Single-mode fiber has a wider core than multi-mode fiber."**
   - *Fix:* Backwards! **Single-mode** has a tiny core ($8\text{–}10\ \mu\text{m}$) restricting light to one path (zero modal dispersion, huge reach). **Multi-mode** has a wider core ($50\text{–}62.5\ \mu\text{m}$) allowing multiple paths.

---

## 14. Exam Notes

### Memorisation Checklist

- [ ] Sine wave: $s(t) = A\sin(2\pi ft + \phi)$, $T = 1/f$, $\lambda = v/f$
- [ ] Bandwidth in Hz ($f_{\text{high}} - f_{\text{low}}$) vs. data rate in bps
- [ ] Bit rate vs. baud rate: $R_b = R_s \log_2 M$
- [ ] Decibels: power $10\log_{10}(P_2/P_1)$, voltage $20\log_{10}(V_2/V_1)$; $\pm 3\text{ dB} \approx 2\times/0.5\times$ power; cascade adds
- [ ] Thermal noise: $N = k_B T B$; $\text{SNR}_{\text{dB}} = 10\log_{10}(P_s/P_n)$
- [ ] Nyquist (noiseless): $C = 2B\log_2 M$; Shannon (noisy): $C = B\log_2(1 + \text{SNR})$; combined $M_{\max} = \sqrt{1+\text{SNR}}$
- [ ] 4 noise types: thermal, induced, crosstalk (NEXT/FEXT), impulse
- [ ] Fiber TIR: $n_1 > n_2$, $\theta_c = \arcsin(n_2/n_1)$; SMF ($8\text{–}10\ \mu\text{m}$, laser, long haul) vs MMF ($50\text{–}62.5\ \mu\text{m}$, modal dispersion, short haul)
- [ ] Guided (twisted pair, coax, fiber) vs. Unguided (radio, microwave, infrared)

### Likely Exam Questions & Short Answers

1. **Distinguish between analog bandwidth (Hz) and digital bandwidth (bps).**
   Analog bandwidth is the frequency span $f_{\text{high}} - f_{\text{low}}$ (Hz) that a medium passes reliably; digital bandwidth is the maximum data transfer rate (bits per second) a link supports. They are related by Nyquist's and Shannon's theorems.
2. **Why are wires twisted in twisted-pair cabling?**
   Twisting ensures both wires in a pair receive nearly equal electromagnetic interference along the cable length, allowing the differential receiver to subtract the two signals and cancel external noise as well as reduce inter-pair crosstalk.
3. **Why does single-mode optical fiber outperform multi-mode fiber over long distances?**
   SMF's narrow core ($8\text{–}10\ \mu\text{m}$) restricts light to a single propagation path, eliminating *modal dispersion* (pulse spreading caused by rays arriving via different path lengths).
4. **State the Nyquist and Shannon formulas and when each applies.**
   Nyquist ($C = 2B\log_2 M$) bounds a *noiseless* channel using $M$ discrete signal levels; Shannon ($C = B\log_2(1+\text{SNR})$) bounds a *noisy* (AWGN) channel for any modulation/coding scheme, using the linear power ratio $\text{SNR}$.
5. **A channel has $B = 4\text{ kHz}$ and $\text{SNR}_{\text{dB}} = 36\text{ dB}$. Find its Shannon capacity.**
   $\text{SNR} = 10^{3.6} \approx 3{,}981.07$; $C = 4{,}000 \times \log_2(3982.07) \approx 47.84\text{ kbps}$.
6. **Explain why a repeater/regenerator is superior to an analog amplifier for digital signals.**
   An analog amplifier boosts both the weakened signal *and* accumulated noise equally. A digital regenerator detects each `0` or `1` and transmits a brand-new, clean signal, stripping accumulated noise at every hop.
7. **What is the difference between baseband and broadband transmission?**
   Baseband places one digital signal directly on the medium using its full bandwidth (e.g., Ethernet LANs). Broadband modulates signals onto multiple high-frequency analog carriers via FDM so several channels share one cable simultaneously (e.g., cable broadband).
8. **Why does serial transmission dominate modern high-speed networking over parallel transmission?**
   Parallel buses suffer from inter-wire clock skew, crosstalk, and higher cable cost over distance. A single serial differential pair or optical fiber scales cleanly to tens or hundreds of Gbps without skew between bits.
