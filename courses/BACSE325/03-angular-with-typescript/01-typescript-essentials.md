---
title: "TypeScript Essentials"
summary: "Static types, interfaces, type aliases, unions, generics, classes, modules and decorators as used by Angular."
---

# TypeScript Essentials

## The idea

JavaScript finds type mistakes only when the line runs. **TypeScript** adds types so the mistakes are reported **while you write and build**.

**Definition.** TypeScript is a statically typed **superset** of JavaScript, developed by Microsoft, that compiles to plain JavaScript. Every JavaScript program is syntactically valid TypeScript.

```mermaid
flowchart LR
  TS["app.ts"] --> C["TypeScript compiler (tsc)"]
  C -->|"type errors"| E["Messages for the developer"]
  C --> JS["app.js"]
  JS --> R["Browser or Node.js"]
```

Types are **erased** during compilation: they do not exist at run time, so they cannot validate data arriving from a server or a user.

```bash
npm install --save-dev typescript
npx tsc --init          # creates tsconfig.json
npx tsc                 # compiles the project
```

Angular projects already include and configure the compiler. Each Angular version supports a specific TypeScript range (Angular 22 needs TypeScript 6.0).

## Basic types

| Type | Example |
| --- | --- |
| `string`, `number`, `boolean` | `let age: number = 20;` |
| Array | `string[]` or `Array<string>` |
| Tuple | `[string, number]` |
| `any` | Turns checking off; avoid |
| `unknown` | Any value, but you must check before using it |
| `void` | Function returns nothing useful |
| `never` | Never returns (always throws or loops) |
| `null`, `undefined` | Separate types when `strict` is on |
| Union | `string \| number` |
| Literal | `"open" \| "closed"` |

**Inference:** `let x = 5;` is already a `number`; annotate function parameters and public APIs, and let the compiler work out the rest.

## Interfaces and type aliases

```ts
interface Product {
  id: number;
  name: string;
  price: number;
  onSale?: boolean;          // optional
  readonly sku: string;      // cannot be reassigned
}

type Status = "available" | "out-of-stock";
type Listed = Product & { status: Status };   // intersection
```

| | `interface` | `type` |
| --- | --- | --- |
| Describes object shapes | Yes | Yes |
| Unions, primitives, tuples | No | Yes |
| Extend | `extends` | `&` |
| Declaration merging | Yes | No |

TypeScript uses **structural typing**: any object with the right properties matches the interface.

## Worked example

```ts
// shop.ts
interface Product {
  id: number;
  name: string;
  price: number;
  onSale?: boolean;
}

function total(items: Product[]): number {
  return items.reduce((sum, p) => sum + p.price, 0);
}

function describe(value: string | number): string {
  if (typeof value === "number") {
    return `Rs ${value.toFixed(2)}`;    // value is a number here
  }
  return value.toUpperCase();           // and a string here
}

class Cart {
  private items: Product[] = [];
  constructor(public readonly owner: string) {}

  add(p: Product): this {
    this.items.push(p);
    return this;
  }
  get size(): number {
    return this.items.length;
  }
  get bill(): number {
    return total(this.items);
  }
}

function first<T>(list: T[]): T | undefined {
  return list[0];
}

const cart = new Cart("Asha")
  .add({ id: 1, name: "Pen", price: 20 })
  .add({ id: 2, name: "Book", price: 250, onSale: true });

console.log(cart.owner, cart.size, describe(cart.bill));
console.log(describe("vit"));
console.log(first(["a", "b"]), first<number>([]));
```

Save it in a folder **without** a `tsconfig.json` (recent compilers refuse file names when one is present), then run `npx tsc shop.ts` and `node shop.js`. Output:

```text
Asha 2 Rs 270.00
VIT
a undefined
```

### Errors the compiler catches

```ts
const p: Product = { id: 1, name: "Pen" };       // error: 'price' is missing
total("pens");                                   // error: string is not Product[]
cart.items;                                      // error: 'items' is private
cart.owner = "Ravi";                             // error: owner is read-only
```

## Narrowing and utility types

**Narrowing** is how the compiler refines a union: `typeof`, `instanceof`, `in`, equality checks, and checks for `null`.

```ts
const n = user?.address?.city ?? "Unknown";   // optional chaining and nullish default
```

| Utility | Result |
| --- | --- |
| `Partial<T>` | All properties optional |
| `Required<T>` | All required |
| `Pick<T, "a" \| "b">` | Only those properties |
| `Omit<T, "id">` | All except those |
| `Record<K, V>` | Object with keys K and values V |

`value!` (non-null assertion) and `x as T` (type assertion) **silence** the compiler without checking anything at run time.

## Classes: access modifiers

| Modifier | Visible from |
| --- | --- |
| `public` (default) | Anywhere |
| `protected` | The class and subclasses |
| `private` | The class only (compile-time check) |
| `#name` | The class only (also at run time, standard JavaScript) |

`constructor(public owner: string)` declares and assigns the property in one go. Angular code often uses this form, or the `inject()` function.

`implements` checks that a class satisfies an interface; `extends` inherits from a class.

## Decorators

A **decorator** is a function applied with `@` that attaches information or behaviour to a class or member. Angular relies on them:

```ts
@Component({ selector: "app-hello", template: "<p>Hi</p>" })
export class Hello {}
```

`@Component`, `@Injectable`, `@Directive`, `@Pipe`, `@Input`, `@Output` are the common ones.

## Common mistakes

**1. Using `any` to silence errors.** Use `unknown` and narrow it, or write the type.

**2. Trusting types for outside data.** `http.get<User>(url)` does not check that the reply really is a `User`.

**3. Forgetting strict null checks.**

```ts
const el = document.getElementById("x");
el.textContent = "a";            // error: el may be null
if (el) el.textContent = "a";    // correct
```

**4. Thinking `private` hides data at run time.** It disappears after compiling; use `#field` if that matters.

## Exam notes

Memorise: superset and compile step; basic types; `any` versus `unknown`; interface versus type; generics; access modifiers; decorators.

**Likely questions**

1. *What is TypeScript?* A typed superset of JavaScript that compiles to JavaScript.
2. *Give two advantages.* Errors found at build time and better editor support.
3. *What are generics?* Type parameters that let one piece of code work safely with many types.
4. *`any` versus `unknown`?* `any` allows everything; `unknown` forces a check first.
5. *What is a decorator?* A function that annotates a class or member with metadata, such as `@Component`.
