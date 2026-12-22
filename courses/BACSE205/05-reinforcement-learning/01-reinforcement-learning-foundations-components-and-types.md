---
title: "Reinforcement Learning Foundations, Components and Types"
summary: "The agent environment loop, Markov decision processes, returns, value functions, Bellman equations, exploration and the types of RL methods."
---

# Reinforcement Learning Foundations, Components and Types

In **reinforcement learning (RL)** an agent learns what to do by **acting** and receiving **rewards**. Nobody tells it the correct action; it must discover which behaviour earns the most reward over time.

```mermaid
flowchart LR
    AG["Agent"] -->|"action a_t"| EN["Environment"]
    EN -->|"reward r and next state s"| AG
```

| | Supervised | Unsupervised | Reinforcement |
| :--- | :--- | :--- | :--- |
| Feedback | Correct answer | None | Reward, often delayed |
| Data | Fixed set | Fixed set | Produced by the agent's own actions |
| Goal | Predict | Find structure | Maximise return |

---

## 1. Components

| Component | Meaning | Maze example |
| :--- | :--- | :--- |
| **State** $s$ | The situation | Cell the robot is in |
| **Action** $a$ | A choice | Up, down, left, right |
| **Reward** $r$ | Immediate numeric feedback | -1 per step, +20 at the goal |
| **Policy** $\pi(a \mid s)$ | How actions are chosen | "Go right in the bottom row" |
| **Value function** | Expected future return | How good a cell is |
| **Model** (optional) | Predicts next state and reward | Map of walls |

An **episode** runs from a start to a terminal state. **Continuing** tasks never end.

## 2. Markov Decision Process (MDP)

An MDP is $(S, A, P, R, \gamma)$: states, actions, transition probabilities $P(s' \mid s,a)$, rewards and a discount factor.

**Markov property:** the next state depends only on the current state and action, not on the earlier history.

## 3. Return and Discounting

$$G_t = r_{t+1} + \gamma r_{t+2} + \gamma^2 r_{t+3} + \dots = r_{t+1} + \gamma G_{t+1}$$

- $\gamma$ near 0: short-sighted. Near 1: far-sighted.
- $\gamma < 1$ keeps the sum finite in continuing tasks: with reward 1 for ever it is $1/(1-\gamma)$.

## 4. Value Functions and Bellman Equations

$$V^\pi(s) = E_\pi[G_t \mid s_t = s], \qquad Q^\pi(s,a) = E_\pi[G_t \mid s_t = s, a_t = a]$$

**Bellman expectation equation:**

$$V^\pi(s) = \sum_a \pi(a\mid s)\sum_{s'}P(s'\mid s,a)\big[R(s,a,s') + \gamma V^\pi(s')\big]$$

**Bellman optimality equation:**

$$V^*(s) = \max_a \sum_{s'}P(s'\mid s,a)\big[R(s,a,s') + \gamma V^*(s')\big]$$

An optimal policy picks $\arg\max_a Q^*(s,a)$.

---

## 5. Worked Example 1: Value Iteration

States 1, 2, 3, then a terminal state. `right` moves one step: reward -1, except +10 from state 3. `stay` gives 0 and keeps the state. $\gamma = 0.9$.

- $V(3) = \max(10 + 0,\; 0 + 0.9V(3)) = 10$.
- $V(2) = \max(-1 + 0.9 \times 10,\; 0.9V(2)) = 8$.
- $V(1) = \max(-1 + 0.9 \times 8,\; 0.9V(1)) = 6.2$.

```python
# Chain: states 1, 2, 3 and a terminal state. "right" moves on, "stay" keeps the state.
gamma = 0.9
def step(s, a):
    if a == 'stay':
        return s, 0.0
    return s + 1, (10.0 if s == 3 else -1.0)

V = {1: 0.0, 2: 0.0, 3: 0.0, 4: 0.0}
for k in range(1, 6):
    V = {s: max(r + gamma * V[n] for n, r in (step(s, a) for a in ('right', 'stay'))) if s < 4 else 0.0
         for s in V}
    print(f"sweep {k}: V1={V[1]:.3f} V2={V[2]:.3f} V3={V[3]:.3f}")
rewards = [-1, -1, 10]
G = sum(gamma**t * r for t, r in enumerate(rewards))
print(f"return from state 1 going right: {G:.2f}")
```

Output:

```text
sweep 1: V1=0.000 V2=0.000 V3=10.000
sweep 2: V1=0.000 V2=8.000 V3=10.000
sweep 3: V1=6.200 V2=8.000 V3=10.000
sweep 4: V1=6.200 V2=8.000 V3=10.000
sweep 5: V1=6.200 V2=8.000 V3=10.000
return from state 1 going right: 6.20
```

The value spreads back one state per sweep. This is **dynamic programming**: it needs the model.

## 6. Worked Example 2: Discounted Return

Rewards $-1, -1, 10$ with $\gamma = 0.9$: $G = -1 + 0.9(-1) + 0.81(10) = 6.2$. With $\gamma = 0.1$: $G = -1 - 0.1 + 0.1 = -1.0$, so a short-sighted agent would rather stay.

---

## 7. Exploration versus Exploitation

- **Exploit:** take the best known action.
- **Explore:** try others to learn about them.

| Strategy | Rule |
| :--- | :--- |
| Greedy | Always the best estimate; may never find better |
| $\varepsilon$-greedy | With probability $\varepsilon$ random, otherwise greedy |
| Softmax | $P(a) \propto e^{Q(s,a)/\tau}$ |
| UCB | Add a bonus to rarely tried actions |

With $\varepsilon = 0.1$ and 4 actions the greedy action has probability $0.9 + 0.1/4 = 0.925$, each other one 0.025.

## 8. Types of RL

| Split | Options |
| :--- | :--- |
| Model | **Model-based** (learns or uses $P$, $R$) versus **model-free** (learns from experience only) |
| What is learned | **Value-based** (Q-learning, SARSA), **policy-based** (REINFORCE, PPO), **actor-critic** (both) |
| Data source | **On-policy** (learn about the policy being followed) versus **off-policy** (learn about another) |
| Signal | **Positive** reinforcement adds something pleasant; **negative** removes something unpleasant (behavioural terms) |

**Applications:** games, robot control, recommendation, traffic signals, resource scheduling.

**Difficulties:** delayed reward (which action deserves credit), sample cost, reward design, safety during exploration.

## 9. Common Mistakes

- Confusing reward (immediate) with value (long run).
- Using a state that hides important information, breaking the Markov property.
- Calling $\varepsilon$ the discount factor.
- Thinking negative reinforcement means punishment.

## Exam notes

**Memorise** the MDP tuple, return, both Bellman equations, policy and value.

**Likely questions**

1. **Name the elements of RL.** Policy, reward, value function, model.
2. **Why discount?** Finite sums and preference for sooner reward.
3. **Model-free versus model-based?** Without or with transition knowledge.
4. **What is the exploration dilemma?** Using what is known versus gathering information.
