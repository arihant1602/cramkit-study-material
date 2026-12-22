---
title: "Data Types, Operators, and Interest Calculation"
summary: "Covers Java program structure, the JVM compilation pipeline, all eight primitive types, casting, operator precedence, Scanner input, printf formatting, and Indicative Experiment 1a."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module corresponds to **Indicative Experiment 1** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`, lab-only course). This topic covers the foundational Java concepts needed for **Experiment 1a (Calculating Interest for Financing Options)**.

---

## 1. Intuition: Why Java Works the Way It Does

When you write a C program and compile it on Linux, the compiler produces raw machine instructions tailored specifically to that CPU and operating system. Hand that executable to someone on Windows or macOS, and it refuses to run.

Java solves this portability problem with an idea called **Write Once, Run Anywhere (WORA)**. Think of a classical music score:

- **Your `.java` source file** is the composer's handwritten draft.
- **The `javac` compiler** typesets that draft into universal **sheet music** called **bytecode** (`.class`).
- **The Java Virtual Machine (JVM)** on each computer is a local musician who reads that universal sheet music and plays it on the local instrument (Windows, Linux, macOS, ARM, or x86-64).

Because every platform has its own JVM implementation, the **exact same `.class` bytecode file** runs everywhere without recompiling.

---

## 2. Java Program Structure

Every executable statement in classic Java lives inside a **class**. Even a minimal program wraps its entry-point method inside a class definition.

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, Java!");
    }
}
```

**Output:**

```text
Hello, Java!
```

### Anatomy of a Java Source File

A Java source file contains sections in this strict order:

1. **Package declaration (optional, at most one):** Places the class inside a namespace, for example `package com.example.lab1;`. Must appear before any `import` statements.
2. **Import statements (optional, zero or more):** Bring classes from other packages into scope, for example `import java.util.Scanner;` or wildcard `import java.util.*;`. Note that `java.lang.*` (which holds `String`, `System`, `Math`, and wrapper classes) is imported automatically.
3. **Class (or interface / enum / record) declarations (one or more):** Define the program's types.

### Decoding `public static void main(String[] args)`

Every keyword in the classic entry-point signature has an exact job:

| Token | Meaning | Why It Must Be There |
| --- | --- | --- |
| `public` | Access modifier | Allows the JVM (located outside your class and package) to invoke `main`. |
| `static` | Class-level member | Allows the JVM to call `main` directly on the class without creating an object first. |
| `void` | Return type | Indicates `main` returns no value to the JVM; exit status is sent via `System.exit(code)` if needed. |
| `main` | Method name | The fixed identifier the JVM searches for as the starting point of execution. |
| `String[] args` | Parameter | Holds command-line arguments passed after the class name (`java HelloWorld arg0 arg1`). Can also be written `String args[]` or `String... args`. |

> [!NOTE]
> Starting in JDK 25 (finalized as a standard feature), Java also supports simplified instance `main` methods (`void main()`) and compact source files for beginners. However, VIT lab evaluations, online judges, and classic textbooks expect the standard `public static void main(String[] args)` signature, so always use it in exams and lab submissions.

### Source-File Naming Rules

- A `.java` file can contain **at most one `public` top-level class**.
- If a file declares a `public` class named `FinancingInterest`, the file **must** be named exactly `FinancingInterest.java` (case-sensitive on Linux and macOS).
- Multiple non-`public` (package-private) classes may share the same `.java` file; compiling produces one `.class` file per class.
- If a file contains no `public` class, its filename does not have to match any class name inside it, though matching the class containing `main` is standard practice.

### Comments

| Style | Syntax | Purpose |
| --- | --- | --- |
| Single-line | `// note` | Short inline explanations from `//` to end of line. |
| Multi-line (block) | `/* note */` | Explanations spanning multiple lines (cannot be nested). |
| Documentation (Javadoc) | `/** note */` | Processed by the `javadoc` tool to generate HTML API documentation. |

### Identifiers, Naming Conventions, and Reserved Keywords

An **identifier** is the name you give to a class, method, variable, parameter, or package.

**Strict compiler rules:**
- Allowed characters: Unicode letters (typically `A`–`Z`, `a`–`z`), digits (`0`–`9`), underscore (`_`), and currency symbols (`$` — avoid in normal code because compilers use it in generated class names).
- Cannot begin with a digit (`2option` is illegal; `option2` is valid).
- Cannot be a single standalone underscore `_` (reserved as a keyword since Java 9).
- Case-sensitive: `principal`, `Principal`, and `PRINCIPAL` are three distinct identifiers.
- Cannot equal any reserved keyword or literal (`true`, `false`, `null`).

**Standard Java naming conventions:**
- Classes and interfaces: `PascalCase` (for example, `FinancingInterest`, `Scanner`)
- Methods and variables: `camelCase` (for example, `calculateInterest`, `annualRate`)
- Constants (`static final`): `UPPER_SNAKE_CASE` (for example, `MAX_RATE`, `DAYS_IN_YEAR`)
- Packages: lowercase dot-separated (for example, `java.util`)

**All 51 reserved keywords in Java** (plus reserved literals `true`, `false`, and `null` that also cannot be used as identifiers):

| Category | Keywords |
| --- | --- |
| Data types & void | `boolean`, `byte`, `char`, `double`, `float`, `int`, `long`, `short`, `void` |
| Control flow | `break`, `case`, `continue`, `default`, `do`, `else`, `for`, `if`, `return`, `switch`, `while` |
| Exception handling | `assert`, `catch`, `finally`, `throw`, `throws`, `try` |
| OOP & declarations | `class`, `enum`, `extends`, `implements`, `import`, `instanceof`, `interface`, `new`, `package`, `super`, `this` |
| Modifiers | `abstract`, `final`, `native`, `private`, `protected`, `public`, `static`, `strictfp`, `synchronized`, `transient`, `volatile` |
| Unused / reserved | `const`, `goto`, `_` |

