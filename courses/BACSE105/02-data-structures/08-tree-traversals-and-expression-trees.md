**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Tree Traversals, Expression trees, Binary tree construction from traversals

## Introduction to Tree Traversals
Unlike linear data structures (arrays, linked lists) which have only one logical way to traverse them, trees can be traversed in multiple ways. A traversal systematically visits every node in a tree exactly once.

For binary trees, the most common traversals are Depth-First Traversals, classified by when the "Root" (the current node) is visited relative to its "Left" and "Right" children.

---

## 1. Tree Traversals

### A. Preorder Traversal (Root, Left, Right)
1. Visit the root node.
2. Recursively traverse the left subtree.
3. Recursively traverse the right subtree.
- **Use Case:** Used to create a copy of the tree or get a prefix expression.

### B. Inorder Traversal (Left, Root, Right)
1. Recursively traverse the left subtree.
2. Visit the root node.
3. Recursively traverse the right subtree.
- **Use Case:** In a Binary Search Tree (BST), an inorder traversal yields the elements in **ascending sorted order**.

### C. Postorder Traversal (Left, Right, Root)
1. Recursively traverse the left subtree.
2. Recursively traverse the right subtree.
3. Visit the root node.
- **Use Case:** Used to delete the tree (since children must be deleted before the parent) or get a postfix expression.

**Time Complexity:** For all three, it is $O(N)$ because every node is visited once. Space complexity is $O(H)$ for the recursive call stack, where $H$ is the height of the tree.

### C Implementation of Tree Traversals

```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* left;
    struct Node* right;
};

struct Node* createNode(int data) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;
    newNode->left = NULL;
    newNode->right = NULL;
    return newNode;
}

void preorderTraversal(struct Node* root) {
    if (root != NULL) {
        printf("%d ", root->data);
        preorderTraversal(root->left);
        preorderTraversal(root->right);
    }
}

void inorderTraversal(struct Node* root) {
    if (root != NULL) {
        inorderTraversal(root->left);
        printf("%d ", root->data);
        inorderTraversal(root->right);
    }
}

void postorderTraversal(struct Node* root) {
    if (root != NULL) {
        postorderTraversal(root->left);
        postorderTraversal(root->right);
        printf("%d ", root->data);
    }
}

int main() {
    struct Node* root = createNode(1);
    root->left = createNode(2);
    root->right = createNode(3);
    root->left->left = createNode(4);
    root->left->right = createNode(5);

    printf("Preorder traversal: ");
    preorderTraversal(root);
    printf("\n");

    printf("Inorder traversal: ");
    inorderTraversal(root);
    printf("\n");

    printf("Postorder traversal: ");
    postorderTraversal(root);
    printf("\n");

    return 0;
}
```

---

## 2. Expression Trees

An **Expression Tree** is a specific type of binary tree used to represent mathematical expressions in memory.

### Structure
- **Leaf Nodes:** Represent operands (e.g., numbers or variables like `A`, `B`, `5`).
- **Internal Nodes:** Represent operators (e.g., `+`, `-`, `*`, `/`).

### Relationship with Traversals
Traversing an expression tree yields the expression in different notations:
- **Inorder Traversal:** Yields the **Infix expression** (e.g., `A + B`). Note: To be perfectly mathematically correct, parentheses must be added during the traversal.
- **Preorder Traversal:** Yields the **Prefix expression** (e.g., `+ A B`).
- **Postorder Traversal:** Yields the **Postfix expression** (e.g., `A B +`).

### Building an Expression Tree from Postfix
You can easily build an expression tree from a postfix string using a Stack:
1. Scan postfix string left to right.
2. If operand, create a single-node tree and push onto stack.
3. If operator, create a node, pop two trees from the stack, attach them as left and right children, and push the new tree back onto the stack.

### C Implementation of Expression Tree from Postfix

```c
#include <stdio.h>
#include <stdlib.h>
#include <ctype.h>

struct TreeNode {
    char value;
    struct TreeNode *left, *right;
};

struct TreeNode* createNode(char val) {
    struct TreeNode* node = (struct TreeNode*)malloc(sizeof(struct TreeNode));
    node->value = val;
    node->left = node->right = NULL;
    return node;
}

struct TreeNode* buildExpressionTree(char postfix[]) {
    struct TreeNode* stack[100];
    int top = -1;
    for (int i = 0; postfix[i] != '\0'; i++) {
        struct TreeNode* node = createNode(postfix[i]);
        if (isalnum(postfix[i])) {
            stack[++top] = node;
        } else {
            node->right = stack[top--];
            node->left = stack[top--];
            stack[++top] = node;
        }
    }
    return stack[top];
}
```

---

## 3. Binary Tree Construction from Traversals

A single traversal (like Inorder or Preorder) is **not enough** to uniquely reconstruct a binary tree. However, if you are given **Inorder** along with either **Preorder** or **Postorder**, you can reconstruct the exact tree.

### Constructing from Inorder and Preorder

**Logic:**
- In Preorder (`Root, Left, Right`), the **first element** is always the root of the tree/subtree.
- In Inorder (`Left, Root, Right`), if you find that root element, everything to its left belongs to the left subtree, and everything to its right belongs to the right subtree.

**Algorithm:**
1. Pick the next element from the Preorder array to be the current root node.
2. Find the index of this root element in the Inorder array.
3. Elements left of the index in Inorder form the left subtree. Elements right of the index form the right subtree.
4. Recursively call the algorithm to build the left child using the left portion of Inorder.
5. Recursively call the algorithm to build the right child using the right portion of Inorder.

### Constructing from Inorder and Postorder
The logic is almost identical, but since Postorder is `Left, Right, Root`, the **last element** of the Postorder array is the root. You process the Postorder array in reverse (right-to-left) and build the right subtree before the left subtree.

### C Implementation of Tree Construction (Inorder & Preorder)

```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node* createNode(int data) {
    struct Node* node = (struct Node*)malloc(sizeof(struct Node));
    node->data = data;
    node->left = node->right = NULL;
    return node;
}

int search(int arr[], int start, int end, int value) {
    for (int i = start; i <= end; i++) {
        if (arr[i] == value) return i;
    }
    return -1;
}

struct Node* buildTree(int in[], int pre[], int inStrt, int inEnd) {
    static int preIndex = 0;
    if (inStrt > inEnd) return NULL;
    
    struct Node* tNode = createNode(pre[preIndex++]);
    if (inStrt == inEnd) return tNode;
    
    int inIndex = search(in, inStrt, inEnd, tNode->data);
    tNode->left = buildTree(in, pre, inStrt, inIndex - 1);
    tNode->right = buildTree(in, pre, inIndex + 1, inEnd);
    return tNode;
}
```
