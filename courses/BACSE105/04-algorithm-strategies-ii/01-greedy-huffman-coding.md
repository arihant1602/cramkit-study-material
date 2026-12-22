**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Greedy Technique: Huffman Coding

Welcome, students. Today we dive into the fascinating world of data compression by examining a beautifully elegant algorithm: **Huffman Coding**. It stands as a cornerstone of the **Greedy Technique** paradigm.

---

## 1. Introduction and Definition

In standard computer systems, characters are usually represented by fixed-length codes (like ASCII, which uses 8 bits per character). This means whether a character appears a billion times or just once in a file, it takes up the exact same amount of space.

**Huffman Coding** is a lossless data compression algorithm that uses **variable-length prefix codes**. The core idea is incredibly intuitive: 
*   Assign shorter codes to characters that appear *frequently*.
*   Assign longer codes to characters that appear *rarely*.

By doing this, the total number of bits required to represent a message or a file is significantly reduced.

### What is a "Prefix Code"?
A crucial requirement for variable-length coding is that no code can be a prefix of another. If 'A' is `0` and 'B' is `01`, and the computer reads `01`, it wouldn't know whether that means "A followed by a 1" or just "B". Huffman codes are always prefix-free, making decoding unambiguous.

## 2. Why is it Important?

Huffman Coding is not just historical theory; it powers the modern digital world.
*   **File Formats:** It forms the backend compression step in common formats like `.zip`, `.gz` (GZIP).
*   **Multimedia Compression:** It is heavily utilized in image (JPEG) and audio (MP3) compression standards, often paired with other algorithms.

## 3. The Greedy Concept in Huffman Coding

Why is this a greedy algorithm?
A greedy algorithm builds a solution piece by piece, always choosing the next piece that offers the most immediate benefit. In Huffman Coding, we build a binary tree (the Huffman Tree) from the bottom up. At every step, the algorithm makes the **greedy choice** to merge the two characters/nodes that have the *lowest* frequencies. By pushing the lowest frequency items deepest into the tree, they naturally end up with the longest codes, satisfying our primary goal.

---

## 4. Step-by-Step Algorithm

Let's assume we have a set of characters and their frequencies. We use a **Min-Priority Queue** (usually implemented as a Min-Heap) to constantly keep track of the smallest frequency nodes.

**Step 1: Initialization**
Create a leaf node for each unique character and insert all of them into a Min-Heap. The priority is based on the frequency of the character.

**Step 2: Build the Tree**
Loop while there is more than one node left in the Min-Heap:
1.  Extract the two nodes with the lowest frequencies from the Min-Heap. Let's call them `left` and `right`.
2.  Create a new internal node. 
    *   Set its frequency to the sum of the frequencies of `left` and `right`.
    *   Set its left child to `left` and its right child to `right`.
3.  Insert this new internal node back into the Min-Heap.

**Step 3: Assign Codes**
Once only one node remains in the heap, it is the root of the Huffman Tree. 
Traverse the tree from the root to the leaves. Assign a `0` for every left branch taken, and a `1` for every right branch. The path from the root to a character leaf becomes its Huffman code.

---

## 5. Practical Example

Let's say we have the following characters and frequencies:
`A: 5`, `B: 9`, `C: 12`, `D: 13`, `E: 16`, `F: 45`

1.  **Initial Heap:** (A:5), (B:9), (C:12), (D:13), (E:16), (F:45)
2.  **Extract A(5), B(9):** Merge into new node N1(14).
    **Heap:** (C:12), (D:13), N1(14), (E:16), (F:45)
3.  **Extract C(12), D(13):** Merge into new node N2(25).
    **Heap:** N1(14), (E:16), N2(25), (F:45)
4.  **Extract N1(14), E(16):** Merge into new node N3(30).
    **Heap:** N2(25), N3(30), (F:45)
5.  **Extract N2(25), N3(30):** Merge into new node N4(55).
    **Heap:** (F:45), N4(55)
6.  **Extract F(45), N4(55):** Merge into root N5(100).
    **Heap:** N5(100) -> Finished!

**Generating Codes (Left=0, Right=1):**
*   F is an immediate left child of root $\rightarrow$ **0**
*   C, D are under N2 (left of right child N4). Code for C $\rightarrow$ **100**, D $\rightarrow$ **101**
*   A, B are under N1 (left of right child of right child). Code for A $\rightarrow$ **1100**, B $\rightarrow$ **1101**
*   E is right child of right child of right child. Code for E $\rightarrow$ **111**

Notice how 'F', which appears 45% of the time, takes only 1 bit, while rare characters take 4 bits.

---

## 6. Code Snippet (C Outline)

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Node {
    char char_val;
    int freq;
    struct Node *left, *right;
};

