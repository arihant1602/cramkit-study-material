**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Approximation Algorithm: Vertex Cover

Greetings! Let us continue our exploration of NP-hard problems. Today we will focus on graph theory by examining the **Vertex Cover** problem and a beautifully simple, yet highly effective, **Approximation Algorithm** to solve it.

## 1. Introduction to the Vertex Cover Problem

### Definition
In a graph $G = (V, E)$, consisting of a set of vertices $V$ and edges $E$:
*   A **Vertex Cover** is a subset of vertices $C \subseteq V$ such that for every edge $(u, v)$ in the graph, either vertex $u$ is in $C$, or vertex $v$ is in $C$, or both are.
*   **The Goal:** Find the Minimum Vertex Cover—the vertex cover with the smallest possible number of vertices.

### Real-world Analogy
Imagine a museum floor plan represented as a graph.
*   **Edges:** The hallways.
*   **Vertices:** The intersections where hallways meet.
*   **Problem:** You want to place security guards at intersections (vertices) such that every hallway (edge) can be seen by at least one guard. Because guards are expensive, you want to hire the minimum number of guards. This is exactly the Minimum Vertex Cover problem!

Here is a simple C code verifier to check if a proposed set of vertices is indeed a valid vertex cover:

```c
#include <stdio.h>
#include <stdbool.h>

typedef struct {
    int u, v;
} Edge;

// Verifies if the proposed subset of vertices covers all edges
bool verify_vertex_cover(int num_vertices, bool in_cover[], int num_edges, Edge edges[]) {
    for (int i = 0; i < num_edges; i++) {
        int u = edges[i].u;
        int v = edges[i].v;
        // If neither endpoint of an edge is in the cover, it's invalid
        if (!in_cover[u] && !in_cover[v]) {
            return false;
        }
    }
    return true;
}
```

### Complexity
Finding the absolute Minimum Vertex Cover is **NP-complete**. There is no known algorithm that can find the perfect minimum in polynomial time for arbitrary graphs. Thus, we use an approximation algorithm.

---

## 2. A 2-Approximation Algorithm for Vertex Cover

You might instinctively think of a greedy approach: "Just keep picking the vertex with the most edges connected to it until all edges are covered." While intuitive, that specific greedy approach actually yields an $O(\log V)$ approximation ratio.

Instead, we will use a remarkably simpler algorithm that guarantees a **2-approximation ratio**—meaning it will never choose more than twice the optimal number of vertices.

### The Algorithm Strategy: "Pick an Edge, Take Both Ends"
```c
#include <stdio.h>
#include <stdbool.h>

typedef struct {
    int u, v;
    bool is_covered;
} Edge;

void vertex_cover_approximation(int num_vertices, int num_edges, Edge edges[], bool vertex_cover[]) {
    for (int i = 0; i < num_vertices; i++) vertex_cover[i] = false;
    for (int i = 0; i < num_edges; i++) edges[i].is_covered = false;

    int covered_edges = 0;

    while (covered_edges < num_edges) {
        int u = -1, v = -1;

        // Arbitrarily pick an uncovered edge
        for (int i = 0; i < num_edges; i++) {
            if (!edges[i].is_covered) {
                u = edges[i].u;
                v = edges[i].v;
                break;
            }
        }

        if (u == -1) break; // All edges covered

        // Add both vertices to the cover
        vertex_cover[u] = true;
        vertex_cover[v] = true;

        // Remove all edges attached to u or v
        for (int i = 0; i < num_edges; i++) {
            if (!edges[i].is_covered) {
                if (edges[i].u == u || edges[i].v == u || edges[i].u == v || edges[i].v == v) {
                    edges[i].is_covered = true;
                    covered_edges++;
                }
            }
        }
    }
}
```

---

## 3. Example Trace

Consider a graph with vertices $V = \{A, B, C, D, E\}$ and edges $E = \{(A,B), (B,C), (C,D), (D,E), (B,D)\}$.

1.  **Start:** $C = \emptyset$.
2.  **Iteration 1:**
    *   Arbitrarily pick edge **(B, C)**.
    *   Add both to cover: $C = \{B, C\}$.
    *   Remove all edges touching B or C: remove (A,B), (B,C), (C,D), (B,D).
    *   Remaining edges: $E_{temp} = \{(D,E)\}$.
3.  **Iteration 2:**
    *   Pick edge **(D, E)**.
    *   Add both to cover: $C = \{B, C, D, E\}$.
    *   Remove edges touching D or E: remove (D,E).
    *   Remaining edges: $E_{temp} = \emptyset$.
4.  **End:** Algorithm returns $C = \{B, C, D, E\}$ (size 4).

*(Note: The absolute optimal cover here is just $\{B, D\}$ with size 2. Our algorithm gave 4. Since $4 \le 2 \times 2$, the 2-approximation holds true!)*

---

## 4. Complexity Analysis

### Time Complexity: $O(V + E)$
*   Let $V$ be the number of vertices and $E$ be the number of edges.
*   We iterate through the edges. When we pick an edge $(u, v)$, we must remove all adjacent edges.
*   If we use an adjacency list to represent the graph, traversing and marking edges as "covered" takes time proportional to the degrees of the vertices we pick. Over the entire while loop, we look at each edge at most a constant number of times.
*   Therefore, the algorithm runs in linear time with respect to the size of the graph: $O(V + E)$. It is blazing fast!

### Space Complexity: $O(V)$
*   We need $O(V)$ space to store the set $C$ and to keep track of which vertices/edges have been processed (e.g., using boolean arrays). The graph itself takes $O(V+E)$ space.

---

## 5. Proof of the 2-Approximation Ratio

Why does this "dumb" algorithm work so well mathematically? Let's prove it.

1.  Let $A$ be the set of edges we arbitrarily picked during the algorithm (in our example, $A = \{(B,C), (D,E)\}$).
2.  Notice a crucial property of $A$: No two edges in $A$ share a vertex. (When we picked (B,C), we deleted all other edges touching B or C. So the next edge we pick cannot possibly touch B or C). This is called a **matching**.
3.  Let $OPT$ be the size of the optimal minimum vertex cover.
4.  To cover the independent edges in our matching $A$, the optimal solution *must* pick at least one vertex from *every single edge* in $A$.
5.  Therefore, $OPT \ge |A|$ (the number of edges in $A$).
6.  How many vertices did our algorithm pick? It picked exactly 2 vertices for every edge in $A$.
7.  Therefore, $|C| = 2 \times |A|$.
8.  Substituting the inequality from step 5: $|C| \le 2 \times OPT$.

This elegantly proves that our approximation will never exceed twice the optimal size!