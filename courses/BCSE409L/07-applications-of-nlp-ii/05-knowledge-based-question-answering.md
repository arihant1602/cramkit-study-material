---
title: "Knowledge Based Question Answering"
summary: "Triple stores, semantic parsing, entity and relation linking and how it compares with IR based QA."
---

# Knowledge Based Question Answering

## The idea in plain language

If facts are stored in a structured database, a question can be turned into a **query** and the answer looked up exactly.

## Knowledge bases

Facts are **triples** (subject, predicate, object), as in RDF:

```text
(Chennai, capital_of, TamilNadu)
(Meera_Iyer, head_of, CSE_Department)
(Meera_Iyer, office, Room_214)
```

Public examples: Wikidata and DBpedia. Query language: **SPARQL**. A relational database with SQL works the same way.

## Two approaches

| Approach | Idea |
|---|---|
| Graph or triple retrieval | find the entity, rank its relations, return the object |
| Semantic parsing | translate the question into a logical form or SPARQL, then execute |

## Pipeline

```mermaid
flowchart TD
  A["Question"] --> B["Mention detection"]
  B --> C["Entity linking to a KB identifier"]
  C --> D["Relation detection"]
  D --> E["Build query"]
  E --> F["Execute on knowledge base"]
  F --> G["Phrase the answer"]
```

| Step | Difficulty |
|---|---|
| Entity linking | "Apple" the company or the fruit |
| Relation detection | "who leads", "who heads", "HOD of" must all map to `head_of` |
| Query building | multi-hop questions, counting, dates |

## Worked example

Question: "Where is the office of the head of the CSE department?"

1. Entity: `CSE_Department`.
2. Relations: `head_of` then `office` (two hops).
3. Query:

```sql
SELECT ?room WHERE {
  ?person :head_of :CSE_Department .
  ?person :office ?room .
}
```

4. Result: `Room_214`.
5. Answer: "The head of CSE sits in Room 214."

A tiny executable version:

```python
kb = [("Meera_Iyer", "head_of", "CSE_Department"),
      ("Meera_Iyer", "office", "Room_214"),
      ("Arjun_Das", "office", "Room_101")]
heads = [s for s, p, o in kb if p == "head_of" and o == "CSE_Department"]
print([o for s, p, o in kb if p == "office" and s in heads])
```

Output:

```text
['Room_214']
```

## Entity linking features

A candidate entity is scored by **popularity** (how often the string refers to it), **context similarity** (question words versus entity description) and **coherence** with other entities in the question.

## IR based versus knowledge based

| | IR based | Knowledge based |
|---|---|---|
| Source | unstructured text | structured facts |
| Coverage | broad | only what is stored |
| Precision | depends on reader | exact when the query is right |
| Multi-hop, counting | hard | natural |
| Upkeep | re-index documents | curate the facts |
| Explainability | cite a passage | show the query and triples |

Large systems such as IBM Watson **combine** both and rank candidates from each.

## Limitations

Incomplete knowledge bases, schema mismatch with everyday wording, and training data needed for semantic parsers.

## Semantic parsing: from words to logical form

A semantic parser produces a formal expression that can be executed.

| Question | Logical form | Operation |
|---|---|---|
| Who heads the CSE department? | $\lambda x.\, head\_of(x, CSE)$ | lookup |
| How many labs does CSE have? | $count(\lambda x.\, lab\_of(x, CSE))$ | counting |
| Which course has the most credits? | $argmax(\lambda x.\, course(x), credits)$ | superlative |
| Was Meera born before 1990? | $birth\_year(Meera) < 1990$ | yes or no |

Three ways to build the parser:

1. **Rules or templates:** "who heads X" maps to `?p :head_of X`. Precise but covers little.
2. **Supervised:** train a sequence to sequence model on (question, query) pairs.
3. **Weakly supervised:** train on (question, answer) pairs only, rewarding queries that return the right answer.

## Ranking candidate entities: example

Mention "Python" in "Which year was Python released?"

| Candidate | Popularity | Context match with "released, year" | Chosen |
|---|---|---|---|
| Python (programming language) | high | high | yes |
| Python (snake) | medium | low | no |

The word "released" fits software, so context outweighs the fact that both are common senses.

## Common mistakes

- Skipping entity linking and matching raw strings.
- Returning an identifier without phrasing an answer.
- Assuming absence of a fact means it is false.

## Exam notes

**Memorise**

- Triple form, pipeline, semantic parsing.

**Likely questions**

1. *Convert a question into a query.* Identify entity, relation, variable.
2. *Compare with IR based QA.* Use the table.
3. *What is entity linking?* Mapping a mention to the correct KB entry.
