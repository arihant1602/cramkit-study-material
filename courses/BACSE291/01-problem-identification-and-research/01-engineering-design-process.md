---
title: "The Engineering Design Process"
summary: "The stages of a design project, why they loop, how progress is gated, and the example project used in these notes."
---

# The Engineering Design Process

> [!NOTE]
> The syllabus for this course is a single block called "One Year Project". The five modules in these notes are **our own grouping** of it, to make revision easier. Review dates, marking rubrics, report formats and submission rules come from your **faculty guide**, not from these notes.

## The idea in plain language

A design project starts with a vague complaint ("the room feels stuffy") and ends with a tested object plus the evidence that it works. The **engineering design process** is the ordered, repeatable way of getting from one to the other.

**Definition.** Engineering design is an iterative, decision-making process that converts a need into a specified, verified solution, within constraints such as cost, time, safety, materials and law.

Three things make it different from ordinary problem solving:

- **Open-ended:** many acceptable answers exist, not one correct one.
- **Constrained:** an idea that breaks a constraint is rejected however clever it is.
- **Evidence-based:** every choice should be traceable to a need, a calculation or a test.

## The stages

| Stage | Main question | Typical output |
| :--- | :--- | :--- |
| Problem identification | What is wrong, for whom? | Problem statement, mission statement |
| Research | What exists, what do users need? | Literature review, prior art table, needs list |
| Requirements | How will we know we succeeded? | Specification table with units and targets |
| Concept design | What could solve it? | Several concepts and a scored choice |
| Modeling and simulation | Will it work before we build it? | Calculations, simulations |
| Prototyping | Can it be built? | Proof of concept, then integrated prototype |
| Testing and validation | Does it meet the targets? | Test plan and results |
| Optimization | Can it be better? | Improved design, retest data |
| Evaluation | Is it safe, affordable, sustainable? | FMEA, bill of materials, impact estimate |
| Documentation and presentation | Can others understand and repeat it? | Report, drawings, code, talk |

```mermaid
flowchart TD
  P["Identify problem"] --> R["Research: literature, prior art, users"]
  R --> S["Requirements and specifications"]
  S --> C["Generate and select concepts"]
  C --> M["Model and simulate"]
  M --> Pr["Prototype"]
  Pr --> T["Test and validate"]
  T --> O["Optimize"]
  O --> D["Document and present"]
  M -->|"model says it fails"| C
  T -->|"target missed"| M
  T -->|"need was wrong"| S
```

Management, teamwork, safety and documentation are **not** stages at the end. They run alongside every box.

## Why it loops

- **Iteration** is repeating a stage because new information arrived. It is expected, not a failure.
- The cost of a change grows as the project moves on. Changing a line in a specification is an edit; changing it after a circuit board is made means a new board.
- So push learning early: cheap calculations and rough prototypes first, expensive builds later.

## Gates and reviews

A **gate** (or design review) is a checkpoint where the team shows evidence and decides to go on, go back, or stop. A useful gate has written exit criteria before the review starts.

| Gate | Exit criterion (example) |
| :--- | :--- |
| Problem | Problem statement agreed, at least one real user group identified |
| Specification | Every need has at least one measurable metric with a target |
| Concept | Choice justified by a scoring matrix and a sensitivity check |
| Design | Model shows the targets are reachable, major risks have actions |
| Verification | Test results recorded against every requirement |

## The running example used in these notes

> [!IMPORTANT]
> The project below is **invented** for teaching. Its users, prices, currents and test data are made up so that the methods have numbers to work on. Do not quote any of them as real facts.

**"AirCue": a classroom ventilation indicator.** A small wall unit that measures carbon dioxide (CO2) in a classroom and shows green, amber or red, so the occupants know when to open windows.

It will be followed through: need, prior art, specification, concept choice, a room model, prototype, testing, optimization, safety, cost, planning and reporting.

## Worked example 1: turning a complaint into a design problem

**Complaint:** "Students feel sleepy in the afternoon class."

1. **Question the complaint.** Sleepiness has many causes: heat, lunch, lighting, stale air, a dull hour. Do not assume.
2. **Observe.** Suppose the team notes that the room has 40 people and windows that stay closed because of outside noise.
3. **Pick a testable part.** Ventilation is measurable through CO2, which people exhale.
4. **Write the problem statement** without naming a solution:
   *Occupants of a crowded classroom have no way of knowing when fresh air has become inadequate, so windows are opened late or never.*

Notice what was **not** written: "we need an IoT sensor app". That is a solution, and writing it here would close off every other idea.

## Worked example 2: deciding where to loop back

Later in the project the power model (Module 03) predicts a battery life of **26.2 days** for a unit that must last at least **30 days**.

| Option | Where it loops back to | Cost of the change |
| :--- | :--- | :--- |
| Bigger battery | Concept or architecture | More money, larger enclosure |
| Dimmer indicator | Modeling and firmware | A code change, tiny cost |
| Lower the requirement | Specification | Free, but weakens the product |

The team first tries the cheapest change that keeps the need: reducing the average indicator current from 1.0 mA to 0.3 mA. The model then gives **34.8 days**. The loop happened on paper, before anything was built.

## Creativity and feasibility together

Course outcome 1 asks for creativity **integrated with** technical feasibility. A simple discipline:

- **Diverge** first: collect many ideas, no criticism.
- **Converge** second: apply constraints, calculations and scoring.
- Never mix the two in the same meeting. Criticism during idea generation kills ideas early.

## Common mistakes

- Starting from a favourite technology and hunting for a problem it can solve.
- Treating the stages as a one-way waterfall and hiding any step backwards.
- Leaving documentation to the last month.
- Having no measurable definition of success, so "it works" cannot be checked.
- Building the final version first and discovering the basic physics problem last.

## Exam notes

**Memorise**

- Definition of engineering design and the words *iterative* and *constrained*.
- The stage order: problem, research, requirements, concepts, model, prototype, test, optimize, document.
- Diverge then converge. Cost of change rises with time.

**Likely review and viva questions**

1. **Why is design called iterative?**
   - New information from modeling and testing forces earlier decisions to be revisited.
2. **What is a design review gate?**
   - A checkpoint with written exit criteria where the team decides to proceed, rework or stop.
3. **State your problem in one sentence without naming the solution.**
   - Prepare this for your own project. Say who is affected, what goes wrong and in what situation.
4. **Which stage did you revisit, and why?**
   - Have one honest example with the evidence that triggered it.
5. **What makes your project feasible in one year?**
   - Scope, skills, budget, available tools, and a plan with slack.
