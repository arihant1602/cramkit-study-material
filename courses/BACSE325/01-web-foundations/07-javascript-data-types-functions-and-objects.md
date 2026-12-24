---
title: "JavaScript Data Types, Functions and Objects"
summary: "Primitive and reference types, declarations, coercion, functions, scope, closures, this, objects and arrays."
---

# JavaScript Data Types, Functions and Objects

## The idea

JavaScript is the programming language of the browser (and, through Node.js, of servers). It is **dynamically typed**: a variable has no fixed type, the *value* does.

## Declaring variables

| Keyword | Scope | Reassign? | Redeclare? | Before its line |
| --- | --- | --- | --- | --- |
| `var` | Function | Yes | Yes | `undefined` (hoisted) |
| `let` | Block | Yes | No | `ReferenceError` (temporal dead zone) |
| `const` | Block | No | No | `ReferenceError` |

Use `const` by default and `let` when you must reassign. `const` freezes the **binding**, not the object it points to.

## Data types

There are **seven primitive types** and one object type.

| Type | Example | `typeof` result |
| --- | --- | --- |
| Number | `42`, `3.14`, `NaN` | `"number"` |
| BigInt | `10n` | `"bigint"` |
| String | `"hi"` | `"string"` |
| Boolean | `true` | `"boolean"` |
| Undefined | `undefined` | `"undefined"` |
| Null | `null` | `"object"` (historic bug) |
| Symbol | `Symbol("id")` | `"symbol"` |
| Object | `{}`, `[]`, `new Date()` | `"object"` (functions give `"function"`) |

Primitives are **copied by value** and are immutable. Objects are **shared by reference**.

```mermaid
flowchart LR
  a["variable a"] --> O["object { pin: 1234 }"]
  b["variable b = a"] --> O
  x["variable x"] --> V1["value 10"]
  y["variable y = x"] --> V2["separate copy 10"]
```

```js
console.log(typeof "vit", typeof 7, typeof true, typeof undefined);
console.log(typeof null, typeof [], Array.isArray([]));
let x = 10, y = x;
y++;
const a = { pin: 1234 };
const b = a;
b.pin = 9999;
console.log(x, y, a.pin);
console.log(0.1 + 0.2 === 0.3, NaN === NaN, Number.isNaN(NaN));
```

Output:

```text
string number boolean undefined
object object true
10 11 9999
false false true
```

### Coercion and equality

- `+` with a string concatenates; `-`, `*`, `/` convert to numbers.
- `===` compares without converting types; `==` converts first. Prefer `===`.
- **Falsy values:** `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. Everything else is truthy, including `"0"`, `[]` and `{}`.

```js
console.log("5" + 2, "5" - 2, "5" == 5, "5" === 5);
console.log(Boolean("0"), Boolean([]), Boolean(""));
console.log(null ?? "default", 0 || 10, 0 ?? 10);
```

Output:

```text
52 3 true false
true true false
default 10 0
```

`||` falls back on any falsy value; `??` only on `null` or `undefined`.

## Functions

**Definition.** A function is a reusable block of code that takes parameters and returns a value. Functions are **first-class values**: they can be stored, passed and returned.

```js
console.log(add(2, 3));
function add(a, b) { return a + b; }          // declaration: hoisted

const sub = function (a, b) { return a - b; }; // expression: not usable before this line
const mul = (a, b) => a * b;                   // arrow with implicit return
const greet = (name = "student") => `Hello, ${name}`;
const sum = (...nums) => nums.reduce((t, n) => t + n, 0);

console.log(sub(9, 4), mul(3, 4));
console.log(greet(), greet("Asha"));
console.log(sum(1, 2, 3, 4));
```

Output:

```text
5
5 12
Hello, student Hello, Asha
10
```

A function without `return` returns `undefined`.

### Scope and closures

A **closure** is a function together with the variables of the place where it was created; it keeps them alive.

```js
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const c1 = makeCounter();
const c2 = makeCounter();
console.log(c1(), c1(), c1(), c2());
```

Output:

```text
1 2 3 1
```

`count` is private: only the returned function can touch it.

### `this`

In a normal function `this` depends on **how it is called**. An arrow function has no `this` of its own and uses the surrounding one.

| Call | `this` |
| --- | --- |
| `obj.method()` | `obj` |
| `fn()` in strict mode or a module | `undefined` |
| `new Fn()` | The new object |
| `fn.call(x)`, `fn.apply(x)`, `fn.bind(x)` | `x` |
| Arrow function | Inherited from the enclosing scope |

## Objects and arrays

An object is a collection of **key-value pairs**. A function stored as a property is a **method**.

```js
const student = {
  name: "Asha",
  marks: [78, 91, 85],
  address: { city: "Vellore" },
  average() {
    return this.marks.reduce((t, m) => t + m, 0) / this.marks.length;
  },
};

