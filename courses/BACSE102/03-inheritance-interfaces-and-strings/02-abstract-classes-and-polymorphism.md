---
title: "Abstract Classes and Polymorphism"
summary: "Covers abstract classes and methods, partial abstraction, Template Method intuition, static vs runtime polymorphism, dynamic method dispatch, safe downcasting, Object contract, and Indicative Experiment 4b."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 4 and 5** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers abstract classes and runtime polymorphism needed for **Experiment 4b (Designing a Fantasy Game Character System)**.

---

## 1. Intuition: Incomplete Blueprint, Guaranteed Contract

A `GameCharacter` in a game makes sense as a *category*, yet you should never spawn a generic, nameless "GameCharacter" with no attack style.

- **Abstract class:** A partially finished blueprint — holds shared fields (`power`) and constructors, while leaving role-specific actions (`attack()`, `defend()`) **abstract** for subclasses to complete.

- **Polymorphism ("many forms"):** Writing one line of code — `character.attack();` — that automatically runs `Warrior`'s strike or `Wizard`'s spell depending on the real object inside `character`.

---

## 2. Abstract Classes and Methods

### Key Rules

- **Cannot be instantiated directly:** `new GameCharacter(10)` is a **compile-time error**.

- **Can hold references:** `GameCharacter ch = new Warrior(15);` is completely legal and encouraged.

- **Abstract method syntax:** No body `{}` — ends directly with a semicolon `;`:
  - `public abstract void attack();`

- **Class must be `abstract`** if it contains **even one** abstract method (conversely, an `abstract` class may have **zero** abstract methods purely to block direct instantiation).

- **Constructors ARE allowed** inside abstract classes — invoked automatically via `super(args)` when a concrete subclass is built.

- **Partial abstraction:** Can mix abstract methods, concrete methods, instance fields, `static` fields/methods, and `final` methods (such as the **Template Method** pattern: a `final` workflow method calling abstract hooks).

- **Concrete subclass obligation:** The **first non-abstract** subclass must implement **every** inherited abstract method (or declare itself `abstract` too).

- **Illegal modifier combinations:** `abstract` can never be combined with `final`, `private`, or `static` on a method (all three block overriding!).

---

## 3. Compile-Time vs Runtime Polymorphism

| Aspect | Compile-Time (Static) Polymorphism | Runtime (Dynamic) Polymorphism |
| --- | --- | --- |
| Mechanism | **Method overloading** | **Method overriding** via inheritance / interface |
| Binding time | Compile time | **Runtime** (actual heap object) |
| Decided by | Reference type + argument types | **Actual object class** (`new Warrior(15)`) |
| Same class / hierarchy? | Same class (or inherited) | Parent–child / interface implementation |
| Signature rule | Must differ in parameters | Must match identically |

### Dynamic Method Dispatch (Vtable Intuition)

- **Compile time:** The compiler checks the **reference type** (`GameCharacter`) only to verify `attack()` exists and is accessible.

- **Runtime:** Every Java object carries a hidden class pointer to its class's **method table (vtable-like dispatch table)**. When `character.attack()` runs, the JVM follows that pointer and invokes `Warrior.attack()` or `Wizard.attack()`.

```mermaid
flowchart LR
    Ref["Stack: GameCharacter character"] --> Obj["Heap: Warrior object (class ptr -> Warrior)"]
    Obj --> VTable["Warrior dispatch table: attack() -> Warrior.attack"]
```

---

## 4. Upcasting, Safe Downcasting, and Pattern Matching

- **Upcasting (implicit & always safe):**
  - `GameCharacter c = new Warrior(15);`
  - Only members declared in `GameCharacter` are visible through `c`.

- **Downcasting (explicit & risky):**
  - `Warrior w = (Warrior) c;`
  - If `c` actually holds a `Wizard`, it crashes at runtime with **`ClassCastException`**!

- **Safe downcasting with `instanceof` pattern matching (Java 16+):**

