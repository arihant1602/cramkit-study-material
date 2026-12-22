---
title: "Propositional Logic"
summary: "Syntax, truth tables, equivalences, validity, CNF conversion, inference rules and a room security system built from true or false sensors."
---

# Propositional Logic

A **proposition** is a statement that is either true or false, such as "the door is open". Propositional logic builds larger sentences from such symbols with **connectives**.

---

## 1. Syntax

| Connective | Name | Read as |
| :---: | :--- | :--- |
| $\lnot P$ | negation | not P |
| $P \wedge Q$ | conjunction | P and Q |
| $P \vee Q$ | disjunction | P or Q (or both) |
| $P \Rightarrow Q$ | implication | if P then Q |
| $P \Leftrightarrow Q$ | biconditional | P if and only if Q |

Precedence, strongest first: $\lnot, \wedge, \vee, \Rightarrow, \Leftrightarrow$.

- **Atomic sentence:** one symbol. **Literal:** a symbol or its negation.
- **Clause:** a disjunction of literals.

## 2. Truth Table of the Connectives

| P | Q | $\lnot P$ | $P \wedge Q$ | $P \vee Q$ | $P \Rightarrow Q$ | $P \Leftrightarrow Q$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| T | T | F | T | T | T | T |
| T | F | F | F | T | F | F |
| F | T | T | F | T | T | F |
| F | F | T | F | F | T | T |

$P \Rightarrow Q$ is false **only** when P is true and Q is false. A false premise makes the implication true.

---

## 3. Validity and Satisfiability

| Term | Meaning | Example |
| :--- | :--- | :--- |
| **Valid** (tautology) | True in every model | $P \vee \lnot P$ |
| **Satisfiable** | True in at least one model | $P \wedge Q$ |
| **Unsatisfiable** | True in no model | $P \wedge \lnot P$ |

## 4. Equivalences

| Name | Equivalence |
| :--- | :--- |
| Implication removal | $P \Rightarrow Q \equiv \lnot P \vee Q$ |
| Contrapositive | $P \Rightarrow Q \equiv \lnot Q \Rightarrow \lnot P$ |
| Biconditional | $P \Leftrightarrow Q \equiv (P \Rightarrow Q) \wedge (Q \Rightarrow P)$ |
| De Morgan | $\lnot(P \wedge Q) \equiv \lnot P \vee \lnot Q$ |
| De Morgan | $\lnot(P \vee Q) \equiv \lnot P \wedge \lnot Q$ |
| Double negation | $\lnot\lnot P \equiv P$ |
| Distribution | $P \vee (Q \wedge R) \equiv (P \vee Q) \wedge (P \vee R)$ |

## 5. Inference Rules

| Rule | From | Infer |
| :--- | :--- | :--- |
| Modus ponens | $P \Rightarrow Q,\ P$ | $Q$ |
| Modus tollens | $P \Rightarrow Q,\ \lnot Q$ | $\lnot P$ |
| And-elimination | $P \wedge Q$ | $P$ |
| And-introduction | $P,\ Q$ | $P \wedge Q$ |
| Or-introduction | $P$ | $P \vee Q$ |
| Hypothetical syllogism | $P \Rightarrow Q,\ Q \Rightarrow R$ | $P \Rightarrow R$ |
| Disjunctive syllogism | $P \vee Q,\ \lnot P$ | $Q$ |
| Resolution | $P \vee Q,\ \lnot P \vee R$ | $Q \vee R$ |

**Fallacies (not rules):** from $P \Rightarrow Q$ and $Q$, inferring $P$ (affirming the consequent); from $\lnot P$, inferring $\lnot Q$ (denying the antecedent).

---

## 6. Worked Example 1: Model Checking

Does $(P \Rightarrow Q) \wedge (Q \Rightarrow R)$ entail $P \Rightarrow R$? Enumerate all 8 models.

```python
from itertools import product

imp = lambda a, b: (not a) or b
T = {True: 'T', False: 'F'}
print("P Q R | P->Q Q->R | KB | P->R")
entails = True
for P, Q, R in product([True, False], repeat=3):
    a, b = imp(P, Q), imp(Q, R)
    kb = a and b
    if kb and not imp(P, R):
        entails = False
    print(T[P], T[Q], T[R], "|  ", T[a], "  ", T[b], " |", T[kb], " |", T[imp(P, R)])
print("KB entails P->R:", entails)
```

Output:

