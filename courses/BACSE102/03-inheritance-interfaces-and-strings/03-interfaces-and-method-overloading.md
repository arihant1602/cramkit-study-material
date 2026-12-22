---
title: "Interfaces and Method Overloading"
summary: "Covers Java interfaces (abstract, default, static, private methods), diamond conflict resolution, functional interfaces, abstract class vs interface comparison, method overloading resolution, and Indicative Experiment 5a."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 4 and 5** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers interfaces and method overloading needed for **Experiment 5a (Designing a Washing Machine Control System)**.

---

## 1. Intuition: Plug-and-Play Capability Contract

Think of a standard power socket. A washing machine, toaster, and laptop share no family tree, yet all three agree to implement the same plug contract.

- **Interface = capability ("can-do"):** Declares *what* a class must do (`run()`, `consume(double)`), not *what it is* made of.

- **Multiple inheritance of type:** A class can `extends` only **one** superclass, yet can `implements` **many** interfaces simultaneously (`class WashingMachine implements Motor, SmartAppliance`).

---

## 2. Interface Members: Classic and Modern Java (8 & 9+)

### Implicit Modifiers (Memorize!)

- **Fields:** Always implicitly **`public static final`** (constants — must be initialized immediately).

- **Traditional methods:** Always implicitly **`public abstract`**.

- **Implementing class trap:** Overriding an interface method **must** explicitly include `public`! Omitting `public` narrows access to package-private and fails to compile.

### All Four Method Kinds Inside an Interface

| Method Kind | Added In | Inherited by Impl Class? | Called Via |
| --- | --- | --- | --- |
| `abstract` (default) | Java 1.0 | Yes (must implement) | Object reference |
| `default` (has body) | Java 8 | Yes (may override) | Object reference |
| `static` (has body) | Java 8 | **No!** | **`InterfaceName.method()`** only |
| `private` / `private static` | Java 9 | **No!** | Other methods in same interface only |

### Marker (Tagging) Interfaces

- Interfaces with **zero methods and zero constants**, signaling metadata to the JVM or libraries.

- Classic examples: `java.io.Serializable` (Module 5) and `java.lang.Cloneable`.

### Resolving the `default`-Method Diamond Conflict

If `class AppLogger implements LoggerA, LoggerB` and both interfaces define `default void log(String msg)`, the compiler forces `AppLogger` to override `log(String)` explicitly.

- Use **`LoggerA.super.log(msg);`** to delegate to a specific interface's default implementation.

### Functional Interfaces and Lambdas Preview

- An interface with **exactly one abstract method** (may still have `default`, `static`, or `private` methods) is a **functional interface**, optionally marked with `@FunctionalInterface`.

- Can be implemented concisely with a **lambda expression**: `Operation add = (a, b) -> a + b;`.

### Verified Modern Interface & Overloading Demo (`InterfaceFeaturesDemo.java`, JDK 25)

```java
interface LoggerA {
    default void log(String msg) {
        System.out.println("LoggerA: " + format(msg));
    }

    static String tag() {
        return "[LOG]";
    }

    private String format(String msg) {
        return msg.trim().toUpperCase();
    }
}

interface LoggerB {
    default void log(String msg) {
        System.out.println("LoggerB: " + msg);
    }
}

class AppLogger implements LoggerA, LoggerB {
    @Override
    public void log(String msg) {
        LoggerA.super.log(msg);
        LoggerB.super.log(msg);
    }
}

@FunctionalInterface
interface Operation {
    int apply(int a, int b);
}

public class InterfaceFeaturesDemo {
    static void pick(double d) { System.out.println("widened double"); }
    static void pick(Integer i) { System.out.println("autoboxed Integer"); }
    static void pick(int... v) { System.out.println("varargs int..."); }

    public static void main(String[] args) {
        AppLogger logger = new AppLogger();
        logger.log("  ready  ");
        System.out.println("static interface method: " + LoggerA.tag());

        Operation add = (a, b) -> a + b;
        System.out.println("lambda add(3, 4) = " + add.apply(3, 4));

        short s = 5;
        pick(s); // widening beats autoboxing and varargs
    }
}
```

