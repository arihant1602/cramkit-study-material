**Up:** [[Discrete Mathematics]]

Here is a comprehensive study guide containing the fundamental theory for your discrete mathematics topics, followed by 20 challenging, subjective questions (with detailed solutions) modeled after your reference exams.

---

### **Basic Theory Primer**

#### **1. Statement Calculus & Normal Forms**

- **Logical Connectives:** Conjunction ($\land$, AND), Disjunction ($\lor$, OR), Negation ($\sim$ or $\neg$, NOT), Implication ($\rightarrow$, IF-THEN), Biconditional ($\leftrightarrow$, IFF).
    
- **Principal Disjunctive Normal Form (PDNF):** The sum (disjunction) of minterms. A minterm is a conjunction ($\land$) of all variables in the formula, each either affirmed or negated. It represents the rows of the truth table that evaluate to True.
    
- **Principal Conjunctive Normal Form (PCNF):** The product (conjunction) of maxterms. A maxterm is a disjunction ($\lor$) of all variables. It represents the rows of the truth table that evaluate to False.
    
- **Algebraic Method:** Use laws like De Morgan's ($\sim(P \lor Q) \equiv \sim P \land \sim Q$), Distributive ($P \lor (Q \land R) \equiv (P \lor Q) \land (P \lor R)$), Implication ($P \rightarrow Q \equiv \sim P \lor Q$), and Double Negation to expand formulas without truth tables.
    

#### **2. Inference Theory of Statement Calculus**

- **Rules of Inference:** * _Modus Ponens (MP):_ $P, P \rightarrow Q \Rightarrow Q$
    
    - _Modus Tollens (MT):_ $\sim Q, P \rightarrow Q \Rightarrow \sim P$
        
    - _Hypothetical Syllogism (HS):_ $P \rightarrow Q, Q \rightarrow R \Rightarrow P \rightarrow R$
        
    - _Disjunctive Syllogism (DS):_ $P \lor Q, \sim P \Rightarrow Q$
        
- **Direct Proof:** Derive the conclusion sequentially using axioms, premises, and rules of inference.
    
- **Indirect Proof (Proof by Contradiction):** To prove $P \Rightarrow C$, assume the negation of the conclusion ($\sim C$) as an additional premise and deduce a contradiction (e.g., $R \land \sim R$).
    
- **Inconsistent Premises:** A set of premises is inconsistent if they logically lead to a contradiction.
    

#### **3. Inference Theory of Predicate Calculus**

- **Quantifiers:** Universal ($(\forall x)$ or $(x)$ "for all") and Existential ($(\exists x)$ "there exists").
    
- **Instantiation & Generalization:**
    
    - _Universal Instantiation (UI):_ $(x)P(x) \Rightarrow P(c)$ for any arbitrary or specific $c$.
        
    - _Universal Generalization (UG):_ $P(c)$ for an arbitrary $c \Rightarrow (x)P(x)$.
        
    - _Existential Instantiation (EI):_ $(\exists x)P(x) \Rightarrow P(c)$ for some _specific, previously unused_ $c$.
        
    - _Existential Generalization (EG):_ $P(c)$ for some $c \Rightarrow (\exists x)P(x)$.
        

---

### **20 Advanced Subjective Questions & Solutions (10 Marks Each)**

#### **Part 1: Normal Forms**

**Q1. Obtain the PDNF and PCNF of the formula $S = (P \rightarrow (Q \land R)) \land (\sim P \rightarrow (\sim Q \land \sim R))$ without using truth tables.**

**Solution:**

1. Eliminate implications: $S \equiv (\sim P \lor (Q \land R)) \land (P \lor (\sim Q \land \sim R))$
    
2. Distribute: $S \equiv ((\sim P \lor Q) \land (\sim P \lor R)) \land ((P \lor \sim Q) \land (P \lor \sim R))$
    
    This is in CNF. To get PCNF, expand missing variables:
    
    $(\sim P \lor Q \lor (R \land \sim R)) \equiv (\sim P \lor Q \lor R) \land (\sim P \lor Q \lor \sim R)$.
    
    Do this for all clauses.
    
    PCNF terms: $(\sim P \lor Q \lor R) \land (\sim P \lor Q \lor \sim R) \land (\sim P \lor \sim Q \lor R) \land (P \lor \sim Q \lor R) \land (P \lor \sim Q \lor \sim R) \land (P \lor Q \lor \sim R)$.
    
