---
title: "Thematic Roles and Semantic Role Labelling"
summary: "Roles such as agent and theme, selectional restrictions, PropBank, FrameNet and the SRL pipeline."
---

# Thematic Roles and Semantic Role Labelling

## The idea in plain language

**Semantic role labelling (SRL)** finds "who did what to whom, when, where and how". The answer stays the same even when the sentence is rearranged.

- "Meera broke the window."
- "The window was broken by Meera."

In both, Meera is the breaker and the window is the thing broken, though the grammatical subject differs.

## Thematic roles

| Role | Meaning | Example (role in bold) |
|---|---|---|
| Agent | willful doer | **Ravi** kicked the ball |
| Experiencer | feels or perceives | **Asha** heard a noise |
| Force | non-willful cause | **The wind** broke the branch |
| Theme | thing moved or affected | He threw **the ball** |
| Result | end product | She baked **a cake** |
| Content | what is said or thought | He said **it was late** |
| Instrument | tool used | cut it **with a knife** |
| Beneficiary | who gains | cooked **for her** |
| Source | origin | flew **from Delhi** |
| Goal | destination or recipient | flew **to Pune** |
| Location, Time | where, when | **in the park**, **yesterday** |

**Thematic grid** of `give`: (Agent, Theme, Goal). Alternations: "gave the girl a book" and "gave a book to the girl" (dative alternation) keep the same roles.

## PropBank and FrameNet

| | PropBank | FrameNet |
|---|---|---|
| Roles | numbered per verb: Arg0, Arg1, ... | named per frame: Donor, Recipient, Theme |
| Unit | verb sense | frame shared by verbs, nouns, adjectives |
| General modifiers | ArgM-TMP, ArgM-LOC, ArgM-MNR | non-core frame elements |

Arg0 is roughly the proto-agent and Arg1 the proto-patient. So `buy` and `sell` differ in PropBank but share the FrameNet commerce frame.

## Worked example

"Anil sent his sister a parcel from Mumbai last week."

| Constituent | Thematic role | PropBank |
|---|---|---|
| sent | predicate | send |
| Anil | Agent | Arg0 |
| a parcel | Theme | Arg1 |
| his sister | Goal / recipient | Arg2 |
| from Mumbai | Source | ArgM-DIR (or a source argument) |
| last week | Time | ArgM-TMP |

## SRL pipeline

```mermaid
flowchart TD
  A["Sentence"] --> B["Parse it"]
  B --> C["Find predicates"]
  C --> D["Prune: keep constituents that can be arguments"]
  D --> E["Identify arguments (argument or not)"]
  E --> F["Classify each argument's role"]
  F --> G["Enforce constraints across roles"]
```

**Role of syntactic parsing:** argument spans usually match constituents or dependency subtrees. Useful features are the phrase type, head word, position relative to the predicate, voice, and the **path** in the tree from constituent to predicate, such as `NP↑S↓VP↓VBD`.

**Neural SRL** skips hand features: a BiLSTM or BERT with a BIO tag per word, given the predicate position.

## Selectional restrictions

A predicate constrains the type of its arguments. `eat` needs an animate Agent and an edible Theme. A violation makes a sentence **semantically anomalous** though grammatical.

| Sentence | Roles | Restriction check | Verdict |
|---|---|---|---|
| The boy drank milk | Agent boy, Theme milk | animate drinker, liquid | valid |
| The stone slept | Experiencer stone | sleeper must be living | anomalous |
| The chair sang a song | Agent chair | singer must be animate | anomalous |
| Seven is angry | Theme seven | anger needs a sentient being | anomalous |

Metaphor and fiction ("the city sleeps") break restrictions on purpose, so a violation is evidence, not proof. Restrictions can also help WSD: in "serve rice", `rice` selects the food sense of `serve`.

## Applications

Question answering ("who sold what"), information extraction, summarization and translation.

## Common mistakes

- Equating subject with Agent. In passives the subject is the Theme.
- Labelling an instrument as Agent: in "The key opened the door", `key` is an Instrument even though it is the subject.
- Missing modifiers such as time and place.

## Exam notes

**Memorise**

- Role list, Arg0 and Arg1, pipeline steps.

**Likely questions**

1. *Label the roles in a sentence.* Table of constituent, role, argument number.
2. *Why is parsing needed for SRL?* It supplies candidate spans and path features.
3. *Check whether a sentence is semantically valid.* Label roles, state the restriction, compare.
