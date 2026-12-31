---
title: "Morphological Analysis and Generation with FSTs"
summary: "Two level morphology, orthographic rule transducers such as e-insertion and k-insertion, and traces."
---

# Morphological Analysis and Generation with FSTs

## The idea in plain language

Joining morphemes often changes spelling: `fox` + `s` is `foxes`, not `foxs`. A morphological system therefore works in two layers: one FST picks the morphemes, a second fixes the spelling.

## Two level morphology

| Level | `foxes` |
|---|---|
| Lexical | f o x +N +PL |
| Intermediate | f o x ^ s # |
| Surface | f o x e s |

```mermaid
flowchart TD
  L["Lexical: fox +N +PL"] --> T1["Lexicon FST"]
  T1 --> I["Intermediate: fox^s#"]
  I --> T2["Orthographic rule FSTs, run in parallel"]
  T2 --> S["Surface: foxes"]
```

- **Generation:** lexical to surface.
- **Analysis (parsing):** surface to lexical, using the inverted machines.

A complete system needs three things: a **lexicon** (stems and affixes with classes), **morphotactics** (allowed order of morphemes) and **orthographic rules** (spelling changes).

## Orthographic rules

| Rule | Description | Example |
|---|---|---|
| Consonant doubling | Double before -ing, -ed | beg, begging |
| E deletion | Drop silent e | make, making |
| E insertion | Add e after s, z, x, ch, sh before -s | watch, watches |
| Y replacement | y to ie before -s, to i before -ed | try, tries |
| K insertion | Add k after vowel + c | panic, panicked |

Rule notation $a \rightarrow b \,/\, c \_\_ d$ means: rewrite $a$ as $b$ between $c$ and $d$.

E-insertion:

$$\epsilon \rightarrow e \,/\, \lbrace x, s, z \rbrace \,\hat{} \,\_\_\, s\#$$

## The e-insertion transducer

```mermaid
stateDiagram-v2
  direction LR
  [*] --> q0
  q0 --> q0 : other
  q0 --> q1 : x, s, z
  q1 --> q1 : x, s, z
  q1 --> q2 : boundary_eps
  q2 --> q3 : eps_e
  q3 --> q4 : s
  q2 --> q5 : s
  q4 --> [*] : end
  q5 --> q0 : other
  q0 --> [*] : end
```

State `q5` handles the case where `s` follows the boundary without an inserted `e`. Reaching the word end right after it is **not** accepted, which blocks `foxs`. A full machine adds the remaining "other letter" arcs back to `q0`.

### Trace for `fox^s#`

| Step | State | Input | Output | Next state |
|---|---|---|---|---|
| 1 | q0 | f | f | q0 |
| 2 | q0 | o | o | q0 |
| 3 | q0 | x | x | q1 |
| 4 | q1 | ^ | (nothing) | q2 |
| 5 | q2 | (empty) | e | q3 |
| 6 | q3 | s | s | q4 |
| 7 | q4 | # | (nothing) | accept |

Output `foxes`. For `cat^s#` the machine never leaves q0 before the boundary (which it simply deletes), so the output is `cats`.

## The k-insertion transducer

Rule: a verb ending vowel + c takes k before -ed or -ing.

$$\epsilon \rightarrow k \,/\, \text{V}\, c \,\hat{}\, \_\_ \lbrace ed, ing \rbrace$$

```mermaid
stateDiagram-v2
  direction LR
  [*] --> q0
  q0 --> q1 : vowel
  q1 --> q2 : c
  q2 --> q3 : boundary_eps
  q3 --> q4 : eps_k
  q4 --> q5 : e, i
  q5 --> q6 : rest of suffix
  q6 --> [*]
  q0 --> q0 : consonant
  q1 --> q1 : vowel
  q1 --> q0 : other consonant
  q2 --> q1 : vowel
  q2 --> q0 : consonant
```

Trace `panic^ed#`: p (q0), a (q1), n (q0), i (q1), c (q2), ^ deleted (q3), insert k (q4), e (q5), d (q6). Output `panicked`.

## Orthographic rules as code

```python
import re

def surface(x):
    x = re.sub(r"([xsz]|ch|sh)\^s#", r"\1es#", x)
    x = re.sub(r"([aeiou]c)\^(ed|ing)#", r"\1k\2#", x)
    x = re.sub(r"([^aeiou])y\^s#", r"\1ies#", x)
    x = re.sub(r"e\^(ing|ed)#", r"\1#", x)
    return x.replace("^", "").replace("#", "")

for w in ["fox^s#", "cat^s#", "class^s#", "panic^ed#", "city^s#", "make^ing#"]:
    print(w, surface(w))
```

Output:

```text
fox^s# foxes
cat^s# cats
class^s# classes
panic^ed# panicked
city^s# cities
make^ing# making
```

## Parsing is ambiguous

Given the surface `foxes`, the analyses include `fox +N +PL` and `fox +V +3SG` (to trick). The lexicon limits the candidates and later context chooses.

## Common mistakes

- Applying spelling rules to the lexical level directly, skipping the intermediate tape.
- Inserting `e` in `cats` because the context condition was ignored.
- Forgetting that the same machine, inverted, does the analysis.

## Exam notes

**Memorise**

- The three levels and three components.
- The five spelling rules.

**Likely questions**

1. *Construct an FST for class +N +PL.* Lexicon FST gives `class^s#`, e-insertion gives `classes`.
2. *Design the k-insertion transducer.* States for vowel, c, boundary, inserted k, suffix.
3. *Differentiate analysis and generation.* Surface to lexical versus lexical to surface.
