---
title: "Viterbi Decoding for HMM"
summary: "The Viterbi recurrence with backpointers, two fully worked trellises and the forward comparison."
---

# Viterbi Decoding for HMM

## The idea in plain language

Instead of listing every tag sequence, move left to right. For each tag at each word, keep only the **best** way of getting there. Remember where it came from, then trace back.

## The algorithm

Let $v_t(j)$ be the probability of the best path ending in state $j$ after $t$ observations.

1. **Initialise:** $v_1(j) = \pi_j \, b_j(o_1)$
2. **Recurse:** $v_t(j) = \max_i \left[ v_{t-1}(i)\, a_{ij} \right] b_j(o_t)$, and store the best $i$ as the backpointer.
3. **Terminate:** take the largest $v_T(j)$ (times the end transition if the model has one).
4. **Backtrace:** follow backpointers to the start.

Time $O(N^2 T)$, space $O(NT)$.

## Worked example 1: from given tables

States Sun, Rain. Observations: walk, shop, clean.

| | $\pi$ | to Sun | to Rain | walk | shop | clean |
|---|---|---|---|---|---|---|
| Sun | 0.7 | 0.8 | 0.2 | 0.6 | 0.3 | 0.1 |
| Rain | 0.3 | 0.4 | 0.6 | 0.1 | 0.4 | 0.5 |

**t = 1 (walk)**

- Sun: $0.7 \times 0.6 = 0.42$
- Rain: $0.3 \times 0.1 = 0.03$

**t = 2 (shop)**

- Sun: from Sun $0.42 \times 0.8 = 0.336$, from Rain $0.03 \times 0.4 = 0.012$. Best Sun. $v = 0.336 \times 0.3 = 0.1008$
- Rain: from Sun $0.42 \times 0.2 = 0.084$, from Rain $0.03 \times 0.6 = 0.018$. Best Sun. $v = 0.084 \times 0.4 = 0.0336$

**t = 3 (clean)**

- Sun: from Sun $0.1008 \times 0.8 = 0.08064$, from Rain $0.0336 \times 0.4 = 0.01344$. Best Sun. $v = 0.008064$
- Rain: from Sun $0.1008 \times 0.2 = 0.02016$, from Rain $0.0336 \times 0.6 = 0.02016$. A tie; keep Sun. $v = 0.02016 \times 0.5 = 0.01008$

| | walk | shop | clean |
|---|---|---|---|
| Sun | 0.42 | 0.1008 (Sun) | 0.008064 (Sun) |
| Rain | 0.03 | 0.0336 (Sun) | **0.01008** (Sun) |

Backtrace from Rain: **Sun, Sun, Rain**, probability 0.01008.

## Worked example 2: POS tagging

Use the tables learned from the five-sentence corpus:

- $P(N \mid \text{<s>}) = 0.6$, $P(D \mid \text{<s>}) = 0.4$
- $P(M \mid N) = 4/6$, $P(V \mid N) = 1/6$, $P(N \mid D) = 1$, $P(V \mid M) = 1$, $P(\text{</s>} \mid V) = 0.8$
- $P(the \mid D) = 1$, $P(can \mid N) = 1/3$, $P(can \mid M) = 3/4$, $P(rust \mid V) = 1/5$

Sentence: **the can can rust**. Only non-zero cells are shown.

| Word | Cell | Computation | Value | Backpointer |
|---|---|---|---|---|
| the | D | $0.4 \times 1$ | 0.4 | start |
| can | N | $0.4 \times 1 \times 1/3$ | 0.13333 | D |
| can | M | no transition D to M | 0 | |
| can | M | $0.13333 \times 4/6 \times 3/4$ | 0.06667 | N |
| can | N | no transition N to N | 0 | |
| rust | V | $0.06667 \times 1 \times 1/5$ | 0.013333 | M |
| end | | $0.013333 \times 0.8$ | **0.010667** | V |

Backtrace: **D N M V**, so `the/D can/N can/M rust/V`.

## Viterbi versus forward

The **forward algorithm** replaces max with sum and gives the total probability of the observations.

For example 1:

| | walk | shop | clean |
|---|---|---|---|
| Sun | 0.42 | 0.1044 | 0.009984 |
| Rain | 0.03 | 0.0408 | 0.022680 |

$P(O) = 0.009984 + 0.022680 = 0.032664$. The best single path (0.01008) is only part of this total.

## Code

```python
S = ["Sun", "Rain"]
pi = {"Sun": 0.7, "Rain": 0.3}
A = {"Sun": {"Sun": 0.8, "Rain": 0.2}, "Rain": {"Sun": 0.4, "Rain": 0.6}}
B = {"Sun": {"walk": 0.6, "shop": 0.3, "clean": 0.1},
     "Rain": {"walk": 0.1, "shop": 0.4, "clean": 0.5}}

def viterbi(obs):
    V = {s: (pi[s] * B[s][obs[0]], [s]) for s in S}
    for o in obs[1:]:
        V = {j: max((V[i][0] * A[i][j] * B[j][o], V[i][1] + [j]) for i in S)
             for j in S}
    return max(V.values())

p, path = viterbi(["walk", "shop", "clean"])
print(round(p, 5), path)
```

Output:

```text
0.01008 ['Sun', 'Sun', 'Rain']
```

## Practical note

Products of many small numbers underflow. Real code adds log probabilities: $\log v_t(j) = \max_i [\log v_{t-1}(i) + \log a_{ij}] + \log b_j(o_t)$.

## Common mistakes

- Picking the best tag at each word independently. The path ending in the largest final cell need not pass through the largest earlier cells: in example 1 the middle state is Sun although the final state is Rain.
- Summing instead of taking the maximum.
- Not storing backpointers.

## Exam notes

**Memorise**

- Initialise, recurse, terminate, backtrace.
- Complexity $O(N^2 T)$.

**Likely questions**

1. *Run Viterbi on a three word sentence.* Draw the trellis, show each maximum, circle the backtraced path.
2. *Viterbi versus forward?* Max and best path versus sum and total likelihood.
3. *Why not try all sequences?* $N^T$ grows exponentially.
