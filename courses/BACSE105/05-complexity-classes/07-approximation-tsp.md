**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Approximation Algorithm: Travelling Salesman Problem (TSP)

Welcome back, class. Today we dive into one of the most famous and notoriously difficult problems in all of computer science: the **Travelling Salesman Problem (TSP)**. Because finding the exact optimal path takes far too long for large datasets, we must turn to **Approximation Algorithms**.

## 1. The Travelling Salesman Problem (TSP)

### Definition
Imagine a salesperson who needs to visit a set of cities and return home.
*   **Given:** A list of cities and the distances (or costs) between each pair of cities.
*   **Goal:** Find the shortest possible route that visits every city **exactly once** and returns to the origin city.
*   In graph theory terms: Find the minimum weight **Hamiltonian cycle** in a complete weighted graph.

Here is a simple C verifier that checks if a proposed route is a valid TSP tour and calculates its total distance:

```c
#include <stdio.h>
#include <stdbool.h>

#define MAX_CITIES 100

// Verifies if the tour visits all cities exactly once and calculates the total distance
double verify_tsp_tour(int num_cities, double graph[MAX_CITIES][MAX_CITIES], int tour[]) {
    bool visited[MAX_CITIES] = {false};
    double total_distance = 0.0;

    for (int i = 0; i < num_cities; i++) {
        int current_city = tour[i];
        int next_city = tour[i + 1];

        if (visited[current_city]) return -1.0; // Invalid: city visited more than once
        visited[current_city] = true;

        total_distance += graph[current_city][next_city];
    }

    // Check if the tour returns to the origin
    if (tour[num_cities] != tour[0]) return -1.0;

    // Ensure all cities were visited
    for (int i = 0; i < num_cities; i++) {
        if (!visited[i]) return -1.0;
    }

    return total_distance;
}
```

### Why is it so hard?
TSP is an **NP-hard** problem. To find the optimal route through $n$ cities, a brute-force approach must check $(n-1)! / 2$ possible routes. For just 20 cities, that's over $6 \times 10^{16}$ routes! No supercomputer can evaluate this in a reasonable time.

---

## 2. Metric TSP vs. General TSP

Before approximating, we must define the rules of our universe.
*   **General TSP:** The distances between cities can be anything. *Fact: Unless P=NP, there is no polynomial-time approximation algorithm for the General TSP with any constant bound.*
*   **Metric TSP:** This is the version we usually care about in the real world. It follows the **Triangle Inequality**: the direct distance between city A and city C is always less than or equal to the distance of going from A to B and then B to C.
    *   $Distance(A, C) \le Distance(A, B) + Distance(B, C)$
    *   For Metric TSP, we *can* find excellent approximation algorithms.

---

## 3. The 2-Approximation Algorithm for Metric TSP

We will focus on a beautiful, elegant algorithm that guarantees a path no worse than **twice** the length of the optimal path.

### Key Concept: Minimum Spanning Tree (MST)
To build our TSP tour, we will use a Minimum Spanning Tree (MST). An MST connects all vertices in a graph with the minimum possible total edge weight, but it's not a cycle.

### Step-by-Step Algorithm
```c
#include <stdio.h>
#include <stdbool.h>

#define MAX_CITIES 100

// Assume helper functions are defined elsewhere
void find_mst(int num_cities, double graph[MAX_CITIES][MAX_CITIES], int mst[MAX_CITIES]);
void eulerian_tour(int num_cities, int mst[MAX_CITIES], int tour[MAX_CITIES * 2], int *tour_len);

void tsp_approximation(int num_cities, double graph[MAX_CITIES][MAX_CITIES], int final_tour[MAX_CITIES + 1]) {
    int mst[MAX_CITIES];
    find_mst(num_cities, graph, mst);

    int tour[MAX_CITIES * 2];
    int tour_len;
    eulerian_tour(num_cities, mst, tour, &tour_len);

    bool visited[MAX_CITIES] = {false};
    int path_idx = 0;

    for (int i = 0; i < tour_len; i++) {
        int city = tour[i];
        if (!visited[city]) {
            visited[city] = true;
            final_tour[path_idx++] = city;
        }
    }
    
    // Return to the origin city
    final_tour[path_idx] = final_tour[0];
}
```

---

## 4. Trace Example

1.  Imagine 4 cities forming a square with side length 1, and diagonals of length 1.41.
2.  **MST:** Connect 3 sides. Total weight = 3.
3.  **Duplicate:** Walk down the MST and back up. Route goes A -> B -> C -> D -> C -> B -> A. Length = 6.
4.  **Shortcut:** A -> B -> C -> D -> (skip C, skip B) -> A.
5.  **Final TSP Tour:** A -> B -> C -> D -> A.

---

## 5. Complexity and Analysis

### Time Complexity: $O(V^2 \log V)$ or $O(E \log V)$
*   Let $V$ be the number of cities (vertices) and $E$ be the number of paths (edges).
*   Finding the MST dominates the time complexity. Using Prim's or Kruskal's algorithm takes $O(E \log V)$. Since it's a complete graph, $E \approx V^2$, making it $O(V^2 \log V)$.
*   Finding the Eulerian tour and short-cutting takes $O(V)$ time.
*   Overall Time Complexity is polynomial, which is fantastic compared to $O(V!)$.

### Space Complexity: $O(V^2)$
*   We must store the graph (usually as an adjacency matrix or list), which takes $O(V^2)$ space for a complete graph.

### Why is it a 2-Approximation? (The Proof Sketch)
1.  Let $OPT$ be the weight of the optimal TSP tour.
2.  If you remove one edge from the optimal TSP tour, you get a spanning tree.
3.  Therefore, the weight of the Minimum Spanning Tree ($W_{MST}$) must be less than or equal to the optimal TSP tour: $W_{MST} \le OPT$.
4.  When we duplicate the edges of the MST, our Eulerian tour has a weight of $2 \times W_{MST}$. So, $W_{Eulerian} \le 2 \times OPT$.
5.  By applying shortcuts, the Triangle Inequality guarantees the path only gets shorter.
6.  Thus, our Final Tour $\le W_{Eulerian} \le 2 \times OPT$.
7.  **Result:** The algorithm's result is at most twice as long as the absolute best possible route!

*Note: There is a more complex algorithm called Christofides' Algorithm that achieves a 1.5-approximation ratio for Metric TSP.*