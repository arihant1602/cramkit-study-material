---
title: "Classes, Objects, and Methods"
summary: "Covers OOP foundations, stack vs heap references, field scopes, access modifiers, encapsulation, pass-by-value semantics, the this keyword, toString(), and Indicative Experiment 3a."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 2 and 3** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers core OOP classes, methods, and encapsulation needed for **Experiment 3a (Designing a `Rectangle` Class to Calculate Area and Perimeter)**.

---

## 1. Intuition: Blueprint vs Actual House

- **Class (`Rectangle`):** A blueprint — it describes *what data* a rectangle has (`length`, `breadth`) and *what actions* it can perform (`calculateArea()`, `calculatePerimeter()`). It occupies no instance memory on its own.

- **Object (`new Rectangle(5, 4)`):** A real house built from that blueprint on the **heap**. You can stamp out thousands of independent `Rectangle` objects from the same class.

- **Reference variable (`Rectangle r1`):** A street-address slip sitting on the **stack**, pointing to that heap object.

```mermaid
flowchart LR
    R1["Stack: r1 (ref)"] --> O1["Heap: Rectangle #1 | length=5 | breadth=4"]
    R2["Stack: r2 (ref)"] --> O2["Heap: Rectangle #2 | length=10 | breadth=3"]
```

---

## 2. Fields: Instance vs `static` vs Local Variables

Choosing the wrong variable scope is a top exam trap. Compare all three cleanly:

| Property | Local Variable | Instance Field | `static` (Class) Field |
| --- | --- | --- | --- |
| Declared inside | Method / constructor / block | Class body (no `static`) | Class body (with `static`) |
| Memory location | **Stack** frame | **Heap** (inside each object) | Class metadata / static area |
| Copies created | One per active method call | One **per object** | **One shared** across entire class |
| Default value? | **NO** (compile error if unset) | Yes (`0`, `0.0`, `false`, `null`) | Yes (`0`, `0.0`, `false`, `null`) |
| Access way | Directly inside its block | Via object (`rect.length`) | Via class name (`Math.PI`, `Counter.count`) |

- **Verified demo (`static` vs instance):**
  - Creating two objects that each increment `staticCount` and `instanceCount` yields `staticCount = 2`, while **each** object has `instanceCount = 1`.

- **Static method rule:** A `static` method (like `main`) has **no `this` object** — it cannot directly access instance fields or instance methods without creating or receiving an object reference first.

---

## 3. Access Modifiers and Encapsulation

Java provides **four** access levels controlling visibility across classes and packages:

| Modifier | Same Class | Same Package | Subclass (Other Pkg) | World (Any Class) |
| --- | --- | --- | --- | --- |
| `private` | Yes | No | No | No |
| *(default / package-private)* | Yes | Yes | No | No |
| `protected` | Yes | Yes | Yes (via inheritance) | No |
| `public` | Yes | Yes | Yes | Yes |

### Encapsulation = Data Hiding + Controlled Access

- **Hide fields with `private`:** Prevents outside code from setting nonsense values like `rect.length = -50;`.

- **Expose validated getters and setters:**
  - Getter: `public int getLength() { return length; }`
  - Setter: `public void setLength(int length)` checks `if (length <= 0) throw new IllegalArgumentException("Length must be positive")` before updating.

- **Key benefit:** You can change internal representation or validation rules later **without breaking callers**.

---

## 4. Methods, Pass-by-Value Semantics, `this`, and `toString()`

### Anatomy of a Method

```text
[modifiers] returnType methodName(parameterList) { body }
```

- **Method signature** (used for overloading) consists **only** of:
  - Method name
  - Parameter count, types, and order
  - *(Return type and access modifiers are NOT part of the signature!)*

- **Early exit with `return`:** In `void` methods, `return;` exits immediately without returning a value.

### Critical Exam Rule: Java Is ALWAYS Pass-by-Value

Many students mistakenly believe objects are "passed by reference". **They are not.**

- **For primitives:** Java copies the **actual numeric value** into the parameter. Reassigning `x` inside the method never affects the caller's variable.

- **For objects:** Java copies the **reference value (heap address)** into the parameter:
  - **Mutating fields through the copied reference (`b.value = 99`)** changes the **shared heap object** — visible to the caller!
  - **Reassigning the parameter itself (`b = new Box(500)`)** rebinds only the local copy — the caller's reference still points to the original object!

