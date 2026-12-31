---
title: "Transition Based Dependency Parsing"
summary: "Arc-standard parsing with stack and buffer, full transition tables, the oracle and arc-eager."
---

# Transition Based Dependency Parsing

## The idea in plain language

Read the sentence left to right, keeping a **stack** of words being worked on and a **buffer** of words not yet seen. At each step choose one action. The arcs collected form the tree.

## Arc-standard system

Start: stack `[ROOT]`, buffer = all words. End: stack `[ROOT]`, buffer empty. Let $s_1$ be the top of the stack and $s_2$ the item below.

| Action | Effect | Condition |
|---|---|---|
| SHIFT | move the first buffer word to the stack | buffer not empty |
| LEFT-ARC(l) | add $s_1 \rightarrow s_2$, remove $s_2$ | $s_2$ is not ROOT |
| RIGHT-ARC(l) | add $s_2 \rightarrow s_1$, remove $s_1$ | $s_1$ already has all its dependents |

"LEFT" means the arc points left: the head is on the top, the dependent below it. A sentence of $n$ words takes exactly $2n$ actions.

## Worked example 1

"The small boy quickly ate a mango."

| Step | Stack | Buffer | Action | Arc added |
|---|---|---|---|---|
| 0 | ROOT | The small boy quickly ate a mango | | |
| 1 | ROOT The | small boy quickly ate a mango | SHIFT | |
| 2 | ROOT The small | boy quickly ate a mango | SHIFT | |
| 3 | ROOT The small boy | quickly ate a mango | SHIFT | |
| 4 | ROOT The boy | quickly ate a mango | LEFT-ARC | amod(boy, small) |
| 5 | ROOT boy | quickly ate a mango | LEFT-ARC | det(boy, The) |
| 6 | ROOT boy quickly | ate a mango | SHIFT | |
| 7 | ROOT boy quickly ate | a mango | SHIFT | |
| 8 | ROOT boy ate | a mango | LEFT-ARC | advmod(ate, quickly) |
| 9 | ROOT ate | a mango | LEFT-ARC | nsubj(ate, boy) |
| 10 | ROOT ate a | mango | SHIFT | |
| 11 | ROOT ate a mango | (empty) | SHIFT | |
| 12 | ROOT ate mango | (empty) | LEFT-ARC | det(mango, a) |
| 13 | ROOT ate | (empty) | RIGHT-ARC | obj(ate, mango) |
| 14 | ROOT | (empty) | RIGHT-ARC | root(ROOT, ate) |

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

## Worked example 2: a prepositional phrase

"She reads books in bed."

| Step | Stack | Buffer | Action | Arc |
|---|---|---|---|---|
| 1 | ROOT She | reads books in bed | SHIFT | |
| 2 | ROOT She reads | books in bed | SHIFT | |
| 3 | ROOT reads | books in bed | LEFT-ARC | nsubj(reads, She) |
| 4 | ROOT reads books | in bed | SHIFT | |
| 5 | ROOT reads | in bed | RIGHT-ARC | obj(reads, books) |
| 6 | ROOT reads in | bed | SHIFT | |
| 7 | ROOT reads in bed | (empty) | SHIFT | |
| 8 | ROOT reads bed | (empty) | LEFT-ARC | case(bed, in) |
| 9 | ROOT reads | (empty) | RIGHT-ARC | obl(reads, bed) |
| 10 | ROOT | (empty) | RIGHT-ARC | root(ROOT, reads) |

At step 5 RIGHT-ARC is safe because `books` takes no dependents. If the phrase modified `books` ("books in Tamil"), we would have to shift and attach it to `books` first.

## The oracle

Training data contains trees, not actions. A **static oracle** converts each tree into actions:

1. If LEFT-ARC would give a correct arc, do it.
2. Else if RIGHT-ARC would give a correct arc **and** all dependents of $s_1$ are attached, do it.
3. Else SHIFT.

A classifier is then trained to predict the oracle action from the configuration.

## Comparing two action sequences

Given predictions from two parsers, run both through the table rules and compare the arcs with the correct tree. The one with the higher attachment score is better. An action that is impossible (for example LEFT-ARC with only ROOT below the top) or a run that leaves words on the stack marks a failed parse.

## Arc-eager variant

Arcs are made between the stack top $s$ and the first buffer word $b$: LEFT-ARC ($b \rightarrow s$, pop), RIGHT-ARC ($s \rightarrow b$, push $b$), SHIFT, REDUCE (pop a word that already has a head). It attaches right dependents as early as possible.

## Properties

| Property | Value |
|---|---|
| Time | $O(n)$, greedy |
| Weakness | One early error propagates |
| Improvement | Beam search |
| Trees | Projective only |

## Common mistakes

- Doing RIGHT-ARC on a word that still expects dependents from the buffer.
- Reversing LEFT-ARC and RIGHT-ARC.
- LEFT-ARC with ROOT as the dependent.

## Exam notes

**Memorise**

- The three actions and $2n$ steps.

**Likely questions**

1. *Parse a sentence showing stack, buffer, action and relation.* Use the four column table and draw the tree.
2. *What is the oracle for?* Producing training actions from gold trees.
3. *Why is it linear time?* Each word is shifted once and removed once.
