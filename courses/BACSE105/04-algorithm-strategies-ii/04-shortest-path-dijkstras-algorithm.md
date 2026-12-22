**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Shortest Path: Dijkstra’s Algorithm

Welcome to a masterclass on one of the most famous and widely used algorithms in computer science: **Dijkstra's Algorithm**, named after its creator, the legendary computer scientist Edsger W. Dijkstra.

---

## 1. Introduction and The Problem

In graph theory, navigating from point A to point B efficiently is a foundational problem.
**Dijkstra's Algorithm solves the Single-Source Shortest Path (SSSP) problem.**

Given a directed or undirected graph with non-negative edge weights, Dijkstra's algorithm finds the shortest path (minimum total weight) from one starting vertex (the "source") to all other vertices in the graph.

**Practical Use Cases:**
*   **GPS and Mapping Systems:** Finding the quickest route between two locations on Google Maps or Waze (road distances or travel times act as edge weights).
*   **Network Routing:** Protocols like OSPF (Open Shortest Path First) use variations of Dijkstra's to find the most efficient path for data packets across the internet.
*   **Logistics and Flight Scheduling:** Finding the cheapest sequence of flights to reach a destination.

### The Major Constraint: Non-Negative Weights
Dijkstra's algorithm **fails** if the graph contains edges with negative weights. The algorithm's greedy nature assumes that once a shortest path to a vertex is established, it cannot be made "shorter" by taking a longer detour. Negative weights violate this assumption. (For graphs with negative weights, the Bellman-Ford algorithm is used).

---

## 2. The Greedy Strategy and Edge Relaxation

Dijkstra's algorithm is fundamentally a greedy algorithm. 
**The Greedy Choice:** Always process the nearest unvisited vertex first.

To do this, it maintains an estimate of the shortest distance from the source to every other node. Initially, this distance is 0 for the source and $\infty$ (infinity) for all others.

**Key Concept: Edge Relaxation**
Relaxation is the process of attempting to improve our current known shortest distance to a vertex. 
If we are at vertex $u$ and we are looking at a neighboring vertex $v$, we calculate a new potential distance:
`new_distance = distance_to_source[u] + weight(u, v)`

If `new_distance` is strictly less than our currently known `distance_to_source[v]`, we "relax" the edge: we update `distance_to_source[v]` to this new, better value.

---

## 3. Step-by-Step Algorithm

We use a simple **NxN Adjacency Matrix** to represent the graph and linearly scan for the unvisited vertex with the smallest tentative distance.

1.  **Initialize:**
    *   Create a `dist` array holding the shortest distance from the source to every other vertex, initialized to infinity ($\infty$), except the `source` vertex, which is set to $0$.
    *   Create a boolean `sptSet` (shortest path tree set) array initialized to `false` to track finalized vertices.
2.  **Iterate $V-1$ times:**
    *   Find the unvisited vertex $u$ (where `sptSet[u]` is false) with the minimum `dist[u]` value.
    *   Mark $u$ as processed by setting `sptSet[u] = true`.
3.  **Relax Edges:** For each adjacent vertex $v$ of $u$:
    *   If $v$ is not in `sptSet`, there is an edge from $u$ to $v$, and `dist[u] + graph[u][v] < dist[v]`:
        *   Update `dist[v] = dist[u] + graph[u][v]`.
4.  **Terminate:** After iterating, the `dist` array contains the absolute shortest paths from the source to all nodes.

---

## 4. Code Implementation (C)

