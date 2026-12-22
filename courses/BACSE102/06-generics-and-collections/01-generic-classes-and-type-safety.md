---
title: "Generic Classes and Type Safety"
summary: "Covers why generics exist, generic classes and methods, type parameter bounds, wildcards and PECS, type erasure restrictions, and Indicative Experiment 13."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 13, 14, and 15** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers Java Generics for **Experiment 13 (Generic `RecordHolder` for Academic Data)**.

---

## 1. Intuition: Labeled Shipping Containers

- **Before generics (raw `Object` box):** Like an unlabeled box — you could accidentally toss an `Integer` into a box meant for `String`s, and Java only exploded later at **runtime** with **`ClassCastException`**.

- **With generics (`RecordHolder<GradeRecord>`):** Like a strictly labeled container — the compiler rejects mismatches immediately at **compile time**, and you never need ugly manual casts when taking items out!

---

## 2. Generic Syntax, Naming Conventions, and Bounds

### Standard Type-Parameter Names

| Symbol | Meaning | Example |
| --- | --- | --- |
| `T` | Type | `RecordHolder<T>` |
| `E` | Element | `List<E>`, `Set<E>` |
| `K` | Key | `Map<K, V>` |
| `V` | Value | `Map<K, V>` |
| `N` | Number | `StatsBox<N extends Number>` |

### Generic Classes, Methods, and Bounded Type Parameters

- **Generic class:** `class RecordHolder<T> { private T record; }` (instantiate with diamond operator `<>`, Java 7+: `new RecordHolder<>(grade)`).

- **Generic method:** Declares its own type parameter **before** the return type:
  - `static <E> void printFirst(List<E> items)`

- **Upper bound (`extends`):** Restricts `T` to a subtype so you can call its methods!
  - **ALWAYS use `extends`** — even for interfaces (never `implements`!).
  - Example: `<T extends Comparable<T>>` (legal); `<T implements Comparable<T>>` (compile error!).

- **Multiple bounds:** Class **must come first**, followed by interfaces joined with `&`:
  - `<T extends Number & Comparable<T>>` (legal).
  - `<T extends Comparable<T> & Number>` (compile error!).

---

## 3. Invariance, Wildcards (`?`), and the PECS Rule

### Why `List<Integer>` Is NOT a Subtype of `List<Number>`

- Generics are **invariant**: even though `Integer` extends `Number`, `List<Number> list = new ArrayList<Integer>();` **fails to compile**!

- **Why:** If allowed, you could add a `Double` into `list` and corrupt an `ArrayList<Integer>`!

### Wildcards and PECS (**Producer `extends`, Consumer `super`**)

| Wildcard | Read As | Can Add? | Typical Role |
| --- | --- | --- | --- |
| `List<?>` | `Object` | Only `null` | Utility methods that do not care about element type |
| `List<? extends Number>` | **`Number`** | **No** (only `null`) | **Producer** (you **read** values out of it) |
| `List<? super Integer>` | `Object` | **`Integer`** (or subtype) | **Consumer** (you **write** values into it) |

### Verified PECS & Generic Method Demo (`GenericsPecsDemo.java`, JDK 25)

```java
import java.util.ArrayList;
import java.util.List;

public class GenericsPecsDemo {
    // Producer Extends: read Numbers safely, CANNOT add (except null)
    static double sumNumbers(List<? extends Number> list) {
        double total = 0.0;
        for (Number n : list) {
            total += n.doubleValue();
        }
        return total;
    }

    // Consumer Super: add Integers safely; reading returns Object
    static void addSampleInts(List<? super Integer> list) {
        list.add(10);
        list.add(20);
    }

    // Generic method (declares <E> before return type)
    static <E> void printFirst(List<E> items) {
        if (!items.isEmpty()) {
            System.out.println("First: " + items.get(0));
        }
    }

    public static void main(String[] args) {
        List<Integer> ints = new ArrayList<>(List.of(1, 2, 3));
        List<Double> doubles = List.of(1.5, 2.5);
        System.out.println("sum(ints) = " + sumNumbers(ints));
        System.out.println("sum(doubles) = " + sumNumbers(doubles));

        List<Number> numbers = new ArrayList<>();
        addSampleInts(numbers);
        System.out.println("numbers after addSampleInts: " + numbers);
        printFirst(doubles);
    }
}
```

