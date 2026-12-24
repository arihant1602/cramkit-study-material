---
title: "Client-Side Form Programming in React"
summary: "Controlled and uncontrolled inputs, handling every control type, validation, submission and React 19 form actions."
---

# Client-Side Form Programming in React

## The idea

In plain HTML the input box itself holds its value. In React you usually let **state** hold it, so your code always knows what is typed and can validate, format or clear it.

| | Controlled | Uncontrolled |
| --- | --- | --- |
| Value lives in | React state | The DOM |
| Set up | `value` + `onChange` | `defaultValue` + `ref` or `FormData` |
| Live validation | Easy | Harder |
| Code | More | Less |
| Use when | Value drives the UI | Simple submit-only forms |

## The controlled loop

```mermaid
sequenceDiagram
  participant U as User
  participant I as input
  participant S as State
  U->>I: types a letter
  I->>S: onChange sets state
  S->>I: re-render with value from state
  I-->>U: letter appears
```

## Each control type

| Control | Value prop | Read in `onChange` |
| --- | --- | --- |
| Text, email, password, number | `value` | `e.target.value` (a **string**) |
| `textarea` | `value` | `e.target.value` |
| `select` | `value` on `select` | `e.target.value` |
| Checkbox | `checked` | `e.target.checked` |
| Radio | `checked={x === "a"}` | `e.target.value` |
| File | cannot be controlled | `e.target.files` |

One handler can serve many fields by using `name`:

```jsx
function change(e) {
  const { name, type, value, checked } = e.target;
  setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
}
```

`[name]` is a computed property name.

## Worked example: registration with validation

```jsx
// src/App.jsx
import { useState } from "react";

const empty = { name: "", email: "", branch: "", year: "1", agree: false };

function validate(f) {
  const errors = {};
  if (f.name.trim().length < 2) errors.name = "Enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) errors.email = "Enter a valid email";
  if (!f.branch) errors.branch = "Choose a branch";
  if (!f.agree) errors.agree = "You must agree";
  return errors;
}

export default function App() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);

  function change(e) {
    const { name, type, value, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }

  function submit(e) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setDone(form);
    setForm(empty);
  }

  return (
    <form onSubmit={submit} noValidate>
      <input name="name" placeholder="Name" value={form.name} onChange={change} />
      {errors.name && <small>{errors.name}</small>}

      <input name="email" placeholder="Email" value={form.email} onChange={change} />
      {errors.email && <small>{errors.email}</small>}

      <select name="branch" value={form.branch} onChange={change}>
        <option value="">Branch</option>
        <option value="CSE">CSE</option>
        <option value="ECE">ECE</option>
      </select>
      {errors.branch && <small>{errors.branch}</small>}

      {["1", "2"].map((y) => (
        <label key={y}>
          <input type="radio" name="year" value={y} checked={form.year === y} onChange={change} />
          Year {y}
        </label>
      ))}

      <label>
        <input type="checkbox" name="agree" checked={form.agree} onChange={change} /> I agree
      </label>
      {errors.agree && <small>{errors.agree}</small>}

      <button>Register</button>
      {done && <p>Registered {done.name} ({done.branch}, year {done.year})</p>}
    </form>
  );
}
```

**What happens:** submitting the empty form shows four messages: "Enter your name", "Enter a valid email", "Choose a branch", "You must agree". With valid data it shows, for example, "Registered Asha (CSE, year 1)" and resets the fields.

The `errors` object is rebuilt on every submit, so fixed fields lose their messages.

## Second example: uncontrolled with `FormData`

```jsx
// src/Search.jsx
export default function Search({ onSearch }) {
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    onSearch(data.get("q"));
  }
  return (
    <form onSubmit={submit}>
      <input name="q" defaultValue="react" />
      <button>Search</button>
    </form>
  );
}
```

No state is needed. Controls need a `name` to appear in `FormData`.

## React 19: form actions

React 19 also lets you pass a function to `action`. It receives the `FormData`; React resets the uncontrolled fields when the action finishes without throwing (even if it returned a message such as "Invalid email").

```jsx
// src/Subscribe.jsx
import { useActionState } from "react";

async function subscribe(previous, formData) {
  const email = formData.get("email");
  if (!email.includes("@")) return "Invalid email";
  return `Subscribed ${email}`;
}

export default function Subscribe() {
  const [message, formAction, pending] = useActionState(subscribe, "");
  return (
    <form action={formAction}>
      <input name="email" />
      <button disabled={pending}>Join</button>
      <p>{message}</p>
    </form>
  );
}
```

The `onSubmit` pattern is still valid and is what most exam answers expect.

## File inputs and validating while typing

```jsx
// src/Upload.jsx
import { useState } from "react";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [touched, setTouched] = useState(false);
  const [title, setTitle] = useState("");
  const titleError = title.length < 3 ? "At least 3 characters" : "";

  return (
    <div>
      <input aria-label="Title" value={title}
             onChange={(e) => setTitle(e.target.value)} onBlur={() => setTouched(true)} />
      {touched && titleError && <small>{titleError}</small>}
      <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0] ?? null)} />
      {file && <p>{file.name}: {Math.ceil(file.size / 1024)} KB</p>}
    </div>
  );
}
```

**What appears:** nothing is flagged until the title box is left (so users are not scolded mid-word); after that the message follows the text. Choosing a picture shows its name and size.

`titleError` is **derived** from state during render, so it can never be out of date. A file input's value cannot be set by code for security reasons, so it is uncontrolled.

## Sending to a server

```js
const res = await fetch("/api/students", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(form),
});
if (!res.ok) throw new Error(`HTTP ${res.status}`);
```

The server must **validate again**; client checks only help honest users.

## Common mistakes

**1. `value` without `onChange`.** The box is read only and React warns. Use `defaultValue` if you do not want control.

**2. Switching from uncontrolled to controlled.** `value={user.name}` while `user.name` is `undefined` triggers a warning. Start with `""`.

**3. `e.target.value` for a checkbox.** It gives `"on"`; use `checked`.

**4. Forgetting `preventDefault()`**: the page reloads and state is lost.

**5. Numbers kept as strings.** `"2" + 1` is `"21"`; convert with `Number()` before arithmetic.

## Exam notes

Memorise: controlled versus uncontrolled; `value`/`onChange`; `checked` for checkbox; `preventDefault`; computed property name pattern.

**Likely questions**

1. *What is a controlled component?* A form element whose value is held in state and updated by `onChange`.
2. *How do you handle many inputs with one function?* Use `name` as a computed key.
3. *When use `defaultValue`?* For uncontrolled inputs needing an initial value.
4. *Why `noValidate`?* To replace browser bubbles with your own messages.
5. *Is client validation sufficient?* No.
