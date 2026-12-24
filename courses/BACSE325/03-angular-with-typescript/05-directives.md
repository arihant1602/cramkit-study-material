---
title: "Angular Directives"
summary: "Component, structural and attribute directives: ngIf, ngFor, ngSwitch, ngClass, ngStyle, built-in control flow and custom directives."
---

# Angular Directives

## The idea

A **directive** is a class that tells Angular to do something to an element: show or hide it, repeat it, restyle it, or add behaviour.

| Kind | Changes | Examples |
| --- | --- | --- |
| Component | A directive with its own template | Your components |
| Structural | The DOM **structure** (adds or removes elements) | `*ngIf`, `*ngFor`, `*ngSwitchCase` |
| Attribute | The **appearance or behaviour** of an existing element | `ngClass`, `ngStyle`, `ngModel` |

The `*` is shorthand: `<p *ngIf="x">` becomes `<ng-template [ngIf]="x"><p></p></ng-template>`. So **only one structural directive per element**.

To use `ngIf`, `ngFor`, `ngSwitch`, `ngClass` or `ngStyle`, import `CommonModule` (or the individual classes) in the component.

```mermaid
flowchart TD
  A["*ngIf condition"] -->|true| B["Element is created in the DOM"]
  A -->|false| C["Element is removed (or else template shown)"]
```

## `*ngIf`

```html
<p *ngIf="user; else guest">Welcome {{ user }}</p>
<ng-template #guest><p>Please log in</p></ng-template>
```

`*ngIf` **removes** the element (its component is destroyed). `[hidden]="!x"` only hides it.

## `*ngFor`

```html
<li *ngFor="let item of items; let i = index; let last = last">
  {{ i + 1 }}. {{ item }}<span *ngIf="!last">,</span>
</li>
```

Exported values: `index`, `first`, `last`, `even`, `odd`. A `trackBy` function helps Angular reuse DOM nodes.

## `ngSwitch`, `ngClass`, `ngStyle`

```html
<div [ngSwitch]="status">
  <p *ngSwitchCase="'ok'">Fine</p>
  <p *ngSwitchCase="'late'">Late</p>
  <p *ngSwitchDefault>Unknown</p>
</div>
<p [ngClass]="{ active: isOn, big: size > 10 }">A</p>
<p [ngStyle]="{ color: colour, 'font-size.px': size }">B</p>
```

## Built-in control flow (the modern replacement)

`ngIf`, `ngFor` and `ngSwitch` are **deprecated since Angular 20**. New code uses blocks that need no import.

| Old | New |
| --- | --- |
| `*ngIf="a; else b"` | `@if (a) { } @else { }` |
| `*ngFor="let x of xs; trackBy: f"` | `@for (x of xs; track x.id) { } @empty { }` |
| `[ngSwitch]` / `*ngSwitchCase` | `@switch (v) { @case ('a') { } @default { } }` |

For classes and styles, the plain `[class]` and `[style]` bindings are usually enough; `ngClass` and `ngStyle` still work.

## Worked example: event list (Lab 8, directives part)

```ts
// src/app/app.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  styles: `.chosen { background: #cfe2ff; font-weight: bold; } li { cursor: pointer; }`,
  template: `
    <h2>Events</h2>
    <ul>
      <li *ngFor="let e of events; let i = index"
          [ngClass]="{ chosen: e.name === selected }"
          (click)="selected = e.name">
        {{ i + 1 }}. {{ e.name }} ({{ e.seats }} seats)
      </li>
    </ul>
    <p *ngIf="selected; else prompt">You picked {{ selected }}</p>
    <ng-template #prompt><p>Click an event</p></ng-template>

    <h2>Same thing with control flow</h2>
    @for (e of events; track e.name) {
      <p [class.chosen]="e.name === selected">{{ e.name }}</p>
    } @empty {
      <p>No events</p>
    }
  `,
})
export class App {
  selected = '';
  events = [
    { name: 'Hackathon', seats: 40 },
    { name: 'Robo race', seats: 12 },
  ];
}
```

**What appears:** a numbered pair of events and "Click an event". Clicking "Robo race" highlights it in both lists and shows "You picked Robo race".

## Second example: a custom attribute directive

```ts
// src/app/highlight.ts
import { Directive, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'paint(color())',
    '(mouseleave)': "paint('')",
  },
})
export class Highlight {
  color = input('yellow', { alias: 'appHighlight' });
  private el = inject(ElementRef<HTMLElement>);

  paint(value: string) {
    this.el.nativeElement.style.backgroundColor = value;
  }
}
```

Use it by importing `Highlight` and writing `<p appHighlight="lightgreen">Hover me</p>`. The paragraph turns light green while the pointer is over it. Older code writes the same handlers with `@HostListener`.

## `*ngFor` with `trackBy`

When a list is replaced by a new array (for example after reloading from a server), Angular by default matches rows by object identity and may rebuild them all. A track function matches by id instead.

```ts
// src/app/names.ts
import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-names',
  imports: [NgFor],
  template: `
    <p *ngFor="let s of students; trackBy: byId; let odd = odd"
       [style.background]="odd ? '#eee' : 'white'">{{ s.name }}</p>
    <button (click)="reload()">Reload</button>
  `,
})
export class Names {
  students = [{ id: 1, name: 'Asha' }, { id: 2, name: 'Ravi' }];
  byId = (_: number, s: { id: number }) => s.id;
  reload() { this.students = this.students.map((s) => ({ ...s })); }
}
```

**What appears:** two names, the second shaded grey. **Reload** creates new objects, but the two paragraphs are reused because their ids match. In `@for` the same idea is the mandatory `track s.id`.

## Common mistakes

**1. Two structural directives on one element.**

```html
<li *ngFor="let x of xs" *ngIf="x.ok">{{ x.name }}</li>   <!-- error -->

<ng-container *ngFor="let x of xs">              <!-- correct -->
  <li *ngIf="x.ok">{{ x.name }}</li>
</ng-container>
```

`ng-container` groups without creating an element.

**2. Forgetting `CommonModule`** gives errors about `ngIf` or `ngClass`.

**3. `*ngFor="item in items"`.** The syntax is `let item of items`.

**4. Quoting inside `ngSwitchCase`.** `*ngSwitchCase="ok"` means the property `ok`; for text write `"'ok'"`.

## Exam notes

Memorise: three kinds of directive; meaning of `*`; `ngIf` with `else`; `ngFor` local variables; `ngClass` object syntax.

**Likely questions**

1. *What is a directive?* A class that adds behaviour to elements or changes the DOM.
2. *Structural versus attribute?* Structural adds or removes elements; attribute changes an existing one.
3. *`*ngIf` versus `hidden`?* The first removes from the DOM; the second only hides.
4. *Why only one `*` per element?* Each creates its own `ng-template` around the element.
5. *What replaces `ngIf` and `ngFor`?* The `@if` and `@for` control flow blocks.