**Verified Output:**

```text
sum(ints) = 6.0
sum(doubles) = 4.0
numbers after addSampleInts: [10, 20]
First: 1.5
```

---

## 4. Type Erasure and Its 5 Classic Restrictions

Java implements generics via **type erasure** for backwards compatibility: at compile time `javac` checks all types, inserts casts automatically, and then **erases** `T` down to `Object` (or its upper bound) in `.class` bytecode!

Because `T` does not exist at runtime, these five constructs **fail to compile**:

- **No primitive type arguments:** `RecordHolder<int>` is illegal — use wrapper `RecordHolder<Integer>`.

- **No instantiation of `T`:** `new T()` and `new T[10]` are illegal.

- **No `static` fields/methods referencing class `T`:** `static T item;` is illegal (`T` varies per instance; a `static` method may declare its own `<E>`).

- **No runtime `instanceof` with parameterized types:** `obj instanceof List<String>` is illegal (use `obj instanceof List<?>`).

- **No generic exception classes:** `class MyEx<T> extends Exception` is illegal.

---

## 5. Indicative Experiment 13: Generic `RecordHolder` for Academic Data

### Problem Specification (`BACSE102.txt`)

- **`RecordHolder<T>`:**
  - Private instance variable holding the record.
  - Constructor initializing the record.
  - `getRecord()` returning `T`.
  - `displayRecordInfo()` displaying record details depending on record type.

- **`GradeRecord`:** Private `studentName` (`String`), `grade` (`Double`); prints `Grade for <studentName>: <grade>`.

- **`EnrollmentRecord`:** Private `courseName` (`String`), `studentId` (`Integer`); prints `Student <studentId> is enrolled in <courseName>`.

- **`Main`:** Create `RecordHolder` instances for both and call `getRecord()` and `displayRecordInfo()`.

> [!WARNING]
> **Design note on `displayRecordInfo()` in `RecordHolder`:**
> An **unbounded** `class RecordHolder<T>` cannot call `record.displayRecordInfo()` directly because `Object` has no such method!
> - **Clean OOP solution (used below):** Introduce interface `AcademicRecord { void displayRecordInfo(); }` and bound `class RecordHolder<T extends AcademicRecord>`.
> - **Alternative (if an extra interface is forbidden):** Keep unbounded `class RecordHolder<T>` and dispatch inside `displayRecordInfo()` using `if (record instanceof GradeRecord g) g.displayRecordInfo(); else if (record instanceof EnrollmentRecord e) e.displayRecordInfo();` (less extensible, violates Open/Closed Principle).

### Complete Runnable Solution (`RecordHolderMain.java`)

