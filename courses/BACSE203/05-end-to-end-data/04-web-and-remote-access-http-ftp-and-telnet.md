---
title: "Web and Remote Access: HTTP, FTP and Telnet"
summary: "HTTP messages, methods, status codes and connection timing numericals, FTP active and passive modes, and Telnet with its network virtual terminal."
---

# Web and Remote Access: HTTP, FTP and Telnet

All three are application protocols over TCP. **HTTP** fetches web resources, **FTP** transfers files and **Telnet** gives a remote terminal.

| Protocol | Port | Connections | State on server |
| --- | --- | --- | --- |
| HTTP / HTTPS | 80 / 443 | One or more | Stateless |
| FTP | 21 control, 20 data (active) | Two kinds | Stateful |
| Telnet | 23 | One | Stateful |

---

## 1. The Web and URLs

```text
https://www.example.com:443/notes/unit5.html?lang=en#dns
scheme   host            port path           query   fragment
```

A page load: resolve the host with DNS, open TCP (and TLS for HTTPS), send a request, read the response, then fetch embedded objects. The fragment is not sent to the server.

---

## 2. HTTP Messages

HTTP semantics are defined in RFC 9110 and the HTTP/1.1 message syntax in RFC 9112.

### 2.1 Request

```text
GET /notes/unit5.html HTTP/1.1
Host: www.example.com
User-Agent: ExampleBrowser/1.0
Accept: text/plain
Connection: keep-alive

```

Format: request line (method, target, version), header lines, blank line, optional body. `Host` is mandatory in HTTP/1.1.

### 2.2 Response

```text
HTTP/1.1 200 OK
Date: Tue, 22 Dec 2026 04:30:00 GMT
Content-Type: text/plain; charset=utf-8
Content-Length: 22
Last-Modified: Mon, 21 Dec 2026 09:00:00 GMT

Unit 5 notes are here.
```

`Content-Length` counts the bytes of the body, here 22.

### 2.3 Methods

| Method | Purpose | Safe | Idempotent |
| --- | --- | --- | --- |
| `GET` | Retrieve a resource | Yes | Yes |
| `HEAD` | Like GET but headers only | Yes | Yes |
| `POST` | Submit data for processing | No | No |
| `PUT` | Create or replace the target | No | Yes |
| `DELETE` | Remove the target | No | Yes |
| `PATCH` | Partial modification (RFC 5789) | No | No |
| `OPTIONS` | Ask what is supported | Yes | Yes |
| `TRACE` | Loop back the request | Yes | Yes |
| `CONNECT` | Create a tunnel through a proxy | No | No |

**Safe** means no intended change on the server. **Idempotent** means repeating it has the same intended effect as doing it once.

### 2.4 Status codes

| Code | Meaning |
| --- | --- |
| 100 | Continue |
| 101 | Switching Protocols |
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 206 | Partial Content |
| 301 | Moved Permanently |
| 302 | Found (temporary redirect) |
| 304 | Not Modified |
| 307 / 308 | Temporary / Permanent redirect, method kept |
| 400 | Bad Request |
| 401 | Unauthorized (authentication needed) |
| 403 | Forbidden |
| 404 | Not Found |
| 405 | Method Not Allowed |
| 429 | Too Many Requests |
| 500 | Internal Server Error |
| 502 | Bad Gateway |
| 503 | Service Unavailable |
| 504 | Gateway Timeout |

Classes: 1xx informational, 2xx success, 3xx redirection, 4xx client error, 5xx server error.

### 2.5 State and caching

- HTTP is stateless. **Cookies** (`Set-Cookie` from the server, `Cookie` from the client) link requests into a session.
- Caches reuse fresh responses, controlled by `Cache-Control` and `Expires`.
- A **conditional GET** sends `If-Modified-Since` or `If-None-Match` (with an `ETag`). If unchanged, the server answers `304` with no body.

---

## 3. Persistent and Non-persistent Connections

