**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Proof of Correctness (Iterative): Insertion Sort

## Introduction
Welcome back, students! Thus far, we have analyzed how *fast* an algorithm runs. But how do we prove mathematically that an algorithm actually does what it claims to do? This is called **Proof of Correctness**. For iterative algorithms like **Insertion Sort**, our primary mathematical tool for this proof is the **Loop Invariant**.

## Key Concepts: Loop Invariant
A loop invariant is a formal statement about the variables in your program that remains true before, during, and after every iteration of a loop.
To use a loop invariant to prove correctness, we must show three things:
1. **Initialization (Base Case):** It is true prior to the first iteration of the loop.
2. **Maintenance (Inductive Step):** If it is true before an iteration of the loop, it remains true before the next iteration.
3. **Termination:** When the loop terminates, the invariant gives us a useful property that helps show that the algorithm is correct.

## The Insertion Sort Algorithm (Review)
Let's recall the standard 0-indexed Insertion Sort algorithm:
```c
void insertion_sort(int A[], int n) {
    for (int i = 1; i < n; i++) {
        int key = A[i];
        int j = i - 1;
        while (j >= 0 && A[j] > key) {
            A[j + 1] = A[j];
            j--;
        }
        A[j + 1] = key;
    }
}
```

## Proving Correctness using Loop Invariant

### Defining the Invariant
For Insertion Sort, the loop invariant is:
**"At the start of each iteration of the `for` loop (with loop variable `i`), the subarray `A[0...i-1]` consists of the elements originally in `A[0...i-1]`, but in sorted order."**

Let's prove the three properties:

### 1. Initialization
- **Before the first iteration**, the loop variable `i = 1`.
- The subarray in question is `A[0...i-1]` which is `A[0...0]`, or simply `A[0]`.
- A subarray consisting of a single element is trivially sorted.
- The element `A[0]` is the original element from that position.
- **Conclusion:** The loop invariant holds before the first iteration.

### 2. Maintenance
- **Assumption:** Assume the invariant holds at the start of iteration `i`. That means `A[0...i-1]` is sorted.
- **Action:** The algorithm takes `key = A[i]`. The inner `while` loop moves elements `A[i-1], A[i-2], ...` that are greater than the `key` one position to the right. It then places the `key` into the correct empty slot.
- **Result:** After shifting and inserting, the subarray now spans `A[0...i]`. Because we specifically inserted `key` such that all elements to its left are smaller and all elements to its right are larger, `A[0...i]` is strictly sorted.
- Furthermore, no elements were created or destroyed; they were merely rearranged.
- **Conclusion:** By the time we increment `i` for the next iteration, the invariant holds true.

### 3. Termination
- The loop terminates when the `for` loop condition is exhausted, which happens when `i` reaches `n` (where `n = len(A)`).
- Substituting `n` for `i` in our loop invariant:
  **"The subarray `A[0...n-1]` consists of the elements originally in `A[0...n-1]`, but in sorted order."**
- The subarray `A[0...n-1]` is the entire array!
- **Conclusion:** Therefore, the entire array is sorted, and the algorithm is mathematically proven to be correct.

## Summary
The Loop Invariant acts identically to mathematical induction. By establishing a truth at the beginning, ensuring the loop preserves that truth, and evaluating that truth upon termination, we guarantee the flawless logic of iterative algorithms.
