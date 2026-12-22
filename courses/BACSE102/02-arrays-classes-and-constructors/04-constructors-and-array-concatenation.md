---
title: "Constructors and Array Concatenation"
summary: "Covers Java constructor types, overloading, this() chaining, copy constructors, defensive copying, immutability, garbage collection vs deprecated finalize(), and Indicative Experiment 3b."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 2 and 3** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers constructors and defensive copying needed for **Experiment 3b (Developing an `ArrayConcatenator` Class for Merging Arrays)**.

---

## 1. Intuition: Setup Checklist When Building an Object

When you call `new Student("Rohan", 102, 9.1)`, Java must guarantee the new object starts in a **valid, ready-to-use state** — never half-built with garbage values.

A **constructor** is that special setup routine invoked automatically by `new` immediately after heap memory is allocated and default field values are zeroed.

---

## 2. Formal Rules and All Constructor Types

### Strict Constructor Rules

- **Exact name match:** Must match the enclosing class name identically (case-sensitive).

- **No return type — not even `void`:**
  - Writing `public void Rectangle()` turns it into a **regular method**, NOT a constructor!

- **Cannot be `static`, `final`, or `abstract`:** Constructors are never inherited and belong solely to creating instances of their own class.

- **Can carry access modifiers:** `public`, `protected`, default, or `private` (private constructors enable utility classes like `Math` and singletons).

### The Five Kinds of Constructors

| Kind | Signature Example | Purpose |
| --- | --- | --- |
| **Default (compiler-generated)** | `Foo() { super(); }` | Added automatically **only** if you write zero constructors |
| **Explicit no-arg** | `public Student()` | Sets sensible defaults when no arguments are supplied |
| **Parameterized** | `public Student(String n, int r)` | Initializes fields with caller-provided values |
| **Overloaded** | Multiple constructors, different parameter lists | Offers flexible ways to construct the same class |
| **Copy constructor** | `public Student(Student other)` | Creates a new independent object copied from `other` |

> [!IMPORTANT]
> **The vanishing default-constructor rule (classic exam trap):**
> The moment you define **any** constructor — even a 1-arg parameterized constructor — the compiler **stops** generating the invisible no-arg default constructor. Calling `new Student()` then fails to compile unless you explicitly write `public Student() { }` yourself!

---

## 3. Constructor Overloading and `this(arguments)` Chaining

**Constructor chaining** lets simpler constructors delegate to one master constructor using `this(arguments)`, keeping validation and setup logic in a single place.

### Rules for `this(arguments)`

- **Must be the VERY first statement** inside the constructor body (compile error otherwise).

- **Cannot combine with `super(arguments)`** in the same constructor (both demand line 1).

- **No cycles:** `A()` calling `this(1)` while `A(int)` calls `this()` fails to compile (`recursive constructor invocation`).

### Verified Complete Example (`ConstructorChainingDemo.java`, JDK 25)

```java
class Student {
    private final String name;
    private final int rollNo;
    private final double gpa;

    // 1. No-arg constructor chains to full constructor
    public Student() {
        this("Unknown", 0, 0.0);
    }

    // 2. Two-arg constructor chains to full constructor
    public Student(String name, int rollNo) {
        this(name, rollNo, 0.0);
    }

    // 3. Full parameterized constructor
    public Student(String name, int rollNo, double gpa) {
        this.name = name;
        this.rollNo = rollNo;
        this.gpa = gpa;
    }

    // 4. Copy constructor
    public Student(Student other) {
        this(other.name, other.rollNo, other.gpa);
    }

    @Override
    public String toString() {
        return "Student{name='" + name + "', rollNo=" + rollNo + ", gpa=" + gpa + "}";
    }
}

public class ConstructorChainingDemo {
    public static void main(String[] args) {
        Student s1 = new Student();
        Student s2 = new Student("Maya", 101);
        Student s3 = new Student("Rohan", 102, 9.1);
        Student s4 = new Student(s3); // copy

        System.out.println(s1);
        System.out.println(s2);
        System.out.println(s3);
        System.out.println(s4);
        System.out.println("s3 == s4: " + (s3 == s4));
    }
}
```

**Verified Output:**

```text
Student{name='Unknown', rollNo=0, gpa=0.0}
Student{name='Maya', rollNo=101, gpa=0.0}
Student{name='Rohan', rollNo=102, gpa=9.1}
Student{name='Rohan', rollNo=102, gpa=9.1}
s3 == s4: false
```

