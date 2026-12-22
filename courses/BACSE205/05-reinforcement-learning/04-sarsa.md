---
title: "SARSA"
summary: "On policy temporal difference control, the update using the next chosen action, comparison with Q learning and expected SARSA."
---

# SARSA

**SARSA** is named after the five items in each update: **S**tate, **A**ction, **R**eward, next **S**tate, next **A**ction. It learns the value of **the policy it is actually following**, including its exploration (**on-policy**).

---

## 1. Update Rule

$$Q(s,a) \leftarrow Q(s,a) + \alpha\big[r + \gamma Q(s',a') - Q(s,a)\big]$$

### Algorithm

1. Initialise $Q$.
2. Start an episode; choose $a$ from $s$ with $\varepsilon$-greedy.
3. Take $a$, observe $r, s'$.
4. **Choose $a'$** from $s'$ with $\varepsilon$-greedy.
5. Update using $Q(s',a')$.
6. Set $s \leftarrow s'$, $a \leftarrow a'$, repeat until terminal.

The action used in the update is the one then **taken**.

---

## 2. Worked Example 1: The Difference From Q-Learning

$Q(1,R) = 2$, $Q(2,R) = 6$, $Q(2,L) = 1$. Take `R` in state 1, get $r = -1$, reach state 2. $\alpha = 0.5$, $\gamma = 0.9$.

**Exploration picks Left:**

- Target $= -1 + 0.9 \times 1 = -0.1$.
- New $Q(1,R) = 2 + 0.5(-0.1 - 2) = 0.95$.

**Greedy picks Right:**

- Target $= -1 + 0.9 \times 6 = 4.4$, new value 3.2.

```python
alpha, gamma = 0.5, 0.9
Q = {(1, 'right'): 2.0, (2, 'right'): 6.0, (2, 'left'): 1.0}
r, s2 = -1, 2
for name, nxt in (("SARSA, next action chosen = left", Q[2, 'left']),
                  ("SARSA, next action chosen = right", Q[2, 'right']),
                  ("Q-learning (uses max)", max(Q[2, 'left'], Q[2, 'right'])),
                  ("Expected SARSA, eps=0.2", 0.9 * 6.0 + 0.1 * 1.0)):
    new = Q[1, 'right'] + alpha * (r + gamma * nxt - Q[1, 'right'])
    print(f"{name:36s} target={r + gamma * nxt:.3f}  new Q(1,right)={new:.3f}")
```

Output:

```text
SARSA, next action chosen = left     target=-0.100  new Q(1,right)=0.950
SARSA, next action chosen = right    target=4.400  new Q(1,right)=3.200
Q-learning (uses max)                target=4.400  new Q(1,right)=3.200
Expected SARSA, eps=0.2              target=3.950  new Q(1,right)=2.975
```

Q-learning would give 3.2 in both cases.

## 3. Expected SARSA

Use the expectation over the policy instead of the sampled action:

$$\text{target} = r + \gamma\sum_{a'}\pi(a'\mid s')Q(s',a')$$

With $\varepsilon = 0.2$ and two actions, the greedy action has probability 0.9: target $= -1 + 0.9(0.9\times6 + 0.1\times1) = 3.95$. It has lower variance than SARSA.

---

## 4. Worked Example 2: Cliff Walking

The full program and output are in the Q-learning topic. SARSA's greedy path:

```text
 . . . . . .
 > > > > > v
 ^ . . . . v
 ^ C C C C G
```

- Walking next to the cliff is risky **while exploring**: one random downward move costs -50.
- SARSA's values include that risk, so it keeps one row away.
- Mean reward over the last 500 episodes: **SARSA 8.8**, Q-learning 6.0.
- With exploration switched off, Q-learning's edge path is better: 7 moves, return 14, against SARSA's 9 moves, return 12.

---

## 5. Comparison

| | SARSA | Q-learning |
| :--- | :--- | :--- |
| Type | On-policy | Off-policy |
| Target | $r + \gamma Q(s',a')$ | $r + \gamma\max Q(s',a')$ |
| Learns | Value of the $\varepsilon$-greedy policy | Value of the greedy policy |
| Near danger | Cautious | Bold |
| Use when | Mistakes during learning are costly | The final greedy policy is what matters |

SARSA converges to the optimal policy if $\varepsilon$ is reduced to 0 slowly while every pair is still visited often (GLIE) and the step sizes satisfy the usual conditions.

## Worked Example 3: Two SARSA Episodes

Same chain as in Q-learning: states 1, 2, 3, goal 4; reward -1 per move and +10 at the goal; $\alpha=0.5$, $\gamma=0.9$, all $Q=0$. Episode 2 contains one exploratory **Left**.

| Episode | $(s,a)$ | $r$ | Next $(s',a')$ | Target | New $Q(s,a)$ |
| :-: | :--- | :-: | :--- | :--- | :--- |
| 1 | (1,R) | -1 | (2,R) | -1 | -0.5 |
| 1 | (2,R) | -1 | (3,R) | -1 | -0.5 |
| 1 | (3,R) | 10 | end | 10 | 5.0 |
| 2 | (1,R) | -1 | (2,L) | -1 | -0.75 |
| 2 | (2,L) | -1 | (1,R) | -1.675 | -0.8375 |
| 2 | (1,R) | -1 | (2,R) | -1.45 | -1.1 |
| 2 | (2,R) | -1 | (3,R) | 3.5 | 1.5 |
| 2 | (3,R) | 10 | end | 10 | 7.5 |

In step 1 of episode 2 the next action is L with $Q(2,L)=0$. Q-learning would also see $\max = 0$ there, because $Q(2,R) = -0.5$ is lower.

---

## 6. Common Mistakes

- Choosing $a'$ for the update and then choosing a **different** action to execute.
- Using max in the target.
- Calling SARSA worse because its greedy path is longer.
- Using $Q(s', a')$ when $s'$ is terminal (use 0).

## Exam notes

**Memorise** the update and the meaning of the name.

**Likely questions**

1. **SARSA versus Q-learning?** On-policy sampled next action versus off-policy max.
2. **Why is SARSA safer on a cliff?** Its values include exploratory mistakes.
3. **Perform one update.** As in Example 1.
4. **When do they coincide?** When the next action chosen is the greedy one, such as $\varepsilon = 0$.
