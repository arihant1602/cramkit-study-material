---
title: "Web Services, REST and APIs"
summary: "How programs talk to cloud services: APIs, SOAP web services and RESTful design."
---

# Web Services, REST and APIs

## The idea in plain language

A cloud is used by programs as much as by people. An **API (Application Programming Interface)** is the published set of operations one program offers to others. You need not know how it works inside, only how to call it.

A **web API** is one reached over HTTP. Creating a virtual machine with a command line tool is really an API call.

## Web services

A **web service** is a software service that communicates over web protocols with a defined interface.

### SOAP based web services

| Standard | Role |
|---|---|
| **WSDL** | XML description of the operations, inputs and outputs |
| **XML Schema** | Data types |
| **SOAP** | XML message format: envelope, optional header, body |
| **UDDI** | Registry for publishing and finding services |

SOAP can use several transports and has standards for security and transactions, at the cost of verbose messages.

## REST

**Representational State Transfer** is an architectural **style**, described by Roy Fielding, not a protocol. Its constraints:

1. **Client-server** separation.
2. **Stateless**: each request carries everything needed; the server keeps no session context.
3. **Cacheable** responses are labelled as such.
4. **Uniform interface**: resources identified by URIs, manipulated through representations, self-descriptive messages, and hypermedia links.
5. **Layered system**: proxies and load balancers can sit in between.
6. **Code on demand** (optional).

### Methods

| Method | Use | Safe | Idempotent |
|---|---|---|---|
| GET | Read | Yes | Yes |
| POST | Create or process | No | No |
| PUT | Replace (or create at a known URI) | No | Yes |
| PATCH | Partial update | No | Not necessarily |
| DELETE | Remove | No | Yes |

**Safe** means it does not change state. **Idempotent** means repeating the request has the same effect as doing it once.

### Status codes

| Code | Meaning |
|---|---|
| 200 / 201 / 204 | OK / created / success with no body |
| 400 / 401 / 403 / 404 | Bad request / not authenticated / not allowed / not found |
| 409 / 429 | Conflict / too many requests |
| 500 / 503 | Server error / service unavailable |

## SOAP compared with REST

| Point | SOAP | REST |
|---|---|---|
| Kind | Protocol | Architectural style |
| Format | XML | Any, usually JSON |
| Contract | WSDL | Often OpenAPI, optional |
| Caching | Hard, mostly POST | Natural with GET |
| Weight | Heavy | Light |

## Worked example 1: design a REST API for virtual servers

| Action | Request | Success |
|---|---|---|
| List servers | `GET /servers` | 200 |
| Create a server | `POST /servers` | 201 |
| Read one | `GET /servers/42` | 200 |
| Change its size | `PATCH /servers/42` | 200 |
| Delete it | `DELETE /servers/42` | 204 |

Use nouns in URIs (`/servers`), not verbs (`/createServer`).

## Worked example 2: a runnable API and client

This uses only the Python standard library.

```python
import json, threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.request import Request, urlopen

servers = {}

class Handler(BaseHTTPRequestHandler):
    def send(self, code, body):
        data = json.dumps(body).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        self.send(200, servers)

    def do_PUT(self):
        name = self.path.split("/")[-1]
        length = int(self.headers["Content-Length"])
        created = name not in servers
        servers[name] = json.loads(self.rfile.read(length))
        self.send(201 if created else 200, servers[name])

    def log_message(self, *args):
        pass

httpd = HTTPServer(("127.0.0.1", 0), Handler)
threading.Thread(target=httpd.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{httpd.server_port}/servers"

for attempt in (1, 2):
    req = Request(base + "/web1", data=b'{"vcpu": 2}', method="PUT")
    print("PUT attempt", attempt, urlopen(req).status)
print(urlopen(base).read().decode())
httpd.shutdown()
```

Output:

```text
PUT attempt 1 201
PUT attempt 2 200
{"web1": {"vcpu": 2}}
```

The second PUT changed nothing: there is still one server. That is idempotence. Two identical POSTs would normally create two.

## Securing and limiting APIs

- **Authentication**: an API key, a signed request (AWS signs requests with access keys) or an OAuth bearer token, always over TLS.
- **Authorisation**: check what the caller may do on this particular resource.
- **Rate limiting**: protect the service; reply 429 when exceeded.
- **Versioning**: for example `/v1/servers`, so old clients keep working.

## Worked example 3: token bucket rate limit

A bucket holds at most 10 tokens and refills at 2 per second. It starts full.

| Time | Requests | Tokens before | Allowed | Rejected (429) |
|---|---|---|---|---|
| 0 s | 30 | 10 | 10 | 20 |
| 3 s | 8 | 6 | 6 | 2 |
| 10 s | 4 | 10 (refill of 14 is capped) | 4 | 0 |

## Common mistakes

- Calling REST a protocol.
- Using GET to change data.
- Saying idempotent means "returns the same response". It is about the effect on the server; the status code above differed.
- Confusing 401 (who are you) with 403 (you may not).

## Exam notes

**Memorise**

- [ ] WSDL, SOAP, UDDI
- [ ] REST constraints; stateless
- [ ] Method table with idempotence

**Likely questions**

1. **Why does statelessness help scaling?**
   Any server can handle any request, so a load balancer can spread them freely.
2. **Which HTTP methods are idempotent?**
   GET, PUT, DELETE (also HEAD and OPTIONS).
3. **What describes a SOAP service's interface?**
   WSDL.
