---
title: "React: Architecture and Setup"
summary: "Declarative component-based UI, the virtual DOM, reconciliation, one-way data flow and creating a project with Vite."
---

# React: Architecture and Setup

## The idea

With plain DOM code you write the *steps*: find the list, create an item, append it, update the counter. With React you write **what the screen should look like for the current data**, and React works out the DOM changes. When the data changes, you do not edit the page; you let React redraw it.

**Definition.** React is an open-source JavaScript **library** for building user interfaces out of reusable **components**. It is a view library, not a full framework: routing and data fetching come from separate packages or frameworks built on it.

These notes use **React 19** (function components and hooks). Almost all of the component code also works in React 18; the main exception is form actions, which are new in 19.

## Key concepts

| Concept | Meaning |
| --- | --- |
| Component | A function that returns a description of UI |
| Declarative | You describe the result, not the DOM steps |
| Element | A plain object describing what to show |
| Virtual DOM | The in-memory tree of elements |
| Reconciliation | Comparing the new tree with the previous one to find changes |
| Fiber | React's internal engine that can split rendering into units of work |
| One-way data flow | Data goes down from parent to child through props |

## Architecture: from data to pixels

```mermaid
flowchart LR
  S["State or props change"] --> R["Render: call components"]
  R --> V["New element tree"]
  V --> D["Reconcile: diff with previous tree"]
  D --> C["Commit: apply minimal DOM changes"]
  C --> E["Run effects"]
  E --> B["Browser shows the result"]
```

(An ordinary `useEffect` usually runs after the browser has painted.)

1. **Trigger:** first mount, or a state update.
2. **Render:** React calls your component functions. This step must be **pure**: no DOM edits, no network calls.
3. **Commit:** React changes only the DOM nodes that differ.

**Diffing rules (simplified):** elements of a different type replace the whole subtree; elements of the same type keep the DOM node and update changed attributes; children in lists are matched by their `key`.

### Component tree of a to-do app

```mermaid
flowchart TD
  App --> TodoInput
  App --> TodoList
  TodoList --> I1["TodoItem"]
  TodoList --> I2["TodoItem"]
```

## Setup with Vite

**Vite** is the usual build tool for a React app that is not using a framework. **Create React App is deprecated** (the React team announced this in February 2025); do not start new projects with it. For full applications the React documentation also recommends frameworks such as Next.js or React Router in framework mode.

You need a current Node.js (see the Vite documentation for the minimum version).

```bash
npm create vite@latest todo-app -- --template react
cd todo-app
npm install
npm run dev
```

The dev server prints a local address, normally `http://localhost:5173`. Depending on the version, the create command may ask extra questions.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot module replacement |
| `npm run build` | Optimised static files in `dist/` |
| `npm run preview` | Serves the built files locally |

### Project layout

```text
todo-app/
  index.html          the single HTML page, contains <div id="root">
  package.json        dependencies and scripts
  vite.config.js      Vite configuration
  src/
    main.jsx          entry point: mounts React
    App.jsx           root component
    index.css         global styles
  public/             files copied as they are
```

## Worked example: the smallest app (Lab 4, step 1)

```jsx
// src/main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

```jsx
// src/App.jsx
export default function App() {
  const year = new Date().getFullYear();
  return (
    <main>
      <h1>To-Do List</h1>
      <input placeholder="New task" />
      <button>Add</button>
      <footer>Made in {year}</footer>
    </main>
  );
}
```

**What appears:** a heading "To-Do List", an empty text box with the hint "New task", an **Add** button and the current year. The button does nothing yet.

- `createRoot` is the React 18+ API. The old `ReactDOM.render` was removed in React 19.
- `StrictMode` adds development-only checks, such as calling components twice and running effects, then their cleanup, then effects again, to expose impure code. It has no effect in production.

## Second example: the same idea, imperative and declarative

```js
// imperative DOM code: you manage each change
let count = 0;
button.onclick = () => { count++; label.textContent = `Count: ${count}`; };
```

```jsx
// src/Counter.jsx
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}
```

In React there is no `textContent` line: the text is derived from `count`.

## Single-page applications

A plain React app is a **single-page application (SPA)**: the server sends one HTML file and JavaScript draws every "page".

| | Multi-page site | SPA |
| --- | --- | --- |
| Navigation | Full reload from server | Screen redrawn in the browser |
| First load | Usually fast | Must download JavaScript first |
| Later navigation | Slower | Fast |
| Search engines | Easy | May need server rendering |

## Common mistakes

**1. Lowercase component names.**

```jsx
function card() { return <p>Hi</p>; }   // <card /> is treated as an unknown HTML tag
function Card() { return <p>Hi</p>; }   // <Card /> is your component
```

**2. Editing the DOM yourself** inside a component with `document.getElementById`. React may overwrite it. Change state instead.

**3. Using old tutorials**: `create-react-app`, `ReactDOM.render` and class-only patterns are out of date.

**4. Thinking the virtual DOM is always faster** than hand-written DOM code. Its value is that you get reasonably efficient updates while writing declarative code.

## Exam notes

Memorise: library versus framework; component; virtual DOM; reconciliation; render and commit phases; one-way data flow; the Vite commands.

**Likely questions**

1. *What is React?* A JavaScript library for building component-based user interfaces.
2. *Explain the virtual DOM.* A lightweight tree describing the UI; React diffs the new tree against the old and updates only what changed.
3. *What is reconciliation?* The process of comparing element trees to decide the DOM updates.
4. *What does `StrictMode` do?* Extra development checks such as double invocation; nothing in production.
5. *What is an SPA?* An app that loads one page and updates it with JavaScript.
