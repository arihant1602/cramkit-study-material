---
title: "Cellular Communication"
summary: "Cells, frequency reuse, clusters, handoff, network architecture, multiple access and the generations from 1G to 5G."
---

# Cellular Communication

There are far more phone users than radio channels. The cellular idea solves this: divide the area into small **cells**, each with a low power base station, and **reuse the same frequencies** in cells that are far enough apart.

## 1. Cells and clusters

- Cells are drawn as **hexagons** because hexagons tile a plane with no gaps and are close to a circle. Real coverage is irregular.
- A **cluster** is a group of $N$ cells that together use all the channels once. The pattern then repeats.

```text
          ___
      ___/ 2 \___
     / 7 \___/ 3 \
     \___/ 1 \___/
     / 6 \___/ 4 \
     \___/ 5 \___/
         \___/
     one cluster of 7 cells; the pattern is repeated over the whole area
```

| Cell type | Radius (rough) | Use |
| :--- | :--- | :--- |
| Macrocell | Several km | Rural, highways |
| Microcell | Hundreds of metres | City streets |
| Picocell | Tens of metres | Malls, offices |
| Femtocell | About 10 m | Homes |

## 2. Frequency reuse

Allowed cluster sizes:

$$N = i^2 + ij + j^2$$

giving 1, 3, 4, 7, 9, 12. The **reuse distance** between centres of cells using the same channels is:

$$D = R\sqrt{3N}$$

where $R$ is the cell radius.

| Larger $N$ | Smaller $N$ |
| :--- | :--- |
| Less co-channel interference | More interference |
| Fewer channels per cell | More capacity |

**Capacity improvement:** cell splitting (smaller cells), sectoring (directional antennas, commonly three 120 degree sectors), adding spectrum, small cells.

## 3. Handoff (handover)

As a moving user's signal weakens in one cell, the network transfers the call to a stronger cell without dropping it.

- **Hard handoff:** break then make (GSM).
- **Soft handoff:** make then break (CDMA).

## 4. Architecture (GSM)

```mermaid
flowchart LR
    MS["Mobile station and SIM"] -->|radio| BTS["Base transceiver station"]
    BTS --> BSC["Base station controller"]
    BSC --> MSC["Mobile switching centre"]
    MSC --> PSTN["Telephone network"]
    MSC --- HLR["Home location register"]
    MSC --- VLR["Visitor location register"]
```

| Unit | Job |
| :--- | :--- |
| BTS | Radio link with phones in one cell |
| BSC | Controls several BTS, channel allocation, handoffs |
| MSC | Call switching and routing |
| HLR | Permanent subscriber records |
| VLR | Temporary records of visitors in the area |
| AuC | Authentication keys |
| EIR | Equipment identity (IMEI) list |

**Uplink** is phone to tower; **downlink** is tower to phone. Using two frequencies is **FDD**; sharing one in time is **TDD**.

## 5. Multiple access

| Method | Users separated by | Used in |
| :--- | :--- | :--- |
| FDMA | Frequency | 1G |
| TDMA | Time slots | GSM (with FDMA) |
| CDMA | Spreading codes | CDMA2000, WCDMA |
| OFDMA | Groups of narrow subcarriers | 4G, 5G |

## 6. Generations

| Gen | Main idea | Typical technology |
| :--- | :--- | :--- |
| 1G | Analog voice | AMPS |
| 2G | Digital voice, SMS | GSM, IS-95 |
| 3G | Mobile data, video calls | UMTS, CDMA2000 |
| 4G | All IP broadband | LTE |
| 5G | Higher speed, low delay, very many devices | NR, millimetre wave, massive MIMO |

## 7. Worked examples

### Example 1: cluster sizes

| $(i,j)$ | (1,0) | (1,1) | (2,0) | (2,1) | (3,0) | (2,2) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| $N$ | 1 | 3 | 4 | 7 | 9 | 12 |
| $D/R$ | 1.73 | 3 | 3.46 | 4.58 | 5.20 | 6 |

### Example 2: reuse distance

$N = 7$, $R = 1.5$ km: $D = 1.5\sqrt{21} = 6.87$ km.

### Example 3: capacity

395 duplex voice channels, $N = 7$: about $395/7 \approx 56$ channels per cell. A city covered by 28 such cells supports $56 \times 28 = 1568$ simultaneous calls, although only 395 channels exist.

With $N = 4$, each cell gets 98 channels: more capacity, more interference.

## 8. How a mobile call is made

```mermaid
sequenceDiagram
    participant A as Caller phone
    participant N as Base station and MSC
    participant R as HLR and VLR
    participant B as Called phone
    A->>N: Request a channel and dial
    N->>R: Check subscriber and locate called number
    R-->>N: Current location area
    N->>B: Page in that area
    B-->>N: Answer
    N-->>A: Connect on assigned channels
```

- A switched on phone **registers** its location area so the network knows where to page it.
- **Roaming:** using another network or area; the visited VLR gets data from the home HLR.
- **SIM:** holds the subscriber identity (IMSI) and secret key. The **IMEI** identifies the handset.

## 9. Common mistakes

- Thinking adjacent cells may use the same frequencies in a cluster of 7.
- Saying a phone talks directly to another phone.
- Mixing up HLR and VLR.
- Assuming bigger cells give more capacity.

## Exam notes

**Memorise:** reuse idea, $N = i^2+ij+j^2$, $D = R\sqrt{3N}$, GSM blocks, generation table.

**Likely questions**

1. **Why hexagonal cells?** Cover area with no overlap or gaps and approximate a circle.
2. **What is frequency reuse?** Using the same channels in sufficiently separated cells.
3. **What is handoff?** Transfer of an ongoing call between cells.
4. **Role of MSC?** Switching, routing, mobility management and the link to other networks.
5. **Why are 5G millimetre wave cells small?** High frequencies have short range and are easily blocked.