Notice `s3 == s4` is `false`: the copy constructor allocated a **separate** heap object with identical field values!

---

## 4. Immutability, Defensive Copying, and Garbage Collection

### Protecting Mutable Fields with Defensive Copying

Marking a field `private final int[] result;` prevents *reassigning* `result` to a different array — it does **NOT** stop callers from mutating `result[0] = 999` if you hand back the raw reference!

- **Safe input handling:** Copy incoming mutable arrays inside the constructor (so later caller edits cannot corrupt your object).

- **Safe getter (`getResult()`):** Return `Arrays.copyOf(result, result.length)` instead of `return result;`.

- **Result:** Truly immutable internal state — even if the caller modifies the returned array, your object stays untouched.

### Garbage Collection (GC) and Why `finalize()` Is Deprecated

Java frees unreachable heap objects **automatically** using its Garbage Collector (no manual `delete` or `free` like C/C++).

- **When is an object eligible for GC?** When zero live reference chains can reach it:
  - Setting a reference to `null` (`obj = null;`).
  - Reassigning a reference (`obj = new Student();`).
  - Local variable falling out of scope when a method returns.
  - Isolated islands of objects referencing only each other.

- **Can you force GC?** `System.gc();` is only a **polite suggestion**; the JVM may ignore it.

- **Why `Object.finalize()` is deprecated (since Java 9, deprecated for removal since Java 18):**
  - Unpredictable timing (may never run before JVM exit).
  - Severe performance overhead and potential deadlocks.
  - Can accidentally "resurrect" dying objects.
  - **Modern replacement:** Use `try-with-resources` (`AutoCloseable`) for files/streams/database connections (covered in Modules 5–7).

---

## 5. Indicative Experiment 3b: `ArrayConcatenator` Class

### Problem Specification (Exact Format & Constraints)

Roshni needs a class named **`ArrayConcatenator`** whose **constructor** concatenates two input integer arrays and provides a method to print the resulting array.

- **Input format:**
  - Line 1: integer `N` (size of first array)
  - Line 2: `N` space-separated integers (first array)
  - Line 3: integer `M` (size of second array)
  - Line 4: `M` space-separated integers (second array)

- **Output format:**
  - Concatenated elements printed on a single line, separated by single spaces (no trailing space).

- **Constraints:**
  - $1 \le N, M \le 10$
  - $1 \le \text{array elements} \le 100$

> [!NOTE]
> The syllabus PDF (`BACSE102.txt`) has a minor line-break formatting glitch merging the input-format sentence with the problem description; the exact format above matches both `BACSE102.txt` and `Assignment-2.md` cleanly.

### Complete Runnable Solution (`ArrayConcatApp.java`)

```java
import java.util.Arrays;
import java.util.Scanner;

class ArrayConcatenator {
    private final int[] result;

    // Constructor concatenates both input arrays into a fresh internal array
    public ArrayConcatenator(int[] first, int[] second) {
        result = new int[first.length + second.length];
        int index = 0;

        for (int value : first) {
            result[index++] = value;
        }
        for (int value : second) {
            result[index++] = value;
        }
    }

    // Defensive copy prevents callers from mutating internal state
    public int[] getResult() {
        return Arrays.copyOf(result, result.length);
    }

    public void display() {
        for (int i = 0; i < result.length; i++) {
            if (i > 0) {
                System.out.print(" ");
            }
            System.out.print(result[i]);
        }
        System.out.println();
    }
}

public class ArrayConcatApp {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] arr1 = new int[n];
        for (int i = 0; i < n; i++) {
            arr1[i] = sc.nextInt();
        }

        int m = sc.nextInt();
        int[] arr2 = new int[m];
        for (int i = 0; i < m; i++) {
            arr2[i] = sc.nextInt();
        }

        ArrayConcatenator concatenator = new ArrayConcatenator(arr1, arr2);
        concatenator.display();

        sc.close();
    }
}
```

> [!TIP]
> You can also replace the two `for-each` loops inside the constructor with:
> `System.arraycopy(first, 0, result, 0, first.length);`
> `System.arraycopy(second, 0, result, first.length, second.length);`
> Both are $O(N + M)$ time and produce the exact same array. On online judges, rename `ArrayConcatApp` to `Main`.

### Line-by-Line Walkthrough

- **`private final int[] result;`:** Encapsulates the merged array so callers cannot reassign it.

- **Constructor `ArrayConcatenator(int[] first, int[] second)`:**
  - Allocates a **brand-new** array of length `first.length + second.length`.
  - Copies `first` sequentially, then `second`, naturally achieving defensive isolation from caller mutations.

