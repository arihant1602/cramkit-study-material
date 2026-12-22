---
title: "Concept Generation"
summary: "Functional decomposition, external and internal search, brainstorming aids and the combination table for producing many design concepts."
---

# Concept Generation

## The idea in plain language

A **concept** is a short description, often a sketch and a paragraph, of how the product will work. The aim here is **many different** concepts, not one polished one. A team that considers only its first idea cannot show that it is a good one.

**Definition.** Concept generation is the systematic creation of alternative working principles and forms that could satisfy the specifications.

## A five-step method (after Ulrich and Eppinger)

1. **Clarify the problem** and break it into functions.
2. **Search externally:** users, experts, patents, literature, benchmarks.
3. **Search internally:** the team's own ideas.
4. **Explore systematically:** organise and combine the pieces.
5. **Reflect:** did we miss a branch? Are we fooling ourselves?

## Step 1: functional decomposition

First draw a black box: inputs and outputs of energy, material and signal.

```mermaid
flowchart LR
  I1["Room air"] --> BB["Ventilation indicator"]
  I2["Electrical energy"] --> BB
  BB --> O1["Visible air state"]
  BB --> O2["Waste heat"]
```

Then open the box into sub-functions. Use **verb + noun**.

```mermaid
flowchart LR
  A["Admit air"] --> B["Measure CO2"]
  B --> C["Filter and classify reading"]
  C --> D["Signal state"]
  E["Store energy"] --> F["Regulate power"]
  F --> B
  F --> C
  F --> D
```

Put the effort on the **critical sub-function**, here "measure CO2", because N1 (trust) depends on it.

## Step 2 and 3: searching

- **External:** ask lead users who already improvise a solution; consult a faculty expert; read datasheets.
- **Internal:** brainstorm. Rules: defer judgement, go for quantity, welcome wild ideas, build on others' ideas.

### Aids to idea generation

| Technique | How it works |
| :--- | :--- |
| Brainwriting (6-3-5) | 6 people write 3 ideas in 5 minutes, then pass the sheet on |
| SCAMPER | Substitute, Combine, Adapt, Modify, Put to other use, Eliminate, Reverse |
| Analogy | How does nature or another industry signal danger? |
| Extremes | What if there were no battery? What if it had to be free? |
| TRIZ | State the contradiction and use known inventive principles |

With only 2 or 3 members, write ideas silently first and then share, so that nobody anchors the others.

## Step 4: the classification tree and combination table

A **classification tree** splits the options for one function:

```mermaid
flowchart TD
  M["Measure air quality"] --> D["Direct CO2"]
  M --> I["Indirect"]
  D --> N["NDIR"]
  D --> P["Photoacoustic"]
  I --> X["Metal oxide eCO2"]
  I --> Y["Count occupants and estimate"]
```

A **combination table** (morphological chart) lists options per sub-function:

| Sense | Power | Alert | Communicate |
| :--- | :--- | :--- | :--- |
| NDIR | USB mains | LED traffic light | None |
| Metal oxide eCO2 | Rechargeable Li-ion | Buzzer | Bluetooth |
| Photoacoustic | AA cells | Small display | Wi-Fi |
| | | Phone app | |

## Worked example 1: how large is the space?

Picking one option per column: $3 \times 3 \times 4 \times 3 = 108$ combinations.

Prune before scoring, instead of scoring all of them:

| Reason | Options removed | Remaining count |
| :--- | :--- | :--- |
| Alert must not disturb class | Buzzer | $3 \times 3 \times 3 \times 3 = 81$ |
| State must be visible without a phone | Phone app | $3 \times 3 \times 2 \times 3 = 54$ |
| Must really measure CO2 | Metal oxide | $2 \times 3 \times 2 \times 3 = 36$ |

> [!WARNING]
> Prune firmly only on true constraints. The metal oxide cut assumes that an estimate cannot meet the accuracy target, which is not yet proven. So the team keeps **one** metal oxide concept in the scoring as a low-cost comparison. It would still have to pass the accuracy test to be built.

## Worked example 2: four concepts to carry forward

| Concept | Sense | Power | Alert | Communicate | Idea |
| :---: | :--- | :--- | :--- | :--- | :--- |
| A | NDIR | Li-ion | LEDs | None | Stick on any wall, charge monthly |
| B | NDIR | USB mains | LEDs | None | No charging, needs a socket |
| C | Metal oxide | Li-ion | LEDs | None | Cheapest, estimated CO2 |
| D | NDIR | Li-ion | Display | Wi-Fi | Rich data and logging |

Each gets a sketch and three lines: how it works, its biggest strength, its biggest doubt.

## A TRIZ style example

Contradiction: "Sample often (fast alert) but sample rarely (long battery)."

- **Separation in time:** sample slowly when the room is empty or CO2 is steady, faster when it is rising.
- **Separation in space:** let a mains unit do fast sensing and battery units only display (adds radios, cost).

The first idea is kept as an optimization candidate (see Module 04).

## Step 5: reflect

- Did every sub-function get several options?
- Is any concept a copy of prior art you cannot use?
- Did the team fall in love with one idea before comparing?
- Record rejected ideas and why. A reviewer may ask.

## Common mistakes

- Four "concepts" that differ only in colour or microcontroller brand.
- Decomposing into components ("Arduino", "LED") instead of functions.
- Criticising during brainstorming.
- Skipping external search and reinventing a known solution.
- No sketches, so each member imagines something different.

## Exam notes

**Memorise**

- Five steps: clarify, search externally, search internally, explore systematically, reflect.
- Functional decomposition uses verb plus noun.
- Classification tree and combination table.
- Brainstorming rules. SCAMPER letters.

**Likely review and viva questions**

1. **Show your functional decomposition.**
   - Start with the black box, then sub-functions and flows.
2. **How many concepts did you generate and how?**
   - Give numbers and methods.
3. **What is a morphological chart?**
   - A table of options per sub-function; a concept takes one from each column.
4. **How many combinations from columns of 3, 3, 4 and 3 options?**
   - 108.
5. **Why not proceed with your first idea?**
   - Without alternatives there is no basis to call it good, and better principles may be missed.
