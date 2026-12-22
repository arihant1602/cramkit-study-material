---
title: "Logic Gates and Boolean Algebra"
summary: "The basic and universal gates, the laws of Boolean algebra, canonical SOP and POS forms, and NAND or NOR only realisations."
---

# Logic Gates and Boolean Algebra

A **logic gate** is a circuit with binary inputs and one binary output. **Boolean algebra** is the maths that describes what a network of gates does, and lets us shrink it.

## 1. The Gates

| A | B | AND $AB$ | OR $A+B$ | NAND $(AB)'$ | NOR $(A+B)'$ | XOR $A \oplus B$ | XNOR |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

- NOT (inverter): output $A'$.
- XOR is 1 when the inputs differ (odd number of 1s for many inputs).
- XNOR is 1 when the inputs are equal.

## 2. Laws of Boolean Algebra

| Law | OR form | AND form |
| :--- | :--- | :--- |
| Identity | $A + 0 = A$ | $A \cdot 1 = A$ |
| Null | $A + 1 = 1$ | $A \cdot 0 = 0$ |
| Idempotent | $A + A = A$ | $A \cdot A = A$ |
| Complement | $A + A' = 1$ | $A \cdot A' = 0$ |
| Commutative | $A+B = B+A$ | $AB = BA$ |
| Associative | $A+(B+C) = (A+B)+C$ | $A(BC) = (AB)C$ |
| Distributive | $A + BC = (A+B)(A+C)$ | $A(B+C) = AB+AC$ |
| Absorption | $A + AB = A$ | $A(A+B) = A$ |
| De Morgan | $(A+B)' = A'B'$ | $(AB)' = A' + B'$ |

Also useful:

- Involution: $(A')' = A$.
- $A + A'B = A + B$.
- **Consensus:** $AB + A'C + BC = AB + A'C$.

**Duality:** swap AND with OR and 0 with 1 in a true identity and it stays true.

## 3. Worked Simplifications

### Example 1

$$F = A'B'C + A'BC + AB'$$

$$= A'C(B' + B) + AB' = A'C + AB'$$

### Example 2: consensus

$$F = XY + X'Z + YZ$$

$$= XY + X'Z + YZ(X + X') = XY(1 + Z) + X'Z(1 + Y) = XY + X'Z$$

### Example 3: De Morgan

$$(AB' + C)' = (AB')' \cdot C' = (A' + B)C'$$

## 4. Canonical Forms

- A **minterm** $m_i$ is a product containing every variable once. It is 1 for exactly one input row. A bar (prime) means that bit is 0.
- A **maxterm** $M_i$ is a sum containing every variable once. It is 0 for exactly one row. A prime means that bit is 1.
- $M_i = m_i'$.

**Example.** For $F = AB + C$ with inputs A, B, C:

| Row | A B C | F | Term used |
| :---: | :---: | :---: | :--- |
| 0 | 000 | 0 | $M_0 = A+B+C$ |
| 1 | 001 | 1 | $m_1 = A'B'C$ |
| 2 | 010 | 0 | $M_2 = A+B'+C$ |
| 3 | 011 | 1 | $m_3 = A'BC$ |
| 4 | 100 | 0 | $M_4 = A'+B+C$ |
| 5 | 101 | 1 | $m_5 = AB'C$ |
| 6 | 110 | 1 | $m_6 = ABC'$ |
| 7 | 111 | 1 | $m_7 = ABC$ |

- **Canonical SOP:** $F = \Sigma m(1,3,5,6,7)$
- **Canonical POS:** $F = \Pi M(0,2,4) = (A+B+C)(A+B'+C)(A'+B+C)$

## 5. Universal Gates

NAND and NOR are **universal**: each can build NOT, AND and OR, so any circuit.

| Function | NAND only | NOR only |
| :--- | :--- | :--- |
| NOT A | NAND(A, A) | NOR(A, A) |
| AND | NAND, then NAND as inverter | NOR(A', B') |
| OR | NAND(A', B') | NOR, then NOR as inverter |

**SOP to NAND-NAND:** a two-level AND-OR circuit becomes NAND-NAND with the same connections, because

$$AB + CD = \big((AB)' \cdot (CD)'\big)'$$

```mermaid
flowchart LR
    A["A"] --> N1["NAND"]
    B["B"] --> N1
    C["C"] --> N2["NAND"]
    D["D"] --> N2
    N1 --> N3["NAND"]
    N2 --> N3
    N3 --> F["F = AB + CD"]
```

In the same way, **POS to NOR-NOR**.

A single literal that fed the OR gate directly must be **inverted** before the final NAND.

## 6. Verify Identities by Truth Table

```python
from itertools import product

def same(f, g, n):
    return all(f(*v) == g(*v) for v in product((0, 1), repeat=n))

print(same(lambda a, b, c: (1-a)&(1-b)&c | (1-a)&b&c | a&(1-b),
           lambda a, b, c: (1-a)&c | a&(1-b), 3))
print(same(lambda x, y, z: x&y | (1-x)&z | y&z,
           lambda x, y, z: x&y | (1-x)&z, 3))
nand = lambda p, q: 1 - (p & q)
print(same(lambda a, b, c, d: a&b | c&d,
           lambda a, b, c, d: nand(nand(a, b), nand(c, d)), 4))
```

Output:

```text
True
True
True
```

## Common Mistakes

- Writing $(AB)' = A'B'$. De Morgan changes the operator: $(AB)' = A' + B'$.
- Mixing the prime rule for minterms and maxterms.
- Replacing gates with NAND but forgetting single-literal inputs.
- Assuming a multi-input NAND is a chain of 2-input NANDs. NAND is not associative.

## Exam notes

**Memorise:** De Morgan, absorption, consensus, minterm and maxterm conventions.

**Likely questions**

- *Why are NAND and NOR called universal?* Each alone realises NOT, AND and OR.
- *Simplify $A + A'B$.* $A + B$.
- *Express $F = \Sigma m(1,3,5,6,7)$ in POS.* $\Pi M(0,2,4)$.
- *Build XOR from NAND gates.* Four: let $P = (AB)'$, then $A \oplus B = ((AP)' \cdot (BP)')'$.
