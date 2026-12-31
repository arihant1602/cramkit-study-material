---
title: "Finite State Automata and Transducers"
summary: "FSAs for word formation and FSTs that map between two strings, with formal definitions and ambiguity."
---

# Finite State Automata and Transducers

## The idea in plain language

A **finite state automaton (FSA)** reads a string and answers yes or no: is this a legal word? A **finite state transducer (FST)** reads one string and writes another: it turns `cats` into `cat +N +PL`.

## Formal definitions

An FSA is $(Q, \Sigma, q_0, F, \delta)$: states, alphabet, start state, final states and transition function $\delta(q, i)$.

An FST is $(Q, \Sigma, \Delta, q_0, F, \delta, \sigma)$:

| Symbol | Meaning |
|---|---|
| $Q$ | Finite set of states |
| $\Sigma$ | Input alphabet |
| $\Delta$ | Output alphabet |
| $q_0$ | Start state |
| $F \subseteq Q$ | Final states |
| $\delta(q, w)$ | Set of next states on input string $w$ |
| $\sigma(q, w)$ | Set of output strings |

Arcs are labelled `input:output`. The symbol $\epsilon$ is the empty string.

## FSA for adjective derivation

Lexicon: adjective roots `happy`, `clear`, `real`; prefix `un-`; suffixes `-er`, `-est`, `-ly`.

```mermaid
stateDiagram-v2
  direction LR
  [*] --> q0
  q0 --> q1 : un-
  q0 --> q2 : adj-root
  q1 --> q2 : adj-root
  q2 --> q3 : er, est, ly
  q2 --> [*]
  q3 --> [*]
```

| Input | Path | Accepted |
|---|---|---|
| clearly | q0, q2, q3 | yes |
| unhappiest | q0, q1, q2, q3 (after the y to i spelling rule) | yes |
| unreal | q0, q1, q2 | yes |
| lyclear | no arc for `ly` from q0 | no |

**Over-generation:** the machine also accepts `unbig` if `big` is in the root list. The fix is to split the roots into classes, one that allows `un-` and one that does not.

## Operations on transducers

| Operation | Meaning |
|---|---|
| Union | Accepts either mapping |
| Inversion $T^{-1}$ | Swaps input and output, so a parser becomes a generator |
| Composition $T_1 \circ T_2$ | Feeds the output of $T_1$ into $T_2$ |

An FSA recognises a **regular language**; an FST defines a **regular relation** between two languages.

## Worked example: an FST for noun number

Arcs for `cat` and `fox` (regular) and `goose` (irregular). `^` marks a morpheme boundary and `#` the word end.

```mermaid
stateDiagram-v2
  direction LR
  [*] --> q0
  q0 --> q1 : c_c a_a t_t
  q0 --> q1 : f_f o_o x_x
  q0 --> q2 : g_g o_e o_e s_s e_e
  q0 --> q3 : g_g o_o o_o s_s e_e
  q1 --> q4 : +N_eps
  q2 --> q5 : +N_eps
  q3 --> q6 : +N_eps
  q4 --> q7 : +SG_eps
  q4 --> q7 : +PL_^s
  q5 --> q7 : +PL_eps
  q6 --> q7 : +SG_eps
  q7 --> [*]
```

In the labels, `a_b` means lexical symbol `a` is written as `b`. The transition into the final state also writes the word end marker `#`.

| Lexical input | Output |
|---|---|
| cat +N +PL | cat^s# |
| fox +N +SG | fox# |
| goose +N +PL | geese# |
| goose +N +SG | goose# |

Run the machine inverted to analyse: `geese#` gives `goose +N +PL`.

## Handling ambiguity

FSTs may be **non-deterministic**: one input can follow several paths and yield several outputs. For `leaves`:

| Path | Output |
|---|---|
| leaf, noun, plural | leaf +N +PL |
| leave, noun, plural | leave +N +PL |
| leave, verb, 3rd singular | leave +V +3SG |

The transducer returns all of them. Choosing needs context (a POS tagger) or weights on the arcs (a **weighted FST**, where the cheapest path wins).

Not every FST can be made deterministic, which differs from FSAs: every non-deterministic FSA has an equivalent deterministic one.

## FSA versus FST

| | FSA | FST |
|---|---|---|
| Arc label | one symbol | input:output pair |
| Result | accept or reject | output strings |
| Invertible | not applicable | yes |
| Used for | recognition | analysis and generation |

## Common mistakes

- Drawing no final state.
- Writing only single symbols on FST arcs.
- Forgetting that finite state machines cannot count unbounded nesting, so they are not enough for full syntax.

## Exam notes

**Memorise**

- Both tuples, inversion and composition.

**Likely questions**

1. *Design an FSA for adjective derivation and list exceptions.* Draw the states, give a lexicon, mention over-generation.
2. *How does an FST deal with ambiguity?* It returns every accepting path; weights or context choose.
3. *Why are FSTs good for morphology?* Compact, fast, and the same machine analyses and generates.
