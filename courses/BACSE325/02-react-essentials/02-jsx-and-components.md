---
title: "JSX and Components"
summary: "JSX syntax rules, expressions, conditional and list rendering with keys, function and class components, composition."
---

# JSX and Components

## The idea

**JSX** (JavaScript XML) lets you write HTML-like markup inside JavaScript. A **component** is a function that returns such markup, so you can build your own tags and reuse them.

**Definition.** JSX is a syntax extension to JavaScript. A build tool compiles it to function calls that create React elements.

```jsx
const a = <h1 className="big">Hi</h1>;
// compiles (with the modern transform) to roughly:
// jsx("h1", { className: "big", children: "Hi" })
```

Because of the modern transform you do not need `import React from "react"` just to use JSX.

## JSX rules

| Rule | HTML habit | JSX |
| --- | --- | --- |
| Return one root | Two siblings | Wrap in an element or an empty-tag fragment (`<>` and `</>`) |
| Close every tag | `<br>`, `<img>` | `<br />`, `<img />` |
| Class attribute | `class` | `className` |
| Label attribute | `for` | `htmlFor` |
| Events | `onclick="f()"` | `onClick={f}` |
| Inline style | `style="color:red"` | `style={{ color: "red" }}` |
| Attribute names | `tabindex`, `maxlength` | `tabIndex`, `maxLength` (`data-*` and `aria-*` stay as they are) |
| Comments | `<!-- -->` | `{/* */}` |

**Braces `{}`** embed a JavaScript **expression**: variables, calls, arithmetic, ternaries. Statements such as `if` and `for` are not expressions and cannot go inside.

| Value inside braces | Rendered |
| --- | --- |
| String, number | Shown as text |
| `true`, `false`, `null`, `undefined` | Nothing |
| Array of elements | Each element |
| Plain object | **Error** |

JSX escapes text automatically, so user input cannot inject HTML. (`dangerouslySetInnerHTML` bypasses this; avoid it.)

## Components

```jsx
function Welcome() {
  return <h2>Welcome</h2>;
}
```

The name must start with a capital letter. Components are **composed**: one component renders others.

| | Function component | Class component |
| --- | --- | --- |
| Form | Function returning JSX | `class X extends React.Component` with `render()` |
| State | `useState` hook | `this.state`, `this.setState` |
| Side effects | `useEffect` | `componentDidMount` and friends |
| Status | Recommended | Older; still supported |

```mermaid
flowchart TD
  App --> Header
  App --> TodoList
  TodoList --> A["TodoItem (key=1)"]
  TodoList --> B["TodoItem (key=2)"]
```

### A class component for comparison

You will meet class components in older code and exam questions.

```jsx
// src/Greeting.jsx
import { Component } from "react";

export default class Greeting extends Component {
  state = { likes: 0 };

  render() {
    return (
      <button onClick={() => this.setState({ likes: this.state.likes + 1 })}>
        {this.props.name}: {this.state.likes}
      </button>
    );
  }
}
```

`<Greeting name="Asha" />` shows "Asha: 0", and each click raises the number. Props arrive as `this.props`, and state lives in `this.state`.

## Conditional rendering

```jsx
function Status({ done, count }) {
  if (count === 0) return <p>Nothing to do</p>;   // early return
  return (
    <p>
      {done ? "Finished" : "In progress"}
      {count > 5 && <strong> Busy day!</strong>}
    </p>
  );
}
```

## Lists and keys

Use `map` to turn an array into elements. Each needs a **key**: a string or number that is unique among siblings and **stable** across renders. React uses it to tell which item moved, was added or removed.

## Worked example: splitting the to-do UI (Lab 4, step 2)

```jsx
// src/App.jsx
import TodoInput from "./TodoInput.jsx";
import TodoList from "./TodoList.jsx";

const sample = [
  { id: 1, text: "Read notes", done: true },
  { id: 2, text: "Solve lab", done: false },
];

export default function App() {
  return (
    <>
      <h1>To-Do List ({sample.length})</h1>
      <TodoInput />
      <TodoList items={sample} />
    </>
  );
}
```

```jsx
// src/TodoInput.jsx
export default function TodoInput() {
  return (
    <div>
      <label htmlFor="task">Task</label>
      <input id="task" />
      <button type="button">Add</button>
    </div>
  );
}
```

```jsx
// src/TodoList.jsx
import TodoItem from "./TodoItem.jsx";

export default function TodoList({ items }) {
  if (items.length === 0) return <p>No tasks yet.</p>;
  return (
    <ul>
      {items.map((t) => (
        <TodoItem key={t.id} text={t.text} done={t.done} />
      ))}
    </ul>
  );
}
```

```jsx
// src/TodoItem.jsx
export default function TodoItem({ text, done }) {
  return (
    <li style={{ textDecoration: done ? "line-through" : "none" }}>
      {done ? "✔ " : ""}{text}
    </li>
  );
}
```

**What appears:** heading "To-Do List (2)", a labelled input with **Add**, then a bullet list: "✔ Read notes" struck through, and "Solve lab" normal.

## Second example: passing markup with `children`

```jsx
// src/Card.jsx
export default function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
// Usage:
// <Card title="Today"><p>Two tasks</p></Card>
```

Whatever is written between `<Card>` and `</Card>` arrives as the `children` prop. This is **composition**, which React prefers over inheritance.

## Common mistakes

**1. Two roots.**

```jsx
return (<h1>A</h1><p>B</p>);        // syntax error
return (<><h1>A</h1><p>B</p></>);   // fine
```

**2. `&&` with zero.** `{items.length && <List />}` prints `0` when empty. Write `{items.length > 0 && <List />}`.

**3. Index or random keys.** `key={Math.random()}` remakes every item on each render. An index as key mixes up item state when the list is reordered or an item is removed from the middle. Use an id from the data.

**4. Newline after `return`.**

```jsx
return          // returns undefined because of automatic semicolon insertion
  <p>Hi</p>;
return (        // correct
  <p>Hi</p>
);
```

**5. Defining a component inside another component.** It is a new type on every render, so its state is reset. Define components at the top level.

## Exam notes

Memorise: what JSX compiles to; `className`, `htmlFor`, `{}`; fragments; keys; capitalised names; function versus class components.

**Likely questions**

1. *What is JSX?* An HTML-like syntax in JavaScript that compiles to element-creating calls.
2. *Why are keys needed?* To identify list items across renders so updates are correct and efficient.
3. *What is a fragment?* A wrapper that groups children without adding a DOM node.
4. *How do you render conditionally?* `if` with early return, the ternary operator, or `&&`.
5. *Can a browser run JSX directly?* No, it must be compiled first.
