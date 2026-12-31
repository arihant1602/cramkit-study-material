---
title: "Artificial and Natural Intelligence, and the History of AI"
summary: "What intelligence means for people and machines, the four views of AI, the Turing test and the main eras of AI."
---

# Artificial and Natural Intelligence, and the History of AI

## The idea in plain language

**Natural intelligence** is what humans and animals use to perceive, learn, reason and act. **Artificial intelligence (AI)** is the attempt to build machines that do these things. A calculator multiplies faster than you, but it cannot recognise your face or decide what to do when a road is blocked. AI is interested in the second kind of ability.

## Natural and artificial intelligence compared

| Aspect | Natural intelligence | Artificial intelligence |
|---|---|---|
| Basis | Biological neurons | Algorithms on digital hardware |
| Learning | From few examples, lifelong | Often needs large data or explicit rules |
| Generality | Very broad | Usually narrow, task specific |
| Speed and memory | Slow arithmetic, fallible memory | Very fast, exact storage |
| Common sense | Strong | Weak and hard to encode |
| Consistency | Affected by fatigue and emotion | Repeats the same behaviour |
| Copying | Cannot be copied | Can be duplicated instantly |

## Four views of AI (Russell and Norvig)

AI definitions differ on two questions: is the goal to **think** or to **act**, and is the standard **humans** or **rationality** (doing the right thing)?

| | Human standard | Rational standard |
|---|---|---|
| **Thinking** | Thinking humanly: cognitive modelling | Thinking rationally: laws of thought (logic) |
| **Acting** | Acting humanly: the Turing test | Acting rationally: the rational agent |

The modern approach, and this course, mostly follows **acting rationally**: an agent should choose actions that give the best expected outcome with the information it has. It is preferred because it is more general than pure logic (you sometimes must act without a proof) and easier to measure than "human likeness".

## The Turing test

Alan Turing (1950) proposed an imitation game. A human judge chats by text with a hidden human and a hidden machine. If the judge cannot reliably tell which is which, the machine passes. To pass, a machine needs:

1. **Natural language processing** to converse.
2. **Knowledge representation** to store what it knows.
3. **Automated reasoning** to answer and draw conclusions.
4. **Machine learning** to adapt.

The **total Turing test** adds physical interaction, so it also needs **computer vision** and **robotics**. These six areas cover much of AI.

Limits of the test: it rewards deception and human-like mistakes, and it says nothing about whether the machine understands. Searle's **Chinese room** argument says that following symbol rules can look like understanding without being it.

## History of AI

```mermaid
flowchart LR
  A["1943 to 1955: Gestation"] --> B["1956: Dartmouth, AI named"]
  B --> C["1952 to 1969: Early enthusiasm"]
  C --> D["1966 to 1973: First disappointments"]
  D --> E["1969 to 1986: Expert systems"]
  E --> F["1986 onward: Neural networks return"]
  F --> G["1987 onward: Probability and scientific methods"]
  G --> H["2001 onward: Big data"]
  H --> I["2011 onward: Deep learning"]
```

| Period | What happened |
|---|---|
| 1943 | McCulloch and Pitts model of artificial neurons |
| 1950 | Turing's paper and test |
| 1956 | Dartmouth workshop; McCarthy's term "artificial intelligence" adopted |
| 1950s and 60s | Logic Theorist, General Problem Solver, Samuel's checkers program, LISP (1958), ELIZA |
| 1966 to 1973 | Machine translation and toy-world methods fail to scale; combinatorial explosion; Perceptrons book (1969) shows limits of single layer networks; funding cuts (first AI winter) |
| 1970s and 80s | Knowledge based expert systems: DENDRAL, MYCIN, XCON |
| Late 1980s | Second AI winter as expert systems prove costly to maintain |
| Mid 1980s | Backpropagation popularised |
| 1990s | Bayesian networks, reinforcement learning, machine learning; Deep Blue beats Kasparov (1997) |
| 2011 onward | Watson wins Jeopardy (2011), ImageNet breakthrough by deep networks (2012), AlphaGo beats Lee Sedol (2016), transformers (2017), large language models in wide use (2022 onward) |

## Worked example: classify a system by the four views

| System | Closest view | Reason |
|---|---|---|
| Program that models how students make arithmetic errors | Thinking humanly | Copies the human thought process, errors included |
| Theorem prover | Thinking rationally | Derives conclusions by correct inference rules |
| Chatbot built to be mistaken for a person | Acting humanly | Judged by human-like behaviour |
| Traffic signal controller that minimises average waiting | Acting rationally | Picks actions with the best expected measure |

## Common mistakes

- Saying AI means only robots, or only machine learning. Search, logic and planning are AI too.
- Mixing up "rational" with "perfect". Rational means best given what the agent knows.
- Writing that Turing coined "artificial intelligence". The name is linked to McCarthy and the Dartmouth proposal.

## Exam notes

**Memorise**

- [ ] 2 by 2 grid of thinking or acting, humanly or rationally
- [ ] Turing test capabilities (six with the total test)
- [ ] 1956 Dartmouth; two AI winters; expert system era; deep learning era

**Likely questions**

1. **Define AI from the rational agent view.**
   The study and design of agents that act to achieve the best expected outcome.
2. **What is the Turing test?**
   A text conversation test; a machine passes if a judge cannot reliably distinguish it from a human.
3. **What caused the first AI winter?**
   Methods that worked on toy problems did not scale, and promises were not met, so funding was cut.
4. **Give two differences between natural and artificial intelligence.**
   Natural intelligence is general and learns from few examples; artificial intelligence is usually narrow and often needs much data.
