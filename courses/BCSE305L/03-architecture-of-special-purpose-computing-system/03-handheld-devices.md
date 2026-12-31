---
title: "Handheld Devices"
summary: "Architecture of smartphones and other handhelds, why ARM SoCs are used, power management and design constraints."
---

# Handheld Devices

## The idea

A handheld device is a battery powered computer you carry: smartphone, barcode scanner, payment terminal, media player, portable medical meter. It must be small, light, cool and long lasting while staying responsive.

## Typical architecture

```mermaid
flowchart TD
    SoC["SoC: ARM cores, GPU, DSP, image processor, video codec"]
    RAM["RAM"] <--> SoC
    FL["Flash storage"] <--> SoC
    D["Touch display"] <--> SoC
    CAM["Camera sensor"] --> SoC
    AUD["Audio codec, mic, speaker"] <--> SoC
    SEN["Accelerometer, gyroscope, light, proximity"] --> SoC
    RF["Cellular modem, Wi-Fi, Bluetooth, GPS, NFC"] <--> SoC
    PMIC["Power management IC and battery"] --> SoC
```

## Why ARM

- High performance per watt (RISC, load/store).
- Thumb code saves memory.
- Licensed core, so vendors add their own accelerators on one SoC.
- Several low-power states.
- Large software ecosystem.

See the module 1 topic on ARM for registers and modes.

## Software layers

| Layer | Examples |
| --- | --- |
| Applications | Dialler, camera, browser |
| Framework and libraries | Graphics, media, security |
| Operating system | Android, embedded Linux, or a small RTOS |
| Drivers and firmware | Display, radio, sensors, bootloader |

A phone commonly runs a rich OS on the application cores and an RTOS on the radio modem, because radio timing is hard real time.

## Requirements and constraints

| Area | Requirement | Technique |
| --- | --- | --- |
| Energy | A day or more per charge | Clock gating, voltage and frequency scaling, sleep, dark themes on OLED |
| Heat | No fan | Throttling, efficient accelerators |
| Size and weight | Fits a pocket | SoC, stacked packages |
| Connectivity | Several radios at once | Dedicated modem and antennas |
| Usability | Instant response | Touch handled by interrupts, GPU |
| Security | Personal data | Secure boot, encryption, biometrics, TrustZone |
| Durability | Drops and water | Rugged casing, sealing |

## Dynamic voltage and frequency scaling

Switching power of a chip is

$$P = \alpha C V^2 f$$

### Worked example

A core runs at 2 GHz and 1.0 V. A light task allows 1 GHz at 0.8 V.

$$\frac{P_2}{P_1} = \left(\frac{0.8}{1.0}\right)^2 \times \frac{1}{2} = 0.32$$

Power falls to 32 percent. The task takes twice as long, so **energy** for it is $0.32 \times 2 = 0.64$: a 36 percent saving.

## Example: arithmetic for a sensor reading

A handheld thermometer averages four ADC samples and converts with integer operations on ARM.

```text
ADD r4, r0, r1
ADD r4, r4, r2
ADD r4, r4, r3
MOV r4, r4, LSR #2    ; average = sum / 4
```

For samples 100, 102, 98 and 104: sum 404, average **101**. A shift replaces a divide, which is cheaper.

## Sleep and wake up

A handheld spends most of its life waiting. Its states are typically:

| State | What is on | Wake source |
| --- | --- | --- |
| Active | CPU, screen, radios as needed | |
| Idle | CPU clock gated | Any interrupt |
| Suspend | RAM in self refresh, modem listening | Power key, call, timer |
| Off | Real time clock only | Power key |

Design rule: **race to sleep or slow down**, whichever uses less energy for that chip, and batch background work so the device wakes less often.

### Worked example

A barcode terminal wakes once a second for 5 ms at 80 mA and sleeps at 0.2 mA otherwise. Average current $= (5 \times 80 + 995 \times 0.2)/1000 = 0.599$ mA, so a 1200 mAh battery would idle for about $1200/0.599 = 2000$ hours. Polling ten times as often raises the average to $(50 \times 80 + 950 \times 0.2)/1000 = 4.19$ mA and cuts this to about 286 hours.

## Trends that shaped handhelds

| Feature | Enabling technology |
| --- | --- |
| Thinner, smaller | Higher integration, smaller transistor processes |
| Bright thin screens | OLED |
| Good photos | Larger sensors, image processors, stabilisation |
| Fast data | 4G and 5G modems |
| Biometric unlock | Fingerprint and face sensors with secure enclave |

## Common mistakes

- Drawing a PC style block diagram with separate chips and no power management.
- Saying lower frequency alone saves energy. At the same voltage the task just takes longer; the gain comes from lowering voltage too.
- Ignoring the radio and security parts.

## Exam notes

**Memorise:** block diagram, reasons for ARM, the power formula, three power saving methods.

**Likely questions**

1. *Main constraint of a handheld device?* Battery energy, closely followed by heat and size.
2. *What does a PMIC do?* Generates supply voltages, charges the battery and switches blocks off.
3. *Why use hardware codecs?* They process video with far less energy than software.
4. *What is DVFS?* Changing voltage and clock with workload.
