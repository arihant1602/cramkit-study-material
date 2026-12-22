---
title: "Hierarchical Inheritance and Bonus Calculation"
summary: "Covers IS-A vs HAS-A, Java inheritance forms, diamond problem, super chaining, overriding, covariant returns, field hiding, final, packages, protected visibility, and Indicative Experiment 4a."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 4 and 5** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers inheritance, overriding, `super`, `final`, and packages needed for **Experiment 4a (Calculating Employee Bonuses Using Hierarchical Inheritance)**.

---

## 1. Intuition: Shared DNA vs Owning a Part

Before writing `extends`, verify the relationship between two classes:

- **IS-A (Inheritance):** `Developer` **is an** `Employee`. Subclass inherits common attributes and behavior from superclass (`class Developer extends Employee`).

- **HAS-A (Composition):** `Car` **has an** `Engine`. Store an `Engine` field inside `Car` instead of extending it — prevents fragile hierarchies.

---

## 2. Inheritance Forms and Why Multiple Class Inheritance Is Forbidden

### Forms Supported by Java (for Classes)

- **Single:** `B extends A`

- **Multilevel:** `C extends B`, `B extends A`

- **Hierarchical:** Both `Developer extends Employee` and `Designer extends Employee` share one parent (**used in Experiment 4a!**).

```mermaid
flowchart TD
    Emp["Employee (baseSalary)"]
    Dev["Developer (bonus = 10%, workHours)"]
    Des["Designer (bonus = 5%, workHours)"]
    Emp --> Dev
    Emp --> Des
```

### Multiple Class Inheritance & the Diamond Problem

- Java **forbids** `class D extends B, C` (multiple inheritance of **classes**).

- **Why (the Diamond Problem):** If `B` and `C` both inherit from `A` and override `show()` differently, `D` would inherit two conflicting implementations AND duplicated `A` state.

- **Java's solution:** Allow **single** class inheritance (`extends` one class), and **multiple** interface implementation (`implements I1, I2`) — covered in Topic 3.

---

## 3. `super`, Constructor Chaining Order, and Overriding Rules

### Three Uses of `super`

- **`super(arguments)`:** Calls the immediate parent class constructor — **must be line 1** of the subclass constructor.
  - If omitted, Java secretly inserts `super();` (no-arg call).
  - If the parent has **only** parameterized constructors, omitting `super(args)` is a **compile error**.

- **`super.method()`:** Calls the parent's version of an overridden method.

- **`super.field`:** Reads a parent field hidden by a same-named subclass field.

### Constructor Execution Order

- Always runs **top-down**: `Object` → parent (`Employee`) → child (`Developer`).

- Parent state must exist before child code touches it.

### Method Overriding Rules (`@Override`)

- **Same signature:** Identical method name, parameter count, types, and order.

- **Return type:** Identical, or a **covariant subtype** (e.g., parent returns `Parent`, child returns `Child`).

- **Access modifier:** Cannot become **more restrictive** (`protected` can widen to `public`, never narrow to `private`).

- **Checked exceptions:** Cannot throw broader or brand-new checked exceptions beyond the parent declaration.

- **Cannot be overridden:** `private` (not inherited), `static` (method hiding, not overriding), and `final` methods.

- **Always add `@Override`:** Tells the compiler to catch accidental signature typos immediately instead of silently creating an overloaded method.

### Field Hiding (Critical Exam Trap!)

- **Methods** are resolved at **runtime** based on the **actual heap object**.

- **Fields** are **NOT polymorphic** — resolved at **compile time** based on the **reference type**!

### Verified Inheritance, Field Hiding, and `super` Demo (`InheritanceOrderDemo.java`, JDK 25)

```java
class Parent {
    int label = 10;

    Parent() {
        System.out.println("1. Parent constructor");
    }

    Parent getSelf() {
        return this;
    }

    void greet() {
        System.out.println("Hello from Parent");
    }
}

class Child extends Parent {
    int label = 20; // field hiding (NOT polymorphic!)

    Child() {
        super();
        System.out.println("2. Child constructor");
    }

    @Override
    Child getSelf() { // covariant return type
        return this;
    }

    @Override
    void greet() {
        super.greet();
        System.out.println("Hello from Child (parent label=" + super.label + ")");
    }
}

public class InheritanceOrderDemo {
    public static void main(String[] args) {
        Parent ref = new Child(); // upcasting
        System.out.println("ref.label = " + ref.label); // 10 (compile-time ref type!)
        ref.greet();                                    // runtime Child dispatch!
    }
}
```

