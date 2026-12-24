---
title: "Styling in React"
summary: "Inline style objects, external stylesheets, CSS Modules and styled-components, and when to use each."
---

# Styling in React

## The idea

React components end up as ordinary HTML, so ordinary CSS works. You choose **where to write it**.

| Method | Where the CSS lives | Class names clash? | Hover and media queries |
| --- | --- | --- | --- |
| Inline `style` | Object in JSX | Not applicable | **No** |
| External stylesheet | `.css` file | Yes, global | Yes |
| CSS Modules | `.module.css` file | No, scoped | Yes |
| styled-components (library) | Template string in JS | No | Yes |

The syllabus names **inline and external CSS**; the other two are common extensions that Lab 4 allows.

```mermaid
flowchart TD
  Q{"What do you need?"} -->|"value computed from state"| I["inline style"]
  Q -->|"page-wide look, reset, fonts"| E["external stylesheet"]
  Q -->|"styles private to one component"| M["CSS Modules or styled-components"]
```

## Inline styles

`style` takes a **JavaScript object**, not a string.

```jsx
const box = { backgroundColor: "#eef", padding: 12, borderRadius: 8 };
<div style={box}>A</div>
<div style={{ color: isError ? "crimson" : "black" }}>B</div>
```

- Property names are camelCase: `background-color` becomes `backgroundColor`.
- A plain number means pixels for most properties (`padding: 12`), but stays unitless for ones like `lineHeight`, `zIndex`, `flex`, `opacity`.
- The double braces are not special syntax: outer braces mean "JavaScript", inner braces are an object.

## External stylesheets

```css
/* src/App.css */
.task-list { list-style: none; padding: 0; }
.task { display: flex; gap: 8px; padding: 6px; }
.task.done span { text-decoration: line-through; color: gray; }
.task button:hover { background: #fdd; }
```

```jsx
import "./App.css";
<li className={done ? "task done" : "task"}>Read</li>
```

Vite bundles imported CSS. It is **global**: the class applies in every component once loaded.

## CSS Modules

Name the file `*.module.css` and import it as an object. Vite generates unique class names.

```css
/* src/Button.module.css */
.primary { background: #1565c0; color: white; }
.primary:hover { background: #0d47a1; }
```

```jsx
// src/Button.jsx
import styles from "./Button.module.css";

export default function Button({ children }) {
  return <button className={styles.primary}>{children}</button>;
}
```

The real class in the page looks like `_primary_x1y2z` (the exact form depends on the tool).

## styled-components

A third-party library (`npm install styled-components`) that creates a component with its styles attached.

```jsx
// src/Fancy.jsx
import styled from "styled-components";

const Title = styled.h2`
  color: ${(props) => (props.$alert ? "crimson" : "teal")};
  &:hover { text-decoration: underline; }
`;

export default function Fancy() {
  return <Title $alert>Due today</Title>;
}
```

The `$` prefix marks a *transient prop* that is used for styling and not passed to the DOM.

## Worked example: a polished to-do item (Lab 4, step 4)

```css
/* src/TodoItem.css */
.row { display: flex; align-items: center; gap: 8px; padding: 6px 10px; border-bottom: 1px solid #ddd; }
.row.done .text { text-decoration: line-through; color: #888; }
.text { flex: 1; }
.del { border: 0; background: #c62828; color: white; border-radius: 4px; padding: 4px 10px; }
.del:hover { background: #8e0000; }
```

```jsx
// src/TodoItem.jsx
import "./TodoItem.css";

export default function TodoItem({ task, onToggle, onDelete }) {
  return (
    <li className={`row ${task.done ? "done" : ""}`}>
      <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
      <span className="text">{task.text}</span>
      <button className="del" onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}
```

```jsx
// src/App.jsx
import { useState } from "react";
import TodoItem from "./TodoItem.jsx";

export default function App() {
  const [task, setTask] = useState({ id: 1, text: "Revise React", done: false });
  return (
    <ul style={{ maxWidth: 360, margin: "20px auto", padding: 0 }}>
      <TodoItem
        task={task}
        onToggle={() => setTask({ ...task, done: !task.done })}
        onDelete={() => setTask({ ...task, text: "(deleted)" })}
      />
    </ul>
  );
}
```

**What appears:** a centred row with a checkbox, the text and a red **Delete** button that darkens on hover. Ticking the box strikes the text through and turns it grey.

### Styles driven by state: a theme switch

```jsx
// src/Theme.jsx
import { useState } from "react";

const themes = {
  light: { background: "#ffffff", color: "#222222" },
  dark: { background: "#222222", color: "#eeeeee" },
};

export default function Theme() {
  const [mode, setMode] = useState("light");
  return (
    <div style={{ ...themes[mode], padding: 16 }}>
      <p>Current theme: {mode}</p>
      <button onClick={() => setMode(mode === "light" ? "dark" : "light")}>Toggle theme</button>
    </div>
  );
}
```

**What appears:** dark text on white with "Current theme: light". Clicking the button swaps to light text on a near-black panel. The spread `...themes[mode]` copies the two colour properties into the style object, then `padding` is added.

For many themed components, define **CSS variables** (`--bg`, `--fg`) in an external stylesheet and switch a class on the root element; hover rules then keep working.

## Which wins?

An inline style beats a stylesheet rule (unless the rule uses `!important`).

```jsx
<h1 className="title" style={{ color: "green" }}>Hello</h1>
```

With `.title { color: red; }` the heading is **green**.

## Common mistakes

**1. String styles.**

```jsx
<p style="color: red">x</p>          // error: style must be an object
<p style={{ color: "red" }}>x</p>    // correct
```

**2. `class` instead of `className`.** React warns in development.

**3. CSS property names in objects.** `{ "font-size": 12 }` is wrong; use `fontSize`.

**4. Pseudo-classes inline.** `style={{ ":hover": {} }}` does nothing. Use a stylesheet.

**5. Importing a module file but using a plain string.** With CSS Modules `className="primary"` does not match; use `styles.primary`.

## Exam notes

Memorise: inline style syntax; external import; differences in scope and features; `className`.

**Likely questions**

1. *How is inline styling written in React?* `style={{ camelCaseProperty: value }}`.
2. *Two limits of inline styles?* No pseudo-classes and no media queries.
3. *What problem do CSS Modules solve?* Global class name collisions.
4. *How do you apply a class conditionally?* With a ternary or template string in `className`.
5. *Inline or external: which has priority?* Inline, unless `!important` is used.