`const` and `goto` are reserved to prevent C-style usage even though Java does not implement them. `strictfp` remains a keyword even though floating-point arithmetic became strictly IEEE 754 by default in Java 17. Contextual keywords such as `var`, `yield`, `record`, `sealed`, `non-sealed`, `permits`, and `when` carry special meaning only in specific grammar positions and are not reserved everywhere.

---

## 3. JDK, JRE, and JVM Compilation Pipeline

Beginners frequently mix up **JDK**, **JRE**, and **JVM**. Formally, they form concentric layers of tooling:

- **JVM (Java Virtual Machine):** The abstract runtime engine that loads, verifies, and executes `.class` bytecode. It provides memory management (heap, stack, garbage collection) and enforces security checks. It is platform-specific, which is what makes bytecode platform-independent.
- **JRE (Java Runtime Environment):** The **JVM plus standard runtime libraries** (such as `java.lang`, `java.util`, `java.io`) and supporting files needed to **run** compiled Java programs.
- **JDK (Java Development Kit):** The **JRE plus development tools** needed to **write, compile, debug, and package** Java programs: `javac` (compiler), `java` (launcher), `javadoc` (doc generator), `jar` (archiver), `jdb` (debugger), `javap` (bytecode disassembler), and `jshell` (interactive REPL).

| Component | Contains | Can Run Bytecode? | Can Compile `.java`? |
| --- | --- | --- | --- |
| **JVM** | Class Loader, Bytecode Verifier, Interpreter, JIT Compiler, Runtime Data Areas, Garbage Collector | Yes (with core libs) | No |
| **JRE** | JVM + core class libraries + runtime support files | Yes | No |
| **JDK** | JRE + `javac`, `javadoc`, `jar`, `jdb`, `javap`, `jshell` | Yes | Yes |

> [!NOTE]
> Starting with JDK 11, Oracle and OpenJDK stopped distributing a separate standalone JRE installer; developers install a JDK and, if needed, build custom minimal runtimes using `jlink`. Still, conceptually (and in exams), the nesting rule holds: **JDK = JRE + Dev Tools** and **JRE = JVM + Standard Libraries**.

### Step-by-Step Compilation and Execution Pipeline

```mermaid
flowchart LR
    Src["Source Code (FinancingInterest.java)"] --> Javac["javac Compiler"]
    Javac --> Byte["Bytecode (FinancingInterest.class)"]
    Byte --> Loader["Class Loader"]
    Loader --> Verifier["Bytecode Verifier"]
    Verifier --> Engine["Execution Engine (Interpreter + JIT)"]
    Engine --> Native["OS / CPU Machine Instructions"]
    GC["Garbage Collector"] --- Engine
```

1. **Edit:** You write human-readable code in `FinancingInterest.java`.
2. **Compile (`javac FinancingInterest.java`):** Checks syntax, types, and access rules. On success, emits platform-independent bytecode into `FinancingInterest.class`. No native CPU instructions are produced yet.
3. **Launch (`java FinancingInterest`):** Starts the JVM. Notice you pass the **class name without `.class`**.
4. **Class Loading:** The Class Loader locates and loads `.class` files (your classes plus referenced JDK classes like `java.util.Scanner`) into the JVM's Method Area / Metaspace.
5. **Bytecode Verification:** Verifies the bytecode obeys type safety, stack bounds, and access rules so corrupted or malicious bytecode cannot corrupt memory.
6. **Execution:**
   - The **Interpreter** executes bytecode instructions immediately for fast startup.
   - The **JIT (Just-In-Time) Compiler** detects frequently executed "hot" loops and methods at runtime and compiles them directly into native machine code for high speed.
   - The **Garbage Collector (GC)** automatically reclaims heap objects that are no longer reachable.

> [!TIP]
> Since JDK 11, you can also run a single self-contained source file directly with `java FinancingInterest.java` (single-file source-code launch), which compiles in memory without leaving a `.class` file on disk. In exams and multi-file projects, always demonstrate the explicit two-step flow: `javac ClassName.java` followed by `java ClassName`.

---

## 4. Primitive vs Reference Data Types

**Intuition:** Imagine two kinds of variables in memory.
- A **primitive** variable is a labeled box that holds the **actual value directly** (for example, the number `42`).
- A **reference** variable is a labeled box that holds the **memory address (reference)** pointing to an object sitting elsewhere on the **heap** (for example, a `String` or `Scanner` object).

| Feature | Primitive Types | Reference Types |
| --- | --- | --- |
| Examples | `byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean` | `String`, arrays (`int[]`), classes (`Scanner`), interfaces, enums |
| What variable stores | Actual raw binary value | Reference (address/handle) to an object on the heap (or `null`) |
| Where value lives | Stack frame (for locals) or directly inside object (for fields) | Object lives on the **heap**; reference variable lives on the stack (or inside another object) |
| Number of types | Fixed at exactly **8** | Unlimited (built-in and user-defined) |
| Methods on value | None (`x.toString()` is illegal on primitive `int x`) | Has methods and fields (`name.length()`, `sc.nextDouble()`) |
| Can be `null`? | No | Yes (`String s = null;`) |
| Equality with `==` | Compares actual values | Compares **references** (whether both point to the same object), not contents |
| Default value (fields) | `0`, `0.0`, `'\u0000'`, or `false` | `null` |

### All 8 Primitive Data Types (Complete Specification)

Java fixes the bit width of every numeric primitive across all operating systems and CPUs. There is no platform-dependent `int` size like in C/C++.

