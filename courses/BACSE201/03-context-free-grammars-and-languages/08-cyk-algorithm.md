---
title: "CYK Algorithm"
summary: "The Cocke Younger Kasami dynamic programming test for membership in a CNF grammar, with filled tables, complexity and code."
---

# CYK Algorithm

**CYK** (Cocke, Younger, Kasami) answers: is $w \in L(G)$? It needs $G$ in **Chomsky Normal Form** and uses dynamic programming: solve every substring, short ones first.

---

## 1. The Table

For $w = a_1 \dots a_n$ let

$$T[i, L] = \{ A \mid A \Rightarrow^* \text{substring of length } L \text{ starting at position } i \}$$

**Basis** ($L = 1$): $A \in T[i,1]$ if $A \to a_i$.

**Step** ($L \ge 2$): $A \in T[i,L]$ if for some split $k$ from $1$ to $L-1$ there is $A \to BC$ with $B \in T[i,k]$ and $C \in T[i+k, L-k]$.

**Answer:** $w \in L(G)$ iff $S \in T[1,n]$.

---

## 2. Worked Example 1

```text
S -> A B | B C
A -> B A | a
B -> C C | b
C -> A B | a
```

String `baaba`. Read the table from the bottom row up.

| Length \ Start | 1 | 2 | 3 | 4 | 5 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **5** | { S, A, C } |  |  |  |  |
| **4** | ∅ | { S, A, C } |  |  |  |
| **3** | ∅ | { B } | { B } |  |  |
| **2** | { S, A } | { B } | { S, C } | { S, A } |  |
| **1** | { B } | { A, C } | { A, C } | { B } | { A, C } |
| symbol | b | a | a | b | a |

Top cell: { S, A, C }. It contains $S$, so `baaba` is **accepted**.

### One cell in detail: start 2, length 2 (substring aa)

- Split: $T[2,1] = \{A, C\}$ and $T[3,1] = \{A, C\}$.
- Pairs: $AA$, $AC$, $CA$, $CC$.
- Only $CC$ is a body ($B \to CC$). So the cell is $\{B\}$.

---

## 3. Worked Example 2: A Rejected String

Same grammar, string `ababb`:

| Length \ Start | 1 | 2 | 3 | 4 | 5 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **5** | ∅ |  |  |  |  |
| **4** | { B } | ∅ |  |  |  |
| **3** | { B } | { S, C } | ∅ |  |  |
| **2** | { S, C } | { S, A } | { S, C } | ∅ |  |
| **1** | { A, C } | { B } | { A, C } | { B } | { B } |
| symbol | a | b | a | b | b |

Top cell: ∅, so it is **rejected**.

## 4. Worked Example 3: a^n b^n

```text
S -> A T | A B
T -> S B
A -> a
B -> b
```

String `aaabbb`:

| Length \ Start | 1 | 2 | 3 | 4 | 5 | 6 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **6** | { S } |  |  |  |  |  |
| **5** | ∅ | { T } |  |  |  |  |
| **4** | ∅ | { S } | ∅ |  |  |  |
| **3** | ∅ | ∅ | { T } | ∅ |  |  |
| **2** | ∅ | ∅ | { S } | ∅ | ∅ |  |
| **1** | { A } | { A } | { A } | { B } | { B } | { B } |
| symbol | a | a | a | b | b | b |

The top cell contains $S$: accepted. The non-empty cells show the nesting from the middle outward.

---

## 5. Program

```python
binary = {("A", "B"): {"S", "C"}, ("B", "C"): {"S"},
          ("B", "A"): {"A"}, ("C", "C"): {"B"}}
unit = {"a": {"A", "C"}, "b": {"B"}}

def cyk(w):
    n = len(w)
    T = [[set() for _ in range(n + 1)] for _ in range(n)]
    for i, ch in enumerate(w):
        T[i][1] = set(unit.get(ch, ()))
    for L in range(2, n + 1):
        for i in range(n - L + 1):
            for k in range(1, L):
                for B in T[i][k]:
                    for C in T[i + k][L - k]:
                        T[i][L] |= binary.get((B, C), set())
    return "S" in T[0][n]

for w in ["baaba", "ababb", "ab", "aaaaa"]:
    print(w, cyk(w))
```

```text
baaba True
ababb False
ab True
aaaaa True
```

---

## 6. Complexity and Uses

| Measure | Cost |
| :--- | :--- |
| Time | $O(n^3 \cdot \lvert P \rvert)$ |
| Space | $O(n^2 \cdot \lvert V \rvert)$ |

- Works for **every** CFG (after conversion), including ambiguous ones.
- To recover a parse tree, store with each entry the production and split used.
- LL and LR parsers are linear but handle only restricted grammars.

---

## 7. Common Mistakes

- Using a grammar that is not in CNF.
- Trying only one split point. A substring of length $L$ has $L - 1$ splits.
- Pairing in the wrong order: $BC$ and $CB$ are different.
- Writing $S$ in a lower cell and concluding acceptance. Only the **top** cell matters.

---

## Exam notes

**Memorise**

- Recurrence over splits, acceptance condition, $O(n^3)$.

**Likely questions**

1. What kind of algorithm is CYK?
   - Bottom up dynamic programming.
2. How many cells for $\lvert w \rvert = 5$?
   - 15.
3. How is $\varepsilon$ handled?
   - Accept it iff $S_0 \to \varepsilon$ is a production.
