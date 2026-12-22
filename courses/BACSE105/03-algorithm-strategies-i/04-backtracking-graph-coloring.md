**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Backtracking: Graph Coloring

## 1. Introduction and Definition
**Graph Coloring** is a problem of assigning colors to certain elements of a graph subject to certain constraints. **Vertex coloring** is the most common form, where the objective is to assign colors to each vertex of a graph such that no two adjacent vertices share the same color. 

The **m-Coloring Problem** asks whether it is possible to color a given graph $G=(V, E)$ using at most $m$ different colors. If we want to find the minimum number of colors needed to color the graph, we are looking for the **Chromatic Number** of the graph.

**Backtracking** solves this by assigning colors one by one to different vertices. Before assigning a color to a vertex, we check if it is safe (i.e., no adjacent vertex has the same color). If it is safe, we assign the color and recursively process the next vertex. If we find that a color leads to a dead end, we backtrack and try a different color.

## 2. Importance and Practical Applications
- **Map Coloring:** Assigning colors to countries on a map so that no two adjacent countries have the same color.
- **Scheduling Problems:** Scheduling exams for university courses where no student can take two exams simultaneously (vertices are courses, edges are conflicts).
- **Register Allocation:** In compiler optimization, assigning a large number of target program variables to a small number of CPU registers.
- **Frequency Assignment:** Assigning frequencies to cell towers such that overlapping towers don't interfere.

## 3. Key Concepts
- **Adjacency Matrix/List:** Representation of the graph to quickly check if an edge exists between two vertices.
- **Color Array:** An array `color[]` where `color[i]` stores the color assigned to vertex `i`.
- **Safe State Check:** A function that checks if the current color assignment to a vertex violates the graph coloring property.
- **State Space Tree:** The tree of possible assignments. The root represents no assignments. Each level represents assigning colors to the $i$-th vertex.

## 4. Step-by-Step Algorithm
1. Start with the first vertex (index 0).
2. For the current vertex, try all colors from $1$ to $m$.
3. Before assigning a color $c$, check if it's safe (i.e., no adjacent vertex has color $c$).
4. If it's safe:
   - Assign color $c$ to the current vertex.
   - Recursively call the algorithm for the next vertex.
   - If the recursive call returns true (a solution is found), return true.
   - If the recursive call returns false, backtrack (remove color $c$ and try the next color).
5. If all colors have been tried for the current vertex and none work, return false (backtrack to the previous vertex).
6. If all vertices have been successfully colored, return true.

## 5. Code Snippet (C)
```c
#include <stdio.h>
#include <stdbool.h>

#define V 4 // Number of vertices

// Check if it's safe to assign color `c` to `vertex`
bool isSafe(int vertex, int graph[V][V], int color[], int c) {
    for (int i = 0; i < V; i++) {
        if (graph[vertex][i] && color[i] == c) {
            return false;
        }
    }
    return true;
}

// Recursive backtracking function
bool graphColoringUtil(int graph[V][V], int m, int color[], int vertex) {
    // Base case: If all vertices are assigned a color
    if (vertex == V) {
        return true;
    }

    // Try different colors for the current vertex
    for (int c = 1; c <= m; c++) {
        if (isSafe(vertex, graph, color, c)) {
            color[vertex] = c; // Assign color

            // Recur to assign colors to the rest of the vertices
            if (graphColoringUtil(graph, m, color, vertex + 1)) {
                return true;
            }

            // If assigning color c doesn't lead to a solution, remove it
            color[vertex] = 0; // Backtrack
        }
    }

    // If no color can be assigned to this vertex
    return false;
}

int main() {
    /* Create following graph and test whether it is 3 colorable
      (3)---(2)
       |   / |
       |  /  |
       | /   |
      (0)---(1)
    */
    int graph[V][V] = {
        {0, 1, 1, 1},
        {1, 0, 1, 0},
        {1, 1, 0, 1},
        {1, 0, 1, 0},
    };
    int m = 3; // Number of colors
    int color[V] = {0}; // Initialize all color values as 0

    if (graphColoringUtil(graph, m, color, 0)) {
        printf("Solution exists. Colors assigned:\n");
        for (int i = 0; i < V; i++) printf("Vertex %d ---> Color %d\n", i, color[i]);
    } else {
        printf("Solution does not exist.\n");
    }

    return 0;
}
```

## 6. Complexity Analysis
- **Time Complexity:** $O(m^V)$, where $m$ is the number of colors and $V$ is the number of vertices. In the worst-case scenario, the algorithm will try all $m$ colors for all $V$ vertices, creating a state space tree with $m^V$ leaves.
- **Space Complexity:** $O(V)$. This is the space required for the `color` array and the maximum depth of the recursion stack, which is equal to the number of vertices $V$.