- **Non-persistent (HTTP/1.0 default):** one TCP connection per object.
- **Persistent (HTTP/1.1 default):** the connection stays open for more requests.
- **Pipelining:** several requests sent without waiting. Responses must return in order, and it is rarely used by browsers.

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    C->>S: "SYN"
    S-->>C: "SYN, ACK"
    C->>S: "ACK and GET request"
    S-->>C: "Response"
```

So one object on a new connection costs **2 RTT + transmission time**: one RTT for TCP setup, one for request and response.

### 3.1 Formulas

A base page references $N$ objects on the same server. Ignore transmission time and TLS.

| Scheme | Time |
| --- | --- |
| Non-persistent, serial | $2(N+1)\,RTT$ |
| Non-persistent, $k$ parallel connections for the objects | $\left(2 + 2\lceil N/k \rceil\right) RTT$ |
| Persistent, no pipelining | $(N+2)\,RTT$ |
| Persistent, pipelining | $3\,RTT$ |

### 3.2 Numerical 1

$N = 10$, $RTT = 100$ ms.

| Scheme | Calculation | Time |
| --- | --- | --- |
| Non-persistent serial | 22 RTT | 2200 ms |
| 5 parallel connections | $2 + 2 \times 2 = 6$ RTT | 600 ms |
| Persistent, no pipelining | 12 RTT | 1200 ms |
| Persistent, pipelining | 3 RTT | 300 ms |

### 3.3 Numerical 2: with transmission time

Same setup, a 10 Mbps link, base page 100 kB, each object 20 kB (1 kB = 1000 bytes).

- Base page: $800000 / 10^7 = 80$ ms.
- Each object: $160000 / 10^7 = 16$ ms, so 160 ms for all ten.

| Scheme | Calculation | Total |
| --- | --- | --- |
| Non-persistent serial | 2200 + 80 + 160 | 2440 ms |
| Persistent, no pipelining | 1200 + 80 + 160 | 1440 ms |
| Persistent, pipelining | 300 + 80 + 160 | 540 ms |

This model ignores TCP slow start.

### 3.4 HTTP/2 and HTTP/3

- **HTTP/2** (RFC 9113): binary framing, many streams multiplexed on one connection, header compression (HPACK). TCP loss still stalls all streams.
- **HTTP/3** (RFC 9114): runs over QUIC on UDP, so loss on one stream does not block the others.

---

## 4. FTP (RFC 959)

FTP uses a long-lived **control connection** (port 21) for commands and a separate **data connection** for each transfer or listing. Because control is separate from data, it is called **out-of-band** control.

### 4.1 Commands and replies

| Command | Meaning |
| --- | --- |
| `USER`, `PASS` | Log in |
| `PWD`, `CWD` | Show or change directory |
| `LIST` | Directory listing |
| `TYPE A` / `TYPE I` | ASCII or binary transfer |
| `PORT` / `PASV` | Choose active or passive mode |
| `RETR` / `STOR` | Download / upload |
| `DELE` | Delete a file |
| `QUIT` | End the session |

| Reply | Meaning |
| --- | --- |
| 150 | Opening data connection |
| 200 | Command okay |
| 220 | Service ready |
| 221 | Closing control connection |
| 226 | Transfer complete |
| 227 | Entering passive mode |
| 230 | User logged in |
| 331 | User name okay, need password |
| 425 | Cannot open data connection |
| 530 | Not logged in |
| 550 | File unavailable |

### 4.2 Active mode

The **server** opens the data connection, from port 20, to a port the client announced.

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    C->>S: "Control to port 21: PORT 10,0,0,7,200,10"
    S-->>C: "200 OK"
    C->>S: "RETR notes.pdf"
    S->>C: "Data connection from port 20 to client port 51210"
    S-->>C: "226 Transfer complete"
```

`PORT h1,h2,h3,h4,p1,p2` means address `h1.h2.h3.h4` and port $p_1 \times 256 + p_2$. Here $200 \times 256 + 10 = 51210$.

