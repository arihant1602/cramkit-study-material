---
title: "Object Serialization and Persistence"
summary: "Covers object serialization and deserialization, Serializable marker interface, serialVersionUID, transient and static fields, object graphs, security filters, Externalizable, and Indicative Experiment 11."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 8, 9, 10, 11, and 12** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers Java object persistence for **Experiment 11 (Persistent Bank Account Transactions using Serialization)**.

---

## 1. Intuition: Freeze-Drying a Live Object to Disk

Objects normally vanish the instant your JVM exits. **Serialization** converts a live heap object (plus the objects it references) into a flat sequence of bytes written to disk (e.g., `bankAccount.ser`). **Deserialization** rehydrates those bytes back into a live heap object on the next run!

```mermaid
flowchart LR
    Obj1["Live BankAccount (Heap)"] --> OOS["ObjectOutputStream.writeObject()"]
    OOS --> File["bankAccount.ser (Bytes on Disk)"]
    File --> OIS["ObjectInputStream.readObject()"]
    OIS --> Obj2["Restored BankAccount (New Heap Object)"]
```

---

## 2. Core API: `Serializable`, `ObjectOutputStream`, `ObjectInputStream`

- **`java.io.Serializable`:** A **marker interface** (zero methods) telling the JVM this class permits serialization.
  - Missing `implements Serializable` compiles cleanly, then throws **`NotSerializableException`** at runtime!

- **Writing:** `oos.writeObject(account);`

- **Reading:** `BankAccount loaded = (BankAccount) ois.readObject();`
  - Returns **`Object`** (explicit cast required!).
  - Throws **both** `IOException` AND checked **`ClassNotFoundException`**.

---

## 3. `serialVersionUID`, `transient`, `static`, and Object Graphs

### Why `serialVersionUID` Is Mandatory in Real Code

- Java stamps a 64-bit version ID onto every serialized class.

- **If you omit `private static final long serialVersionUID = 1L;`:**
  - The compiler auto-generates a hash from class fields/methods.
  - Even adding one tiny helper method changes the generated hash!
  - Reading an older `.ser` file then crashes with **`InvalidClassException`**!

- **With explicit `serialVersionUID = 1L`:** Compatible edits (like adding a new field, which defaults to `0`/`null` on old files) deserialize cleanly.

### What Is (and Is NOT) Serialized?

| Field Kind | Serialized? | Value After Deserialization |
| --- | --- | --- |
| Normal instance field (`double balance`) | **Yes** | Exact saved value |
| `transient` field (`transient int pin = 9999;`) | **No** | Type default (`0`, `0.0`, `false`, **`null`**) |
| `final transient` compile-time constant (`= 10;`) | Inlined by compiler | Constant literal (`10`!) |
| `static` field (`static String org = "VIT";`) | **No** (class-level) | Current JVM class value, NOT saved value! |

- **Critical subtlety:** Constructors and inline field initializers **do NOT execute** during deserialization — so `transient int pin = 9999;` always comes back as **`0`**! (Verified on JDK 25 below!)

### Verified `transient` & `static` Demo (`IoTrapsDemo.java`, JDK 25)

```java
class TransientSample implements Serializable {
    private static final long serialVersionUID = 1L;
    int id = 7;
    transient int pin = 9999;           // resets to 0 on deserialization!
    final transient int CONST_VAL = 10; // compile-time constant -> inlined as 10!
    static String org = "VIT";          // NOT serialized (class field)
}
// After writing orig, setting TransientSample.org = "CHANGED", and reading back:
// Verified JDK 25 output: id=7, pin=0, CONST_VAL=10, org=CHANGED
```

### Object Graphs & Inheritance Rules

- **Whole object graph rule:** Every non-`transient` field referencing another object **must itself be `Serializable`**, otherwise `writeObject` throws **`NotSerializableException`**.

- **Serializable superclass:** Subclasses automatically inherit serializability.

- **Non-serializable superclass:** Subclass may still implement `Serializable`, **provided the superclass has an accessible no-arg constructor** (Java invokes it during deserialization; otherwise throws `InvalidClassException`).

