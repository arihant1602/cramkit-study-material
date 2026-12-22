---
title: "Game Theory and Nash Equilibrium"
summary: "Payoff matrices, dominance, the Prisoner's Dilemma, pure and mixed Nash equilibria, repeated games and backward induction, with fully worked games."
---

# Game Theory and Nash Equilibrium

## Plain-Language Intuition

**Game theory** studies decisions where your result depends on what others choose too. That is exactly the position of an oligopolist.

---

## Elements of a Strategic Game

- **Players:** the decision makers.

- **Strategies:** the complete plans open to each player.

- **Payoffs:** what each player gets for every combination of strategies.

- **Information:** what each player knows when choosing.

- **Rationality:** each player maximises their own expected payoff.

A **normal-form (payoff matrix)** game lists the row player's strategies down the side and the column player's across the top. In each cell **(a, b)**, $a$ is the row player's payoff and $b$ the column player's.

| Kind of game | Meaning |
|---|---|
| Simultaneous | Choices made without seeing the other's choice |
| Sequential | One player moves after seeing the other |
| Zero-sum | One player's gain is the other's loss |
| Non-zero-sum | Both can gain or lose together |
| Cooperative | Binding agreements possible |
| Non-cooperative | No binding agreements |

---

## Dominant and Dominated Strategies

- **Strictly dominant:** gives a higher payoff than every other strategy, whatever the opponent does.

- **Weakly dominant:** never worse, and strictly better against at least one opposing strategy.

- **Strictly dominated:** another strategy is always strictly better.

- **Weakly dominated:** another strategy is never worse and sometimes better.

### Iterated Elimination of Strictly Dominated Strategies (IESDS)

Delete a strictly dominated strategy, then look again in the smaller game.

**Game 1:**

| Row \ Column | L | M | R |
|---|---|---|---|
| **U** | (1, 0) | (1, 2) | (0, 1) |
| **D** | (0, 3) | (0, 1) | (2, 0) |

1. For Column, M beats R in both rows ($2 > 1$, $1 > 0$). Delete R.
2. Now for Row, U beats D ($1 > 0$ against both L and M). Delete D.
3. Now for Column, M beats L ($2 > 0$). Delete L.

The outcome is **(U, M)** with payoffs (1, 2).

- The order of deleting **strictly** dominated strategies does not change the result.

- Deleting **weakly** dominated strategies can lose some Nash equilibria.

**Game 2 (weak dominance):**

| Row \ Column | L | R |
|---|---|---|
| **U** | (1, 1) | (0, 0) |
| **D** | (0, 0) | (0, 0) |

Both (U, L) and (D, R) are Nash equilibria, but (D, R) uses weakly dominated strategies.

---

## Nash Equilibrium

A **Nash equilibrium (NE)** is a set of strategies, one per player, in which no player can gain by changing only their own strategy:

$$u_i(s_i^*, s_{-i}^*) \ge u_i(s_i, s_{-i}^*) \quad \text{for every } s_i \text{ and every player } i$$

### Best-Response (Underlining) Method

1. In each **column**, mark the Row player's highest payoff.
2. In each **row**, mark the Column player's highest payoff.
3. A cell with **both** payoffs marked is a pure-strategy NE.

In the tables below, a marked payoff is shown with a star.

---

## The Prisoner's Dilemma

**Game 3:** payoffs are years in prison, written as negative numbers.

| A \ B | Stay silent | Confess |
|---|---|---|
| **Stay silent** | (−1, −1) | (−10, 0\*) |
| **Confess** | (0\*, −10) | (−5\*, −5\*) |

- Confess is **strictly dominant** for both: $0 > -1$ and $-5 > -10$.

- The NE is **(Confess, Confess)**.

- It is **Pareto-inferior**: both would prefer (Silent, Silent).

Individual rationality produces a collectively worse result.

### Oligopoly Version: Cheating on a Cartel

**Game 4:** from the duopoly $P = 100 - Q$, $MC = 10$. Each firm keeps its quota (22.5) or expands to the Cournot output (30).

