---
title: "Issues with CFG Based Parsing and the CYK Algorithm"
summary: "Limits of CFGs, top down and bottom up problems, Chomsky normal form and a filled CYK chart."
---

# Issues with CFG Based Parsing and the CYK Algorithm

## Limitations of CFGs

| Issue | Example or explanation |
|---|---|
| Structural ambiguity | Many trees, and a CFG cannot prefer one |
| Agreement | "These dog barks" is accepted unless categories are split (NP-sg, NP-pl), which multiplies rules |
| Subcategorization | "disappear" takes no object, "give" takes two; plain `VP -> V NP` over-generates |
| Long distance dependencies | "the book that I think you said she bought" |
| No meaning | Accepts "the idea drank the table" |
| Free word order | Tamil or Hindi need many rules for the same relations |
| Coverage and size | A broad grammar has thousands of rules and still misses sentences |

## Problems of naive search

| Strategy | Starts from | Wasted work |
|---|---|---|
| Top down | S, expands downwards | Builds trees that cannot match the words; loops on left recursion such as `NP -> NP PP` |
| Bottom up | words, combines upwards | Builds constituents that never fit into an S |

Both reparse the same phrase repeatedly. **Dynamic programming** (CKY or CYK, Earley) stores each sub-result once.

## Chomsky normal form (CNF)

CYK needs every rule to be $A \rightarrow B\,C$ or $A \rightarrow w$. Conversion:

| Original form | Fix |
|---|---|
| $A \rightarrow B\,C\,D$ | $A \rightarrow X\,D$ and $X \rightarrow B\,C$ |
| $A \rightarrow B\ \text{to}\ C$ | make $T \rightarrow \text{to}$, then binarise |
| $A \rightarrow B$ (unit) | replace by $A \rightarrow \gamma$ for every $B \rightarrow \gamma$ |

## The CYK algorithm

`table[i][j]` holds the non-terminals that can produce words $i$ to $j$.

1. Fill length 1 spans from the lexical rules.
2. For each longer span, try every split point $k$. If `B` is in `[i,k]`, `C` is in `[k+1,j]` and `A -> B C` exists, add `A`.
3. Accept if `S` is in `[1,n]`.

Time $O(n^3 \vert R \vert)$, space $O(n^2 \vert N \vert)$.

## Worked example: accept

Grammar: `S -> NP VP`, `NP -> Det N | NP PP`, `VP -> V NP | VP PP`, `PP -> P NP`, `Det -> the | a`, `N -> dog | cat | park`, `V -> chased`, `P -> in`.

Sentence: `the(1) dog(2) chased(3) a(4) cat(5)`

| Span | Words | Split used | Result |
|---|---|---|---|
| [1,1] to [5,5] | each word | lexicon | Det, N, V, Det, N |
| [1,2] | the dog | Det + N | NP |
| [4,5] | a cat | Det + N | NP |
| [3,5] | chased a cat | V + NP | VP |
| [1,5] | whole | NP[1,2] + VP[3,5] | **S** |

All other spans are empty. `S` is in [1,5], so the sentence is accepted.

```text
(S (NP (Det the) (N dog)) (VP (V chased) (NP (Det a) (N cat))))
```

## Worked example: reject

`chased dog the`: cells are V, N, Det. No rule has `V N` or `N Det` on its right side, so every longer span is empty. No `S`: rejected.

## Worked example: ambiguity in the chart

Extend to `the dog chased a cat in the park`. New entries:

| Span | Words | Result |
|---|---|---|
| [6,8] | in the park | PP |
| [4,8] | a cat in the park | NP (NP + PP) |
| [3,8] | chased a cat in the park | VP by V + NP[4,8], and also by VP[3,5] + PP |
| [1,8] | whole | S |

Two back pointers for VP[3,8] mean two parse trees.

```python
lex = {"the": {"Det"}, "a": {"Det"}, "dog": {"N"}, "cat": {"N"},
       "park": {"N"}, "chased": {"V"}, "in": {"P"}}
rules = [("S", "NP", "VP"), ("NP", "Det", "N"), ("NP", "NP", "PP"),
         ("VP", "V", "NP"), ("VP", "VP", "PP"), ("PP", "P", "NP")]

def cyk(sentence):
    w = sentence.split()
    n = len(w)
    T = {(i, i + 1): set(lex[x]) for i, x in enumerate(w)}
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length
            T[i, j] = {a for k in range(i + 1, j) for a, b, c in rules
                       if b in T[i, k] and c in T[k, j]}
    return "S" in T[0, n]

for s in ["the dog chased a cat", "chased dog the",
          "the dog chased a cat in the park"]:
    print(s, cyk(s))
```

Output:

```text
the dog chased a cat True
chased dog the False
the dog chased a cat in the park True
```

## Common mistakes

- Applying CYK to a grammar that is not in CNF.
- Trying only one split point for long spans.
- Accepting because `S` appears in an inner cell instead of the cell covering the whole sentence.

## Exam notes

**Memorise**

- CNF rule forms, the CYK loop order (length, start, split), $O(n^3)$.

**Likely questions**

1. *Use CYK to accept or reject sentences.* Draw the triangular table, then the tree.
2. *Critically analyse CFG limitations.* Ambiguity, agreement, long distance dependencies, no semantics, grammar size.
3. *Why CNF?* Each cell then depends on exactly two smaller cells.
