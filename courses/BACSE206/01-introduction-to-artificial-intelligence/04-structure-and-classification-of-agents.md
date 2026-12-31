---
title: "Structure and Classification of Agents"
summary: "Table driven, simple reflex, model based, goal based, utility based and learning agents."
---

# Structure and Classification of Agents

## The idea in plain language

The job of an agent program is to turn percepts into actions. The simplest programs react to what they see now. Better ones remember, plan for goals, weigh preferences, and learn.

**Agent = architecture + program.** The architecture is the computing device with sensors and actuators.

## Table driven agent (why we need something better)

It stores one action for every possible percept sequence.

```text
append percept to percepts
action = TABLE[percepts]
return action
```

The table size is $\sum_{t=1}^{T} \vert P\vert^{t}$ for percept set $P$ and lifetime $T$. With only 4 percepts and 10 steps that is $4+16+\dots+4^{10} = 1{,}398{,}100$ entries. The goal of AI is to produce rational behaviour from a small program instead of a huge table.

## 1. Simple reflex agent

Acts on the **current percept only**, using condition-action rules.

```mermaid
flowchart LR
  P["Percept"] --> I["Interpret: what is the world like now?"]
  I --> R["Match condition-action rules"]
  R --> A["Action"]
```

```python
def reflex_vacuum(location, status):
    if status == "Dirty":
        return "Suck"
    return "Right" if location == "A" else "Left"

print(reflex_vacuum("A", "Dirty"), reflex_vacuum("A", "Clean"), reflex_vacuum("B", "Clean"))
```

Output: `Suck Right Left`. It works only if the right action depends on the current percept, so it fails in partially observable worlds and can loop forever. Random choices can sometimes break loops.

## 2. Model based reflex agent

Keeps **internal state** updated with a **transition model** (how the world changes, including by its own actions) and a **sensor model** (how the world shows up in percepts). Rules are then applied to the estimated state.

```text
state = UPDATE(state, last_action, percept, transition_model, sensor_model)
rule = MATCH(state, rules)
return rule.action
```

Example: a car remembers that a vehicle is in its blind spot even when the camera no longer sees it.

## 3. Goal based agent

Also has a **goal**, and asks "what happens if I do this, and does it get me to the goal?". This needs **search** and **planning** (Modules 2 and 5). It is flexible: change the goal and behaviour changes without rewriting rules.

## 4. Utility based agent

A goal is only yes or no. A **utility function** scores how good a state is, so the agent can trade off speed against safety, or choose among several goal-reaching paths. Under uncertainty it picks the action with **maximum expected utility**:

$$EU(a) = \sum_{s'} P(s' \mid a)\, U(s')$$

## 5. Learning agent

Any of the above can be made to improve. It has four parts.

| Part | Job |
|---|---|
| Performance element | Chooses actions (the agent so far) |
| Critic | Compares behaviour with a performance standard and gives feedback |
| Learning element | Improves the performance element using feedback |
| Problem generator | Suggests exploratory actions to gain experience |

```mermaid
flowchart TD
  S["Sensors"] --> C["Critic"]
  C -- "feedback" --> L["Learning element"]
  L -- "changes" --> PE["Performance element"]
  PE -- "knowledge" --> L
  L -- "learning goals" --> G["Problem generator"]
  G --> PE
  S --> PE
  PE --> A["Actuators"]
```

## Comparison

| Agent | Memory | Looks ahead | Handles trade-offs | Good when |
|---|---|---|---|---|
| Simple reflex | No | No | No | Fully observable, simple |
| Model based | Yes | No | No | Partially observable |
| Goal based | Yes | Yes | No | Clear goals |
| Utility based | Yes | Yes | Yes | Conflicting or uncertain goals |
| Learning | Yes | Depends | Depends | Unknown environment |

## Worked example: expected utility

A taxi agent chooses a route. Utility is higher for quicker arrival.

| Route | Outcomes (probability, utility) | Expected utility |
|---|---|---|
| Highway | clear (0.7, 90), jam (0.3, 20) | $0.7\times90 + 0.3\times20 = 69$ |
| City road | normal (0.9, 70), blocked (0.1, 40) | $0.9\times70 + 0.1\times40 = 67$ |

The utility based agent picks the **highway** (69 > 67). A goal based agent would see both as reaching the destination and could not choose between them.

## Representations of state

States can be **atomic** (a single indivisible label, used in search), **factored** (variables with values, used in CSPs, probability and planning) or **structured** (objects and relations, used in first-order logic).

## Common mistakes

- Calling a model based agent goal based. Memory alone does not give goals.
- Leaving the critic out of the learning agent diagram.
- Saying a simple reflex agent is always irrational. It is rational in some fully observable tasks.

## Exam notes

**Memorise**

- [ ] Five agent types with one line each
- [ ] Four parts of a learning agent
- [ ] Atomic, factored, structured

**Likely questions**

1. **Why is a table driven agent impractical?**
   The table grows exponentially with lifetime.
2. **Goal based versus utility based?**
   Goals only separate success from failure; utility ranks states.
3. **Which agent suits a partially observable world?**
   At least a model based agent.
4. **What does the problem generator do?**
   Proposes exploratory actions that give new experience.