| Type | Kind | Width | Exact Minimum Value | Exact Maximum Value | Literal Suffix | Field Default |
| --- | --- | --- | --- | --- | --- | --- |
| `byte` | Signed integer | 8 bits (1 byte) | $-128$ ($-2^7$) | $127$ ($2^7 - 1$) | None | `(byte) 0` |
| `short` | Signed integer | 16 bits (2 bytes) | $-32{,}768$ ($-2^{15}$) | $32{,}767$ ($2^{15} - 1$) | None | `(short) 0` |
| `int` | Signed integer | 32 bits (4 bytes) | $-2{,}147{,}483{,}648$ ($-2^{31}$) | $2{,}147{,}483{,}647$ ($2^{31} - 1$) | None (default integer literal) | `0` |
| `long` | Signed integer | 64 bits (8 bytes) | $-9{,}223{,}372{,}036{,}854{,}775{,}808$ ($-2^{63}$) | $9{,}223{,}372{,}036{,}854{,}775{,}807$ ($2^{63} - 1$) | `L` or `l` (prefer `L`) | `0L` |
| `float` | IEEE 754 binary32 | 32 bits (4 bytes) | Smallest positive subnormal: `1.4E-45` (min normal: `1.1754944E-38`) | `3.4028235E38` (~7 decimal digits precision) | `f` or `F` | `0.0f` |
| `double` | IEEE 754 binary64 | 64 bits (8 bytes) | Smallest positive subnormal: `4.9E-324` (min normal: `2.2250738585072014E-308`) | `1.7976931348623157E308` (~15–17 decimal digits precision) | `d` or `D` (default decimal literal) | `0.0d` |
| `char` | Unsigned UTF-16 code unit | 16 bits (2 bytes) | `0` (`'\u0000'`) | `65535` (`'\uffff'`) | Single quotes `'A'` | `'\u0000'` |
| `boolean` | Logical truth value | JVM-dependent (not precisely specified) | `false` | `true` | None | `false` |

> [!IMPORTANT]
> **Critical exam trap — Default values apply ONLY to fields (instance and `static` class variables), NOT to local variables.** A local variable declared inside a method (like `main`) is **never** auto-initialized by Java; reading it before explicitly assigning a value produces a **compile-time error** (`variable x might not have been initialized`).

> [!NOTE]
> `float` and `double` are signed, so their most negative finite values are `-Float.MAX_VALUE` (`-3.4028235E38`) and `-Double.MAX_VALUE` (`-1.7976931348623157E308`), respectively. `Float.MIN_VALUE` and `Double.MIN_VALUE` represent the smallest **positive** nonzero values, not the most negative values!

### Why Signed Integers Range from $-2^{n-1}$ to $2^{n-1} - 1$ (Two's Complement)

All four integer types (`byte`, `short`, `int`, `long`) use **two's complement** binary representation. In an $n$-bit signed integer:
- The most significant bit (MSB, position $n - 1$) has negative weight $-2^{n-1}$.
- The remaining $n - 1$ bits have positive weights $2^{n-2}, 2^{n-3}, \text{down to } 2^0$.

Therefore:
- **Minimum value** sets MSB $= 1$ and all other bits $= 0$: $-2^{n-1}$.
- **Maximum value** sets MSB $= 0$ and all other bits $= 1$: $\sum_{k=0}^{n-2} 2^k = 2^{n-1} - 1$.
- **Zero** has a single unique representation (all zeros), unlike sign-magnitude which wastes a slot on `-0`.

For `byte` ($n = 8$):
- Minimum: `10000000`$_2 = -2^7 = -128$
- Maximum: `01111111`$_2 = 2^7 - 1 = 127$
- Total distinct values: $2^8 = 256$ (128 negative + 1 zero + 127 positive).

### Why `0.1 + 0.2 != 0.3` in IEEE 754 Floating Point

Just as $\frac{1}{3} = 0.3333\overline{3}_{10}$ cannot terminate in base 10, $\frac{1}{10}$ cannot terminate in base 2:

$$\frac{1}{10} = \frac{1}{16} + \frac{1}{32} + \frac{1}{256} + \frac{1}{512} + \text{repeating } \overline{0011}_2 = 0.0\overline{0011}_2$$

Because `double` stores only 53 bits of significand (1 implicit + 52 stored), `0.1`, `0.2`, and `0.3` are rounded to the nearest binary64 values:

- Exact `double` stored for `0.1`: `0.1000000000000000055511151231257827021181583404541015625`
- Exact `double` stored for `0.2`: `0.200000000000000011102230246251565404236316680908203125`
- Exact `double` stored for `0.3`: `0.299999999999999988897769753748434595763683319091796875`
- Computed `0.1 + 0.2`: `0.30000000000000004` (`0.1 + 0.2 == 0.3` evaluates to `false`!)

**Consequence for financial code:** Format outputs cleanly with `printf("%.2f", value)`, avoid comparing floating-point values directly with `==` (use `Math.abs(a - b) < 1e-9`), and use `java.math.BigDecimal` (constructed from `String`) for exact decimal currency arithmetic in production software.

### Literals and Escape Sequences

| Literal Kind | Example | Notes |
| --- | --- | --- |
| Decimal integer | `42`, `1_000_000` | Default type is `int`. Underscores improve readability (cannot start/end a literal or touch `.`, `L`, `f`). |
| Binary integer | `0b101010` or `0B101010` | Prefix `0b`/`0B` (value `42`). |
| Octal integer | `052` | Leading `0` means base 8 (value $5 \times 8 + 2 = 42$). Watch out for accidental leading zeros! |
| Hexadecimal integer | `0x2A` or `0X2a` | Prefix `0x`/`0X` (value $2 \times 16 + 10 = 42$). |
| `long` literal | `9_000_000_000L` | Suffix `L` is required whenever the value exceeds `int` range. |
| `float` / `double` | `3.14f`, `3.14`, `1.5e-3` | Decimal literals default to `double`; `3.14` without `f` fails to assign to `float`. |
| `char` literal | `'A'`, `'\u0041'`, `65` | Single quotes for one UTF-16 code unit. Notice `'A'` is numeric code `65`. |
| `String` literal | `"Hello"` | Double quotes; creates an immutable `String` object (reference type, not primitive!). |