```java
if (character instanceof Warrior w) {
    System.out.println("Selected Warrior (strength=" + w.power + ")");
}
```

- Combines type check, cast, and scoped variable `w` in one safe line — zero `ClassCastException` risk.

---

## 5. `java.lang.Object` Essentials (`toString`, `equals`, `hashCode`)

Every class without an explicit `extends` clause implicitly extends `java.lang.Object`.

| Method | Default Behavior | When to Override |
| --- | --- | --- |
| `toString()` | Returns `ClassName@hexHash` | Almost always, for readable debugging & logs |
| `equals(Object o)` | Reference identity (`this == o`) | Value classes (compare meaningful fields) |
| `hashCode()` | Identity-based integer hash | **ALWAYS** whenever `equals()` is overridden! |

### Mandatory `equals`–`hashCode` Contract

- If `a.equals(b)` is **`true`**, then `a.hashCode() == b.hashCode()` **MUST** be `true`.

- Breaking this contract silently corrupts `HashMap` and `HashSet` lookups (covered in Module 6!).

- The converse is not required: two unequal objects are allowed to share a hash code (a hash collision).

---

## 6. Indicative Experiment 4b: Fantasy Game Character System

### Problem Summary

Jessica needs an abstract class **`GameCharacter`** with two abstract methods:

- `attack()`

- `defend()`

Two concrete subclasses extend `GameCharacter`:

- **`Warrior`:** Attack damage = **`strength * 3`**.

- **`Wizard`:** Attack damage = **`magicPower * 2`**.

Input specifies choice (`1` for Warrior, `2` for Wizard) followed by strength or magic power.

> [!WARNING]
> **Ambiguities in the syllabus statement (`BACSE102.txt`):**
> Exact prompt text, `attack()`/`defend()` message wording, and invalid-choice message are not specified in `BACSE102.txt`. The program below reads `choice` and `stat` cleanly (add `System.out.print` prompts if your lab requires interactive prompts) and handles invalid choices explicitly.

### Complete Runnable Solution (`GameCharacterApp.java`)

```java
import java.util.Scanner;

abstract class GameCharacter {
    protected final int power;

    public GameCharacter(int power) {
        this.power = power;
    }

    public abstract void attack();
    public abstract void defend();
}

class Warrior extends GameCharacter {
    public Warrior(int strength) {
        super(strength);
    }

    @Override
    public void attack() {
        System.out.println("Warrior attacks with damage: " + (power * 3));
    }

    @Override
    public void defend() {
        System.out.println("Warrior defends with shield block.");
    }
}

class Wizard extends GameCharacter {
    public Wizard(int magicPower) {
        super(magicPower);
    }

    @Override
    public void attack() {
        System.out.println("Wizard casts spell with damage: " + (power * 2));
    }

    @Override
    public void defend() {
        System.out.println("Wizard defends with arcane barrier.");
    }
}

public class GameCharacterApp {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int choice = sc.nextInt();
        int stat = sc.nextInt();

        GameCharacter character;
        if (choice == 1) {
            character = new Warrior(stat);
        } else if (choice == 2) {
            character = new Wizard(stat);
        } else {
            System.out.println("Invalid choice: enter 1 for Warrior or 2 for Wizard.");
            sc.close();
            return;
        }

        // Runtime polymorphism (dynamic method dispatch)
        character.attack();
        character.defend();

        // Pattern-matching instanceof (Java 16+) for safe downcasting
        if (character instanceof Warrior w) {
            System.out.println("Selected Warrior (strength=" + w.power + ")");
        } else if (character instanceof Wizard z) {
            System.out.println("Selected Wizard (magicPower=" + z.power + ")");
        }

        sc.close();
    }
}
```

### Line-by-Line Walkthrough

- **`abstract class GameCharacter`:** Stores shared `power` via its constructor and forces every subclass to implement `attack()` and `defend()`.

- **`GameCharacter character;`:** A single polymorphic base reference holds **either** a `Warrior` or a `Wizard`.

