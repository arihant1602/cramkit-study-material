---
title: "Code Optimisation Techniques"
summary: "Why optimise, expression simplification, dead code, loop transformations, inlining, strength reduction and a before and after example."
---

# Code Optimisation Techniques

## The idea

Embedded devices have little memory, slow clocks and limited energy. **Optimisation** rewrites a program so it does the same thing using fewer cycles, less memory or less power.

**Rules:** correct first; measure and find the hot spot (profile); never change observable behaviour.

## Targets

| Goal | Typical method |
| --- | --- |
| Speed | Loop transforms, inlining, lookup tables |
| Code size | Remove dead code, share functions |
| Data size | Smaller types, reuse buffers |
| Power | Fewer memory accesses, finish early and sleep |

Speed and size often conflict: unrolling and inlining make code faster and bigger.

## Expression level

| Technique | Before | After |
| --- | --- | --- |
| Constant folding | `r = 2 * 3 * x;` | `r = 6 * x;` |
| Constant propagation | `n = 10; m = n * 4;` | `m = 40;` |
| Algebraic simplification | `a*b + a*c` | `a*(b + c)` |
| Strength reduction | `y = x * 8;` | `y = x << 3;` |
| Common subexpression | `p = (a+b)*c; q = (a+b)*d;` | `t = a+b; p = t*c; q = t*d;` |
| Dead code elimination | `if (0) debug();` or unused values | removed |

## Loop level

**Loop invariant code motion:** move work that does not change out of the loop.

```c
for (i = 0; i < n; i++)
    a[i] = b[i] + x * y;          /* x*y repeated */

k = x * y;
for (i = 0; i < n; i++)
    a[i] = b[i] + k;
```

**Loop fusion:** merge loops over the same range to cut loop overhead. Legal only if dependencies are kept.

```c
for (i = 0; i < n; i++) a[i] = i;
for (i = 0; i < n; i++) b[i] = 2 * i;

for (i = 0; i < n; i++) { a[i] = i; b[i] = 2 * i; }
```

**Loop unrolling:** do several iterations per pass.

```c
for (i = 0; i < 100; i += 4) {
    s += a[i];
    s += a[i+1];
    s += a[i+2];
    s += a[i+3];
}
```

This makes 25 tests and jumps instead of 100. If the count is not a multiple of 4, add a clean-up loop.

**Induction variable elimination and strength reduction:** replace `4*i` in each pass by a variable increased by 4.

**Count down to zero:** `for (i = 100; i != 0; i--)` suits processors with a decrement-and-branch instruction such as DJNZ.

## Function level

**Inlining** replaces a call with the body, removing call and return overhead. Good for tiny, frequently called functions.

## Data and hardware level

- Use `unsigned char` for small values on an 8 bit processor.
- Keep constants in ROM (`code` in Keil).
- Replace slow maths by a **lookup table**.
- Use fixed point instead of floating point.
- Use interrupts and sleep instead of busy waiting.
- Access arrays in memory order to help the cache.

## Worked example: optimise a program

**Before**

```c
#include <stdio.h>
#define N 40

int main(void)
{
    int v[N], i, sum = 0, avg, above = 0;
    for (i = 0; i < N; i++) v[i] = (i * 5) + 2;
    for (i = 0; i < N; i++) sum += v[i];
    avg = sum / N;
    for (i = 0; i < N; i++)
        if (v[i] > avg) above++;
    printf("%d %d\n", avg, above);
    return 0;
}
```

**Findings:** the first two loops can be fused; `i * 5 + 2` can be a running value. The third loop **cannot** be fused with them, because it needs the finished average.

**After**

```c
#include <stdio.h>
#define N 40

int main(void)
{
    int v[N], i, x = 2, sum = 0, avg, above = 0;
    for (i = 0; i < N; i++, x += 5) {
        v[i] = x;
        sum += x;
    }
    avg = sum / N;
    for (i = 0; i < N; i++)
        above += v[i] > avg;
    printf("%d %d\n", avg, above);
    return 0;
}
```

Both print `99 20`.

## Also look for errors

Exam snippets often hide bugs: uninitialised accumulators, `<=` running past an array, integer division losing precision, overflow in a small type, or a variable declared inside a loop and then used outside. Fix these first and say so.

## Compiler levels

Compilers offer levels such as `-O0` (none), `-O2` (speed), `-Os` (size). Mark hardware registers and interrupt-shared variables `volatile`, or the optimiser may remove needed reads and writes.

## Common mistakes

- Fusing loops that have a dependency.
- Removing a delay loop or a register read as "dead" without `volatile`.
- Replacing signed division by a shift without care: results differ for negative numbers.
- Unrolling on a chip that has no room for the extra code.

## Exam notes

**Memorise:** at least five techniques with a before and after line each.

**Likely questions**

1. *What is strength reduction?* Replacing a costly operation by a cheaper one.
2. *Drawback of inlining?* Larger code.
3. *What is dead code?* Code that never runs or whose result is never used.
4. *Why profile first?* A small part of the code usually takes most of the time.
