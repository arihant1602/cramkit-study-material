---
title: "Form Handling in Express"
summary: "Parsing form data, server-side validation, re-rendering with errors, PUT and DELETE from forms, file uploads and the blog lab."
---

# Form Handling in Express

## The idea

The browser sends form fields to your server. You **parse** them, **validate** them, **act**, and **respond** with a page or a redirect.

## Content types

| `Content-Type` | Sent by | Parser |
| --- | --- | --- |
| `application/x-www-form-urlencoded` | HTML form (default) | `express.urlencoded()` |
| `application/json` | `fetch`, Postman | `express.json()` |
| `multipart/form-data` | Forms with files | `multer` or similar |

With `method="get"` the fields arrive in `req.query` instead.

```mermaid
flowchart TD
  F["Form submit"] --> P["Parser fills req.body"]
  P --> V{"Valid?"}
  V -->|no| E["Re-render form with messages and old values (400)"]
  V -->|yes| S["Save"]
  S --> R["Redirect (303 or 302)"]
  R --> G["GET shows result"]
```

## Forms can only GET or POST

An HTML form cannot send PUT or DELETE. Choose one of:

1. A POST route such as `POST /posts/:id/delete`.
2. JavaScript `fetch` with `method: "DELETE"`.
3. The `method-override` middleware, which reads a hidden field or query value.

## Worked example: Simple Blog (Lab 15, complete)

```bash
npm install express ejs
```

```js
// blog.js
const express = require("express");
const path = require("node:path");

const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

let posts = [{ id: 1, title: "Hello", body: "First post" }];
let nextId = 2;

app.get("/", (req, res) => res.redirect("/posts"));

app.get("/posts", (req, res) => {
  res.format({
    html: () => res.render("posts", { posts, errors: [], old: {} }),
    json: () => res.json(posts),
  });
});

app.post("/posts", (req, res) => {
  const title = String(req.body?.title ?? "").trim();
  const body = String(req.body?.body ?? "").trim();
  const errors = [];
  if (title.length < 3) errors.push("Title needs at least 3 characters");
  if (!body) errors.push("Body is required");
  if (errors.length) {
    return res.status(400).render("posts", { posts, errors, old: { title, body } });
  }
  const post = { id: nextId++, title, body };
  posts.push(post);
  if (req.is("application/json")) return res.status(201).json(post);
  res.redirect(303, "/posts");
});

app.delete("/posts/:id", (req, res) => {
  const before = posts.length;
  posts = posts.filter((p) => p.id !== Number(req.params.id));
  if (posts.length === before) return res.status(404).json({ error: "No such post" });
  res.sendStatus(204);
});

app.listen(3000, () => console.log("Blog on http://localhost:3000"));
```

```ejs
<%# views/posts.ejs %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Simple Blog</title>
  <link rel="stylesheet" href="/style.css">
  <script src="/delete.js" defer></script>
</head>
<body>
  <h1>Simple Blog</h1>
  <% errors.forEach((e) => { %><p class="error"><%= e %></p><% }) %>
  <form method="post" action="/posts">
    <input name="title" placeholder="Title" value="<%= old.title || '' %>">
    <textarea name="body" placeholder="Write here"><%= old.body || '' %></textarea>
    <button>Publish</button>
  </form>
  <% posts.forEach((p) => { %>
    <article>
      <h2><%= p.title %></h2>
      <p><%= p.body %></p>
      <button data-id="<%= p.id %>">Delete</button>
    </article>
  <% }) %>
</body>
</html>
```

```css
/* public/style.css */
body { max-width: 600px; margin: 2rem auto; font-family: sans-serif; }
input, textarea { display: block; width: 100%; margin-bottom: 8px; }
article { border-top: 1px solid #ccc; }
.error { color: crimson; }
```

```js
// public/delete.js
document.addEventListener("click", async (event) => {
  const id = event.target.dataset.id;
  if (!id) return;
  const res = await fetch(`/posts/${id}`, { method: "DELETE" });
  if (res.ok) event.target.closest("article").remove();
});
```

**What happens:** the page lists "Hello" with a form above it. Publishing adds a post and reloads through a redirect. A two-letter title re-renders the page with the error and keeps what was typed. **Delete** removes that article without a reload.

From the terminal or Postman:

```bash
curl localhost:3000/posts -H "Accept: application/json"
curl -X POST localhost:3000/posts -H "Content-Type: application/json" -d '{"title":"API post","body":"via curl"}'
curl -i -X DELETE localhost:3000/posts/1
```

The first prints the JSON array, the second returns the new post with status 201, and the third returns 204.

## File uploads

```js
// npm install multer
const multer = require("multer");
const upload = multer({ dest: "uploads/", limits: { fileSize: 1_000_000 } });
app.post("/avatar", upload.single("avatar"), (req, res) => {
  res.send(req.file ? `Received ${req.file.size} bytes` : "No file");
});
```

The form needs `enctype="multipart/form-data"`. Limit the size, check the type, and never trust the original file name as a path.

## CSRF

If your site uses cookies for login, another site can make the user's browser submit a form to you (**cross-site request forgery**). Protect with `sameSite` cookies and, for important actions, CSRF tokens.

## Common mistakes

**1. No parser**, so `req.body` is `undefined` and `req.body.title` crashes. Register `express.urlencoded()`.

**2. Missing `name`** on inputs: nothing arrives.

**3. Validating only in the browser.**

**4. Calling `.trim()` on unchecked values.** JSON can send a number or object; convert or check the type.

**5. `<a href="/posts/1">` to delete.** A link sends GET.

## Exam notes

Memorise: `express.urlencoded` and `express.json`; `req.body`; re-render with errors; redirect after success; forms support only GET and POST.

**Likely questions**

1. *How is form data read in Express?* Through `req.body` after `express.urlencoded()`.
2. *What does `extended` control?* Whether nested objects are parsed with the `qs` library.
3. *How do you send DELETE from a page?* With `fetch`, or method override.
4. *Why keep old values on error?* So users need not retype.
5. *What is CSRF?* A forged request that rides on the user's cookies.