**Verified Output:**

```text
1. Parent constructor
2. Child constructor
ref.label = 10
Hello from Parent
Hello from Child (parent label=10)
```

---

## 4. `final`, Packages, and `protected` Visibility

### Three Uses of `final`

| Target | Effect | Example |
| --- | --- | --- |
| `final` variable | Constant — assigned **once** (reference cannot rebind) | `private static final double BONUS_PERCENTAGE = 10.0;` |
| `final` method | **Cannot be overridden** in subclasses | Locks critical invariant logic |
| `final` class | **Cannot be extended** (subclassed) | `String`, `Math`, `Integer` |

### Packages and Compilation

- **Package declaration:** First non-comment statement (`package com.example.hr;`).

- **Compile with folder tree generation:** `javac -d . Employee.java`

- **Run with fully qualified name:** `java com.example.hr.Employee`

- **Import rules:**
  - `import java.util.*;` imports direct classes only — **not** sub-packages!
  - `import static java.lang.Math.PI;` imports static members directly.
  - `java.lang.*` is imported automatically in every file.

### Cross-Package `protected` Subtlety

- Inside a subclass in a **different package**, a `protected` parent member is accessible **through the subclass reference (`this.baseSalary` or `dev.baseSalary`)**.

- It is **NOT** accessible through a plain parent reference (`new Employee(1000).baseSalary`) from outside the parent's package!

---

## 5. Indicative Experiment 4a: Employee Bonuses Using Hierarchical Inheritance

### Problem Summary

Shasha (HR manager) needs three classes using **hierarchical inheritance**:

- **`Employee`:** Holds `baseSalary`.

- **`Developer extends Employee`:** Bonus percentage = **`10%`**, plus `workHours`.

- **`Designer extends Employee`:** Bonus percentage = **`5%`**, plus `workHours`.

**Formula:**

$$\text{Final Income} = \text{Base Salary} + \frac{\text{Base Salary} \times \text{Bonus Percentage} \times \text{Work Hours}}{100}$$

**Exact Format & Constraints (`Assignment-3.md`):**

- Line 1 input: developer `baseSalary` (`double`) and `workHours` (`int`).

- Line 2 input: designer `baseSalary` (`double`) and `workHours` (`int`).

- Output: developer final income on line 1, designer final income on line 2, each formatted to **2 decimal places** (`%.2f`).

- Constraints: $10{,}000.0 \le \text{base salary} \le 1{,}00{,}000.0$ and $10 \le \text{work hours} \le 48$.

> [!NOTE]
> Follow the syllabus bonus formula **literally** even though multiplying directly by `workHours` produces large totals (e.g., `50000.0` at `10%` and `20` hours gives `150000.00`, matching `Assignment-3.md` exactly).

### Complete Runnable Solution (`EmployeeBonusApp.java`)

```java
import java.util.Scanner;

class Employee {
    protected double baseSalary;

    public Employee(double baseSalary) {
        this.baseSalary = baseSalary;
    }

    public double calculateFinalIncome() {
        return baseSalary;
    }
}

class Developer extends Employee {
    private static final double BONUS_PERCENTAGE = 10.0;
    private final int workHours;

    public Developer(double baseSalary, int workHours) {
        super(baseSalary); // calls Employee constructor first
        this.workHours = workHours;
    }

    @Override
    public double calculateFinalIncome() {
        return baseSalary + (baseSalary * BONUS_PERCENTAGE * workHours / 100.0);
    }

    public void display() {
        System.out.printf("%.2f%n", calculateFinalIncome());
    }
}

class Designer extends Employee {
    private static final double BONUS_PERCENTAGE = 5.0;
    private final int workHours;

    public Designer(double baseSalary, int workHours) {
        super(baseSalary); // calls Employee constructor first
        this.workHours = workHours;
    }

    @Override
    public double calculateFinalIncome() {
        return baseSalary + (baseSalary * BONUS_PERCENTAGE * workHours / 100.0);
    }

    public void display() {
        System.out.printf("%.2f%n", calculateFinalIncome());
    }
}

public class EmployeeBonusApp {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        double devBaseSalary = sc.nextDouble();
        int devHours = sc.nextInt();

        double desBaseSalary = sc.nextDouble();
        int desHours = sc.nextInt();

        Developer dev = new Developer(devBaseSalary, devHours);
        Designer des = new Designer(desBaseSalary, desHours);

        dev.display();
        des.display();

        sc.close();
    }
}
```

