---
title: "Services and Dependency Injection"
summary: "Creating services, injecting them, provider scopes, hierarchical injectors and sharing state with signals."
---

# Services and Dependency Injection

## The idea

Components should deal with the screen. Logic and data that several components need (fetching weather, holding a cart) go into a **service**, a plain class. Components do not create services with `new`; they **ask** for them and Angular supplies them.

**Definitions.** A *service* is a class with a focused, reusable job. *Dependency injection* (DI) is a design pattern where a class receives its dependencies from outside, here from Angular's **injector**.

```mermaid
flowchart TD
  I["Injector (knows the providers)"] -->|"creates one instance"| S["WeatherService"]
  S --> H["Home component"]
  S --> R["Results component"]
```

| Benefit | Why |
| --- | --- |
| Reuse | One implementation, many users |
| Shared state | All users see the same instance |
| Testing | A fake service can be provided instead |
| Loose coupling | Components do not know how services are built |

## Creating a service

```bash
ng generate service counter
```

```ts
// src/app/counter-store.ts
import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CounterStore {
  private readonly _count = signal(0);
  readonly count = this._count.asReadonly();

  increment() {
    this._count.update((n) => n + 1);
  }
}
```

`providedIn: 'root'` registers one **application-wide singleton**, created when first used (and removable from the bundle if unused). Angular 22 also offers a shorter `@Service()` decorator with the same default.

## Injecting a service

```ts
private store = inject(CounterStore);                  // inject() function
constructor(private store: CounterStore) {}            // constructor injection
```

Both work; `inject()` is the style in current documentation. `inject()` may only be called during construction (field initialiser, constructor, or a factory).

## Worked example: two components share one instance

```ts
// src/app/app.ts
import { Component, inject } from '@angular/core';
import { CounterStore } from './counter-store';

@Component({
  selector: 'app-add-button',
  template: `<button (click)="store.increment()">Add to cart</button>`,
})
export class AddButton {
  store = inject(CounterStore);
}

@Component({
  selector: 'app-cart-badge',
  template: `<p>Items in cart: {{ store.count() }}</p>`,
})
export class CartBadge {
  store = inject(CounterStore);
}

@Component({
  selector: 'app-root',
  imports: [AddButton, CartBadge],
  template: `<app-add-button /><app-cart-badge />`,
})
export class App {}
```

**What appears:** a button and "Items in cart: 0". Each click raises the number shown by the **other** component, because both received the same `CounterStore`.

## Provider scope

| Where provided | Instances |
| --- | --- |
| `@Injectable({ providedIn: 'root' })` | One for the whole app |
| `providers` in `app.config.ts` | One for the whole app |
| `providers` of a component | A new one for each such component, shared with its children |
| `providers` on a route | One for that route's part of the app |

Injectors form a **hierarchy**. Angular looks at the element's injector, then each parent, then the application injector.

```mermaid
flowchart BT
  C["Child component injector"] --> P["Parent component injector"]
  P --> E["Environment injector (root)"]
  E --> N["Null injector: NullInjectorError"]
```

### Separate instances

```ts
// src/app/box.ts
import { Component, inject } from '@angular/core';
import { CounterStore } from './counter-store';

@Component({
  selector: 'app-box',
  providers: [CounterStore],                 // own instance per box
  template: `<button (click)="store.increment()">{{ store.count() }}</button>`,
})
export class Box {
  store = inject(CounterStore);
}
```

Two `<app-box />` elements now count independently.

## Swapping an implementation

```ts
providers: [{ provide: LoggerService, useClass: SilentLogger }]
```

| Provider form | Gives |
| --- | --- |
| `useClass` | An instance of another class |
| `useValue` | A ready-made value (configuration) |
| `useFactory` | The result of a function |
| `useExisting` | An alias to another token |

For values that are not classes, create an `InjectionToken`.

```ts
// src/app/tokens.ts
import { InjectionToken } from '@angular/core';
export const API_URL = new InjectionToken<string>('API_URL');
// provide: { provide: API_URL, useValue: 'https://api.example.com' }
// consume: private url = inject(API_URL);
```

## A service with business logic

```ts
// src/app/task-store.ts
import { Injectable, computed, signal } from '@angular/core';

export interface Task { id: number; title: string; done: boolean; }

@Injectable({ providedIn: 'root' })
export class TaskStore {
  private readonly list = signal<Task[]>([]);
  readonly tasks = this.list.asReadonly();
  readonly pending = computed(() => this.list().filter((t) => !t.done).length);

  add(title: string) {
    this.list.update((l) => [...l, { id: l.length + 1, title, done: false }]);
  }
  toggle(id: number) {
    this.list.update((l) => l.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }
}
```

Any component can show `store.pending()`, and it updates whenever a task is added or toggled, because `computed` follows the signal it reads. Replace the array instead of pushing into it: a signal only notifies when it receives a new value.

## Common mistakes

**1. `new WeatherService()`** in a component. It bypasses DI, so the service's own dependencies and sharing are lost.

**2. Listing a root service in a component's `providers`** by habit. That creates a second copy and "shared" data disappears.

**3. Missing provider.**

```text
NullInjectorError: No provider for Logger!
```

Add `providedIn: 'root'` or a `providers` entry.

**4. Exposing writable state.** Publish a read-only signal and change it through methods.

## Exam notes

Memorise: service and DI definitions; `@Injectable({ providedIn: 'root' })`; `inject` versus constructor; hierarchy of injectors.

**Likely questions**

1. *What is a service?* A class holding reusable logic or data, separate from the view.
2. *What is dependency injection?* Supplying a class's dependencies from an injector instead of constructing them inside it.
3. *Meaning of `providedIn: 'root'`?* A single instance shared by the whole application.
4. *How do you get a new instance per component?* Add the service to that component's `providers`.
5. *Why is DI good for testing?* Real services can be replaced with fakes.
