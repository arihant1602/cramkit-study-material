---
title: "Intelligent Agents, PEAS and Agent Types"
summary: "The structure of agents, the PEAS description of a task, environment properties, the five agent types, and a simulated vacuum cleaner agent."
---

# Intelligent Agents, PEAS and Agent Types

An **agent** is anything that **perceives** its environment through **sensors** and **acts** on it through **actuators**.

```mermaid
flowchart LR
    E["Environment"] -->|percepts| S["Sensors"]
    S --> P["Agent program"]
    P --> A["Actuators"]
    A -->|actions| E
```

---

## 1. Basic Terms

| Term | Meaning |
| :--- | :--- |
| **Percept** | What the agent senses at one instant |
| **Percept sequence** | Everything it has sensed so far |
| **Agent function** | Abstract mapping from percept sequences to actions |
| **Agent program** | The code that implements the function on real hardware |
| **Architecture** | The machine with sensors and actuators |
| **Performance measure** | Score given to the sequence of environment states |

$$\text{agent} = \text{architecture} + \text{program}$$

> A **rational agent** selects, for each percept sequence, the action expected to maximise the performance measure, given that sequence and its built-in knowledge.

- Score what you **want in the environment**, not what the agent does. Rewarding "amount of dirt sucked" invites an agent that dumps dirt and sucks it again. Reward clean squares instead.
- A rational agent may **explore** (act to gather information) and **learn**.
- **Autonomy:** the agent relies on its own percepts and learning, not only on the designer's knowledge.

---

## 2. PEAS

**PEAS** describes a task environment before you design the agent: **P**erformance measure, **E**nvironment, **A**ctuators, **S**ensors.

| Agent | Performance | Environment | Actuators | Sensors |
| :--- | :--- | :--- | :--- | :--- |
| Automated taxi | Safety, speed, legality, comfort, profit | Roads, traffic, pedestrians, passengers | Steering, accelerator, brake, horn, display | Cameras, GPS, speedometer, radar |
| Medical diagnosis | Correct diagnosis, patient recovery, cost | Patient, hospital, staff | Questions, test orders, treatment advice | Symptoms typed in, test results |
| Vacuum cleaner | Clean squares over time, few moves | Grid of rooms with dirt | Move, suck | Position, dirt sensor |
| Part-picking robot | Percentage of parts in the right bin | Conveyor belt, bins | Jointed arm and gripper | Camera, joint angle sensors |
| Spam filter | Few wrong labels, very few lost real mails | Mail stream, users | Move to folder, label | Mail text and headers |

---

## 3. Environment Properties

| Property | One side | Other side |
| :--- | :--- | :--- |
| Observability | **Fully:** sensors give the whole relevant state (chess) | **Partially:** (poker, driving) |
| Agents | **Single** (crossword) | **Multi**, competitive or cooperative (chess, driving) |
| Outcome | **Deterministic:** next state fixed by state and action | **Stochastic** (dice, traffic) |
| Dependence | **Episodic:** each decision independent (classifying parts) | **Sequential:** present actions affect the future (chess) |
| Change | **Static:** world waits while you think (crossword) | **Dynamic** (driving). **Semi-dynamic:** only the score changes (timed chess) |
| Values | **Discrete** (board moves) | **Continuous** (steering angle) |
| Rules | **Known** | **Unknown** (a new game) |

The hardest case is partially observable, multi-agent, stochastic, sequential, dynamic, continuous and unknown.

---

## 4. The Five Agent Types

### 4.1 Simple reflex agent

Chooses using **only the current percept**, with condition-action rules.

```mermaid
flowchart LR
    P["Percept"] --> S["What is the world like now"]
    S --> R["Condition-action rules"]
    R --> A["Action"]
```

- Fast and simple.
- Works only when the right action depends on the current percept alone.
- In partly observable worlds it can loop for ever. Random choice can break loops.

### 4.2 Model-based reflex agent

Keeps an **internal state** updated with a **model** of how the world changes and what actions do. Then applies rules to that state.

```mermaid
flowchart LR
    P["Percept"] --> U["Update state using model and last action"]
    U --> R["Rules"]
    R --> A["Action"]
    A --> U
```

### 4.3 Goal-based agent

Also has a **goal** and asks "what happens if I do this, and does it get me to the goal". Search and planning live here.

### 4.4 Utility-based agent

A **utility function** says **how good** a state is. It can trade off speed against safety, and weigh uncertain outcomes by **expected utility**:

