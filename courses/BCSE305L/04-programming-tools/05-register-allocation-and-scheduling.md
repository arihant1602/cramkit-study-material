---
title: "Register Allocation and Operator Scheduling"
summary: "Variable lifetimes, lifetime graphs, conflict graph colouring, spilling and reordering to use fewer registers."
---

# Register Allocation and Operator Scheduling

## The idea

Registers are few and fast; memory is slower. The compiler tries to keep values in registers. Two variables can share one register if they are **never needed at the same time**.

## Terms

- **Lifetime:** from the statement that assigns a value to the last statement that uses it.
- **Lifetime graph:** variables against statement numbers, a bar for each lifetime.
- **Conflict (interference) graph:** one node per variable, an edge if lifetimes overlap.
- **Graph colouring:** adjacent nodes get different colours; colours are registers.
- **Spilling:** storing a variable in memory when colours run out.

## Method

1. Put the code in single assignment form.
2. Mark definition and last use of each variable.
3. Draw the lifetime graph.
4. Draw the conflict graph.
5. Colour it with as few colours as possible.

## Worked example

Inputs a, b, c and d stay in memory and are loaded as operands. Allocate registers for the results p, q, r, s, t. Value t is used at statement 6 (stored to memory).

```text
1:  p = a + b;
2:  q = c + d;
3:  r = p + a;
4:  s = r - b;
5:  t = s * q;
6:  store t
```

**Lifetimes**

| Variable | Defined | Last used |
| --- | --- | --- |
| p | 1 | 3 |
| q | 2 | 5 |
| r | 3 | 4 |
| s | 4 | 5 |
| t | 5 | 6 |

**Lifetime graph** (a value may reuse a register freed by the same statement that reads it)

| Statement | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| p | def | live | last | | | |
| q | | def | live | live | last | |
| r | | | def | last | | |
| s | | | | def | last | |
| t | | | | | def | last |

**Conflicts:** p with q, q with r, q with s.

```mermaid
flowchart LR
    p --- q
    q --- r
    q --- s
    t["t (no conflict)"]
```

**Colouring:** q gets R1; p, r, s, t get R0. **Two registers** are enough, and no fewer, since p and q are live together.

```text
R0 = a + b
R1 = c + d
R0 = R0 + a
R0 = R0 - b
R0 = R0 * R1
store R0
```

## Operator scheduling to save registers

The order of independent statements changes lifetimes, and so the number of registers needed. Here r is used at statement 6 (stored).

| Original order | Reordered |
| --- | --- |
| 1: `w = a + b;` | 1: `x = c + d;` |
| 2: `x = c + d;` | 2: `y = e + f;` |
| 3: `y = e + f;` | 3: `z = x * y;` |
| 4: `z = x * y;` | 4: `w = a + b;` |
| 5: `r = z + w;` | 5: `r = z + w;` |

In the original order, w, x and y are all live between statements 3 and 4, so **three** registers are needed. In the new order w is computed just before it is used. At most two results are live together (x with y, then z with w), so **two** registers are enough. The result is unchanged because no dependency was broken.

## Instruction selection and scheduling

- **Instruction selection:** choose instructions for each operation, for example one multiply-accumulate instead of a multiply then an add.
- **Instruction scheduling:** order instructions to avoid pipeline stalls, such as not using a value in the instruction right after loading it.

```text
LDR r1,[r0]        LDR r1,[r0]
ADD r2,r1,#1   ->  LDR r3,[r4]    ; independent work fills the delay
LDR r3,[r4]        ADD r2,r1,#1
```

## Why it matters in embedded systems

Fewer memory accesses mean less time **and** less energy. Fewer registers in use also shortens interrupt save and restore.

## Common mistakes

- Treating two variables as conflicting just because one is read in the statement that writes the other.
- Forgetting a value used after the block.
- Skipping the single assignment step, which gives wrong lifetimes.
- Reordering statements that depend on each other.

## Exam notes

**Memorise:** the five steps, the meaning of colours and spilling.

**Likely questions**

1. *Minimum registers equals what?* The colours needed for the conflict graph.
2. *What is spilling?* Moving a value to memory because no register is free.
3. *Can reordering help?* Yes, by shortening lifetimes, provided dependencies are kept.
4. *Is optimal colouring easy?* No, it is NP-complete in general, so compilers use heuristics.
