---
title: "Consuming REST APIs with HttpClient"
summary: "REST basics, HttpClient, observables, error handling, interceptors and the weather dashboard lab."
---

# Consuming REST APIs with HttpClient

## The idea

The front end gets and saves data by sending HTTP requests to a server API, usually exchanging **JSON**. Angular's `HttpClient` does this.

**Definition.** A **REST** (Representational State Transfer) API exposes *resources* identified by URLs, manipulated with standard HTTP methods, where each request is stateless.

| Method | HttpClient call | Use |
| --- | --- | --- |
| GET | `http.get<T>(url)` | Read |
| POST | `http.post<T>(url, body)` | Create |
| PUT | `http.put<T>(url, body)` | Replace |
| PATCH | `http.patch<T>(url, body)` | Partial update |
| DELETE | `http.delete<T>(url)` | Remove |

## Setup

From Angular 21 `HttpClient` can be injected without any setup. In Angular 20 and older you must add `provideHttpClient()` to the providers, and you still call it to add features such as interceptors. Angular 22 uses the browser `fetch` API underneath by default.

## Observables

`HttpClient` methods return an RxJS **Observable**: a description of a stream of values.

- It is **lazy**: no request is sent until you `subscribe`.
- Each subscription sends a new request.
- `next` receives the data, `error` receives the failure.

```mermaid
sequenceDiagram
  participant C as Component
  participant S as WeatherService
  participant A as REST API
  C->>S: getWeather(city)
  S-->>C: Observable (nothing sent yet)
  C->>S: subscribe
  S->>A: GET geocoding
  A-->>S: latitude, longitude
  S->>A: GET forecast
  A-->>S: JSON
  S-->>C: next(data) or error
```

`http.get<User>()` only tells TypeScript what you expect; nothing checks the reply.

## Worked example: weather dashboard (Lab 9)

This uses the free **Open-Meteo** API, which needs no key: one call turns a city name into coordinates, a second gets the weather.

```ts
// src/app/weather.service.ts
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, switchMap } from 'rxjs';

interface Place { name: string; country: string; latitude: number; longitude: number; }
interface GeoReply { results?: Place[]; }
export interface Weather {
  current: { temperature_2m: number; relative_humidity_2m: number };
  daily: { time: string[]; temperature_2m_max: number[]; temperature_2m_min: number[] };
}

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private http = inject(HttpClient);

  getWeather(city: string): Observable<{ place: Place; weather: Weather }> {
    const geo = new HttpParams().set('name', city).set('count', 1);
    return this.http
      .get<GeoReply>('https://geocoding-api.open-meteo.com/v1/search', { params: geo })
      .pipe(
        map((reply) => {
          const place = reply.results?.[0];
          if (!place) throw new Error(`No city called "${city}"`);
          return place;
        }),
        switchMap((place) =>
          this.http
            .get<Weather>('https://api.open-meteo.com/v1/forecast', {
              params: {
                latitude: place.latitude,
                longitude: place.longitude,
                current: 'temperature_2m,relative_humidity_2m',
                daily: 'temperature_2m_max,temperature_2m_min',
                timezone: 'auto',
                forecast_days: 3,
              },
            })
            .pipe(map((weather) => ({ place, weather }))),
        ),
      );
  }
}
```

```ts
// src/app/results.ts
import { Component, inject, input, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { toObservable, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { Weather, WeatherService } from './weather.service';

interface View {
  loading?: boolean;
  error?: string;
  title?: string;
  weather?: Weather;
}

@Component({
  selector: 'app-results',
  imports: [RouterLink, DecimalPipe],
  template: `
    <a routerLink="/">New search</a>
    @if (view().loading) {
      <p>Loading...</p>
    } @else if (view().error) {
      <p role="alert">{{ view().error }}</p>
    } @else if (view().weather; as w) {
      <h2>{{ view().title }}</h2>
      <p>Temperature: {{ w.current.temperature_2m | number: '1.1-1' }} °C</p>
      <p>Humidity: {{ w.current.relative_humidity_2m }}%</p>
      <ul>
        @for (day of w.daily.time; track day) {
          <li>{{ day }}: {{ w.daily.temperature_2m_min[$index] }} to
              {{ w.daily.temperature_2m_max[$index] }} °C</li>
        }
      </ul>
    }
  `,
})
export class Results {
  city = input.required<string>();
  private service = inject(WeatherService);
  view = signal<View>({ loading: true });

  constructor() {
    toObservable(this.city)
      .pipe(
        switchMap((city) =>
          this.service.getWeather(city).pipe(
            map(({ place, weather }): View => ({ title: `${place.name}, ${place.country}`, weather })),
            catchError((e: Error) => of<View>({ error: e.message })),
            startWith<View>({ loading: true }),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe((v) => this.view.set(v));
  }
}
```

The `Home` component, routes and `App` are the ones from the Routing topic.

**What appears:** searching a city shows "Loading...", then a heading such as "Vellore, India", the temperature, humidity and three days of minimum and maximum values (numbers depend on the day). A nonsense name shows `No city called "qqqzzz"`. With the network off, an HTTP error message appears.

Why these choices:

- A **signal** holds the state, so the OnPush view refreshes when the reply arrives.
- **`switchMap`** cancels the previous request if the city changes, so old replies cannot overwrite new ones.
- **`catchError` is inside** `switchMap`, so one failure does not end the whole stream.
- **`takeUntilDestroyed`** unsubscribes when the component goes away.

## Other ways to consume an observable

```html
@if (user$ | async; as user) { <p>{{ user.name }}</p> }
```

The `async` pipe subscribes, refreshes the view and unsubscribes by itself (import `AsyncPipe`). `toSignal()` converts an observable to a signal.

## Interceptors

An interceptor sees every request, for example to add a token.

```ts
// src/app/auth.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = sessionStorage.getItem('token');
  return next(token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req);
};
// providers: [provideHttpClient(withInterceptors([authInterceptor]))]
```

Requests are immutable, hence `clone`. A real interceptor should add the token only for your own API's URLs.

## CORS

A browser blocks a page from reading replies from another origin unless that server sends `Access-Control-Allow-Origin`. The fix is on the **server** (or a dev proxy), not in Angular. API keys placed in front-end code are public.

## Common mistakes

**1. No `subscribe`**, so the POST is never sent: `this.http.post(url, body);`.

**2. Treating the return as data.** `const users = this.http.get(url);` is an observable.

**3. Plain field assigned in `subscribe`** in a zoneless OnPush component: the screen does not change. Use a signal.

**4. No error handler**, leaving "Loading..." forever.

## Exam notes

Memorise: REST methods; `HttpClient` calls; observable is lazy; `subscribe`, `pipe`, `map`, `catchError`, `switchMap`; interceptor purpose; CORS.

**Likely questions**

1. *What is REST?* An architectural style using resources, URLs and standard HTTP methods with stateless requests.
2. *Promise versus Observable?* A promise gives one value and starts at once; an observable is lazy, can give many values and can be cancelled.
3. *How are errors handled?* `catchError` or the `error` callback of `subscribe`.
4. *What is an interceptor?* A function that can inspect or modify every request and response.
5. *What is CORS?* A browser rule controlling cross-origin access, granted by server headers.
