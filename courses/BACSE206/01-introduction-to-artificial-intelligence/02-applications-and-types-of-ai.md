---
title: "Applications and Types of AI"
summary: "Where AI is used, and how AI systems are classified by capability, functionality and approach."
---

# Applications and Types of AI

## The idea in plain language

AI systems can be grouped by **how broad their ability is** (narrow, general, super) and by **how they work inside** (reactive, with memory, and so on). Applications show which techniques from this course solve which real problems.

## Applications

| Area | Example use | Main technique |
|---|---|---|
| Games | Chess, Go | Adversarial search, learning |
| Route finding | Maps and delivery | A* and other search |
| Scheduling | Timetables, factory jobs | Constraint satisfaction, local search |
| Medicine | Diagnosis support | Probabilistic reasoning, learning |
| Finance | Fraud detection, credit scoring | Machine learning, Bayesian models |
| Language | Translation, assistants | Natural language processing |
| Vision | Face and defect recognition | Computer vision |
| Robotics | Warehouse robots, vehicles | Planning, perception, control |
| Space and logistics | Mission and shipment plans | Automated planning |
| Education | Tutoring systems | Knowledge representation, user modelling |

A good exam answer names the application, what the system **perceives**, what it **does**, and the technique.

## Types of AI by capability

| Type | Meaning | Status |
|---|---|---|
| **Narrow (weak) AI** | Does one task or a limited family of tasks | Exists: spam filters, recommenders |
| **General AI (AGI)** | Matches human ability across most intellectual tasks | No agreed example exists |
| **Super AI (ASI)** | Far exceeds human ability in almost every area | Hypothetical |

**Weak and strong AI** is a related philosophical split: weak AI says machines can act *as if* intelligent; strong AI says they would actually think and understand.

## Types of AI by functionality

| Type | Memory and model | Example |
|---|---|---|
| **Reactive machines** | No memory of the past | IBM Deep Blue evaluating the current board |
| **Limited memory** | Uses recent past or training data | Self driving car tracking nearby cars |
| **Theory of mind** | Models beliefs and intentions of others | Research stage |
| **Self aware** | Has a sense of itself | Hypothetical |

## Types by approach

- **Symbolic AI**: explicit rules, logic and search. Explainable, but brittle and costly to write.
- **Statistical and connectionist AI**: learns patterns from data, including neural networks. Flexible, but needs data and is harder to explain.
- **Hybrid**: combines both, for example learned evaluation inside a game tree search.

```mermaid
flowchart TD
  AI["Artificial intelligence"] --> ML["Machine learning"]
  ML --> DL["Deep learning"]
  AI --> S["Search and planning"]
  AI --> K["Knowledge and logic"]
  AI --> P["Probabilistic reasoning"]
```

Machine learning is a subset of AI, and deep learning is a subset of machine learning. The probabilistic box overlaps with learning in practice.

## Worked example 1: analyse an application

**Task:** describe an AI system for a college timetable.

| Item | Answer |
|---|---|
| Inputs | Courses, faculty, rooms, student registrations |
| Output | A slot and room for every class |
| Constraints | No faculty or room clash, capacity limits |
| Technique | Constraint satisfaction, then local search to improve preferences |
| Type | Narrow AI |

## Worked example 2: classify systems

| System | Capability | Functionality | Why |
|---|---|---|---|
| Thermostat with a fixed threshold | Very narrow; usually not called AI | Reactive | Only current temperature |
| Email spam filter trained on past mail | Narrow | Limited memory | Uses training data |
| Chess engine that searches from the given position | Narrow | Reactive (mostly) | Decides from the current state |
| Driver assistance that predicts other cars | Narrow | Limited memory | Needs recent motion history |

## Benefits and risks

| Benefits | Risks |
|---|---|
| Speed, scale, availability | Biased decisions from biased data |
| Handles dangerous or repetitive work | Privacy loss and surveillance |
| Decision support | Job displacement, over reliance |
| Scientific discovery | Misinformation, hard to explain errors |

## Common mistakes

- Calling a current chatbot "general AI" without justification. Under the usual textbook classification, deployed systems are treated as narrow AI, though this boundary is debated.
- Confusing capability types with functionality types. They are two separate lists.
- Listing applications without saying which technique they use.

## Exam notes

**Memorise**

- [ ] Narrow, general, super
- [ ] Reactive, limited memory, theory of mind, self aware
- [ ] Weak versus strong AI
- [ ] Six applications with a technique each

**Likely questions**

1. **Differentiate weak and strong AI.**
   Weak AI behaves intelligently on tasks; strong AI claims the machine really thinks and understands.
2. **Is a recommendation system narrow or general AI?**
   Narrow, because it does one kind of task.
3. **What is a reactive machine?**
   A system that chooses actions from the current input only, with no memory.
4. **How are AI, ML and deep learning related?**
   Deep learning is inside machine learning, which is inside AI.