### 4.3 Passive mode

The **client** opens both connections.

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    C->>S: "Control to port 21: PASV"
    S-->>C: "227 Entering Passive Mode (203,0,113,5,195,80)"
    C->>S: "Data connection to server port 50000"
    C->>S: "RETR notes.pdf"
    S-->>C: "150, file data, then 226"
```

Port: $195 \times 256 + 80 = 50000$.

| Aspect | Active | Passive |
| --- | --- | --- |
| Who starts the data connection | Server | Client |
| Command | `PORT` | `PASV` |
| Client-side firewall or NAT | Usually blocks it | Works well |
| Server-side firewall | Simpler | Must allow a port range |

For IPv6, `EPRT` and `EPSV` are used (RFC 2428). Plain FTP sends passwords in clear text. **FTPS** adds TLS; **SFTP** is a different protocol that runs over SSH.

---

## 5. Telnet (RFC 854)

Telnet gives a remote terminal over TCP port 23.

### 5.1 Network Virtual Terminal

Different systems use different keyboards and line endings. Both ends translate to a common **NVT** format: 7-bit ASCII data in 8-bit bytes, with `CR LF` as end of line.

```mermaid
flowchart LR
    K["Local terminal"] --> C["Telnet client: local to NVT"]
    C -->|"TCP"| S["Telnet server: NVT to remote"]
    S --> P["Pseudo-terminal and shell"]
```

### 5.2 Commands and option negotiation

Control information travels **in band**, introduced by `IAC` (Interpret As Command, byte 255). A data byte of 255 is sent twice.

| Byte | Name | Meaning |
| --- | --- | --- |
| 255 | IAC | Next byte is a command |
| 251 | WILL | Sender wants to enable an option |
| 252 | WONT | Sender refuses or disables |
| 253 | DO | Sender asks the peer to enable |
| 254 | DONT | Sender asks the peer not to |
| 244 | IP | Interrupt process |

Options include Echo (1), Suppress Go Ahead (3), Terminal Type (24) and Window Size (31).

Example: the bytes `255 253 1` mean `IAC DO ECHO`; the peer replies `255 251 1`, `IAC WILL ECHO`.

### 5.3 Security

Telnet sends everything, including passwords, unencrypted and does not authenticate the server. **SSH** (port 22) replaces it with encryption, integrity and host-key checking.

Each keystroke may become its own tiny packet, which is the situation Nagle's algorithm addresses.

---

## 6. Common Mistakes

- **Counting only one RTT per object on a new connection.** TCP setup adds another.
- **Treating persistent and pipelined as the same thing.** Persistence reuses a connection; pipelining also removes the wait between requests.
- **Confusing 401 and 403.** 401 asks for authentication; 403 refuses even if you are known.
- **Saying FTP always uses port 20.** Only active mode does.
- **Calling Telnet secure because it needs a password.** The password travels in clear text.

---

## 7. Exam Notes

### Checklist

- [ ] HTTP request and response layout
- [ ] Safe and idempotent methods
- [ ] Status codes 200, 301, 302, 304, 400, 401, 403, 404, 500, 503
- [ ] All four timing formulas
- [ ] FTP two connections, `PORT` and `PASV` port calculation
- [ ] NVT, `IAC`, WILL, WONT, DO, DONT

### Likely Questions and Short Answers

1. **Why is HTTP called stateless?**
   The server need not remember earlier requests. Cookies add sessions on top.

2. **Time to fetch a page with 6 objects using persistent HTTP without pipelining, RTT 50 ms?**
   $(6+2) \times 50 = 400$ ms, ignoring transmission.

3. **Why is passive FTP preferred behind NAT?**
   Both connections are opened outward by the client.

4. **Decode `PORT 192,168,1,2,19,136`.**
   Address 192.168.1.2, port $19 \times 256 + 136 = 5000$.

5. **What is the NVT for?**
   A common character format so unlike systems can interoperate.
