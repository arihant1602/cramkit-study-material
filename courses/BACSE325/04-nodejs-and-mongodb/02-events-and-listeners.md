---
title: "Events and Listeners"
summary: "The events module, EventEmitter methods, synchronous dispatch, error events and extending EventEmitter."
---

# Events and Listeners

## The idea

Much of Node is built on a simple pattern: an object **announces** that something happened, and any code that registered interest **reacts**. The announcer does not need to know who is listening.

**Definitions.** An **event emitter** is an object that emits named events. A **listener** is a function registered to run when a given event is emitted. The class is `EventEmitter` from `node:events`. HTTP servers, streams and processes are all emitters.

```mermaid
sequenceDiagram
  participant C as Code
  participant E as EventEmitter
  participant L1 as Listener 1
  participant L2 as Listener 2
  C->>E: on("taskAdded", L1)
  C->>E: on("taskAdded", L2)
  C->>E: emit("taskAdded", task)
  E->>L1: L1(task)
  L1-->>E: returns
  E->>L2: L2(task)
  L2-->>E: returns
  E-->>C: emit returns true
```

## Methods

| Method | Purpose |
| --- | --- |
| `on(name, fn)` / `addListener` | Register |
| `once(name, fn)` | Run only the first time |
| `prependListener(name, fn)` | Put at the front of the list |
| `emit(name, ...args)` | Call listeners; returns `true` if there were any |
| `off(name, fn)` / `removeListener` | Remove one (needs the same function) |
| `removeAllListeners(name)` | Remove all |
| `listenerCount(name)` | How many |
| `setMaxListeners(n)` | Change the warning limit (default 10) |

## How `emit` behaves

`emit` calls listeners **synchronously**, one after another, in the **order registered**, and only then returns. Emitting is not "later".

### Worked example

```js
const EventEmitter = require("node:events");
const bus = new EventEmitter();

bus.on("greet", (name) => console.log(`Hello ${name}`));
bus.once("greet", () => console.log("(first time only)"));
bus.prependListener("greet", () => console.log("-- greet --"));

console.log("before");
console.log(bus.emit("greet", "Asha"));
console.log("after");
bus.emit("greet", "Ravi");
console.log(bus.listenerCount("greet"));
console.log(bus.emit("nobody"));
```

Output:

```text
before
-- greet --
Hello Asha
(first time only)
true
after
-- greet --
Hello Ravi
2
false
```

`true` is printed after the listeners run, and `after` last: proof that `emit` is synchronous.

To run a listener's work later, defer it inside the listener with `setImmediate`.

## The `error` event

If an emitter emits `"error"` and there is **no** listener for it, Node throws, and the process crashes. Always register one.

```js
const EventEmitter = require("node:events");
const e = new EventEmitter();

try {
  e.emit("error", new Error("disk full"));
} catch (err) {
  console.log("thrown:", err.message);
}
e.on("error", (err) => console.log("handled:", err.message));
e.emit("error", new Error("disk full"));
```

Output:

```text
thrown: disk full
handled: disk full
```

## Worked example: a task store that emits (Lab 10, events part)

Real classes **extend** `EventEmitter`.

```js
const EventEmitter = require("node:events");

class TaskStore extends EventEmitter {
  #tasks = [];
  add(title) {
    const task = { id: this.#tasks.length + 1, title };
    this.#tasks.push(task);
    this.emit("taskAdded", task);
    return task;
  }
}

const store = new TaskStore();

function logTask(task) {
  console.log(`Task #${task.id} added: ${task.title}`);
}
store.on("taskAdded", logTask);

store.add("Revise Node");
store.add("Submit lab");
store.off("taskAdded", logTask);
store.add("Silent task");
console.log("listeners:", store.listenerCount("taskAdded"));
```

Output:

```text
Task #1 added: Revise Node
Task #2 added: Submit lab
listeners: 0
```

## `this` inside listeners

A normal function listener gets the emitter as `this`; an arrow function does not.

```js
const EventEmitter = require("node:events");
const e = new EventEmitter();
e.on("x", function () { console.log(this === e); });
e.on("x", () => console.log(this === e));
e.emit("x");
```

Output:

```text
true
false
```

## Waiting for an event with a promise

`events.once` turns one event into a promise.

```js
const { once, EventEmitter } = require("node:events");
const e = new EventEmitter();
setTimeout(() => e.emit("ready", 42), 10);
once(e, "ready").then(([value]) => console.log("ready with", value));
```

Output:

```text
ready with 42
```

## Events you already use

Core objects are emitters, so the same `on` calls appear everywhere.

| Object | Common events |
| --- | --- |
| `http.Server` | `request`, `error`, `listening`, `close` |
| Request (readable stream) | `data`, `end`, `error` |
| Response (writable stream) | `finish`, `close` |
| `process` | `exit`, `SIGINT`, `uncaughtException` |

```js
const { Readable } = require("node:stream");

let text = "";
const source = Readable.from(["Hello, ", "streams"]);
source.on("data", (chunk) => (text += chunk));
source.on("end", () => console.log(text));
console.log("waiting");
```

Output:

```text
waiting
Hello, streams
```

The data arrives in pieces, each announced by a `data` event, and `end` says no more is coming.

| Callback | Event |
| --- | --- |
| Passed to one function call | Registered on an object, any number of listeners |
| Usually runs once with the result | Runs every time the event is emitted |
| Caller and handler are tied together | Emitter does not know who listens |

## Common mistakes

**1. Emitting before listening.**

```js
const EventEmitter = require("node:events");
const e = new EventEmitter();
e.emit("go");                             // nobody hears it
e.on("go", () => console.log("never"));
console.log("events are not stored");
```

Output:

```text
events are not stored
```

**2. Removing with a new function.** `off("x", () => f())` removes nothing. Keep a reference.

**3. Adding a listener on every request** to a long-lived emitter. This leaks memory and triggers `MaxListenersExceededWarning`.

**4. Async listeners that can reject.** `emit` ignores returned promises, so catch errors inside the listener.

## Exam notes

Memorise: `on`, `once`, `emit`, `off`; synchronous and in registration order; unhandled `error` event crashes.

**Likely questions**

1. *What is an EventEmitter?* A class whose objects emit named events to registered listeners.
2. *Are listeners called asynchronously?* No, synchronously in registration order.
3. *`on` versus `once`?* `once` removes itself after the first call.
4. *What happens to an unhandled `error` event?* The error is thrown.
5. *How do you create a custom emitter class?* `class X extends EventEmitter` and call `this.emit`.
