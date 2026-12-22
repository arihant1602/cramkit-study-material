**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Graph: Terminology and representation

## Introduction
A **Graph** is a non-linear data structure consisting of **vertices** (or nodes) and **edges** that connect these vertices. Graphs are extremely versatile and are used to model pairwise relations between objects, such as computer networks, social networks, and transportation systems.

Formally, a graph $G$ is an ordered pair $G = (V, E)$, where $V$ is a set of vertices and $E$ is a set of edges connecting the vertices.

---

## 1. Graph Terminology

- **Vertex (Node):** The fundamental unit of a graph.
- **Edge:** A line connecting two vertices. 
- **Directed Graph (Digraph):** A graph where edges have a direction (represented by an arrow). E.g., a one-way street.
- **Undirected Graph:** A graph where edges have no direction. The relationship is bidirectional.
- **Weighted Graph:** A graph where each edge has a numerical value (weight or cost) associated with it, representing distance, cost, or time.
- **Unweighted Graph:** A graph where edges do not have weights (or all weights are considered to be 1).
- **Adjacent Vertices (Neighbors):** Two vertices are adjacent if there is an edge directly connecting them.
- **Degree of a Vertex:** 
  - In an undirected graph, it is the number of edges incident to the vertex.
  - In a directed graph, we have **In-degree** (number of incoming edges) and **Out-degree** (number of outgoing edges).
- **Path:** A sequence of vertices where each adjacent pair is connected by an edge.
- **Cycle:** A path that starts and ends at the same vertex, containing at least one edge. A graph without cycles is called **Acyclic**.
- **Connected Graph:** An undirected graph where there is a path between every pair of vertices.

---

## 2. Graph Representation

How do we store a graph in a computer's memory? There are two primary methods: **Adjacency Matrix** and **Adjacency List**.

### A. Adjacency Matrix
A 2D array of size $V \times V$ (where $V$ is the number of vertices).
- `matrix[i][j] = 1` if there is an edge from vertex `i` to vertex `j`.
- `matrix[i][j] = 0` if there is no edge.
- For weighted graphs, `matrix[i][j] = weight`.

**Example:**
For an undirected graph with edges (0,1), (0,2), (1,2):
```text
    0 1 2
  -------
0 | 0 1 1
1 | 1 0 1
2 | 1 1 0
```

**Pros:**
- Checking if an edge exists between `i` and `j` is $O(1)$.
- Easy to implement.

**Cons:**
- Takes $O(V^2)$ space, which is highly inefficient for sparse graphs (graphs with few edges).
- Iterating over all neighbors of a vertex takes $O(V)$ time.

### B. Adjacency List
An array of lists (or a hash map of lists). The array has size $V$. The list at `array[i]` contains all the adjacent vertices of vertex `i`.

**Example:**
For the same graph:
```text
0: -> 1 -> 2
1: -> 0 -> 2
2: -> 0 -> 1
```

**Pros:**
- Space efficient for sparse graphs. Space complexity is $O(V + E)$.
- Iterating over all neighbors of a vertex takes $O(\text{Degree}(V))$ time.

**Cons:**
- Checking if a specific edge (i, j) exists takes $O(\text{Degree}(i))$ time, which is slower than a matrix.

### C Implementation of Graph Representations

```c
#include <stdio.h>
#include <stdlib.h>

#define V 3

// Adjacency Matrix Representation
void printMatrix(int matrix[V][V]) {
    printf("Adjacency Matrix:\n");
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            printf("%d ", matrix[i][j]);
        }
        printf("\n");
    }
}

// Adjacency List Representation
struct Node {
    int dest;
    struct Node* next;
};

struct AdjList {
    struct Node *head;
};

struct Graph {
    int numVertices;
    struct AdjList* array;
};

struct Node* newAdjListNode(int dest) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->dest = dest;
    newNode->next = NULL;
    return newNode;
}

struct Graph* createGraph(int vertices) {
    struct Graph* graph = (struct Graph*)malloc(sizeof(struct Graph));
    graph->numVertices = vertices;
    graph->array = (struct AdjList*)malloc(vertices * sizeof(struct AdjList));
    for (int i = 0; i < vertices; ++i)
        graph->array[i].head = NULL;
    return graph;
}

void addEdge(struct Graph* graph, int src, int dest) {
    // Add an edge from src to dest
    struct Node* newNode = newAdjListNode(dest);
    newNode->next = graph->array[src].head;
    graph->array[src].head = newNode;

    // Since graph is undirected, add an edge from dest to src also
    newNode = newAdjListNode(src);
    newNode->next = graph->array[dest].head;
    graph->array[dest].head = newNode;
}

void printGraph(struct Graph* graph) {
    printf("Adjacency List:\n");
    for (int v = 0; v < graph->numVertices; ++v) {
        struct Node* pCrawl = graph->array[v].head;
        printf("\n Adjacency list of vertex %d\n head ", v);
        while (pCrawl) {
            printf("-> %d", pCrawl->dest);
            pCrawl = pCrawl->next;
        }
        printf("\n");
    }
}

int main() {
    // Adjacency Matrix
    int matrix[V][V] = {
        {0, 1, 1},
        {1, 0, 1},
        {1, 1, 0}
    };
    printMatrix(matrix);

    // Adjacency List
    struct Graph* graph = createGraph(V);
    addEdge(graph, 0, 1);
    addEdge(graph, 0, 2);
    addEdge(graph, 1, 2);
    printGraph(graph);

    return 0;
}
```

---

## Practical Examples and Use Cases
- **Social Networks (Facebook/LinkedIn):** Vertices are people, edges are friendships or connections. (Undirected graph).
- **Web Page Navigation (Google Search):** Vertices are web pages, edges are hyperlinks. (Directed graph).
- **Maps and Navigation (Google Maps):** Vertices are intersections/cities, edges are roads. Edges are weighted by distance or traffic time. (Weighted graph).
- **Recommendation Systems:** Bipartite graphs mapping users to items they might like.