struct Node* createNode(char char_val, int freq) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->char_val = char_val;
    newNode->freq = freq;
    newNode->left = newNode->right = NULL;
    return newNode;
}

// Min Heap structure
struct MinHeap {
    int size;
    int capacity;
    struct Node **array;
};

struct MinHeap* createMinHeap(int capacity) {
    struct MinHeap* minHeap = (struct MinHeap*)malloc(sizeof(struct MinHeap));
    minHeap->size = 0;
    minHeap->capacity = capacity;
    minHeap->array = (struct Node**)malloc(minHeap->capacity * sizeof(struct Node*));
    return minHeap;
}

void swapNodes(struct Node** a, struct Node** b) {
    struct Node* t = *a;
    *a = *b;
    *b = t;
}

void minHeapify(struct MinHeap* minHeap, int idx) {
    int smallest = idx;
    int left = 2 * idx + 1;
    int right = 2 * idx + 2;

    if (left < minHeap->size && minHeap->array[left]->freq < minHeap->array[smallest]->freq)
        smallest = left;

    if (right < minHeap->size && minHeap->array[right]->freq < minHeap->array[smallest]->freq)
        smallest = right;

    if (smallest != idx) {
        swapNodes(&minHeap->array[smallest], &minHeap->array[idx]);
        minHeapify(minHeap, smallest);
    }
}

struct Node* extractMin(struct MinHeap* minHeap) {
    struct Node* temp = minHeap->array[0];
    minHeap->array[0] = minHeap->array[minHeap->size - 1];
    --minHeap->size;
    minHeapify(minHeap, 0);
    return temp;
}

void insertMinHeap(struct MinHeap* minHeap, struct Node* minHeapNode) {
    ++minHeap->size;
    int i = minHeap->size - 1;

    while (i && minHeapNode->freq < minHeap->array[(i - 1) / 2]->freq) {
        minHeap->array[i] = minHeap->array[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    minHeap->array[i] = minHeapNode;
}

void buildMinHeap(struct MinHeap* minHeap) {
    int n = minHeap->size - 1;
    for (int i = (n - 1) / 2; i >= 0; --i)
        minHeapify(minHeap, i);
}

struct Node* buildHuffmanTree(char char_vals[], int freqs[], int size) {
    struct Node *left, *right, *top;
    struct MinHeap* minHeap = createMinHeap(size);

    for (int i = 0; i < size; ++i)
        minHeap->array[i] = createNode(char_vals[i], freqs[i]);

    minHeap->size = size;
    buildMinHeap(minHeap);

    while (minHeap->size != 1) {
        left = extractMin(minHeap);
        right = extractMin(minHeap);

        top = createNode('\0', left->freq + right->freq);
        top->left = left;
        top->right = right;

        insertMinHeap(minHeap, top);
    }
    return extractMin(minHeap);
}

void printCodes(struct Node* root, int arr[], int top) {
    if (root->left) {
        arr[top] = 0;
        printCodes(root->left, arr, top + 1);
    }
    if (root->right) {
        arr[top] = 1;
        printCodes(root->right, arr, top + 1);
    }
    if (!(root->left) && !(root->right)) {
        printf("%c: ", root->char_val);
        for (int i = 0; i < top; ++i)
            printf("%d", arr[i]);
        printf("\n");
    }
}

void huffman_codes(char char_vals[], int freqs[], int size) {
    struct Node* root = buildHuffmanTree(char_vals, freqs, size);
    int arr[100], top = 0;
    printCodes(root, arr, top);
}

int main() {
    char arr[] = { 'A', 'B', 'C', 'D', 'E', 'F' };
    int freq[] = { 5, 9, 12, 13, 16, 45 };
    int size = sizeof(arr) / sizeof(arr[0]);
    huffman_codes(arr, freq, size);
    return 0;
}
```

---

## 7. Complexity Analysis

Let $n$ be the number of unique characters.
*   **Time Complexity:** $O(n \log n)$
    Building the initial heap takes $O(n)$ time. We then execute the loop $n-1$ times. Inside the loop, we perform `heappop` and `heappush` operations, which take $O(\log n)$ time. Thus, $(n-1) \times O(\log n) = O(n \log n)$. Extracting the codes via traversal takes $O(n)$ time. Overall time complexity is strictly bounded by the heap operations, resulting in $O(n \log n)$.
*   **Space Complexity:** $O(n)$
    We are storing a tree that will have exactly $2n - 1$ nodes, and a heap that holds up to $n$ elements. Thus, space scales linearly with the number of unique characters.

## Summary
Huffman Coding is a perfect showcase of the Greedy Strategy. By making locally optimal choices (merging the two least frequent nodes), it provably generates a globally optimal, prefix-free code structure, enabling massive reductions in data size.
