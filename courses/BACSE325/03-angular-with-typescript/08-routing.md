---
title: "Angular Routing"
summary: "Route configuration, router-outlet, routerLink, route and query parameters, programmatic navigation and guards."
---

# Angular Routing

## The idea

The **Angular Router** turns the URL into a choice of component, without reloading the page. Links, the Back button and bookmarks keep working in a single-page app.

```mermaid
flowchart LR
  U["URL /results/Vellore"] --> R["Router matches app.routes.ts"]
  R --> G{"Guard allows?"}
  G -->|no| X["Redirect or stay"]
  G -->|yes| C["Create Results component"]
  C --> O["Show inside router-outlet"]
```

## The pieces

| Piece | Role |
| --- | --- |
| `Routes` array | Table of `path` to `component` |
| `provideRouter(routes)` | Switches routing on |
| `<router-outlet />` | Where the matched component appears |
| `routerLink` | Navigation link without reload |
| `routerLinkActive` | Adds a class to the active link |
| `ActivatedRoute` | Current route's parameters |
| `Router` | Navigate from code |

## Worked example: home and results pages (Lab 9, routing part)

```ts
// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { Home } from './home';
import { Results } from './results';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'results/:city', component: Results },
  { path: '**', redirectTo: '' },
];
```

```ts
// src/app/app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes, withComponentInputBinding())],
};
```

```ts
// src/app/app.ts
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  styles: `.on { font-weight: bold; }`,
  template: `
    <nav>
      <a routerLink="/" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: true }">Home</a>
      <a [routerLink]="['/results', 'Chennai']" routerLinkActive="on">Chennai</a>
    </nav>
    <router-outlet />
  `,
})
export class App {}
```

```ts
// src/app/home.ts
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  template: `
    <h2>Search weather</h2>
    <form (ngSubmit)="search()">
      <input name="city" [(ngModel)]="city" placeholder="City">
      <button>Search</button>
    </form>
  `,
})
export class Home {
  private router = inject(Router);
  city = '';

  search() {
    if (this.city.trim()) this.router.navigate(['/results', this.city.trim()]);
  }
}
```

```ts
// src/app/results.ts
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-results',
  imports: [RouterLink],
  template: `<h2>Results for {{ city() }}</h2><a routerLink="/">New search</a>`,
})
export class Results {
  city = input.required<string>();   // filled from :city by withComponentInputBinding
}
```

**What appears:** two links and a search box. Searching `Vellore` changes the address to `/results/Vellore` and shows "Results for Vellore". An unknown address such as `/abc` redirects to the home page.

## Reading parameters with `ActivatedRoute`

Without input binding:

```ts
private route = inject(ActivatedRoute);

city = this.route.snapshot.paramMap.get('city');                      // read once
ngOnInit() { this.route.paramMap.subscribe(p => this.load(p.get('city'))); }  // follow changes
```

Use the observable when the same component stays on screen while only the parameter changes (Chennai to Delhi); Angular **reuses** the instance, so `ngOnInit` does not run again.

Query strings such as `?unit=c` are set with `[queryParams]="{ unit: 'c' }"` and read from `queryParamMap`.

## Guards

A guard decides whether navigation may happen.

```ts
// src/app/auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const loggedIn = localStorage.getItem('user') !== null;
  return loggedIn ? true : router.createUrlTree(['/']);
};
// route: { path: 'account', component: Account, canActivate: [authGuard] }
```

A client guard is only for user experience; the **server** must enforce access.

## Lazy loading

```ts
{ path: 'admin', loadComponent: () => import('./admin').then((m) => m.Admin) }
```

The code is downloaded only when the route is first visited, making the first load smaller.

## Child routes

A route may have its own children, shown in a second `router-outlet` inside the parent component.

```ts
// src/app/help.ts
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet, Routes } from '@angular/router';

@Component({ selector: 'app-faq', template: '<p>Questions and answers</p>' })
export class Faq {}

@Component({ selector: 'app-contact', template: '<p>help@example.com</p>' })
export class Contact {}

@Component({
  selector: 'app-help',
  imports: [RouterLink, RouterOutlet],
  template: `
    <h2>Help</h2>
    <a routerLink="faq">FAQ</a> | <a routerLink="contact">Contact</a>
    <router-outlet />
  `,
})
export class Help {}

export const helpRoutes: Routes = [
  {
    path: 'help',
    component: Help,
    children: [
      { path: 'faq', component: Faq },
      { path: 'contact', component: Contact },
    ],
  },
];
```

With these routes, `/help/faq` shows the "Help" heading and links with "Questions and answers" below them. The links are **relative** (no leading slash), so they build on `/help`.

## Route matching order

The router takes the **first** matching route, so put specific paths before general ones and `**` **last**. `redirectTo` with an empty path needs `pathMatch: 'full'`.

```ts
{ path: '', redirectTo: 'home', pathMatch: 'full' }
```

## Common mistakes

**1. `href="/results"`** reloads the app. Use `routerLink`.

**2. Missing `<router-outlet>`**: the URL changes but nothing appears.

**3. Wildcard first**, which swallows every URL.

**4. Forgetting to import `RouterLink`**, so the link does nothing.

## Exam notes

Memorise: `Routes`, `provideRouter`, `router-outlet`, `routerLink`, `:param`, `**`, `Router.navigate`, `CanActivateFn`.

**Likely questions**

1. *What is `router-outlet`?* The placeholder where the matched component is rendered.
2. *How do you pass a value in a URL?* A path parameter such as `results/:city`.
3. *`snapshot` versus `paramMap` observable?* One-time value versus updates.
4. *What is a route guard?* A function that allows, blocks or redirects navigation.
5. *What is lazy loading?* Loading a route's code only when needed.