### Custom Hooks & `Externalizable` (Brief Contrast)

- **Custom `writeObject` / `readObject`:** Private methods with exact signatures inside a `Serializable` class let you encrypt `transient` fields, validate invariants, or recompute derived state during read/write.

- **`Externalizable`:** Sub-interface of `Serializable` giving **complete manual control** via `writeExternal(ObjectOutput)` and `readExternal(ObjectInput)` (requires a `public` no-arg constructor).

---

## 4. Deserialization Security Warning

> [!CAUTION]
> **NEVER deserialize untrusted bytes with `ObjectInputStream`!**
> Java deserialization reconstructs arbitrary gadget object graphs from the stream and executes their `readObject()` hooks *before* your cast even runs — a notorious Remote Code Execution (RCE) vulnerability class.
> - Restrict allowed classes using **`ObjectInputFilter`** (`ois.setObjectInputFilter(filter)`, Java 9+).
> - For network APIs and cross-language storage, prefer JSON, Protocol Buffers, or SQL databases over Java serialization.

---

## 5. Indicative Experiment 11: Persistent Bank Account (`bankAccount.ser`)

### Problem Summary

Sam wants a `BankAccount` class that:

1. Supports depositing and withdrawing funds.
2. Serializes the `BankAccount` object to **`bankAccount.ser`** after transactions.
3. Deserializes **`bankAccount.ser`** upon restarting so transactions continue seamlessly.
4. Displays the final balance formatted to **2 decimal places** (`%.2f`).

> [!WARNING]
> **Ambiguities in the syllabus statement (`BACSE102.txt`):**
> The syllabus does not fix exact menu options, prompt text, or initial balance when `bankAccount.ser` does not exist yet. The program below automatically detects whether `bankAccount.ser` exists: on the **first run** it reads account holder + initial balance + deposit + withdrawal; on **subsequent runs** it reloads the saved object from `bankAccount.ser` and continues with new deposit + withdrawal amounts.

### Complete Runnable Solution (`BankSerializationApp.java`)