3. For PDNF, find the remaining minterms (the maxterms not in PCNF translate to minterms in PDNF):
    
    The maxterms present are $M_1, M_2, M_3, M_4, M_5, M_6$. The missing are $M_0$ and $M_7$.
    
    PDNF is the sum of minterms $m_0 \lor m_7$:
    
    PDNF $\equiv (\sim P \land \sim Q \land \sim R) \lor (P \land Q \land R)$.
    

**Q2. Determine whether $(P \lor Q) \land (\sim P \lor R) \rightarrow (Q \lor R)$ is a tautology by converting its negation to PCNF.**

**Solution:**

Let $S$ be the statement. If $S$ is a tautology, $\sim S$ is a contradiction (its PCNF will contain all maxterms, or its PDNF is empty).

$\sim S \equiv ((P \lor Q) \land (\sim P \lor R)) \land \sim(Q \lor R)$

$\equiv (P \lor Q) \land (\sim P \lor R) \land \sim Q \land \sim R$

Using associativity and commutativity:

$\equiv (P \lor Q) \land \sim Q \land (\sim P \lor R) \land \sim R$

Using Distributive Law:

$\equiv ((P \land \sim Q) \lor (Q \land \sim Q)) \land ((\sim P \land \sim R) \lor (R \land \sim R))$

$\equiv (P \land \sim Q) \land (\sim P \land \sim R)$

$\equiv P \land \sim P \land \sim Q \land \sim R \equiv False$.

Since $\sim S$ is a contradiction, $S$ is a tautology.

**Q3. Find the PDNF of $P \leftrightarrow Q$ and use it to show that $(P \leftrightarrow Q) \leftrightarrow ((P \land Q) \lor (\sim P \land \sim Q))$ is a tautology.**

**Solution:**

$P \leftrightarrow Q \equiv (P \rightarrow Q) \land (Q \rightarrow P)$

$\equiv (\sim P \lor Q) \land (\sim Q \lor P)$

Distribute: $\equiv (\sim P \land \sim Q) \lor (\sim P \land P) \lor (Q \land \sim Q) \lor (Q \land P)$

$\equiv (\sim P \land \sim Q) \lor (P \land Q)$. This is the PDNF.

The right side of the main statement is identically $(P \land Q) \lor (\sim P \land \sim Q)$.

Since LHS $\equiv$ RHS, LHS $\leftrightarrow$ RHS is a tautology.

**Q4. Without constructing a truth table, find the PCNF of $A \rightarrow (B \rightarrow C)$ and state its minterms.**

**Solution:**

Formula: $\sim A \lor (B \rightarrow C) \equiv \sim A \lor (\sim B \lor C) \equiv \sim A \lor \sim B \lor C$.

This is a single maxterm (already in PCNF format). It represents $M_6$ (where A=T, B=T, C=F).

Since the PCNF has 1 maxterm, the PDNF will have $8 - 1 = 7$ minterms.

The minterms are $m_0, m_1, m_2, m_3, m_4, m_5, m_7$.

**Q5. Obtain the PDNF of $(P \land Q) \lor (\sim P \land R) \lor (Q \land R)$ and simplify it.**

**Solution:**

Introduce missing variables:

$(P \land Q \land (R \lor \sim R)) \lor (\sim P \land R \land (Q \lor \sim Q)) \lor (Q \land R \land (P \lor \sim P))$

$\equiv (P \land Q \land R) \lor (P \land Q \land \sim R) \lor (\sim P \land Q \land R) \lor (\sim P \land \sim Q \land R) \lor (P \land Q \land R) \lor (\sim P \land Q \land R)$

Remove duplicates (Idempotent Law):

PDNF $\equiv (P \land Q \land R) \lor (P \land Q \land \sim R) \lor (\sim P \land Q \land R) \lor (\sim P \land \sim Q \land R)$.

This simplifies back to $(P \land Q) \lor (\sim P \land R)$ (the term $Q \land R$ is the consensus term and is redundant).