Common `char` / `String` escape sequences: `\n` (newline), `\t` (horizontal tab), `\r` (carriage return), `\\` (backslash), `\"` (double quote), `\'` (single quote), `\b` (backspace), `\f` (form feed), `\uXXXX` (4-hex-digit Unicode escape).

---

## 5. Type Casting, Widening, Narrowing, and Numeric Promotion

### Widening (Implicit) Conversions

Java automatically converts a smaller-range type to a wider compatible type without needing a cast:

```mermaid
flowchart LR
    B["byte (8-bit)"] --> S["short (16-bit)"]
    S --> I["int (32-bit)"]
    C["char (16-bit unsigned)"] --> I
    I --> L["long (64-bit)"]
    L --> F["float (32-bit IEEE 754)"]
    F --> D["double (64-bit IEEE 754)"]
```

**Two subtle rules every exam tests:**
1. **Why neither `byte` nor `short` widens to `char`:** `byte` and `short` are signed (can hold negative values), while `char` is unsigned ($0$ to $65{,}535$). Converting `byte` or `short` to `char` requires an explicit cast `(char)`.
2. **Widening does not always preserve precision:** `int` (32 bits) to `float` (24 bits of significand precision) and `long` (64 bits) to `float` or `double` (53 bits of significand) are widening conversions because the **magnitude range** is wider, yet precision can be lost! Example verified in JDK 25: `long bigLong = 123456789L; float f = bigLong;` stores `123456792.0`, silently losing the last digits.

### Narrowing (Explicit) Conversions

Converting a wider type to a narrower type requires an explicit cast `(targetType) expression` because data (magnitude or fractional part) may be lost.

1. **Floating-point to integer:** Truncates toward zero (drops the fractional part; does **not** round!).
   - `(int) 3.99` evaluates to `3`
   - `(int) -3.99` evaluates to `-3`
2. **Larger integer to smaller integer:** Keeps only the lowest $k$ bits (where $k$ is the target bit width) and reinterprets them in two's complement. Mathematically, for target `byte` ($k = 8$, modulus $256$):
   - Take $v \bmod 256$ in $[0, 255]$.
   - If the result is $\ge 128$, subtract $256$.

**Worked Example 1 — Narrowing Cast Trace:**
- `(byte) 130`:
  1. $130 \bmod 256 = 130$ (binary `10000010`$_2$).
  2. Since $130 \ge 128$, subtract $256$: $130 - 256 = -126$.
  3. Result: **`-126`**.
- `(byte) 256`:
  1. $256 \bmod 256 = 0$ (lowest 8 bits are `00000000`$_2$).
  2. Result: **`0`**.
- `(byte) -129`:
  1. $-129 + 256 = 127$ (lowest 8 bits are `01111111`$_2$).
  2. Since $127 < 128$, result: **`127`**.

### Numeric Promotion Rules in Expressions

When an arithmetic operator (`+`, `-`, `*`, `/`, `%`) evaluates operands:
1. If either operand is `double`, the other is promoted to `double` (result is `double`).
2. Else if either operand is `float`, the other is promoted to `float`.
3. Else if either operand is `long`, the other is promoted to `long`.
4. Otherwise, **both operands are promoted to `int`** — even if both started as `byte`, `short`, or `char`!

**Classic compile error:**

```java
byte a = 10;
byte b = 20;
// byte c = a + b;        // COMPILE ERROR: possible lossy conversion from int to byte
byte c = (byte) (a + b);  // Valid: result is explicitly cast back to byte (30)
```

Notice also why `char` arithmetic works as integers:

```java
char ch = 'A';            // numeric value 65
int nextCode = ch + 1;    // 65 + 1 = 66 (int)
char nextChar = (char) (ch + 1); // 'B'
```

And notice **integer division truncation**: `7 / 2` promotes neither operand to `double`, so the result is integer `3`, whereas `7.0 / 2` promotes `2` to `2.0` and evaluates to `3.5`.

---

## 6. Operators, Precedence, and Associativity

Operators are grouped from **highest precedence** (evaluated first) to **lowest precedence** (evaluated last). Within the same row, **associativity** decides grouping order.

| Level | Category | Operators | Associativity |
| --- | --- | --- | --- |
| 1 (highest) | Postfix | `expr++`, `expr--` | Left to right |
| 2 | Unary | `++expr`, `--expr`, `+expr`, `-expr`, `~`, `!`, `(type)` | Right to left |
| 3 | Multiplicative | `*`, `/`, `%` | Left to right |
| 4 | Additive | `+`, `-` (and `String` concatenation `+`) | Left to right |
| 5 | Shift | `<<`, `>>`, `>>>` | Left to right |
| 6 | Relational | `<`, `<=`, `>`, `>=`, `instanceof` | Left to right |
| 7 | Equality | `==`, `!=` | Left to right |
| 8 | Bitwise AND | `&` | Left to right |
| 9 | Bitwise XOR | `^` | Left to right |
| 10 | Bitwise OR | `\|` | Left to right |
| 11 | Logical AND (short-circuit) | `&&` | Left to right |
| 12 | Logical OR (short-circuit) | `\|\|` | Left to right |
| 13 | Ternary conditional | `?:` | Right to left |
| 14 (lowest) | Assignment | `=`, `+=`, `-=`, `*=`, `/=`, `%=`, `&=`, `^=`, `\|=`, `<<=`, `>>=`, `>>>=` | Right to left |

