---
title: "Multithreading and Producer-Consumer Synchronization"
summary: "Covers concurrency vs parallelism, thread lifecycle states, Thread vs Runnable, volatile vs synchronized, intrinsic locks, deadlock, wait/notifyAll mechanics, and Indicative Experiment 7."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 6 and 7** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers Java multithreading and inter-thread communication for **Experiment 7 (Synchronizing Producer and Consumer Threads with a Shared Message Buffer)**.

---

## 1. Intuition: Single Chef vs Coordinated Kitchen

- **Process:** An independent restaurant with its own kitchen (separate OS memory space).

- **Thread:** One chef inside that kitchen — multiple threads **share the same heap memory** while keeping separate **call stacks**.

- **Concurrency vs Parallelism:**
  - **Concurrency:** Managing multiple tasks at once by interleaving turns (even on 1 CPU core).
  - **Parallelism:** Literally executing multiple tasks simultaneously across multiple CPU cores.

---

## 2. Thread Lifecycle (`Thread.State` — All 6 States)

```mermaid
stateDiagram-v2
    [*] --> NEW
    NEW --> RUNNABLE: "start()"
    RUNNABLE --> BLOCKED: "waiting for monitor lock"
    BLOCKED --> RUNNABLE: "lock acquired"
    RUNNABLE --> WAITING: "wait() / join()"
    WAITING --> RUNNABLE: "notify() / notifyAll() / target finishes"
    RUNNABLE --> TIMED_WAITING: "sleep(ms) / wait(ms) / join(ms)"
    TIMED_WAITING --> RUNNABLE: "timeout / notify"
    RUNNABLE --> TERMINATED: "run() completes or uncaught exception"
    TERMINATED --> [*]
```

- **`NEW`:** Thread object constructed, `start()` not yet called.

- **`RUNNABLE`:** Eligible to run (either currently executing on CPU or ready in OS scheduler queue).

- **`BLOCKED`:** Waiting to acquire an intrinsic `synchronized` monitor lock held by another thread.

- **`WAITING`:** Waiting indefinitely for another thread's signal (`wait()`, `join()` without timeout).

- **`TIMED_WAITING`:** Waiting with an upper time bound (`Thread.sleep(ms)`, `wait(ms)`, `join(ms)`).

- **`TERMINATED`:** Execution finished — **cannot be restarted** (`start()` twice throws `IllegalThreadStateException`!).

---

## 3. Creating and Controlling Threads

### Three Ways to Define Thread Work

| Approach | Key Benefit | Limitation |
| --- | --- | --- |
| `extends Thread` | Quick for tiny demos | Uses up your **single class inheritance** slot |
| **`implements Runnable`** | Separates task from thread; preferred classic style | `run()` returns `void` and cannot throw checked exceptions |
| `Callable<V>` + `ExecutorService` / `Future` | Returns a result & throws checked exceptions | Preview only (beyond Experiment 7 scope) |

- **Lambda shorthand:** Because `Runnable` is a functional interface, write `new Thread(() -> doWork(), "Worker")`.

### Critical Trap: `start()` vs `run()`

- **`t.start()`:** Asks the JVM to allocate a **new call stack** and schedule `run()` on a **new thread** (true concurrency!).

- **`t.run()`:** Executes `run()` as an **ordinary synchronous method** on the **current thread** (no new thread created!).

### Essential Thread Control Methods

- **`Thread.sleep(ms)`:** Pauses current thread (timed waiting); does **NOT** release locks.

- **`t.join()`:** Makes calling thread wait until `t` terminates (used in `main` to wait for worker completion).

- **`Thread.yield()`:** Hint to scheduler that current thread is willing to pause (often ignored).

- **Daemon threads (`t.setDaemon(true)` before `start()`):** Background helper threads (e.g., GC); JVM exits once all non-daemon **user** threads finish.

---

## 4. Race Conditions, `volatile`, `synchronized`, and Deadlock

### Why `count++` Is NOT Atomic

A single statement `count++` compiles into **three separate steps**:

