---
title: "React Routing"
summary: "Client-side routing with React Router: routes, links, URL parameters, nested layouts, navigation and 404 pages."
---

# React Routing

## The idea

A single-page app has one HTML file, but users still expect different addresses, a working Back button and shareable links. A **router** reads the URL and shows the matching component **without reloading the page**, using the browser History API.

## Versions

The React Router v6 style (`Routes`, `Route` with an `element` prop) still works in v7 and v8. What changed is the package:

| Version | Import from |
| --- | --- |
| v6 | `react-router-dom` |
| v7 | `react-router` (`react-router-dom` still re-exports it) |
| v8 | `react-router` (`react-router-dom` removed) |

These notes use:

```bash
npm install react-router
```

Version 8 needs React 19.2.7 or later and Node.js 22.22 or later. In a v6 project change only the import path to `react-router-dom`. The old v5 `<Switch>` and `component={...}` no longer exist.

## Building blocks

| Item | Purpose |
| --- | --- |
| `BrowserRouter` | Provides routing using real URLs |
| `Routes`, `Route` | Map a path to an element; the best match wins |
| `Link` | Navigate without reload |
| `NavLink` | Link that knows when it is active (gets class `active`) |
| `useParams` | Read `:id` parts of the URL |
| `useNavigate` | Navigate from code |
| `useSearchParams` | Read and write the query string |
| `Outlet` | Where a nested child route is shown |

```mermaid
flowchart TD
  U["URL changes"] --> R["BrowserRouter"]
  R --> M{"Which path matches?"}
  M -->|"/"| H["Home"]
  M -->|"/students"| L["StudentList"]
  M -->|"/students/:id"| D["StudentDetail"]
  M -->|"/register"| F["Register"]
  M -->|"anything else (*)"| N["NotFound"]
```

## Worked example: student portal (Lab 6)

```jsx
// src/main.jsx
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
```

```jsx
// src/App.jsx
import { useState } from "react";
import { Routes, Route } from "react-router";
import Layout from "./Layout.jsx";
import Home from "./Home.jsx";
import StudentList from "./StudentList.jsx";
import StudentDetail from "./StudentDetail.jsx";
import Register from "./Register.jsx";

export default function App() {
  const [students, setStudents] = useState([{ id: "1", name: "Asha", email: "asha@vit.ac.in" }]);

  function addStudent(s) {
    setStudents((list) => [...list, { ...s, id: String(list.length + 1) }]);
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="students" element={<StudentList students={students} />} />
        <Route path="students/:id" element={<StudentDetail students={students} />} />
        <Route path="register" element={<Register onRegister={addStudent} />} />
        <Route path="*" element={<p>Page not found</p>} />
      </Route>
    </Routes>
  );
}
```

```jsx
// src/Layout.jsx
import { NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <>
      <nav style={{ display: "flex", gap: 12 }}>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/students">Student List</NavLink>
        <NavLink to="/register">Register Student</NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  );
}
```

```jsx
// src/Home.jsx
export default function Home() {
  return <h1>Student Portal</h1>;
}
```

```jsx
// src/StudentList.jsx
import { Link } from "react-router";

export default function StudentList({ students }) {
  return (
    <ul>
      {students.map((s) => (
        <li key={s.id}>
          <Link to={`/students/${s.id}`}>{s.name}</Link>
        </li>
      ))}
    </ul>
  );
}
```

```jsx
// src/StudentDetail.jsx
import { useParams } from "react-router";

export default function StudentDetail({ students }) {
  const { id } = useParams();                 // always a string
  const student = students.find((s) => s.id === id);
  if (!student) return <p>No such student</p>;
  return <p>{student.name}: {student.email}</p>;
}
```

```jsx
// src/Register.jsx
import { useState } from "react";
import { useNavigate } from "react-router";

export default function Register({ onRegister }) {
  const [form, setForm] = useState({ name: "", email: "" });
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function submit(e) {
    e.preventDefault();
    onRegister(form);
    navigate("/students");
  }

  return (
    <form onSubmit={submit}>
      <input name="name" aria-label="Name" value={form.name} onChange={change} required />
      <input name="email" aria-label="Email" type="email" value={form.email} onChange={change} required />
      <button>Submit</button>
    </form>
  );
}
```

**What happens:** `/` shows "Student Portal" under three links, with **Home** active. **Student List** changes the address to `/students` with no reload and lists "Asha"; clicking the name shows her email at `/students/1`. Submitting the form adds the student and jumps to the list. `/abc` shows "Page not found".

The list lives in `App`, above the routes, so it survives navigation. A page refresh still loses it, since it is only in memory.

## Nested routes and query strings

A route without a `path` (the `Layout` route) wraps its children; they appear at `<Outlet />`.

```jsx
const [params, setParams] = useSearchParams();   // /students?q=as
const q = params.get("q") ?? "";
setParams({ q: "ra" });
```

## Protected routes

Send users away from a page they may not see by rendering `Navigate` instead of the content.

```jsx
// src/RequireLogin.jsx
import { Navigate, useLocation } from "react-router";

export default function RequireLogin({ user, children }) {
  const location = useLocation();
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return children;
}
// Usage: <Route path="/marks" element={<RequireLogin user={user}><Marks /></RequireLogin>} />
```

`replace` keeps the blocked page out of the history, and `state` lets the login page send the user back afterwards. This only hides screens: the **server** must still refuse the data to users who are not allowed.

## Declarative and data routers

`BrowserRouter` is **declarative mode**. `createBrowserRouter` with `RouterProvider` is **data mode**, which adds `loader` and `action` functions to load data before rendering. Declarative mode is enough here.

## Server setup

Visiting `/students/1` directly asks the server for that path. The server must return `index.html` for unknown paths (Vite's dev server does this). Otherwise a refresh gives a 404.

## Common mistakes

**1. Using `<a href="/students">`.** It reloads the whole app and loses state. Use `<Link to="/students">`.

**2. Router hooks outside a router** throw an error. Wrap the app in `BrowserRouter`.

**3. Old syntax.**

```jsx
<Route path="/x" component={X} />      // v5: does not work
<Route path="/x" element={<X />} />    // v6 and later
```

**4. Comparing a param with a number.** `s.id === 1` fails because `id` from the URL is a string.

**5. Calling `navigate` during render.** Call it in a handler or an effect, or render `<Navigate to="/login" />`.

## Exam notes

Memorise: `BrowserRouter`, `Routes`, `Route`, `Link`, `useParams`, `useNavigate`, `Outlet`, the `*` route.

**Likely questions**

1. *What is client-side routing?* Changing the view for a URL in the browser without a full page load.
2. *`Link` versus `a`?* `Link` updates history and re-renders; `a` reloads the document.
3. *How do you read `/users/:id`?* `const { id } = useParams();`.
4. *How do you redirect after submitting a form?* `navigate("/path")` from `useNavigate`.
5. *How do you make a 404 page?* A `Route` with `path="*"`.
