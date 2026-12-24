---
title: "Building Simple HTTP Services in Node.js"
summary: "The http module, request and response objects, routing, reading bodies and a task reminder service."
---

# Building Simple HTTP Services in Node.js

## The idea

A web server waits for **requests** and sends back **responses**. Node's built-in `node:http` module is enough to write one.

## HTTP in brief

| Request part | Example | Node property |
| --- | --- | --- |
| Method | `GET`, `POST` | `req.method` |
| URL | `/tasks?done=1` | `req.url` |
| Headers | `content-type: application/json` | `req.headers` (lowercase names) |
| Body | JSON or form data | Read as a **stream** |

| Status | Meaning |
| --- | --- |
| 200 | OK |
| 201 | Created |
| 204 | No content |
| 301, 302 | Redirect |
| 400 | Bad request |
| 401 | Not authenticated |
| 403 | Forbidden |
| 404 | Not found |
| 409 | Conflict |
| 500 | Server error |

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Node server
  B->>S: GET / HTTP/1.1
  S->>S: request event, run handler
  S-->>B: 200 OK, headers, body
```

## The smallest server

```js
// hello.js
const http = require("node:http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Welcome to Node");
});

server.listen(3000, () => console.log("http://localhost:3000"));
```

Run `node hello.js` and open the address: the page shows "Welcome to Node". The server keeps running until Ctrl+C.

- The handler runs for **every** request.
- `res.end()` **must** be called, or the browser waits.
- The server is an `EventEmitter`; the handler is a listener for its `request` event.

## Routing and reading the body

There is no built-in router, so compare method and path yourself. Use the `URL` class to separate the path from the query. The body arrives in **chunks** through `data` events, or by async iteration.

## Worked example: Task Reminder service (Lab 10, complete)

```js
// server.js
const http = require("node:http");
const EventEmitter = require("node:events");

const events = new EventEmitter();
const tasks = [];

function remind(task, ms, done) {
  setTimeout(() => {
    console.log(`Reminder: ${task.title}`);
    done(task);
  }, ms);
}

events.on("taskAdded", (task) => {
  console.log(`Task added: ${task.title}`);
  remind(task, task.seconds * 1000, (t) => {
    t.reminded = true;
    console.log(`Reminder ${t.id} completed`);
  });
});

function send(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

async function readBody(req) {
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 10_000) throw new Error("Body too large");
  }
  return body;
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");

    if (req.method === "GET" && url.pathname === "/") {
      res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Welcome to Task Reminder");
    }

    if (req.method === "GET" && url.pathname === "/tasks") {
      return send(res, 200, tasks);
    }

    if (req.method === "POST" && url.pathname === "/addtask") {
      let data;
      try {
        data = JSON.parse(await readBody(req));
      } catch {
        return send(res, 400, { error: "Send valid JSON" });
      }
      const title = typeof data?.title === "string" ? data.title.trim() : "";
      const seconds = Number(data?.seconds ?? 2);
      if (!title || !(seconds >= 0 && seconds <= 3600)) {
        return send(res, 400, { error: "title is required; seconds must be 0 to 3600" });
      }
      const task = { id: tasks.length + 1, title, seconds, reminded: false };
      tasks.push(task);
      events.emit("taskAdded", task);
      return send(res, 201, task);
    }

    send(res, 404, { error: "Not found" });
  } catch (err) {
    console.error(err);
    send(res, 500, { error: "Server error" });
  }
});

server.listen(3000, () => console.log("Listening on http://localhost:3000"));
```

Test it from another terminal:

```bash
curl http://localhost:3000/
curl -X POST http://localhost:3000/addtask -H "Content-Type: application/json" -d '{"title":"Submit lab","seconds":2}'
curl http://localhost:3000/tasks
```

Client output:

```text
Welcome to Task Reminder
{"id":1,"title":"Submit lab","seconds":2,"reminded":false}
[{"id":1,"title":"Submit lab","seconds":2,"reminded":false}]
```

Server console (the last two lines appear two seconds after the request):

```text
Listening on http://localhost:3000
Task added: Submit lab
Reminder: Submit lab
Reminder 1 completed
```

A later `GET /tasks` shows `"reminded":true`.

The reply is sent **immediately**; the reminder fires later without holding up the request.

## Second example: calling another service

Modern Node has `fetch` built in.

```js
const http = require("node:http");

const server = http.createServer((req, res) => res.end(`You asked for ${req.url}`));
server.listen(0, async () => {                    // port 0: any free port
  const { port } = server.address();
  const reply = await fetch(`http://localhost:${port}/hello?x=1`);
  console.log(reply.status, await reply.text());
  server.close();
});
```

Output:

```text
200 You asked for /hello?x=1
```

## Plain `http` versus Express

| | `node:http` | Express |
| --- | --- | --- |
| Routing | Hand-written `if` statements | `app.get("/x/:id", handler)` |
| Body parsing | Manual | `express.json()` |
| Static files | Manual | `express.static()` |

Frameworks are built **on** this module.

## Common mistakes

**1. Forgetting `res.end()`**: the request hangs.

**2. Writing twice.**

```js
if (bad) send(res, 400, { error: "x" });         // then falls through: error
if (bad) return send(res, 400, { error: "x" });  // correct
```

The first form causes `ERR_HTTP_HEADERS_SENT`.

**3. Passing an object to `res.end`.** Use `JSON.stringify`.

**4. `EADDRINUSE`.** Another program holds the port; stop it or choose another.

**5. Trusting input.** Check types and limit body size.

## Exam notes

Memorise: `createServer`, `listen`, `req.method`, `req.url`, `writeHead`, `end`; common status codes.

**Likely questions**

1. *How do you create a server in Node?* `http.createServer(handler).listen(port)`.
2. *What are `req` and `res`?* The incoming request stream and the outgoing response stream.
3. *How is a POST body read?* By collecting its data chunks, then parsing.
4. *401 versus 403?* Not logged in versus logged in but not allowed.
5. *Why can Node serve many clients on one thread?* I/O is non-blocking and handled through the event loop.
