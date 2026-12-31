---
title: "Middleware Case Study: Context-Aware Smart Applications"
summary: "A worked walk-through of middleware in a crowdsensing search, a smart thermostat and an emergency traffic response."
---

# Middleware Case Study: Context-Aware Smart Applications

## The idea in plain language

A case study shows the modules working together. The main one here is **mobile crowdsensing to find a person or vehicle of interest**: volunteers' phones near the area photograph and match faces or plates, so that video does not all go to the cloud.

## Case study 1: crowdsensing search

```mermaid
sequenceDiagram
    participant Op as Operator
    participant MW as Middleware server
    participant Ph as Volunteer phones
    participant Fog as Fog server
    Op->>MW: Search request with target and area
    MW->>Ph: Discover devices and ask context
    Ph-->>MW: Location, battery, camera, connectivity
    MW->>Ph: Send matching task to selected phones
    Ph->>Fog: Candidate image regions only
    Fog->>Fog: Confirm match
    Fog-->>Op: Alert with location
```

| Step | Module |
|---|---|
| Accept request | API, security |
| Find phones in the area | Discovery |
| Filter by location, battery, camera | Context, selection |
| Send code, share work | Scheduling, execution |
| Screen on phone, confirm on fog | Analytics |
| Handle people walking away | Mobility, disruption handling |
| Protect bystanders' privacy | Security |

**Worked numbers.** 40 phones each capture one 500 kB image per second: uploading all gives $40 \times 500 \times 8 = 160$ Mbps. If phones upload only a 20 kB face crop when a face is present, and that happens in 10% of seconds, the load is $40 \times 0.1 \times 20 \times 8 = 640$ kbps, 250 times less.

## Case study 2: smart thermostat

The thermostat adjusts temperature from preferences, weather and occupancy. Six middleware technologies it needs:

| Technology | Why |
|---|---|
| Device discovery and registration | Add room sensors and phones automatically |
| Messaging (MQTT broker) | Lightweight publish and subscribe for readings |
| Context management | Occupancy, time, weather, preferences |
| Local analytics or rule engine | Decide heating instantly |
| Edge runtime (containers) | Run and update the control logic on a home hub |
| Security and access control | Stop outsiders reading occupancy or changing settings |

Why cloud alone is not enough: heating stops being managed when the Internet fails, occupancy data leaves the home, and every sensor change pays a round trip. The cloud is still useful for long-term learning and remote access.

## Case study 3: traffic during a power cut

| Need | Middleware response |
|---|---|
| Dead signals and nodes | Discovery updates the topology; neighbouring nodes take over |
| Limited backup power | Keep nodes at hospitals routes and dense junctions; stop non-urgent analytics |
| Accident | Context raises priority of nearby cameras and ambulance route |
| Officers need information | Messaging pushes live status to their devices |
| Restoration | Re-register nodes and synchronise logged data |

**Which nodes stay on?** Rank by priority per watt. With 100 W of backup: hospital junction (value 10, 40 W), school crossing (8, 30 W), main highway (9, 50 W), side street (3, 20 W). Values per watt are 0.25, 0.267, 0.18, 0.15. Hospital with highway gives value 19 at 90 W, while hospital, school and side street give value 21 at 90 W, the best possible within 100 W. Choose the latter. Picking by value alone (hospital, then highway) would have been worse.

## Applying the pattern to a new application

Whatever scenario you are given, write five short blocks.

1. **Context to monitor** (for a mine: gas, temperature, worker vital signs, vibration of machines, location).
2. **Decisions that depend on it** (sampling rate, priority, which node processes, when to alert or evacuate).
3. **Modules used** (discovery, context, scheduling, analytics, messaging, security).
4. **Degraded mode** (what still works when a link or node fails; in a mine, local sirens must not depend on the surface).
5. **Benefit** in latency, reliability and safety.

**Example for the mine:** methane readings normally sent every 10 s are sampled every second once they pass a warning level; the underground node sounds the alarm itself and reports to the surface when the link allows.

## Common mistakes

- Describing the application and never naming middleware functions.
- Ignoring failure and privacy.
- Choosing what to keep powered by value alone, ignoring power cost.

## Exam notes

**Memorise**

- [ ] Request, discover, select, execute, aggregate
- [ ] Six thermostat technologies
- [ ] Degraded-mode reasoning

**Likely questions**

1. **Why process crowdsensed images near the source?**
   Bandwidth, latency and privacy.
2. **Why is cloud insufficient for a thermostat?**
   Outages, privacy and delay.
3. **How does middleware keep an emergency system working?**
   Rediscovery, prioritisation, migration and local operation.
