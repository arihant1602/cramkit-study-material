---
title: "Intelligent Agents and the Nature of Environments"
summary: "Agents, percepts, rationality, the PEAS description and the properties that classify task environments."
---

# Intelligent Agents and the Nature of Environments

## The idea in plain language

An **agent** is anything that senses its surroundings and acts on them. A robot vacuum senses dirt and walls and drives and sucks. Before designing an agent you must describe its **task environment**, because a hard environment needs a smarter agent.

## Definitions

- **Agent**: perceives its environment through **sensors** and acts through **actuators**.
- **Percept**: what the agent senses at one instant. **Percept sequence**: everything sensed so far.
- **Agent function**: a mathematical map from percept sequences to actions.
- **Agent program**: the code that implements the function on an architecture. So **agent = architecture + program**.

```mermaid
flowchart LR
  E["Environment"] -- "percepts" --> S["Sensors"]
  S --> P["Agent program"]
  P --> A["Actuators"]
  A -- "actions" --> E
```

## Rationality

A **rational agent** chooses, for each percept sequence, the action expected to maximise its **performance measure**, given the evidence in the percepts and its built-in knowledge.

Rationality depends on four things: the performance measure, prior knowledge, available actions, and the percept sequence so far.

Rational is not **omniscient** (knowing the actual outcome). A rational agent may still have bad luck. It should also **gather information**, **learn**, and be **autonomous** (rely on its own experience and not only on the designer's assumptions).

Design the performance measure on the outcome you want in the environment, not on how you think the agent should behave. Rewarding a vacuum for "dirt sucked up" lets it dump dirt and suck it again; reward "clean floor over time" instead.

## PEAS description

**P**erformance measure, **E**nvironment, **A**ctuators, **S**ensors.

| Agent | Performance | Environment | Actuators | Sensors |
|---|---|---|---|---|
| Automated taxi | Safety, time, legality, comfort, profit | Roads, traffic, pedestrians, weather | Steering, accelerator, brake, signals, display | Cameras, radar or lidar, GPS, speedometer |
| Medical diagnosis | Healthy patient, low cost | Patient, hospital, staff | Display of tests, diagnoses, treatments | Keyboard entry of symptoms and results |
| Part picking robot | Percent parts in correct bins | Conveyor belt, parts, bins | Jointed arm and gripper | Camera, joint angle sensors |
| Online tutor | Student test scores | Students, testing system | Exercises, feedback | Keyboard input |

## Properties of environments

| Property | Question | Easy side | Hard side |
|---|---|---|---|
| Observability | Can sensors see the whole relevant state? | Fully | Partially or not at all |
| Agents | Is there another agent whose choices matter? | Single | Multi (competitive or cooperative) |
| Determinism | Does state plus action fix the next state? | Deterministic | Nondeterministic or stochastic |
| Episodes | Do current actions affect later decisions? | Episodic | Sequential |
| Change | Does the world change while the agent thinks? | Static | Dynamic (semi-dynamic if only the score changes) |
| States and time | Finite, distinct values? | Discrete | Continuous |
| Rules | Are the laws of the environment known to the agent? | Known | Unknown |

**Stochastic** means outcomes have probabilities; **nondeterministic** means several outcomes are possible with no probabilities given. **Known or unknown** is about the agent's knowledge, not observability: solitaire has known rules but hidden cards.

## Worked example: classify environments

| Task | Observable | Agents | Determinism | Episodic? | Static? | Discrete? |
|---|---|---|---|---|---|---|
| Crossword | Fully | Single | Deterministic | Sequential | Static | Discrete |
| Chess with a clock | Fully | Multi | Deterministic | Sequential | Semi-dynamic | Discrete |
| Poker | Partially | Multi | Stochastic | Sequential | Static | Discrete |
| Taxi driving | Partially | Multi | Stochastic | Sequential | Dynamic | Continuous |
| Image classification | Fully | Single | Deterministic | Episodic | Static or semi | Continuous input |

The hardest case is partially observable, multi-agent, stochastic, sequential, dynamic, continuous and unknown. Taxi driving is close to it.

## Worked example: PEAS for a library book-shelving robot

- **Performance**: books in correct places per hour, no damage, no collisions.
- **Environment**: aisles, shelves, books, people.
- **Actuators**: wheels, arm, gripper.
- **Sensors**: camera, barcode reader, distance sensors, gripper force sensor.
- **Environment type**: partially observable, multi-agent (people), stochastic, sequential, dynamic, continuous.

## Common mistakes

- Writing actions such as "avoid accidents" under actuators. Actuators are devices; avoiding accidents is a performance goal.
- Treating rational and omniscient as the same.
- Saying chess is stochastic because the opponent is unpredictable. The rules are deterministic; the opponent is handled by calling it multi-agent.

## Exam notes

**Memorise**

- [ ] Agent, percept, agent function, agent program
- [ ] PEAS
- [ ] Seven environment properties

**Likely questions**

1. **Define a rational agent.**
   One that selects the action expected to maximise the performance measure given its percepts and prior knowledge.
2. **Difference between agent function and agent program?**
   The function is the abstract mapping; the program is its concrete implementation.
3. **Give PEAS for a spam filter.**
   Performance: accuracy, few genuine mails lost. Environment: mail server and users. Actuators: move or tag mail. Sensors: mail headers and text, user feedback.
4. **Episodic versus sequential?**
   In episodic tasks each decision is independent; in sequential ones it affects the future.
