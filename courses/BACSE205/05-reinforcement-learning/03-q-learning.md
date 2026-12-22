---
title: "Q Learning"
summary: "Off policy temporal difference control, the update rule, hand worked episodes, a maze experiment and learning curves."
---

# Q-Learning

**Q-learning** learns the **optimal action values** $Q^*(s,a)$ directly from experience. Once known, the best policy is simply to pick the action with the largest $Q$.

---

## 1. Update Rule

$$Q(s,a) \leftarrow Q(s,a) + \alpha\Big[r + \gamma \max_{a'}Q(s',a') - Q(s,a)\Big]$$

It is **off-policy**: the target uses the **best** next action, whatever the agent actually does next.

### Algorithm

1. Set $Q = 0$ for all state-action pairs.
2. For each episode, start in $s$.
3. Choose $a$ with $\varepsilon$-greedy; observe $r, s'$.
4. Update $Q(s,a)$; set $s \leftarrow s'$.
5. Repeat until terminal.

**Tie rule used here:** random among equal values in the maze code.

---

## 2. Worked Example 1: Three State Chain

States 1, 2, 3 and goal 4. Moving right gives -1, or +10 on reaching the goal. $\alpha = 0.5$, $\gamma = 0.9$. To keep the trace repeatable the agent always moves right.

**Episode 2, state 2:** $Q(2,R) = -0.5$, $\max Q(3,\cdot) = 5$, target $= -1 + 0.9 \times 5 = 3.5$, new value $= -0.5 + 0.5(4) = 1.5$.

```python
alpha, gamma = 0.5, 0.9
acts = ('left', 'right')
Q = {(s, a): 0.0 for s in (1, 2, 3) for a in acts}

def step(s, a):
    s2 = s + 1 if a == 'right' else max(1, s - 1)
    return s2, (10 if s2 == 4 else -1)

def best(s):
    return 0.0 if s == 4 else max(Q[s, a] for a in acts)

for ep in (1, 2, 3):
    s = 1
    print(f"episode {ep}")
    while s != 4:
        a = 'right'                       # fixed behaviour so the trace is repeatable
        s2, r = step(s, a)
        target = r + gamma * best(s2)
        old = Q[s, a]
        Q[s, a] += alpha * (target - old)
        print(f"  Q({s},{a}) = {old:.4f} + 0.5*({target:.4f} - {old:.4f}) = {Q[s, a]:.4f}")
        s = s2
```

Output:

```text
episode 1
  Q(1,right) = 0.0000 + 0.5*(-1.0000 - 0.0000) = -0.5000
  Q(2,right) = 0.0000 + 0.5*(-1.0000 - 0.0000) = -0.5000
  Q(3,right) = 0.0000 + 0.5*(10.0000 - 0.0000) = 5.0000
episode 2
  Q(1,right) = -0.5000 + 0.5*(-1.0000 - -0.5000) = -0.7500
  Q(2,right) = -0.5000 + 0.5*(3.5000 - -0.5000) = 1.5000
  Q(3,right) = 5.0000 + 0.5*(10.0000 - 5.0000) = 7.5000
episode 3
  Q(1,right) = -0.7500 + 0.5*(0.3500 - -0.7500) = -0.2000
  Q(2,right) = 1.5000 + 0.5*(5.7500 - 1.5000) = 3.6250
  Q(3,right) = 7.5000 + 0.5*(10.0000 - 7.5000) = 8.7500
```

The optimal values are $Q^*(3,R) = 10$, $Q^*(2,R) = 8$, $Q^*(1,R) = 6.2$; the estimates are moving towards them.

---

## 3. Worked Example 2: Maze With a Cliff

4 by 6 grid. Start bottom left, goal bottom right (+20). The four cells between are a cliff (-50 and back to start). Each move costs -1. $\gamma = 0.95$, $\alpha = 0.2$, $\varepsilon = 0.1$, 2000 episodes, 5 seeds, at most 200 steps each. The agent is **not told** the rules.

One program trains **Q-learning, SARSA and Monte Carlo** so they can be compared. Arrows show the greedy path; `.` cells are not on it.

```python
import numpy as np
# 4x6 grid. S start, G goal (+20), bottom cliff C (-50, back to start), every move -1
R, C = 4, 6
start, goal = (3, 0), (3, 5)
cliff = {(3, c) for c in range(1, 5)}
moves = [(-1, 0), (0, 1), (1, 0), (0, -1)]          # up right down left
arrow = '^>v<'
gamma, alpha, eps, EPISODES = 0.95, 0.2, 0.1, 2000

def step(s, a):
    n = (min(max(s[0] + moves[a][0], 0), R - 1), min(max(s[1] + moves[a][1], 0), C - 1))
    if n in cliff:
        return start, -50, False
    return (n, 20, True) if n == goal else (n, -1, False)

def policy(Q, s, rng):
    if rng.random() < eps:
        return int(rng.integers(4))
    return int(rng.choice(np.flatnonzero(Q[s] == Q[s].max())))   # random tie break

def train(kind, seed):
    rng = np.random.default_rng(seed)
    Q, N, hist = np.zeros((R, C, 4)), np.zeros((R, C, 4)), []
    for _ in range(EPISODES):
        s, a, traj, total = start, policy(Q, start, rng), [], 0
        for _ in range(200):
            s2, r, done = step(s, a); total += r
            a2 = policy(Q, s2, rng)
            if kind == 'Q-learning':
                Q[s][a] += alpha * (r + gamma * (0 if done else Q[s2].max()) - Q[s][a])
            elif kind == 'SARSA':
                Q[s][a] += alpha * (r + gamma * (0 if done else Q[s2][a2]) - Q[s][a])
            traj.append((s, a, r)); s, a = s2, a2
            if done:
                break
        if kind == 'Monte Carlo':                    # every-visit, sample average
            G = 0
            for st, ac, r in reversed(traj):
                G = r + gamma * G
                N[st][ac] += 1
                Q[st][ac] += (G - Q[st][ac]) / N[st][ac]
        hist.append(total)
    return Q, np.array(hist)

def greedy(Q):
    s, seen = start, 0
    path = {}
    while s != goal and seen < 30:
        a = int(Q[s].argmax()); path[s] = arrow[a]
        s, _, _ = step(s, a); seen += 1
    grid = []
    for r in range(R):
        grid.append(' '.join('G' if (r, c) == goal else path.get((r, c), 'C' if (r, c) in cliff else '.') for c in range(C)))
    return grid, seen, s == goal

for kind in ('Q-learning', 'SARSA', 'Monte Carlo'):
    runs = [train(kind, sd) for sd in range(5)]
    H = np.mean([h for _, h in runs], axis=0)
    print(f"{kind}: mean episode reward, episodes 1-100: {H[:100].mean():.1f}, "
          f"last 500: {H[-500:].mean():.1f}")
    print("   mean reward per 250 episodes:", [round(float(v), 1) for v in H.reshape(8, 250).mean(1)])
    grid, n, ok = greedy(runs[0][0])
    print(f"   greedy policy of seed 0 ({'reaches goal in %d moves' % n if ok else 'does not reach goal'})")
    for row in grid:
        print("     " + row)
```

Output:

```text
Q-learning: mean episode reward, episodes 1-100: -1.3, last 500: 6.0
   mean reward per 250 episodes: [2.5, 5.0, 5.0, 6.3, 5.9, 4.6, 6.7, 5.3]
   greedy policy of seed 0 (reaches goal in 7 moves)
     . . . . . .
     . . . . . .
     > > > > > v
     ^ C C C C G
SARSA: mean episode reward, episodes 1-100: -2.3, last 500: 8.8
   mean reward per 250 episodes: [3.0, 9.2, 8.6, 9.1, 9.0, 9.0, 8.7, 8.9]
   greedy policy of seed 0 (reaches goal in 9 moves)
     . . . . . .
     > > > > > v
     ^ . . . . v
     ^ C C C C G
Monte Carlo: mean episode reward, episodes 1-100: -114.9, last 500: 6.3
   mean reward per 250 episodes: [-66.2, -5.3, 6.0, 6.1, 5.7, 6.8, 6.0, 6.5]
   greedy policy of seed 0 (reaches goal in 11 moves)
     > > > v . .
     ^ . . > > v
     ^ . . . . v
     ^ C C C C G
```

```mermaid
xychart-beta
    title "SARSA mean episode reward per block of 250 episodes"
    x-axis [1, 2, 3, 4, 5, 6, 7, 8]
    y-axis "reward" 0 --> 10
    line [3.0, 9.2, 8.6, 9.1, 9.0, 9.0, 8.7, 8.9]
```

| Method | Greedy path | Online reward, last 500 |
| :--- | :--- | :---: |
| Q-learning | 7 moves, along the cliff edge | 6.0 |
| SARSA | 9 moves, one row higher | 8.8 |
| Monte Carlo | 11 moves | 6.3 |

- Q-learning finds the **shortest** path, but while still exploring it sometimes falls off, so its earnings during training are lower.
- SARSA learns the **safer** path that accounts for its own random moves.
- Monte Carlo starts very badly (-114.9 in the first 100 episodes) because it learns only when an episode ends.

---

## 4. Measuring an RL Agent

| Metric | Meaning |
| :--- | :--- |
| Cumulative reward | Total reward collected over training |
| Average episode return | Mean over recent episodes |
| Learning curve | Return against episodes, averaged over seeds |
| Greedy evaluation | Return with exploration switched off |

## 5. Convergence and Extensions

Tabular Q-learning converges to $Q^*$ if every pair is visited infinitely often and the step sizes satisfy $\sum\alpha = \infty$, $\sum\alpha^2 < \infty$. A constant $\alpha$, as above, keeps some jitter.

- **Maximisation bias:** the max of noisy estimates is too high. **Double Q-learning** uses one table to choose and another to evaluate.
- **Large state spaces:** replace the table by a neural network (**DQN**), with a replay buffer and a target network. A tabular method needs no TensorFlow or PyTorch; DQN would.

## 6. Common Mistakes

- Using the action actually taken next in the target (that is SARSA).
- Bootstrapping from a terminal state.
- Judging the policy by exploratory training reward only.
- Setting $\varepsilon = 0$ from the start.

## Exam notes

**Memorise** the update with the max, off-policy nature.

**Likely questions**

1. **Why is Q-learning off-policy?** Its target follows the greedy policy, not the behaviour policy.
2. **Update a Q table.** Target first, then move by $\alpha$.
3. **Role of $\alpha$, $\gamma$, $\varepsilon$?** Step size, discount, exploration.
4. **What is DQN?** Q-learning with a neural network approximator.