> [!TIP]
> Notice where `&&` and `||` sit relative to `&`, `|`, and `==`:
> - `==` binds **tighter** than `&`, `^`, and `|`, so `n & 1 == 0` fails to compile (`1 == 0` is `boolean`, and `int & boolean` is illegal). Always write `(n & 1) == 0`.
> - When an expression becomes hard to read at a glance, use parentheses `(` and `)` rather than making readers memorize the table.

### Key Subtle Operator Behaviors

1. **Guaranteed Left-to-Right Operand Evaluation:** Unlike C/C++ (where `x++ + ++x` is undefined behavior), Java **strictly guarantees** operands are evaluated left to right before applying an operator.

   **Worked Example 2 — Pre/Post-Increment Trace:**
   Given `int x = 5; int r = x++ + ++x + x;`:
   - Operand 1 (`x++`): yields current value `5`, then increments `x` to `6`.
   - Operand 2 (`++x`): increments `x` to `7`, then yields `7`.
   - Sum of first two operands: `5 + 7 = 12`.
   - Operand 3 (`x`): reads current value `7`.
   - Total `r = 12 + 7 = 19`, and final `x = 7`. (Verified with JDK 25: `r = 19, final x = 7`.)

2. **Short-Circuit (`&&`, `||`) vs Non-Short-Circuit (`&`, `|`):**
   - In `a && b`, if `a` is `false`, `b` is **never evaluated** (useful for guarding division by zero: `d != 0 && n % d == 0`, or null checks: `s != null && s.length() > 0`).
   - In `a || b`, if `a` is `true`, `b` is **never evaluated**.
   - Single `&` and `|` on `boolean` operands always evaluate **both** sides.

3. **String Concatenation with `+` (Left-to-Right Trap):**
   Once either operand of `+` is a `String`, `+` performs string concatenation instead of addition.

   **Worked Example 3 — Concatenation Trace:**
   - `1 + 2 + "3"`: `(1 + 2)` is integer addition `3`, then `3 + "3"` concatenates to **`"33"`**.
   - `"1" + 2 + 3`: `("1" + 2)` concatenates to `"12"`, then `"12" + 3` concatenates to **`"123"`**.
   - `"1" + (2 + 3)`: parentheses force `(2 + 3)` first to `5`, then `"1" + 5` concatenates to **`"15"`**.

4. **Compound Assignment Implicit Cast:**
   `b += 5` is roughly equivalent to `b = (typeOfB) (b + 5)`. Thus `byte b = 10; b += 5;` **compiles cleanly** and yields `15`, even though `b = b + 5;` fails to compile!

5. **Comparing Strings:**
   `==` compares whether two `String` references point to the same memory location, whereas `s1.equals(s2)` compares their characters. Always use `.equals()` (or `.equalsIgnoreCase()`) for `String` content equality.

---

## 7. Console Input with `Scanner` and Formatted Output with `printf`

### Reading Input Using `java.util.Scanner`

`Scanner` breaks input into whitespace-delimited **tokens** (spaces, tabs, and newlines separate tokens by default).

```java
import java.util.Scanner;

Scanner sc = new Scanner(System.in);
```

| Method | Return Type | Behavior |
| --- | --- | --- |
| `nextByte()` / `nextShort()` / `nextInt()` / `nextLong()` | Integer primitive | Reads the next token and parses it as that integer type; throws `InputMismatchException` if invalid or out of range. |
| `nextFloat()` / `nextDouble()` | Floating-point primitive | Reads the next token and parses it as `float` or `double`. |
| `nextBoolean()` | `boolean` | Parses `"true"` or `"false"` (case-insensitive). |
| `next()` | `String` | Reads the next whitespace-delimited word (stops at space, tab, or newline). |
| `nextLine()` | `String` | Reads everything remaining on the current line up to (and discards) the line terminator. |
| `hasNextInt()` / `hasNextDouble()` | `boolean` | Peeks ahead without consuming input; returns `true` if the next token can be parsed as that type. |
| `close()` | `void` | Releases the scanner. **Caution:** Closing a `Scanner` wrapped around `System.in` also closes `System.in` for the rest of the program! Do it once at the end of `main`. |

### The Classic `nextInt()` / `nextDouble()` + `nextLine()` Trap

Suppose the input is:

```text
101
Arihant Kumar
```

Token-based methods (`nextInt()`, `nextDouble()`, `next()`) read only `101` and **leave the trailing newline `\n` sitting in the input buffer**. If you immediately call `sc.nextLine()` for the name, it instantly consumes that leftover `\n` and returns an empty string `""`!

**Fix:** Call an extra `sc.nextLine();` to discard the leftover newline before reading the real line:

```java
import java.util.Scanner;

public class ScannerNewlineFix {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int id = sc.nextInt();
        sc.nextLine(); // consume leftover newline character
        String name = sc.nextLine();
        System.out.println("ID: " + id + ", Name: " + name);
        sc.close();
    }
}
```

**Input:**

```text
101
Arihant Kumar
```

**Output:**

```text
ID: 101, Name: Arihant Kumar
```

> [!TIP]
> `Scanner` uses the JVM's default `Locale` to interpret decimal points (`.` in `en_US`/`en_IN`, `,` in some European locales). In locale-sensitive code, you can enforce `.` with `sc.useLocale(Locale.US)`.

### Formatted Output with `System.out.printf`

Java gives you three core output methods on `System.out`:
- `print(x)`: Prints `x` with no trailing newline.
- `println(x)`: Prints `x` followed by a platform line separator.
- `printf(format, arg1, arg2)` (and `String.format(format, arg1, arg2)`): Formats values using placeholders of the form:

```text
%[flags][width][.precision]conversion
```

