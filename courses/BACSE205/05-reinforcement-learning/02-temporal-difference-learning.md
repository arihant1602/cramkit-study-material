---
title: "Temporal Difference Learning"
summary: "Model free value prediction by bootstrapping, the TD error, TD zero, n step and eligibility ideas, and comparison with Monte Carlo."
---

# Temporal Difference (TD) Learning

**TD learning** estimates values from experience **without a model**, updating after **every step** using the current estimate of the next state. Using an estimate to update an estimate is called **bootstrapping**.

---

## 1. TD(0) Update

$$V(s_t) \leftarrow V(s_t) + \alpha\,\delta_t, \qquad \delta_t = r_{t+1} + \gamma V(s_{t+1}) - V(s_t)$$

| Term | Name |
| :--- | :--- |
| $r_{t+1} + \gamma V(s_{t+1})$ | TD target |
| $\delta_t$ | TD error: how surprising the step was |
| $\alpha$ | Step size |

For a terminal $s_{t+1}$, $V = 0$.

### Algorithm (prediction for a policy)

1. Initialise $V$ arbitrarily; terminal values 0.
2. In each episode, take an action from $\pi$, observe $r$ and $s'$.
3. Update $V(s)$; set $s \leftarrow s'$.

---

## 2. Worked Example 1: A Two Step Chain

A leads to B (reward 0), B leads to the end (reward 1). $\alpha = 0.5$, $\gamma = 0.9$, all values start at 0.

| Episode | Step | $\delta$ | New value |
| :-: | :-: | :--- | :--- |
| 1 | A to B | $0 + 0.9(0) - 0 = 0$ | $V(A) = 0$ |
| 1 | B to end | $1 - 0 = 1$ | $V(B) = 0.5$ |
| 2 | A to B | $0.9(0.5) - 0 = 0.45$ | $V(A) = 0.225$ |
| 2 | B to end | $0.5$ | $V(B) = 0.75$ |
| 3 | A to B | $0.9(0.75) - 0.225 = 0.45$ | $V(A) = 0.45$ |
| 3 | B to end | $0.25$ | $V(B) = 0.875$ |

The reward flows backwards one state per episode. True values are $V(B) = 1$, $V(A) = 0.9$.

## 3. Worked Example 2: Random Walk

States A to E, start at C, move left or right with equal chance. Reward 1 only on leaving at the right. True values are 1/6, 2/6, 3/6, 4/6, 5/6. The code first runs the chain above, then the walk.

```python
import numpy as np
alpha, gamma = 0.5, 0.9
V = {'A': 0.0, 'B': 0.0, 'T': 0.0}
episode = [('A', 0, 'B'), ('B', 1, 'T')]
for ep in (1, 2, 3):
    for s, r, s2 in episode:
        delta = r + gamma * V[s2] - V[s]
        V[s] += alpha * delta
        print(f"episode {ep}: {s}->{s2} r={r} delta={delta:.4f} V({s})={V[s]:.4f}")

# random walk A..E, start in C, reward 1 only on exiting right; true V = 1/6 .. 5/6
true = np.arange(1, 6) / 6
rng = np.random.default_rng(0)
def walk():
    s, path = 3, []
    while 0 < s < 6:
        s2 = s + rng.choice((-1, 1))
        path.append((s, int(s2 == 6), s2)); s = s2
    return path
td, mc = np.r_[0, np.full(5, 0.5), 0], np.r_[0, np.full(5, 0.5), 0]
for ep in range(1, 101):
    p = walk()
    for s, r, s2 in p:
        td[s] += 0.1 * (r + td[s2] - td[s])
    G = p[-1][1]                                   # every-visit MC, gamma = 1
    for s, _, _ in p:
        mc[s] += 0.02 * (G - mc[s])
    if ep in (10, 100):
        for name, v in (("TD(0)", td), ("MC   ", mc)):
            print(f"after {ep:3d} episodes {name} {np.round(v[1:6], 2).tolist()} RMS={np.sqrt(np.mean((v[1:6]-true)**2)):.3f}")
```

Output:

```text
episode 1: A->B r=0 delta=0.0000 V(A)=0.0000
episode 1: B->T r=1 delta=1.0000 V(B)=0.5000
episode 2: A->B r=0 delta=0.4500 V(A)=0.2250
episode 2: B->T r=1 delta=0.5000 V(B)=0.7500
episode 3: A->B r=0 delta=0.4500 V(A)=0.4500
episode 3: B->T r=1 delta=0.2500 V(B)=0.8750
after  10 episodes TD(0) [0.35, 0.46, 0.52, 0.57, 0.7] RMS=0.124
after  10 episodes MC    [0.46, 0.46, 0.5, 0.55, 0.56] RMS=0.194
after 100 episodes TD(0) [0.22, 0.4, 0.58, 0.76, 0.91] RMS=0.075
after 100 episodes MC    [0.3, 0.37, 0.49, 0.66, 0.83] RMS=0.063
```

Both approach the true values. Which is more accurate at a given point depends on the step sizes chosen (here 0.1 for TD, 0.02 for Monte Carlo), so do not treat one run as a general ranking.

---

## 4. TD, Monte Carlo and Dynamic Programming

| | DP | Monte Carlo | TD(0) |
| :--- | :--- | :--- | :--- |
| Needs a model | Yes | No | No |
| Bootstraps | Yes | No | Yes |
| Updates | By sweeps | At episode end | Every step |
| Continuing tasks | Yes | No | Yes |
| Bias | From initial estimates | Unbiased (first-visit) | Biased by estimates |
| Variance | None from sampling | High | Lower |

## 5. Between TD and Monte Carlo

**n-step return:**

$$G_t^{(n)} = r_{t+1} + \dots + \gamma^{n-1}r_{t+n} + \gamma^nV(s_{t+n})$$

$n = 1$ is TD(0); $n$ to the end of the episode is Monte Carlo. **TD($\lambda$)** averages all n-step returns with weights $(1-\lambda)\lambda^{n-1}$, implemented with **eligibility traces**.

**Control** methods apply the same idea to $Q(s,a)$: SARSA (on-policy) and Q-learning (off-policy), in the next two topics.

**Convergence:** for a fixed policy, tabular TD(0) converges if every state is visited often and $\sum\alpha_t = \infty$, $\sum\alpha_t^2 < \infty$.

## 6. Common Mistakes

- Using the value of a terminal state other than 0.
- Using the already updated value of a different step in the wrong order.
- Writing $\delta = V(s) - target$: the sign then pushes the wrong way.
- Calling TD(0) a control method; by itself it evaluates a policy.

## Exam notes

**Memorise** the update, TD error, comparison with MC.

**Likely questions**

1. **What is bootstrapping?** Updating from estimated values.
2. **Apply TD(0) to an episode.** Compute $\delta$ then update, step by step.
3. **Advantage over Monte Carlo?** Online, lower variance, works without episode ends.
4. **What is $\delta = 0$?** The outcome matched the expectation exactly.
