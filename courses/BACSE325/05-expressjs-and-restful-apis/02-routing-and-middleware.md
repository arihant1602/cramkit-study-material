---
title: "Express Routing and Middleware"
summary: "Route methods and parameters, query strings, the middleware chain, built-in and custom middleware, routers and error handling."
---

# Express Routing and Middleware

## The idea

**Routing** decides which code handles a request, using its **method** and **path**. **Middleware** is code that runs **on the way** to that handler: logging, parsing, checking login.

**Definition.** A middleware function has the signature `(req, res, next)`. It may read or change `req` and `res`, and must either **end the response** or call **`next()`**.

## The chain

```mermaid
flowchart TD
  Q["Request"] --> L["logger: next()"]
  L --> J["express.json(): next()"]
  J --> A{"auth check"}
  A -->|fail| E["401 response, chain stops"]
  A -->|pass| H["route handler: res.json()"]
  H --> S["Response"]
  J -.->|"error: next(err)"| X["error handler (err, req, res, next)"]
```

Order matters: Express runs functions **in the order they are registered**.

## Routes

```js
app.get("/students", list);
app.post("/students", create);
app.put("/students/:id", replace);
app.patch("/students/:id", change);
app.delete("/students/:id", remove);
app.route("/books").get(listBooks).post(addBook);
```

| Source | Example URL | Read as |
| --- | --- | --- |
| Route parameter | `/students/7` for `/students/:id` | `req.params.id` is `"7"` (a string) |
| Query string | `/students?course=CSE` | `req.query.course` |
| Body | POST data | `req.body` (needs a parser) |
| Header | `Authorization` | `req.get("authorization")` |

## Kinds of middleware

| Kind | Example |
| --- | --- |
| Application level | `app.use(logger)` |
| Path specific | `app.use("/api", apiOnly)` |
| Route level | `app.get("/me", requireLogin, showMe)` |
| Router level | `router.use(logger)` |
| Built in | `express.json()`, `express.urlencoded()`, `express.static()` |
| Third party | `cookie-parser`, `express-session`, `morgan`, `helmet` |
| Error handling | Four parameters |

## Worked example

```js
// server.js
const express = require("express");
const app = express();

app.use((req, res, next) => {                         // logger
  console.log(req.method, req.url);
  next();
});
app.use(express.json());

const requireKey = (req, res, next) => {
  if (req.get("x-api-key") !== "demo-key") {
    return res.status(401).json({ error: "Missing key" });
  }
  next();
};

app.get("/hello/:name", (req, res) => {
  res.json({ hello: req.params.name, lang: req.query.lang ?? "en" });
});

app.post("/echo", (req, res) => res.status(201).json({ got: req.body ?? null }));

app.get("/secret", requireKey, (req, res) => res.send("42"));

app.get("/fail", async () => {
  throw new Error("database down");                   // Express 5 forwards this
});

app.use((req, res) => res.status(404).json({ error: "Not found" }));

app.use((err, req, res, next) => {                    // error handler: 4 arguments
  console.error(err.message);
  res.status(err.status ?? 500).json({ error: "Something went wrong" });
});

app.listen(3000);
```

```bash
curl "localhost:3000/hello/Asha?lang=hi"
curl -X POST localhost:3000/echo -H "Content-Type: application/json" -d '{"a":1}'
curl localhost:3000/secret
curl localhost:3000/secret -H "x-api-key: demo-key"
curl localhost:3000/fail
curl localhost:3000/nope
```

Replies:

```text
{"hello":"Asha","lang":"hi"}
{"got":{"a":1}}
{"error":"Missing key"}
42
{"error":"Something went wrong"}
{"error":"Not found"}
```

The server console prints each method and URL, and `database down` for `/fail`.

(The fixed key only demonstrates the flow; real secrets come from the environment.)

## `express.Router`: splitting routes into files

```js
// routes/posts.js
const { Router } = require("express");
const router = Router();

router.get("/", (req, res) => res.send("all posts"));
router.get("/:id", (req, res) => res.send(`post ${req.params.id}`));

module.exports = router;
```

```js
// index.js
const express = require("express");
const posts = require("./routes/posts");
const app = express();
app.use("/posts", posts);        // the prefix is added to every router path
app.listen(3000);
```

`GET /posts` returns "all posts" and `GET /posts/5` returns "post 5".

## Path patterns in Express 5

```js
// paths.js
const express = require("express");
const app = express();

app.get("/files/*splat", (req, res) => res.json(req.params.splat));      // any depth
app.get("/report{.:ext}", (req, res) => res.send(req.params.ext ?? "html")); // optional part
app.get(["/about", "/info"], (req, res) => res.send("about"));           // two paths
app.get("/ping", (req, res, next) => { req.startedAt = "now"; next(); },  // two handlers
                 (req, res) => res.send(req.startedAt));

app.listen(3000);
```

| Request | Reply |
| --- | --- |
| `/files/a/b.txt` | `["a","b.txt"]` |
| `/report` | `html` |
| `/report.pdf` | `pdf` |
| `/info` | `about` |
| `/ping` | `now` |

A wildcard parameter is an **array** of path segments in Express 5.

## Writing configurable middleware

A function that **returns** middleware lets you pass settings, which is how `express.json()` works.

```js
const requireRole = (role) => (req, res, next) => {
  if (req.user?.role !== role) return res.status(403).send("Forbidden");
  next();
};
// app.get("/admin", loadUser, requireRole("admin"), showAdmin);
```

`req.user` must have been set by an earlier middleware; middleware communicate by adding properties to `req` or to `res.locals`.

## Route order

```js
app.get("/users/new", showForm);    // specific first
app.get("/users/:id", showUser);    // otherwise "new" would be treated as an id
```

## Common mistakes

**1. Forgetting `next()`**: the request hangs.

**2. Parser registered after the route.**

```js
app.post("/a", handler);     // req.body is undefined here
app.use(express.json());     // too late: move this line above
```

**3. Error handler with three parameters.** Express counts them; with three it is treated as normal middleware.

**4. Error handler registered first.** It must come after the routes.

**5. Missing `Content-Type: application/json`** in the test request, so `express.json()` ignores the body.

## Exam notes

Memorise: middleware signature; `next`; the built-in middleware; `req.params`, `req.query`, `req.body`; four-argument error handler.

**Likely questions**

1. *What is middleware?* A function with access to the request, response and `next` that runs during the request cycle.
2. *What happens if `next()` is not called and nothing is sent?* The request hangs.
3. *`req.params` versus `req.query`?* Path segments versus the part after `?`.
4. *How do you handle errors?* A middleware with `(err, req, res, next)` after all routes.
5. *What is `express.Router`?* A mountable mini-app for grouping related routes.