**Essential conversion specifiers:**

| Specifier | Type | Example Output |
| --- | --- | --- |
| `%d` | Decimal integer (`byte`, `short`, `int`, `long`) | `42` |
| `%f` | Fixed-point floating point (`float`, `double`) | `8500.00` (with `%.2f`) |
| `%e` / `%E` | Scientific notation | `8.50e+03` |
| `%s` / `%S` | String (or any object via `toString()`) | `Option 1` |
| `%c` | Single character | `A` |
| `%b` | Boolean | `true` |
| `%x` / `%o` | Hexadecimal / Octal integer | `ff` / `377` (for `255`) |
| `%n` | Platform-independent newline (`\n` on Linux/macOS, `\r\n` on Windows) | (line break) |
| `%%` | Literal percent sign | `%` |

**Common flags and verified outputs (JDK 25):**

| Format Call | Output | Explanation |
| --- | --- | --- |
| `printf("\|%10.2f\|%n", 1234.567)` | `\|   1234.57\|` | Width 10, right-aligned, rounded to 2 decimal places |
| `printf("\|%-10.2f\|%n", 1234.567)` | `\|1234.57   \|` | `-` flag left-aligns within width 10 |
| `printf("\|%,.2f\|%n", 1234567.89)` | `\|1,234,567.89\|` | `,` flag adds grouping separators |
| `printf("\|%05d\|%n", 42)` | `\|00042\|` | `0` flag zero-pads to width 5 |
| `printf("\|%+d\| \|%+d\|%n", 42, -42)` | `\|+42\| \|-42\|` | `+` flag always displays the sign |
| `printf("%x %o%n", 255, 255)` | `ff 377` | Lowercase hex and octal |
| `printf("100%% done%n")` | `100% done` | `%%` escapes a literal `%` |

Always prefer `%n` over `\n` inside `printf` format strings so line endings automatically match the host operating system.

---

## 8. Indicative Experiment 1a: Calculating Interest for Financing Options

### Problem Summary

Bobby, a financial analyst at a construction company, needs to evaluate two financing options for a project. Each option has its own **principal amount** ($P$) and **annual interest rate** ($R$, in percent). Read both pairs from standard input and compute the interest for each option using the rule:

$$I = \frac{P \times R}{100}$$

> [!WARNING]
> **Ambiguities in the syllabus statement (`BACSE102.txt`):**
> 1. **Missing time period ($T$):** Standard simple interest is $I = \frac{P \cdot R \cdot T}{100}$. Here, Experiment 1a explicitly instructs multiplying principal by annual interest rate and dividing by `100`, which fixes $T = 1$ year.
> 2. **Unspecified I/O formatting:** The syllabus does not prescribe exact input prompts, input ordering (interleaved `P1 R1 P2 R2` vs grouped `P1 P2 R1 R2`), currency symbol, or decimal precision. The program below reads `P1 R1 P2 R2` cleanly without interactive prompts (standard for automated lab judges), prints interest to 2 decimal places (`%.2f`), and compares the two options. Adjust prompt text or input order if your lab portal specifies a different contract.

### Design Considerations

1. **Choose `double`, not `int`:** Construction project principals and interest rates (like `8.5%` or `7.25%`) can be large and fractional. Even if a user types integers like `50000` and `6`, storing them as `double` and dividing by `100.0` avoids integer-division truncation.
2. **Format monetary output:** Printing raw `double` values can display `1.2E7` or `9012.345487499999`. Using `printf("%.2f%n", value)` produces readable two-decimal figures and hides tiny IEEE 754 representation artifacts.
3. **Comparison logic:** Comparing `interest1` and `interest2` with `if / else if / else` directly supports Bobby's analyst decision (and handles ties gracefully).

### Complete Runnable Solution (`FinancingInterest.java`)

```java
import java.util.Scanner;

public class FinancingInterest {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read Option 1 inputs
        double principal1 = sc.nextDouble();
        double rate1 = sc.nextDouble();

        // Read Option 2 inputs
        double principal2 = sc.nextDouble();
        double rate2 = sc.nextDouble();

        // Calculate annual interest: (Principal * Annual Rate) / 100.0
        double interest1 = (principal1 * rate1) / 100.0;
        double interest2 = (principal2 * rate2) / 100.0;

        // Display formatted results to 2 decimal places
        System.out.printf("Interest for Option 1: %.2f%n", interest1);
        System.out.printf("Interest for Option 2: %.2f%n", interest2);

        // Compare the two financing options
        if (interest1 < interest2) {
            System.out.printf("Option 1 has lower interest by %.2f%n", interest2 - interest1);
        } else if (interest2 < interest1) {
            System.out.printf("Option 2 has lower interest by %.2f%n", interest1 - interest2);
        } else {
            System.out.println("Both financing options have equal interest.");
        }

        sc.close();
    }
}
```

> [!TIP]
> Online evaluation portals (such as NeoColab/CodeTantra-style labs) often require the driver class to be named `public class Main` (inside `Main.java`). Simply rename `FinancingInterest` to `Main` if your portal mandates it. For interactive terminal demos where a human types at the keyboard, add `System.out.print("Enter principal for Option 1: ");` before each `sc.nextDouble()`.

### Line-by-Line Walkthrough

