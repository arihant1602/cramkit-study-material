**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Greedy Technique: Minimum Spanning Tree (Kruskal’s)

Welcome to the intersection of Graph Theory and Greedy Algorithms! Today, we will explore **Kruskal's Algorithm**, one of the foundational methods for solving the Minimum Spanning Tree (MST) problem.

---

## 1. Introduction: What is a Minimum Spanning Tree?

Before jumping into the algorithm, let's define the problem.
Imagine you are given a connected, undirected graph with weighted edges (e.g., cities connected by roads, where weights represent distances or construction costs).

A **Spanning Tree** of this graph is a subset of the graph that:
1.  Includes **all** the vertices of the original graph.
2.  Is a **tree**, meaning it is fully connected but contains **no cycles**.

If a graph has $V$ vertices, any spanning tree will have exactly $V - 1$ edges.

A **Minimum Spanning Tree (MST)** is the spanning tree where the sum of the edge weights is as small as possible.

**Practical Use Cases:**
*   **Network Design:** Laying down cables (fiber optics, electricity) to connect a set of buildings with the minimum amount of wire.
*   **Routing Protocols:** Preventing loops in computer networks (like the Spanning Tree Protocol in Ethernet switches).
*   **Clustering:** Used in data science for hierarchical clustering algorithms.

---

## 2. The Greedy Strategy in Kruskal's Algorithm

Kruskal's algorithm builds the MST edge by edge. Its greedy logic is remarkably straightforward:
**"Always pick the cheapest available edge, as long as adding it does not create a cycle."**

It doesn't matter where the edge is in the graph; it treats the graph as a forest (a collection of separate trees). Every valid edge it adds merges two smaller trees into a larger one, until all vertices are merged into a single spanning tree.

## 3. Key Concept: Disjoint-Set Data Structure (Union-Find)

The biggest challenge in Kruskal's algorithm is step 2: *How do we efficiently check if adding an edge creates a cycle?*
If an edge connects two vertices that are already in the same connected component (the same tree), adding it *will* create a cycle. 

We use a data structure called **Disjoint-Set (or Union-Find)** to manage this. It supports two main operations in near-constant time:
*   **`Find(x)`:** Determines which set (or tree) element `x` belongs to. If `Find(u) == Find(v)`, they are in the same set, and an edge between them creates a cycle.
*   **`Union(x, y)`:** Merges the sets containing `x` and `y` into a single set. We do this when we decide to include an edge in our MST.

---

## 4. Step-by-Step Algorithm

Given a graph $G = (V, E)$:

1.  **Initialize:** Create a forest where each vertex is its own separate tree. (Initialize the Disjoint-Set so every vertex is its own parent).
2.  **Sort:** Sort all the edges in the graph $E$ in non-decreasing order of their weights.
3.  **Iterate:** Loop through the sorted edges one by one, from lightest to heaviest:
    *   Take the next edge $(u, v)$ with weight $w$.
    *   Use `Find(u)` and `Find(v)` to see if $u$ and $v$ belong to different trees.
    *   If they are in **different** trees (no cycle): Add the edge $(u, v)$ to our MST result, and use `Union(u, v)` to merge their trees.
    *   If they are in the **same** tree: Discard the edge.
4.  **Terminate:** Stop when exactly $V - 1$ edges have been added to the MST.

---

## 5. Code Implementation (C)

```c
#include <stdio.h>
#include <stdlib.h>

struct Edge {
    int weight;
    char u;
    char v;
};

struct DisjointSet {
    int parent[256];
    int rank[256];
};

void initDisjointSet(struct DisjointSet *ds, char vertices[], int n) {
    for (int i = 0; i < n; i++) {
        ds->parent[(int)vertices[i]] = vertices[i];
        ds->rank[(int)vertices[i]] = 0;
    }
}

int find(struct DisjointSet *ds, int item) {
    if (ds->parent[item] != item) {
        // Path compression for faster future lookups
        ds->parent[item] = find(ds, ds->parent[item]);
    }
    return ds->parent[item];
}

void unionSets(struct DisjointSet *ds, int x, int y) {
    int root1 = find(ds, x);
    int root2 = find(ds, y);

    if (root1 != root2) {
        // Union by rank: attach smaller tree under larger tree
        if (ds->rank[root1] > ds->rank[root2]) {
            ds->parent[root2] = root1;
        } else if (ds->rank[root1] < ds->rank[root2]) {
            ds->parent[root1] = root2;
        } else {
            ds->parent[root2] = root1;
            ds->rank[root1]++;
        }
    }
}

int compareEdges(const void *a, const void *b) {
    struct Edge *edgeA = (struct Edge *)a;
    struct Edge *edgeB = (struct Edge *)b;
    return edgeA->weight - edgeB->weight;
}

void kruskals_mst(char vertices[], int v_count, struct Edge edges[], int e_count) {
    struct Edge mst[v_count];
    int mst_count = 0;

    // Step 1: Sort edges by weight
    qsort(edges, e_count, sizeof(struct Edge), compareEdges);

    struct DisjointSet ds;
    initDisjointSet(&ds, vertices, v_count);

    // Step 2: Iterate through sorted edges
    for (int i = 0; i < e_count; i++) {
        struct Edge edge = edges[i];

        // Step 3: Check for cycles
        if (find(&ds, edge.u) != find(&ds, edge.v)) {
            unionSets(&ds, edge.u, edge.v);
            mst[mst_count++] = edge;

            // Optimization: Stop early if we have V-1 edges
            if (mst_count == v_count - 1) {
                break;
            }
        }
    }

    printf("Edges in MST: [");
    for (int i = 0; i < mst_count; i++) {
        printf("(%d, '%c', '%c')", mst[i].weight, mst[i].u, mst[i].v);
        if (i < mst_count - 1) printf(", ");
    }
    printf("]\n");
}

int main() {
    char vertices[] = {'A', 'B', 'C', 'D'};
    int v_count = 4;

    struct Edge edges[] = {
        {1, 'A', 'B'}, {4, 'A', 'C'}, {3, 'A', 'D'},
        {2, 'B', 'D'}, {5, 'C', 'D'}
    };
    int e_count = 5;

    kruskals_mst(vertices, v_count, edges, e_count);
    // Expected: [(1, 'A', 'B'), (2, 'B', 'D'), (4, 'A', 'C')]
    
    return 0;
}
```

---

## 6. Complexity Analysis

Let $V$ be the number of vertices and $E$ be the number of edges.

*   **Time Complexity:** $O(E \log E)$ or $O(E \log V)$
    1.  Sorting the edges dominates the time complexity, taking $O(E \log E)$.
    2.  We iterate through the $E$ edges. For each edge, we perform Disjoint-Set operations `Find` and `Union`. With "path compression" and "union by rank", these operations take roughly $O(1)$ amortized time, technically inverse Ackermann function $\alpha(V)$. Thus, the loop takes $O(E \alpha(V))$.
    3.  Total time is $O(E \log E + E \alpha(V))$. Since $E \le V^2$, $\log E \le 2 \log V$, meaning $O(E \log E)$ is equivalent to $O(E \log V)$. Sorting is the bottleneck.
*   **Space Complexity:** $O(V + E)$
    *   $O(E)$ to store the sorted array of edges.
    *   $O(V)$ for the parent and rank arrays in the Disjoint-Set data structure.

## Summary
Kruskal's Algorithm is an elegant global greedy strategy. By sorting edges globally and using a Disjoint-Set to prevent cycles, it builds the Minimum Spanning Tree efficiently. It is particularly well-suited for **sparse graphs** where the number of edges $E$ is relatively small.
