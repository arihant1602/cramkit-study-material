**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Proof of Correctness (Recursive): Merge Sort

## Introduction
Hello class! Proving the correctness of an iterative algorithm involves loop invariants. But what about recursive algorithms? To prove that a recursive algorithm like **Merge Sort** works correctly, we rely heavily on **Strong Mathematical Induction**. 

Since recursive algorithms solve a problem by calling themselves on smaller subproblems, induction is the most natural fit: we assume the algorithm works for smaller inputs and prove it works for the current input.

## The Merge Sort Algorithm (Review)
Merge Sort follows a Divide and Conquer strategy:
1. **Base Case:** If the array has 1 or 0 elements, it is already sorted. Return it.
2. **Divide:** Split the array into two halves, `left` and `right`.
3. **Conquer:** Recursively call Merge Sort on `left` and `right`.
4. **Combine:** Merge the two sorted halves into a single sorted array.

### Code Snippet (C)
```c
void merge(int arr[], int l, int m, int r) {
    int i, j, k;
    int n1 = m - l + 1;
    int n2 = r - m;
    int L[n1], R[n2];
    for (i = 0; i < n1; i++) L[i] = arr[l + i];
    for (j = 0; j < n2; j++) R[j] = arr[m + 1 + j];
    i = 0; j = 0; k = l;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) { arr[k] = L[i]; i++; }
        else { arr[k] = R[j]; j++; }
        k++;
    }
    while (i < n1) { arr[k] = L[i]; i++; k++; }
    while (j < n2) { arr[k] = R[j]; j++; k++; }
}

void merge_sort(int arr[], int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        merge_sort(arr, l, m);
        merge_sort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}
```

## Proving Correctness using Strong Induction

Let $P(n)$ be the proposition: "Merge Sort correctly sorts an array of size $n$."

### 1. Base Case
Let's examine $n = 1$.
- If the array has only 1 element, no sorting is required. 
- The algorithm's base case explicitly handles this by immediately returning the array. 
- A single-element array is trivially sorted.
- **Conclusion:** $P(1)$ is true.

### 2. Inductive Hypothesis (Strong Induction)
Assume that $P(k)$ is true for all integers $k$ such that $1 \le k < n$.
This means we trust that our Merge Sort function will flawlessly sort any array of size strictly less than $n$.

### 3. Inductive Step
We must now prove that $P(n)$ is true. That is, given an array $A$ of size $n$, Merge Sort will correctly sort it.

**Step-by-step logic:**
1. **Splitting:** The algorithm splits array $A$ of size $n$ into two halves: `left` of size $\lfloor n/2 \rfloor$ and `right` of size $\lceil n/2 \rceil$.
2. **Recursive Calls:** The algorithm calls itself on `left` and `right`. 
3. **Applying the Hypothesis:** Since $n > 1$, both $\lfloor n/2 \rfloor$ and $\lceil n/2 \rceil$ are strictly less than $n$. According to our Strong Inductive Hypothesis, the recursive calls will correctly sort both `left` and `right`.
4. **The Merge Step:** We now have two perfectly sorted subarrays. The `merge` function compares the elements of `left` and `right` one by one, continuously placing the smallest available element into the final array. 
   *(Note: A rigorous proof would also require proving the correctness of the `merge` helper function via a loop invariant, but for the recursive proof, we establish that combining two sorted halves using standard merge logic yields a fully sorted array).*
5. **Conclusion:** Because the halves were sorted correctly (by induction) and merged correctly (by logic of the merge step), the resulting array of size $n$ is correctly sorted.

### Conclusion of Proof
Since the base case holds, and the inductive step holds, by the principle of strong mathematical induction, $P(n)$ is true for all $n \ge 1$. Merge Sort is undeniably correct.

## Why Strong Induction?
Weak induction only assumes $P(n-1)$ to prove $P(n)$. However, Merge Sort divides the problem size by 2, requiring us to assume correctness for $P(n/2)$. Strong induction allows us to assume correctness for *all* sizes smaller than $n$, which perfectly matches the divide-and-conquer strategy!
