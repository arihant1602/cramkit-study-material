---
title: "Hooks: useState and useEffect"
summary: "Rules of hooks, useState in depth, useEffect dependencies and cleanup, and data fetching."
---

# Hooks: useState and useEffect

## The idea

A **hook** is a special function, starting with `use`, that lets a function component use React features such as state.

- `useState` gives a component **memory**.
- `useEffect` lets it **synchronise with something outside React**: a timer, the network, the document title, a subscription.

## Rules of hooks

1. Call hooks only at the **top level**, not inside conditions, loops or nested functions.
2. Call them only from **React components or custom hooks**.

React identifies each hook by its **call order**, so the order must be the same on every render.

## `useState`

```jsx
const [value, setValue] = useState(initialValue);
```

- `initialValue` is used only on the first render. For costly setup pass a function: `useState(() => loadFromDisk())`.
- `setValue(next)` or `setValue(prev => next)` schedules a render.
- If the new value is identical (`Object.is`) to the current one, React can skip the re-render.

## `useEffect`

```jsx
useEffect(() => {
  // setup: start something
  return () => {
    // cleanup: stop it (optional)
  };
}, [dependencies]);
```

An effect runs **after** React has updated the DOM.

| Second argument | Setup runs after |
| --- | --- |
| Omitted | **Every** render |
| `[]` | The **mount** only |
| `[a, b]` | Mount, and whenever `a` or `b` changed |

**Cleanup** runs before the effect runs again (with the old values) and when the component is removed.

```mermaid
stateDiagram-v2
  [*] --> Mounted: first render and commit
  Mounted --> Running: run setup
  Running --> Cleaning: dependency changed
  Cleaning --> Running: run setup with new values
  Running --> Unmounting: component removed
  Unmounting --> [*]: run cleanup
```

In development, `StrictMode` runs setup, cleanup, then setup once more on mount. If your effect logs twice, that is why; a correct cleanup makes it harmless.

**Dependencies** must include every prop, state value and component-level variable or function the effect reads. The `react-hooks/exhaustive-deps` lint rule checks this.

## Worked example: a clock with cleanup

```jsx
// src/Clock.jsx
import { useEffect, useState } from "react";

export default function Clock() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    document.title = `${seconds}s elapsed`;
  }, [seconds]);

  return <p>Elapsed: {seconds}s</p>;
}
```

**What appears:** "Elapsed: 0s", increasing by one each second, with the tab title matching.

The updater `s => s + 1` means the interval does not need `seconds` as a dependency. With `setSeconds(seconds + 1)` and `[]`, the callback would keep seeing `0` (a **stale closure**) and the display would stick at 1.

## Student registration form (Lab 6, hooks part)

```jsx
// src/Register.jsx
import { useEffect, useState } from "react";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [welcome, setWelcome] = useState("");
  const [submitted, setSubmitted] = useState([]);

  useEffect(() => {
    setWelcome("Welcome! Please register.");   // runs after the form appears
  }, []);

  useEffect(() => {
    if (submitted.length > 0) console.log("Submissions:", submitted);
  }, [submitted]);

  function handleSubmit(e) {
    e.preventDefault();
    if (name.trim().length < 2) return setError("Name is too short");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Invalid email");
    setError("");
    setSubmitted((list) => [...list, { name: name.trim(), email }]);
    setName("");
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <p>{welcome}</p>
      <input aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button>Register</button>
      {error && <p role="alert">{error}</p>}
      <p>Registered: {submitted.length}</p>
    </form>
  );
}
```

**What happens:** the welcome line and "Registered: 0" appear. An empty submit shows "Name is too short". A valid entry clears the boxes, raises the count to 1 and logs the array in the console.

The welcome message is set in an effect because the lab asks for it; a fixed message could simply be written in the JSX.

## Fetching data

```jsx
// src/User.jsx
import { useEffect, useState } from "react";

export default function User({ id }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setUser(null);
    setError("");

    async function load() {
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setUser(await res.json());
      } catch (e) {
        if (e.name !== "AbortError") setError(e.message);
      }
    }
    load();

    return () => controller.abort();
  }, [id]);

  if (error) return <p>Error: {error}</p>;
  if (!user) return <p>Loading...</p>;
  return <p>{user.name}</p>;
}
```

**What appears:** "Loading..." then the user's name, or an error message. When `id` changes, the old request is **aborted**, so a slow earlier reply cannot overwrite a newer one.

The effect function itself cannot be `async`, because it must return either nothing or a cleanup function, not a promise.

## You may not need an effect

- Value computed from props or state: calculate it during render.
- Reaction to a user action: put it in the event handler.

## Common mistakes

**1. Infinite loop.**

```jsx
useEffect(() => { setCount(count + 1); });          // no array: renders forever
useEffect(() => { document.title = count; }, [count]); // synchronise instead
```

**2. Missing dependency**, so the effect uses old values.

**3. No cleanup** for intervals and listeners, which pile up and leak memory.

**4. Object or function dependencies** created during render are new every time, so the effect always re-runs. Create them inside the effect.

**5. Hook inside `if`.** Put the condition inside the hook instead.

## Exam notes

Memorise: the two rules of hooks; the three forms of the dependency argument; when cleanup runs.

**Likely questions**

1. *What is a hook?* A function that lets function components use state and other React features.
2. *`useEffect` with `[]`, without it, and with values?* Mount only; every render; mount plus changes.
3. *What is the cleanup function for?* To stop timers, subscriptions or requests before re-running and on unmount.
4. *Why does my effect run twice in development?* `StrictMode` checks that cleanup works.
5. *Why use an updater such as `setX(prev => prev + 1)`?* To compute from the latest value and avoid stale closures.
