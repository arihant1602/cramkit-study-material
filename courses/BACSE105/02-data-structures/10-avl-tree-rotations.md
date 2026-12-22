**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# AVL tree: Definition, Insertion, Single and Double rotations

## Definition
An **AVL Tree** (named after its inventors Adelson-Velsky and Landis) is a self-balancing Binary Search Tree (BST). In an AVL tree, the heights of the two child subtrees of any node differ by at most one. If at any time they differ by more than one, rebalancing is performed to restore this property.

### Balance Factor
The **Balance Factor** of a node is defined as:
`Balance Factor = Height(Left Subtree) - Height(Right Subtree)`
In a valid AVL tree, the balance factor of every node must be strictly **-1, 0, or +1**.

## Importance
While a standard BST has an average search/insert/delete time of $O(\log N)$, it can degrade to $O(N)$ (like a linked list) if elements are inserted in a sorted or nearly sorted order. AVL trees strictly control their height, guaranteeing $O(\log N)$ time complexity for all operations in the worst case.

---

## Rotations
When an insertion violates the AVL property (balance factor becomes $<-1$ or $>1$), the tree is rebalanced using **rotations**. There are four types of rotations based on where the new node was inserted relative to the unbalanced node.

Let `A` be the node that becomes unbalanced.

### 1. Left-Left (LL) Case -> Single Right Rotation
**Scenario:** A new node is inserted in the left subtree of the left child of `A`.
**Fix:** Perform a Single Right Rotation on `A`.

```text
      A (+2)                 B (0)
     / \                   /   \
   B (+1) T4    ==>       C     A
  / \                    / \   / \
 C   T3                 T1 T2 T3 T4
/ \
T1 T2
```

### 2. Right-Right (RR) Case -> Single Left Rotation
**Scenario:** A new node is inserted in the right subtree of the right child of `A`.
**Fix:** Perform a Single Left Rotation on `A`.

```text
    A (-2)                     B (0)
   / \                       /   \
  T1  B (-1)      ==>       A     C
     / \                   / \   / \
    T2  C                 T1 T2 T3 T4
       / \
      T3 T4
```

### 3. Left-Right (LR) Case -> Double (Left-Right) Rotation
**Scenario:** A new node is inserted in the right subtree of the left child of `A`.
**Fix:** First perform a Single Left Rotation on `A`'s left child, then a Single Right Rotation on `A`.

```text
      A (+2)               A (+2)                 C (0)
     / \                  / \                   /   \
   B (-1) T4    ==>      C   T4      ==>       B     A
  / \                   / \                   / \   / \
 T1  C                 B  T3                 T1 T2 T3 T4
    / \               / \
   T2 T3             T1 T2
```

### 4. Right-Left (RL) Case -> Double (Right-Left) Rotation
**Scenario:** A new node is inserted in the left subtree of the right child of `A`.
**Fix:** First perform a Single Right Rotation on `A`'s right child, then a Single Left Rotation on `A`.

```text
    A (-2)                A (-2)                  C (0)
   / \                   / \                    /   \
  T1  B (+1)   ==>      T1  C        ==>       A     B
     / \                   / \                / \   / \
    C  T4                 T2  B              T1 T2 T3 T4
   / \                       / \
  T2 T3                     T3 T4
```

---

## Insertion Algorithm
1. Perform standard BST insertion to insert the new node.
2. Update the height of the current node.
3. Calculate the balance factor of the current node.
4. If the balance factor is not $-1, 0, \text{or } 1$, perform the appropriate rotation:
   - **LL Case:** If `balance > 1` and `key < node->left->key`, do a Right Rotation.
   - **RR Case:** If `balance < -1` and `key > node->right->key`, do a Left Rotation.
   - **LR Case:** If `balance > 1` and `key > node->left->key`, do a Left-Right Rotation.
   - **RL Case:** If `balance < -1` and `key < node->right->key`, do a Right-Left Rotation.

### C Implementation of AVL Tree Insertion

```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int key;
    struct Node *left;
    struct Node *right;
    int height;
};

int height(struct Node *N) {
    if (N == NULL) return 0;
    return N->height;
}

int max(int a, int b) {
    return (a > b) ? a : b;
}

struct Node* newNode(int key) {
    struct Node* node = (struct Node*)malloc(sizeof(struct Node));
    node->key = key;
    node->left = NULL;
    node->right = NULL;
    node->height = 1;
    return node;
}

struct Node *rightRotate(struct Node *y) {
    struct Node *x = y->left;
    struct Node *T2 = x->right;
    x->right = y;
    y->left = T2;
    y->height = max(height(y->left), height(y->right)) + 1;
    x->height = max(height(x->left), height(x->right)) + 1;
    return x;
}

struct Node *leftRotate(struct Node *x) {
    struct Node *y = x->right;
    struct Node *T2 = y->left;
    y->left = x;
    x->right = T2;
    x->height = max(height(x->left), height(x->right)) + 1;
    y->height = max(height(y->left), height(y->right)) + 1;
    return y;
}

int getBalance(struct Node *N) {
    if (N == NULL) return 0;
    return height(N->left) - height(N->right);
}

struct Node* insert(struct Node* node, int key) {
    if (node == NULL) return newNode(key);
    
    if (key < node->key)
        node->left = insert(node->left, key);
    else if (key > node->key)
        node->right = insert(node->right, key);
    else
        return node; // Equal keys are not allowed
    
    node->height = 1 + max(height(node->left), height(node->right));
    int balance = getBalance(node);
    
    // Left Left Case
    if (balance > 1 && key < node->left->key)
        return rightRotate(node);
    
    // Right Right Case
    if (balance < -1 && key > node->right->key)
        return leftRotate(node);
    
    // Left Right Case
    if (balance > 1 && key > node->left->key) {
        node->left = leftRotate(node->left);
        return rightRotate(node);
    }
    
    // Right Left Case
    if (balance < -1 && key < node->right->key) {
        node->right = rightRotate(node->right);
        return leftRotate(node);
    }
    
    return node;
}

void preOrder(struct Node *root) {
    if(root != NULL) {
        printf("%d ", root->key);
        preOrder(root->left);
        preOrder(root->right);
    }
}

int main() {
    struct Node *root = NULL;
    root = insert(root, 10);
    root = insert(root, 20);
    root = insert(root, 30);
    root = insert(root, 40);
    root = insert(root, 50);
    root = insert(root, 25);
    
    printf("Preorder traversal of the constructed AVL tree is \n");
    preOrder(root);
    printf("\n");
    return 0;
}
```

## Complexity Analysis
- **Time Complexity:** 
  - Search: $O(\log N)$
  - Insertion: $O(\log N)$
  - Deletion: $O(\log N)$
- **Space Complexity:** $O(N)$ to store the nodes, and $O(\log N)$ for the call stack during recursive operations.

## Use Cases
- In memory caches or database indexing mechanisms where search latency must be strictly minimized.
- Dictionaries or symbol tables where frequent and guaranteed fast lookups are required.