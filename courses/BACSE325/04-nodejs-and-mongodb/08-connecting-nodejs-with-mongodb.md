---
title: "Connecting Node.js with MongoDB"
summary: "The official driver, connection handling, CRUD from Node, ObjectId, injection safety, Mongoose and the library manager."
---

# Connecting Node.js with MongoDB

## The idea

A Node program talks to MongoDB through a **driver**, a library that opens connections and sends commands. MongoDB's **official Node.js driver** is the package `mongodb`. **Mongoose** is a popular layer on top of it.

```mermaid
sequenceDiagram
  participant C as Client
  participant N as Node server
  participant D as MongoDB driver
  participant M as mongod
  N->>D: new MongoClient(uri), connect()
  D->>M: open connection pool, authenticate
  C->>N: GET /books
  N->>D: books.find().toArray()
  D->>M: find command
  M-->>D: documents
  D-->>N: array of objects
  N-->>C: JSON
```

## Setup

```bash
npm init -y
npm install mongodb
```

Every driver operation returns a **promise**, so use `await`.

```js
// connect.mjs
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI ?? "mongodb://localhost:27017";
const client = new MongoClient(uri);

try {
  await client.connect();
  await client.db("admin").command({ ping: 1 });
  console.log("Connected to MongoDB");
} finally {
  await client.close();
}
```

With a running server this prints "Connected to MongoDB".

In a server, create **one** client at start-up and reuse it; it keeps a **connection pool**. Do not connect per request.

## CRUD with the driver

| Method | Returns |
| --- | --- |
| `insertOne(doc)` | `{ acknowledged, insertedId }` |
| `find(filter)` | A **cursor**; call `toArray()` or loop with `for await` |
| `findOne(filter)` | A document or `null` |
| `updateOne(filter, update)` | `{ matchedCount, modifiedCount }` |
| `deleteOne(filter)` | `{ deletedCount }` |

## Worked example: Library Manager (Lab 12, complete)

```js
// library.mjs
import http from "node:http";
import { MongoClient, ObjectId } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI ?? "mongodb://localhost:27017");
await client.connect();
const books = client.db("libraryDB").collection("books");

function send(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

async function readJson(req) {
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 10_000) throw new SyntaxError("Body too large");
  }
  return JSON.parse(body);
}

const isText = (v) => typeof v === "string" && v.trim() !== "";
const isYear = (v) => Number.isInteger(v) && v > 0 && v <= 2100;

const server = http.createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, "http://localhost");
    const [, resource, id] = pathname.split("/");
    if (resource !== "books") return send(res, 404, { error: "Not found" });
    if (id && !/^[0-9a-f]{24}$/i.test(id)) return send(res, 400, { error: "Bad id" });

    if (req.method === "GET" && !id) {
      return send(res, 200, await books.find().toArray());
    }
    if (req.method === "POST" && !id) {
      const { title, author, year } = (await readJson(req)) ?? {};
      if (!isText(title) || !isText(author) || !isYear(year)) {
        return send(res, 400, { error: "title, author and numeric year are required" });
      }
      const result = await books.insertOne({ title, author, year });
      console.log("Inserted", title);
      return send(res, 201, { id: result.insertedId });
    }
    if (req.method === "PUT" && id) {
      const { year } = (await readJson(req)) ?? {};
      if (!isYear(year)) return send(res, 400, { error: "numeric year required" });
      const r = await books.updateOne({ _id: new ObjectId(id) }, { $set: { year } });
      if (r.matchedCount === 0) return send(res, 404, { error: "No such book" });
      console.log("Updated", id);
      return send(res, 200, { updated: r.modifiedCount });
    }
    if (req.method === "DELETE" && id) {
      const r = await books.deleteOne({ _id: new ObjectId(id) });
      if (r.deletedCount === 0) return send(res, 404, { error: "No such book" });
      console.log("Deleted", id);
      return send(res, 200, { deleted: 1 });
    }
    send(res, 405, { error: "Method not allowed" });
  } catch (err) {
    if (err instanceof SyntaxError) return send(res, 400, { error: "Invalid JSON" });
    console.error("Database error:", err.message);
    send(res, 500, { error: "Server error" });
  }
});

server.listen(3000, () => console.log("Library Manager on port 3000"));

process.on("SIGINT", async () => {
  await client.close();
  process.exit(0);
});
```

Test with `curl` or Postman (use the id returned by the POST):

```bash
curl -X POST localhost:3000/books -H "Content-Type: application/json" -d '{"title":"Clean Code","author":"Martin","year":2008}'
curl localhost:3000/books
curl -X PUT localhost:3000/books/PASTE_ID -H "Content-Type: application/json" -d '{"year":2009}'
curl -X DELETE localhost:3000/books/PASTE_ID
```

Replies, in order (your id will differ):

```text
{"id":"665f1c2e9b1d8a3f4c2a1b0e"}
[{"_id":"665f1c2e9b1d8a3f4c2a1b0e","title":"Clean Code","author":"Martin","year":2008}]
{"updated":1}
{"deleted":1}
```

## NoSQL injection

If request data goes straight into a filter, an attacker can send an **object** instead of a string.

```js
// DANGEROUS: body {"email":"a@b.com","password":{"$ne":null}} matches without the password
users.findOne({ email: req.body.email, password: req.body.password });
```

Defences: check types (`typeof x === "string"`), never pass a whole request object as a filter, and never store plain passwords (compare a hash after finding the user by email).

## Mongoose compared

```js
import mongoose from "mongoose";

const Book = mongoose.model("Book", new mongoose.Schema({
  title: { type: String, required: true },
  year: { type: Number, min: 0 },
}));

await mongoose.connect("mongodb://localhost:27017/libraryDB");
await Book.create({ title: "Clean Code", year: 2008 });
console.log(await Book.find({ year: { $gt: 2000 } }).lean());
await mongoose.disconnect();
```

| | Official driver | Mongoose |
| --- | --- | --- |
| Schema | None in code | Schemas with validation and casting |
| Style | Collections and plain objects | Models and documents |
| Extras | Small and close to MongoDB | Middleware hooks, `populate` |
| Learning | Same commands as the shell | Extra concepts |

## Common mistakes

**1. Missing `await`.** `const list = books.find()` is a cursor and `insertOne` is a pending promise.

**2. String `_id`.** Use `new ObjectId(id)`; it throws on a badly formed string, so check first.

**3. Closing the client** after each request, then getting "client was closed" style errors.

**4. Hard-coding credentials.** Use environment variables.

**5. `localhost` connection refused** when the server listens only on IPv4: try `127.0.0.1`.

## Exam notes

Memorise: `MongoClient`, `db()`, `collection()`, the CRUD methods and results, `ObjectId`, Mongoose versus driver.

**Likely questions**

1. *How do you connect Node to MongoDB?* Create a `MongoClient` with the URI, call `connect`, choose database and collection.
2. *What does `find` return?* A cursor.
3. *Why one client per application?* It pools connections; opening one per request is slow.
4. *What is Mongoose?* An object data modelling library adding schemas and validation.
5. *How do you prevent NoSQL injection?* Validate types and do not pass raw input as query operators.
