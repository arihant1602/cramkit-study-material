---
title: "Policy Based Methods and Proximal Policy Optimization"
summary: "Policy gradients, baselines and advantage, the PPO clipped objective, generalised advantage estimation and a robot arm experiment."
---

# Policy Based Methods and Proximal Policy Optimization (PPO)

**Policy-based** methods adjust the parameters $\theta$ of the policy $\pi_\theta(a\mid s)$ directly to increase expected return. They handle **continuous actions** naturally, where taking a max over actions is awkward.

---

## 1. Policy Gradient

$$\nabla_\theta J = E\big[\nabla_\theta \log\pi_\theta(a\mid s)\, G\big]$$

**REINFORCE:** run an episode, then push up the log probability of actions in proportion to the return that followed. High variance.

**Baseline:** subtract $V(s)$. It does not bias the gradient and reduces variance.

$$A(s,a) = Q(s,a) - V(s)$$

The **advantage** $A$ says how much better an action was than usual.

**Actor-critic:** the **actor** is the policy; the **critic** learns $V$.

## 2. The Problem PPO Solves

One large gradient step can ruin a policy, and the next data then comes from the ruined policy. PPO keeps the new policy **close** to the old one.

$$r_t(\theta) = \frac{\pi_\theta(a_t\mid s_t)}{\pi_{old}(a_t\mid s_t)}$$

$$L^{CLIP}(\theta) = E\Big[\min\big(r_tA_t,\; \text{clip}(r_t, 1-\epsilon, 1+\epsilon)A_t\big)\Big]$$

Usually $\epsilon = 0.2$. It is **maximised**.

---

## 3. Worked Example 1: The Clipped Objective

```python
import numpy as np
eps = 0.2
def clip_obj(ratio, A):
    return min(ratio * A, np.clip(ratio, 1 - eps, 1 + eps) * A)
print("ratio  advantage  unclipped  clipped-objective")
for r, A in ((1.1, 2), (1.5, 2), (0.6, 2), (1.5, -2), (0.6, -2), (0.9, -2)):
    print(f"{r:5.1f}  {A:9d}  {r*A:9.2f}  {clip_obj(r, A):9.2f}")
# GAE on a 3 step episode
gamma, lam = 0.9, 0.95
rew, V = [1.0, 0.0, 2.0], [0.5, 0.6, 0.8, 0.0]
adv, out = 0.0, []
for t in (2, 1, 0):
    d = rew[t] + gamma * V[t + 1] - V[t]
    adv = d + gamma * lam * adv
    out.append((t, d, adv))
for t, d, a in reversed(out):
    print(f"t={t}: delta={d:.4f} advantage={a:.4f}")
```

Output:

```text
ratio  advantage  unclipped  clipped-objective
  1.1          2       2.20       2.20
  1.5          2       3.00       2.40
  0.6          2       1.20       1.20
  1.5         -2      -3.00      -3.00
  0.6         -2      -1.20      -1.60
  0.9         -2      -1.80      -1.80
t=0: delta=1.0400 advantage=2.0198
t=1: delta=0.1200 advantage=1.1460
t=2: delta=1.2000 advantage=1.2000
```

| Case | Effect |
| :--- | :--- |
| $A > 0$, ratio above 1.2 | Objective capped at $1.2A$: no reward for moving further |
| $A < 0$, ratio below 0.8 | Capped at $0.8A$: no reward for moving further |
| Ratio moved the **wrong** way | Not capped, so the gradient can correct it |

Check row 4: $\min(1.5\times-2,\ 1.2\times-2) = \min(-3, -2.4) = -3$.

## 4. Generalised Advantage Estimation (GAE)

$$\delta_t = r_t + \gamma V(s_{t+1}) - V(s_t), \qquad A_t = \delta_t + \gamma\lambda A_{t+1}$$

$\lambda = 0$ gives the one-step TD error (low variance, more bias); $\lambda = 1$ gives return minus value (the opposite).

**Worked** with rewards 1, 0, 2, values 0.5, 0.6, 0.8, then 0, $\gamma = 0.9$, $\lambda = 0.95$: the second part of the output above. For example $\delta_2 = 2 - 0.8 = 1.2$ and $A_1 = 0.12 + 0.855 \times 1.2 = 1.146$.

---

## 5. PPO Algorithm

```mermaid
flowchart TD
    A["Collect trajectories with current policy"] --> B["Compute advantages with the critic"]
    B --> C["Several epochs on the same batch: maximise clipped objective"]
    C --> D["Fit critic to returns"]
    D --> A
```

The full loss in practice:

$$L = L^{CLIP} - c_1(V_\theta(s) - G)^2 + c_2\,H[\pi_\theta]$$

$H$ is an entropy bonus that keeps exploration.

## 6. Worked Example 2: A Robot Arm Reaching a Target

A two-link arm (both links of length 1) must move its tip to the point $(0.5, 1.2)$. It starts stretched out, near $(2, 0)$. Actions are continuous angle changes; reward is minus the distance. The policy is Gaussian with a linear mean, written in numpy (PyTorch and TensorFlow versions replace the hand gradient by automatic differentiation).

For a Gaussian with fixed $\sigma$: $\nabla_\mu\log\pi = (a - \mu)/\sigma^2$. The clipped gradient is zero wherever the clipped term is the smaller one.