```java
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Locale;
import java.util.Scanner;

class BankAccount implements Serializable {
    private static final long serialVersionUID = 1L;

    private final String accountHolder;
    private double balance;
    private transient String sessionNote; // NOT serialized; resets to null on load

    public BankAccount(String accountHolder, double initialBalance) {
        this.accountHolder = accountHolder;
        this.balance = initialBalance;
        this.sessionNote = "Active session";
    }

    public void deposit(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Deposit must be positive: " + amount);
        }
        balance += amount;
    }

    public void withdraw(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Withdrawal must be positive: " + amount);
        }
        if (amount > balance) {
            throw new IllegalArgumentException("Insufficient funds for withdrawal: " + amount);
        }
        balance -= amount;
    }

    public String getAccountHolder() { return accountHolder; }
    public double getBalance() { return balance; }
    public String getSessionNote() { return sessionNote; }
}

public class BankSerializationApp {
    private static final Path FILE = Path.of("bankAccount.ser");

    static void save(BankAccount account) throws IOException {
        try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream(FILE.toFile()))) {
            oos.writeObject(account);
        }
    }

    static BankAccount load() throws IOException, ClassNotFoundException {
        try (ObjectInputStream ois = new ObjectInputStream(new FileInputStream(FILE.toFile()))) {
            return (BankAccount) ois.readObject();
        }
    }

    public static void main(String[] args) {
        try (Scanner sc = new Scanner(System.in)) {
            BankAccount account;
            if (Files.exists(FILE)) {
                account = load();
                System.out.println("Loaded existing account for " + account.getAccountHolder()
                        + " (sessionNote=" + account.getSessionNote() + ")");
            } else {
                String holder = sc.nextLine().trim();
                double initial = Double.parseDouble(sc.nextLine().trim());
                account = new BankAccount(holder, initial);
                System.out.println("Created new account for " + holder);
            }

            double depositAmt = Double.parseDouble(sc.nextLine().trim());
            double withdrawAmt = Double.parseDouble(sc.nextLine().trim());

            account.deposit(depositAmt);
            account.withdraw(withdrawAmt);

            // Persist updated state
            save(account);

            // Verify reload from disk
            BankAccount reloaded = load();
            System.out.printf(Locale.US, "Final balance: %.2f%n", reloaded.getBalance());
        } catch (IOException | ClassNotFoundException | IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

### Verified Multi-Run Persistence Test (JDK 25)

#### Run 1 — Fresh Start (`bankAccount.ser` absent)

**Input:**

```text
Sam
1000
500
200
```

**Math:** `1000 + 500 - 200 = 1300.00`.

**Actual Output:**

```text
Created new account for Sam
Final balance: 1300.00
```

#### Run 2 — Restart (`bankAccount.ser` reloaded!)

**Input:**

```text
300
100
```

**Math:** Reloaded `1300.00 + 300 - 100 = 1500.00` — notice `sessionNote=null` confirming `transient` was skipped during serialization!

**Actual Output:**

```text
Loaded existing account for Sam (sessionNote=null)
Final balance: 1500.00
```

- **Complexity:** **$O(S)$** time and space proportional to serialized object graph size $S$ (here **$O(1)$**).

---

## 6. Common Mistakes and Misconceptions

- **Forgetting `implements Serializable`:**
  - Compiles fine, then throws **`NotSerializableException`** at runtime.

- **Forgetting `ClassNotFoundException` when calling `readObject()`:**
  - Fails to compile (`unreported exception ClassNotFoundException`).

- **Omitting `serialVersionUID`:**
  - Minor class edits later cause `InvalidClassException` when loading previously saved `.ser` files.

- **Expecting `transient int pin = 9999;` to restore as `9999`:**
  - Field initializers and constructors do **not** run on deserialization — resets to `0` (`null` for objects, `false` for `boolean`).

- **Thinking `static` fields are saved in `.ser` files:**
  - `static` state belongs to the class in the running JVM, never to serialized object snapshots.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] `Serializable` is a **marker interface** (0 methods); missing it throws `NotSerializableException`.
- [ ] `ObjectOutputStream.writeObject(obj)` serializes; `ObjectInputStream.readObject()` returns `Object` and throws `IOException` + `ClassNotFoundException`.
- [ ] Always declare `private static final long serialVersionUID = 1L;` to prevent unexpected `InvalidClassException`.
- [ ] Neither `transient` nor `static` fields are serialized; `transient` resets to type default (`0`, `0.0`, `false`, `null`) — except compile-time `final transient` constant literals.
- [ ] Non-serializable superclass of a `Serializable` child **must** have an accessible no-arg constructor.
- [ ] Never deserialize untrusted data without `ObjectInputFilter`.
- [ ] Experiment 11: persist `BankAccount` to `bankAccount.ser`, reload across restarts, format balance with `%.2f`.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Differentiate between `transient` and `static` during Java serialization.**
   **A:** Neither is saved into the byte stream. Upon deserialization, a `transient` instance field is reset to its type's default value (`0`, `0.0`, `false`, or `null`), whereas a `static` field keeps whatever value the class currently holds in the JVM.

2. **Q: What is `serialVersionUID`, and what exception occurs if it mismatches?**
   **A:** It is a 64-bit version identifier verifying class compatibility during deserialization. A mismatch between the saved stream ID and the loaded class ID throws **`InvalidClassException`**.

3. **Q: Why does `transient int x = 50;` become `0` after deserializing an object?**
   **A:** Deserialization bypasses constructors and inline field initializers, leaving skipped `transient` fields at their default binary values (`0` for `int`).

4. **Q: What happens if a `Serializable` class holds a non-`transient` reference to a non-`Serializable` class?**
   **A:** `ObjectOutputStream.writeObject()` throws **`NotSerializableException`** at runtime because Java attempts to serialize the entire reachable object graph.

5. **Q: Why is deserializing untrusted streams with `ObjectInputStream` dangerous?**
   **A:** Attackers can craft byte streams invoking dangerous gadget-class `readObject()` hooks before casting occurs, enabling arbitrary code execution. Restrict classes with `ObjectInputFilter` or avoid Java serialization for untrusted inputs.
