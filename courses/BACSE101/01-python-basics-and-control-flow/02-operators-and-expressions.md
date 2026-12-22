---
title: "Operators and Expressions"
summary: "Arithmetic, comparison, logical and bitwise operators, their precedence, and worked expression evaluations."
---

# Operators and Expressions

An **operator** is a symbol that acts on values (its **operands**). An **expression** is any piece of code that produces a value.

---

## 1. Arithmetic operators

| Operator | Meaning | `17 op 5` |
| :---: | :--- | :--- |
| `+` | add | 22 |
| `-` | subtract | 12 |
| `*` | multiply | 85 |
| `/` | true division, always float | 3.4 |
| `//` | floor division | 3 |
| `%` | remainder | 2 |
| `**` | power | 1419857 |

```python
print(17 + 5, 17 - 5, 17 * 5)
print(17 / 5, 17 // 5, 17 % 5, 17 ** 5)
print(20 / 5)                  # still a float
print(-17 // 5, -17 % 5)       # floor goes downwards
print(17 // -5, 17 % -5)
```

```text
22 12 85
3.4 3 2 1419857
4.0
-4 3
-4 -3
```

The rule that always holds:

$$a = (a \mathbin{//} b) \times b + (a \bmod b)$$

- `//` rounds **down** (toward minus infinity), not toward zero.
- The remainder takes the **sign of the divisor**.

For $a=-17$, $b=5$: $(-4)\times 5 + 3 = -17$.

---

## 2. Assignment shortcuts

`x += 3` means `x = x + 3`. The same works for `-=`, `*=`, `/=`, `//=`, `%=`, `**=`.

---

## 3. Comparison operators

`==`, `!=`, `<`, `<=`, `>`, `>=` give `True` or `False`.

Python allows **chaining**, which reads like maths:

```python
ph = 7.2
print(6.5 <= ph <= 8.5)          # same as 6.5 <= ph and ph <= 8.5
print(1 < 3 < 2)
print("apple" < "banana", "Z" < "a")   # compared by character code
```

```text
True
False
True True
```

---

## 4. Logical operators

| `a` | `b` | `a and b` | `a or b` | `not a` |
| :---: | :---: | :---: | :---: | :---: |
| False | False | False | False | True |
| False | True | False | True | True |
| True | False | False | True | False |
| True | True | True | True | False |

**Short circuit:** Python stops as soon as the answer is known.

- `and` returns the first falsy operand, or the last one.
- `or` returns the first truthy operand, or the last one.

```python
x = 0
print(x != 0 and 10 / x > 1)    # right side never runs, no crash
print("" or "Guest")
print(5 and 9)
print(not "text")
```

```text
False
Guest
9
False
```

## 5. Membership and identity

- `in`, `not in`: is the item inside the collection?
- `is`, `is not`: are these the **same object**? Use it for `None`.

```python
bases = {"A", "C", "G", "T"}
print("A" in bases, "U" not in bases)
p = [1, 2]
q = [1, 2]
r = p
print(p == q, p is q, p is r)
```

```text
True True
True False True
```

---

## 6. Bitwise operators

Integers are stored in **binary**. Bitwise operators work on each bit position separately.

| Operator | Name | Result bit is 1 when |
| :---: | :--- | :--- |
| `&` | AND | both bits are 1 |
| `\|` | OR | at least one bit is 1 |
| `^` | XOR | the bits differ |
| `~` | NOT | flips bits: `~x` equals `-x - 1` |
| `<<` | left shift | `x << n` equals $x \times 2^n$ |
| `>>` | right shift | `x >> n` equals $\lfloor x / 2^n \rfloor$ |

```python
a, b = 12, 10
for label, value in [("a", a), ("b", b), ("a&b", a & b),
                     ("a|b", a | b), ("a^b", a ^ b),
                     ("a<<2", a << 2), ("a>>2", a >> 2)]:
    print(f"{label:5} {value:3}  {value:08b}")
print("~a", ~a)
```

```text
a      12  00001100
b      10  00001010
a&b     8  00001000
a|b    14  00001110
a^b     6  00000110
a<<2   48  00110000
a>>2    3  00000011
~a -13
```

### Using bits as flags

```python
READ, WRITE, EXEC = 4, 2, 1
perm = READ | WRITE            # switch on two flags
print(perm, bool(perm & WRITE), bool(perm & EXEC))
perm |= EXEC                   # set
perm &= ~WRITE                 # clear
perm ^= READ                   # toggle
print(perm)

n = 40
print("even" if n & 1 == 0 else "odd")
print("power of two" if n & (n - 1) == 0 else "not a power of two")
```

```text
6 True False
1
even
not a power of two
```

---

## 7. Precedence (highest first)

| Level | Operators |
| :---: | :--- |
| 1 | `( )` |
| 2 | `**` (right to left) |
| 3 | unary `+x`, `-x`, `~x` |
| 4 | `*`, `/`, `//`, `%` |
| 5 | `+`, `-` |
| 6 | `<<`, `>>` |
| 7 | `&` |
| 8 | `^` |
| 9 | `\|` |
| 10 | comparisons, `in`, `is` |
| 11 | `not` |
| 12 | `and` |
| 13 | `or` |

## 8. Worked evaluations

```python
print(2 + 3 * 4 ** 2 // 5)
print(2 ** 3 ** 2)
print(-3 ** 2, (-3) ** 2)
print(5 + 3 > 7 and not 2 == 3)
print(1 << 2 + 1)
```

```text
11
512
-9 9
True
8
```

**First line, step by step:** `4 ** 2` is 16, then `3 * 16` is 48, then `48 // 5` is 9, then `2 + 9` is 11.

**Second line:** `**` groups from the right: $2^{(3^2)} = 2^9 = 512$.

**Third line:** power binds tighter than the minus sign, so `-3 ** 2` is $-(3^2)$.

**Last line:** `+` happens before `<<`, so it is `1 << 3`.

## Common mistakes

- Using `^` for power. Power is `**`.
- Expecting `/` to give an integer.
- Writing `x == 1 or 2`, which is always truthy. Write `x in (1, 2)`.
- Confusing `&` (bits) with `and` (truth values).

## Exam notes

**Memorise**

- `/` float, `//` floor, `%` sign follows divisor.
- `x << n` multiplies by $2^n$, `x >> n` floor divides by $2^n$, `~x = -x - 1`.
- Order: power, unary, multiply, add, shift, `&`, `^`, `|`, compare, `not`, `and`, `or`.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Value of `-7 // 2` and `-7 % 2`? | `-4` and `1` |
| Value of `12 & 10`, `12 ^ 10`? | `8` and `6` |
| `==` against `is`? | Equal value against same object. |
| What is short circuit evaluation? | The second operand is skipped when the first already decides the result. |
| How to test if a number is odd with bits? | `n & 1` is 1 for odd numbers. |
