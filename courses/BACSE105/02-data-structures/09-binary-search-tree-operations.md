**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Binary Search Tree (BST) operations

## Definition
A **Binary Search Tree (BST)** is a node-based binary tree data structure that possesses the following properties:
1. The left subtree of a node contains only nodes with keys **less than** the node's key.
2. The right subtree of a node contains only nodes with keys **greater than** the node's key.
3. Both the left and right subtrees must also be binary search trees.
4. There are generally no duplicate nodes (though variations exist that allow them).

## Importance
BSTs combine the flexibility of insertion in linked lists with the efficiency of search in sorted arrays. They form the foundational concept behind more advanced balanced search trees like AVL and Red-Black Trees.

---

## Core Operations

### 1. Search
To search for a target key, we start at the root and recursively or iteratively traverse down the tree.
- If target < current node's key, go left.
- If target > current node's key, go right.
- If target == current node's key, the item is found.

**Time Complexity:** 
- Average: $O(\log N)$
- Worst Case (Skewed Tree): $O(N)$

### 2. Insertion
To insert a new key, we traverse the tree as if we were searching for it. When we reach a `NULL` pointer, we insert the new node there.

**Algorithm:**
1. Start at the root.
2. If the tree is empty, the new node becomes the root.
3. Otherwise, compare the new key with the root.
4. If less, go to the left child; if greater, go to the right child.
5. Repeat until a leaf is reached, and attach the new node as the appropriate child.

### 3. Deletion
Deletion is the most complex operation because the BST property must be maintained.
There are three possible cases for the node to be deleted (`N`):

- **Case 1: `N` is a leaf node (no children).**
  - Simply remove the node from the tree and set its parent's pointer to `NULL`.
- **Case 2: `N` has exactly one child.**
  - Remove `N` and link `N`'s parent directly to `N`'s child.
- **Case 3: `N` has two children.**
  - Find the **Inorder Successor** (the smallest node in `N`'s right subtree) or the **Inorder Predecessor** (the largest node in `N`'s left subtree).
  - Copy the key of the Inorder Successor/Predecessor into `N`.
  - Delete the original Inorder Successor/Predecessor (which will fall into Case 1 or Case 2).

### C Implementation Snippet - BST Operations
```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* left;
    struct Node* right;
};

struct Node* createNode(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->left = NULL;
    newNode->right = NULL;
    return newNode;
}

struct Node* insert(struct Node* root, int key) {
    if (root == NULL) return createNode(key);
    
    if (key < root->data)
        root->left = insert(root->left, key);
    else if (key > root->data)
        root->right = insert(root->right, key);
        
    return root;
}

struct Node* search(struct Node* root, int key) {
    if (root == NULL || root->data == key)
        return root;
    
    if (root->data < key)
        return search(root->right, key);
    
    return search(root->left, key);
}

struct Node* minValueNode(struct Node* node) {
    struct Node* current = node;
    while (current && current->left != NULL)
        current = current->left;
    return current;
}

struct Node* deleteNode(struct Node* root, int key) {
    if (root == NULL) return root;
    if (key < root->data)
        root->left = deleteNode(root->left, key);
    else if (key > root->data)
        root->right = deleteNode(root->right, key);
    else {
        if (root->left == NULL) {
            struct Node* temp = root->right;
            free(root);
            return temp;
        } else if (root->right == NULL) {
            struct Node* temp = root->left;
            free(root);
            return temp;
        }
        struct Node* temp = minValueNode(root->right);
        root->data = temp->data;
        root->right = deleteNode(root->right, temp->data);
    }
    return root;
}

void inorder(struct Node* root) {
    if (root != NULL) {
        inorder(root->left);
        printf("%d ", root->data);
        inorder(root->right);
    }
}

int main() {
    struct Node* root = NULL;
    root = insert(root, 50);
    insert(root, 30);
    insert(root, 20);
    insert(root, 40);
    insert(root, 70);
    insert(root, 60);
    insert(root, 80);

    printf("Inorder traversal: ");
    inorder(root);
    printf("\n");

    struct Node* found = search(root, 60);
    if (found != NULL) {
        printf("Found: %d\n", found->data);
    } else {
        printf("Not found\n");
    }

    return 0;
}
```

## Traversal operations
In addition to the core operations, BSTs support traversals.
- **Inorder Traversal (Left, Root, Right):** Produces the keys in ascending sorted order. This is one of the most useful properties of a BST.

## Time and Space Complexity Analysis
| Operation | Average Case | Worst Case |
| :--- | :--- | :--- |
| **Search** | $O(\log N)$ | $O(N)$ |
| **Insertion** | $O(\log N)$ | $O(N)$ |
| **Deletion** | $O(\log N)$ | $O(N)$ |

**Space Complexity:** $O(N)$ to store nodes. For recursive operations, auxiliary stack space is $O(h)$ where $h$ is the height of the tree.

## Practical Examples and Use Cases
- **Dynamic Sorting:** Useful when data is constantly being inserted and deleted, but you frequently need to iterate over the items in sorted order.
- **Dictionaries:** Implementing simple dictionary maps (key-value pairs) where keys can be ordered.
- **Priority queues:** While binary heaps are strictly better for normal priority queues, BSTs can be used to extract both minimum and maximum elements efficiently.
