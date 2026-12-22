---
title: "Disk Scheduling Algorithms"
summary: "FCFS, SSTF, SCAN, C-SCAN, LOOK and C-LOOK worked on one request queue with a stated direction, total head movement and a C program."
---

# Disk Scheduling Algorithms

When several requests wait, the OS chooses their **order** to reduce **seek time** (head movement).

---

## 1. Data and Assumptions

- Cylinders **0 to 199**.
- Head at cylinder **50**.
- Queue in arrival order: **82, 170, 43, 140, 24, 16, 190**.
- SCAN family: the head is **moving towards larger numbers**.
- SSTF tie: choose the smaller cylinder.
- The **C-SCAN and C-LOOK return jump is counted** in head movement. Some books leave it out, so state your choice.

---

## 2. FCFS

Serve in arrival order. Fair, but the head swings a lot.

```text
50 -> 82 -> 170 -> 43 -> 140 -> 24 -> 16 -> 190
```

$$\text{Head movement} = 32 + 88 + 127 + 97 + 116 + 8 + 174 = 642$$

Average per request = 642/7 = 91.71 cylinders.

## 3. SSTF (Shortest Seek Time First)

Always the closest pending request. It can **starve** far requests.

```text
50 -> 43 -> 24 -> 16 -> 82 -> 140 -> 170 -> 190
```

$$\text{Head movement} = 7 + 19 + 8 + 66 + 58 + 30 + 20 = 208$$

Average per request = 208/7 = 29.71 cylinders.

## 4. SCAN (Elevator)

Move in one direction serving requests, go **to the end of the disk**, then reverse.

```text
50 -> 82 -> 140 -> 170 -> 190 -> 199 -> 43 -> 24 -> 16
```

$$\text{Head movement} = 32 + 58 + 30 + 20 + 9 + 156 + 19 + 8 = 332$$

Average per request = 332/7 = 47.43 cylinders.

## 5. C-SCAN (Circular SCAN)

Serve in one direction only. At the end, jump to the other end and continue.

```text
50 -> 82 -> 140 -> 170 -> 190 -> 199 -> 0 -> 16 -> 24 -> 43
```

$$\text{Head movement} = 32 + 58 + 30 + 20 + 9 + 199 + 16 + 8 + 19 = 391$$

Average per request = 391/7 = 55.86 cylinders.

Without counting the return jump the total would be 391 - 199 = **192**.

## 6. LOOK

Like SCAN but reverse at the **last request**, not at the disk end.

```text
50 -> 82 -> 140 -> 170 -> 190 -> 43 -> 24 -> 16
```

$$\text{Head movement} = 32 + 58 + 30 + 20 + 147 + 19 + 8 = 314$$

Average per request = 314/7 = 44.86 cylinders.

## 7. C-LOOK

Like C-SCAN but jump from the last request to the **first** pending request.

```text
50 -> 82 -> 140 -> 170 -> 190 -> 16 -> 24 -> 43
```

$$\text{Head movement} = 32 + 58 + 30 + 20 + 174 + 8 + 19 = 341$$

Average per request = 341/7 = 48.71 cylinders.

---

## 8. Comparison

| Algorithm | Initial direction: increasing | Initial direction: decreasing |
|:---:|:---:|:---:|
| FCFS | 642 | 642 |
| SSTF | 208 | 208 |
| SCAN | 332 | 240 |
| C-SCAN | 391 | 366 |
| LOOK | 314 | 208 |
| C-LOOK | 341 | 316 |

The direction changes the answer. Always state it.

| Algorithm | Fairness | Note |
| :--- | :--- | :--- |
| FCFS | fair | fine for light load |
| SSTF | can starve | good average |
| SCAN, LOOK | middle cylinders favoured | good under heavy load |
| C-SCAN, C-LOOK | most uniform waiting | pays for the return |

---

## 9. Second Example: downward direction

Same queue and head, SCAN moving towards **0**:

```text
50 -> 43 -> 24 -> 16 -> 0 -> 82 -> 140 -> 170 -> 190
```

$$\text{Head movement} = 7 + 19 + 8 + 16 + 82 + 58 + 30 + 20 = 240$$

Average per request = 240/7 = 34.29 cylinders.

LOOK in the same direction:

```text
50 -> 43 -> 24 -> 16 -> 82 -> 140 -> 170 -> 190
```

$$\text{Head movement} = 7 + 19 + 8 + 66 + 58 + 30 + 20 = 208$$

Average per request = 208/7 = 29.71 cylinders.

---

## 10. C Program

It uses the upward direction.

```c
#include <stdio.h>
#include <stdlib.h>

#define N 7
#define MAX_CYL 199

static int cmp(const void *a, const void *b) { return *(const int *)a - *(const int *)b; }

static int move(int *head, int to) {
    int d = abs(to - *head);
    *head = to;
    return d;
}

int main(void) {
    int q[N] = {82, 170, 43, 140, 24, 16, 190}, s[N];
    const int start = 50;
    int head = start, total = 0;
    for (int i = 0; i < N; i++) total += move(&head, q[i]);
    printf("FCFS   %d\n", total);

    int done[N] = {0};
    head = start; total = 0;
    for (int k = 0; k < N; k++) {                     /* SSTF */
        int best = -1;
        for (int i = 0; i < N; i++)
            if (!done[i] && (best < 0 || abs(q[i] - head) < abs(q[best] - head)))
                best = i;
        done[best] = 1;
        total += move(&head, q[best]);
    }
    printf("SSTF   %d\n", total);

    for (int i = 0; i < N; i++) s[i] = q[i];
    qsort(s, N, sizeof s[0], cmp);
    int first_up = 0;
    while (first_up < N && s[first_up] < start) first_up++;
    /* direction: towards larger cylinder numbers; assumes requests on both sides */
    const char *name[] = {"SCAN", "C-SCAN", "LOOK", "C-LOOK"};
    for (int alg = 0; alg < 4; alg++) {
        head = start; total = 0;
        for (int i = first_up; i < N; i++) total += move(&head, s[i]);
        if (alg < 2) total += move(&head, MAX_CYL);   /* go to the end */
        if (alg == 1) total += move(&head, 0);        /* return sweep */
        if (alg % 2 == 0)
            for (int i = first_up - 1; i >= 0; i--) total += move(&head, s[i]);
        else
            for (int i = 0; i < first_up; i++) total += move(&head, s[i]);
        printf("%-6s %d\n", name[alg], total);
    }
    return 0;
}
```

Output:

```text
FCFS   642
SSTF   208
SCAN   332
C-SCAN 391
LOOK   314
C-LOOK 341
```

---

## Common Mistakes

- **Stopping at the last request in SCAN.** SCAN goes to the end, LOOK does not.
- **Forgetting the direction.**
- **Counting C-SCAN as two halves without the jump** when the question includes it.
- **Using request numbers instead of differences.**

---

## Exam notes

**Memorise**

- SCAN goes to the end, LOOK to the last request, C versions serve one way only.

**Likely questions**

1. **Which algorithm can starve requests?**
   - SSTF.

2. **Why C-SCAN?**
   - More uniform waiting time.

3. **Is SSTF optimal?**
   - No. It is greedy.

4. **Head 50, moving up, one request at 20: SCAN and LOOK movement on 0 to 199?**
   - SCAN: $149 + 179 = 328$. LOOK turns at once: 30.