| Firm 1 \ Firm 2 | Quota | Expand |
|---|---|---|
| **Quota** | (1012.5, 1012.5) | (843.75, 1125\*) |
| **Expand** | (1125\*, 843.75) | (900\*, 900\*) |

Expand is dominant, so the NE is (Expand, Expand) even though both earn more by cooperating. Price wars and advertising races have the same structure.

---

## Multiple Equilibria

### Battle of the Sexes

**Game 5:** two friends want to meet but prefer different events.

| A \ B | Cricket | Concert |
|---|---|---|
| **Cricket** | (2\*, 1\*) | (0, 0) |
| **Concert** | (0, 0) | (1\*, 2\*) |

Pure NE: **(Cricket, Cricket)** and **(Concert, Concert)**.

### Chicken

**Game 6:** two drivers head towards each other.

| A \ B | Swerve | Straight |
|---|---|---|
| **Swerve** | (0, 0) | (−1\*, 1\*) |
| **Straight** | (1\*, −1\*) | (−10, −10) |

Pure NE: **(Swerve, Straight)** and **(Straight, Swerve)**. Each player wants to do the opposite of the other.

### Coordination (Stag Hunt)

**Game 7:**

| A \ B | Stag | Hare |
|---|---|---|
| **Stag** | (4\*, 4\*) | (0, 3) |
| **Hare** | (3, 0) | (3\*, 3\*) |

Pure NE: **(Stag, Stag)**, which is better for both, and **(Hare, Hare)**, which is safer.

### Matching Pennies: No Pure Equilibrium

**Game 8:** Row wins if the coins match; Column wins if they differ.

| Row \ Column | Heads | Tails |
|---|---|---|
| **Heads** | (1\*, −1) | (−1, 1\*) |
| **Tails** | (−1, 1\*) | (1\*, −1) |

No cell has two stars. In every cell someone wants to switch.

---

## Mixed-Strategy Nash Equilibrium

