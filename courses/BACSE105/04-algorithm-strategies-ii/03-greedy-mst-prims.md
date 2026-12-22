**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Greedy Technique: Minimum Spanning Tree (Prim’s)

Welcome class. Following our discussion on Minimum Spanning Trees (MST) and Kruskal's algorithm, today we look at an alternative greedy approach to the exact same problem: **Prim's Algorithm**.

---

## 1. Introduction to Prim's Algorithm

Just like Kruskal's, Prim's algorithm finds the Minimum Spanning Tree for a connected, weighted, undirected graph. 

While Kruskal's algorithm builds a forest of many small trees and merges them together, **Prim's algorithm builds a single tree, starting from an arbitrary root node, and grows it outward one vertex at a time.**

**Practical Use Cases:**
Prim's algorithm shares the same real-world applications as any MST algorithm (network design, laying cables, pipeline routing). However, because of how it explores graphs, Prim's is often the preferred choice for **dense graphs** (where there are many edges, $E \approx V^2$).

## 2. The Greedy Strategy in Prim's Algorithm

Prim's logic is highly localized and intuitive:
Imagine you have a group of cities already connected to the power grid (the MST), and a group of cities that are not yet connected. 
**"Always find the cheapest edge that connects a city *already on the grid* to a city *not yet on the grid*, and add that edge to the grid."**

By strictly selecting edges that bridge the growing tree with unvisited vertices, Prim's inherently avoids creating cycles. You never check an edge between two cities already in the tree.

---

## 3. Key Data Structures

To efficiently find the "cheapest edge bridging the tree to non-tree vertices", we need specific data structures:

1.  **Min-Priority Queue (Min-Heap):** Used to quickly retrieve the edge with the minimum weight that connects to a new vertex.
2.  **Visited Array (Boolean Array):** To keep track of which vertices have already been incorporated into our growing MST. If a vertex is "visited", we do not add edges leading to it, naturally preventing cycles.

---

## 4. Step-by-Step Algorithm

Given a graph $G = (V, E)$:

1.  **Initialize:** 
    *   Choose an arbitrary starting vertex.
    *   Create a boolean array `visited[]` set to `False` for all vertices.
    *   Create a Min-Priority Queue (`pq`) to store edges in the format `(weight, current_vertex, next_vertex)`.
2.  **Start:** 
    *   Mark the starting vertex as `visited`.
    *   Push all edges connected to the starting vertex into the `pq`.
3.  **Iterate:** While the `pq` is not empty:
    *   Extract the edge with the lowest weight `(weight, u, v)` from the `pq` (where $u$ is in the MST, and $v$ is the destination).
    *   If $v$ is already `visited`, ignore this edge and continue (this prevents cycles).
    *   If $v$ is **not** `visited`:
        *   Add the edge `(u, v)` to our final MST list.
        *   Mark $v$ as `visited`.
        *   Explore all edges leaving $v$. If an adjacent vertex $w$ is not visited, push the edge `(weight_of_vw, v, w)` into the `pq`.
4.  **Terminate:** The loop naturally finishes when all reachable vertices are visited and processed.

---

## 5. Code Implementation (C)

