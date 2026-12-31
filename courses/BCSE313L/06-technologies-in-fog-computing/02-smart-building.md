---
title: "Smart Building: A Fog Deployment Example"
summary: "A smart building with fire alarm, climate and lighting services, its application modules, infrastructure and deployment requirements."
---

# Smart Building: A Fog Deployment Example

## The idea in plain language

A smart building turns on the right things at the right time and reacts to danger. It is the textbook's motivating example for deciding **where each piece of software should run**.

## Services wanted

1. **Fire alarm**: detect fire and react fast.
2. **Heating, ventilation and air conditioning**: keep rooms comfortable.
3. **Lighting**: light only occupied areas.

## Application as modules

```mermaid
flowchart LR
    S["Sensors: smoke, temperature, motion, light"] --> IC["IoT controller"]
    IC --> DS["Data storage"]
    DS --> DB["Dashboard"]
    IC --> A["Actuators: sprinklers, vents, lamps"]
```

An application is a set of **components** joined by **links**, each with requirements:

| Kind of requirement | Examples |
|---|---|
| Component | RAM, storage, software libraries, access to particular sensors or actuators |
| Link | Maximum latency, minimum download and upload bandwidth |

## Infrastructure

Cloud data centres, fog nodes (building gateway, ISP server, nearby cabinet) and the things. Each node has hardware and software; each link has latency and bandwidth that **vary** over time.

## The deployment question

Find an assignment of every component to a node such that:

1. the node has the required **software**;
2. the total **hardware** needed by components on a node fits;
3. required **things** are reachable;
4. every communication link meets **latency and bandwidth** needs.

This is NP-hard in general, so tools use search with pruning (backtracking).

## Worked example: placing the three components

| Component | RAM (GB) | Needs |
|---|---|---|
| IoT controller | 1 | Latency to actuators at most 20 ms |
| Data storage | 4 | Latency to controller at most 100 ms |
| Dashboard | 2 | Latency to storage at most 100 ms |

| Node | Free RAM (GB) | Latency to building devices |
|---|---|---|
| Building gateway | 2 | 5 ms |
| Fog server nearby | 8 | 15 ms |
| Cloud | unlimited | 80 ms |

- The controller cannot go to the cloud (80 > 20). Gateway or fog server.
- Data storage needs 4 GB: not the gateway.
- One valid plan: controller on gateway, storage on fog server, dashboard in cloud (fog-to-cloud latency 65 ms, under 100).

Check RAM: gateway 1 of 2, fog server 4 of 8. If the Internet fails, fire control still runs, only the dashboard is lost. That makes this plan better than any that puts control far away.

## Counting the choices

With 3 nodes and 3 components there are $3^3 = 27$ assignments. With 20 nodes and 10 components there are $20^{10} \approx 1.02 \times 10^{13}$, which shows why pruning and heuristics are needed.

## Rules the control logic might apply

| Condition | Action |
|---|---|
| Smoke and temperature above 57 degrees | Alarm, open exits, start sprinklers |
| Room empty for 10 minutes | Lights off, relax temperature |
| Daylight above threshold | Dim lamps |

The thresholds are illustrative.

## Judging between two valid plans

| | Plan 1 | Plan 2 |
|---|---|---|
| Controller | Gateway | Fog server |
| Storage | Fog server | Fog server |
| Dashboard | Cloud | Fog server |
| Fog RAM used | $1 + 4 = 5$ GB | $1 + 4 + 2 = 7$ GB |
| Depends on Internet | Dashboard only | Nothing |
| Cloud cost | Some | None |

Plan 2 also fits (7 of 8 GB on the fog server) and survives Internet loss entirely, but leaves only 1 GB spare on that server and makes it a single point of failure for everything. Plan 1 keeps the fire controller on the gateway, closest to the sprinklers. This is why one needs measures such as QoS-assurance and fog resource consumption, covered in the next topic, rather than a yes or no answer.

## Common mistakes

- Putting a safety function in the cloud.
- Checking node resources but not link quality.
- Forgetting that two components on one node share its RAM.

## Exam notes

**Memorise**

- [ ] Components, links, requirements
- [ ] Four conditions of a valid deployment

**Likely questions**

1. **What makes a deployment eligible?**
   Software, hardware, things access and link QoS are all satisfied.
2. **Why is the problem hard?**
   The number of assignments is nodes raised to components.
3. **Where should the fire controller run?**
   On a node close to the sensors and actuators.