#### **Part 2: Inference Theory (Propositional)**

**Q6. Use the indirect method of proof to validate: $P \rightarrow Q, R \rightarrow S, P \lor R \Rightarrow Q \lor S$.**

**Solution:**

Assume the negation of the conclusion: $\sim(Q \lor S)$

1. $\sim(Q \lor S)$ (Assumed premise for Indirect Proof)
    
2. $\sim Q \land \sim S$ (De Morgan's on 1)
    
3. $\sim Q$ (Simplification of 2)
    
4. $\sim S$ (Simplification of 2)
    
5. $P \rightarrow Q$ (Premise)
    
6. $\sim P$ (Modus Tollens on 3, 5)
    
7. $R \rightarrow S$ (Premise)
    
8. $\sim R$ (Modus Tollens on 4, 7)
    
9. $\sim P \land \sim R$ (Conjunction of 6, 8)
    
10. $\sim(P \lor R)$ (De Morgan's on 9)
    
11. $P \lor R$ (Premise)
    
12. $(P \lor R) \land \sim(P \lor R)$ (Contradiction).
    
    Thus, $Q \lor S$ is valid.
    

**Q7. Check if the following premises are inconsistent: "If the contract is valid, then the supplier will deliver. If the supplier delivers, we will finish the project. We did not finish the project, but the contract is valid."**

**Solution:**

Let $C$: Contract is valid, $D$: Supplier delivers, $F$: Finish project.

Premises: $C \rightarrow D$, $D \rightarrow F$, $\sim F \land C$.

1. $\sim F \land C$ (Premise)
    
2. $\sim F$ (Simplification)
    
3. $C$ (Simplification)
    
4. $D \rightarrow F$ (Premise)
    
5. $\sim D$ (MT on 2, 4)
    
6. $C \rightarrow D$ (Premise)
    
7. $\sim C$ (MT on 5, 6)
    
8. $C \land \sim C$ (Conjunction of 3, 7). Contradiction.
    
    The premises are inconsistent.
    

**Q8. Prove that the premises $A \rightarrow (B \rightarrow C)$, $D \rightarrow (B \land \sim C)$, and $A \land D$ are inconsistent.**

**Solution:**

1. $A \land D$ (Premise)
    
2. $A$ (Simplification)
    
3. $D$ (Simplification)
    
4. $D \rightarrow (B \land \sim C)$ (Premise)
    
5. $B \land \sim C$ (MP on 3, 4)
    
6. $B$ (Simplification)
    
7. $\sim C$ (Simplification)
    
8. $A \rightarrow (B \rightarrow C)$ (Premise)
    
9. $B \rightarrow C$ (MP on 2, 8)
    
10. $C$ (MP on 6, 9)
    
11. $C \land \sim C$ (Conjunction of 7, 10). Contradiction!
    

**Q9. Using indirect proof, show that $P \rightarrow (Q \land R), \sim Q \Rightarrow \sim P$.**

**Solution:**

Assume the negation of the conclusion: $\sim(\sim P) \equiv P$.

1. $P$ (Assumed Premise)
    
2. $P \rightarrow (Q \land R)$ (Premise)
    
3. $Q \land R$ (MP on 1, 2)
    
4. $Q$ (Simplification)
    
5. $\sim Q$ (Premise)
    
6. $Q \land \sim Q$ (Contradiction).
    
    Therefore, $\sim P$ must be true.
    

**Q10. Translate and prove: "If the software updates, the system reboots. The system reboots only if users are notified. Users are not notified. Prove the software did not update."**

**Solution:**

$U$: Software updates. $R$: System reboots. $N$: Users are notified.

Premises: $U \rightarrow R$, $R \rightarrow N$, $\sim N$. Conclusion: $\sim U$.

1. $R \rightarrow N$ (Premise)
    
2. $\sim N$ (Premise)
    
3. $\sim R$ (MT on 1, 2)
    
4. $U \rightarrow R$ (Premise)
    
5. $\sim U$ (MT on 3, 4). Valid.
    

#### **Part 3: Inference Theory of Predicate Calculus**

**Q11. Show that $(\exists x)M(x)$ follows logically from $(x)[H(x) \rightarrow M(x)]$ and $(\exists x)H(x)$.**

**Solution:**

1. $(\exists x)H(x)$ (Premise)
    
2. $H(a)$ (Existential Instantiation on 1, for some specific 'a')
    
3. $(x)[H(x) \rightarrow M(x)]$ (Premise)
    
4. $H(a) \rightarrow M(a)$ (Universal Instantiation on 3)
    
5. $M(a)$ (Modus Ponens on 2, 4)
    
6. $(\exists x)M(x)$ (Existential Generalization on 5).
    

**Q12. Prove that the premises are inconsistent: "Every student who studies passes. Some students study and fail."**

**Solution:**

$S(x)$: x studies, $P(x)$: x passes.

Premises: $(x)[S(x) \rightarrow P(x)]$, $(\exists x)[S(x) \land \sim P(x)]$.

1. $(\exists x)[S(x) \land \sim P(x)]$ (Premise)
    
2. $S(a) \land \sim P(a)$ (EI on 1)
    
3. $S(a)$ (Simplification)
    
4. $\sim P(a)$ (Simplification)
    
5. $(x)[S(x) \rightarrow P(x)]$ (Premise)
    
6. $S(a) \rightarrow P(a)$ (UI on 5)
    
7. $P(a)$ (MP on 3, 6)
    
8. $P(a) \land \sim P(a)$ (Contradiction). The premises are inconsistent.
    

**Q13. Show that $(x)[P(x) \rightarrow Q(x)] \land (x)[Q(x) \rightarrow R(x)] \Rightarrow (x)[P(x) \rightarrow R(x)]$.**

**Solution:**

1. $(x)[P(x) \rightarrow Q(x)]$ (Premise)
    
2. $P(a) \rightarrow Q(a)$ (UI on 1, arbitrary 'a')
    
3. $(x)[Q(x) \rightarrow R(x)]$ (Premise)
    
4. $Q(a) \rightarrow R(a)$ (UI on 3, arbitrary 'a')
    
5. $P(a) \rightarrow R(a)$ (Hypothetical Syllogism on 2, 4)
    
6. $(x)[P(x) \rightarrow R(x)]$ (Universal Generalization on 5, since 'a' was arbitrary).
    

**Q14. Prove that $(x)[P(x) \lor Q(x)] \Rightarrow (x)P(x) \lor (\exists x)Q(x)$.**

**Solution:**

Use indirect proof. Assume $\sim((x)P(x) \lor (\exists x)Q(x))$.

1. $\sim(x)P(x) \land \sim(\exists x)Q(x)$ (De Morgan's)
    
2. $(\exists x)\sim P(x) \land (x)\sim Q(x)$ (Quantifier negation)
    
3. $(\exists x)\sim P(x)$ (Simplification)
    
4. $\sim P(a)$ (EI on 3)
    
5. $(x)\sim Q(x)$ (Simplification of 2)
    
6. $\sim Q(a)$ (UI on 5)
    
7. $(x)[P(x) \lor Q(x)]$ (Premise)
    
8. $P(a) \lor Q(a)$ (UI on 7)
    
9. $Q(a)$ (Disjunctive Syllogism on 4, 8)
    
10. $Q(a) \land \sim Q(a)$ (Contradiction between 6 and 9).
    

**Q15. Translate into predicate logic and prove: "All birds fly. Some animals are birds. Therefore, some animals fly."**

**Solution:**

$B(x)$: x is a bird. $F(x)$: x flies. $A(x)$: x is an animal.

Premises: $(x)[B(x) \rightarrow F(x)]$, $(\exists x)[A(x) \land B(x)]$.

Conclusion: $(\exists x)[A(x) \land F(x)]$.

1. $(\exists x)[A(x) \land B(x)]$ (Premise)
    
2. $A(c) \land B(c)$ (EI on 1)
    
3. $B(c)$ (Simplification)
    
4. $(x)[B(x) \rightarrow F(x)]$ (Premise)
    
5. $B(c) \rightarrow F(c)$ (UI on 4)
    
6. $F(c)$ (MP on 3, 5)
    
7. $A(c)$ (Simplification of 2)
    
8. $A(c) \land F(c)$ (Conjunction of 6, 7)
    
9. $(\exists x)[A(x) \land F(x)]$ (EG on 8).
    

#### **Part 4: Mixed & Advanced Application**

**Q16. Prove inconsistency: $(x)[P(x) \rightarrow Q(x)]$, $(\exists y)[\sim Q(y) \land R(y)]$, $(z)[R(z) \rightarrow P(z)]$.**

**Solution:**

1. $(\exists y)[\sim Q(y) \land R(y)]$ (Premise)
    
2. $\sim Q(a) \land R(a)$ (EI on 1)
    
3. $R(a)$ (Simplification)
    
4. $\sim Q(a)$ (Simplification)
    
5. $(z)[R(z) \rightarrow P(z)]$ (Premise)
    
6. $R(a) \rightarrow P(a)$ (UI on 5)
    
7. $P(a)$ (MP on 3, 6)
    
8. $(x)[P(x) \rightarrow Q(x)]$ (Premise)
    
9. $P(a) \rightarrow Q(a)$ (UI on 8)
    
10. $Q(a)$ (MP on 7, 9)
    
11. $Q(a) \land \sim Q(a)$ (Contradiction of 4 and 10).
    

**Q17. Using Conditional Proof, prove $P \rightarrow (Q \rightarrow R), Q \Rightarrow P \rightarrow R$.**

**Solution:**

Assume the antecedent of the conclusion as an additional premise.

1. $P$ (Assumed Premise for CP)
    
2. $P \rightarrow (Q \rightarrow R)$ (Premise)
    
3. $Q \rightarrow R$ (MP on 1, 2)
    
4. $Q$ (Premise)
    
5. $R$ (MP on 3, 4)
    
6. $P \rightarrow R$ (Conditional Proof from 1 to 5).
    

**Q18. Prove valid: $(\exists x)P(x) \rightarrow (x)Q(x), (\exists y)P(y) \Rightarrow Q(a)$.**

**Solution:**

1. $(\exists y)P(y)$ (Premise)
    
2. $(\exists x)P(x)$ (Rewrite of 1 by changing bound variable)
    
3. $(\exists x)P(x) \rightarrow (x)Q(x)$ (Premise)
    
4. $(x)Q(x)$ (MP on 2, 3)
    
5. $Q(a)$ (UI on 4). Valid.
    

**Q19. Translate and check consistency: "If anyone is happy, then everyone is happy. Some people are not happy. Someone is happy."**

**Solution:**

$H(x)$: x is happy.

Premises: $(\exists x)H(x) \rightarrow (y)H(y)$, $(\exists x)\sim H(x)$, $(\exists x)H(x)$.

1. $(\exists x)H(x)$ (Premise)
    
2. $(\exists x)H(x) \rightarrow (y)H(y)$ (Premise)
    
3. $(y)H(y)$ (MP on 1, 2)
    
4. $(\exists x)\sim H(x)$ (Premise)
    
5. $\sim H(a)$ (EI on 4)
    
6. $H(a)$ (UI on 3)
    
7. $H(a) \land \sim H(a)$ (Contradiction). Inconsistent.
    

**Q20. Prove $(x)[P(x) \rightarrow Q(x)] \rightarrow ((x)P(x) \rightarrow (x)Q(x))$ using CP.**

**Solution:**

We want to prove $A \rightarrow B$, so we assume $A$ and derive $B$. $B$ is $C \rightarrow D$, so we assume $C$ and derive $D$.

1. $(x)[P(x) \rightarrow Q(x)]$ (Assumed Premise 1)
    
2. $(x)P(x)$ (Assumed Premise 2)
    
3. $P(a)$ (UI on 2)
    
4. $P(a) \rightarrow Q(a)$ (UI on 1)
    
5. $Q(a)$ (MP on 3, 4)
    
6. $(x)Q(x)$ (UG on 5, valid since 'a' is arbitrary and not from an EI step)
    
7. $(x)P(x)  \rightarrow$(x)Q(x)  (CP from 2 to 6)
    
8. $(x)[P(x) \rightarrow Q(x)] \rightarrow ((x)P(x) \rightarrow (x)Q(x))$ (CP from 1 to 7).