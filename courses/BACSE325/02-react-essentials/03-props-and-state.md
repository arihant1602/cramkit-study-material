---
title: "Props and State"
summary: "Passing data with props, holding changing data in state, immutable updates and lifting state up."
---

# Props and State

## The idea

- **Props** are the inputs a parent gives to a child, like function arguments.
- **State** is data a component remembers and can change, and changing it redraws the screen.

**Definitions.** *Props* are a read-only object passed to a component. *State* is data owned by a component instance that persists between renders and is updated through a setter.

| | Props | State |
| --- | --- | --- |
| Set by | Parent | The component itself |
| Can the component change it? | No (read only) | Yes, through the setter |
| Change causes re-render? | The parent re-renders the child | Yes |
| Like | Function parameters | Component memory |

## Props

```jsx
function Badge({ label, count = 0 }) {       // destructuring with a default
  return <span>{label}: {count}</span>;
}
<Badge label="Pending" count={3} />          // strings in quotes, other values in braces
```

Functions can be props too. That is how a child **talks back** to its parent.

## State

```jsx
const [tasks, setTasks] = useState([]);
```

`useState` returns the current value and a setter. Calling the setter **schedules** a new render; the variable you already hold does not change.

```jsx
const [n, setN] = useState(0);
function addThree() {
  setN(n + 1); setN(n + 1); setN(n + 1);              // n ends at 1
}
function addThreeProperly() {
  setN((c) => c + 1); setN((c) => c + 1); setN((c) => c + 1);  // n ends at 3
}
```

In the first version every call uses the same old `n`. An **updater function** receives the latest pending value. React **batches** these updates into one render.

## Immutability

Never modify state in place. React compares the old and new values with `Object.is`; the same array object means "nothing changed".

| Task | Wrong (mutates) | Right (new value) |
| --- | --- | --- |
| Add | `list.push(x)` | `[...list, x]` |
| Remove | `list.splice(i, 1)` | `list.filter((t) => t.id !== id)` |
| Change one item | `list[i].done = true` | `list.map((t) => t.id === id ? { ...t, done: true } : t)` |
| Sort | `list.sort()` | `[...list].sort()` |
| Change object field | `user.name = "A"` | `{ ...user, name: "A" }` |

## Lifting state up

If two components need the same data, keep it in their **closest common parent** and pass it down.

```mermaid
flowchart TD
  App["App: owns tasks state"] -->|"onAdd (function prop)"| TodoInput
  App -->|"items, onToggle, onDelete"| TodoList
  TodoList --> TodoItem
  TodoInput -.->|"calls onAdd(text)"| App
  TodoItem -.->|"calls onDelete(id)"| App
```

Data flows down; events flow up.

## Worked example: working to-do list (Lab 4, step 3)

```jsx
// src/App.jsx
import { useState } from "react";
import TodoInput from "./TodoInput.jsx";
import TodoList from "./TodoList.jsx";

export default function App() {
  const [tasks, setTasks] = useState([]);

  function addTask(text) {
    setTasks((prev) => [...prev, { id: crypto.randomUUID(), text, done: false }]);
  }
  function toggleTask(id) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }
  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const left = tasks.filter((t) => !t.done).length;   // derived, not state

  return (
    <main>
      <h1>To-Do List</h1>
      <TodoInput onAdd={addTask} />
      <p>{left} task(s) left</p>
      <TodoList items={tasks} onToggle={toggleTask} onDelete={deleteTask} />
    </main>
  );
}
```

```jsx
// src/TodoInput.jsx
import { useState } from "react";

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text.trim());
    setText("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input aria-label="New task" value={text} onChange={(e) => setText(e.target.value)} />
      <button>Add</button>
    </form>
  );
}
```

```jsx
// src/TodoList.jsx
import TodoItem from "./TodoItem.jsx";

export default function TodoList({ items, onToggle, onDelete }) {
  return (
    <ul>
      {items.map((t) => (
        <TodoItem key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}
```

```jsx
// src/TodoItem.jsx
export default function TodoItem({ task, onToggle, onDelete }) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
        {task.text}
      </label>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}
```

**What happens:** the page starts with "0 task(s) left". Typing "Read" and pressing Enter adds a row with a checkbox and a **Delete** button, clears the box and shows "1 task(s) left". Ticking the box changes the count to 0. **Delete** removes the row.

(`crypto.randomUUID` needs a secure context: `localhost` or HTTPS.)

## Second example: an object in state

```jsx
const [form, setForm] = useState({ name: "", email: "" });
setForm({ ...form, email: "a@b.com" });   // copy the rest, replace one field
```

The setter **replaces** the value; it does not merge like the class `this.setState`. Writing `setForm({ email })` would lose `name`.

## When to use state

Do not store what you can **calculate** from props or other state (`left` above). Duplicated state goes out of sync.

State belongs to a **position in the tree**: two `<Counter />` elements have independent state. Changing a component's `key` resets its state.

## Common mistakes

**1. Mutating then setting.**

```jsx
tasks.push(t); setTasks(tasks);   // same array, screen does not update
setTasks([...tasks, t]);          // correct
```

**2. Reading state right after setting it.** `setN(5); console.log(n);` prints the old value.

**3. Calling the handler during render.** `onClick={onDelete(id)}` runs while rendering. Write `onClick={() => onDelete(id)}`.

**4. Changing a prop.** `props.count++` is not allowed; ask the parent through a callback.

## Exam notes

Memorise: the props-versus-state table; updater functions; immutable array operations; lifting state up.

**Likely questions**

1. *Props versus state?* Props come from the parent and are read only; state is owned by the component, which can change it through the setter.
2. *Why not mutate state?* React detects change by reference, so mutation may not re-render and breaks old snapshots.
3. *How does a child send data to a parent?* By calling a function received as a prop.
4. *What is prop drilling?* Passing props through many layers that do not use them; Context or a state library can help.
5. *Is `setState` synchronous?* No. It schedules a render and updates are batched.
