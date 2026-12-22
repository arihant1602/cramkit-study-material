**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Independent Set, Clique

Welcome! Today we will explore two fundamental concepts in graph theory that are deeply intertwined and notoriously difficult to solve optimally: the **Independent Set** and the **Clique**. Both of these represent classic **NP-Complete** problems. Let's dive into their definitions, applications, and how they relate to one another.

## 1. Independent Set

### Definition
In a given undirected graph $G = (V, E)$, an **Independent Set** is a subset of vertices $S \subseteq V$ such that **no two vertices in $S$ are connected by an edge**.
*   In simpler terms, if you select a group of vertices to be your Independent Set, you cannot have any lines (edges) drawn directly between any pair of vertices in that group. They are completely isolated from each other *within the set*.

### The Problem Variations
*   **Maximal Independent Set:** An independent set to which no more vertices can be added without violating the rule. (Easy to find: just pick a vertex, remove its neighbors, and repeat).
*   **Maximum Independent Set Problem (Optimization):** Find the independent set with the largest possible number of vertices in the entire graph. (This is **NP-hard**).
*   **Independent Set Problem (Decision Version):** Given a graph $G$ and an integer $k$, does there exist an independent set of size at least $k$? (This is **NP-Complete**).

### Real-world Analogy
Imagine assigning radio frequencies to broadcasting towers.
*   **Vertices:** The broadcasting towers.
*   **Edges:** Drawn between two towers if their broadcasting ranges overlap (meaning they would interfere if they used the same frequency).
*   **Independent Set:** A group of towers that do not overlap with each other. Therefore, you can assign the *same* radio frequency to all towers in this independent set without any interference! The Maximum Independent Set helps you save the most frequencies.

Here is a simple C code verifier to check if a proposed subset of vertices forms a valid independent set:

```c
#include <stdio.h>
#include <stdbool.h>

#define MAX_V 100

// Verifies if the given subset of vertices is an independent set
bool verify_independent_set(bool graph[MAX_V][MAX_V], int subset[], int subset_size) {
    for (int i = 0; i < subset_size; i++) {
        for (int j = i + 1; j < subset_size; j++) {
            int u = subset[i];
            int v = subset[j];
            // If any two vertices in the subset have an edge, it's not independent
            if (graph[u][v]) {
                return false;
            }
        }
    }
    return true;
}
```

---

## 2. Clique

### Definition
In a given undirected graph $G = (V, E)$, a **Clique** is a subset of vertices $C \subseteq V$ such that **every two distinct vertices in $C$ are connected by an edge**.
*   In graph theory terms, a clique is a subset of vertices that induces a **complete subgraph**. Every vertex in the clique is "friends" with every other vertex in the clique.

### The Problem Variations
*   **Maximal Clique:** A clique that cannot be extended by adding another adjacent vertex.
*   **Maximum Clique Problem (Optimization):** Find the clique with the largest possible number of vertices in the entire graph. (This is **NP-hard**).
*   **Clique Problem (Decision Version):** Given a graph $G$ and an integer $k$, does there exist a clique of size at least $k$? (This is **NP-Complete**).

### Real-world Analogy
Think of a social network like Facebook.
*   **Vertices:** People.
*   **Edges:** Drawn if two people are friends.
*   **Clique:** A group of people where *everyone* in the group is friends with *everyone else* in the group. A tight-knit friend group! Finding the Maximum Clique means finding the largest tightly-knit community in the network.

Here is a simple C verifier that checks if a proposed subset of vertices actually forms a valid clique:

```c
#include <stdio.h>
#include <stdbool.h>

#define MAX_V 100

// Verifies if the given subset of vertices forms a clique
bool verify_clique(bool graph[MAX_V][MAX_V], int subset[], int subset_size) {
    for (int i = 0; i < subset_size; i++) {
        for (int j = i + 1; j < subset_size; j++) {
            int u = subset[i];
            int v = subset[j];
            // If any two distinct vertices in the subset do not have an edge, it's not a clique
            if (!graph[u][v]) {
                return false;
            }
        }
    }
    return true;
}
```

---

## 3. The Beautiful Relationship: Complements

The most fascinating aspect of Independent Sets and Cliques is that they are two sides of the exact same coin. We relate them using the concept of a **Complement Graph**.

### The Complement Graph ($G'$)
Given a graph $G = (V, E)$, its complement graph $G' = (V, E')$ has the exact same vertices, but the edges are reversed:
*   If an edge exists between $u$ and $v$ in $G$, it does **not** exist in $G'$.
*   If an edge does **not** exist between $u$ and $v$ in $G$, it **does** exist in $G'$.

### The Theorem
**A subset of vertices $S$ is an Independent Set in graph $G$ if and only if $S$ is a Clique in the complement graph $G'$.**

*   **Why?** By definition, vertices in an Independent Set in $G$ have NO edges between them. Therefore, in the complement graph $G'$, those exact same vertices will have ALL possible edges between them, which perfectly defines a Clique!

### Algorithmic Consequence
Because of this perfect mathematical mirror, if you have an algorithm to solve the Maximum Clique problem, you automatically have an algorithm to solve the Maximum Independent Set problem! You simply:
```c
#include <stdio.h>
#include <stdbool.h>

#define MAX_V 100

// Assume max_clique function exists and returns the size of the maximum clique
int max_clique(int num_vertices, bool graph[MAX_V][MAX_V], int clique_set[]);

int max_independent_set(int num_vertices, bool graph[MAX_V][MAX_V], int independent_set[]) {
    bool complement_graph[MAX_V][MAX_V];

    // Compute the complement graph G'
    for (int i = 0; i < num_vertices; i++) {
        for (int j = 0; j < num_vertices; j++) {
            if (i == j) {
                complement_graph[i][j] = false;
            } else {
                complement_graph[i][j] = !graph[i][j];
            }
        }
    }

    // Run Clique algorithm on G' to find the largest Independent Set in G
    return max_clique(num_vertices, complement_graph, independent_set);
}
```

Because transforming a graph to its complement takes polynomial time ($O(V^2)$), we say that Independent Set and Clique are **polynomially reducible** to each other.

---

## 4. Complexity Analysis

*   **Time Complexity (Exact Solution):** Both problems require checking all possible subsets of vertices in the worst case. For a graph with $V$ vertices, there are $2^V$ subsets. Therefore, a brute-force approach takes $O(V^2 \cdot 2^V)$ time. This is strictly exponential and intractable for large graphs.
*   **Space Complexity:** Storing the graph takes $O(V^2)$ for an adjacency matrix or $O(V+E)$ for an adjacency list. The recursive call stack for brute force takes $O(V)$ space.

Since finding exact solutions is NP-hard, computer scientists use **Approximation Algorithms** or **Heuristics** (like greedy algorithms or genetic algorithms) to find "good enough" cliques or independent sets in practical time.