```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

#define MAX_VERTICES 256

struct Edge {
    int weight;
    char u, v;
};

struct MinHeap {
    int size;
    int capacity;
    struct Edge *array;
};

struct MinHeap* createMinHeap(int capacity) {
    struct MinHeap* minHeap = (struct MinHeap*)malloc(sizeof(struct MinHeap));
    minHeap->size = 0;
    minHeap->capacity = capacity;
    minHeap->array = (struct Edge*)malloc(capacity * sizeof(struct Edge));
    return minHeap;
}

void swapEdge(struct Edge* a, struct Edge* b) {
    struct Edge t = *a;
    *a = *b;
    *b = t;
}

void minHeapify(struct MinHeap* minHeap, int idx) {
    int smallest = idx;
    int left = 2 * idx + 1;
    int right = 2 * idx + 2;

    if (left < minHeap->size && minHeap->array[left].weight < minHeap->array[smallest].weight)
        smallest = left;

    if (right < minHeap->size && minHeap->array[right].weight < minHeap->array[smallest].weight)
        smallest = right;

    if (smallest != idx) {
        swapEdge(&minHeap->array[smallest], &minHeap->array[idx]);
        minHeapify(minHeap, smallest);
    }
}

struct Edge extractMin(struct MinHeap* minHeap) {
    struct Edge temp = minHeap->array[0];
    minHeap->array[0] = minHeap->array[minHeap->size - 1];
    --minHeap->size;
    minHeapify(minHeap, 0);
    return temp;
}

void insertMinHeap(struct MinHeap* minHeap, struct Edge edge) {
    ++minHeap->size;
    int i = minHeap->size - 1;

    while (i && edge.weight < minHeap->array[(i - 1) / 2].weight) {
        minHeap->array[i] = minHeap->array[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    minHeap->array[i] = edge;
}

// Simple adjacency matrix graph for demonstration
int graph[MAX_VERTICES][MAX_VERTICES];
int v_count_total = 4;
char vertices[] = {'A', 'B', 'C', 'D'};

void prims_mst(char start_node) {
    struct Edge mst[MAX_VERTICES];
    int mst_size = 0;
    bool visited[MAX_VERTICES] = {false};
    struct MinHeap* pq = createMinHeap(100);

    // 1. Initialize with the start node
    visited[(int)start_node] = true;
    int visited_count = 1;

    for (int i = 0; i < v_count_total; i++) {
        char neighbor = vertices[i];
        if (graph[(int)start_node][(int)neighbor] != 0) {
            struct Edge e = {graph[(int)start_node][(int)neighbor], start_node, neighbor};
            insertMinHeap(pq, e);
        }
    }

    // 2. Grow the tree
    while (pq->size > 0) {
        struct Edge edge = extractMin(pq);

        // If destination is already in the tree, skip to avoid cycles
        if (visited[(int)edge.v]) {
            continue;
        }

        // Include edge in MST
        mst[mst_size++] = edge;
        visited[(int)edge.v] = true;
        visited_count++;

        // Stop early if MST includes all vertices (optional optimization)
        if (visited_count == v_count_total) {
            break;
        }

        // Add edges from the newly added vertex 'v'
        for (int i = 0; i < v_count_total; i++) {
            char neighbor = vertices[i];
            if (graph[(int)edge.v][(int)neighbor] != 0 && !visited[(int)neighbor]) {
                struct Edge new_e = {graph[(int)edge.v][(int)neighbor], edge.v, neighbor};
                insertMinHeap(pq, new_e);
            }
        }
    }

    printf("Edges in MST: [");
    for (int i = 0; i < mst_size; i++) {
        printf("('%c', '%c', %d)", mst[i].u, mst[i].v, mst[i].weight);
        if (i < mst_size - 1) printf(", ");
    }
    printf("]\n");
}

int main() {
    // Example Usage
    // A: 65, B: 66, C: 67, D: 68
    graph['A']['B'] = 1; graph['A']['C'] = 4; graph['A']['D'] = 3;
    graph['B']['A'] = 1; graph['B']['D'] = 2;
    graph['C']['A'] = 4; graph['C']['D'] = 5;
    graph['D']['A'] = 3; graph['D']['B'] = 2; graph['D']['C'] = 5;

    prims_mst('A');
    // Expected: [('A', 'B', 1), ('B', 'D', 2), ('A', 'C', 4)]
    
    return 0;
}
```

---

## 6. Complexity Analysis

Let $V$ be the number of vertices and $E$ be the number of edges.

*   **Time Complexity:** $O(E \log V)$
    In the worst case, every edge is added to the priority queue once. Inserting into or extracting from a heap of size up to $E$ takes $O(\log E)$. Since $E \le V^2$, $\log E$ is strictly bounded by $2 \log V$. Therefore, heap operations take $O(\log V)$. We do this for $E$ edges, yielding a total time complexity of $O(E \log V)$.
    *(Note: With a more advanced Fibonacci Heap, Prim's can be optimized to $O(E + V \log V)$, which makes it significantly faster for dense graphs where $E$ is large).*
*   **Space Complexity:** $O(V + E)$
    *   The Priority Queue can hold up to $E$ edges in the worst case, requiring $O(E)$ space.
    *   The visited set and the graph representation (adjacency list) require $O(V + E)$ space.

## Summary: Prim's vs. Kruskal's
Both are greedy algorithms that compute the MST. 
*   **Prim’s** grows a single tree vertex by vertex. It is generally faster for **dense graphs** (especially if implemented with an adjacency matrix or Fibonacci heap).
*   **Kruskal’s** grows a forest edge by edge. It relies on sorting all edges, making it simpler to implement and generally faster for **sparse graphs**.