### Line-by-Line Walkthrough

- **`protected double baseSalary;`:** Visible to subclasses `Developer` and `Designer` directly (and same package) while hidden from unrelated external packages.

- **`super(baseSalary);`:** Runs `Employee`'s constructor first to initialize the inherited field.

- **`private static final double BONUS_PERCENTAGE`:** Encapsulates each role's fixed bonus percentage (`10.0` vs `5.0`) without magic numbers.

- **`/ 100.0`:** Ensures floating-point division in the formula.

- **Complexity:** **$O(1)$** time and **$O(1)$** space.

### Verified Test Case (`Assignment-3.md`, JDK 25)

**Input:**

```text
50000.0 20
40000.0 30
```

**Intermediate steps:**
- Developer: $50000.0 + (50000.0 \times 10.0 \times 20 / 100.0) = 50000.0 + 100000.0 = 150000.00$
- Designer: $40000.0 + (40000.0 \times 5.0 \times 30 / 100.0) = 40000.0 + 60000.0 = 100000.00$

**Actual Output:**

```text
150000.00
100000.00
```

---

## 6. Common Mistakes and Misconceptions

- **Forgetting `super(baseSalary);` when parent has no no-arg constructor:**
  - Java inserts an implicit `super();` which fails to compile because `Employee()` does not exist.

- **Expecting fields to be polymorphic like methods:**
  - `Parent ref = new Child();` reads `Parent`'s field (`10`), while invoking `Child`'s overridden method!

- **Narrowing access visibility in an override:**
  - Overriding a `public` parent method with package-private or `private` fails to compile.

- **Omitting `@Override` and accidentally overloading:**
  - Typing `calculatefinalIncome()` (lowercase `f`) compiles silently as a brand-new method unless `@Override` catches it.

- **Thinking `import java.util.*;` imports `java.util.regex`:**
  - Wildcard imports cover **only** classes directly inside that single package, never sub-packages.

- **Trying to override `private` or `static` methods:**
  - `private` methods are invisible to subclasses; `static` methods are **hidden** (bound to reference type), not overridden.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] IS-A → `extends` (inheritance); HAS-A → field composition.
- [ ] Java supports single, multilevel, and hierarchical class inheritance; **forbids** multiple class inheritance (diamond problem).
- [ ] Constructor chain runs top-down: `Object` → parent → child; `super(args)` must be line 1.
- [ ] Override rules: same signature, covariant return OK, access cannot narrow, no broader checked exceptions.
- [ ] `private`, `static`, and `final` methods **cannot** be overridden.
- [ ] Fields are **not** polymorphic (resolved at compile time from reference type).
- [ ] `final` variable = single assignment; `final` method = no override; `final` class = no `extends`.
- [ ] Compile packaged files with `javac -d . File.java`; run with `java pkg.ClassName`.
- [ ] Experiment 4a: Developer = `10%`, Designer = `5%`; `baseSalary + (baseSalary * bonus * hours / 100.0)`.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Why does Java disallow multiple inheritance of classes?**
   **A:** To avoid the **diamond problem**, where a child extending two siblings of a shared base class inherits ambiguous method implementations and duplicated base-class state. Java achieves multiple inheritance of type through interfaces instead.

2. **Q: What is a covariant return type?**
   **A:** When an overriding method in a subclass returns a **narrower subtype** of the return type declared in the superclass method (for example, parent returns `Parent`, child returns `Child`).

3. **Q: Explain the difference between method overriding and field hiding when using `Parent p = new Child();`.**
   **A:** Overridden instance methods dispatch dynamically using the **actual heap object (`Child`)**. Fields are bound statically at compile time using the **reference type (`Parent`)**.

4. **Q: Summarize the three effects of the `final` keyword.**
   **A:** On a variable, it prevents reassignment after initialization; on a method, it forbids overriding; on a class, it forbids subclassing (`extends`).

5. **Q: What happens if a subclass omits `super(args)` when its parent declares only a parameterized constructor?**
   **A:** Compilation fails because the compiler inserts an implicit `super()` call, and no matching no-arg constructor exists in the parent class.

6. **Q: How does `protected` differ from default (package-private) access?**
   **A:** Both allow access inside the same class and same package, but `protected` additionally grants access to **subclasses in other packages** (via inheritance / subclass reference).