```c
#include <stdio.h>
#include <stdbool.h>
#include <limits.h>

#define V 5 // Number of vertices in the graph

// Find vertex with minimum distance value
int minDistance(int dist[], bool sptSet[]) {
    int min = INT_MAX, min_index;
    for (int v = 0; v < V; v++)
        if (sptSet[v] == false && dist[v] <= min)
            min = dist[v], min_index = v;
    return min_index;
}

void dijkstra(int graph[V][V], int src) {
    int dist[V];     // Holds shortest distance from src to i
    bool sptSet[V];  // true if vertex is included in shortest path tree

    // Initialize all distances as INFINITE and sptSet[] as false
    for (int i = 0; i < V; i++) {
        dist[i] = INT_MAX;
        sptSet[i] = false;
    }

    dist[src] = 0; // Distance of source vertex from itself is always 0

    // Find shortest path for all vertices
    for (int count = 0; count < V - 1; count++) {
        int u = minDistance(dist, sptSet); // Pick minimum distance vertex
        sptSet[u] = true;                  // Mark as processed

        // Update dist value of the adjacent vertices of the picked vertex
        for (int v = 0; v < V; v++)
            // Update dist[v] only if it's not in sptSet, there is an edge from u to v,
            // and total weight of path from src to v through u is smaller than current dist[v]
            if (!sptSet[v] && graph[u][v] && dist[u] != INT_MAX && dist[u] + graph[u][v] < dist[v]) {
                dist[v] = dist[u] + graph[u][v];
            }
    }

    // Print the constructed distance array
    printf("Vertex \t Distance from Source\n");
    for (int i = 0; i < V; i++)
        printf("%d \t\t %d\n", i, dist[i]);
}

int main() {
    // Example graph represented as an adjacency matrix
    int graph[V][V] = {
        { 0, 4, 2, 0, 0 },
        { 0, 0, 5, 10, 0},
        { 0, 0, 0, 0, 3 },
        { 0, 0, 0, 0, 0 },
        { 0, 0, 0, 4, 0 }
    };

    dijkstra(graph, 0);
    return 0;
}
```

---

## 4.5. Bellman-Ford Algorithm Implementation (C)

Since the Bellman-Ford algorithm is discussed as the alternative for graphs with negative weights, here is a simple standalone implementation:

```c
#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

struct Edge {
    int u, v, weight;
};

void bellmanFord(struct Edge edges[], int V, int E, int src) {
    int dist[V];
    for (int i = 0; i < V; i++) dist[i] = INT_MAX;
    dist[src] = 0;

    // Relax all edges V - 1 times
    for (int i = 1; i <= V - 1; i++) {
        for (int j = 0; j < E; j++) {
            int u = edges[j].u;
            int v = edges[j].v;
            int weight = edges[j].weight;
            if (dist[u] != INT_MAX && dist[u] + weight < dist[v])
                dist[v] = dist[u] + weight;
        }
    }

    // Check for negative-weight cycles
    for (int i = 0; i < E; i++) {
        int u = edges[i].u;
        int v = edges[i].v;
        int weight = edges[i].weight;
        if (dist[u] != INT_MAX && dist[u] + weight < dist[v]) {
            printf("Graph contains negative weight cycle\n");
            return;
        }
    }

    printf("Vertex \t Distance from Source (Bellman-Ford)\n");
    for (int i = 0; i < V; i++)
        printf("%d \t\t %d\n", i, dist[i]);
}

int main() {
    int V = 5; // Number of vertices
    int E = 8; // Number of edges
    struct Edge edges[] = {
        {0, 1, -1}, {0, 2, 4}, {1, 2, 3}, {1, 3, 2}, 
        {1, 4, 2}, {3, 2, 5}, {3, 1, 1}, {4, 3, -3}
    };
    
    bellmanFord(edges, V, E, 0);
    return 0;
}
```

---

## 5. Complexity Analysis

Let $V$ be the number of vertices.

*   **Time Complexity:** $O(V^2)$
    With an adjacency matrix representation:
    *   Finding the minimum distance vertex takes $O(V)$ time, and we do this $V$ times, leading to $O(V^2)$.
    *   Updating the adjacent vertices takes $O(V)$ time for each of the $V$ vertices, contributing another $O(V^2)$.
    *   Thus, the total time is $O(V^2)$.
*   **Space Complexity:** $O(V^2)$
    *   The adjacency matrix representation of the graph takes $O(V^2)$ space.
    *   The `dist` and `sptSet` arrays each take $O(V)$ space.

## Summary
Dijkstra's Algorithm is a beautiful synthesis of greedy logic. By continuously branching outward from the shortest known paths and linearly scanning for the next closest vertex, it reliably calculates optimal routes across any graph with non-negative edges using a simple adjacency matrix approach.
