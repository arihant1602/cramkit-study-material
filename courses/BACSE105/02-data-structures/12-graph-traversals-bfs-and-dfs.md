**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Graph Traversals: BFS and DFS

## Introduction
Graph traversal is the process of visiting all vertices in a graph systematically. Unlike trees, graphs can contain cycles, meaning a naive traversal could easily get trapped in an infinite loop. To prevent this, graph traversal algorithms must keep track of which vertices have already been "visited."

The two primary algorithms for graph traversal are **Breadth-First Search (BFS)** and **Depth-First Search (DFS)**.

---

## 1. Breadth-First Search (BFS)

### Definition
BFS explores the graph layer by layer. Starting from a source vertex, it explores all of its immediate neighbors first, before moving on to the neighbors of those neighbors.

### Key Concepts
- It uses a **Queue** (First-In-First-Out) data structure to keep track of vertices to explore next.
- It finds the **shortest path** (in terms of the number of edges) from the source vertex to any other reachable vertex in an unweighted graph.

### BFS Algorithm
1. Initialize a boolean array `visited[]` of size $V$ to `false`.
2. Create an empty Queue `Q`.
3. Mark the starting vertex `S` as visited (`visited[S] = true`) and enqueue it into `Q`.
4. Loop while `Q` is not empty:
   - Dequeue a vertex `U` from `Q` and process it (e.g., print it).
   - For every unvisited neighbor `V` of `U`:
     - Mark `V` as visited.
     - Enqueue `V` into `Q`.

### Time and Space Complexity
- **Time Complexity:** $O(V + E)$ where $V$ is vertices and $E$ is edges (using an Adjacency List).
- **Space Complexity:** $O(V)$ for the `visited` array and the Queue.

---

## 2. Depth-First Search (DFS)

### Definition
DFS dives as deep as possible down a single branch before backtracking. It follows a path until it hits a dead end, then reverses its steps to explore other branches.

### Key Concepts
- It uses a **Stack** (Last-In-First-Out) data structure. This is most elegantly implemented using **recursion** (the call stack).
- DFS is highly effective for finding cycles, topological sorting, and solving puzzles like mazes.

### DFS Algorithm (Recursive)
1. Initialize a boolean array `visited[]` of size $V$ to `false`.
2. Define a recursive function `DFS(vertex V)`:
   - Mark `V` as visited (`visited[V] = true`) and process it.
   - For every neighbor `U` of `V`:
     - If `U` is not visited, recursively call `DFS(U)`.

### Time and Space Complexity
- **Time Complexity:** $O(V + E)$ (using an Adjacency List).
- **Space Complexity:** $O(V)$ for the `visited` array and the recursion call stack (in the worst case of a skewed graph).

### C Implementation of BFS and DFS (using Adjacency Matrix)

```c
#include <stdio.h>
#include <stdbool.h>

#define V 4

// BFS Implementation
void BFS(int graph[V][V], int startVertex) {
    bool visited[V] = {false};
    int queue[V];
    int front = 0, rear = 0;

    visited[startVertex] = true;
    queue[rear++] = startVertex;

    printf("BFS Traversal: ");
    while (front < rear) {
        int currentVertex = queue[front++];
        printf("%d ", currentVertex);

        for (int i = 0; i < V; i++) {
            if (graph[currentVertex][i] == 1 && !visited[i]) {
                visited[i] = true;
                queue[rear++] = i;
            }
        }
    }
    printf("\n");
}

// DFS Helper Function
void DFSUtil(int graph[V][V], int vertex, bool visited[V]) {
    visited[vertex] = true;
    printf("%d ", vertex);

    for (int i = 0; i < V; i++) {
        if (graph[vertex][i] == 1 && !visited[i]) {
            DFSUtil(graph, i, visited);
        }
    }
}

// DFS Implementation
void DFS(int graph[V][V], int startVertex) {
    bool visited[V] = {false};
    printf("DFS Traversal: ");
    DFSUtil(graph, startVertex, visited);
    printf("\n");
}

int main() {
    int graph[V][V] = {
        {0, 1, 1, 0},
        {1, 0, 0, 1},
        {1, 0, 0, 1},
        {0, 1, 1, 0}
    };

    BFS(graph, 0);
    DFS(graph, 0);

    return 0;
}
```

---

## Comparison Summary

| Feature | Breadth-First Search (BFS) | Depth-First Search (DFS) |
| :--- | :--- | :--- |
| **Data Structure Used** | Queue | Stack (or Recursion) |
| **Traversal Approach** | Level by Level (Wide) | Deepest node first (Deep) |
| **Shortest Path** | Finds shortest path in unweighted graphs | Does not guarantee shortest path |
| **Memory usage** | More memory (Queue can grow wide) | Less memory (Stack depth is at most $V$) |
| **Best used for...** | Social network distances, routing protocols | Maze solving, cycle detection, topological sorting |

## Practical Examples and Use Cases

- **BFS Use Cases:**
  - **Peer-to-Peer Networks:** Finding neighbor nodes (like in BitTorrent).
  - **GPS Navigation:** Finding all locations within a certain radius.
  - **Broadcasting:** Broadcasting a packet in a network routing protocol.

- **DFS Use Cases:**
  - **Path Finding:** Exploring paths in a maze.
  - **Scheduling:** Topological sorting of task dependencies (e.g., compiling code modules).
  - **Game Theory:** Exploring game trees (like Chess or Tic-Tac-Toe) using Minimax algorithms.
