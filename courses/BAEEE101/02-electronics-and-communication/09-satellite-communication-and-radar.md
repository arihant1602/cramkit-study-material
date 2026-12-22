---
title: "Satellite Communication and Radar"
summary: "Orbits, the satellite link and transponder, delay calculations, and radar operation with range, resolution and Doppler."
---

# Satellite Communication and Radar

## Part A: Satellite communication

A **communication satellite** is a microwave relay station in space. Because it is very high, it sees a huge area.

### 1. The link

```mermaid
flowchart LR
    A["Earth station A"] -->|"uplink f1"| S["Satellite transponder: receive, amplify, shift frequency"]
    S -->|"downlink f2"| B["Earth station B"]
```

- **Transponder:** receiver, frequency converter and amplifier on board.
- Uplink and downlink use **different frequencies**, so the strong transmitted signal does not swamp the weak received one.
- Uplink is usually the higher frequency (ground stations can supply more power).

| Band | Uplink / downlink (approx.) | Use |
| :--- | :--- | :--- |
| L | 1 to 2 GHz | GPS, mobile satellite |
| C | 6 / 4 GHz | TV distribution, robust in rain |
| Ku | 14 / 12 GHz | DTH television |
| Ka | 30 / 20 GHz | Broadband, rain sensitive |

### 2. Orbits

| Orbit | Altitude | Period | Use | Trade-off |
| :--- | :--- | :--- | :--- | :--- |
| LEO | About 160 to 2,000 km | About 90 to 130 min | Imaging, broadband constellations | Low delay, many satellites needed |
| MEO | 2,000 to 35,786 km | Hours | Navigation (GPS about 20,200 km) | Middle |
| GEO | 35,786 km | 23 h 56 min | TV, weather | Fixed in sky, long delay |

A **geostationary** satellite is in a circular orbit above the equator, moving with the earth's rotation. It appears fixed, so dishes need no tracking. Three spaced 120 degrees apart cover most of the earth except the polar regions.

### 3. Why the altitude is what it is

Gravity provides the centripetal force: $\dfrac{GMm}{r^2} = m\omega^2 r$, so

$$r = \left(\frac{GMT^2}{4\pi^2}\right)^{1/3}, \qquad v = \sqrt{\frac{GM}{r}}$$

### Worked example 1

$T = 86\,164$ s (one sidereal day), $GM = 3.986\times10^{14}$:

- $r = 42\,164$ km from the earth's centre
- Altitude $= 42\,164 - 6\,378 = 35\,786$ km
- Speed $= 3.07$ km/s

### Worked example 2: delay

- One hop up: $35\,785/300\,000 = 119$ ms
- Up and down: about 239 ms, so a question and reply take nearly half a second.
- A LEO satellite at 550 km: period 95.7 min, speed 7.58 km/s, one way up only 1.8 ms.

### 4. Parts of a satellite

Transponders, antennas, solar panels and batteries, attitude and orbit control, telemetry tracking and command, thermal control.

**Advantages:** wide coverage, reaches remote areas, broadcast. **Limits:** costly launch, delay (GEO), rain fade, limited life.

## Part B: Radar

**RADAR** (radio detection and ranging) sends radio waves and studies the **echo** to find range, direction and speed.

### 1. Block diagram (pulse radar)

```mermaid
flowchart LR
    P["Pulse modulator"] --> T["Transmitter"] --> D["Duplexer"] <--> A["Antenna"]
    D --> L["Low noise amplifier"] --> M["Mixer"] --> I["IF amplifier"] --> DT["Detector"] --> V["Video amplifier"] --> S["Display"]
    LO["Local oscillator"] --> M
```

The **duplexer** lets one antenna both transmit and receive, protecting the receiver during the powerful pulse.

### 2. Equations

| Quantity | Formula |
| :--- | :--- |
| Range | $R = \dfrac{c\,\Delta t}{2}$ |
| Maximum unambiguous range | $R_{max} = \dfrac{c}{2\,PRF}$ |
| Range resolution | $\Delta R = \dfrac{c\,\tau}{2}$ |
| Doppler shift | $f_d = \dfrac{2v_r f}{c}$ |

The factor 2 is because the wave travels out **and** back. $PRF$ is pulse repetition frequency, $\tau$ the pulse width, $v_r$ the speed along the line of sight.

The **radar range equation** shows that echo power falls as $1/R^4$:

$$P_r = \frac{P_tG^2\lambda^2\sigma}{(4\pi)^3R^4}$$

$\sigma$ is the target's radar cross section. To double the detection range needs 16 times the power.

### 3. Worked examples

**Example 3:** echo returns after 200 microseconds: $R = (3\times10^8)(200\times10^{-6})/2 = 30$ km.

**Example 4:** PRF 1000 Hz gives $R_{max} = 150$ km. A 1 microsecond pulse resolves targets 150 m apart.

**Example 5:** a car at 30 m/s towards a 10 GHz speed radar: $f_d = 2(30)(10^{10})/(3\times10^8) = 2000$ Hz.

### 4. Types and uses

| Type | Feature |
| :--- | :--- |
| Pulse radar | Measures range by time delay |
| CW (Doppler) radar | Measures speed; simple CW cannot measure range |
| FMCW | Range and speed, used in cars |
| Phased array | Beam steered electronically |

**Uses:** air traffic control, weather, defence, ship navigation, speed traps, vehicle collision avoidance.

## Link budget in one line

The loss from spreading in free space is:

$$L_{fs} = 20\log_{10}\left(\frac{4\pi d}{\lambda}\right)\ \text{dB}$$

**Worked example 6.** A geostationary downlink at 4 GHz over 35 786 km: $\lambda = 0.075$ m, so $L_{fs} = 195.6$ dB. Only about 1 part in $10^{19.6}$ of the power would arrive between simple isotropic antennas, which is why high gain dish antennas and low noise receivers are needed.

## Common mistakes

- Forgetting the factor 2 in range and Doppler.
- Quoting GEO altitude as measured from the earth's centre.
- Saying a geostationary satellite is motionless. It orbits once per sidereal day.
- Using the same uplink and downlink frequency.

## Exam notes

**Memorise:** 35,786 km, orbit table, transponder role, $R = c\Delta t/2$, $f_d$.

**Likely questions**

1. **Why different uplink and downlink frequencies?** To avoid the transmitter interfering with its own receiver.
2. **Conditions for geostationary orbit?** Circular, equatorial, period of one sidereal day, same direction as earth's rotation.
3. **What is a transponder?** The on board receive, convert and transmit unit.
4. **Function of a duplexer?** Shares one antenna between transmitter and receiver.
5. **Echo delay 100 microseconds, range?** 15 km.
