---
title: "Introduction to AI and Types of AI"
summary: "What artificial intelligence means, the four classic views of it, its history and branches, and the types of AI by capability and functionality."
---

# Introduction to AI and Types of AI

**Artificial intelligence (AI)** is the study and building of **agents** that receive percepts from an environment and choose actions that do well by some measure.

In plain words: a program is "intelligent" when it can take in a situation and pick a sensible thing to do, including in situations nobody spelled out one by one.

---

## 1. Four Views of AI

Russell and Norvig sort definitions of AI along two questions: **thinking or acting**, and **like a human or rationally**.

| | Like a human | Rationally (ideally) |
| :--- | :--- | :--- |
| **Thinking** | Cognitive modelling: copy how people reason | Laws of thought: use correct logic |
| **Acting** | Turing test: behave like a person | **Rational agent**: act to get the best expected result |

- The **rational agent** view is the one used in this course.
- **Rational** is not the same as all-knowing. A rational agent does the best it can with what it has perceived and what it knows.

### The Turing test

A human judge holds a text conversation with a hidden human and a hidden machine. If the judge cannot reliably tell which is which, the machine passes.

Abilities needed to pass:

| Ability | Field |
| :--- | :--- |
| Communicate in a language | Natural language processing |
| Store what it knows | Knowledge representation |
| Draw conclusions | Automated reasoning |
| Adapt from data | Machine learning |
| See objects (total Turing test) | Computer vision |
| Move objects (total Turing test) | Robotics |

---

## 2. AI, Machine Learning and Deep Learning

```mermaid
flowchart TD
    AI["Artificial intelligence: search, logic, planning, learning"] --> ML["Machine learning: behaviour learned from data"]
    ML --> DL["Deep learning: many layered neural networks"]
```

- **AI** is the goal. It includes methods with no learning at all, such as A* search.
- **Machine learning (ML)** improves at a task through experience. Mitchell: a program learns from experience $E$, for task $T$, with performance measure $P$, if its performance on $T$, measured by $P$, improves with $E$.
- **Deep learning** is ML with multi-layer neural networks.

| Problem | Task $T$ | Performance $P$ | Experience $E$ |
| :--- | :--- | :--- | :--- |
| Spam filter | Label mail | Percentage labelled correctly | Mails already labelled |
| Chess program | Play chess | Fraction of games won | Games against itself |
| House pricing | Predict a price | Mean squared error | Past sales |

### Three kinds of learning

| Kind | Data | Goal | Module |
| :--- | :--- | :--- | :---: |
| Supervised | Inputs with correct outputs | Predict the output for new inputs | 3 |
| Unsupervised | Inputs only | Find structure, such as groups | 4 |
| Reinforcement | Rewards from acting | Learn a behaviour that earns most reward | 5 |

---

## 3. Types of AI by Capability

| Type | Meaning | Status |
| :--- | :--- | :--- |
| **Narrow (weak) AI** | Good at one task or a limited range | Exists: recommenders, face unlock, game programs |
| **General AI (AGI)** | Human-level ability across any intellectual task | Not established; definitions are debated |
| **Super AI (ASI)** | Far beyond the best humans in almost everything | Hypothetical |

> [!NOTE]
> Philosophers also use **weak AI** for "machines can act as if intelligent" and **strong AI** for "machines really have minds". That is a different question from narrow versus general.

## 4. Types of AI by Functionality

| Type | Memory | What it can do | Example |
| :--- | :--- | :--- | :--- |
| **Reactive machine** | None of the past | Maps the current input to an action | A chess program that only searches from the current board |
| **Limited memory** | Recent past or learned data | Uses history to decide | Self-driving car tracking nearby vehicles |
| **Theory of mind** | Models of others' beliefs and intentions | Predicts people as thinking beings | Research topic |
| **Self-aware** | A model of itself as a conscious being | Has awareness | Hypothetical |

---

## 5. A Short History

| Period | What happened |
| :--- | :--- |
| 1943 | McCulloch and Pitts propose a mathematical model of a neuron |
| 1950 | Turing proposes the imitation game |
| 1956 | Dartmouth workshop gives the field its name |
| 1958 | Rosenblatt's perceptron |
| 1970s | First "AI winter": funding drops after unmet promises |
| 1980s | Expert systems; backpropagation popularised (1986) |
| 1997 | Deep Blue beats the world chess champion |
| 2012 | Deep networks win the ImageNet image contest by a wide margin |
| 2016 | AlphaGo beats a top Go professional |
| 2017 onwards | Transformer models and large language models |

## 6. Where AI Is Used

- **Search and planning:** route finding, scheduling, puzzle solving.
- **Reasoning:** expert systems, configuration checking, verification.
- **Learning:** spam filtering, medical risk scoring, price prediction.
- **Perception and language:** speech recognition, translation, image tagging.
- **Control:** robots, game agents.

---

## 7. Worked Examples

### Example 1: Classify four systems

| System | By capability | By functionality | Why |
| :--- | :--- | :--- | :--- |
| Thermostat with a fixed threshold | Barely AI: a simple reflex agent | Reactive | Current temperature only |
| Email spam filter | Narrow | Limited memory | Learned from past mail |
| Chess engine searching the current position | Narrow | Reactive | Chooses from the board in front of it |
| Car that tracks other cars over several seconds | Narrow | Limited memory | Needs speed, which needs history |

### Example 2: Write a learning problem as T, P, E

**Problem:** a hospital wants to flag patients at risk of diabetes.

1. **Task $T$:** label each patient record as at risk or not at risk.
2. **Performance $P$:** **recall** on patients who really are at risk, because a missed patient is costly (see Module 3).
3. **Experience $E$:** past records with a confirmed later diagnosis.
4. **Learning type:** supervised classification.

If the hospital had records with no diagnosis and wanted "groups of similar patients", the same data would give an **unsupervised** problem.

---

## 8. Common Mistakes

- **"AI and ML are the same."** ML is one part of AI.
- **"Rational means always correct."** Rational means best expected result given the information available.
- **"Passing the Turing test proves understanding."** It tests behaviour only.
- **Mixing the two type systems.** Narrow/general/super is about ability; reactive/limited memory/theory of mind/self-aware is about how the system works.

## Exam notes

**Memorise**

- AI: study of agents that perceive and act to maximise expected performance.
- Four views: think/act crossed with human/rational.
- Capability: narrow, general, super. Functionality: reactive, limited memory, theory of mind, self-aware.
- Mitchell's T, P, E definition of learning.

**Likely questions**

1. **What is the rational agent approach and why is it preferred?**
   It builds agents that act for the best expected outcome. It is more general than pure logic and can be measured, unlike "human-like".
2. **Differentiate narrow and general AI.**
   Narrow AI handles one task or a limited range; general AI would handle any intellectual task a human can.
3. **Define machine learning.**
   Improvement of performance $P$ on task $T$ with experience $E$.
4. **Give one example of a reactive machine.**
   A game program that decides using only the current board.
5. **Name the abilities needed to pass the total Turing test.**
   Language processing, knowledge representation, reasoning, learning, vision and robotics.