```java
interface AcademicRecord {
    void displayRecordInfo();
}

class GradeRecord implements AcademicRecord {
    private final String studentName;
    private final Double grade;

    public GradeRecord(String studentName, Double grade) {
        this.studentName = studentName;
        this.grade = grade;
    }

    public String getStudentName() { return studentName; }
    public Double getGrade() { return grade; }

    @Override
    public void displayRecordInfo() {
        System.out.println("Grade for " + studentName + ": " + grade);
    }
}

class EnrollmentRecord implements AcademicRecord {
    private final String courseName;
    private final Integer studentId;

    public EnrollmentRecord(String courseName, Integer studentId) {
        this.courseName = courseName;
        this.studentId = studentId;
    }

    public String getCourseName() { return courseName; }
    public Integer getStudentId() { return studentId; }

    @Override
    public void displayRecordInfo() {
        System.out.println("Student " + studentId + " is enrolled in " + courseName);
    }
}

class RecordHolder<T extends AcademicRecord> {
    private final T record;

    public RecordHolder(T record) {
        this.record = record;
    }

    public T getRecord() {
        return record;
    }

    public void displayRecordInfo() {
        record.displayRecordInfo();
    }
}

public class RecordHolderMain {
    public static void main(String[] args) {
        RecordHolder<GradeRecord> gradeHolder =
                new RecordHolder<>(new GradeRecord("Aarav", 92.5));
        RecordHolder<EnrollmentRecord> enrollHolder =
                new RecordHolder<>(new EnrollmentRecord("Problem Solving using Java", 1042));

        // Type-safe retrieval (no casting needed!)
        GradeRecord gr = gradeHolder.getRecord();
        EnrollmentRecord er = enrollHolder.getRecord();

        gradeHolder.displayRecordInfo();
        enrollHolder.displayRecordInfo();

        System.out.println("Retrieved grade directly: " + gr.getGrade());
        System.out.println("Retrieved studentId directly: " + er.getStudentId());
    }
}
```

### Verified Output (JDK 25)

```text
Grade for Aarav: 92.5
Student 1042 is enrolled in Problem Solving using Java
Retrieved grade directly: 92.5
Retrieved studentId directly: 1042
```

- **Complexity:** **$O(1)$** time and **$O(1)$** space.

---

## 6. Common Mistakes and Misconceptions

- **Using primitives as type arguments (`Box<int>`):**
  - Always use wrapper classes (`Box<Integer>`).

- **Writing `<T implements Comparable<T>>`:**
  - Always use `extends`, even for interfaces!

- **Putting an interface before a class in multiple bounds:**
  - `<T extends Comparable<T> & Number>` fails; class **must** appear first (`<T extends Number & Comparable<T>>`).

- **Trying to add to `List<? extends Number>`:**
  - Only `null` can be added to an upper-bounded wildcard list!

- **Writing `static T value;` inside `class Holder<T>`:**
  - Compile error because `static` members belong to the class, not any specific parameterized instance.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Generics catch type errors at **compile time** and eliminate manual casts.
- [ ] Bounded type parameters ALWAYS use **`extends`** (class first before interfaces with `&`).
- [ ] **PECS:** Producer `extends` (read-only), Consumer `super` (write `T`, read as `Object`).
- [ ] Generic subtyping is **invariant** (`List<Integer>` is NOT a subtype of `List<Number>`).
- [ ] Type erasure forbids: primitive type args, `new T()`, `new T[n]`, `static T`, `instanceof List<String>`, generic exceptions.
- [ ] Experiment 13: `RecordHolder<T extends AcademicRecord>` ensures compile-time safety for `displayRecordInfo()`.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Why does `List<Number> list = new ArrayList<Integer>();` fail to compile?**
   **A:** Java generics are **invariant** to preserve type safety; otherwise a caller could insert a `Double` into an `ArrayList<Integer>`. Use `List<? extends Number>` for read-only polymorphism.

2. **Q: Explain PECS in Java generics.**
   **A:** **Producer `extends`, Consumer `super`**. Use `? extends T` when a collection produces `T` values you only read (cannot add); use `? super T` when a collection consumes `T` values you write (reads return `Object`).

3. **Q: What is type erasure? List three compile-time restrictions it causes.**
   **A:** Type erasure removes generic type arguments during compilation, replacing `T` with `Object` (or its bound) in bytecode. Restrictions: cannot instantiate `new T()` or `new T[n]`, cannot use primitives (`List<int>`), and cannot test `instanceof List<String>`.

4. **Q: Which syntax is valid: `<T implements Comparable<T>>` or `<T extends Comparable<T>>`?**
   **A:** Only **`<T extends Comparable<T>>`**. Java always uses `extends` for generic bounds, even for interfaces.
