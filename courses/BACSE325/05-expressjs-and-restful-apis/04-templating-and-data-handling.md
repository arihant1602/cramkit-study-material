---
title: "Templating and Data Handling"
summary: "Server-side rendering with EJS, template syntax and escaping, partials, Pug and Handlebars, and passing data to views."
---

# Templating and Data Handling

## The idea

A **template engine** fills an HTML skeleton with data **on the server**, so the browser receives a finished page.

**Definition.** A *template* (view) is a file with placeholders and simple logic; *rendering* merges it with data to produce HTML.

```mermaid
flowchart LR
  R["Route handler"] --> D["Data (array, database)"]
  D --> E["res.render('students', data)"]
  V["views/students.ejs"] --> E
  E --> H["Finished HTML"]
  H --> B["Browser"]
```

| | Server rendering (templates) | Client rendering (React, Angular) |
| --- | --- | --- |
| HTML built | On the server | In the browser |
| API returns | Pages | JSON |
| Interaction | New page per action | Updates in place |

## Engines

| Engine | Style |
| --- | --- |
| **EJS** | HTML with JavaScript inside `<% %>` |
| **Pug** | Indentation instead of tags |
| **Handlebars** | `{{ }}` with deliberately limited logic |

## EJS syntax

| Tag | Meaning |
| --- | --- |
| `<% code %>` | Run JavaScript (loops, conditions); outputs nothing |
| `<%= value %>` | Output, **HTML-escaped** |
| `<%- value %>` | Output **unescaped**; only for trusted HTML and `include` |
| `<%# note %>` | Comment |
| `<%- include('partials/header') %>` | Insert another template |

```bash
npm install express ejs
```

Express looks in the `views` folder by default once you set the engine.

## Worked example: students table (Lab 13, templating part)

```js
// app.js
const express = require("express");
const path = require("node:path");
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: false }));

const students = [{ id: 1, name: "Asha", course: "CSE" }];
let nextId = 2;

app.get("/", (req, res) => {
  res.render("students", { title: "Student Records", students, error: null });
});

app.post("/add", (req, res) => {
  const name = String(req.body?.name ?? "").trim();
  const course = String(req.body?.course ?? "").trim();
  if (!name || !course) {
    return res.status(400).render("students",
      { title: "Student Records", students, error: "Both fields are required" });
  }
  students.push({ id: nextId++, name, course });
  res.redirect("/");                       // Post/Redirect/Get
});

app.listen(3000);
```

```ejs
<%# views/partials/head.ejs %>
<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title><%= title %></title></head>
<body>
```

```ejs
<%# views/students.ejs %>
<%- include('partials/head') %>
<h1><%= title %></h1>
<% if (error) { %>
  <p role="alert"><%= error %></p>
<% } %>
<table>
  <tr><th>ID</th><th>Name</th><th>Course</th></tr>
  <% students.forEach((s) => { %>
    <tr><td><%= s.id %></td><td><%= s.name %></td><td><%= s.course %></td></tr>
  <% }) %>
</table>
<form method="post" action="/add">
  <input name="name" placeholder="Name">
  <input name="course" placeholder="Course">
  <button>Add</button>
</form>
</body>
</html>
```

**What appears:** the title "Student Records", a table with Asha, and a two-field form. Submitting `Ravi` and `ECE` reloads the page with a second row. Submitting an empty form shows "Both fields are required". A name typed as `<b>x</b>` appears literally, because `<%= %>` escapes it.

**Post/Redirect/Get:** redirecting after a successful POST stops a page refresh from submitting the data twice.

## Data available to views

| Source | How |
| --- | --- |
| Second argument of `res.render` | Per response |
| `res.locals.name = value` | Set in middleware for this request |
| `app.locals.name = value` | Every response |

## Second example: the same idea in Pug

```bash
npm install pug
```

```pug
//- views/list.pug
h1= title
ul
  each s in students
    li #{s.name} (#{s.course})
```

```js
app.set("view engine", "pug");
app.get("/list", (req, res) => res.render("list", { title: "List", students }));
```

This gives an `h1` and one `li` per student. In Pug `=` and `#{}` escape; `!=` and `!{}` do not. Indentation defines nesting.

## Shared data and filtering with `res.locals`

```js
// filter.js
const express = require("express");
const path = require("node:path");
const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.locals.college = "VIT";                         // available to every view

const students = [
  { name: "Asha", course: "CSE" },
  { name: "Ravi", course: "ECE" },
];

app.use((req, res, next) => {
  res.locals.year = new Date().getFullYear();       // this request only
  next();
});

app.get("/list", (req, res) => {
  const course = typeof req.query.course === "string" ? req.query.course : "";
  const rows = students.filter((s) => !course || s.course === course);
  res.render("filtered", { rows, course });
});

app.listen(3000);
```

```ejs
<%# views/filtered.ejs %>
<h1><%= college %> students, <%= year %></h1>
<p>Filter: <%= course || "none" %></p>
<% if (rows.length === 0) { %>
  <p>No students found</p>
<% } else { %>
  <ul>
    <% rows.forEach((s) => { %><li><%= s.name %> (<%= s.course %>)</li><% }) %>
  </ul>
<% } %>
```

**What appears:** `/list` shows "VIT students" with the year and both names; `/list?course=ECE` shows only Ravi; `/list?course=ME` shows "No students found". The `typeof` check handles `?course=a&course=b`, which would otherwise give an array.

## Handling data safely

- Request values are **untrusted**: check type, presence and length.
- Query values can be arrays (`?a=1&a=2` gives `['1','2']`), so convert or check.
- Load data in the handler and pass only what the view needs, never password hashes.
- Use `await` for database reads before rendering.

## Common mistakes

**1. `<%- %>` with user input** is a cross-site scripting hole.

**2. Printing from a scriptlet.** `<% s.name %>` shows nothing; use `<%= s.name %>`.

**3. Unclosed blocks**: every `<% if (x) { %>` needs `<% } %>`.

**4. Undefined variable.** Using `error` in a view that was rendered without it throws `error is not defined`; always pass it (or use `locals.error`).

**5. "Failed to lookup view"**: wrong folder or name.

## Exam notes

Memorise: `app.set("view engine", "ejs")`, `res.render`, the three main EJS tags, escaping, Post/Redirect/Get.

**Likely questions**

1. *What is a templating engine?* A tool that combines templates with data to generate HTML.
2. *Name three used with Express.* EJS, Pug, Handlebars.
3. *`<%=` versus `<%-`?* Escaped versus raw output.
4. *What does `res.render` do?* Renders a view with data and sends the HTML.
5. *Why redirect after POST?* To avoid resubmission on refresh.
