---
title: "Event Handling and Modularization"
summary: "React events, passing arguments, ES module imports and exports, and the colour changer lab in plain JavaScript and React."
---

# Event Handling and Modularization

## The idea

**Event handling** runs your code when the user acts. **Modularization** splits code into small files, each with one job, that share only what they choose to export.

## Events in React

```jsx
<button onClick={handleClick}>Go</button>
```

| Point | HTML | React |
| --- | --- | --- |
| Name | `onclick` | `onClick` (camelCase) |
| Value | String of code | A function |
| Stop default | `preventDefault()` | `preventDefault()` (returning `false` does **not** work) |
| Event object | Native event | `SyntheticEvent`, a wrapper with the same interface |

React attaches its listeners at the **root container** and dispatches to your handlers (event delegation). Propagation works as in the DOM; use `onClickCapture` for the capture phase.

Common events: `onClick`, `onChange`, `onSubmit`, `onKeyDown`, `onMouseEnter`, `onFocus`, `onBlur`. In React, `onChange` on a text input fires on **every keystroke** (unlike the DOM `change` event).

```mermaid
sequenceDiagram
  participant U as User
  participant R as React
  participant H as Handler
  U->>R: click
  R->>H: call onClick(event)
  H->>R: setState(new value)
  R->>R: render and commit
  R-->>U: screen updates
```

### Passing arguments

```jsx
<button onClick={() => remove(id)}>x</button>   // correct: function that calls remove
<button onClick={remove(id)}>x</button>         // wrong: calls during render
```

### Using the event object

```jsx
// src/KeyDemo.jsx
import { useState } from "react";

export default function KeyDemo() {
  const [info, setInfo] = useState("Press a key or hover");
  return (
    <input
      aria-label="demo"
      placeholder={info}
      onKeyDown={(e) => setInfo(`Key: ${e.key}`)}
      onMouseEnter={() => setInfo("Pointer over the box")}
      onBlur={(e) => setInfo(`Left with value "${e.target.value}"`)}
    />
  );
}
```

**What appears:** the placeholder (visible while the box is empty) changes to "Pointer over the box" on hover and to "Key: Shift" and the like on key presses. `e.key` is the key, `e.target` is the element, and `e.target.value` its text.

## Modules (ES modules)

| | Named export | Default export |
| --- | --- | --- |
| Export | `export function add() {}` | `export default function App() {}` |
| Import | `import { add } from "./math.js"` | `import App from "./App.jsx"` |
| How many per file | Many | One |
| Name when importing | Must match (or use `as`) | Any name |

A module has its own scope, runs once, and is in strict mode. In a browser use `<script type="module">`, which is also deferred and must be served over HTTP, not opened as a `file://` path.

## Worked example: colour changer in plain HTML and JavaScript (Lab 5)

Inline CSS on the heading, external CSS for layout, external JavaScript split into functions.

```html
<!-- index.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Color Changer</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <h1 style="color: rebeccapurple">Color Changer</h1>
  <div class="bar">
    <button id="red">Red</button>
    <button id="blue">Blue</button>
    <button id="green">Green</button>
  </div>
  <script type="module" src="app.js"></script>
</body>
</html>
```

```css
/* styles.css */
body { font-family: sans-serif; text-align: center; transition: background-color 0.3s; }
h1 { color: black; }               /* overridden by the inline style */
.bar { display: flex; gap: 8px; justify-content: center; }
```

```js
// colors.js
function paint(color) {
  document.body.style.backgroundColor = color;
}
export function changeToRed() { paint("#ffcdd2"); }
export function changeToBlue() { paint("#bbdefb"); }
export function changeToGreen() { paint("#c8e6c9"); }
```

```js
// app.js
import { changeToRed, changeToBlue, changeToGreen } from "./colors.js";

document.getElementById("red").onclick = changeToRed;
document.getElementById("blue").onclick = changeToBlue;
document.getElementById("green").onclick = changeToGreen;
```

**What appears:** a purple heading (the inline style beats the external `h1 { color: black }`), three centred buttons. Clicking **Blue** fades the page background to light blue, and so on. `paint` is private to `colors.js` because it is not exported.

Why not `onclick="changeToRed()"` in the HTML? Functions inside a module are not global, so the attribute could not find them.

## Second example: the same app in React

```jsx
// src/themes.js
export const colors = {
  Red: "#ffcdd2",
  Blue: "#bbdefb",
  Green: "#c8e6c9",
};
```

```jsx
// src/ColorButton.jsx
export default function ColorButton({ name, onPick }) {
  return <button onClick={() => onPick(name)}>{name}</button>;
}
```

```jsx
// src/App.jsx
import { useState } from "react";
import ColorButton from "./ColorButton.jsx";
import { colors } from "./themes.js";

export default function App() {
  const [current, setCurrent] = useState(null);
  return (
    <div style={{ background: colors[current] ?? "white", minHeight: "100vh" }}>
      <h1 style={{ color: "rebeccapurple" }}>Color Changer</h1>
      {Object.keys(colors).map((name) => (
        <ColorButton key={name} name={name} onPick={setCurrent} />
      ))}
      <p>Current: {current ?? "none"}</p>
    </div>
  );
}
```

**What appears:** "Current: none" on white. Clicking **Green** turns the area light green and shows "Current: Green". Adding a colour means adding one line in `themes.js`.

## Propagation example

```jsx
<div onClick={() => console.log("card")}>
  <button onClick={(e) => { e.stopPropagation(); console.log("button"); }}>Delete</button>
</div>
```

Clicking the button logs only `button`. Without `stopPropagation` it logs `button` then `card`.

## How to split a React project

| Folder or file | Holds |
| --- | --- |
| `components/` | Reusable UI pieces |
| `pages/` | One component per route |
| `hooks/` | Custom hooks |
| `services/` or `api/` | Server calls |
| `utils/` | Pure helper functions |

One component per file, named like the component.

## Common mistakes

**1. Braces on a default import.** `import { App } from "./App.jsx"` gives `undefined` or an error if `App` is the default export.

**2. Missing file extension in browser modules.** `from "./colors"` fails in a plain browser; write `"./colors.js"`. Vite resolves it for you, plain browsers do not.

**3. Opening a module page from disk.** The browser blocks it. Serve the folder, for example `npx serve`.

**4. Returning `false` to stop a form reload** in React. Call `e.preventDefault()`.

## Exam notes

Memorise: camelCase events with function values; synthetic events; named versus default export; arrow wrapper for arguments.

**Likely questions**

1. *How do React events differ from HTML events?* camelCase names, function values, a synthetic event wrapper, delegation at the root.
2. *How do you pass a parameter to a handler?* `onClick={() => f(x)}`.
3. *Why modularise?* Reuse, readability, private scope and easier testing.
4. *Named versus default export?* Many named ones imported with braces; one default imported with any name.
5. *How do you prevent a page reload on submit?* `e.preventDefault()` in `onSubmit`.
