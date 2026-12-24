---
title: "Timers, Callbacks and the Event Loop"
summary: "Callbacks, promises and async/await, setTimeout, setInterval, setImmediate, process.nextTick and execution order."
---

# Timers, Callbacks and the Event Loop

## The idea

Node runs your JavaScript one piece at a time. When it has to wait (for a timer, a file, a reply), it **does not stop**. It notes what to do afterwards, a **callback**, and carries on. The **event loop** runs those callbacks when their time comes.

**Definition.** A *callback* is a function passed to another function to be called later. The *event loop* is the libuv mechanism that repeatedly picks up finished work and runs its callbacks.

## Callbacks

Node's convention is **error-first**: `callback(error, result)`.

```js
function divide(a, b, callback) {
  setTimeout(() => {
    if (b === 0) return callback(new Error("divide by zero"));
    callback(null, a / b);
  }, 10);
}

divide(10, 2, (err, value) => console.log(err ? err.message : value));
divide(1, 0, (err, value) => console.log(err ? err.message : value));
console.log("requested");
```

Output:

```text
requested
5
divide by zero
```

Deeply nested callbacks ("callback hell") are hard to read; **promises** and `async`/`await` solve that.

```js
const { setTimeout: sleep } = require("node:timers/promises");

async function main() {
  console.log("start");
  await sleep(20);
  console.log("20 ms later");
}
main();
console.log("main() returned a promise");
```

Output:

```text
start
main() returned a promise
20 ms later
```

## Timers

| Function | Runs | Cancel with |
| --- | --- | --- |
| `setTimeout(fn, ms)` | Once, after **at least** ms | `clearTimeout` |
| `setInterval(fn, ms)` | Repeatedly | `clearInterval` |
| `setImmediate(fn)` | In the check phase, after I/O polling | `clearImmediate` |
| `process.nextTick(fn)` | Right after the current operation, before promises | cannot be cancelled |
| `queueMicrotask(fn)`, `.then` | Microtask queue | cannot be cancelled |

The delay is a **minimum**, not a guarantee: a busy thread delays callbacks. A delay of 0 is treated as 1 ms.

```js
let n = 0;
const id = setInterval(() => {
  console.log("tick", ++n);
  if (n === 3) clearInterval(id);
}, 10);
```

Output:

```text
tick 1
tick 2
tick 3
```

## The event loop

```mermaid
flowchart TD
  S["Run main script to the end"] --> M["Drain nextTick queue, then microtasks"]
  M --> T["timers: setTimeout, setInterval"]
  T --> P["pending callbacks"]
  P --> I["idle, prepare (internal)"]
  I --> O["poll: I/O callbacks"]
  O --> C["check: setImmediate"]
  C --> CL["close callbacks"]
  CL --> Q{"Anything still pending?"}
  Q -->|yes| T
  Q -->|no| X["Process exits"]
```

Between **every single callback**, Node first empties the `nextTick` queue and then the promise microtask queue.

### Priority inside a CommonJS script

1. Synchronous code
2. `process.nextTick` callbacks
3. Promise microtasks
4. Timers, I/O and `setImmediate`, according to the loop phase

### Worked example: predict the output

```js
console.log("1 sync");
setTimeout(() => console.log("6 timeout"), 0);
Promise.resolve().then(() => console.log("4 promise"));
process.nextTick(() => console.log("3 nextTick"));
queueMicrotask(() => console.log("5 microtask"));
console.log("2 sync");
```

Output:

```text
1 sync
2 sync
3 nextTick
4 promise
5 microtask
6 timeout
```

### `setTimeout(0)` versus `setImmediate`

**In the main module the order is not guaranteed.** It depends on whether 1 ms has already passed when the loop first reaches the timers phase. **Inside an I/O callback, `setImmediate` always runs first**, because the check phase follows poll, before the loop returns to timers.

```js
const fs = require("node:fs");
fs.readFile(process.execPath, () => {
  setTimeout(() => console.log("timeout"), 0);
  setImmediate(() => console.log("immediate"));
  process.nextTick(() => console.log("nextTick"));
  Promise.resolve().then(() => console.log("promise"));
});
```

Output:

```text
nextTick
promise
immediate
timeout
```

### ES modules can differ at the top level

At the top level of an ES module the order of these two depends on the Node version, so never rely on it.

```js
// order.mjs
import process from "node:process";
Promise.resolve().then(() => console.log("promise"));
process.nextTick(() => console.log("nextTick"));
```

| Where the code runs | Printed first |
| --- | --- |
| CommonJS file, any version | `nextTick` |
| ES module, Node 20, 22 and 24 | `promise` |
| ES module, Node 26 | `nextTick` |
| ES module after a top-level `await`, all of these versions | `promise` |

When `promise` comes first, it is because the module body is itself running inside a promise job, so Node finishes the promise queue before it reaches the `nextTick` queue. Inside later callbacks such as timers, both module types run `nextTick` first. In an exam, assume CommonJS unless the question says otherwise.

## Blocking the loop

```js
const start = Date.now();
setTimeout(() => console.log("late:", Date.now() - start >= 100), 10);
while (Date.now() - start < 100) {}      // CPU busy for 100 ms
console.log("loop done");
```

Output:

```text
loop done
late: true
```

The 10 ms timer could not run until the loop finished. Use asynchronous APIs, or `worker_threads` for heavy computation.

## Worked example: reminder with a completion callback (Lab 10)

```js
function sendReminder(task, delay, done) {
  setTimeout(() => {
    console.log(`Reminder: ${task}`);
    done(null, task);
  }, delay);
}

sendReminder("Submit lab", 30, (err, task) => console.log(`Completed: ${task}`));
console.log("Scheduled");
```

Output:

```text
Scheduled
Reminder: Submit lab
Completed: Submit lab
```

## Common mistakes

**1. `try`/`catch` around a callback API.** The callback runs later, outside the `try`.

```js
try {
  setTimeout(() => { throw new Error("x"); }, 10);   // not caught: crashes
} catch (e) {}
```

Catch inside the callback, or use `await` with promises.

**2. Using a result before it arrives.** Code after an asynchronous call runs first.

**3. `forEach` with `async`** does not wait. Use `for...of` with `await`, or `Promise.all`.

**4. Endless recursive `nextTick`**, which starves I/O.

## Exam notes

Memorise: error-first callbacks; loop phases (timers, pending, poll, check, close); order sync, nextTick, promises, then timers/immediate; the I/O callback rule.

**Likely questions**

1. *What is a callback?* A function passed in to be run when work finishes.
2. *Order of `nextTick`, promise and `setTimeout`?* nextTick, promise, timeout (CommonJS).
3. *`setImmediate` versus `setTimeout(0)`?* Not fixed in the main module; immediate first inside I/O callbacks.
4. *Does `setTimeout(f, 100)` run exactly at 100 ms?* No, at least 100 ms later.
5. *Why should you not block the event loop?* No other requests or callbacks can run meanwhile.
