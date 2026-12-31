---
title: "Opportunities and Challenges of Fog and Edge Computing"
summary: "Out-of-box experience, open platforms and system management, with the challenges paired to each opportunity."
---

# Opportunities and Challenges of Fog and Edge Computing

## The idea in plain language

Every new opportunity in fog and edge comes with a matching difficulty. The textbook groups them under three headings: **out-of-box experience**, **open platforms** and **system management**.

## 1. Out-of-Box Experience (OOBE)

The market for FEC-ready hardware is expected to grow, and products may work straight out of the box.

| Form | Meaning |
|---|---|
| **OOBE-based equipment** | The vendor ships a router, switch or gateway with the fog runtime built in; the buyer configures apps through a user interface |
| **OOBE-based software** | The owner of a compatible device buys and installs fog software, much like installing an operating system, without low-level setup |

**Challenges:** standardisation. Which platform and packages should a vendor preinstall? Devices differ (x86, ARM), so software may need a version for each. Maintaining it is very costly without a common hardware specification or standard.

## 2. Open platforms

**Opportunity:** platforms such as OpenStack++, WSO2 IoT Server and Apache Edgent let anyone build FEC systems.

**Challenges:** they are early-stage with limited deployment support, and they do not manage all layers of the edge together.

## 3. System management

Management follows three life-cycle phases.

```mermaid
flowchart LR
    D["Design"] --> I["Implementation"] --> A["Adjustment"]
    A -->|"feedback"| D
```

| Phase | Task | Challenge |
|---|---|---|
| **Design** | Choose which edge tier hosts FEC servers; model the resources they need and how they interact | Finding a good abstract model |
| **Implementation** | Build and install on heterogeneous nodes | Different hardware, protocols, operating systems and vendor-specific platforms |
| **Adjustment** | At run time, start, stop and move VMs, containers or methods between nodes as context changes | Keeping migration reliable and its latency small, especially with unstable wireless links at the far edge |

## Other challenges to mention

- **Security and privacy**: nodes sit in unprotected places.
- **Reliability**: nodes and links fail or move.
- **Resource limits** and **energy**.
- **Pricing and accountability** when nodes belong to many owners.

## Opportunity and challenge map

| Opportunity | Matching challenge |
|---|---|
| Plug-and-play devices (OOBE) | Common standards and cost of maintaining many builds |
| Open software platforms | Immaturity and partial coverage of layers |
| Choosing placement freely | Need for abstract models at design time |
| Runtime reconfiguration | Latency and failure during code deployment |
| New local providers (IndieFog) | Trust, security and billing |

## Worked example: cost of moving a service

A container image and state total 300 MB. Moving it over 100 Mbps takes

$$\frac{300 \times 8}{100} = 24 \text{ s}$$

Over 1 Gbps it takes 2.4 s. If the service cannot pause that long, the designer must pre-copy the image to likely destinations and transfer only the small state at handover. This is the **adjustment** challenge in numbers.

## Matching a described difficulty to its heading

Questions often give a sentence and ask which heading it belongs to. Use these clues.

| Clue in the sentence | Heading |
|---|---|
| Cost of maintaining software builds without a hardware standard | Out-of-box experience |
| Platforms are immature or cover only some layers | Open platforms |
| Deciding which tier hosts servers, or modelling required resources | System management: design |
| Different vendor hardware and protocols complicate building | System management: implementation |
| Reducing delay or failure while reconfiguring at run time, especially outdoors | System management: adjustment |

## Why these also are opportunities

Each difficulty is a market. Missing standards invite standards bodies and integrators. Partial platforms invite new products that manage all layers. Hard management invites automated orchestration tools. When a question asks for opportunities **and** challenges, write them as pairs like this rather than as two unrelated lists.

## Common mistakes

- Listing challenges alone when asked to map them to opportunities.
- Confusing OOBE equipment (built in by vendor) with OOBE software (installed by owner).
- Naming the phases without saying what is hard in each.

## Exam notes

**Memorise**

- [ ] Three heads: OOBE, open platforms, system management
- [ ] Two OOBE forms
- [ ] Design, implementation, adjustment

**Likely questions**

1. **What is OOBE-based equipment?**
   Hardware shipped with the FEC runtime integrated and configurable through an interface.
2. **Why is OOBE-based software costly?**
   Heterogeneous hardware needs many builds unless standards exist.
3. **Which phase handles migration?**
   Adjustment.
4. **State one design-phase challenge.**
   Deciding the tier and building an abstract model of required resources and interactions.
