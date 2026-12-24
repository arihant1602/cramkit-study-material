---
title: "Angular Data Binding"
summary: "Interpolation, property, attribute, class, style, event and two-way binding with ngModel."
---

# Angular Data Binding

## The idea

**Data binding** keeps the template and the component class in step, without you writing DOM code.

```mermaid
flowchart LR
  C["Component class"] -->|"{{ value }} and [property]"| V["Template / DOM"]
  V -->|"(event)"| C
  C <-->|"[(ngModel)]"| V
```

| Binding | Syntax | Direction |
| --- | --- | --- |
| Interpolation | `{{ title }}` | Class to view |
| Property | `[src]="url"` | Class to view |
| Attribute | `[attr.aria-label]="label"` | Class to view |
| Class | `[class.sale]="onSale"` | Class to view |
| Style | `[style.width.px]="w"` | Class to view |
| Event | `(click)="save()"` | View to class |
| Two-way | `[(ngModel)]="name"` | Both |

Memory aid: `[ ]` goes **in** to the element, `( )` comes **out**, and `[( )]` ("banana in a box") does both.

## Property binding

```html
<img [src]="imageUrl" [alt]="name">
<button [disabled]="!available">Buy</button>
```

It sets the DOM **property**. Without brackets, `disabled="!available"` is just a literal string. For things with no property, such as `colspan` or ARIA attributes, use `[attr.colspan]`.

## Class and style binding

```html
<li [class.sale]="p.onSale">Pen</li>
<li [class]="{ sale: p.onSale, out: !p.available }">Pen</li>
<div [style.background-color]="colour" [style.font-size.px]="size">Text</div>
```

## Event binding

```html
<button (click)="add(p)">Add</button>
<input (input)="query = $any($event.target).value">
<input (keydown.enter)="search()">
```

`$event` is the DOM event (or the emitted value of a component output).

## Two-way binding with `ngModel`

`[(ngModel)]="name"` is shorthand for `[ngModel]="name"` plus `(ngModelChange)="name = $event"`.

It needs **`FormsModule`** in the component's `imports`.

## Worked example: product catalog (Lab 7, complete)

```ts
// src/app/product-list.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Product {
  id: number;
  name: string;
  price: number;
  available: boolean;
  onSale: boolean;
  image: string;
}

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, FormsModule],
  styles: `.sale { background: #fff3cd; } img { width: 60px; height: 60px; }`,
  template: `
    <input placeholder="Filter by name" [(ngModel)]="filter">
    <p *ngIf="visible.length === 0">No matching products</p>
    <ul>
      <li *ngFor="let p of visible" [class.sale]="p.onSale">
        <img [src]="p.image" [alt]="p.name">
        {{ p.name }}: {{ p.price | currency: 'INR' }}
        <span *ngIf="p.available; else out">In stock</span>
        <ng-template #out><span>Out of stock</span></ng-template>
        <button (click)="addFavourite(p)">Favourite</button>
      </li>
    </ul>
    <p>Favourites: {{ favourites.join(', ') || 'none' }}</p>
  `,
})
export class ProductList {
  filter = '';
  favourites: string[] = [];
  products: Product[] = [
    { id: 1, name: 'Notebook', price: 60, available: true, onSale: true, image: 'notebook.png' },
    { id: 2, name: 'Headphones', price: 1499, available: false, onSale: false, image: 'phones.png' },
  ];

  get visible(): Product[] {
    const q = this.filter.toLowerCase();
    return this.products.filter((p) => p.name.toLowerCase().includes(q));
  }

  addFavourite(p: Product) {
    if (!this.favourites.includes(p.name)) {
      this.favourites = [...this.favourites, p.name];
    }
  }
}
```

```ts
// src/app/app.ts
import { Component } from '@angular/core';
import { ProductList } from './product-list';

@Component({
  selector: 'app-root',
  imports: [ProductList],
  template: `<h1>Product Catalog</h1><app-product-list />`,
})
export class App {}
```

**What appears:** a filter box and two rows; the Notebook row is highlighted pale yellow because it is on sale. Each row has an image (or its alt text if the file is missing), price, stock status and button. Typing `head` leaves only Headphones; typing `zzz` shows "No matching products". Clicking **Favourite** on Notebook changes the last line to "Favourites: Notebook", and a second click adds nothing.

`*ngIf` and `*ngFor` are used because the syllabus names them; they are deprecated since Angular 20 in favour of `@if` and `@for`, shown in the Directives topic.

## Second example: two-way binding without `ngModel`

A component can expose its own two-way property with `model()`.

```ts
// src/app/stepper.ts
import { Component, model } from '@angular/core';

@Component({
  selector: 'app-stepper',
  template: `<button (click)="value.set(value() + 1)">{{ value() }}</button>`,
})
export class Stepper {
  value = model(0);
}
// parent template: <app-stepper [(value)]="quantity" />
```

The parent's `quantity` and the button stay equal in both directions.

## Template reference variables

`#name` gives a template a handle to an element, so you can read it without `ngModel`.

```ts
// src/app/echo.ts
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-echo',
  template: `
    <input #box placeholder="Type and press Enter" (keydown.enter)="say(box.value)">
    <button (click)="say(box.value); box.value = ''">Say</button>
    <p [attr.data-length]="message().length">{{ message() }}</p>
  `,
})
export class Echo {
  message = signal('');
  say(text: string) { this.message.set(text.toUpperCase()); }
}
```

**What appears:** typing `hi` and pressing Enter shows "HI" below the box. Pressing **Say** does the same and empties the box. `box` is the `input` element itself, so `box.value` is its current text, and `[attr.data-length]` writes an HTML attribute.

## One-way versus two-way

| | One-way | Two-way |
| --- | --- | --- |
| Flow | One direction | Both |
| Predictability | Higher | Easier to write, harder to trace in large apps |
| Typical use | Display | Form inputs |

## Common mistakes

**1. `ngModel` without `FormsModule`.**

```text
Can't bind to 'ngModel' since it isn't a known property of 'input'.
```

Add `imports: [FormsModule]`.

**2. Reversed brackets.** `([ngModel])` is wrong; it is `[(ngModel)]`.

**3. Mixing interpolation and binding.** `[src]="{{ url }}"` is an error; write `[src]="url"`.

**4. Calling a method without brackets.** `(click)="save"` does nothing; write `(click)="save()"`.

## Exam notes

Memorise: the four syntaxes `{{ }}`, `[ ]`, `( )`, `[( )]`; `FormsModule` for `ngModel`; class and style binding.

**Likely questions**

1. *Types of data binding?* Interpolation, property, event and two-way.
2. *Interpolation versus property binding?* Interpolation produces a string in text or attributes; property binding sets a property with any type.
3. *Expand `[(ngModel)]="x"`.* `[ngModel]="x" (ngModelChange)="x = $event"`.
4. *How do you add a class conditionally?* `[class.name]="condition"` or `ngClass`.
5. *How is an input's value read without `ngModel`?* Through `$event.target.value` or a template reference variable.
