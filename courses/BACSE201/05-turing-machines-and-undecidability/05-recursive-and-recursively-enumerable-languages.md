---
title: "Recursive, Recursively Enumerable and Non Recursive Languages"
summary: "Deciders and recognisers, closure properties with proofs, the complement theorem, a language that is not recursively enumerable and the universal language."
---

# Recursive, Recursively Enumerable and Non Recursive Languages

---

## 1. Definitions

| Class | Machine condition | Also called |
| :--- | :--- | :--- |
| **Recursive** | some TM accepts $L$ and **halts on every input** | decidable |
| **Recursively enumerable (RE)** | some TM accepts exactly $L$; on other inputs it may loop | recognisable, semi decidable |
| **Non recursive** | no TM decides $L$ | undecidable |
| **Non RE** | no TM accepts $L$ | not even semi decidable |

```mermaid
flowchart TD
    A["All languages"] --> N["Not RE: example Ld"]
    A --> RE["Recursively enumerable"]
    RE --> REC["Recursive: decidable"]
    RE --> U["RE but not recursive: example Lu"]
```

### Why "enumerable"

$L$ is RE iff some TM can **list** its members (an enumerator).

- From an enumerator: on input $w$, run it and accept if $w$ appears.
- From a recogniser: **dovetail**. In stage $k$, run the machine for $k$ steps on each of the first $k$ strings and print those accepted. Every member appears at some stage, and no single looping input blocks the others.

---

## 2. Closure Properties

| Operation | Recursive | RE |
| :--- | :---: | :---: |
| union, intersection | yes | yes |
| complement | yes | **no** |
| concatenation, star | yes | yes |

**Complement of recursive.** Take a decider and swap accept and reject. It still always halts. $\blacksquare$

**Union of RE.** Run $M_1$ and $M_2$ **in parallel**, one step each, and accept if either accepts. Running them one after the other fails, since $M_1$ may never stop. $\blacksquare$

**Intersection of RE.** Run $M_1$; if it accepts, run $M_2$; accept if it accepts. $\blacksquare$

---

## 3. The Complement Theorem

**Theorem.** If both $L$ and $\overline{L}$ are RE, then $L$ is recursive.

**Proof.** Let $M_1$ accept $L$ and $M_2$ accept $\overline{L}$. Build $M$ that runs both in parallel on $w$. Every $w$ is in exactly one of the two languages, so one of the machines eventually accepts. If $M_1$ accepts, $M$ accepts; if $M_2$ accepts, $M$ rejects. So $M$ always halts and decides $L$. $\blacksquare$

**Consequence:** for any $L$, exactly one holds:

1. $L$ and $\overline{L}$ both recursive;
2. neither is RE;
3. one is RE but not recursive, and the other is not RE.

---

## 4. A Language That Is Not RE

Use the enumerations $w_i$ and $M_i$ from the encoding topic. Define the **diagonalisation language**

$$L_d = \{ w_i \mid w_i \notin L(M_i) \}$$

**Theorem.** $L_d$ is not RE.

**Proof.** Suppose $L_d = L(M)$ for a TM $M$. $M$ has a code, so $M = M_j$ for some $j$. Ask whether $w_j \in L_d$.

- If $w_j \in L_d$, then by definition $w_j \notin L(M_j) = L_d$.
- If $w_j \notin L_d$, then $w_j \notin L(M_j)$, so by definition $w_j \in L_d$.

Both cases are contradictions. So no TM accepts $L_d$. $\blacksquare$

---

## 5. The Universal Language: RE but Not Recursive

$$L_u = \{ \langle M, w \rangle \mid M \text{ accepts } w \}$$

**$L_u$ is RE:** the universal TM accepts it.

**$L_u$ is not recursive.** Suppose a decider $H$ exists for $L_u$. Build $D$ that on input $w_i$:

1. forms $\langle M_i, w_i \rangle$;
2. runs $H$ on it;
3. **accepts if H rejects**, and rejects if $H$ accepts.

$D$ halts always and accepts $w_i$ iff $w_i \notin L(M_i)$. So $D$ decides $L_d$, contradicting that $L_d$ is not even RE. $\blacksquare$

**Corollary:** $\overline{L_u}$ is not RE (else $L_u$ would be recursive by the complement theorem).

---

## 6. Worked Examples: Classify

| Language | Class | Reason |
| :--- | :--- | :--- |
| $\{a^nb^nc^n\}$ | recursive | the marking TM always halts |
| $\{\langle M, w\rangle \mid M \text{ accepts } w \text{ within 100 moves}\}$ | recursive | simulate 100 moves |
| $L_u$ | RE, not recursive | section 5 |
| $\overline{L_u}$ | not RE | corollary |
| $L_d$ | not RE | section 4 |
| $\overline{L_d} = \{w_i \mid w_i \in L(M_i)\}$ | RE, not recursive | universal TM accepts it; if recursive then $L_d$ would be too |

---

## 7. Common Mistakes

- "RE" does not mean "recursive". Recursive is the **smaller** class.
- Running two recognisers one after another for a union.
- Claiming RE is closed under complement.
- Saying an RE language has no TM. It has one; it just may not halt on non members.

---

## Exam notes

**Memorise**

- Definitions, the complement theorem and both diagonal proofs.

**Likely questions**

1. Difference between recursive and RE?
   - A decider halts on every input; a recogniser may loop on non members.
2. If $L$ is RE and not recursive, what is $\overline{L}$?
   - Not RE.
3. Is every CFL recursive?
   - Yes, by CYK.
4. Is every subset of a recursive language recursive?
   - No. $L_u \subseteq \{0,1\}^*$.
