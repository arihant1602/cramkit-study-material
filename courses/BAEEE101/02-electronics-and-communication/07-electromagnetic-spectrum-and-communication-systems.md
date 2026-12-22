---
title: "Electromagnetic Spectrum and Communication Systems"
summary: "The EM spectrum and its uses, the elements of a communication system, modulation, bandwidth, propagation and multiplexing."
---

# Electromagnetic Spectrum and Communication Systems

Wireless communication sends information on **electromagnetic waves**: electric and magnetic fields oscillating at right angles to each other and to the direction of travel. They need no medium and travel at $c \approx 3 \times 10^8$ m/s in vacuum.

$$c = f\lambda, \qquad E = hf$$

## 1. The spectrum (low to high frequency)

| Band | Frequency (approx.) | Wavelength | Typical uses |
| :--- | :--- | :--- | :--- |
| Radio | 3 kHz to 300 MHz | 100 km to 1 m | AM, FM, TV, marine |
| Microwave | 300 MHz to 300 GHz | 1 m to 1 mm | Mobile, Wi-Fi, radar, satellite, ovens |
| Infrared | 300 GHz to 400 THz | 1 mm to 750 nm | Remotes, fibre optics, thermal imaging |
| Visible | 400 to 790 THz | 750 to 380 nm | Vision, Li-Fi |
| Ultraviolet | 790 THz to 30 PHz | 380 to 10 nm | Sterilising, curing |
| X-rays | 30 PHz to 30 EHz | 10 nm to 10 pm | Medical imaging |
| Gamma | Above 30 EHz | Below 10 pm | Cancer therapy, nuclear |

Band edges are conventions and books differ a little.

### Radio bands (ITU names)

| Band | Range | Use |
| :--- | :--- | :--- |
| VLF | 3 to 30 kHz | Submarine links |
| LF | 30 to 300 kHz | Navigation |
| MF | 300 kHz to 3 MHz | AM broadcast |
| HF | 3 to 30 MHz | Shortwave |
| VHF | 30 to 300 MHz | FM radio, TV |
| UHF | 300 MHz to 3 GHz | Mobile, Wi-Fi |
| SHF | 3 to 30 GHz | Satellite, radar, 5 GHz Wi-Fi |
| EHF | 30 to 300 GHz | Millimetre wave 5G |

Frequency up means: more bandwidth and smaller antennas, but shorter range and worse penetration of walls and rain. UV, X-ray and gamma are **ionising**; radio to visible are not.

## 2. Elements of a communication system

```mermaid
flowchart LR
    A["Information source"] --> B["Input transducer"] --> C["Transmitter"] --> D["Channel"]
    N["Noise and distortion"] --> D
    D --> E["Receiver"] --> F["Output transducer"] --> G["Destination"]
```

| Element | Role |
| :--- | :--- |
| Source | Produces the message |
| Transducer | Converts sound or image to an electrical signal, and back |
| Transmitter | Amplifies, encodes, modulates |
| Channel | Wire, fibre or free space |
| Noise | Unwanted signals added mainly in the channel |
| Receiver | Selects, amplifies, demodulates |

**Simplex:** one way (broadcast). **Half duplex:** both ways, one at a time (walkie-talkie). **Full duplex:** both at once (phone).

## 3. Modulation

**Modulation** varies a property of a high frequency **carrier** according to the message.

**Why modulate?**

- Practical antenna size is about $\lambda/4$. A 3 kHz voice tone would need 25 km; a 900 MHz carrier needs about 8 cm.
- Many stations can share the channel at different frequencies.
- Better range and noise performance.

| Analog | Carrier property varied | Digital counterpart |
| :--- | :--- | :--- |
| AM | Amplitude | ASK |
| FM | Frequency | FSK |
| PM | Phase | PSK |

**QAM** changes amplitude and phase together, to carry more bits per symbol.

```text
 message:   a slow wave          AM: carrier height follows message
                                  /\      /\
                                 /  \ /\ /  \ /\
 FM: constant height, wave       /    V  V    V  \
 bunches and spreads out
     |||||||  |  |  |  |||||||
```

### AM and FM compared

| Point | AM | FM |
| :--- | :--- | :--- |
| Bandwidth | $2f_m$ | $\approx 2(\Delta f + f_m)$ (Carson) |
| Noise immunity | Poor | Good |
| Power efficiency | Poor (carrier wasted) | Better, constant amplitude |
| Circuit | Simple | More complex |

For AM with modulation index $m$:

$$P_t = P_c\left(1 + \frac{m^2}{2}\right)$$

## 4. Propagation

| Mode | Frequencies | Behaviour |
| :--- | :--- | :--- |
| Ground wave | Below about 2 MHz | Follows the earth's curve |
| Sky wave | About 3 to 30 MHz | Bounces off the ionosphere |
| Line of sight (space wave) | Above about 30 MHz | Straight path; needs tall antennas or satellites |

**Multiplexing:** FDM (frequency), TDM (time), CDM (code), WDM (wavelength in fibre).

**Shannon capacity:** $C = B\log_2(1 + S/N)$ bits per second.

## 5. Worked examples

### Example 1: wavelengths

| $f$ | 1 MHz | 100 MHz | 900 MHz | 2.4 GHz | 30 GHz |
| :--- | ---: | ---: | ---: | ---: | ---: |
| $\lambda = c/f$ | 300 m | 3 m | 0.333 m | 0.125 m | 0.01 m |

### Example 2: AM power

$P_c = 100$ W, $m = 0.6$:

- $P_t = 100(1 + 0.18) = 118$ W
- Each sideband $= P_c m^2/4 = 9$ W
- Only $18/118 = 15.3\%$ of the power carries information.

### Example 3: FM bandwidth

$\Delta f = 75$ kHz, $f_m = 15$ kHz: $B \approx 2(75+15) = 180$ kHz.

### Example 4: channel capacity

A 3 kHz line with $S/N = 1000$ (30 dB): $C = 3000 \log_2 1001 = 29\,902$ bit/s.

## 6. Common mistakes

- Confusing bandwidth with carrier frequency.
- Saying EM waves need a medium.
- Putting $S/N$ in dB directly into Shannon's formula.
- Saying modulation is needed to make the signal "faster". The wave speed is unchanged.

## Exam notes

**Memorise:** spectrum order, $c = f\lambda$, block diagram, reasons for modulation, AM bandwidth $2f_m$.

**Likely questions**

1. **Order by increasing frequency.** Radio, microwave, infrared, visible, UV, X, gamma.
2. **Why is modulation needed?** Antenna size, sharing, range.
3. **Why is FM less noisy?** Noise mostly disturbs amplitude, which an FM receiver removes by limiting.
4. **What does a demodulator do?** Recovers the message from the carrier.
5. **Which waves does a TV remote use?** Infrared.
