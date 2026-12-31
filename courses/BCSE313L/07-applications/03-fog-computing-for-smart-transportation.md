---
title: "Fog Computing Model for Evolving Smart Transportation"
summary: "Data-driven intelligent transportation, fog architecture, intelligent traffic light case study and orchestration challenges."
---

# Fog Computing Model for Evolving Smart Transportation

## The idea in plain language

Transport systems are becoming **data driven**: vehicles, signals, roadside units and phones produce data continuously. Cloud alone cannot react in time or follow moving objects, so a **fog-assisted cloud** splits the work by location and urgency.

## What transportation applications need

Low and predictable latency, support for mobility, wide geographic distribution, location awareness, high reliability, real-time streaming and scale.

## Architecture

```mermaid
flowchart TB
    V["Vehicles, signals, cameras, road sensors"] --> RSU["Edge: on-board and roadside units"]
    RSU --> FN["Fog: junction and district nodes"]
    FN --> CL["Cloud: city-wide analytics and planning"]
    CL --> FN
    FN --> RSU
```

## Case study: intelligent traffic light management (ITLM)

**Goals:** reduce waiting and accidents, give priority to emergency vehicles, cut fuel use and pollution.

| Loop | Time scale | Where | Action |
|---|---|---|---|
| Safety | Milliseconds | Light controller | Detect pedestrian or crossing vehicle |
| Coordination | Seconds | District fog | Adjust green times, create green waves |
| Learning | Hours to days | Cloud | Forecast demand, optimise plans |

## Fog orchestration challenges

**Orchestration** is the automatic deployment, coordination and monitoring of services. Difficulties: **scale** and heterogeneity, **security** across many owners, **dynamic** workload and mobility (placement must change), **fault diagnosis** and recovery, resource allocation and latency.

## Worked example 1: adaptive green time

A cycle of 90 s has 10 s lost to amber and clearance, so 80 s of green. Queues on three approaches: 30, 15 and 15 vehicles.

Proportional allocation: $80 \times \frac{30}{60} = 40$ s, then 20 s and 20 s.

## Worked example 2: green wave offset

Two junctions are 500 m apart and traffic moves at 36 km/h, which is 10 m/s. Start the second green $500 / 10 = 50$ s after the first so that a platoon arrives on green.

## Worked example 3: emergency pre-emption

An ambulance at 72 km/h (20 m/s) is 400 m away: it arrives in 20 s. If clearing the cross traffic needs 7 s of amber and red, the fog node must start switching within $20 - 7 = 13$ s. A decision taking 100 ms in the fog leaves ample margin.

## Other transport applications

Smart parking, congestion and incident detection, route advice, fleet tracking and public transport arrival prediction.

## Design notes for a traffic management answer

Use cameras and loop sensors with weather and accident feeds; middleware for discovery, messaging (MQTT) and context; fog for signal control; cloud for route recommendations and history; fall back to fixed timings if a node fails.

## Data-driven transportation architecture

The data side of such a system has four stages: **collect** (loop detectors, cameras, GPS, phones), **process** (clean and fuse on fog nodes), **analyse** (detect congestion, predict flows) and **act** (signals, signs, driver advice). The cloud keeps the history that improves the analysis.

## Why the cloud alone falls short

Vehicles move between coverage areas, data is produced across a whole city, many decisions matter only near one junction and lose value within seconds, and uploading every video stream would be very costly. Fog nodes match that geography: each knows its own roads and keeps working if the link to the centre fails.

## Worked example 4: how much data a junction produces

A junction has 8 cameras at 4 Mbps each, which is 32 Mbps of video. A fog node extracts, once a second for each of its 4 approaches, a 100-byte record of queue length and speed: $4 \times 100 \times 8 = 3.2$ kbps. The upward traffic is reduced 10,000 times. Full video is kept locally for a short time and uploaded only for incidents.

## Reliability of the control chain

If camera, fog node and signal controller have availabilities 0.98, 0.99 and 0.995 in series, the adaptive function is available $0.98 \times 0.99 \times 0.995 = 0.965$ of the time. That is about 12.6 days a year on fallback timings, which shows why the fixed-time fallback in the light controller is essential.

## Common mistakes

- Putting signal control in the cloud.
- No fallback when fog fails.
- Allocating green time without accounting for lost time.

## Exam notes

**Memorise**

- [ ] Three control loops
- [ ] Orchestration challenges
- [ ] Proportional green time

**Likely questions**

1. **Why fog for traffic lights?**
   Fast local reaction and continued operation.
2. **What is orchestration?**
   Automated placement, coordination and monitoring of services.
3. **Split 60 s of green for queues 20 and 10.**
   40 s and 20 s.
