---
title: "Dependency Grammar"
summary: "Head and dependent relations, dependency trees, common relation labels, projectivity and parsing families."
---

# Dependency Grammar

## The idea in plain language

Instead of grouping words into phrases, **dependency grammar** draws an arrow between pairs of words. In "She reads books", `She` and `books` both depend on `reads`.

## Definition

A **dependency tree** is a directed graph over the words plus a dummy `ROOT` such that:

1. `ROOT` has no incoming arc.
2. Every word has exactly one head (one incoming arc).
3. There is a unique path from `ROOT` to every word (connected, no cycles).

Each arc goes from **head** to **dependent** and carries a relation label.

## Common relations (Universal Dependencies)

| Label | Meaning | Example (head, dependent) |
|---|---|---|
| root | main predicate | ROOT, reads |
| nsubj | nominal subject | reads, She |
| obj | direct object | reads, books |
| iobj | indirect object | gave, him |
| amod | adjective modifier | books, old |
| det | determiner | book, the |
| advmod | adverb modifier | ran, quickly |
| obl | oblique noun (place, time, instrument) | reads, bed |
| case | preposition of a noun | bed, in |
| nmod | noun modifying a noun | roof, house |
| conj, cc | coordination | |

Older schemes use `dobj` for direct object and `pobj` for the object of a preposition. Either is fine if used consistently.

## Worked example

"The small boy quickly ate a mango."

```mermaid
flowchart TD
  R["ROOT"] -- root --> ate
  ate -- nsubj --> boy
  ate -- advmod --> quickly
  ate -- obj --> mango
  boy -- det --> The
  boy -- amod --> small
  mango -- det --> a
```

| Head | Dependent | Label |
|---|---|---|
| ROOT | ate | root |
| ate | boy | nsubj |
| ate | quickly | advmod |
| ate | mango | obj |
| boy | The | det |
| boy | small | amod |
| mango | a | det |

Seven words, seven arcs: always one per word.

## Choosing the head

The head decides the category of the construction and can often stand alone: in "the small boy", `boy` is the head, because "boy" keeps the core meaning while "small" does not.

## Dependency versus constituency

| | Constituency | Dependency |
|---|---|---|
| Nodes | words and phrase labels | words only |
| Shows | phrase grouping | grammatical relations |
| Free word order | awkward | natural |
| Who did what | derived from tree positions | read directly from labels |

## Projectivity

A tree is **projective** if no arcs cross when drawn above the sentence. "A hearing is scheduled on the issue today" is non-projective: the arc from `hearing` to `issue` crosses others. Simple transition parsers build only projective trees.

## Parsing families

| Family | Idea | Complexity | Non-projective |
|---|---|---|---|
| Transition based | Greedy sequence of shift and arc actions | $O(n)$ | needs extra actions |
| Graph based | Score all arcs, find the maximum spanning tree (Chu-Liu-Edmonds) | $O(n^2)$ or more | yes |
| Dynamic programming (Eisner) | Combine spans | $O(n^3)$ | no |

## Evaluation

- **UAS** (unlabelled attachment score): fraction of words with the correct head.
- **LAS** (labelled): correct head and label.

For the example, if a parser gets all heads right but labels `quickly` as `obl`, UAS $= 7/7 = 1.0$ and LAS $= 6/7 = 0.857$.

## Headed relations and meaning

In "Ravi gave Sita a pen", the arcs are nsubj(gave, Ravi), iobj(gave, Sita), obj(gave, pen), det(pen, a). The rewording "Ravi gave a pen to Sita" changes only one part: Sita becomes obl(gave, Sita) with case(Sita, to). The head stays `gave`, so a system can match the two sentences with little work.

## Common mistakes

- Pointing arrows from dependent to head without saying so.
- Giving a word two heads.
- Forgetting the ROOT arc.

## Exam notes

**Memorise**

- Tree conditions, main labels, UAS and LAS.

**Likely questions**

1. *Draw the dependency tree of a sentence.* One labelled arc per word, rooted at the main verb.
2. *Types of dependency parsing?* Transition based, graph based, dynamic programming.
3. *How do head dependent relations represent syntax?* They state directly which word modifies or completes which.
