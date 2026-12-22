---
title: "Excitation Tables and Flip-Flop Conversion"
summary: "Excitation tables of SR, JK, D and T flip-flops and the systematic method for building one flip-flop from another."
---

# Excitation Tables and Flip-Flop Conversion

- A **characteristic table** answers: given the inputs, what is the next state?
- An **excitation table** answers the reverse: given the present and next state I want, what inputs do I apply?

Design work always needs the excitation table.

## 1. Excitation Table

| Q | Q(t+1) | S | R | J | K | D | T |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| 0 | 0 | 0 | X | 0 | X | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 | X | 1 | 1 |
| 1 | 0 | 0 | 1 | X | 1 | 0 | 1 |
| 1 | 1 | X | 0 | X | 0 | 1 | 0 |

Reading it (X = dont care):

- **JK** $0 \to 0$: J must be 0 (no set), K can be anything.
- **JK** $0 \to 1$: set or toggle, so J = 1, K = X.
- **SR** $0 \to 0$: S = 0, R = X.
- **D** is just the next state.
- **T** is 1 exactly when the state must change.

The many dont cares of JK give the **simplest logic**. D gives the **easiest design**.

## 2. Conversion Method

To build flip-flop **Target** from flip-flop **Given**:

1. Write the characteristic table of the target (inputs plus Q, giving Q+).
2. For each row, use the **given** flip-flop excitation table to find its inputs.
3. Minimise those inputs as functions of the target inputs and Q.
4. Draw the logic in front of the given flip-flop.

```mermaid
flowchart LR
    T["Target inputs"] --> L["Conversion logic"]
    L --> F["Given flip-flop"]
    F --> Q["Q"]
    Q -->|"feedback"| L
    CLK["CLK"] --> F
```

## 3. Worked Example 1: SR Flip-Flop to JK

| J | K | Q | Q+ | S | R |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | 0 | 0 | 0 | 0 | X |
| 0 | 0 | 1 | 1 | X | 0 |
| 0 | 1 | 0 | 0 | 0 | X |
| 0 | 1 | 1 | 0 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 1 | X | 0 |
| 1 | 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 | 1 |

K-maps give $S = JQ'$ and $R = KQ$. Note $SR = 0$ always, so the invalid input never occurs.

## 4. Worked Example 2: D Flip-Flop to JK

Since $D = Q^+$, just copy the JK characteristic equation:

$$D = JQ' + K'Q$$

## 5. All Common Conversions

| Given | Target | Logic |
| :--- | :--- | :--- |
| SR | JK | $S = JQ'$, $R = KQ$ |
| SR | D | $S = D$, $R = D'$ |
| SR | T | $S = TQ'$, $R = TQ$ |
| JK | D | $J = D$, $K = D'$ |
| JK | T | $J = K = T$ |
| JK | SR | $J = S$, $K = R$ (keep $SR = 0$) |
| D | JK | $D = JQ' + K'Q$ |
| D | T | $D = T \oplus Q$ |
| T | D | $T = D \oplus Q$ |
| T | JK | $T = JQ' + KQ$ |

## 6. Verify by Simulation

```python
def jk(q, j, k): return j & (1 - q) | (1 - k) & q
def sr(q, s, r):
    assert not (s and r)
    return s | (1 - r) & q
def d(q, x): return x
def t(q, x): return x ^ q

results = {}
bits = (0, 1)
results["SR to JK"] = all(sr(q, j & (1-q), k & q) == jk(q, j, k) for q in bits for j in bits for k in bits)
results["D to JK"]  = all(d(q, j & (1-q) | (1-k) & q) == jk(q, j, k) for q in bits for j in bits for k in bits)
results["T to JK"]  = all(t(q, j & (1-q) | k & q) == jk(q, j, k) for q in bits for j in bits for k in bits)
results["T to D"]   = all(t(q, x ^ q) == d(q, x) for q in bits for x in bits)
results["JK to D"]  = all(jk(q, x, 1-x) == d(q, x) for q in bits for x in bits)
results["JK to T"]  = all(jk(q, x, x) == t(q, x) for q in bits for x in bits)
for name, good in results.items():
    print(f"{name:9s} {good}")
```

Output:

```text
SR to JK  True
D to JK   True
T to JK   True
T to D    True
JK to D   True
JK to T   True
```

## Common Mistakes

- Using the target excitation table instead of the **given** one.
- Forgetting Q as an input variable of the conversion logic.
- Replacing X with 0 before drawing the K-map and losing simplification.
- Deriving S and R that can both be 1.

## Exam notes

**Memorise:** the excitation table, and the pattern JK: $0X, 1X, X1, X0$.

**Likely questions**

- *Convert D to T.* $D = T \oplus Q$.
- *Convert JK to D.* J = D, K through an inverter.
- *Which flip-flop suits counters?* T or JK, since counting is mostly toggling.
- *Excitation versus characteristic table?* One gives inputs for a wanted transition, the other gives the next state for given inputs.
