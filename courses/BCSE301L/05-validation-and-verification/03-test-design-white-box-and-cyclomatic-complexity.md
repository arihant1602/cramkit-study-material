---
title: "Test Design: White Box and Cyclomatic Complexity"
summary: "Coverage criteria, control flow graphs, cyclomatic complexity, basis paths and test cases."
---

# Test Design: White Box and Cyclomatic Complexity

## The idea in plain language

**White box testing** uses the code structure to choose tests so that logic is exercised.

| Coverage | Requires |
|---|---|
| Statement | Every statement runs |
| Branch (decision) | Every true and false outcome |
| Condition | Each atomic condition true and false |
| Path | Every path (often impossible with loops) |

## Control flow graph (CFG)

Nodes are statement blocks or predicates; edges are flow. Areas bounded by edges and nodes are **regions**.

## Cyclomatic complexity (McCabe)

$$V(G) = E - N + 2 = P + 1 = \text{number of regions}$$

$E$ edges, $N$ nodes, $P$ binary decisions (predicate nodes). The region count includes the outer region. It gives the number of **independent paths** in a basis set, an upper bound on tests needed for branch coverage.

A compound condition `a and b` counts as two predicates when short circuit decisions are drawn separately. A `switch` with $k$ arms adds $k-1$. Each `for` or `while` counts once.

## Worked example

```python
def discount(total, member):
    if total <= 0:                  # 1
        return 0                    # 2
    d = 0
    if member:                      # 3
        d += 0.1 * total            # 4
    if total > 2000:                # 5
        d += 0.2 * total            # 6
    elif total > 1000:              # 7
        d += 0.1 * total            # 8
    if d > 0.25 * total:            # 9
        d = 0.25 * total            # 10
    return total - d                # 11
```

```mermaid
flowchart TB
  n1{"1 total <= 0"} -->|yes| n2["2 return 0"]
  n1 -->|no| n3{"3 member"}
  n3 -->|yes| n4["4 add 10%"]
  n3 -->|no| n5{"5 total > 2000"}
  n4 --> n5
  n5 -->|yes| n6["6 add 20%"]
  n5 -->|no| n7{"7 total > 1000"}
  n7 -->|yes| n8["8 add 10%"]
  n7 -->|no| n9{"9 over cap"}
  n6 --> n9
  n8 --> n9
  n9 -->|yes| n10["10 cap"]
  n9 -->|no| n11["11 return"]
  n10 --> n11
  n2 --> x["12 exit"]
  n11 --> x
```

$N = 12$, $E = 16$: $V = 16 - 12 + 2 = 6$. Predicates 1, 3, 5, 7, 9 give $5 + 1 = 6$.

### Basis paths and tests

| Path | Inputs (total, member) | Expected |
|---|---|---|
| 1-2-12 | 0, no | 0 |
| 1-3-5-7-9-11-12 | 500, no | 500 |
| 1-3-4-5-7-9-11-12 | 500, yes | 450 |
| 1-3-5-7-8-9-11-12 | 1500, no | 1350 |
| 1-3-5-6-9-11-12 | 3000, no | 2400 |
| 1-3-4-5-6-9-10-11-12 | 3000, yes | 2250 |

The last applies the cap: $0.1 + 0.2 = 30$ percent is limited to 25 percent, giving $3000 \times 0.75 = 2250$.

## Loop testing

For a simple loop run it 0, 1, 2, typical, $n-1$, $n$ and $n+1$ times. In a sorting function with two nested `for` loops and one `if`, $P = 3$ and $V = 4$.

## Interpreting V(G)

| V(G) | Meaning |
|---|---|
| 1 to 10 | Simple |
| 11 to 20 | Moderate |
| 21 to 50 | Complex, high risk |
| Over 50 | Very hard to test |

Higher complexity means **at least** more basis paths, but not a proportional number of useful tests: data boundaries may need extra ones, and two functions with the same $V$ may differ in difficulty.

## Second example: nested conditions in a shipping rule

A function has an early `if` for next day delivery and then a ladder `if`, `elif`, `elif`, `elif`, `elif`, `else` on the amount. Decisions: 1 for next day, plus 5 for the ladder (the final `else` adds none), so $P = 6$ and $V(G) = 7$. A suite needs one amount in each of the six bands, plus one next day case.

## Condition coverage

For `if a > 0 and b > 0`, the tests (a=1, b=0) and (a=0, b=1) make each condition true once and false once, yet the decision is never true. So condition coverage does not imply branch coverage. **MC/DC**, required in avionics, shows that each condition independently affects the outcome.

## Data flow testing

Choose paths that connect where a variable is **defined** to where it is **used** (DU chains).

## Common mistakes

- Forgetting the outer region.
- Counting `else` as a decision.
- Listing paths that are infeasible.

## Exam notes

**Memorise**

- [ ] Three formulas for $V(G)$
- [ ] Coverage order: statement, branch, path

**Likely questions**

1. **E = 11, N = 9: V?**
   4.
2. **Does full statement coverage imply branch coverage?**
   No, an `if` without `else` can be missed on the false side.
3. **What is a basis set?**
   Independent paths, each adding a new edge.
