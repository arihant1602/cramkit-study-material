---
title: "Angular Components and Templates"
summary: "Component classes, template syntax, interpolation, control flow, parent and child communication, pipes and lifecycle hooks."
---

# Angular Components and Templates

## The idea

A component is **a class holding data and behaviour**, joined to **a template that shows it**. An application is a tree of components.

```mermaid
flowchart TD
  App["App: page title"] --> PL["ProductList: owns the products"]
  PL -->|"input: product"| C1["ProductCard"]
  C1 -.->|"output: buy"| PL
```

## Templates and interpolation

`{{ expression }}` shows a value as text.

```html
<p>{{ name }} costs {{ price * 1.18 }} with tax.</p>
<p>{{ name.toUpperCase() }}</p>
<p>{{ stock > 0 ? 'Available' : 'Sold out' }}</p>
```

Template expressions cannot assign (`a = 1`), use `new`, or reach global objects such as `window`. Values are escaped, so user text cannot inject HTML. To print a literal `@` or brace in a template, use `&#64;`, `&#123;`, `&#125;`.

## Structural control in templates

Modern built-in blocks need no import:

```html
@if (items.length === 0) {
  <p>No products</p>
} @else {
  @for (p of items; track p.id) {
    <p>{{ p.name }}</p>
  }
}
```

The older `*ngIf` and `*ngFor` directives are covered in the Directives topic.

## Worked example: product list (Lab 7, part 1)

```ts
// src/app/product.ts
export interface Product {
  id: number;
  name: string;
  price: number;
  available: boolean;
}
```

```ts
// src/app/product-list.ts
import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product } from './product';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe],
  template: `
    <ul>
      @for (p of products; track p.id) {
        <li>
          {{ p.name }}: {{ p.price | currency: 'INR' }}
          ({{ p.available ? 'In stock' : 'Out of stock' }})
        </li>
      }
    </ul>
  `,
})
export class ProductList {
  products: Product[] = [
    { id: 1, name: 'Notebook', price: 60, available: true },
    { id: 2, name: 'Headphones', price: 1499, available: false },
  ];
}
```

```ts
// src/app/app.ts
import { Component } from '@angular/core';
import { ProductList } from './product-list';

@Component({
  selector: 'app-root',
  imports: [ProductList],
  template: `
    <h1>{{ title }}</h1>
    <app-product-list />
  `,
})
export class App {
  title = 'Product Catalog';
}
```

**What appears:** a heading "Product Catalog" and two bullets: "Notebook: ₹60.00 (In stock)" and "Headphones: ₹1,499.00 (Out of stock)".

## Parent and child communication

| Direction | Modern | Decorator form |
| --- | --- | --- |
| Parent to child | `input()` | `@Input()` |
| Child to parent | `output()` | `@Output()` with `EventEmitter` |

```ts
// src/app/product-card.ts
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-product-card',
  template: `
    <p>{{ name() }} <button (click)="buy.emit(name())">Buy</button></p>
  `,
})
export class ProductCard {
  name = input.required<string>();   // a read-only signal: read it with name()
  buy = output<string>();
}
```

```ts
// src/app/shop.ts
import { Component } from '@angular/core';
import { ProductCard } from './product-card';

@Component({
  selector: 'app-shop',
  imports: [ProductCard],
  template: `
    <app-product-card name="Pen" (buy)="onBuy($event)" />
    <p>Last bought: {{ last }}</p>
  `,
})
export class Shop {
  last = 'nothing';
  onBuy(name: string) { this.last = name; }
}
```

**What appears:** "Pen" with a **Buy** button and "Last bought: nothing"; clicking changes it to "Last bought: Pen". `$event` is the value passed to `emit`.

The decorator form, which you will see in older code and exam papers:

```ts
// src/app/old-card.ts
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-old-card',
  template: `<button (click)="buy.emit(name)">Buy {{ name }}</button>`,
})
export class OldCard {
  @Input() name = '';
  @Output() buy = new EventEmitter<string>();
}
```

## Pipes

A pipe formats a value in the template without changing the data: `value | pipe: argument`.

| Pipe | Example | Shows |
| --- | --- | --- |
| `uppercase`, `lowercase`, `titlecase` | `'asha' \| titlecase` | Asha |
| `currency` | `1499 \| currency: 'INR'` | ₹1,499.00 |
| `date` | `today \| date: 'dd/MM/yyyy'` | 24/12/2026 |
| `number` | `3.14159 \| number: '1.2-2'` | 3.14 |
| `percent` | `0.25 \| percent` | 25% |
| `json` | `obj \| json` | The object as text |

Built-in pipes must be imported (from `@angular/common`, or `CommonModule` for all of them).

## Lifecycle hooks

| Hook | When |
| --- | --- |
| `constructor` | Object is created; inputs not yet set |
| `ngOnChanges` | Before `ngOnInit`, and when a decorator or signal input changes |
| `ngOnInit` | Once, after inputs are first set: start loading data here |
| `ngAfterViewInit` | The view and children exist |
| `ngOnDestroy` | Before removal: clear timers and subscriptions |

Component CSS applies only to that component (**view encapsulation**).

## Common mistakes

**1. Reading a signal without calling it.** `{{ name }}` for an `input()` shows the function, not the value. Write `{{ name() }}`.

**2. Missing `track` in `@for`.** It is required and should be a unique id.

**3. Using a pipe without importing it** gives "no pipe found".

**4. Logic in the template.** Long expressions belong in the class or a `computed`.

## Exam notes

Memorise: interpolation; `@if`, `@for` with `track`; input and output; main pipes; lifecycle order.

**Likely questions**

1. *What is a component?* A class with `@Component` metadata that controls a part of the screen.
2. *What is interpolation?* Embedding an expression's value with `{{ }}`.
3. *How does a child notify its parent?* By emitting an output event.
4. *What is a pipe?* A template function for formatting values.
5. *`constructor` versus `ngOnInit`?* The constructor creates the object; `ngOnInit` runs after inputs are set.
