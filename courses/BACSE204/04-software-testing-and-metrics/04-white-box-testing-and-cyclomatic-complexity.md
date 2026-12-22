---
title: "White Box Testing and Cyclomatic Complexity"
summary: "Structural coverage criteria, flow graphs, cyclomatic complexity, basis paths and loop testing."
---

# White Box Testing and Cyclomatic Complexity

## The idea in plain language

**White box** (structural) testing uses the code itself. We pick tests that make execution go through particular statements, branches and paths.

## Coverage criteria

| Criterion | Requirement |
|---|---|
| Statement | Every statement runs |
| Branch (decision) | Every decision is both true and false |
| Condition | Every atomic condition is both true and false |
| MC/DC | Each condition independently affects the decision |
| Path | Every path (usually impossible with loops) |

Branch coverage implies statement coverage, not the reverse.

For `if a and b:` statement coverage needs one test (both true); branch coverage needs two; MC/DC needs three: (T,T), (T,F), (F,T).

## Flow graph

Nodes are statements or predicates, edges are control flow. A **predicate node** has two or more exits. Compound conditions should be split into one predicate per condition.

## Cyclomatic complexity (McCabe)

$$V(G) = E - N + 2 \qquad V(G) = P + 1 \qquad V(G) = \text{number of regions}$$

$E$ edges, $N$ nodes, $P$ predicate nodes (for connected graphs with one entry and exit).

It equals the number of **independent paths** in a basis set, an upper bound on tests needed for branch coverage. A common guideline: above 10, consider splitting.

## Worked example 1: a fare function

```text
def fare(age, km, tatkal):
    total = km * 2                      # 1
    if age < 5:                         # 2
        return 0                        # 3
    if age >= 60:                       # 4
        total = total * 0.6             # 5
    elif age < 12:                      # 6
        total = total * 0.5             # 7
    if tatkal and km > 100:             # 8 (tatkal), 9 (km)
        total += 150                    # 10
    return total                        # 11
                                        # 12 exit
```

```mermaid
flowchart TD
  n1["1"] --> n2{"2"}
  n2 -->|"T"| n3["3"]
  n2 -->|"F"| n4{"4"}
  n4 -->|"T"| n5["5"]
  n4 -->|"F"| n6{"6"}
  n6 -->|"T"| n7["7"]
  n5 --> n8{"8"}
  n6 -->|"F"| n8
  n7 --> n8
  n8 -->|"T"| n9{"9"}
  n8 -->|"F"| n11["11"]
  n9 -->|"T"| n10["10"]
  n9 -->|"F"| n11
  n10 --> n11
  n11 --> n12["12 exit"]
  n3 --> n12
```

- $N = 12$, $E = 16$, so $V(G) = 16 - 12 + 2 = 6$.
- Predicates 2, 4, 6, 8, 9: $P = 5$, $V(G) = 6$.

Basis paths and tests:

| Path | Nodes | Test (age, km, tatkal) | Expected |
|---|---|---|---|
| P1 | 1-2-3-12 | 3, 50, False | 0 |
| P2 | 1-2-4-5-8-11-12 | 65, 50, False | 60 |
| P3 | 1-2-4-6-7-8-11-12 | 8, 50, False | 50 |
| P4 | 1-2-4-6-8-11-12 | 30, 50, False | 100 |
| P5 | 1-2-4-6-8-9-11-12 | 30, 50, True | 100 |
| P6 | 1-2-4-6-8-9-10-11-12 | 30, 200, True | 550 |

A program can count decisions and run the tests:

```python
import ast

SOURCE = '''
def fare(age, km, tatkal):
    total = km * 2
    if age < 5:
        return 0
    if age >= 60:
        total = total * 0.6
    elif age < 12:
        total = total * 0.5
    if tatkal and km > 100:
        total += 150
    return total
'''

def complexity(src):
    decisions = 0
    for node in ast.walk(ast.parse(src)):
        if isinstance(node, (ast.If, ast.For, ast.While, ast.IfExp)):
            decisions += 1
        elif isinstance(node, ast.BoolOp):
            decisions += len(node.values) - 1
    return decisions + 1

print("V(G) =", complexity(SOURCE))
exec(SOURCE)
tests = [(3, 50, False), (65, 50, False), (8, 50, False), (30, 50, False),
         (30, 200, True), (30, 50, True)]
for t in tests:
    print(t, "->", fare(*t))
```

Output:

```text
V(G) = 6
(3, 50, False) -> 0
(65, 50, False) -> 60.0
(8, 50, False) -> 50.0
(30, 50, False) -> 100
(30, 200, True) -> 550
(30, 50, True) -> 100
```

## Worked example 2: from flow graph counts

A graph has 11 edges and 9 nodes: $V(G) = 11 - 9 + 2 = 4$, so 3 predicate nodes and 4 independent paths.

## Basis path testing steps

1. Draw the flow graph.
2. Compute $V(G)$.
3. Find that many linearly independent paths (each adds a new edge).
4. Prepare inputs for each.

## Other structural techniques

- **Condition testing** and **data flow testing** (follow definition and use pairs of variables, DU chains).
- **Loop testing** for a simple loop with at most $n$ passes: skip the loop, 1 pass, 2 passes, $m < n$ passes, $n-1$, $n$, $n+1$.
- **Nested loops**: start with the innermost, hold outer loops at minimum, work outward.

## Black box versus white box

| Point | Black box | White box |
|---|---|---|
| Basis | Specification | Code |
| Finds missing features | Yes | No |
| Finds dead code | No | Yes |
| Level | Mostly system, acceptance | Mostly unit |

## Worked example 3: MC/DC

Decision: `a and (b or c)`. With 3 conditions, MC/DC needs at least 4 tests.

| Test | a | b | c | Result |
|---|---|---|---|---|
| 1 | T | T | F | T |
| 2 | F | T | F | F |
| 3 | T | F | F | F |
| 4 | T | F | T | T |

- Tests 1 and 2 differ only in `a` and flip the result.
- Tests 1 and 3 differ only in `b`.
- Tests 3 and 4 differ only in `c`.

Exhaustive testing needs $2^3 = 8$ cases.

## Common mistakes

- Treating compound condition as one predicate when using $P + 1$.
- Forgetting the exit node with multiple returns, which breaks $E - N + 2$.
- Saying 100 percent statement coverage means bug free.

## Exam notes

**Memorise**

- [ ] Three formulas for $V(G)$
- [ ] Coverage hierarchy
- [ ] Basis path steps, loop tests

**Likely questions**

1. **A graph has 14 edges, 11 nodes. $V(G)$?**
   $14 - 11 + 2 = 5$.
2. **Statement versus branch coverage?**
   Branch requires every outcome of every decision; statement only every line.
3. **What does $V(G)$ tell?**
   The number of independent paths and a measure of complexity.
4. **A module has 7 predicate nodes. Minimum basis paths?**
   8.
