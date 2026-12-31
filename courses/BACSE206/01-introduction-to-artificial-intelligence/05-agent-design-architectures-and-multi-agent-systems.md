---
title: "Designing Agents, Agent Architectures and Multi-Agent Systems"
summary: "A design procedure, reactive, deliberative, hybrid and BDI architectures, autonomy and multi-agent systems."
---

# Designing Agents, Agent Architectures and Multi-Agent Systems

## The idea in plain language

Designing an agent means deciding what it must achieve, what it can sense and do, and how it thinks in between. The **architecture** is the internal organisation. When several agents share a world, they must **cooperate** or **compete**.

## Design procedure

1. Write the **PEAS** description.
2. Classify the **environment** (observable, deterministic and so on).
3. Choose the **state representation** (atomic, factored, structured).
4. Choose the **agent type** (reflex, model, goal, utility, learning).
5. Choose the **techniques**: search, logic, probability, planning, learning.
6. Choose the **architecture** and hardware.
7. **Test** against the performance measure and refine.

## Agent architectures

### Reactive

Direct mapping from sensing to action, with no world model. Fast and robust, but short sighted. Brooks's **subsumption architecture** stacks behaviour layers, where a higher priority behaviour can suppress a lower one.

For a robot, listed from highest priority: avoid obstacle, pick up can, wander.

### Deliberative

Sense, update a world model, plan, then act. Good decisions, but slow and dependent on an accurate model.

### Hybrid (layered)

A fast reactive layer for emergencies, a middle layer to sequence skills, and a slow planning layer for long term goals.

```mermaid
flowchart TD
  D["Deliberative layer: plans"] --> Q["Executive layer: sequences tasks"]
  Q --> R["Reactive layer: immediate control"]
  R --> A["Actuators"]
  S["Sensors"] --> R
  S --> Q
  S --> D
```

### BDI (Belief, Desire, Intention)

| Element | Meaning | Delivery robot |
|---|---|---|
| Beliefs | What the agent thinks is true | "Lift is out of order" |
| Desires | What it would like to achieve | "Deliver all parcels", "stay charged" |
| Intentions | Desires it has committed to with a plan | "Take parcel 3 via the stairs ramp now" |

### Comparison

| Architecture | Response time | Planning | Weakness |
|---|---|---|---|
| Reactive | Very fast | None | No long term goals |
| Deliberative | Slow | Full | Model may be stale |
| Hybrid | Fast and slow layers | Yes | Harder to integrate |
| BDI | Moderate | Uses plan library | Needs hand written plans |

## Autonomous systems

A system is **autonomous** to the degree that it decides from its own percepts and experience without step by step human control. Properties usually listed: **autonomy**, **reactivity** (responds in time), **pro-activeness** (pursues goals) and **social ability** (interacts with others). Levels of autonomy range from human operated, through human supervised, to fully independent.

## Multi-agent systems (MAS)

A MAS is a set of agents in a shared environment, each with limited information and ability, with no single point that controls everything (in the decentralised case).

| Feature | Options |
|---|---|
| Relationship | Cooperative, competitive, mixed |
| Control | Centralised, decentralised |
| Agents | Homogeneous, heterogeneous |
| Communication | Messages, shared blackboard, signals through the environment |

**Coordination methods**

- **Contract net protocol**: a manager announces a task, agents bid, the manager awards it.
- **Negotiation and auctions** for scarce resources.
- **Voting** for group choices.
- **Shared plans and roles** for teams.

Uses: warehouse robot fleets, traffic control, smart grids, trading, disaster rescue. Challenges: communication cost, conflicting goals, trust, and emergent behaviour that is hard to predict.

## Worked example: contract net

Three robots bid to fetch a parcel. Cost = distance in metres divided by speed, plus queued work in seconds.

| Robot | Distance | Speed (m/s) | Queued (s) | Bid (s) |
|---|---|---|---|---|
| R1 | 30 | 1.5 | 10 | $30/1.5 + 10 = 30$ |
| R2 | 18 | 1.0 | 20 | $18/1.0 + 20 = 38$ |
| R3 | 50 | 2.0 | 0 | $50/2 + 0 = 25$ |

The manager awards the task to **R3**, the lowest bid, even though it is farthest away.

## Worked example: design a smart irrigation agent

| Step | Decision |
|---|---|
| PEAS | Performance: crop yield, water saved. Environment: field, weather. Actuators: valves, pump. Sensors: soil moisture, rain, temperature |
| Environment | Partially observable, stochastic, sequential, dynamic, continuous |
| Agent type | Model based and utility based, later learning |
| Architecture | Hybrid: reactive cut off if it rains, planner for the weekly schedule |

## Common mistakes

- Treating MAS as just many copies of one program. The key is interaction.
- Confusing architecture (organisation) with agent type (what information it uses). They overlap but answer different questions.
- Calling intentions and desires the same. Intentions are committed desires.

## Exam notes

**Memorise**

- [ ] Reactive, deliberative, hybrid, BDI
- [ ] Autonomy, reactivity, pro-activeness, social ability
- [ ] Contract net steps: announce, bid, award

**Likely questions**

1. **What is a hybrid architecture?**
   One combining a fast reactive layer with a deliberative planning layer.
2. **Expand BDI.**
   Belief, desire, intention.
3. **Give two challenges of multi-agent systems.**
   Coordination and conflict between goals; communication overhead.
4. **What is subsumption?**
   A layered reactive design where higher priority behaviours suppress lower ones.