A **mixed strategy** chooses among pure strategies with probabilities. Every finite game has at least one NE, possibly in mixed strategies (Nash's theorem).

**Indifference principle:** each player's probabilities are chosen to make the **opponent** indifferent between the strategies the opponent is mixing.

### Full Derivation

**Game 9:**

| A \ B | Left | Right |
|---|---|---|
| **Up** | (3, 1) | (1, 4) |
| **Down** | (2, 3) | (4, 2) |

There is no pure NE. Let A play Up with probability $p$, and B play Left with probability $q$.

**Find $q$ by making A indifferent:**

$$EU_A(Up) = 3q + 1(1 - q) = 1 + 2q$$

$$EU_A(Down) = 2q + 4(1 - q) = 4 - 2q$$

$$1 + 2q = 4 - 2q \implies q = \tfrac34$$

**Find $p$ by making B indifferent:**

$$EU_B(Left) = 1p + 3(1 - p) = 3 - 2p$$

$$EU_B(Right) = 4p + 2(1 - p) = 2 + 2p$$

$$3 - 2p = 2 + 2p \implies p = \tfrac14$$

**Equilibrium:** A plays (Up $\tfrac14$, Down $\tfrac34$) and B plays (Left $\tfrac34$, Right $\tfrac14$).

**Expected payoff check:** $1 + 2(3/4) = 2.5 = 4 - 2(3/4)$ for A, and $3 - 2(1/4) = 2.5 = 2 + 2(1/4)$ for B.

### Mixed Equilibria of the Earlier Games

| Game | First strategy probability (Row, Column) | Expected payoffs |
|---|---|---|
| Battle of the Sexes | Cricket: $\tfrac23$, $\tfrac13$ | $\tfrac23$, $\tfrac23$ |
| Chicken | Swerve: $\tfrac{9}{10}$, $\tfrac{9}{10}$ | $-0.1$, $-0.1$ |
| Stag Hunt | Stag: $\tfrac34$, $\tfrac34$ | 3, 3 |
| Matching Pennies | Heads: $\tfrac12$, $\tfrac12$ | 0, 0 |

---

## Repeated Games

If the Prisoner's Dilemma is played again and again, today's cheating can be punished later, so cooperation can survive.

- **Grim Trigger:** cooperate until the other defects once, then defect for ever.

- **Tit-for-Tat:** start by cooperating, then copy the other's previous move.

### When Does Grim Trigger Sustain a Cartel?

Let $\delta$ be the discount factor (the value today of 1 received next period). In Game 4:

$$\underbrace{\frac{1012.5}{1 - \delta}}_{\text{cooperate}} \ge \underbrace{1125 + \frac{900\,\delta}{1 - \delta}}_{\text{cheat once, then punished}}$$

$$1012.5 \ge 1125(1 - \delta) + 900\delta \implies \delta \ge 0.5$$

If the cheater could choose the best response (33.75 units, earning 1139.06), the requirement rises to $\delta \ge 9/17 \approx 0.53$.

- Patient firms can collude.

- With a **known, finite** number of rounds, cooperation unravels by backward induction in the Prisoner's Dilemma.

---

## Sequential Games and Backward Induction

**Game 10 (entry deterrence):** an entrant moves first, then the incumbent responds. Payoffs are (entrant, incumbent).

```mermaid
flowchart TD
    E["Entrant"] -->|"Stay out"| O["Payoffs (0, 100)"]
    E -->|"Enter"| I["Incumbent"]
    I -->|"Fight"| F["Payoffs (-20, 30)"]
    I -->|"Accommodate"| A["Payoffs (40, 50)"]
```

**Backward induction:**

1. At the incumbent's node, Accommodate gives 50 and Fight gives 30. It accommodates.
2. The entrant foresees this: Enter gives 40 and Stay out gives 0. It enters.

**Subgame-perfect Nash equilibrium (SPNE):** (Enter, Accommodate), payoffs (40, 50).

### Why Not (Stay Out, Fight)?

| Entrant \ Incumbent | Fight | Accommodate |
|---|---|---|
| **Stay out** | (0\*, 100\*) | (0, 100\*) |
| **Enter** | (−20, 30) | (40\*, 50\*) |

(Stay out, Fight) is also a Nash equilibrium, but it relies on a **non-credible threat**: once entry happens, fighting is not in the incumbent's interest. Subgame perfection removes it.

---

## Common Mistakes

- **Reading payoffs in the wrong order.** Row first, column second.

- **Comparing the wrong way.** Compare Row's payoffs down a column and Column's payoffs across a row.

- **Writing the equilibrium as payoffs only.** State the strategies.

- **Using your own payoffs to find your own mixing probability.** Your probability makes the opponent indifferent.

- **Assuming NE is the best joint outcome.** The Prisoner's Dilemma shows otherwise.

- **Stopping after finding pure equilibria.** Games such as Chicken also have a mixed one.

---

## Exam Notes

### Memorisation Checklist

- [ ] Players, strategies, payoffs.
- [ ] Strict and weak dominance, IESDS.
- [ ] Definition of Nash equilibrium.
- [ ] Prisoner's Dilemma and its cartel version.
- [ ] Multiple equilibria and no pure equilibrium.
- [ ] Indifference method for mixed strategies.
- [ ] Grim Trigger, Tit-for-Tat, backward induction, SPNE.

### Likely Exam Questions and Short Answers

- **Q: Is every dominant-strategy equilibrium a Nash equilibrium?**
  **A:** Yes. A dominant strategy is a best response to anything. The converse is false.

- **Q: Why is the Prisoner's Dilemma a dilemma?**
  **A:** Each player's dominant strategy leads to an outcome that is worse for both than mutual cooperation.

- **Q: How many equilibria does the Battle of the Sexes have?**
  **A:** Three: two pure and one mixed.

- **Q: What is a non-credible threat?**
  **A:** A threatened action that the player would not actually choose if the moment arrived.
