---
title: "Overview of Automata Models"
summary: "Finite automata, pushdown automata, linear bounded automata and Turing machines compared by memory, power and use, with a simulation of a first machine."
---

# Overview of Automata Models

An **automaton** is an abstract machine: it reads input, changes its state by fixed rules, and finally says yes or no (or produces output). The models differ mainly in **how much memory they have and how they may use it**.

---

## 1. Parts of a Machine

```mermaid
flowchart LR
    I["Input tape"] --> C["Finite control: current state and rules"]
    C --> M["Storage: none, stack or tape"]
    M --> C
    C --> O["Accept, reject or output"]
```

- **State:** a finite summary of the past.
- **Transition:** what to do on the current symbol in the current state.
- **Configuration** (instantaneous description): everything needed to continue: state, remaining input, storage.
- **Deterministic:** at most one possible next move. **Nondeterministic:** several may be allowed; the machine accepts if **some** sequence of choices accepts.

---

## 2. The Four Main Models

| Model | Extra memory | Access to memory | Language class | Typical use |
| :--- | :--- | :--- | :--- | :--- |
| Finite automaton (FA) | none | none | regular | lexical analysis, pattern matching, protocols |
| Pushdown automaton (PDA) | unbounded stack | top only | context free | parsing |
| Linear bounded automaton (LBA) | tape as long as the input | any cell | context sensitive | theory of bounded space |
| Turing machine (TM) | unbounded tape | any cell | recursively enumerable | model of any algorithm |

### Does nondeterminism add power?

| Model | DFA vs NFA | DPDA vs PDA | DLBA vs LBA | DTM vs NTM |
| :--- | :---: | :---: | :---: | :---: |
| Same power? | yes | **no** | open problem | yes |

---

## 3. Finite Automaton

$M = (Q, \Sigma, \delta, q_0, F)$: states, alphabet, transition function, start state, accepting states.

### Worked Example 1: Even Number of a

```mermaid
stateDiagram-v2
    direction LR
    [*] --> E
    E --> O : a
    E --> E : b
    O --> E : a
    O --> O : b
    E --> [*]
```

| State | a | b |
| :---: | :---: | :---: |
| → * E | O | E |
| O | E | O |

`→` marks the start state and `*` marks an accepting state.

Run on `abaa`: E, a gives O; b keeps O; a gives E; a gives O. Ends in O, so **rejected** (three `a`s).

```python
delta = {("E", "a"): "O", ("E", "b"): "E",
         ("O", "a"): "E", ("O", "b"): "O"}
for w in ["", "abaa", "abab", "bbb"]:
    state, path = "E", ["E"]
    for symbol in w:
        state = delta[(state, symbol)]
        path.append(state)
    verdict = "accept" if state == "E" else "reject"
    print(repr(w), "->".join(path), verdict)
```

```text
'' E accept
'abaa' E->O->O->E->O reject
'abab' E->O->O->E->E accept
'bbb' E->E->E->E accept
```

---

## 4. Pushdown Automaton

A finite control plus a **stack**. One move reads an input symbol (or nothing), pops the top symbol and pushes a string.

### Worked Example 2: a^n b^n

Strategy:

1. Push `A` for each `a`.
2. Pop one `A` for each `b`.
3. Accept if the input ends exactly when the `A`s run out.

On `aabb` the stack goes: bottom only, `A`, `AA`, `A`, bottom only. Accept.

A finite automaton cannot do this: it would need a different state for every possible count.

---

## 5. Turing Machine

A finite control with a read and write head on an unbounded tape. In one move it reads the cell, writes a symbol, moves **left or right** and changes state.

### Worked Example 3: a^n b^n c^n

1. Mark one `a` as `X`.
2. Move right and mark one `b` as `Y`.
3. Move right and mark one `c` as `Z`.
4. Go back and repeat.
5. When no `a` remains, accept if no unmarked `b` or `c` remains.

A PDA cannot do this: after matching `a`s with `b`s its stack no longer remembers $n$.

---

## 6. Machines With Output

| Machine | Output depends on | Output length for input of length n |
| :--- | :--- | :---: |
| Moore machine | state only | $n + 1$ |
| Mealy machine | state and input symbol | $n$ |
| TM transducer | whatever is left on the tape | any |

---

## 7. Power and Decidability

| Question | FA | PDA | TM |
| :--- | :---: | :---: | :---: |
| Does $M$ accept $w$? | decidable | decidable | **undecidable** |
| Is $L(M)$ empty? | decidable | decidable | undecidable |
| Are $L(M_1)$ and $L(M_2)$ equal? | decidable | undecidable (decidable for DPDA) | undecidable |

More power costs analysability.

---

## 8. Choosing a Model

Ask what must be remembered while scanning:

| Must remember | Model |
| :--- | :--- |
| a fixed amount (last few symbols, a remainder) | FA |
| an unbounded count or nesting, used in reverse order | PDA |
| several counts, or must revisit and change data | TM |

- $\{w \mid w \text{ ends in } 01\}$: FA.
- $\{ww^R\}$: nondeterministic PDA.
- $\{ww\}$: needs more than a stack, so LBA or TM.

---

## 9. Common Mistakes

- Thinking a finite automaton is weak because it has few states. The limit is that the number is **fixed** in advance.
- Saying a real computer is a Turing machine. A computer has finite memory; the TM is the idealisation with no limit.
- Assuming nondeterminism never matters. It does for PDAs.
- Reading "nondeterministic" as "random". No probabilities are involved.

---

## Exam notes

**Memorise**

- FA, PDA, LBA, TM with their memory and language class.
- DFA = NFA and DTM = NTM in power; DPDA is weaker than PDA.
- A configuration captures the whole state of a computation.

**Likely questions**

1. Why can an FA not recognise $a^n b^n$?
   - It has finitely many states, so two different counts of `a` must share a state.
2. What does a PDA add to an FA?
   - A stack with last in, first out access.
3. Which model is used in a compiler's scanner and which in its parser?
   - Scanner: FA. Parser: deterministic PDA.
4. Which model captures the notion of an algorithm?
   - The Turing machine (Church Turing thesis).
