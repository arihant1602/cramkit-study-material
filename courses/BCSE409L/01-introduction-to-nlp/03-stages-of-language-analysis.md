---
title: "Morphological, Syntactic, Semantic, Discourse and Pragmatic Analysis"
summary: "What each level of language analysis takes as input, produces and struggles with."
---

# Morphological, Syntactic, Semantic, Discourse and Pragmatic Analysis

## The idea in plain language

Understanding is built in layers: parts of words, then words in a sentence, then sentence meaning, then meaning across sentences, then what the speaker wants.

```mermaid
flowchart TD
  A["Raw text"] --> B["Morphological analysis"]
  B --> C["Syntax analysis"]
  C --> D["Semantic analysis"]
  D --> E["Discourse analysis"]
  E --> F["Pragmatic analysis"]
```

## Morphological analysis

Splits words into **morphemes**, the smallest units that carry meaning or grammatical function.

| Word | Morphemes | Analysis |
|---|---|---|
| cats | cat + s | cat +N +PL |
| replayed | re + play + ed | prefix, stem, past |
| geese | goose (irregular) | goose +N +PL |
| unhappiness | un + happy + ness | negation, adjective, noun maker |

Output: stem or lemma plus features (number, tense, person).

## Syntax analysis

Checks whether the word sequence is well formed under a grammar and builds its structure: a **constituency tree** (phrases) or a **dependency tree** (head and dependent links).

- "The dog chased the cat." is well formed.
- "Dog the cat the chased." is not.

## Semantic analysis

Derives the literal meaning: word senses (lexical semantics) and how they combine (compositional semantics), for instance who did what to whom.

"Colourless green ideas sleep furiously" is syntactically fine but semantically odd: ideas have no colour and cannot sleep. So syntax and semantics are separate tests.

| | Syntax | Semantics |
|---|---|---|
| Concern | Form and structure | Meaning |
| Tool | Grammar, parser | Senses, roles, logic |
| Violation | "Boy the runs" | "The stone drank water" |

## Discourse analysis

Deals with units larger than a sentence.

- **Coreference:** "Anu bought a phone. **It** was costly." `It` = the phone.
- **Coherence relations:** cause, contrast, elaboration. "He missed the bus. He overslept." The second sentence explains the first.
- **Cohesion:** surface links such as pronouns, repetition and connectives (*however*, *therefore*).

## Pragmatic analysis

Interprets meaning in the situation: speaker intent, shared knowledge, politeness, irony.

| Utterance | Literal meaning | Intended meaning |
|---|---|---|
| "It is cold in here." | Temperature statement | Please close the window |
| "Do you have the time?" | Yes or no question | Tell me the time |
| "Great, another delay." | Praise | Complaint |

A **speech act** is the action an utterance performs: asserting, asking, requesting, promising.

| | Discourse | Pragmatics |
|---|---|---|
| Looks at | Relations between sentences | Relation between language and situation |
| Typical task | Coreference, coherence | Intent, implied meaning |

## Worked example

Input: "Ravi's brothers visited him. They brought sweets."

| Stage | Output |
|---|---|
| Morphological | Ravi + 's (possessive); brother + PL; visit + PAST; bring + PAST (irregular); sweet + PL |
| Syntax | S1: NP(Ravi's brothers) VP(visited him). S2: NP(They) VP(brought sweets) |
| Semantic | visit(agent = brothers, patient = him); bring(agent = they, theme = sweets) |
| Discourse | him = Ravi; they = brothers; the second event elaborates the visit |
| Pragmatic | A report of a friendly visit; no reply or action is being requested |

## Common mistakes

- Putting coreference under syntax. It is a discourse task.
- Saying a grammatical sentence must be meaningful.
- Using discourse and pragmatics as synonyms.

## Exam notes

**Memorise**

- The order of stages and one output of each.
- Syntactically valid can still be semantically anomalous.

**Likely questions**

1. *Is "The chair is eating a song" valid?* Syntactically yes (NP V NP), semantically no: `eat` needs a living eater and an edible object.
2. *Analyse a short input stage by stage.* Use the table layout above.
3. *What does pragmatics add over semantics?* Intention and context, for example treating "Can you pass the salt?" as a request.