$$EU(a) = \sum_{s'} P(s' \mid s, a)\, U(s')$$

### 4.5 Learning agent

```mermaid
flowchart LR
    CR["Critic: how well am I doing"] --> LE["Learning element: makes improvements"]
    LE --> PE["Performance element: chooses actions"]
    PE --> LE
    LE --> PG["Problem generator: suggests exploratory actions"]
    PG --> PE
```

### Comparison

| Type | Memory | Looks ahead | Handles trade-offs | Improves itself |
| :--- | :---: | :---: | :---: | :---: |
| Simple reflex | No | No | No | No |
| Model-based reflex | Yes | No | No | No |
| Goal-based | Usually | Yes | No | No |
| Utility-based | Usually | Yes | Yes | No |
| Learning | Yes | Depends | Depends | Yes |

---

## 5. Worked Example: Two-Square Vacuum World

Squares `A` and `B`. Percept is `(location, status)`.

| Percept | Action |
| :--- | :--- |
| `(A, Dirty)` | Suck |
| `(A, Clean)` | Right |
| `(B, Dirty)` | Suck |
| `(B, Clean)` | Left |

**Trace** starting at `A` with both squares dirty:

| Step | Percept | Action | A | B |
| :---: | :--- | :--- | :---: | :---: |
| 1 | `(A, Dirty)` | Suck | Clean | Dirty |
| 2 | `(A, Clean)` | Right | Clean | Dirty |
| 3 | `(B, Dirty)` | Suck | Clean | Clean |
| 4 | `(B, Clean)` | Left | Clean | Clean |

It keeps moving for ever. If each move costs a point, this is not rational. A model-based agent that remembers both squares are clean would stop.

---

## 6. Worked Example: Vacuum Cleaner on a 5 by 5 Grid

- **Simple reflex:** if dirty, suck; otherwise move to a random neighbour.
- **Model-based:** if dirty, suck; otherwise follow a remembered snake route that visits every square once.

(A Pygame window only draws this; the logic below is the whole simulation. The grid starts with each square dirty with probability 0.4.)

```python
import numpy as np

def simulate(seed, model_based):
    rng = np.random.default_rng(seed)
    dirt = rng.random((5, 5)) < 0.4
    pos, seen, cleaned, initial = (0, 0), set(), 0, int(dirt.sum())
    for step in range(1, 2001):
        seen.add(pos)
        if dirt[pos]:                               # rule 1: dirty -> suck
            dirt[pos] = False; cleaned += 1
        elif model_based:                           # follow a fixed snake route
            r, c = pos
            last = 4 if r % 2 == 0 else 0
            pos = (r + 1, c) if c == last else (r, c + (1 if r % 2 == 0 else -1))
        else:                                       # rule 2: clean -> random move
            moves = [(pos[0] + a, pos[1] + b) for a, b in ((-1, 0), (1, 0), (0, -1), (0, 1))]
            moves = [m for m in moves if 0 <= m[0] < 5 and 0 <= m[1] < 5]
            pos = moves[rng.integers(len(moves))]
        if not dirt.any():
            return initial, cleaned, step

for seed in (0, 1, 2):
    for name, mb in (("simple reflex", False), ("model-based ", True)):
        d, c, s = simulate(seed, mb)
        print(f"seed {seed} {name}: dirty at start {d:2d}, cleaned {c:2d}, steps {s}")
```

Output:

```text
seed 0 simple reflex: dirty at start  9, cleaned  9, steps 69
seed 0 model-based : dirty at start  9, cleaned  9, steps 30
seed 1 simple reflex: dirty at start  9, cleaned  9, steps 137
seed 1 model-based : dirty at start  9, cleaned  9, steps 30
seed 2 simple reflex: dirty at start 11, cleaned 11, steps 92
seed 2 model-based : dirty at start 11, cleaned 11, steps 35
```

- Both clean every dirty square.
- The random agent wastes many steps revisiting squares. **Memory pays.**

> [!TIP]
> To draw it in Pygame, fill one rectangle per square (brown for dirty, white for clean), draw a circle at `pos`, and call one simulation step per frame.

---

## 7. Common Mistakes

- Writing the **actuators** as actions such as "drive safely". Actuators are the devices: steering, brake.
- Putting the agent's own sensors in the environment column.
- Saying a goal-based and utility-based agent are the same. A goal is yes or no; utility is a degree.
- Calling chess with a clock static. It is **semi-dynamic**.

## Exam notes

**Memorise**

- Agent: sensors in, actuators out.
- PEAS: Performance, Environment, Actuators, Sensors.
- Seven environment properties.
- Five agent types in order of power.

**Likely questions**

1. **Give PEAS for an automated taxi.** Use the first row of the PEAS table.
2. **Characterise chess without a clock.** Fully observable, multi-agent (competitive), deterministic, sequential, static, discrete, known.
3. **When does a simple reflex agent fail?** When the correct action depends on something not in the current percept.
4. **Name the four parts of a learning agent.** Learning element, performance element, critic, problem generator.
5. **Agent function versus agent program?** The function maps whole percept sequences to actions; the program is the implementation that receives one percept at a time.
