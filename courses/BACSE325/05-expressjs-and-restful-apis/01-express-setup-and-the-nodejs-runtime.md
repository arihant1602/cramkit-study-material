---
title: "Setting up Express and the Node.js Runtime"
summary: "Installing Express, the request-response cycle, how Express sits on Node's http module, static files and Express 5 changes."
---

# Setting up Express and the Node.js Runtime

## The idea

Writing a server with only `node:http` means hand-coding every route, body and file. **Express** is a small framework that does that routine work and lets you describe an app as routes and middleware.

**Definition.** Express is a minimal, unopinionated web application framework for Node.js. These notes use **Express 5** (`npm install express` installs it); differences from 4 are noted.

## How Express runs on Node

Express is **not a separate server**. An Express `app` is a function `(req, res)` that can be handed to Node's own `http.createServer`.

```mermaid
flowchart LR
  C["Client"] --> H["Node http server"]
  H --> A["Express app(req, res)"]
  A --> M["Middleware stack"]
  M --> R["Route handler"]
  R --> A2["res.send / res.json / res.render"]
  A2 --> C
  H -.-> L["libuv event loop"]
```

Because it runs on the Node runtime:

- one thread executes all handlers, so a blocking loop in one request delays everyone;
- database and file work should be asynchronous (`await`);
- an uncaught error thrown in a timer callback can still crash the whole process;
- settings come from `process.env`.

`req` and `res` are Node's request and response objects with extra helpers added.

## Setup

```bash
mkdir records && cd records
npm init -y
npm pkg set type=commonjs
npm install express
```

## Worked example: first server

```js
// app.js
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("<h1>Hello from Express</h1>");
});

app.get("/about", (req, res) => {
  res.json({ name: "Records", version: 1 });
});

app.listen(PORT, (error) => {
  if (error) throw error;                      // Express 5 passes listen errors here
  console.log(`http://localhost:${PORT}`);
});
```

Run `node app.js`.

| Request | Reply |
| --- | --- |
| `GET /` | 200, the heading "Hello from Express" |
| `GET /about` | 200, `{"name":"Records","version":1}` |
| `GET /missing` | 404, a page saying `Cannot GET /missing` |

`app.listen` is shorthand:

```js
const http = require("node:http");
http.createServer(app).listen(3000);     // the same thing
```

The second form is useful for HTTPS or for attaching WebSockets to the same server.

## Response methods

| Method | Sends |
| --- | --- |
| `res.send(x)` | String (HTML), Buffer, or object (as JSON) |
| `res.json(obj)` | JSON |
| `res.status(201)` | Sets the status; chain another method |
| `res.sendStatus(204)` | Status only |
| `res.redirect("/login")` | Redirect (302 by default) |
| `res.render("view", data)` | A template |
| `res.sendFile(absolutePath)` | A file |
| `res.end()` | Ends with no more data |

Send **exactly one** response per request.

## Static files

```js
// static-demo.js
const express = require("express");
const path = require("node:path");
const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.listen(3000);
```

A file `public/style.css` is served at `/style.css` (the folder name is not part of the URL). Use an absolute path so it works from any starting folder. Only put public files there.

## Second example: configuration and blocking

```js
// config-demo.js
const express = require("express");
const app = express();
const greeting = process.env.GREETING ?? "Hello";   // set outside the code

app.get("/greet", (req, res) => res.send(greeting));

app.get("/slow", (req, res) => {
  const end = Date.now() + 2000;
  while (Date.now() < end) {}                       // blocks the only JS thread
  res.send("done");
});

app.get("/wait", (req, res) => {
  setTimeout(() => res.send("done"), 2000);         // does not block
});

app.listen(3000);
```

Run `GREETING=Vanakkam node config-demo.js`; `GET /greet` returns `Vanakkam`.

Now call `/slow` and, immediately after, `/greet` from a second terminal: the greeting arrives only **after** the slow request ends. Repeat with `/wait` and the greeting is instant. This is the single most important consequence of running Express on the Node runtime.

| Built into Express | Added with packages |
| --- | --- |
| Routing, middleware, static files | Sessions (`express-session`) |
| JSON and form parsing | Cookie parsing (`cookie-parser`) |
| Template rendering hooks | Template engines (`ejs`, `pug`), databases |

## Express 5 compared with 4

| Topic | Express 4 | Express 5 |
| --- | --- | --- |
| Rejected promise in an `async` handler | Unhandled; you must `catch` and call `next` | Forwarded to the error handler |
| Catch-all path | `"*"` | Named wildcard: `"/*splat"` |
| Optional segment | `/:file.:ext?` | `/:file{.:ext}` |
| `req.body` when no parser handled the body | Often `{}` | `undefined` |
| `express.urlencoded` `extended` default | `true` | `false` |
| `req.query` | Writable, nested parsing | Read-only getter, simple parsing |
| Removed | | `app.del()`, `req.param()`, `res.send(status, body)` |

Express 5 needs Node.js 18 or later.

## Development conveniences

```json
{
  "scripts": { "start": "node app.js", "dev": "node --watch app.js" }
}
```

Set `NODE_ENV=production` when deploying; error pages then hide stack traces.

## Common mistakes

**1. No response.**

```js
app.get("/x", (req, res) => { console.log("hit"); });          // request hangs
app.get("/x", (req, res) => { res.send("ok"); });              // correct
```

**2. Two responses** give `ERR_HTTP_HEADERS_SENT`. Put `return` before `res` calls in early exits.

**3. Relative static folder** `express.static("public")` depends on where you start Node.

**4. Old catch-all** `app.get("*", handler)` throws at start-up in Express 5.

## Exam notes

Memorise: Express definition; `express()`, `app.get`, `app.listen`; `res.send`, `res.json`, `res.status`; `express.static`.

**Likely questions**

1. *What is Express?* A minimal web framework built on Node's HTTP module.
2. *How does it relate to Node?* Node is the runtime; the Express app is a request handler run by Node's server.
3. *`res.send` versus `res.json`?* `send` accepts several types; `json` always serialises as JSON.
4. *How do you serve CSS and images?* `app.use(express.static(dir))`.
5. *Advantage over plain `http`?* Routing, middleware and helpers with far less code.
