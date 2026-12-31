---
title: "Ambiguity in Natural Language"
summary: "Lexical, syntactic, semantic, anaphoric and pragmatic ambiguity, with ways to resolve each."
---

# Ambiguity in Natural Language

## The idea in plain language

An input is **ambiguous** when it can be read in more than one way. Humans pick the right reading without noticing. A program must consider the alternatives and choose, which is the central difficulty of NLP.

## Precise definition

A string is ambiguous at some level of analysis if more than one linguistic structure or interpretation can be assigned to it at that level.

## Types of ambiguity

| Type | Source | Example | Readings |
|---|---|---|---|
| Phonetic | Words sound alike | "I scream" | "ice cream" or "I scream" |
| Lexical | One word, several senses | "He sat by the bank." | river edge or money house |
| Part of speech | One word, several categories | "They can fish." | are able to fish, or put fish in cans |
| Morphological | Several ways to split a word | "unlockable" | cannot be locked, or can be unlocked |
| Syntactic (structural) | Several parse trees | "I watched the boy with binoculars." | I used them, or the boy had them |
| Semantic (including scope) | Structure fixed, meaning not | "Every student read a book." | the same book, or possibly different books |
| Anaphoric (referential) | A pronoun has several candidates | "Riya told Meena that she had won." | Riya won, or Meena won |
| Pragmatic | Intention unclear | "Can you open the window?" | question about ability, or a request |

Two sources of structural ambiguity come up often:

- **Attachment ambiguity:** which phrase a modifier such as a prepositional phrase belongs to.
- **Coordination ambiguity:** "old men and women" is [old men] and women, or old [men and women].

## Worked example: two parse trees

Sentence: "I watched the boy with binoculars."

```mermaid
flowchart TD
  S1["S"] --> N1["NP: I"]
  S1 --> V1["VP"]
  V1 --> V2["VP: watched the boy"]
  V1 --> P1["PP: with binoculars"]
```

Here the prepositional phrase attaches to the verb phrase: the binoculars are the instrument of watching.

```mermaid
flowchart TD
  S2["S"] --> N2["NP: I"]
  S2 --> V3["VP"]
  V3 --> V4["V: watched"]
  V3 --> N3["NP"]
  N3 --> N4["NP: the boy"]
  N3 --> P2["PP: with binoculars"]
```

Here it attaches to the noun phrase: the boy has the binoculars.

## Worked example: counting readings

"They saw her duck." Two choices interact:

1. `duck` is a noun (the bird she owns) or a verb (she lowered her head).
2. `saw` is the past of *see* or the present of *saw* (cut).

Combinations: saw(see) + noun, saw(see) + verb, saw(cut) + noun. The pairing saw(cut) + verb is ungrammatical, so there are **3** readings. Ambiguities multiply across a sentence, which is why exhaustive listing becomes expensive.

## How systems resolve ambiguity

| Ambiguity | Method |
|---|---|
| Part of speech | POS taggers such as HMM with Viterbi |
| Word sense | Word sense disambiguation: Lesk, supervised classifiers, contextual embeddings |
| Structural | Probabilistic grammars, dependency parsers trained on treebanks |
| Anaphora | Coreference resolution, Hobbs' algorithm, agreement checks |
| Pragmatic | Dialogue context, intent classification |

The common idea: keep candidate analyses, score each using context and data, pick the most probable.

## Ambiguity versus vagueness

"She is tall" is **vague**: one meaning with fuzzy limits. "She is at the bank" is **ambiguous**: distinct meanings.

## Common mistakes

- Calling a part of speech difference purely structural. In "Visiting relatives can be boring", `visiting` can be a gerund (the act of visiting them) or an adjective-like participle (relatives who visit). Both the category of `visiting` and the structure change, so say both.
- Giving the type without the two readings. Marks usually go to the readings and the justification.
- Using "semantic ambiguity" for every case. Choose the lowest level at which the difference first appears.

## Exam notes

**Memorise**

- The types in the table with one example each.
- Attachment and coordination ambiguity are structural.

**Likely questions**

1. *Identify the ambiguity in "She saw the man on the hill with a telescope."* Syntactic attachment: the telescope and the hill can each attach to different heads.
2. *Identify the ambiguity in "Arun told Vijay that he failed."* Anaphoric: `he` can be Arun or Vijay.
3. *Identify the ambiguity in "I love my pet and my brother more than him."* Referential: `him` can point to either, decided by context.
4. *How is structural ambiguity different from POS ambiguity?* POS ambiguity is about the category of one word; structural ambiguity is about how phrases combine, and can exist even when every tag is fixed.
