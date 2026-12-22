**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Analysis of Recursive Algorithms: Substitution Method

## Introduction
Greetings, class! Today we explore the **Substitution Method** for analyzing the time complexity of recursive algorithms. If the Recursion Tree Method is our visual intuition, and the Master's Theorem is our quick shortcut, the Substitution Method is our rigorous mathematical proof. 

The Substitution Method involves two steps:
1. **Guessing** the form of the solution.
2. Using **Mathematical Induction** to prove that the guess is correct.

## Why Use the Substitution Method?
- It is mathematically rigorous and precise.
- It can solve any recurrence relation, even those where the Master's Theorem fails (e.g., unbalanced partitions, or functions involving logarithmic reductions).
- It solidifies your understanding of how recurrences grow asymptotically.

## Key Concepts: The Two Steps

### 1. The Guess
We use heuristics (like drawing a recursion tree or observing patterns) to guess the upper bound (Big-O) or lower bound (Big-Omega).
*Example:* If we see a recurrence dividing by 2 and doing linear work, we might guess $O(n \log n)$.

### 2. The Induction Proof
We assume the guess holds for all values smaller than $n$, and then prove it holds for $n$.
Specifically, if we guess $T(n) = O(g(n))$, we must prove that $T(n) \le c \cdot g(n)$ for some constant $c > 0$ and for all $n \ge n_0$.

## Step-by-Step Example

Let's solve the classic Merge Sort recurrence using the Substitution Method.
**Recurrence:** $T(n) = 2T(\lfloor n/2 \rfloor) + n$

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

void merge_sort_sub(int arr[], int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        merge_sort_sub(arr, l, m);
        merge_sort_sub(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}
```

### Step 1: Make a Guess
We guess that the solution is $O(n \log n)$.
This means we need to prove that $T(n) \le c n \log n$ for a suitable choice of constant $c > 0$.

### Step 2: Inductive Step
**Assumption:** Assume the bound holds for all positive $m < n$. In particular, it holds for $m = \lfloor n/2 \rfloor$.
So, $T(\lfloor n/2 \rfloor) \le c \lfloor n/2 \rfloor \log(\lfloor n/2 \rfloor)$.

**Substitution:** Substitute this assumption back into the original recurrence relation:
$$T(n) = 2T(\lfloor n/2 \rfloor) + n$$
$$T(n) \le 2 \left( c \lfloor n/2 \rfloor \log(\lfloor n/2 \rfloor) \right) + n$$

To simplify, let's drop the floor function (which is mathematically valid for upper bounds):
$$T(n) \le 2 \left( c \frac{n}{2} \log\left(\frac{n}{2}\right) \right) + n$$
$$T(n) \le cn \log\left(\frac{n}{2}\right) + n$$

Using logarithmic properties ($\log(A/B) = \log A - \log B$):
$$T(n) \le cn (\log n - \log 2) + n$$
Assuming base 2 logarithm ($\log_2 2 = 1$):
$$T(n) \le cn \log n - cn + n$$
$$T(n) \le cn \log n - n(c - 1)$$

For the proof to hold, we need $T(n) \le cn \log n$.
This is true as long as $- n(c - 1) \le 0$, which means $c - 1 \ge 0$, or $c \ge 1$.

### Step 3: Base Case
We must also show the base conditions hold. 
Let $T(1) = 1$. Our formula gives $c(1)\log(1) = 0$, which is a problem since $1 \not\le 0$.
*Solution:* In asymptotic notation, we only need the condition to hold for $n \ge n_0$. We can shift our base cases to $n=2$ and $n=3$.
$T(2) = 2T(1) + 2 = 4$. By formula: $c(2)\log 2 = 2c$. For $4 \le 2c \implies c \ge 2$.
$T(3) = 2T(1) + 3 = 5$. By formula: $c(3)\log 3 \approx 4.75c$. For $5 \le 4.75c \implies c \ge 1.05$.
By choosing $c = 2$ and $n_0 = 2$, our proof is perfectly valid.

## Conclusion
The Substitution method requires mathematical maturity, particularly in algebraic manipulation and induction. However, it is the ultimate tool for proving bounds when other heuristics fail.