**Verified Output:**

```text
LoggerA: READY
LoggerB:   ready  
static interface method: [LOG]
lambda add(3, 4) = 7
widened double
```

---

## 3. Abstract Class vs Interface (Complete Comparison)

| Feature | Abstract Class | Interface |
| --- | --- | --- |
| Keyword for class | `extends` (single class only) | `implements` (multiple allowed) |
| Fields / state | Instance, `static`, constants | **`public static final` constants only** |
| Constructors | Yes (called via `super`) | **No** |
| Methods allowed | Abstract, concrete, `final`, `static`, `private` | Abstract, `default`, `static`, `private` |
| Access modifiers | Any (`private`, default, `protected`, `public`) | `public` (or `private` helper) |
| Best relationship | **IS-A** with shared state/lifecycle | **CAN-DO** behavioral contract |

- **Design rule of thumb:** Prefer an **interface** when unrelated classes share a capability; prefer an **abstract class** when closely related classes share mutable state, constructors, or a template workflow.

---

## 4. Method Overloading vs Overriding & Resolution Precedence

### Side-by-Side Comparison

| Property | Overloading (Compile-Time) | Overriding (Runtime) |
| --- | --- | --- |
| Where defined | Same class (or subclass adds overload) | Subclass redefines parent method |
| Parameters | **Must differ** (count, type, or order) | **Must match** identically |
| Return type | May differ, but alone cannot overload | Identical or covariant subtype |
| Binding | Compile time | Runtime (actual object) |
| `static` / `private` / `final`? | Can be overloaded | Cannot be overridden |

### Java's 4-Step Overload Resolution Order

When multiple overloads could match a call (e.g., `pick(short s)` above), `javac` picks the first applicable tier:

1. **Exact primitive match** (for example, `short` → `short`).
2. **Primitive widening** (for example, `short` → `int` → `long` → `float` → `double`).
3. **Autoboxing / unboxing** (for example, `short` → `Short`).
4. **Varargs** (for example, `int...`).

- **Ambiguity compile error:** If two overloads tie at the same tier (for example, `execute(int, long)` and `execute(long, int)` called with `execute(10, 10)`), compilation fails as **ambiguous**.

- **No user-defined operator overloading:** Java forbids overloading `+`, `*`, or `[]` for custom classes. Only built-in `+` is internally overloaded for `String` concatenation.

---

## 5. Indicative Experiment 5a: Washing Machine Control System

### Problem Specification

Alex and Bob need:

- Interface **`Motor`** with:
  - `void run()`
  - `double consume(double capacity)`

- Class **`WashingMachine implements Motor`** with:
  - `public void run()` → prints `"Washing machine is running."`
  - `public void consume()` (no-arg overloaded method!) → prints `"Washing machine is consuming electricity."`
  - `public double consume(double capacity)` → returns `capacity * 0.05` (in kWh).

> [!WARNING]
> **Subtle interface-reference caveat in Experiment 5a:**
> `consume()` (zero arguments) is declared **only in `WashingMachine`**, NOT in `Motor`. Calling `m.consume()` through a `Motor m = new WashingMachine();` reference fails to compile! Call `consume()` on a `WashingMachine` reference. Also note input format and exact decimal formatting for kWh are not specified in `BACSE102.txt`.

### Complete Runnable Solution (`WashingMachineApp.java`)

```java
import java.util.Scanner;

interface Motor {
    void run();
    double consume(double capacity);
}

class WashingMachine implements Motor {
    @Override
    public void run() {
        System.out.println("Washing machine is running.");
    }

    // Overloaded no-arg method (specific to WashingMachine, not declared in Motor)
    public void consume() {
        System.out.println("Washing machine is consuming electricity.");
    }

    @Override
    public double consume(double capacity) {
        return capacity * 0.05;
    }
}

public class WashingMachineApp {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double capacity = sc.nextDouble();

        WashingMachine wm = new WashingMachine();
        wm.run();
        wm.consume();
        System.out.printf("Electricity consumed: %.2f kWh%n", wm.consume(capacity));

        sc.close();
    }
}
```

