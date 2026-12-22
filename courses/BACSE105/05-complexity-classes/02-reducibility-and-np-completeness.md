**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Reducibility and NP-completeness

Welcome back, class. In our discussion of complexity classes, we established that P represents "easy" problems and NP represents problems where solutions are "easy to check." But how do we know if a problem is truly hard? How do we prove that a problem belongs to the dreaded "NP-Complete" class? The answer lies in the elegant and powerful concept of **Reducibility**.

## 1. What is Reducibility?

In everyday life, if you encounter a new, difficult problem, you often try to turn it into a problem you already know how to solve. This is the essence of reduction.

### Definition
A problem **A** is **reducible** to problem **B** (denoted as $A \le B$) if we can use an algorithm that solves problem B to solve problem A.

More formally, for complexity analysis, we use **Polynomial-Time Reduction** ($A \le_p B$):
Problem $A$ is polynomial-time reducible to Problem $B$ if there exists a function $f$ that transforms every instance of problem $A$ into an instance of problem $B$ such that:
1.  **Transformation Time:** The transformation function $f$ runs in polynomial time.
2.  **Equivalence of Answers:** The answer to the instance of problem $A$ is "Yes" **if and only if** the answer to the transformed instance of problem $B$ is "Yes".

### The "If and Only If" (Biconditional) Rule
*   If instance $x$ for problem A has a "Yes" answer, then $f(x)$ for problem B must have a "Yes" answer.
*   If $f(x)$ for problem B has a "Yes" answer, then $x$ for problem A must have a "Yes" answer.

### Why is this important?
Think of reduction as an expression of relative difficulty. If $A \le_p B$:
*   **If B is easy, A is easy:** If we have a fast algorithm for B, we can solve A fast (transform A to B quickly, then solve B quickly).
*   **If A is hard, B must be hard:** If we know A is impossible to solve quickly, then B must also be impossible to solve quickly. (Because if B were fast, we could use it to solve A fast, contradicting the fact that A is hard!).

---

## 2. Defining NP-Completeness using Reducibility

We can now define NP-Completeness rigorously.

A problem $X$ is **NP-Complete** if:
1.  **$X \in NP$**: We can verify a "Yes" answer to $X$ in polynomial time.
2.  **Every problem $Y \in NP$ is polynomial-time reducible to $X$**: For all $Y \in NP$, $Y \le_p X$. (This property makes $X$ an "NP-Hard" problem).

### The "Boss Battle" Analogy
Imagine NP is a video game with thousands of levels (problems). An NP-Complete problem is the final boss. If you can beat the final boss (solve the NP-Complete problem in polynomial time), the game grants you a magic item that lets you instantly beat every single other level in the game (solve all NP problems in polynomial time).

---

## 3. How to Prove a New Problem is NP-Complete

Proving that *every* problem in NP reduces to your specific problem sounds impossible! Thankfully, Stephen Cook and Leonid Levin did the heavy lifting by proving the first problem (SAT) was NP-Complete from scratch.

Because reductions are **transitive** (if $A \le_p B$ and $B \le_p C$, then $A \le_p C$), we don't need to reduce every problem in NP to our new problem. We only need to reduce *one* known NP-Complete problem to it!

### The 4-Step Proof Recipe
To prove a new problem $Q$ is NP-Complete:
1.  **Prove $Q \in NP$:** Show that if someone hands you a proposed solution (a "certificate"), you can verify if it is correct in polynomial time.
2.  **Choose a Known NPC Problem:** Select a problem $P$ that is already proven to be NP-Complete (e.g., SAT, 3-SAT, Vertex Cover, Clique).
3.  **Construct the Reduction ($P \le_p Q$):** Describe an algorithm that takes any instance of the known problem $P$ and transforms it into an instance of your new problem $Q$. This transformation MUST run in polynomial time.
4.  **Prove Equivalence:** Show that the original instance of $P$ returns "Yes" *if and only if* the constructed instance of $Q$ returns "Yes".

---

## 4. Example: Reducing Independent Set to Clique

Let's look at a classic, simple reduction. We know Independent Set (IS) is NP-Complete. Let's prove Clique is NP-Complete by reducing IS to Clique ($IS \le_p Clique$).

*   **Goal:** Solve an instance of IS using a Clique solver.
*   **Instance of IS:** We are given a graph $G = (V, E)$ and an integer $k$. We want to know if there is an independent set of size $k$.
*   **The Transformation ($f$):** Take the graph $G$ and compute its **Complement Graph** $G'$. (In $G'$, an edge exists only if it did *not* exist in $G$). This takes $O(V^2)$ time, which is polynomial.

Here is a short, simple C code implementation showing this polynomial-time transformation (computing the complement graph):

```c
#include <stdio.h>
#include <stdbool.h>

#define MAX_V 100

void compute_complement_graph(int num_vertices, bool G[MAX_V][MAX_V], bool G_prime[MAX_V][MAX_V]) {
    for (int i = 0; i < num_vertices; i++) {
        for (int j = 0; j < num_vertices; j++) {
            if (i == j) {
                G_prime[i][j] = false; // No self-loops
            } else {
                G_prime[i][j] = !G[i][j];
            }
        }
    }
}
```

*   **The Transformed Instance:** Our new question for the Clique solver is: "Does the complement graph $G'$ have a Clique of size $k$?"
*   **Equivalence Proof:**
    *   (Forward) If $G$ has an independent set of size $k$, those $k$ vertices have no edges between them in $G$. Therefore, in $G'$, those same $k$ vertices have *all* possible edges between them. Thus, they form a clique of size $k$ in $G'$.
    *   (Backward) If $G'$ has a clique of size $k$, those vertices have all edges between them. Thus, in the original graph $G$, they have zero edges between them, forming an independent set of size $k$.

We have successfully shown $IS \le_p Clique$. Since IS is NP-Complete, this proves Clique is also at least as hard, making Clique NP-Complete!