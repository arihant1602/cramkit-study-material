---
title: "Decision Trees and ID3"
summary: "Tree structure, entropy and information gain, the ID3 algorithm worked fully on the play tennis data, gain ratio and pruning."
---

# Decision Trees and ID3

A **decision tree** classifies by asking a sequence of questions. Internal nodes test an attribute, branches are outcomes, leaves give the class.

**ID3** builds the tree greedily, top down, choosing at each node the attribute with the highest **information gain**.

---

## 1. Entropy and Gain

$$H(S) = -\sum_c p_c \log_2 p_c$$

| Class mix | Entropy |
| :--- | :---: |
| All one class | 0 |
| 50 and 50 | 1 |
| 9 and 5 | 0.940 |

$$Gain(S, A) = H(S) - \sum_{v \in A} \frac{\lvert S_v\rvert}{\lvert S\rvert} H(S_v)$$

## 2. Algorithm

1. If all examples have one class, return a leaf.
2. If no attributes are left, return the majority class.
3. Pick the attribute with the largest gain (tie: first in column order).
4. Make a branch for each value and recurse on its subset, without that attribute.
5. An empty branch becomes a leaf with the parent's majority class.

---

## 3. Worked Example 1: Play Tennis

The standard data set from Mitchell's textbook, 14 days.

| Day | Outlook | Temp | Humidity | Wind | Play |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | Sunny | Hot | High | Weak | No |
| 2 | Sunny | Hot | High | Strong | No |
| 3 | Overcast | Hot | High | Weak | Yes |
| 4 | Rain | Mild | High | Weak | Yes |
| 5 | Rain | Cool | Normal | Weak | Yes |
| 6 | Rain | Cool | Normal | Strong | No |
| 7 | Overcast | Cool | Normal | Strong | Yes |
| 8 | Sunny | Mild | High | Weak | No |
| 9 | Sunny | Cool | Normal | Weak | Yes |
| 10 | Rain | Mild | Normal | Weak | Yes |
| 11 | Sunny | Mild | Normal | Strong | Yes |
| 12 | Overcast | Mild | High | Strong | Yes |
| 13 | Overcast | Hot | Normal | Weak | Yes |
| 14 | Rain | Mild | High | Strong | No |

**Root entropy:** 9 Yes, 5 No.

$$H(S) = -\tfrac{9}{14}\log_2\tfrac{9}{14} - \tfrac{5}{14}\log_2\tfrac{5}{14} = 0.940$$

**Gain of Outlook:**

| Value | Yes | No | $H$ | weight |
| :--- | :-: | :-: | :-: | :-: |
| Sunny | 2 | 3 | 0.971 | 5/14 |
| Overcast | 4 | 0 | 0 | 4/14 |
| Rain | 3 | 2 | 0.971 | 5/14 |

$$Gain = 0.940 - \left(\tfrac{5}{14}(0.971) + 0 + \tfrac{5}{14}(0.971)\right) = 0.247$$

```python
import numpy as np
from collections import Counter
# Outlook, Temp, Humidity, Wind, Play
D = """Sunny Hot High Weak No
Sunny Hot High Strong No
Overcast Hot High Weak Yes
Rain Mild High Weak Yes
Rain Cool Normal Weak Yes
Rain Cool Normal Strong No
Overcast Cool Normal Strong Yes
Sunny Mild High Weak No
Sunny Cool Normal Weak Yes
Rain Mild Normal Weak Yes
Sunny Mild Normal Strong Yes
Overcast Mild High Strong Yes
Overcast Hot Normal Weak Yes
Rain Mild High Strong No"""
rows = [r.split() for r in D.splitlines()]
ATTR = ['Outlook', 'Temp', 'Humidity', 'Wind']

def H(rs):
    n = len(rs)
    return -sum(c / n * np.log2(c / n) for c in Counter(r[-1] for r in rs).values()) + 0.0

def gain(rs, a):
    parts = {}
    for r in rs:
        parts.setdefault(r[a], []).append(r)
    rem = sum(len(p) / len(rs) * H(p) for p in parts.values())
    si = -sum(len(p) / len(rs) * np.log2(len(p) / len(rs)) for p in parts.values())
    return H(rs) - rem, si, parts

def build(rs, attrs, depth=0):
    pad = '  ' * depth
    labels = Counter(r[-1] for r in rs)
    if len(labels) == 1 or not attrs:
        print(f"{pad}-> leaf {labels.most_common(1)[0][0]} ({len(rs)} rows)")
        return
    gains = {a: gain(rs, a) for a in attrs}
    print(f"{pad}H={H(rs):.3f} " + ' '.join(f"Gain({ATTR[a]})={gains[a][0]:.3f}" for a in attrs))
    best = max(attrs, key=lambda a: gains[a][0])
    for v, p in gains[best][2].items():
        print(f"{pad}{ATTR[best]} = {v} {dict(Counter(r[-1] for r in p))}")
        build(p, [a for a in attrs if a != best], depth + 1)

yes = sum(r[-1] == 'Yes' for r in rows)
print(f"{yes} Yes, {len(rows) - yes} No")
for a in range(4):
    g, si, parts = gain(rows, a)
    detail = ', '.join(f"{v}: {dict(Counter(r[-1] for r in p))} H={H(p):.3f}" for v, p in parts.items())
    print(f"{ATTR[a]:8s} {detail}\n         gain={g:.3f} splitinfo={si:.3f} gainratio={g / si:.3f}")
print()
build(rows, [0, 1, 2, 3])
```