1. **Read** `count` from memory.
2. **Add** `1`.
3. **Write** the new value back.

Without locking, two threads can both read `5`, both compute `6`, and overwrite each other — silently losing updates (**race condition**)!

### `volatile` vs `synchronized`

| Property | `volatile` | `synchronized` |
| --- | --- | --- |
| Visibility across threads? | **Yes** (no stale CPU cache) | **Yes** (flushes on unlock/acquire) |
| Atomicity for `count++`? | **No!** (still loses updates!) | **Yes** (mutual exclusion) |
| Can block threads? | No (lock-free) | Yes (`BLOCKED` state) |
| Typical use | Simple boolean stop flag | Compound state updates (`count++`, buffer `put`/`take`) |

### Intrinsic Locks (Monitors)

- **`synchronized void method()`:** Locks **`this`** (the object instance's monitor).

- **`synchronized (lockObj) { /* critical section */ }`:** Locks only a minimal critical section on `lockObj` (better concurrency!).

- **`static synchronized void method()`:** Locks **`ClassName.class`** (the class-level monitor — separate from instance locks!).

### Verified Lock Demo (`RaceAndSyncDemo.java`, JDK 25)

```java
class Counter {
    private int count = 0;

    public synchronized void incrementSafe() {
        count++;
    }

    public int getCount() {
        return count;
    }
}

public class RaceAndSyncDemo {
    public static void main(String[] args) throws InterruptedException {
        Counter safe = new Counter();
        Runnable task = () -> {
            for (int i = 0; i < 10_000; i++) {
                safe.incrementSafe();
            }
        };

        Thread t1 = new Thread(task, "Worker-1");
        Thread t2 = new Thread(task, "Worker-2");
        System.out.println("Before start: " + t1.getState());
        t1.start();
        t2.start();
        t1.join();
        t2.join();
        System.out.println("After join: " + t1.getState());
        System.out.println("Synchronized count (expected 20000): " + safe.getCount());
    }
}
```

**Verified Output:**

```text
Before start: NEW
After join: TERMINATED
Synchronized count (expected 20000): 20000
```

### Deadlock Intuition

- Thread A holds **Lock 1** and waits for **Lock 2**.
- Thread B holds **Lock 2** and waits for **Lock 1**.
- Neither ever releases — permanent freeze!
- **Prevention:** Always acquire multiple locks in **one strict global order** (e.g., always Lock 1 before Lock 2).

---

## 5. Inter-Thread Communication: `wait()`, `notify()`, `notifyAll()`

All three methods belong to **`java.lang.Object`** (not `Thread`), because locks belong to objects!

### Mandatory Rules

- **Must hold the object's monitor (`synchronized`):** Calling `wait()`, `notify()`, or `notifyAll()` outside a `synchronized` block/method on that object throws **`IllegalMonitorStateException`** at runtime!

- **Always guard `wait()` with `while`, NEVER `if`:**
  - OS schedulers can cause **spurious wakeups** (a thread wakes with no notification).
  - With multiple consumers/producers, another thread may consume/fill the buffer before the awakened thread reacquires the lock.
  - Re-checking `while (hasMessage)` guarantees the invariant still holds!

- **`notify()` vs `notifyAll()`:**
  - `notify()` wakes **one** arbitrary waiter (risks deadlock if multiple producers and consumers share one monitor and it wakes the wrong role!).
  - **`notifyAll()`** wakes all waiters safely (best practice in general; used below).

### `Thread.sleep()` vs `Object.wait()` (Top Exam Comparison!)

| Feature | `Thread.sleep(ms)` | `Object.wait()` |
| --- | --- | --- |
| Declared in | `Thread` class (`static`) | `Object` class (instance) |
| Releases monitor lock? | **No!** (holds locks while sleeping) | **Yes!** (releases lock so partner can enter) |
| Must be inside `synchronized`? | No | **Yes** (`IllegalMonitorStateException` otherwise) |
| How awakened? | Timeout expires (or interrupt) | `notify()` / `notifyAll()` (or timeout / interrupt) |
| Resulting state | `TIMED_WAITING` | `WAITING` (or `TIMED_WAITING` with timeout) |

---

## 6. Indicative Experiment 7: Producer–Consumer with Shared `MessageBuffer`

### Problem Summary

Create:

- **`MessageBuffer`:** Holds a single `String message` and `boolean hasMessage`.
  - Producer waits if buffer is full; puts message, notifies consumer.
  - Consumer waits if buffer is empty; takes message, notifies producer.

- **`Producer`:** Generates `"Message 1"`, `"Message 2"`, onward and calls `put(msg)`.

- **`Consumer`:** Retrieves and prints messages via `take()`.

- **`Main`:** Instantiates buffer, producer thread, consumer thread, starts both (and `join()`s cleanly).

> [!NOTE]
> `BACSE102.txt` does not fix the total number of messages; the runnable program below transfers **5 messages** cleanly so both threads terminate deterministically (change `int count = 5;` to test any count).

### Complete Runnable Solution (`ProducerConsumerMain.java`)

```java
class MessageBuffer {
    private String message;
    private boolean hasMessage = false;

    public synchronized void put(String msg) throws InterruptedException {
        // Always use while (NOT if) to protect against spurious wakeups
        while (hasMessage) {
            wait();
        }
        this.message = msg;
        this.hasMessage = true;
        System.out.println("Produced: " + msg);
        notifyAll();
    }

    public synchronized String take() throws InterruptedException {
        while (!hasMessage) {
            wait();
        }
        String received = this.message;
        this.hasMessage = false;
        System.out.println("Consumed: " + received);
        notifyAll();
        return received;
    }
}

class Producer implements Runnable {
    private final MessageBuffer buffer;
    private final int totalMessages;

    public Producer(MessageBuffer buffer, int totalMessages) {
        this.buffer = buffer;
        this.totalMessages = totalMessages;
    }

    @Override
    public void run() {
        try {
            for (int i = 1; i <= totalMessages; i++) {
                buffer.put("Message " + i);
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}

class Consumer implements Runnable {
    private final MessageBuffer buffer;
    private final int totalMessages;

    public Consumer(MessageBuffer buffer, int totalMessages) {
        this.buffer = buffer;
        this.totalMessages = totalMessages;
    }

    @Override
    public void run() {
        try {
            for (int i = 1; i <= totalMessages; i++) {
                buffer.take();
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}

public class ProducerConsumerMain {
    public static void main(String[] args) throws InterruptedException {
        MessageBuffer buffer = new MessageBuffer();
        int count = 5;

        Thread producerThread = new Thread(new Producer(buffer, count), "Producer");
        Thread consumerThread = new Thread(new Consumer(buffer, count), "Consumer");

        producerThread.start();
        consumerThread.start();

        producerThread.join();
        consumerThread.join();

        System.out.println("All " + count + " messages transferred safely.");
    }
}
```

### Interaction Sequence

```mermaid
sequenceDiagram
    participant P as "Producer Thread"
    participant B as "MessageBuffer (monitor)"
    participant C as "Consumer Thread"
    P->>B: "synchronized put(Message 1)"
    Note over B: "hasMessage becomes true"
    B-->>C: "notifyAll()"
    C->>B: "synchronized take() -> Message 1"
    Note over B: "hasMessage becomes false"
    B-->>P: "notifyAll()"
```

### Line-by-Line Walkthrough

- **`public synchronized void put` / `take`:** Both lock the **exact same `MessageBuffer` monitor**, guaranteeing mutual exclusion.

- **`while (hasMessage) wait();`:** Releases lock atomically and sleeps until `hasMessage` flips `false` — immune to spurious wakeups.

- **`Thread.currentThread().interrupt();`:** Best practice inside `catch (InterruptedException)` so interrupt status is never silently swallowed.

- **Printing inside `synchronized`:** Guarantees `"Produced: Message 1"` prints **before** `"Consumed: Message 1"` with no out-of-order console interleaving!

- **`join()` in `main`:** Ensures final summary prints only after both threads finish.

- **Complexity:** **$O(K)$** time for $K$ messages, **$O(1)$** buffer space (single-slot).

### Verified Output (JDK 25)

```text
Produced: Message 1
Consumed: Message 1
Produced: Message 2
Consumed: Message 2
Produced: Message 3
Consumed: Message 3
Produced: Message 4
Consumed: Message 4
Produced: Message 5
Consumed: Message 5
All 5 messages transferred safely.
```

> [!TIP]
> On online portals expecting `Main.java`, rename `ProducerConsumerMain` to `Main`. For production Java code, prefer `java.util.concurrent.ArrayBlockingQueue` over hand-written `wait()`/`notifyAll()`.

---

## 7. Common Mistakes and Misconceptions

- **Calling `t.run()` instead of `t.start()`:**
  - Runs synchronously on `main` — zero concurrency!

- **Using `if (hasMessage)` instead of `while (hasMessage)` around `wait()`:**
  - Vulnerable to spurious wakeups and multi-producer/multi-consumer races!

- **Calling `wait()` or `notify()` outside `synchronized`:**
  - Throws **`IllegalMonitorStateException`** at runtime.

- **Assuming `volatile int count` makes `count++` thread-safe:**
  - `volatile` guarantees **visibility only**, NOT atomicity of read–modify–write! Use `synchronized` or `AtomicInteger`.

- **Thinking `Thread.sleep()` releases the monitor lock:**
  - It holds every lock while sleeping — starving other threads! Only `wait()` releases the lock.

- **Restarting a `TERMINATED` thread (`t.start()` twice):**
  - Throws `IllegalThreadStateException`. Construct a new `Thread` object instead.

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] 6 thread states: `NEW`, `RUNNABLE`, `BLOCKED`, `WAITING`, `TIMED_WAITING`, `TERMINATED`.
- [ ] Prefer `implements Runnable` over `extends Thread` (preserves single inheritance).
- [ ] `start()` creates a new thread; `run()` executes synchronously on the current thread.
- [ ] `volatile` = visibility only; `synchronized` = visibility **plus** atomicity (mutual exclusion).
- [ ] `wait()`, `notify()`, `notifyAll()` live on **`Object`**, require `synchronized`, and `wait()` **releases** the lock.
- [ ] Always wrap `wait()` in a **`while` loop** (not `if`) to guard against spurious wakeups.
- [ ] `Thread.sleep()` lives on `Thread` and does **NOT** release locks.
- [ ] Prevent deadlock by acquiring locks in a consistent global order.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Differentiate between `Thread.sleep()` and `Object.wait()`.**
   **A:** `sleep()` is a static method on `Thread`, works outside `synchronized`, and **retains** all locks while paused (`TIMED_WAITING`). `wait()` is an instance method on `Object`, must be called inside `synchronized`, and **releases** the object's monitor lock until notified (`WAITING`).

2. **Q: Why must `wait()` be called inside a `while` loop rather than an `if` statement?**
   **A:** A waiting thread can wake spuriously or wake after another thread already changed the shared condition before the lock was reacquired. A `while` loop re-verifies the condition every time the thread resumes.

3. **Q: What happens if you call `wait()` or `notify()` outside a `synchronized` block?**
   **A:** The JVM throws `IllegalMonitorStateException` at runtime because the current thread does not own the object's monitor lock.

4. **Q: Compare calling `t.start()` vs `t.run()` on a `Thread` object.**
   **A:** `t.start()` spawns a new OS-scheduled thread with its own call stack and invokes `run()` concurrently. `t.run()` is just a normal method call executing sequentially on the caller's thread.

5. **Q: Does declaring `volatile int count = 0;` make `count++` thread-safe?**
   **A:** **No.** `volatile` guarantees memory visibility across threads, not atomicity. `count++` is a three-step read–modify–write sequence that still suffers lost updates without `synchronized` or `AtomicInteger`.

6. **Q: Name all six states in `java.lang.Thread.State`.**
   **A:** `NEW`, `RUNNABLE`, `BLOCKED`, `WAITING`, `TIMED_WAITING`, and `TERMINATED`.