### Line-by-Line Walkthrough

- **`interface Motor`:** Declares both contract methods (`public abstract` implicitly).

- **`public void run()`:** Explicitly marked `public` (mandatory when implementing an interface method) and tagged `@Override`.

- **`public void consume()`:** **Overloads** `consume(double)` with a 0-argument version inside `WashingMachine`.

- **`public double consume(double capacity)`:** **Overrides** `Motor.consume(double)` and returns `capacity * 0.05`.

- **Complexity:** **$O(1)$** time and **$O(1)$** space.

### Verified Test Case (JDK 25)

**Input:**

```text
120.5
```

**Intermediate math:** $120.5 \times 0.05 = 6.025$ kWh, formatted with `%.2f` → `6.03 kWh`.

**Actual Output:**

```text
Washing machine is running.
Washing machine is consuming electricity.
Electricity consumed: 6.03 kWh
```

---

## 6. Common Mistakes and Misconceptions

- **Omitting `public` when implementing an interface method:**
  - Interface methods are implicitly `public`. Writing `void run()` (package-private) fails to compile with `attempting to assign weaker access privileges`.

- **Calling an interface `static` method through an implementing class or object:**
  - `AppLogger.tag()` and `logger.tag()` **both** fail to compile! Always call `LoggerA.tag()`.

- **Forgetting to resolve duplicate `default` methods:**
  - Implementing two interfaces with identical `default` signatures is a compile error until you override it explicitly (optionally calling `InterfaceName.super.method()`).

- **Attempting to overload solely by changing return type:**
  - `int calc(int x)` and `double calc(int x)` cannot coexist in the same class (`method already defined`).

- **Assuming `Motor m = new WashingMachine(); m.consume();` compiles:**
  - Reference type `Motor` only exposes `run()` and `consume(double)` — not the 0-arg `consume()` added on `WashingMachine`.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Interface fields are implicitly `public static final`; traditional methods are `public abstract`.
- [ ] Modern interface methods: `default` (Java 8, inherited), `static` (Java 8, NOT inherited — call via interface name), `private` (Java 9, internal helper).
- [ ] Implementing class must mark overridden interface methods `public`.
- [ ] Diamond conflict between `default` methods is resolved by overriding and calling `InterfaceName.super.method()`.
- [ ] Functional interface = exactly 1 abstract method (`@FunctionalInterface`).
- [ ] Overload resolution order: **exact primitive → widening → autoboxing → varargs**.
- [ ] Changing return type alone does **not** overload a method.
- [ ] Experiment 5a: `consume()` overloads `consume(double capacity)` (`capacity * 0.05` kWh).

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Why must methods implementing an interface always be declared `public`?**
   **A:** Interface abstract methods are implicitly `public`. Java forbids narrowing access visibility when overriding, so package-private, `protected`, or `private` implementations fail to compile.

2. **Q: How do you resolve a conflict when a class implements two interfaces containing the same `default` method signature?**
   **A:** Override the method explicitly in the implementing class. Inside it, write custom logic or delegate to either/both parent defaults using `InterfaceName.super.methodName()`.

3. **Q: Can an interface `static` method be called on an object of an implementing class?**
   **A:** No. Interface `static` methods are **not** inherited; they can only be invoked via the interface name (`InterfaceName.methodName()`).

4. **Q: State Java's four-tier overload resolution precedence.**
   **A:** (1) Exact primitive match, (2) primitive widening, (3) autoboxing/unboxing, (4) varargs.

5. **Q: Compare abstract classes and interfaces on state, constructors, and inheritance.**
   **A:** Abstract classes allow instance fields, constructors, and single class inheritance (`extends`). Interfaces allow only `public static final` constants, forbid constructors, and support multiple inheritance of type (`implements A, B`).

6. **Q: In Experiment 5a, how are `consume()` and `consume(double)` related inside `WashingMachine`?**
   **A:** They are **overloaded** methods (same name, different parameter list). Only `consume(double)` overrides the `Motor` interface contract.