- **`getResult()`:** Returns `Arrays.copyOf(result, result.length)` so callers inspecting the array cannot corrupt `result`.

- **`display()`:** Prints elements separated by single spaces using `if (i > 0) System.out.print(" ");` — guaranteeing **zero trailing whitespace**.

- **Complexity:** **$O(N + M)$** time and **$O(N + M)$** space (under constraints $N, M \le 10$, at most 20 integers).

### Verified Test Cases (JDK 25)

#### Test Case 1 — `Assignment-2.md` Sample Input

**Input:**

```text
3
1 2 3
2
4 5
```

**Actual Output:**

```text
1 2 3 4 5
```

#### Test Case 2 — Minimum Size & Boundary Values

**Input:**

```text
1
100
1
1
```

**Actual Output:**

```text
100 1
```

---

## 6. Common Mistakes and Misconceptions

- **Adding a return type to a constructor (`public void ArrayConcatenator(int[] a, int[] b)`):**
  - Turns it into an ordinary method! `new ArrayConcatenator(a, b)` then fails to compile because no matching constructor exists.

- **Calling `new Foo()` after defining only a parameterized constructor:**
  - Once you add any constructor, Java stops supplying the default no-arg constructor. Write it explicitly if needed.

- **Placing `this(arguments)` on line 2 instead of line 1:**
  - Constructor chaining with `this(arguments)` **must** be the very first statement inside the constructor body.

- **Assuming `private final int[] result;` makes array elements immutable:**
  - `final` locks only the *reference*; callers given the raw array can still overwrite `result[0]`. Return a defensive copy via `Arrays.copyOf`.

- **Thinking `System.gc()` guarantees immediate memory cleanup:**
  - It is merely a hint to the JVM. Use `try-with-resources` (never `finalize()`) for deterministic resource cleanup.

- **Printing a trailing space after the last element:**
  - Strict automated judges may flag `"1 2 3 4 5 "` instead of `"1 2 3 4 5"`. Print `" "` *before* element `i` whenever `i > 0`.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Constructor name = class name, **no return type** (not even `void`), cannot be `static`/`final`/`abstract`.
- [ ] Default no-arg constructor disappears the moment **any** explicit constructor is declared.
- [ ] Constructor chaining `this(args)` must be the **first statement** (cannot appear with `super(args)`).
- [ ] Copy constructor `Foo(Foo other)` creates a distinct heap copy (`s3 == s4` is `false`).
- [ ] `final` on an array field locks only the reference — use `Arrays.copyOf` for defensive copying.
- [ ] GC reclaims unreachable heap objects automatically; `System.gc()` is only a hint.
- [ ] `finalize()` is deprecated (since Java 9, for removal since Java 18); use `try-with-resources` instead.
- [ ] Experiment 3b (`ArrayConcatenator`): concatenates `arr1` (`N`) and `arr2` (`M`) inside its constructor in **$O(N + M)$** time and space.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: What happens if you write `public void Box() { }` inside class `Box`?**
   **A:** It compiles as an **ordinary method**, not a constructor. Java still generates the invisible default no-arg constructor if no real constructor is declared.

2. **Q: When does Java stop providing the default no-arg constructor?**
   **A:** As soon as the class declares **at least one** explicit constructor of any parameter list.

3. **Q: State two rules governing `this(arguments)` inside a constructor.**
   **A:** (1) It must be the **very first statement** in the constructor body; (2) it cannot be combined with `super(arguments)` in the same constructor (and cannot form a recursive cycle).

4. **Q: Why does `private final int[] data;` not prevent outside mutation if a getter executes `return data;`?**
   **A:** `final` only prevents reassigning the reference variable `data`. Callers holding the returned reference can still overwrite elements inside the array (`arr[0] = -1`). Returning `Arrays.copyOf(data, data.length)` fixes this.

5. **Q: Why is `Object.finalize()` deprecated in modern Java?**
   **A:** Its execution timing is unpredictable (it may never run), it adds GC overhead and risks deadlocks or object resurrection, and `try-with-resources` (`AutoCloseable`) handles resource cleanup deterministically.

6. **Q: Differentiate between a copy constructor and simple object assignment (`Student s2 = s1;`).**
   **A:** Assignment copies only the reference (both variables point to the same heap object, `s1 == s2` is `true`). A copy constructor allocates a **new** heap object copying the fields (`s1 == s2` is `false`).
