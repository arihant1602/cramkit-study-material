---
title: "Exploiting Fog Computing in Health Monitoring"
summary: "Three-layer health monitoring architecture, fog services, early warning scoring, and how to present a fog design."
---

# Exploiting Fog Computing in Health Monitoring

## The idea in plain language

A patient wears sensors. A nearby **smart gateway** watches the readings continuously and raises an alarm immediately, even if the Internet is down. The cloud keeps records and does deeper analysis.

## Architecture

```mermaid
flowchart LR
    W["Device layer: wearables for heart rate, SpO2, ECG, temperature, blood pressure"]
    G["Fog layer: smart gateway"]
    C["Cloud layer: records, analytics, dashboards"]
    D["Doctors, family, emergency services"]
    W -->|"BLE or Wi-Fi"| G
    G -->|"Internet"| C
    G -->|"immediate alert"| D
    C --> D
```

## Fog services in the gateway

| Service | Purpose |
|---|---|
| Data filtering | Remove noise and motion artefacts from signals |
| Compression | Reduce what is uploaded |
| Data fusion | Combine signals (activity explains a fast heart rate) |
| Analysis and event detection | Detect arrhythmia, falls, low oxygen |
| Local storage | Keep data during outages |
| Local notification | Alarm and live view nearby |
| Interoperability | Translate between protocols |
| Security | Encrypt, authenticate |
| Mobility support | Hand over between gateways as the patient moves |

## Why not cloud only

Delay, bandwidth of continuous ECG, outages, privacy of medical data and battery drain on wearables.

## Early warning score

An **early warning score** gives points for how far each vital sign is from normal; a higher total means a more urgent response. The simplified table below is **for learning only, not clinical use**.

| Sign | 0 points | 1 point | 3 points |
|---|---|---|---|
| Heart rate | 51 to 90 | 91 to 110 or 41 to 50 | above 110 or below 41 |
| SpO2 (%) | 96 and above | 92 to 95 | below 92 |
| Temperature | 36.1 to 38.0 | 38.1 to 39.0 or 35.1 to 36.0 | above 39.0 or below 35.1 |

Action: 0 to 2 log; 3 to 4 notify nurse; 5 or more emergency.

**Worked example.** Heart rate 118 (3 points), SpO2 93 (1), temperature 38.4 (1): total **5**, so the gateway alerts emergency contacts at once.

## Worked example: ECG data

An ECG sampled at 250 Hz with 2 bytes per sample produces $250 \times 2 = 500$ bytes per second, or $43.2$ MB per day per patient. For 200 patients that is 8.64 GB a day. Sending features or compressed data at one tenth of the size gives 864 MB.

## Optimisation view of the system

- Variables: which fog node analyses each patient.
- Constraints: node CPU and memory, alarm deadline, trusted nodes only.
- Objectives: minimise latency and energy, maximise reliability.

## Design answer template

1. Layers and diagram. 2. Sensors and protocols. 3. What runs in fog and in cloud. 4. Alerts and failure handling. 5. Security and privacy. 6. Benefits and challenges.

This template also fits other monitoring designs, such as air pollution or crop monitoring: swap the sensors and the alert rules.

## Worked example: alarm delay

A reading travels by BLE to the gateway in 30 ms, is analysed in 50 ms and the alarm is sent on the local network in 20 ms: 100 ms in all. Through the cloud, the same reading might take 30 ms to the gateway, 200 ms up, 40 ms of processing and 200 ms back: 470 ms when the network is good, and no alarm at all when it is down.

## Challenges

- Sensor noise and loose contacts causing false alarms.
- Battery life and comfort of wearables.
- Safe handover as patients move between gateways.
- Medical data protection and regulation.
- Reliability: the gateway itself needs backup power and monitoring.

## Why fusion reduces false alarms

A heart rate of 130 while the accelerometer shows running is normal; the same rate while lying still is not. A rule that uses both raises an alert only in the second case. Similarly, a sudden SpO2 drop with a poor signal quality flag should first prompt a sensor check.

## Common mistakes

- No behaviour defined for loss of Internet.
- Sending raw ECG continuously while claiming bandwidth savings.
- Ignoring patient mobility and battery.

## Exam notes

**Memorise**

- [ ] Device, fog, cloud roles
- [ ] Fog services list
- [ ] Early warning idea

**Likely questions**

1. **Design an edge health monitoring system.**
   Use the diagram and template.
2. **How is it better than cloud IoT?**
   Faster alerts, less data, works offline, more private.
3. **Name three gateway services.**
   Filtering, fusion, local notification.