| Lines | What Happens |
| --- | --- |
| `import java.util.Scanner;` | Imports `Scanner` from `java.util` so the program can parse console input. |
| `public class FinancingInterest` | Declares the public class; filename must be `FinancingInterest.java`. |
| `public static void main(String[] args)` | Program entry point invoked by the JVM. |
| `Scanner sc = new Scanner(System.in);` | Attaches a token-based reader to standard input (`System.in`). |
| `double principal1 = sc.nextDouble();` (and next 3 reads) | Parses four floating-point tokens (works whether separated by spaces or newlines). |
| `double interest1 = (principal1 * rate1) / 100.0;` | Evaluates multiplication first (parentheses make intent explicit), then divides by `100.0`. Using `100.0` ensures floating-point division even if variables were integers. |
| `System.out.printf("Interest for Option 1: %.2f%n", interest1);` | Rounds `interest1` to 2 decimal places using half-up formatting behavior of `Formatter` and appends a platform newline. |
| `if / else if / else` | Prints whichever financing option incurs lower interest along with the exact difference, or reports equality. |
| `sc.close();` | Closes the `Scanner` at program exit to release resources cleanly. |

### Worked Test Cases (Compiled and Executed on JDK 25)

#### Test Case 1 — Standard Fractional Rates

**Input:**

```text
100000 8.5
120000 7.25
```

**Intermediate steps:**
- Option 1: $\frac{100000 \times 8.5}{100} = \frac{850000}{100} = 8500.00$
- Option 2: $\frac{120000 \times 7.25}{100} = \frac{870000}{100} = 8700.00$
- Comparison: $8500.00 < 8700.00$, difference $= 8700.00 - 8500.00 = 200.00$

**Actual Output:**

```text
Interest for Option 1: 8500.00
Interest for Option 2: 8700.00
Option 1 has lower interest by 200.00
```

#### Test Case 2 — Equal Principals, Different Rates

**Input:**

```text
50000 6
50000 6.5
```

**Intermediate steps:**
- Note that `6` is automatically widened from `int` token to `double` `6.0`.
- Option 1: $\frac{50000 \times 6.0}{100.0} = 3000.00$
- Option 2: $\frac{50000 \times 6.5}{100.0} = 3250.00$
- Comparison: $3000.00 < 3250.00$, difference $= 250.00$

**Actual Output:**

```text
Interest for Option 1: 3000.00
Interest for Option 2: 3250.00
Option 1 has lower interest by 250.00
```

#### Test Case 3 — Equal Total Interest

**Input:**

```text
200000 5
100000 10
```

**Intermediate steps:**
- Option 1: $\frac{200000 \times 5}{100} = 10000.00$
- Option 2: $\frac{100000 \times 10}{100} = 10000.00$
- Comparison: `interest1 == interest2` (`else` branch executes).

**Actual Output:**

```text
Interest for Option 1: 10000.00
Interest for Option 2: 10000.00
Both financing options have equal interest.
```

#### Test Case 4 — High-Precision Fractional Inputs (IEEE 754 Artifact Demo)

**Input:**

```text
123456.78 8.375
98765.43 9.125
```

**Intermediate steps:**
- Option 1 mathematical exact value: $123456.78 \times 8.375 / 100 = 10339.505325$ → rounds to `10339.51`.
- Option 2 mathematical exact value: $98765.43 \times 9.125 / 100 = 9012.3454875$ (in binary64 `double`, stored as `9012.345487499999`) → rounds to `9012.35`.
- Difference: $10339.505325 - 9012.3454875 = 1327.1598375$ (in binary64 `double`, `1327.1598375000012`) → rounds to `1327.16`.

**Actual Output:**

```text
Interest for Option 1: 10339.51
Interest for Option 2: 9012.35
Option 2 has lower interest by 1327.16
```

### Interactive Console Variant (Prompted)

If your lab faculty asks for user-friendly terminal prompts:

```java
import java.util.Scanner;

public class FinancingInteractive {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter principal for Option 1: ");
        double p1 = sc.nextDouble();
        System.out.print("Enter annual interest rate (%) for Option 1: ");
        double r1 = sc.nextDouble();

        System.out.print("Enter principal for Option 2: ");
        double p2 = sc.nextDouble();
        System.out.print("Enter annual interest rate (%) for Option 2: ");
        double r2 = sc.nextDouble();

        double i1 = (p1 * r1) / 100.0;
        double i2 = (p2 * r2) / 100.0;

        System.out.printf("Option 1 Interest: %.2f%n", i1);
        System.out.printf("Option 2 Interest: %.2f%n", i2);

        sc.close();
    }
}
```

### Time and Space Complexity

- **Time Complexity:** $O(1)$ — constant number of reads, multiplications, divisions, and prints.
- **Space Complexity:** $O(1)$ — four input variables and two computed interest variables.

---

## 9. Common Mistakes and Misconceptions

1. **Integer division truncation (`(p * r) / 100` with `int` variables):**
   *Why it happens:* Students write `int p = 1000, r = 5; double interest = (p * r) / 100;` expecting a decimal result because the left side is `double`. In Java, the right-hand side is evaluated completely **first** using integer math — so `1050 / 100` produces `10`, and only *then* widens to `10.0`.
   *Fix:* Store `p` and `r` as `double` or divide by `100.0`.

2. **Forgetting `f` on `float` literals (`float r = 8.5;`):**
   *Why it happens:* Every decimal literal defaults to `double` (64-bit). Assigning it to `float` (32-bit) is a narrowing conversion and fails to compile.
   *Fix:* Write `8.5f` or prefer `double`.

3. **Filename mismatch with `public class`:**
   *Why it happens:* Writing `public class Interest` inside `Main.java` triggers `class Interest is public, should be declared in a file named Interest.java`.
   *Fix:* Keep filename and `public class` name identical (including capitalization).

4. **`byte` + `byte` or `short` + `short` compile error:**
   *Why it happens:* Binary numeric promotion lifts `byte`, `short`, and `char` operands to `int` before addition.
   *Fix:* Store the sum in an `int`, or explicitly cast: `byte c = (byte) (a + b);`.

5. **Reading an uninitialized local variable:**
   *Why it happens:* Students hear "Java initializes integers to `0`" and assume that applies inside `main`. Default values apply **only to class fields**, never to local variables.
   *Fix:* Always initialize local variables before reading them.

