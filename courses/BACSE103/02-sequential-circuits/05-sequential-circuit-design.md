---
title: "Sequential Circuit Design Procedure"
summary: "State reduction and assignment, excitation based design, unused states and self correcting circuits, with a complete irregular sequence example."
---

# Sequential Circuit Design Procedure

## 1. Steps

```mermaid
flowchart TD
    A["Word problem"] --> B["State diagram"]
    B --> C["State table"]
    C --> D["State reduction"]
    D --> E["State assignment"]
    E --> F["Choose flip-flop and use excitation table"]
    F --> G["K-maps for inputs and outputs"]
    G --> H["Logic diagram and check unused states"]
```

$m$ states need $k$ flip-flops with $2^k \ge m$.

## 2. State Reduction

Two states are **equivalent** if, for every input, they give the same output and go to the same or equivalent states. Merge them.

### Worked Example 1

| State | Next x=0 | Next x=1 | Output x=0 | Output x=1 |
| :---: | :---: | :---: | :---: | :---: |
| a | a | b | 0 | 0 |
| b | c | d | 0 | 0 |
| c | a | d | 0 | 0 |
| d | e | f | 0 | 1 |
| e | a | f | 0 | 1 |
| f | g | f | 0 | 1 |
| g | a | f | 0 | 1 |

- e and g have identical rows, so g = e. Replace g by e.
- Now d is (e, f) and f is (e, f) with equal outputs, so f = d. Replace f by d.

Reduced: states a, b, c, d, e (5 states).

```python
T = {"a": "ab00", "b": "cd00", "c": "ad00", "d": "ef01",
     "e": "af01", "f": "gf01", "g": "af01"}

def classes(table):
    group = {s: table[s][2:] for s in table}
    while True:
        sig = {s: (group[s], group[table[s][0]], group[table[s][1]]) for s in table}
        ids = {v: i for i, v in enumerate(dict.fromkeys(sig.values()))}
        new = {s: ids[sig[s]] for s in table}
        if len(set(new.values())) == len(set(group.values())):
            return new
        group = new

g = classes(T)
for i in sorted(set(g.values())):
    print([s for s in T if g[s] == i])
```

Output:

```text
['a']
['b']
['c']
['d', 'f']
['e', 'g']
```

This partitioning method also finds equivalences that row matching misses.

## 3. State Assignment

Any unique codes work, but the gate count differs. Common choices: binary order, Gray, one-hot. Give the reset state the code 000.

## 4. Worked Example 2: Irregular Counter 0, 1, 3, 7, 6

Design a synchronous counter with JK flip-flops C B A going $0 \to 1 \to 3 \to 7 \to 6 \to 0$. Unused states 2, 4, 5 must go to 0 (**self-correcting**).

### State and excitation table

| Present CBA | Next CBA | JC KC | JB KB | JA KA |
|:---:|:---:|:---:|:---:|:---:|
| 000 | 001 | 0X | 0X | 1X |
| 001 | 011 | 0X | 1X | X0 |
| 010 | 000 | 0X | X1 | 0X |
| 011 | 111 | 1X | X0 | X0 |
| 100 | 000 | X1 | 0X | 0X |
| 101 | 000 | X1 | 0X | X1 |
| 110 | 000 | X1 | X1 | 0X |
| 111 | 110 | X0 | X0 | X1 |

### K-maps (rows C, columns BA)

**JC**

| C / BA | 00 | 01 | 11 | 10 |
|:---:|:---:|:---:|:---:|:---:|
| **0** | 0 | 0 | 1 | 0 |
| **1** | X | X | X | X |

**KC**

| C / BA | 00 | 01 | 11 | 10 |
|:---:|:---:|:---:|:---:|:---:|
| **0** | X | X | X | X |
| **1** | 1 | 1 | 0 | 1 |

**JB**

| C / BA | 00 | 01 | 11 | 10 |
|:---:|:---:|:---:|:---:|:---:|
| **0** | 0 | 1 | X | X |
| **1** | 0 | 0 | X | X |

**KB**

| C / BA | 00 | 01 | 11 | 10 |
|:---:|:---:|:---:|:---:|:---:|
| **0** | X | X | 0 | 1 |
| **1** | X | X | 0 | 1 |

**JA**

| C / BA | 00 | 01 | 11 | 10 |
|:---:|:---:|:---:|:---:|:---:|
| **0** | 1 | X | X | 0 |
| **1** | 0 | X | X | 0 |

**KA**

| C / BA | 00 | 01 | 11 | 10 |
|:---:|:---:|:---:|:---:|:---:|
| **0** | X | 0 | 0 | X |
| **1** | X | 1 | 1 | X |

### Result

| Flip-flop | J | K |
|:---:|:---:|:---:|
| C | `BA` | `B' + A'` |
| B | `C'A` | `A'` |
| A | `C'B'` | `C` |

```text
JC = A.B            KC = A' + B'
JB = A.C'           KB = A'
JA = B'.C'          KA = C
```

### Simulate all 8 states

```python
def jk(q, j, k):
    return j & (1 - q) | (1 - k) & q

def step(s):
    c, b, a = s >> 2 & 1, s >> 1 & 1, s & 1
    nc = jk(c, a & b, 1 - (a & b))
    nb = jk(b, a & (1 - c), 1 - a)
    na = jk(a, (1 - b) & (1 - c), c)
    return nc * 4 + nb * 2 + na

for s in range(8):
    print(f"{s:03b} -> {step(s):03b}")
s, run = 0, []
for _ in range(11):
    run.append(s)
    s = step(s)
print("from reset:", *run)
```

Output:

```text
000 -> 001
001 -> 011
010 -> 000
011 -> 111
100 -> 000
101 -> 000
110 -> 000
111 -> 110
from reset: 0 1 3 7 6 0 1 3 7 6 0
```

## 5. What If Unused States Were Dont Cares?

Treating 2, 4 and 5 as don't cares gives cheaper logic:

| Flip-flop | J | K |
|:---:|:---:|:---:|
| C | `B` | `A'` |
| B | `A` | `A'` |
| A | `C'` | `C` |

Then: 010 goes to 101, 100 goes to 000, 101 goes to 110 (binary CBA). Every unused state still reaches the main loop, so it is **self-starting**, but it does not go straight to 0.

| Choice | Logic | Behaviour after noise |
| :--- | :--- | :--- |
| Dont cares | Cheapest | Must be checked, may lock up |
| Force to a known state | Slightly more | Recovers in one clock |

> [!CAUTION]
> After using dont cares always trace each unused state. A closed loop among unused states is called **lock-out**.

## Common Mistakes

- Using the characteristic table where the excitation table is needed.
- Forgetting unused states.
- Ordering K-map columns 00, 01, 10, 11.
- Reducing states that have equal outputs but non-equivalent next states.

## Exam notes

**Memorise:** the design flow, the JK excitation pattern, definition of equivalent states and lock-out.

**Likely questions**

- *What is a self-correcting counter?* One that returns to the valid sequence from any unused state.
- *Why reduce states?* Fewer flip-flops and gates.
- *Flip-flops for 5 states?* 3, leaving 3 unused codes.
