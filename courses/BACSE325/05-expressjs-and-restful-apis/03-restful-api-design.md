---
title: "RESTful API Design with Express"
summary: "REST constraints, resources and methods, status codes, safety and idempotency, and a complete CRUD API."
---

# RESTful API Design with Express

## The idea

A **REST API** treats your data as **resources** with their own URLs. The HTTP **method** says what to do, so URLs contain nouns, not verbs.

**Definition.** **REST** (Representational State Transfer) is an architectural style, described by Roy Fielding, for networked systems. An API following it is called *RESTful*.

## The REST constraints

| Constraint | Meaning |
| --- | --- |
| Client-server | Separate user interface and data |
| **Stateless** | Each request carries all the information needed |
| Cacheable | Responses say whether they may be cached |
| Uniform interface | Resources identified by URL, changed through representations |
| Layered system | Proxies and load balancers can sit in between |
| Code on demand | Optional: server may send scripts |

## Methods and resources

| Method and path | Action | Success | Safe | Idempotent |
| --- | --- | --- | --- | --- |
| `GET /students` | List | 200 | Yes | Yes |
| `GET /students/:id` | Read one | 200 | Yes | Yes |
| `POST /students` | Create | 201 | No | **No** |
| `PUT /students/:id` | Replace | 200 or 204 | No | Yes |
| `PATCH /students/:id` | Partial change | 200 | No | Not necessarily |
| `DELETE /students/:id` | Remove | 204 | No | Yes |

*Safe* means it does not change data. *Idempotent* means repeating the request has the same effect on the server as doing it once (the status code may differ, such as 404 on a second delete).

Good: `GET /students/7/courses`. Poor: `GET /getStudentCourses?id=7`.

## The stateless request cycle

```mermaid
sequenceDiagram
  participant C as Client
  participant S as Express API
  C->>S: POST /students {name, course}
  S->>S: validate
  S-->>C: 201 Created, Location: /students/3
  C->>S: GET /students/3
  S-->>C: 200 with the student
  C->>S: DELETE /students/3
  S-->>C: 204 No Content
  C->>S: GET /students/3
  S-->>C: 404 Not Found
```

## Worked example: Student Records API (Lab 13, REST part)

```js
// api.js
const express = require("express");
const app = express();
app.use(express.json());
app.use((req, res, next) => { console.log(req.method, req.originalUrl); next(); });

let students = [{ id: 1, name: "Asha", course: "CSE" }];
let nextId = 2;

function validate(body) {
  const { name, course } = body ?? {};
  if (typeof name !== "string" || !name.trim()) return "name is required";
  if (typeof course !== "string" || !course.trim()) return "course is required";
  return null;
}

app.param("id", (req, res, next, id) => {       // runs for routes containing :id
  req.student = students.find((s) => s.id === Number(id));
  if (!req.student) return res.status(404).json({ error: "Student not found" });
  next();
});

app.get("/students", (req, res) => {
  const { course } = req.query;
  res.json(course ? students.filter((s) => s.course === course) : students);
});

app.get("/students/:id", (req, res) => res.json(req.student));

app.post("/students", (req, res) => {
  const problem = validate(req.body);
  if (problem) return res.status(400).json({ error: problem });
  const student = { id: nextId++, name: req.body.name.trim(), course: req.body.course.trim() };
  students.push(student);
  res.status(201).location(`/students/${student.id}`).json(student);
});

app.put("/students/:id", (req, res) => {
  const problem = validate(req.body);
  if (problem) return res.status(400).json({ error: problem });
  Object.assign(req.student, { name: req.body.name.trim(), course: req.body.course.trim() });
  res.json(req.student);
});

app.delete("/students/:id", (req, res) => {
  students = students.filter((s) => s !== req.student);
  res.sendStatus(204);
});

app.listen(3000);
```

```bash
curl localhost:3000/students
curl -i -X POST localhost:3000/students -H "Content-Type: application/json" -d '{"name":"Ravi","course":"ECE"}'
curl -X PUT localhost:3000/students/2 -H "Content-Type: application/json" -d '{"name":"Ravi K","course":"EEE"}'
curl -i -X DELETE localhost:3000/students/2
curl localhost:3000/students/2
```

Results (headers trimmed):

```text
[{"id":1,"name":"Asha","course":"CSE"}]
201 Created   Location: /students/2   {"id":2,"name":"Ravi","course":"ECE"}
{"id":2,"name":"Ravi K","course":"EEE"}
204 No Content
{"error":"Student not found"}
```

The data is in memory and resets on restart; replace the array with a database collection to persist it. In **Postman**, choose the method, enter the URL, and for POST and PUT pick Body, raw, JSON.

The ids come from a counter, not `students.length + 1`, which would repeat an id after a deletion.

## Status code families

| Family | Meaning | Typical |
| --- | --- | --- |
| 2xx | Success | 200, 201, 204 |
| 3xx | Redirect or not modified | 301, 302, 304 |
| 4xx | Client's fault | 400, 401, 403, 404, 409, 422 |
| 5xx | Server's fault | 500, 503 |

## Other good practice

- Version the API (`/api/v1/students`) so old clients keep working.
- Paginate long lists: `?page=2&limit=20`, with a maximum limit.
- Return errors in one consistent shape.
- For browsers on another origin, enable **CORS** for that origin only (the `cors` package).

## Common mistakes

**1. Verbs in URLs** such as `/deleteStudent/3`.

**2. Using GET to change data.** Crawlers and prefetching can trigger it.

**3. Always returning 200**, with the error hidden in the body.

**4. Comparing string and number.** `s.id === req.params.id` is never true; convert first.

**5. Saving `req.body` directly**, letting a client set fields such as `role`. Copy only the fields you expect.

## Exam notes

Memorise: REST constraints (especially statelessness); method-to-CRUD mapping; idempotency; 200, 201, 204, 400, 401, 403, 404, 500.

**Likely questions**

1. *What makes an API RESTful?* Resources as URLs, standard methods, representations, stateless requests.
2. *PUT versus PATCH?* Full replacement versus partial change.
3. *Which methods are idempotent?* GET, PUT, DELETE (also HEAD and OPTIONS), not POST.
4. *Status for successful creation?* 201 Created.
5. *Why stateless?* Any server instance can handle any request, which eases scaling.
