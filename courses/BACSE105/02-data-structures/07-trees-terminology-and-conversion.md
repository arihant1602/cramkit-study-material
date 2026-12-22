**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Trees: Terminology, types, General tree to Binary tree conversion

## Introduction
A **Tree** is a non-linear, hierarchical data structure that simulates a tree structure with a set of connected nodes. Unlike arrays or linked lists, trees are used to represent data that has a hierarchical relationship, such as file systems, organizational charts, or family trees.

---

## 1. Tree Terminology

To understand trees, one must be familiar with the standard vocabulary:

- **Node:** The fundamental entity that contains the data and pointers to other nodes.
- **Root:** The topmost node in the tree. It has no parent.
- **Parent Node:** A node that has branches extending to other nodes (its children).
- **Child Node:** A node that is a descendant of another node.
- **Siblings:** Nodes that share the exact same parent.
- **Leaf (External Node):** A node with no children (its degree is 0).
- **Internal Node:** Any node that has at least one child (not a leaf).
- **Edge:** The connection/link between a parent and a child.
- **Path:** A sequence of nodes connected by edges.
- **Depth of a node:** The number of edges from the root to that specific node. (Root depth = 0).
- **Height of a node:** The number of edges on the longest path from that node to a leaf.
- **Height of a Tree:** The height of its root node.
- **Degree of a node:** The number of children a node has.
- **Subtree:** A tree consisting of a node and all of its descendants.

---

## 2. Types of Trees

Trees come in many variations depending on their constraints:

1. **General Tree:** A tree where a node can have an arbitrary number of children (no limits).
2. **Binary Tree:** A tree where every node has **at most two children** (referred to as the left child and the right child).
3. **Full (or Strict) Binary Tree:** Every node has exactly 0 or 2 children. No node has just 1 child.
4. **Complete Binary Tree:** All levels of the tree are fully filled, except possibly the last level, which is filled from left to right.
5. **Perfect Binary Tree:** All internal nodes have 2 children, and all leaves are at the exact same depth.
6. **Binary Search Tree (BST):** A binary tree where the left child's value is less than the parent's, and the right child's value is greater.
7. **Balanced Tree:** A tree where the height of the left and right subtrees of any node differ by no more than a specific margin (e.g., AVL Trees, Red-Black Trees).

---

## 3. General Tree to Binary Tree Conversion

A General Tree (also called an N-ary tree) allows nodes to have any number of children. However, standard binary tree algorithms cannot be run on general trees. 

We can systematically convert any General Tree into a structurally equivalent Binary Tree using the **First Child / Next Sibling representation** (also known as the Left-Child Right-Sibling representation).

### Conversion Algorithm (Left-Child Right-Sibling)

To map a General Tree to a Binary Tree:
1. **Left Pointer = First Child:** The left pointer of a node in the binary tree will point to its **first (leftmost) child** from the general tree.
2. **Right Pointer = Next Sibling:** The right pointer of a node in the binary tree will point to its **immediate right sibling** from the general tree.

### Step-by-Step Example

**General Tree:**
```text
      A
   /  |  \
  B   C   D
 / \      |
E   F     G
```

**Conversion Steps:**
1. `A` is the root. It has children `B, C, D`. 
2. In the Binary Tree, `A`'s left child becomes `B`.
3. `B`'s right sibling is `C`, so `C` becomes `B`'s right child.
4. `C`'s right sibling is `D`, so `D` becomes `C`'s right child.
5. `B` has children `E` and `F`. `B`'s left child becomes `E`.
6. `E`'s right sibling is `F`, so `F` becomes `E`'s right child.
7. `D` has child `G`. `D`'s left child becomes `G`.

**Resulting Binary Tree:**
```text
      A
     /
    B
   / \
  E   C
   \   \
    F   D
       /
      G
```

### C Implementation of General to Binary Tree Conversion Structure

```c
#include <stdio.h>
#include <stdlib.h>

// Represents a node in the Binary Tree (Left-Child Right-Sibling)
struct TreeNode {
    char data;
    struct TreeNode* leftChild;
    struct TreeNode* rightSibling;
};

struct TreeNode* createNode(char val) {
    struct TreeNode* newNode = (struct TreeNode*)malloc(sizeof(struct TreeNode));
    newNode->data = val;
    newNode->leftChild = NULL;
    newNode->rightSibling = NULL;
    return newNode;
}

int main() {
    // Constructing the converted tree from the example above
    struct TreeNode* A = createNode('A');
    struct TreeNode* B = createNode('B');
    struct TreeNode* C = createNode('C');
    struct TreeNode* D = createNode('D');
    struct TreeNode* E = createNode('E');
    struct TreeNode* F = createNode('F');
    struct TreeNode* G = createNode('G');

    A->leftChild = B;
    B->rightSibling = C;
    C->rightSibling = D;
    B->leftChild = E;
    E->rightSibling = F;
    D->leftChild = G;

    printf("Root is %c, Left Child is %c, Next Sibling of Left Child is %c\n", 
           A->data, A->leftChild->data, A->leftChild->rightSibling->data);

    return 0;
}
```

### Why do this?
- **Memory Efficiency:** A general tree node needs an array or linked list of pointers to children, wasting space. The binary representation guarantees exactly two pointers per node.
- **Algorithm Reuse:** It allows us to apply well-understood binary tree algorithms (like traversals) to general hierarchical data.