console.log(student.name, student["address"].city, student.average().toFixed(2));
student.roll = "23BCE0001";
delete student.address;
console.log(Object.keys(student));
console.log(student.address?.city);

const { name, marks: [first, ...rest] } = student;
console.log(name, first, rest);

const copy = { ...student, name: "Ravi" };
console.log(copy.name, student.name, copy.marks === student.marks);
console.log(JSON.stringify({ a: 1, f() {}, u: undefined, d: [1, 2] }));
```

Output:

```text
Asha Vellore 84.67
[ 'name', 'marks', 'average', 'roll' ]
undefined
Asha 78 [ 91, 85 ]
Ravi Asha true
{"a":1,"d":[1,2]}
```

The spread copy is **shallow**: both objects share the same `marks` array. `structuredClone(obj)` makes a deep copy of data (it cannot clone functions). JSON drops functions and `undefined`.

### Array methods worth knowing

| Method | Returns | Changes original? |
| --- | --- | --- |
| `map(f)` | New array of results | No |
| `filter(f)` | Elements passing the test | No |
| `reduce(f, start)` | One accumulated value | No |
| `find(f)` | First match or `undefined` | No |
| `includes(v)` | Boolean | No |
| `forEach(f)` | `undefined` | No (unless `f` does) |
| `push`, `pop`, `splice`, `sort`, `reverse` | Various | **Yes** |

### Classes

```js
class Account {
  #balance = 0;                      // private field
  deposit(n) { this.#balance += n; return this; }
  get balance() { return this.#balance; }
}
console.log(new Account().deposit(50).deposit(25).balance);
```

Output:

```text
75
```

Classes are a neater syntax over JavaScript's **prototype** inheritance: methods live on `Account.prototype` and are shared.

## Worked example: login check (Lab 3, the logic)

```js
const stored = { username: "asha@vit.ac.in", pin: 4821 };

function checkLogin(username, pin) {
  if (typeof username !== "string" || typeof pin !== "number") {
    return "Wrong data type";
  }
  if (username === stored.username && pin === stored.pin) {
    return "Login successful";
  }
  return "Invalid username or PIN";
}

console.log(checkLogin("asha@vit.ac.in", 4821));
console.log(checkLogin("asha@vit.ac.in", 1111));
console.log(checkLogin("asha@vit.ac.in", "4821"));
console.log(checkLogin("asha@vit.ac.in", Number("4821")));
```

Output:

```text
Login successful
Invalid username or PIN
Wrong data type
Login successful
```

Input boxes always give **strings**, so convert with `Number()` before comparing with `===`.

> [!CAUTION]
> This is a language exercise only. Anything in browser JavaScript can be read by the user, so a real site never stores credentials there. A server checks a **hashed** password.

## Common mistakes

**1. Returning an object from an arrow without brackets.**

```js
const wrong = (n) => { id: n };     // braces are read as a function body
const right = (n) => ({ id: n });
console.log(wrong(1), right(1));
```

Output:

```text
undefined { id: 1 }
```

**2. Sorting numbers without a comparator.** `[10, 2, 1].sort()` compares strings and gives `[1, 10, 2]`. Use `sort((a, b) => a - b)`.

**3. Arrow function as a method** that needs `this`. `average: () => this.marks` does not see the object; use `average() {}`.

**4. Calling instead of passing.** `setTimeout(save(), 1000)` runs `save` immediately. Pass `setTimeout(save, 1000)`.

## Exam notes

Memorise: the seven primitives; `typeof null`; `var`/`let`/`const`; `==` versus `===`; falsy values; closure definition; arrow versus normal `this`.

**Likely questions**

1. *Difference between `null` and `undefined`?* `undefined` means not yet given a value; `null` is a deliberate "no value".
2. *What is a closure?* A function that retains access to variables of its creating scope.
3. *What is hoisting?* Declarations are registered before execution: `var` starts as `undefined`, function declarations are fully usable, `let` and `const` cannot be accessed early.
4. *`map` versus `forEach`?* `map` returns a new array; `forEach` returns `undefined`.
5. *Are objects copied on assignment?* No, only the reference is copied.