```java
class Box {
    int value;

    Box(int value) {
        this.value = value;
    }
}

public class PassByValueDemo {
    static void changePrimitive(int x) {
        x = 99;
    }

    static void mutateObject(Box b) {
        b.value = 99; // modifies heap object pointed to by copied reference
    }

    static void reassignReference(Box b) {
        b = new Box(500); // rebinds local copy ONLY; caller unaffected
    }

    public static void main(String[] args) {
        int n = 10;
        changePrimitive(n);
        System.out.println("primitive after call: " + n);

        Box box = new Box(10);
        mutateObject(box);
        System.out.println("box.value after mutateObject: " + box.value);

        reassignReference(box);
        System.out.println("box.value after reassignReference: " + box.value);
    }
}
```

**Verified Output (JDK 25):**

```text
primitive after call: 10
box.value after mutateObject: 99
box.value after reassignReference: 99
```

### The `this` Keyword (Three Core Uses)

- **Disambiguate shadowed fields:** When parameter `length` shadows field `length`, write `this.length = length;`.

- **Constructor chaining:** Call another constructor in the same class via `this(arguments);` (covered in Topic 4).

- **Pass current object:** Pass `this` to another method or return `this` for fluent chaining.

- **Restriction:** `this` **cannot** be used inside a `static` method or `static` block.

### Overriding `toString()`

- Every class implicitly extends `java.lang.Object`.

- Without overriding `toString()`, `System.out.println(rect)` prints an unhelpful default like `Rectangle@6d03e736`.

- Adding `@Override public String toString()` returns a clean human-readable summary whenever the object is printed or concatenated with a `String`.

---

## 5. Indicative Experiment 3a: `Rectangle` Class (Area and Perimeter)

### Problem Summary

Arun wants a `Rectangle` class encapsulating two integer dimensions (`length` and `breadth`) to compute and print:

- **Area:** $\text{length} \times \text{breadth}$

- **Perimeter:** $2 \times (\text{length} + \text{breadth})$

Input consists of two space-separated integers (`length breadth`). Output prints area on line 1 and perimeter on line 2.

> [!WARNING]
> **Overflow subtlety between `BACSE102.txt` and `Assignment-2.md`:**
> - `BACSE102.txt` requests "two integer variables `length` and `breadth`".
> - `Assignment-2.md` specifies constraints $1 \le \text{length}, \text{breadth} \le 10^5$.
> - At the maximum constraint ($100{,}000 \times 100{,}000 = 10^{10}$), plain `int * int` **overflows** 32-bit `int` (`2,147,483,647`) and silently wraps to **`1410065408`** (verified on JDK 25)!
> - **Best fix used below:** Keep `private int length;` and `private int breadth;` (matching the syllabus), and widen inside arithmetic: `(long) length * breadth` and `2L * (length + breadth)`. *(Alternative used in `Assignment-2.md`: declare both fields as `long` directly.)*

### Complete Runnable Solution (`RectangleApp.java`)

```java
import java.util.Scanner;

class Rectangle {
    private int length;
    private int breadth;

    public Rectangle(int length, int breadth) {
        setLength(length);
        setBreadth(breadth);
    }

    public int getLength() {
        return length;
    }

    public int getBreadth() {
        return breadth;
    }

    public void setLength(int length) {
        if (length <= 0) {
            throw new IllegalArgumentException("Length must be positive: " + length);
        }
        this.length = length;
    }

    public void setBreadth(int breadth) {
        if (breadth <= 0) {
            throw new IllegalArgumentException("Breadth must be positive: " + breadth);
        }
        this.breadth = breadth;
    }

    // Cast to long prevents int overflow when length, breadth <= 10^5
    public long calculateArea() {
        return (long) length * breadth;
    }

    public long calculatePerimeter() {
        return 2L * (length + breadth);
    }

    public void display() {
        System.out.println(calculateArea());
        System.out.println(calculatePerimeter());
    }

    @Override
    public String toString() {
        return "Rectangle[length=" + length + ", breadth=" + breadth
                + ", area=" + calculateArea() + ", perimeter=" + calculatePerimeter() + "]";
    }
}

public class RectangleApp {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int length = sc.nextInt();
        int breadth = sc.nextInt();

        Rectangle rect = new Rectangle(length, breadth);
        rect.display();

        sc.close();
    }
}
```

> [!TIP]
> Online judges typically expect the driver class to be named `public class Main` (in `Main.java`). Rename `RectangleApp` to `Main` when submitting on automated portals.

