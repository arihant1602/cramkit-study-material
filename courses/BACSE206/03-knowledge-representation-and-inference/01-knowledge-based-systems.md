---
title: "Knowledge Based Systems"
summary: "Knowledge bases, inference engines, the TELL and ASK cycle and how expert systems are built."
---

# Knowledge Based Systems

## The idea in plain language

Instead of hard coding what to do, store **facts and rules** about the world and let a general **reasoner** work out what follows. Change the knowledge, and behaviour changes without rewriting the program.

## Definitions

- **Knowledge base (KB)**: a set of sentences in a formal language.
- **Inference engine**: derives new sentences from the KB.
- **Knowledge based agent**: TELLs the KB what it perceives, ASKs it what to do, and records the action.

```text
function KB_AGENT(percept):
    TELL(KB, sentence describing the percept at time t)
    action = ASK(KB, "what should I do at time t?")
    TELL(KB, sentence saying action was done at time t)
    t = t + 1
    return action
```

## Architecture of an expert system

```mermaid
flowchart LR
  E["Domain expert"] --> K["Knowledge engineer"]
  K --> KB["Knowledge base"]
  U["User"] <--> UI["User interface"]
  UI <--> IE["Inference engine"]
  IE <--> KB
  IE <--> WM["Working memory"]
  IE --> EX["Explanation facility"]
  EX --> UI
```

| Part | Role |
|---|---|
| Knowledge base | Domain facts and IF-THEN rules |
| Working memory | Facts about the current case |
| Inference engine | Forward or backward chaining, conflict resolution |
| Explanation facility | Answers "why" and "how" |
| Knowledge acquisition | Tools for adding and editing knowledge |

## Declarative versus procedural

| Declarative | Procedural |
|---|---|
| Say **what** is true | Say **how** to do it |
| Easy to change and explain | Often faster |
| Example: logic rules | Example: a control program |

The **knowledge level** describes what an agent knows and wants; the **implementation level** is how it is stored.

## Knowledge engineering steps

1. Identify the questions the system must answer.
2. Gather the relevant knowledge.
3. Choose a vocabulary of predicates, functions and constants.
4. Encode general knowledge (axioms).
5. Encode the particular case.
6. Query the inference engine.
7. Debug the knowledge base.

## Worked example: a tiny diagnostic KB

Rules:

1. IF fever AND cough THEN flu-like illness
2. IF flu-like illness AND body ache THEN suspect influenza
3. IF suspect influenza THEN recommend test

Facts for a patient: fever, cough, body ache.

| Cycle | Rule fired | New fact |
|---|---|---|
| 1 | 1 | flu-like illness |
| 2 | 2 | suspect influenza |
| 3 | 3 | recommend test |

**How** was the test recommended? Rule 3, from rule 2, from rule 1 and the reported symptoms.

## Conflict resolution

When several rules can fire, choose by **priority** (salience), **specificity** (more conditions first), **recency** of matched facts, or rule order. A rule should not fire twice on the same data (refraction).

## Strengths and limits

| Strengths | Limits |
|---|---|
| Explainable | Knowledge acquisition is slow |
| Consistent | Brittle outside the domain |
| Easy to update individual rules | Large rule sets interact unexpectedly |
| Preserves expertise | No common sense, weak with uncertainty |

Well known systems: MYCIN (infections), DENDRAL (chemical structure), XCON (computer configuration).

## Worked example: the same KB queried backwards

Suppose the question is only "should a test be recommended?". The engine can start from that goal and ask the user for facts as needed.

| Goal | Rule used | New subgoals |
|---|---|---|
| recommend test | 3 | suspect influenza |
| suspect influenza | 2 | flu-like illness, body ache |
| flu-like illness | 1 | fever, cough |
| fever, cough, body ache | none | ask the user |

If the user answers "no" to fever, rule 1 fails and, with no other rule for flu-like illness, the goal cannot be proved. Under the closed world assumption the system then answers no; in pure logic it only means "not shown".

This question and answer style is why diagnostic expert systems use backward chaining: they ask only what matters to the hypothesis being tested, and can answer "why do you ask?" by showing the rule currently being tried.

## Common mistakes

- Treating the KB as a plain database. It also holds general rules that imply facts not stored.
- Forgetting working memory in the architecture.

## Exam notes

**Memorise**

- [ ] TELL, ASK; KB plus inference engine
- [ ] Components of an expert system

**Likely questions**

1. **What is a knowledge based agent?** One that reasons over a knowledge base to choose actions.
2. **Role of the inference engine?** Derive new facts and answer queries.
3. **Why is an explanation facility useful?** It builds trust and helps debugging.
4. **What is the knowledge acquisition bottleneck?** The difficulty of extracting and encoding expert knowledge.