```python
import numpy as np
# 2-joint planar arm (link length 1 each). State: joint angles. Action: angle changes.
rng = np.random.default_rng(0)
target = np.array([0.5, 1.2])
T, N, gamma, lam, clip, sigma = 25, 64, 0.95, 0.95, 0.2, 0.2

def tip(q):
    return np.stack([np.cos(q[:, 0]) + np.cos(q.sum(1)), np.sin(q[:, 0]) + np.sin(q.sum(1))], 1)

def features(q):
    e = target - tip(q)
    s = np.stack([np.sin(q[:, 0]), np.cos(q[:, 0]), np.sin(q[:, 1]), np.cos(q[:, 1])], 1)
    return np.concatenate([e, s, e * s[:, :1], e * s[:, 1:2], e * s[:, 2:3], e * s[:, 3:], np.ones((len(q), 1))], 1)

W = np.zeros((features(np.zeros((1, 2))).shape[1], 2))     # actor: mean action = features @ W
v = np.zeros(W.shape[0])                                    # critic: value = features @ v
for it in range(1, 81):
    q = rng.uniform(-0.3, 0.3, (N, 2))
    F, A_, LP, Rw = [], [], [], []
    for t in range(T):
        f = features(q); mu = f @ W
        a = mu + sigma * rng.normal(size=mu.shape)
        q = q + 0.3 * np.clip(a, -1, 1)
        F.append(f); A_.append(a)
        LP.append(-((a - mu) ** 2).sum(1) / (2 * sigma ** 2))
        Rw.append(-np.linalg.norm(target - tip(q), axis=1))
    F, A_, LP, Rw = map(np.array, (F, A_, LP, Rw))
    V = F @ v
    adv, gae = np.zeros((T, N)), np.zeros(N)
    for t in range(T - 1, -1, -1):
        nxt = V[t + 1] if t < T - 1 else 0
        gae = Rw[t] + gamma * nxt - V[t] + gamma * lam * gae
        adv[t] = gae
    ret = (adv + V).ravel()
    Ff, Af, L0 = F.reshape(-1, F.shape[2]), A_.reshape(-1, 2), LP.ravel()
    g = adv.ravel(); g = (g - g.mean()) / (g.std() + 1e-8)
    for epoch in range(8):
        mu = Ff @ W
        ratio = np.exp(-((Af - mu) ** 2).sum(1) / (2 * sigma ** 2) - L0)
        active = ((g >= 0) & (ratio < 1 + clip)) | ((g < 0) & (ratio > 1 - clip))
        grad = Ff.T @ ((active * ratio * g)[:, None] * (Af - mu) / sigma ** 2) / len(g)
        W += 0.01 * grad
    v = np.linalg.solve(Ff.T @ Ff + 1e-3 * np.eye(len(v)), Ff.T @ ret)
    if it in (1, 10, 20, 40, 80):
        print(f"iteration {it:2d}: mean episode reward {Rw.sum(0).mean():7.2f}, final distance {-Rw[-1].mean():.3f}")

q = np.zeros((1, 2))
print("trajectory of the trained mean policy (tip position):")
for t in range(T + 1):
    if t % 5 == 0:
        p = tip(q)[0]
        print(f"  step {t:2d}: ({p[0]:5.2f}, {p[1]:5.2f})  distance {np.linalg.norm(target - p):.3f}")
    q = q + 0.3 * np.clip(features(q) @ W, -1, 1)
```

Output:

```text
iteration  1: mean episode reward  -47.60, final distance 1.918
iteration 10: mean episode reward  -17.68, final distance 0.405
iteration 20: mean episode reward   -9.13, final distance 0.249
iteration 40: mean episode reward   -5.77, final distance 0.107
iteration 80: mean episode reward   -5.23, final distance 0.100
trajectory of the trained mean policy (tip position):
  step  0: ( 2.00,  0.00)  distance 1.921
  step  5: ( 0.54,  1.39)  distance 0.199
  step 10: ( 0.50,  1.19)  distance 0.009
  step 15: ( 0.50,  1.18)  distance 0.022
  step 20: ( 0.50,  1.18)  distance 0.022
  step 25: ( 0.50,  1.18)  distance 0.022
```

```mermaid
xychart-beta
    title "PPO mean episode reward"
    x-axis "iteration" [1, 10, 20, 40, 80]
    y-axis "reward" -50 --> 0
    line [-47.60, -17.68, -9.13, -5.77, -5.23]
```

- Reward rises from -47.6 to -5.2 and the tip reaches the target within about 10 steps.
- The noise-free final policy leaves a small steady error of 0.022. The training distance (0.100) is larger because actions are sampled with noise.

---

## 7. Comparison

| | Value-based (Q-learning) | PPO |
| :--- | :--- | :--- |
| Learns | $Q$ | Policy and $V$ |
| Continuous actions | Awkward | Natural |
| On or off policy | Off | On (data is thrown away after the update) |
| Stability | Can diverge with approximation | Fairly robust |

**TRPO** enforces a KL divergence limit with a harder optimisation; PPO's clipping is the simpler substitute.

## 8. Common Mistakes

- Using $\max$ instead of $\min$ in the objective.
- Updating $\pi_{old}$ during the inner epochs.
- Clipping the advantage rather than the ratio.
- Thinking the ratio is forced to stay inside the range. Clipping only removes the incentive.
- Running gradient **descent** on $L^{CLIP}$ without a minus sign.

## Exam notes

**Memorise** the ratio, clipped objective, advantage, GAE.

**Likely questions**

1. **Why clip?** To stop destructively large policy updates.
2. **Compute the objective for r = 1.5, A = 2, eps = 0.2.** $\min(3, 2.4) = 2.4$.
3. **Policy-based versus value-based?** Direct policy optimisation versus choosing by learned values.
4. **Why subtract a baseline?** Lower variance without bias.
