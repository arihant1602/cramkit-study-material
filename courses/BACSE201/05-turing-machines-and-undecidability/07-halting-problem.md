---
title: "Undecidability and the Halting Problem"
summary: "Decision problems and undecidability, two complete proofs that the halting problem is undecidable, its classification and related undecidable questions."
---

# Undecidability and the Halting Problem

A **decision problem** has yes or no answers. It is **decidable** if an algorithm answers every instance correctly and always halts. Otherwise it is **undecidable**.

---

## 1. The Problem

> Given a Turing machine $M$ and input $w$, does $M$ **halt** on $w$?

$$HALT = \{ \langle M, w \rangle \mid M \text{ halts on } w \}$$

Running $M$ answers "yes" when it halts. It can never answer "no", because at any time $M$ might still halt later.

---

## 2. Theorem: HALT Is Undecidable

### Proof 1: self reference

Suppose a TM $H$ exists such that $H(\langle M, w\rangle)$ always halts and says **yes** iff $M$ halts on $w$. Build $D$:

```text
D(x):                      x is the code of a machine
    if H(x, x) says yes:
        loop for ever
    else:
        halt
```

$D$ is a TM with some code $d$. Run $D(d)$.

| Suppose | Then $H(d, d)$ says | So $D(d)$ | Contradiction |
| :--- | :---: | :--- | :--- |
| $D(d)$ halts | yes | loops | yes |
| $D(d)$ loops | no | halts | yes |

Both are impossible, so $H$ does not exist. $\blacksquare$

```mermaid
flowchart TD
    A["Assume H decides halting"] --> B["Build D that does the opposite of H on itself"]
    B --> C["Run D on its own code"]
    C --> E["D halts iff D does not halt"]
    E --> F["So H cannot exist"]
```

### Proof 2: reduction from the universal language

We show $L_u \le_m HALT$. From $\langle M, w\rangle$ build $\langle M'', w\rangle$ where $M''$ acts as $M$, except:

- if $M$ halts **without accepting**, $M''$ enters a loop instead (add a state that moves right for ever, used for every undefined move of a non accepting state).

Then $M''$ halts on $w$ iff $M$ accepts $w$. Since $L_u$ is undecidable, so is $HALT$. $\blacksquare$

---

## 3. Where HALT Sits

- **RE:** simulate $M$ on $w$; accept if it halts.
- **Not recursive:** shown above.
- **Complement not RE:** otherwise $HALT$ would be recursive by the complement theorem.

---

## 4. Worked Example 1: The Same Argument in Code

Suppose someone claims `halts(f, x)` exists. Any particular candidate can be defeated:

```python
def make_contrary(halts):
    def contrary():
        if halts(contrary):
            return "would loop for ever"   # stands for: while True: pass
        return "halts"
    return contrary

for name, guess in [("always yes", lambda f: True),
                    ("always no", lambda f: False)]:
    f = make_contrary(guess)
    predicted = "halts" if guess(f) else "loops"
    actual = f()
    print(f"{name}: predicts {predicted}, but contrary {actual}")
```

```text
always yes: predicts halts, but contrary would loop for ever
always no: predicts loops, but contrary halts
```

The program illustrates the construction. The proof above is what covers **every** possible `halts`.

---

## 5. Worked Example 2: Halting on Blank Tape

$HALT_\varepsilon = \{M \mid M \text{ halts on the empty tape}\}$.

Reduce $HALT$ to it: from $\langle M, w\rangle$ build $N$ that first **writes $w$ on the blank tape** (finitely many states, one per symbol), returns to the left end, then behaves as $M$. $N$ halts on blank tape iff $M$ halts on $w$. So $HALT_\varepsilon$ is undecidable. $\blacksquare$

---

## 6. Worked Example 3: What Stays Decidable

| Question | Decidable? | Method |
| :--- | :---: | :--- |
| Does $M$ halt on $w$ within $k$ steps? | yes | simulate $k$ steps |
| Does a DFA halt on $w$? | yes | always halts after $\lvert w\rvert$ steps |
| Does a linear bounded automaton halt on $w$? | yes | finitely many IDs; a repeat means a loop |
| Does $M$ halt on $w$? | **no** | theorem |
| Does $M$ halt on **every** input? | **no**, not even RE | |

For an LBA with $\lvert Q\rvert = s$, tape alphabet size $g$ and input length $n$, there are at most $s \cdot n \cdot g^n$ IDs.

---

## 7. Other Undecidable Problems

| Area | Problem |
| :--- | :--- |
| TMs | emptiness, finiteness, equivalence, regularity of $L(M)$ |
| Grammars | ambiguity of a CFG; $L(G_1) = L(G_2)$; $L(G_1) \cap L(G_2) = \varnothing$; $L(G) = \Sigma^*$ |
| Strings | Post correspondence problem |
| Programs | will this loop terminate, is this code reachable, do two programs compute the same thing |

**Practical meaning:** no tool can find all infinite loops. Tools give safe approximations, restrict the language, or ask the programmer for help.

---

## 8. Common Mistakes

- "Undecidable means nobody has found the algorithm yet." It means none can exist.
- "We can never tell whether a program halts." For many particular programs we can. There is no **general** method.
- Answering "it loops" after waiting a long time.
- Confusing undecidable with slow or exponential.

---

## Exam notes

**Memorise**

- The self reference proof with its two cases.
- HALT is RE, not recursive; its complement is not RE.

**Likely questions**

1. State the halting problem.
   - Given $M$ and $w$, decide whether $M$ halts on $w$.
2. Difference between $HALT$ and $L_u$?
   - Halting against accepting. Both are RE and undecidable.
3. Is halting decidable for finite automata?
   - Yes.
4. Why not simulate and wait?
   - There is no bound on how long to wait.