```text
P Q R | P->Q Q->R | KB | P->R
T T T |   T    T  | T  | T
T T F |   T    F  | F  | F
T F T |   F    T  | F  | T
T F F |   F    T  | F  | F
F T T |   T    T  | T  | T
F T F |   T    F  | F  | T
F F T |   T    T  | T  | T
F F F |   T    T  | T  | T
KB entails P->R: True
```

In every row where KB is T, $P \Rightarrow R$ is T. So it is entailed. Model checking costs $O(2^n)$ for $n$ symbols.

## 7. Worked Example 2: Conversion to CNF

**Conjunctive normal form (CNF)** is an AND of clauses. Every sentence has one.

Convert $B \Leftrightarrow (P \vee Q)$.

1. Remove $\Leftrightarrow$: $(B \Rightarrow (P \vee Q)) \wedge ((P \vee Q) \Rightarrow B)$
2. Remove $\Rightarrow$: $(\lnot B \vee P \vee Q) \wedge (\lnot(P \vee Q) \vee B)$
3. Move $\lnot$ inward: $(\lnot B \vee P \vee Q) \wedge ((\lnot P \wedge \lnot Q) \vee B)$
4. Distribute: $(\lnot B \vee P \vee Q) \wedge (\lnot P \vee B) \wedge (\lnot Q \vee B)$

---

## 8. Worked Example 3: A Security System

Each room has sensors: `Motion`, `Door` (open), `Window` (open), `Armed`.

$$Breach \Leftrightarrow Door \vee Window$$
$$Intruder \Leftrightarrow Motion \wedge Armed$$
$$Alarm \Leftrightarrow Intruder \vee (Breach \wedge Armed)$$

A room is **secure** when $\lnot Alarm$.

```python
rooms = {
    'lab':    {'motion': True,  'door_open': False, 'window_open': False, 'armed': True},
    'office': {'motion': False, 'door_open': True,  'window_open': False, 'armed': False},
    'store':  {'motion': False, 'door_open': True,  'window_open': False, 'armed': True},
    'server': {'motion': False, 'door_open': False, 'window_open': False, 'armed': True},
}

def judge(s):
    breach = s['door_open'] or s['window_open']        # Breach <-> Door v Window
    intruder = s['motion'] and s['armed']              # Intruder <-> Motion ^ Armed
    alarm = intruder or (breach and s['armed'])        # Alarm <-> Intruder v (Breach ^ Armed)
    return breach, intruder, alarm

for name, s in rooms.items():
    breach, intruder, alarm = judge(s)
    print(f"{name:7s} breach={breach!s:5s} intruder={intruder!s:5s} alarm={alarm!s:5s}",
          "-> NOT SECURE" if alarm else "-> secure")
```

Output:

```text
lab     breach=False intruder=True  alarm=True  -> NOT SECURE
office  breach=True  intruder=False alarm=False -> secure
store   breach=True  intruder=False alarm=True  -> NOT SECURE
server  breach=False intruder=False alarm=False -> secure
```

| Room | Why |
| :--- | :--- |
| lab | Motion while armed |
| office | Door open but the system is disarmed |
| store | Door open while armed |
| server | Nothing detected |

The same rules in the PyDatalog style (a logic programming library; a Pygame screen would only colour each room green or red from these answers):

```python
# not runnable: pyDatalog is not installed here
from pyDatalog import pyDatalog
pyDatalog.create_terms('motion, door_open, armed, alarm, R')
+motion('lab'); +armed('lab'); +door_open('office'); +door_open('store'); +armed('store')
alarm(R) <= motion(R) & armed(R)
alarm(R) <= door_open(R) & armed(R)
print(alarm(R))
```

---

## 9. Limits of Propositional Logic

- No objects. "Every room with motion is unsafe" needs one sentence **per room**.
- No relations or quantifiers.
- It is **decidable**, but satisfiability is NP-complete.

First-order logic removes the first two limits.

## 10. Common Mistakes

- Reading $\Rightarrow$ as cause. It is only a truth function.
- Reading $\vee$ as exclusive or.
- Distributing before pushing negations inward.
- Splitting a clause into parts: $(A \vee B)$ is one clause, not two facts.

## Exam notes

**Memorise**

- Truth table of $\Rightarrow$.
- CNF steps: remove $\Leftrightarrow$, remove $\Rightarrow$, push $\lnot$ inward, distribute.
- Modus ponens, modus tollens, resolution.

**Likely questions**

1. **When is $P \Rightarrow Q$ false?** P true and Q false.
2. **Valid versus satisfiable?** All models versus at least one.
3. **Convert to CNF.** Follow the four steps.
4. **Prove entailment by truth table.** Check every row where the KB is true.