6. **Leaving a leftover newline after `nextInt()` / `nextDouble()` before `nextLine()`:**
   *Why it happens:* Token readers stop right before `\n`, so the next `nextLine()` returns an empty string `""`.
   *Fix:* Add a dummy `sc.nextLine();` to clear the newline before calling `sc.nextLine()` for text input.

7. **Comparing `double` values with `==` (or expecting `0.1 + 0.2 == 0.3`):**
   *Why it happens:* Binary floating point cannot represent most decimal fractions exactly.
   *Fix:* Compare with a tolerance (`Math.abs(a - b) < 1e-9`) or use `BigDecimal` for exact currency math.

8. **Confusing `=` (assignment) with `==` (equality) and `==` with `.equals()`:**
   In Java, `if (x = 5)` fails to compile for `int` (good safety catch!), **but** `if (flag = true)` *does* compile for `boolean` and silently assigns `true`! For `String`, `==` compares references, not characters.

---

## 10. Exam Notes

### Memorisation Checklist

- [ ] JDK = JRE + Dev Tools (`javac`, `java`, `javadoc`, `jar`, `jdb`, `javap`, `jshell`); JRE = JVM + standard libraries.
- [ ] Bytecode (`.class`) enables WORA; JVM executes bytecode using Class Loader → Bytecode Verifier → Interpreter + JIT Compiler + GC.
- [ ] Compile with `javac ClassName.java`; run with `java ClassName` (no `.class` extension).
- [ ] All 8 primitives and exact widths: `byte` (1B), `short` (2B), `int` (4B), `long` (8B), `float` (4B), `double` (8B), `char` (2B unsigned UTF-16), `boolean` (JVM-dependent).
- [ ] Two's-complement range formula for $n$-bit signed integer: $-2^{n-1}$ to $2^{n-1} - 1$.
- [ ] `byte`: `-128` to `127`; `short`: `-32768` to `32767`; `int`: `-2147483648` to `2147483647`; `char`: `0` to `65535`.
- [ ] Fields get default values; **local variables do NOT** (compile error if read before assignment).
- [ ] Widening path: `byte → short → int → long → float → double` and `char → int` (`byte`/`short` do NOT widen to `char`; `long → float` can lose precision).
- [ ] `byte + byte`, `short + short`, and `char + char` all promote to `int`.
- [ ] Precedence highlights: unary > `* / %` > `+ -` > relational > `== !=` > `&` > `^` > `|` > `&&` > `||` > `?:` > assignment.
- [ ] Java evaluates operands **strictly left to right**.
- [ ] Use `%n` instead of `\n` in `printf`, and `%%` for a literal percent sign.
- [ ] Experiment 1a formula: `interest = (principal * rate) / 100.0;` (fixes $T = 1$ year).

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Differentiate between JDK, JRE, and JVM.**
   **A:** The **JVM** loads, verifies, and executes `.class` bytecode (providing memory management and JIT compilation). The **JRE** bundles the JVM with core standard libraries to run Java programs. The **JDK** includes the JRE plus development tools such as `javac`, `javadoc`, `jar`, `jdb`, and `jshell` to build Java applications.

2. **Q: Why is Java called platform-independent while the JVM is platform-dependent?**
   **A:** `javac` compiles source code into universal bytecode (`.class`), which is identical across operating systems. Each OS/CPU needs its own native JVM implementation to translate that bytecode into local machine instructions.

3. **Q: What are the exact outputs of `System.out.println(1 + 2 + "3");` and `System.out.println("1" + 2 + 3);`?**
   **A:** `33` and `123`. Java evaluates `+` left to right: in the first expression, `1 + 2` performs integer addition (`3`) before concatenating `"3"`; in the second, `"1" + 2` produces `"12"`, which then concatenates `3` to form `"123"`.

4. **Q: Why does `byte a = 10, b = 20; byte c = a + b;` fail to compile, whereas `byte a = 10; a += 5;` compiles?**
   **A:** Binary numeric promotion converts both `byte` operands to `int`, so `a + b` has type `int`, which cannot narrow implicitly to `byte`. Compound assignment (`+=`) automatically inserts an implicit narrowing cast `(byte)(a + 5)`.

5. **Q: What is the value of `(byte) 130` and why?**
   **A:** `-126`. Narrowing to 8-bit `byte` retains the lowest 8 bits (`10000010`$_2$, unsigned value `130`). In two's complement, since $130 \ge 128$, the signed value is $130 - 256 = -126$.

6. **Q: Why can `byte` NOT widen automatically to `char` even though `char` is larger (16 bits vs 8 bits)?**
   **A:** `byte` is signed (range $-128$ to $127$), while `char` is unsigned (range $0$ to $65{,}535$). Negative `byte` values have no exact representation in `char`, so Java requires an explicit `(char)` cast.

7. **Q: Evaluate `int x = 5; int r = x++ + ++x + x;` and state the final values of `r` and `x`.**
   **A:** Java evaluates operands strictly left to right: `x++` returns `5` (`x` becomes `6`), `++x` increments `x` to `7` and returns `7`, and final `x` returns `7`. Thus `r = 5 + 7 + 7 = 19` and `x = 7`.

8. **Q: Why does `0.1 + 0.2 == 0.3` evaluate to `false` in Java, and how should monetary values be handled?**
   **A:** `0.1`, `0.2`, and `0.3` are repeating fractions in base 2, so IEEE 754 `double` stores rounded approximations; `0.1 + 0.2` evaluates to `0.30000000000000004`. Format outputs with `printf("%.2f%n", val)`, compare doubles using a tolerance `Math.abs(a - b) < 1e-9`, or use `BigDecimal` (initialized from `String`) for exact decimal arithmetic.
