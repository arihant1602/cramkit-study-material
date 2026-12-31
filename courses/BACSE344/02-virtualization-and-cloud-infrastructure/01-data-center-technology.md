---
title: "Data Center Technology"
summary: "What is inside a modern data centre and how availability tiers and PUE are measured."
---

# Data Center Technology

## The idea in plain language

A cloud is not in the sky. It runs in **data centres**: buildings full of servers, storage and network gear, with their own power and cooling. Putting IT resources close together lets them share power, share equipment and be managed by a small team.

A **data centre** is a specialised IT infrastructure used to house centralised IT resources: servers, databases, networking and telecommunication devices and software systems.

## Parts of the technology

| Element | What it means |
|---|---|
| **Virtualisation** | Physical resources are presented as virtual ones that operations staff allocate and monitor |
| **Standardisation and modularity** | Identical commodity hardware in modular units, so growth and replacement are easy |
| **Autonomic computing** | Automated provisioning, configuration, patching and recovery with little human work |
| **Remote operation and management** | Staff manage from consoles; few people need to be in the server room |
| **High availability** | Redundant power, cooling, network and hardware; clustering and failover |
| **Security-aware design** | Physical access control, isolation, redundant data protection |
| **Facilities** | The building, with power distribution, batteries, generators, cooling and fire suppression |
| **Computing hardware** | Rack servers, blade servers, hot swappable components |
| **Storage hardware** | Disk arrays, I/O caching, storage virtualisation, SAN and NAS |
| **Network hardware** | Carrier connections, routers, load balancers, firewalls, VPN gateways |

### Storage networks

- **SAN** (Storage Area Network): storage devices on a dedicated network, accessed at **block** level.
- **NAS** (Network Attached Storage): a file server on the network, accessed at **file** level (NFS, SMB).

## Availability tiers

The Uptime Institute classifies facilities into four tiers. The figures usually quoted are:

| Tier | Redundancy idea | Availability | Downtime per year |
|---|---|---|---|
| I | No redundant components | 99.671% | 28.8 h |
| II | Some redundant components | 99.741% | 22.7 h |
| III | Concurrently maintainable | 99.982% | 1.6 h |
| IV | Fault tolerant | 99.995% | 0.44 h (26 min) |

> [!WARNING]
> These percentages are widely quoted in textbooks. The Uptime Institute now defines tiers by design capability, not by a guaranteed percentage.

## Energy: PUE

**Power Usage Effectiveness** measures how much of the power reaches the IT equipment.

$$\text{PUE} = \frac{\text{Total facility power}}{\text{IT equipment power}}$$

The ideal is 1.0. Lower is better.

## Redundancy notation

- **N**: just enough units.
- **N+1**: one spare.
- **2N**: a fully duplicated set.

## Worked example 1: PUE

A facility draws 750 kW in total; its IT load is 500 kW.

$$\text{PUE} = 750/500 = 1.5$$

So 250 kW (a third of the total) goes to cooling, power losses and lighting. If cooling changes lower the total to 600 kW, PUE becomes 1.2. The saving is 150 kW, or $150 \times 8760 = 1{,}314{,}000$ kWh a year. At Rs 8 per kWh that is Rs 1,05,12,000.

## Worked example 2: chain of components

A service needs power (99.9%), network (99.95%) and a server (99.5%), all at once. In **series**, availabilities multiply:

$$A = 0.999 \times 0.9995 \times 0.995 \approx 0.99351 = 99.35\%$$

The chain is weaker than its weakest part. Improving the server helps most.

## Keeping a data centre available

Failures are expected, so each layer has a partner: two utility feeds or a generator behind the battery (UPS), more cooling units than needed, two network carriers, and servers with dual power supplies and network cards. **Blade servers** share power and cooling in one chassis to save space. Racks are arranged in **hot and cold aisles** so that warm exhaust does not get sucked back in.

Cloud providers group data centres into **regions**, each with several **Availability Zones** that have separate power and networking. Deploying across zones protects against the loss of one building.

## Common mistakes

- Dividing IT power by total power for PUE.
- Adding availabilities in series instead of multiplying.
- Confusing SAN (block) with NAS (file).

## Exam notes

**Memorise**

- [ ] Virtualisation, standardisation, automation, remote management, high availability
- [ ] Tiers I to IV; PUE formula; SAN versus NAS

**Likely questions**

1. **What does a PUE of 2.0 mean?**
   For every watt used by IT equipment another watt is spent on overhead.
2. **What is autonomic computing?**
   Systems that manage themselves (configure, heal, optimise, protect) with minimal human input.
3. **Which tier allows maintenance without shutdown?**
   Tier III and above.