Output:

```text
9 Yes, 5 No
Outlook  Sunny: {'No': 3, 'Yes': 2} H=0.971, Overcast: {'Yes': 4} H=0.000, Rain: {'Yes': 3, 'No': 2} H=0.971
         gain=0.247 splitinfo=1.577 gainratio=0.156
Temp     Hot: {'No': 2, 'Yes': 2} H=1.000, Mild: {'Yes': 4, 'No': 2} H=0.918, Cool: {'Yes': 3, 'No': 1} H=0.811
         gain=0.029 splitinfo=1.557 gainratio=0.019
Humidity High: {'No': 4, 'Yes': 3} H=0.985, Normal: {'Yes': 6, 'No': 1} H=0.592
         gain=0.152 splitinfo=1.000 gainratio=0.152
Wind     Weak: {'No': 2, 'Yes': 6} H=0.811, Strong: {'No': 3, 'Yes': 3} H=1.000
         gain=0.048 splitinfo=0.985 gainratio=0.049

H=0.940 Gain(Outlook)=0.247 Gain(Temp)=0.029 Gain(Humidity)=0.152 Gain(Wind)=0.048
Outlook = Sunny {'No': 3, 'Yes': 2}
  H=0.971 Gain(Temp)=0.571 Gain(Humidity)=0.971 Gain(Wind)=0.020
  Humidity = High {'No': 3}
    -> leaf No (3 rows)
  Humidity = Normal {'Yes': 2}
    -> leaf Yes (2 rows)
Outlook = Overcast {'Yes': 4}
  -> leaf Yes (4 rows)
Outlook = Rain {'Yes': 3, 'No': 2}
  H=0.971 Gain(Temp)=0.020 Gain(Humidity)=0.020 Gain(Wind)=0.971
  Wind = Weak {'Yes': 3}
    -> leaf Yes (3 rows)
  Wind = Strong {'No': 2}
    -> leaf No (2 rows)
```

**Outlook** wins (0.247). In the Sunny branch Humidity has gain 0.971; in Rain, Wind has gain 0.971.

```mermaid
flowchart TD
    O{"Outlook"} -->|Sunny| H{"Humidity"}
    O -->|Overcast| Y1["Yes"]
    O -->|Rain| W{"Wind"}
    H -->|High| N1["No"]
    H -->|Normal| Y2["Yes"]
    W -->|Weak| Y3["Yes"]
    W -->|Strong| N2["No"]
```

## 4. Worked Example 2: Classify and Extract Rules

New day: Sunny, Cool, High, Strong. Path: Sunny, then Humidity = High, so **No**.

Rules:

- IF Outlook = Overcast THEN Yes.
- IF Outlook = Sunny AND Humidity = Normal THEN Yes.
- IF Outlook = Rain AND Wind = Weak THEN Yes.
- Otherwise No.

---

## 5. Gain Ratio

Gain favours attributes with **many values** (a day number gives gain 0.940 and useless predictions). **C4.5** divides by the split information:

$$SplitInfo = -\sum_v \frac{\lvert S_v\rvert}{\lvert S\rvert}\log_2\frac{\lvert S_v\rvert}{\lvert S\rvert}, \qquad GainRatio = \frac{Gain}{SplitInfo}$$

For Outlook: $0.247 / 1.577 = 0.156$.

| | ID3 | C4.5 |
| :--- | :--- | :--- |
| Criterion | Information gain | Gain ratio |
| Numeric attributes | No | Threshold splits |
| Missing values | No | Handled |
| Pruning | No | Yes |

## 6. Overfitting and Pruning

- **Pre-pruning:** stop by maximum depth, minimum samples or minimum gain.
- **Post-pruning:** grow fully, then replace subtrees by leaves if validation accuracy does not drop.

**Strengths:** readable, no scaling needed. **Weaknesses:** unstable under small data changes, axis-parallel boundaries, greedy (not globally optimal).

## 7. Common Mistakes

- Using unweighted child entropies.
- Using natural log: the base is 2 here.
- Re-using an attribute on the same path (for categorical ID3).
- Taking the **highest entropy** attribute rather than highest gain.

## Exam notes

**Memorise** entropy, gain, gain ratio, $0 \log 0 = 0$, and the values $H(9,5) = 0.940$, $H(3,2) = 0.971$.

**Likely questions**

1. **Build the ID3 tree.** Compute all gains, pick the largest, recurse.
2. **Why is gain biased?** Many-valued attributes create pure tiny subsets.
3. **When is entropy maximum?** Classes equally likely.
4. **What is pruning for?** To reduce overfitting.
