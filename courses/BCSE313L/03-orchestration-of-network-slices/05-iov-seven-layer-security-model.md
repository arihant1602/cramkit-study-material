---
title: "Seven-Layer Security Model Architecture for IoV"
summary: "The seven layers of the IoV model architecture, their functions, the cross-cutting security layer and threats with defences."
---

# Seven-Layer Security Model Architecture for IoV

## The idea in plain language

A three-layer picture hides too much. The **seven-layer model** (proposed by Contreras-Castillo, Zeadally and Guerrero-Ibanez) splits IoV into clearer jobs, with **security** drawn as a layer that touches all the others.

## The seven layers

| No. | Layer | Function | Examples |
|---|---|---|---|
| 1 | **User interaction** | Interface between driver and system; shows information and warnings with little distraction | Dashboard, voice, haptic alerts |
| 2 | **Data acquisition** | Collects data from inside and around the vehicle | Sensors, cameras, GPS, roadside devices |
| 3 | **Data filtering and pre-processing** | Removes irrelevant or redundant data and formats the rest | Sampling, aggregation |
| 4 | **Communication** | Chooses the best available network according to QoS and sends data | DSRC, C-V2X, Wi-Fi, 5G |
| 5 | **Control and management** | Manages services and service providers, applies policies and traffic rules to information | Policy enforcement, data handling |
| 6 | **Business** (processing) | Stores, processes and analyses data; supports decisions and business models | Cloud analytics, statistics |
| 7 | **Security** | Cross-cutting: protects all other layers | Authentication, authorisation, accounting, encryption |

## Diagram

```mermaid
flowchart TB
    subgraph main["Layers 1 to 6"]
        direction TB
        L1["1 User interaction"] <--> L2["2 Data acquisition"]
        L2 <--> L3["3 Filtering and pre-processing"]
        L3 <--> L4["4 Communication"]
        L4 <--> L5["5 Control and management"]
        L5 <--> L6["6 Business and processing"]
    end
    SEC["7 Security: spans all layers"] --- main
```

In an exam, draw layers 1 to 6 as a vertical stack and security as a **vertical bar along the side**.

## Threats and defences by layer

| Layer | Threat | Defence |
|---|---|---|
| User interaction | Fake warnings, driver distraction | Verified sources, clear design |
| Data acquisition | Sensor or GPS spoofing, tampering | Cross-check sensors, tamper resistance |
| Pre-processing | Malicious or corrupt data passed on | Validation, anomaly detection |
| Communication | Eavesdropping, jamming, replay, Sybil, man-in-the-middle | Signatures, certificates, timestamps, encryption |
| Control and management | Unauthorised policy change | Access control, logging |
| Business | Data breach, privacy loss | Encryption, anonymisation, minimum retention |

A **Sybil attack** is one attacker pretending to be many vehicles, for example to fake a traffic jam. A **replay attack** resends an old genuine message.

## Worked example: a fake braking warning

1. An attacker broadcasts "emergency brake ahead".
2. The communication layer checks the **digital signature** against a valid certificate: unsigned or forged messages are dropped.
3. It checks the **timestamp**: an old replayed message is dropped.
4. Filtering compares the claim with radar data: implausible claims are flagged.
5. User interaction warns the driver only after these checks.

Time budget: if signature verification takes 2 ms, one processor can verify at most $1 / 0.002 = 500$ messages per second. With 100 neighbours sending 10 messages per second, 1000 messages per second arrive, so hardware acceleration or selective verification is required. The timing is an assumption for the exercise.

## Following one message through the layers

A roadside camera detects a stalled truck.

1. **Acquisition**: the camera and unit record it.
2. **Filtering and pre-processing**: the frames are reduced to one event: type, position, time.
3. **Communication**: the event goes by DSRC or C-V2X to nearby cars and by backhaul upward.
4. **Control and management**: policy decides who must receive it and for how long.
5. **Business and processing**: the cloud logs it and updates traffic statistics.
6. **User interaction**: the driver hears "stalled vehicle ahead".
7. **Security**: at every step the sender is authenticated, the message signed, access controlled and activity accounted.

## Security goals

Authentication, integrity, confidentiality where needed, availability, non-repudiation and privacy. Safety beacons usually need authenticity and integrity more than secrecy, since every nearby car is meant to read them.

## Common mistakes

- Putting security only at the top or bottom as if it applied to one layer.
- Swapping filtering and communication; data is filtered **before** it is sent.
- Listing layer names with no functions.

## Exam notes

**Memorise**

- [ ] User interaction, acquisition, filtering and pre-processing, communication, control and management, business, security
- [ ] One function and one threat per layer

**Likely questions**

1. **Illustrate the seven-layer IoV security architecture.**
   Draw the stack with a side security bar and explain each layer.
2. **Which layer selects the network?**
   Communication.
3. **What is a Sybil attack?**
   One node faking many identities.
