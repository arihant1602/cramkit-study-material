**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# SAT - Problem Definition and statement, 3SAT

Welcome to the cornerstone of computational complexity! Today, we are going to look at the very "Adam and Eve" of NP-Complete problems: the **Boolean Satisfiability Problem (SAT)**, and its famous offspring, **3-SAT**. If you understand these, you understand the foundation upon which the entire theory of NP-Completeness is built.

## 1. Boolean Logic Refresher

Before defining SAT, let's quickly review some terminology from Boolean logic:
*   **Boolean Variable:** A variable that can be either `TRUE` (1) or `FALSE` (0). Let's call them $x_1, x_2, x_3...$
*   **Literal:** A variable or its negation. For example, $x_1$ is a literal, and $\neg x_1$ (NOT $x_1$) is also a literal.
*   **Clause:** A collection of literals connected by logical **OR** ($\vee$). Example: $(x_1 \vee \neg x_2 \vee x_3)$. A clause evaluates to TRUE if *at least one* literal inside it is TRUE.
*   **Conjunctive Normal Form (CNF):** A boolean formula is in CNF if it is a collection of clauses connected by logical **AND** ($\wedge$). Example: $(x_1 \vee x_2) \wedge (\neg x_1 \vee x_3) \wedge (\neg x_2 \vee \neg x_3)$.

---

## 2. The SAT Problem (Boolean Satisfiability)

### Definition
The **SAT problem** asks a very simple question: Given a boolean formula in Conjunctive Normal Form (CNF), is there any possible assignment of TRUE/FALSE values to its variables that makes the entire formula evaluate to TRUE?

If such an assignment exists, the formula is **Satisfiable**. If no combination works, it is **Unsatisfiable**.

### Example 1: Satisfiable
Formula: $F = (x_1 \vee x_2) \wedge (\neg x_1 \vee x_2)$
*   Let's try assigning $x_1 = FALSE$ and $x_2 = TRUE$.
*   Clause 1: $(FALSE \vee TRUE) = TRUE$
*   Clause 2: $(\neg FALSE \vee TRUE) = (TRUE \vee TRUE) = TRUE$
*   Entire Formula: $TRUE \wedge TRUE = TRUE$.
*   Since we found an assignment that works, the formula is **Satisfiable**.

### Example 2: Unsatisfiable
Formula: $F = (x_1) \wedge (\neg x_1)$
*   If $x_1 = TRUE$, the first clause is TRUE, but the second is FALSE. Formula = FALSE.
*   If $x_1 = FALSE$, the first clause is FALSE. Formula = FALSE.
*   No assignment works. The formula is **Unsatisfiable**.

### Why is SAT important?
SAT is historically monumental. In 1971, Stephen Cook (and independently Leonid Levin) proved the **Cook-Levin Theorem**, stating that **SAT is NP-Complete**. It was the very first problem proven to be so. They showed that the logic of *any* non-deterministic Turing machine (any problem in NP) can be translated into a massive boolean formula.

---

## 3. 3-SAT: The Streamlined Cousin

While SAT allows clauses of any length, working with arbitrary lengths can be messy when designing mathematical reductions. This is where **3-SAT** comes in.

### Definition
The **3-SAT problem** is a restricted version of SAT where **every single clause must contain exactly 3 literals**.

*   Example of 3-SAT: $(x_1 \vee x_2 \vee \neg x_3) \wedge (\neg x_1 \vee x_4 \vee x_5) \wedge (x_2 \vee \neg x_4 \vee \neg x_5)$

### The Surprising Truth
You might think that restricting the clauses to exactly 3 variables makes the problem easier. It does not! **3-SAT is also NP-Complete.**
It turns out that any arbitrary SAT formula can be mathematically converted into a strictly 3-SAT formula in polynomial time. Therefore, 3-SAT is just as hard as general SAT.

*(Note: Interestingly, 2-SAT—where every clause has exactly 2 literals—is actually in class P and can be solved in polynomial time! The jump from 2 to 3 creates a massive leap in complexity).*

---

## 4. Complexity Analysis

### Time Complexity
*   Let $n$ be the number of distinct boolean variables.
*   Since each variable can be either TRUE or FALSE, there are $2^n$ possible assignments to check.
*   In the worst case, a brute-force algorithm must check every single assignment. Checking an assignment takes time proportional to the length of the formula $O(m)$ where $m$ is the number of clauses.
*   Therefore, the worst-case time complexity is **$O(m \cdot 2^n)$**. This is purely exponential.

Here is a short, simple C code implementation to evaluate a specific 3-SAT formula for a given assignment, representing how an algorithm might check a single combination in exponential time:

```c
#include <stdio.h>
#include <stdbool.h>

// Example 3-SAT Formula: F = (x1 || x2 || !x3) && (!x1 || x4 || x5)
bool evaluate_3sat(bool x1, bool x2, bool x3, bool x4, bool x5) {
    bool clause1 = x1 || x2 || !x3;
    bool clause2 = !x1 || x4 || x5;
    return clause1 && clause2;
}

int main() {
    // Example assignment
    bool is_satisfiable = evaluate_3sat(true, false, true, false, false);
    printf("Is assignment satisfying? %s\n", is_satisfiable ? "Yes" : "No");
    return 0;
}
```

### Space Complexity
*   The space needed is simply to store the formula and the current variable assignment being evaluated, which takes polynomial space **$O(n + m)$**.

### Practical Impact
Even though SAT is NP-Complete, it is incredibly important in modern computer science. Hardware verification, artificial intelligence, and software testing rely heavily on answering SAT questions. Because of this, massive amounts of research have gone into building "SAT Solvers"—highly optimized heuristic programs that, while not mathematically perfect for the worst-case, can solve many real-world SAT formulas with thousands of variables in mere seconds!