- **`character.attack(); character.defend();`:** Same two lines dispatch dynamically to the chosen subclass at runtime!

- **`instanceof Warrior w`:** Demonstrates safe pattern-matching downcast without risking `ClassCastException`.

- **Complexity:** **$O(1)$** time and **$O(1)$** space.

### Verified Test Cases (JDK 25)

| Input (`choice stat`) | Exact Actual Output |
| --- | --- |
| `1 15` | `Warrior attacks with damage: 45` / `Warrior defends with shield block.` / `Selected Warrior (strength=15)` |
| `2 20` | `Wizard casts spell with damage: 40` / `Wizard defends with arcane barrier.` / `Selected Wizard (magicPower=20)` |
| `9 10` | `Invalid choice: enter 1 for Warrior or 2 for Wizard.` |

---

## 7. Common Mistakes and Misconceptions

- **Trying to instantiate an abstract class (`new GameCharacter(10)`):**
  - Causes compile error `GameCharacter is abstract; cannot be instantiated`. Instantiate a concrete subclass (`new Warrior(10)`) instead.

- **Thinking abstract classes cannot have constructors:**
  - They **can** and routinely **do** have constructors — called indirectly through `super(args)` from subclass constructors.

- **Combining `abstract` with `final`, `private`, or `static`:**
  - `abstract` demands overriding in a subclass; `final`/`private`/`static` forbid overriding — legal conflict!

- **Unchecked downcasting `(Warrior) character`:**
  - Compiles cleanly if types lie in the same hierarchy, then explodes with `ClassCastException` at runtime when `character` is a `Wizard`. Always guard with `instanceof`.

- **Overriding `equals()` without overriding `hashCode()`:**
  - Breaks hash-based collections (`HashMap`, `HashSet`) silently.

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Abstract class: cannot be instantiated with `new`, can have constructors, fields, concrete & abstract methods.
- [ ] First concrete subclass must implement **all** inherited abstract methods.
- [ ] `abstract` cannot be combined with `final`, `private`, or `static` on methods.
- [ ] Static polymorphism = overloading (compile time); runtime polymorphism = overriding (dynamic dispatch on actual object).
- [ ] Upcasting is implicit; downcasting is explicit and guarded with `instanceof` (or Java 16+ pattern matching).
- [ ] `equals()`–`hashCode()` contract: `a.equals(b) == true` implies `a.hashCode() == b.hashCode()`.
- [ ] Experiment 4b: `Warrior` attack = `strength * 3`; `Wizard` attack = `magicPower * 2`.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Can an abstract class have a constructor if it cannot be instantiated?**
   **A:** Yes. The constructor cannot be invoked with `new AbstractClass()`, but it executes via `super(args)` whenever a concrete subclass object is created, initializing inherited fields.

2. **Q: Can an abstract class contain zero abstract methods?**
   **A:** Yes. Marking a class `abstract` with zero abstract methods prevents direct instantiation while allowing subclasses to extend and reuse its concrete code.

3. **Q: Why does `abstract final void draw();` fail to compile?**
   **A:** `abstract` requires subclasses to override the method, whereas `final` forbids overriding — the two modifiers contradict each other.

4. **Q: Distinguish compile-time polymorphism from runtime polymorphism.**
   **A:** Compile-time polymorphism (overloading) resolves the target method at compile time from parameter types/count. Runtime polymorphism (overriding) dispatches at runtime based on the actual heap object's class.

5. **Q: What exception occurs on an invalid downcast like `(Warrior) new Wizard(10)` via a `GameCharacter` reference?**
   **A:** `ClassCastException` at runtime. Always check with `instanceof` first.

6. **Q: State the `equals()` and `hashCode()` contract.**
   **A:** Whenever `a.equals(b)` returns `true`, `a.hashCode()` and `b.hashCode()` **must** return the same integer. Equal hash codes do not require `equals()` to be `true`.
