---
title: "Reducibility"
summary: "Many one reductions, the reduction theorem with proof, complete reductions for emptiness and related problems, and Rice theorem."
---

# Reducibility

A **reduction** turns instances of one problem into instances of another, so that a solver for the second would solve the first.

---

## 1. Definition

$A \le_m B$ ($A$ reduces to $B$) if there is a **computable total** function $f$ with

$$w \in A \iff f(w) \in B$$

```mermaid
flowchart LR
    w["instance w of A"] --> f["computable f"] --> fw["instance f(w) of B"] --> D["solver for B"] --> ans["same yes or no answer for w"]
```

---

## 2. The Reduction Theorem

**Theorem.** Let $A \le_m B$.

1. If $B$ is recursive then $A$ is recursive.
2. If $B$ is RE then $A$ is RE.

**Proof.** Let $M_B$ accept $B$. $M_A$ on $w$ computes $f(w)$ (this always halts) and runs $M_B$ on it. $M_A$ accepts $w$ iff $f(w) \in B$ iff $w \in A$. If $M_B$ always halts, so does $M_A$. $\blacksquare$

**Used in contrapositive form:**

- $A$ undecidable and $A \le_m B$ gives $B$ **undecidable**.
- $A$ not RE and $A \le_m B$ gives $B$ **not RE**.

> [!IMPORTANT]
> Direction: reduce the **known hard** problem **to** the new one. Reducing the new problem to a hard one proves nothing.

Also $A \le_m B$ iff $\overline{A} \le_m \overline{B}$, with the same $f$.

---

## 3. Worked Example 1: Non Emptiness

$$L_{ne} = \{ M \mid L(M) \ne \varnothing \}, \qquad L_e = \{ M \mid L(M) = \varnothing \}$$

**$L_{ne}$ is RE:** on input $M$, dovetail $M$ over all strings; accept if any string is accepted.

**$L_{ne}$ is not recursive:** reduce $L_u$ to it. Given $\langle M, w \rangle$, construct the code of $M'$:

> On input $x$: ignore $x$. Run $M$ on $w$. If $M$ accepts, accept.

- If $M$ accepts $w$, then $L(M') = \Sigma^*$, which is non empty.
- If not, then $L(M') = \varnothing$.

So $\langle M, w\rangle \in L_u \iff M' \in L_{ne}$. Writing down $M'$ is mechanical (we do not run it), so $f$ is computable. $\blacksquare$

**$L_e$ is not RE:** it is the complement of $L_{ne}$ (up to invalid codes, which have empty language). If both were RE, $L_{ne}$ would be recursive. $\blacksquare$

---

## 4. Worked Example 2: Does M Accept the Empty String?

$A_\varepsilon = \{M \mid \varepsilon \in L(M)\}$. Use the same $M'$: it accepts $\varepsilon$ iff $M$ accepts $w$. Hence $L_u \le_m A_\varepsilon$, and $A_\varepsilon$ is undecidable. $\blacksquare$

## 5. Worked Example 3: Is L(M) Regular?

Given $\langle M, w\rangle$, build $M'$:

> On input $x$: if $x$ has the form $0^n1^n$, accept. Otherwise run $M$ on $w$ and accept if it accepts.

- $M$ accepts $w$: $L(M') = \Sigma^*$, **regular**.
- $M$ does not: $L(M') = \{0^n1^n\}$, **not regular**.

So "is $L(M)$ regular?" is undecidable. $\blacksquare$

---

## 6. Rice Theorem

**Theorem.** Every **non trivial** property of the **languages** of Turing machines is undecidable.

A property $P$ is a set of RE languages. It is non trivial if some RE language has it and some does not. $L_P = \{M \mid L(M) \in P\}$.

**Proof.** First suppose $\varnothing \notin P$. Pick $L_0 \in P$ with TM $M_0$ (exists by non triviality). Reduce $L_u$ to $L_P$: from $\langle M, w\rangle$ build $M'$:

> On input $x$: run $M$ on $w$. If it accepts, run $M_0$ on $x$ and accept if $M_0$ accepts.

- $M$ accepts $w$: $L(M') = L_0 \in P$.
- Otherwise: $L(M') = \varnothing \notin P$.

So $\langle M,w\rangle \in L_u \iff M' \in L_P$, and $L_P$ is undecidable.

If $\varnothing \in P$, apply the above to the complement property $\overline{P}$, which does not contain $\varnothing$ and is non trivial. So $L_{\overline{P}}$ is undecidable, hence so is its complement $L_P$. $\blacksquare$

### Applying it

| Question about $M$ | Rice applies? | Verdict |
| :--- | :---: | :--- |
| Is $L(M)$ finite? | yes | undecidable |
| Is $L(M)$ context free? | yes | undecidable |
| Does $L(M)$ contain `101`? | yes | undecidable |
| Does $M$ have 5 states? | **no** (about the machine) | decidable |
| Does $M$ run more than 100 steps on $\varepsilon$? | **no** | decidable |
| Is $L(M)$ RE? | no (trivially true) | decidable |

---

## 7. Common Mistakes

- Reducing in the wrong direction.
- Running $M$ on $w$ **inside the function $f$**. $f$ only writes a program.
- Using Rice for properties of the machine rather than of its language.
- Forgetting that the reduction must handle both yes and no cases.

---

## Exam notes

**Memorise**

- Definition of $\le_m$, the theorem, and the "ignore input, simulate M on w" construction.
- Rice theorem statement.

**Likely questions**

1. To show $B$ undecidable, which direction?
   - Reduce a known undecidable $A$ to $B$.
2. Is $L_e$ RE?
   - No.
3. Is equivalence of two TMs decidable?
   - No: $L_e$ reduces to it by comparing with a TM that accepts nothing.
4. What makes a property trivial?
   - All RE languages have it, or none do.
