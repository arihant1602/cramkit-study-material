---
title: "Monte Carlo Methods"
summary: "Learning values from complete episodes, first visit and every visit estimates, incremental updates, control and importance sampling."
---

# Monte Carlo (MC) Methods

**Monte Carlo** methods estimate values by **averaging the returns actually observed** in complete episodes. No model and no bootstrapping.

---

## 1. Prediction

For each state visited in an episode, compute the return $G_t$ that followed.

| Variant | Which visits count |
| :--- | :--- |
| **First-visit MC** | Only the first time the state appears in an episode |
| **Every-visit MC** | Every appearance |

$V(s)$ = average of the collected returns.

**Compute returns backwards:** set $G = 0$, then for $t$ from the last step to the first, $G = r_{t+1} + \gamma G$.

**Incremental form:**

$$V(s) \leftarrow V(s) + \frac{1}{N(s)}\big(G - V(s)\big)$$

A constant $\alpha$ in place of $1/N$ forgets old episodes, useful when things change.

---

## 2. Worked Example 1

$\gamma = 0.9$. Episode 1 visits A, B, A, B with rewards 0, 0, 0, 10. Episode 2 visits B, A with rewards -1, 2.

| Episode 1 step | State | $r$ | $G$ |
| :-: | :-: | :-: | :--- |
| 4 | B | 10 | 10 |
| 3 | A | 0 | 9 |
| 2 | B | 0 | 8.1 |
| 1 | A | 0 | 7.29 |

Episode 2: at A, $G = 2$; at B, $G = -1 + 0.9 \times 2 = 0.8$.

- **First-visit:** $V(A) = (7.29 + 2)/2 = 4.645$, $V(B) = (8.1 + 0.8)/2 = 4.45$.
- **Every-visit:** $V(A) = (9 + 7.29 + 2)/3 = 6.097$, $V(B) = (10 + 8.1 + 0.8)/3 = 6.3$.

```python
gamma = 0.9
episodes = [[('A', 0), ('B', 0), ('A', 0), ('B', 10)],
            [('B', -1), ('A', 2)]]
def mc(first_visit):
    ret = {}
    for ep in episodes:
        G, out = 0.0, []
        for t in range(len(ep) - 1, -1, -1):       # work backwards
            s, r = ep[t]
            G = r + gamma * G
            if not first_visit or s not in [x for x, _ in ep[:t]]:
                out.append((s, round(G, 4)))
        for s, g in out:
            ret.setdefault(s, []).append(g)
    return {s: (v, round(sum(v) / len(v), 4)) for s, v in sorted(ret.items())}
print("first-visit:", mc(True))
print("every-visit:", mc(False))
```

Output:

```text
first-visit: {'A': ([7.29, 2.0], 4.645), 'B': ([8.1, 0.8], 4.45)}
every-visit: {'A': ([9.0, 7.29, 2.0], 6.0967), 'B': ([10.0, 8.1, 0.8], 6.3)}
```

## 3. Worked Example 2: Incremental Averaging

Returns for a state arrive as 4, 8, 3.

| $N$ | $G$ | $V$ |
| :-: | :-: | :--- |
| 1 | 4 | 4 |
| 2 | 8 | $4 + (8-4)/2 = 6$ |
| 3 | 3 | $6 + (3-6)/3 = 5$ |

The result equals the plain mean $15/3 = 5$.

---

## 4. Monte Carlo Control

Alternate **evaluation** (estimate $Q$ from returns) and **improvement** (make the policy $\varepsilon$-greedy on $Q$).

1. Generate an episode with the current policy.
2. Compute returns backwards.
3. Update $Q(s,a)$ averages.
4. The policy is $\varepsilon$-greedy with respect to the new $Q$.

In the cliff maze (Q-learning topic) every-visit MC control reached a mean reward of 6.3 over the last 500 episodes, after a very poor start of -114.9 over the first 100. Episodes cut off at 200 steps give truncated returns there, which is an approximation.

## 5. Off-Policy MC and Importance Sampling

To evaluate target policy $\pi$ from episodes of behaviour policy $b$, weight each return by:

$$\rho = \prod_{k=t}^{T-1}\frac{\pi(a_k\mid s_k)}{b(a_k\mid s_k)}$$

**Worked:** two steps, $\pi$ takes each chosen action with probability 1, $b$ with probability 0.5: $\rho = 4$. If $\pi$ would never take an action, $\rho = 0$. The variance of $\rho$ can be very large.

## 6. Properties

| Strength | Weakness |
| :--- | :--- |
| Unbiased (first-visit) | High variance |
| No Markov assumption needed for the average | Only episodic tasks |
| Can focus on states of interest | Must wait for the episode to end |

## Worked Example 3: One Control Step

In state $s$ there are two actions. The observed returns are:

| Action | Returns | $Q(s,a)$ |
| :--- | :--- | :-: |
| Left | 2, 4 | 3 |
| Right | 6, 1, 8 | 5 |

1. **Evaluate:** average the returns for each action.
2. **Improve:** with $\varepsilon = 0.2$ and two actions, Right gets $0.8 + 0.1 = 0.9$, Left gets 0.1.
3. The expected return of the new policy from $s$ is $0.9(5) + 0.1(3) = 4.8$.
4. A new episode takes Left and returns 11. Then $Q(s,L) = 3 + (11 - 3)/3 = 5.667$, and the greedy action **changes to Left**.

One lucky episode can change the policy, which shows why MC has high variance and why exploration must continue.

---

## 7. Common Mistakes

- Computing returns forwards and forgetting later rewards.
- Counting repeat visits in first-visit MC.
- Scanning backwards and recording the **last** visit as the first.
- Using MC on a task that never terminates.

## Exam notes

**Memorise** first-visit versus every-visit, backward return, incremental mean.

**Likely questions**

1. **Compute V from episodes.** Returns backwards, then average.
2. **MC versus TD?** Full return versus bootstrapped one-step target.
3. **Why $\varepsilon$-soft policies in MC control?** To keep visiting all actions.
4. **What is importance sampling?** Reweighting returns from another policy.