### Line-by-Line Walkthrough

- **`private int length; private int breadth;`:** Encapsulates dimensions so negative or zero values cannot sneak in directly.

- **Constructor calls `setLength` / `setBreadth`:** Reuses validation in one single place (DRY — Don't Repeat Yourself).

- **`(long) length * breadth`:** Promotes `length` to `long` **before** multiplication, producing exact `10000000000` instead of overflowing `int`.

- **`2L * (length + breadth)`:** Computes perimeter safely in `long` (even if `length` and `breadth` were near `Integer.MAX_VALUE / 2`).

- **`display()`:** Prints area on line 1 and perimeter on line 2, matching the exact `Assignment-2.md` output format.

- **Complexity:** **$O(1)$** time and **$O(1)$** space.

### Verified Test Cases (JDK 25)

| Input (`length breadth`) | Expected / Notes | Exact Actual Output |
| --- | --- | --- |
| `5 4` | `Assignment-2.md` sample (`5*4=20`, `2*(5+4)=18`) | `20` / `18` |
| `100000 100000` | Max constraint (would overflow plain `int` to `1410065408`!) | `10000000000` / `400000` |

---

## 6. Common Mistakes and Misconceptions

- **Forgetting `this.` when parameter names match field names:**
  - Writing `length = length;` assigns the parameter back to **itself**! The instance field stays `0`.

- **Thinking Java passes objects by reference:**
  - Reassigning a parameter (`b = new Box(500);`) inside a method does **not** change which object the caller's variable points to.

- **Calling an instance method or reading an instance field from `static main` directly:**
  - Triggers `non-static variable/method cannot be referenced from a static context`. Create an instance (`new Rectangle(5, 4)`) first.

- **Computing `(long) (length * breadth)` instead of `(long) length * breadth`:**
  - Putting parentheses around `length * breadth` multiplies in **`int` first** (already overflowed!), then casts the corrupted result to `long`. Cast **before** multiplying!

- **Omitting `private` on fields:**
  - Public fields break encapsulation, allowing callers to assign invalid states like negative rectangle dimensions.

- **Expecting local variables to default to `0`:**
  - Only instance and `static` fields get default values. Local variables must be initialized before reading.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Class = blueprint; object = heap instance created via `new`; variable = stack reference.
- [ ] Only **instance** and **`static`** fields get default values; **local** variables never do.
- [ ] `static` fields have **1 copy per class**; instance fields have **1 copy per object**.
- [ ] Access modifiers (strictest to widest): `private` → default (package-private) → `protected` → `public`.
- [ ] Encapsulation = `private` fields + validated `public` getters/setters.
- [ ] Java is **always pass-by-value** (primitives copy value; objects copy the reference address).
- [ ] `this` refers to the current object instance (illegal inside `static` methods).
- [ ] Method signature = name + parameter types/order (return type is **not** part of the signature).
- [ ] Always cast **before** multiplying: `(long) length * breadth` (NOT `(long) (length * breadth)`).

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Differentiate between a `static` field and an instance field.**
   **A:** An instance field belongs to each object on the heap (one separate copy per object). A `static` field belongs to the class itself (one single copy shared by all objects of that class).

2. **Q: Is Java pass-by-value or pass-by-reference when passing an object to a method?**
   **A:** Always **pass-by-value**. Java copies the object's reference (address) into the parameter. Mutating the object's fields via that copy is visible to the caller, but reassigning the parameter to a new object has no effect on the caller's reference.

3. **Q: Compare all four Java access modifiers.**
   **A:** `private` (same class only), default/package-private (same package), `protected` (same package plus subclasses in other packages), and `public` (accessible everywhere).

4. **Q: What goes wrong in `public void setLength(int length) { length = length; }`?**
   **A:** The parameter `length` shadows the instance field `length`, so the assignment writes the parameter to itself and leaves the field unchanged. Fix with `this.length = length;`.

5. **Q: Why does `(long) (length * breadth)` still overflow when `length = breadth = 100000`?**
   **A:** Parentheses force `length * breadth` to evaluate in 32-bit `int` first (overflowing to `1410065408`) before casting to `long`. Write `(long) length * breadth` so promotion happens before multiplication.

6. **Q: Why can `this` not be used inside `public static void main(String[] args)`?**
   **A:** `static` methods execute on the class itself with no current object instance bound to them, so there is no `this` reference available.
