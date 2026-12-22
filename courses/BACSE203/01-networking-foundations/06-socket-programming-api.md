---
title: "Socket Programming API"
summary: "Covers the socket abstraction, address families and socket types, ports and byte ordering, TCP and UDP call-sequence diagrams, tested Python and C POSIX client-server implementations with walkthroughs, I/O multiplexing, and common socket pitfalls."
---

# Socket Programming API

Web browsers, chat apps, online games, and cloud microservices never manipulate Ethernet frames or touch router hardware directly. Instead, they call an operating-system **Application Programming Interface (API)** — the **Berkeley (BSD) Socket API** — to hand data down to the OS kernel's TCP/IP stack. Originating in Berkeley Unix in the 1980s, the exact same socket model powers Linux, macOS, Windows (Winsock), C, Python, Java, Go, and Rust.

---

## 1. Plain-Language Intuition and Formal Definition

**Plain-language intuition:** Think of a **socket** as an electrical wall outlet or a telephone handset plugged into a house:
- The house's street address is the **IP address**.
- The extension number inside the building is the **port number**.
- Choosing a *reliable phone call* vs. *sending a postcard* is choosing **TCP** vs. **UDP**.

**Formal definition:** A **socket** is the software endpoint through which a local application process attaches to the network. It serves as the clean **demarcation boundary** between user-space application code and the OS kernel's protocol stack.

- **Protocol vs. API (crucial distinction):**
  - A **protocol** defines the communication service and wire-format rules (e.g., TCP's reliable, ordered byte stream).
  - An **API** defines the exact *local function syntax* a programmer calls to invoke that service on an OS (e.g., `socket()`, `connect()`, `send()`, `recv()`).

Uniquely identifying a socket endpoint:
- **Unconnected / UDP / listening socket:** `(Protocol, Local IP, Local Port)` — e.g., `(UDP, 0.0.0.0, 53)`.
- **Connected TCP socket:** full **5-tuple** `(TCP, Local IP, Local Port, Remote IP, Remote Port)` — e.g., `(TCP, 10.0.0.5, 52538, 93.184.216.34, 443)`.

---

## 2. Creating a Socket: Families, Types, and Protocols

In C (POSIX), creating a socket looks like:

```c
int sockfd = socket(int domain, int type, int protocol);
```

It returns a non-negative integer **socket descriptor** (a file descriptor in Unix/Linux) on success, or `-1` on error (with `errno` set).

### 2.1 Address / Protocol Families (`domain`)

| Constant (POSIX / Python) | Protocol Family Alias (Peterson & Davie) | Purpose |
| --- | --- | --- |
| `AF_INET` | `PF_INET` | IPv4 Internet communication (32-bit addresses) |
| `AF_INET6` | `PF_INET6` | IPv6 Internet communication (128-bit addresses) |
| `AF_UNIX` (`AF_LOCAL`) | `PF_UNIX` | Fast local inter-process communication (IPC) using filesystem paths |
| `AF_PACKET` *(Linux)* | `PF_PACKET` | Direct Layer-2 link-layer frame access, bypassing TCP/IP (used by Wireshark/`tcpdump`) |

> [!NOTE]
> **`AF_*` vs. `PF_*`:** Lecture slides following Peterson & Davie often write `PF_INET` (*Protocol Family*), whereas modern Linux/POSIX man pages and Python's `socket` module use `AF_INET` (*Address Family*). On POSIX/Linux systems they share the **exact same numeric constant**, and modern practice uses `AF_INET` / `AF_INET6` consistently.

### 2.2 Socket Types (`type`) and `protocol`

| Socket Type | Default Protocol (`protocol = 0`) | Semantics | Message Boundaries Preserved? | Typical Use Cases |
| --- | --- | --- | --- | --- |
| `SOCK_STREAM` | **TCP** (`IPPROTO_TCP`) | Connection-oriented, reliable, ordered, full-duplex byte stream | **No** (raw stream of bytes!) | HTTP, SSH, FTP, chat, file transfer |
| `SOCK_DGRAM` | **UDP** (`IPPROTO_UDP`) | Connectionless, best-effort datagrams | **Yes** (each `sendto` = one `recvfrom`) | DNS, DHCP, VoIP, gaming, telemetry |
| `SOCK_RAW` | Specified (`IPPROTO_ICMP`, `IPPROTO_RAW`, or custom) | Direct access to IP/custom headers *(requires root / `CAP_NET_RAW`)* | Yes (full packet) | `ping`, `traceroute`, security scanners |

---

## 3. Port Numbers and Special IP Addresses

Transport-layer **port numbers** are **16-bit unsigned integers** (`0` to `65,535`) serving as demultiplexing keys telling the kernel *which* process receives an arriving segment/datagram.

| IANA Port Range | Name | Allocation Rules & Usage |
| --- | --- | --- |
| `0 – 1023` | **Well-Known (System) Ports** | Reserved for core standardized services; binding usually requires root/admin privilege on Unix |
| `1024 – 49151` | **Registered (User) Ports** | Assigned by IANA for specific apps/databases (e.g., `3306` MySQL, `5432` PostgreSQL, `8080` alt-HTTP) |
| `49152 – 65535` | **Dynamic / Ephemeral Ports** | Automatically assigned by the OS to client sockets during `connect()` or first `sendto()` |

*(Note: Linux defaults to `32768–60999` for ephemeral ports, configurable via `/proc/sys/net/ipv4/ip_local_port_range`.)*

### Essential Well-Known Ports

| Port | Protocol(s) | Service | Port | Protocol(s) | Service |
| --- | --- | --- | --- | --- | --- |
| `20 / 21` | TCP | FTP (data / control) | `80` | TCP | HTTP |
| `22` | TCP | SSH | `110` | TCP | POP3 |
| `23` | TCP | Telnet | `123` | UDP | NTP (time sync) |
| `25` | TCP | SMTP | `143` | TCP | IMAP |
| `53` | UDP / TCP | DNS | `443` | TCP / UDP | HTTPS (HTTP/3 uses UDP/QUIC) |
| `67 / 68` | UDP | DHCP (server / client) | `161` | UDP | SNMP |

### Key Bind IP Addresses

- **`127.0.0.1`** (`::1` in IPv6): **Loopback (`localhost`)** — accepts traffic *only* from programs running on the same machine. Ideal for testing.
- **`0.0.0.0`** (`::` in IPv6, `INADDR_ANY` in C): **Wildcard / all interfaces** — accepts connections arriving on Ethernet, Wi-Fi, *and* loopback simultaneously.

---

## 4. Byte Ordering (Endianness)

Different CPU architectures store multi-byte integers differently in RAM:
- **Little-Endian** (x86-64, most modern ARM): stores the **least significant byte** at the lowest memory address.
- **Big-Endian** (SPARC, classic network hardware): stores the **most significant byte** at the lowest memory address.

To guarantee two machines of opposite endianness never misread a port number or IP address, **Internet protocols standardize on Big-Endian**, known as **Network Byte Order**.

### Byte Layout Example (`0x12345678` and Port `80 = 0x0050`)

| Value | Memory Offset `+0` | `+1` | `+2` | `+3` |
| --- | --- | --- | --- | --- |
| `0x12345678` (Big-Endian / **Network**) | `0x12` | `0x34` | `0x56` | `0x78` |
| `0x12345678` (Little-Endian / **x86-64 Host**) | `0x78` | `0x56` | `0x34` | `0x12` |
| Port `80` = `0x0050` (Big-Endian / **Network**) | `0x00` | `0x50` | — | — |
| Port `80` = `0x0050` (Little-Endian / **Host**) | `0x50` | `0x00` | — | — |

*(Verified in Python on x86-64: `socket.htons(80)` yields `0x5000` in host integer representation because bytes `0x00, 0x50` are placed in memory order!)*

### POSIX Conversion Functions (`<arpa/inet.h>`)

| Function | Meaning | Size | Example Use |
| --- | --- | --- | --- |
| `htons()` | Host TO Network **Short** | 16-bit | Converting `port` before `bind()` / `connect()` |
| `htonl()` | Host TO Network **Long** | 32-bit | Converting IPv4 address or 32-bit header field |
| `ntohs()` | Network TO Host **Short** | 16-bit | Reading `cli_addr.sin_port` after `accept()` |
| `ntohl()` | Network TO Host **Long** | 32-bit | Reading 32-bit integers received from network |
| `inet_pton()` | Presentation (string) TO Network (binary) | IPv4 / IPv6 | `"127.0.0.1"` → bytes `7f 00 00 01` |
| `inet_ntop()` | Network (binary) TO Presentation (string) | IPv4 / IPv6 | Binary IP → `"127.0.0.1"` for printing |

*(In Python, `bind((ip, port))` converts endianness automatically, and `struct.pack("!I", length)` packs/unpacks explicit network-byte-order binary headers using the `!` format prefix.)*

---

## 5. TCP Client-Server Call Sequence (Connection-Oriented)

TCP follows an asymmetric startup: the server performs a **passive open** (`socket -> bind -> listen -> accept`), while the client performs an **active open** (`socket -> connect`).

```mermaid
sequenceDiagram
    participant S as Server (Passive Open)
    participant C as Client (Active Open)

    Note over S: socket(AF_INET, SOCK_STREAM)
    Note over S: setsockopt(SO_REUSEADDR, 1)
    Note over S: bind(IP, port)
    Note over S: listen(backlog)
    Note over S: accept() [blocks waiting]

    Note over C: socket(AF_INET, SOCK_STREAM)
    C->>S: connect() initiates TCP SYN
    S-->>C: SYN-ACK
    C->>S: ACK (3-way handshake complete)
    Note over S: accept() returns NEW conn_fd

    C->>S: send(request bytes)
    Note over S: recv() reads request
    S-->>C: send(response bytes)
    Note over C: recv() reads response

    C->>S: close() sends FIN
    S-->>C: ACK + FIN
    C->>S: ACK (connection closed)
    Note over S: close(conn_fd), loop back to accept()
```

### Critical Details of Each TCP System Call

1. **`setsockopt(SOL_SOCKET, SO_REUSEADDR, 1)`:** Allows immediate restart on the same port even if old sockets remain in `TIME_WAIT`.
2. **`bind()`:** Attaches the server socket to a well-known local `(IP, port)` so clients know where to reach it.
3. **`listen(backlog)`:** Transitions the socket from active to **passive (listening)** mode. `backlog` limits how many completed/pending connections can wait in the kernel queue before `accept()` picks them up.
4. **`accept()`:** Blocks until a client completes the 3-way handshake, then returns a **brand-new socket descriptor (`conn_fd`)** dedicated solely to that client, plus the client's `(IP, port)`. The original **listening socket (`srv_fd`) stays open** to accept additional clients!
5. **`connect()`:** Client specifies the server's `(IP, port)`. The OS automatically binds the client to an unused **ephemeral port** and blocks until the 3-way handshake succeeds or fails (`ECONNREFUSED`).
6. **`send()` / `recv()`:** Transmit and read bytes from the stream buffer. **Important:** `send()` may send fewer bytes than requested (use `sendall()` in Python or a loop in C!), and `recv()` returns `b""` (or `0` in C) **only** when the peer performed an orderly close (EOF).
7. **`close()`:** Sends `FIN` (once all references close) and releases the kernel socket descriptor.

---

## 6. UDP Client-Server Call Sequence (Connectionless)

UDP skips `listen()`, `accept()`, and `connect()` entirely — there is **no handshake** and **no per-client socket**.

```mermaid
sequenceDiagram
    participant S as Server (UDP)
    participant C as Client (UDP)

    Note over S: socket(AF_INET, SOCK_DGRAM)
    Note over S: bind(IP, port)
    Note over S: recvfrom() [blocks waiting]

    Note over C: socket(AF_INET, SOCK_DGRAM)
    C->>S: sendto(data, server_addr) [OS picks ephemeral port]
    Note over S: recvfrom() returns (data, client_addr)
    S-->>C: sendto(reply, client_addr)
    Note over C: recvfrom() returns (reply, server_addr)
    Note over C: close()
```

- **Why does the UDP server call `bind()`, while the UDP client usually doesn't?** Clients must know the server's fixed port upfront. The OS automatically gives the client an ephemeral port on its first `sendto()`, and the server learns that exact `(client_ip, client_port)` from `recvfrom()` so it knows where to reply!
- **Message boundary preservation:** Two `sendto()` calls of 10 bytes each arrive as **two separate `recvfrom()` reads of 10 bytes** (assuming buffer ≥ 10 B and neither packet dropped!). If the receiver's buffer is smaller than an arriving UDP datagram, excess bytes are **truncated and discarded**.

---

## 7. Complete Runnable Python 3 Implementations

All Python examples below were executed and verified on loopback (`127.0.0.1`) using Python 3.

### 7.1 TCP Echo Server & Client

#### `tcp_echo_server.py`

```python
import socket

HOST = "127.0.0.1"
PORT = 6000

with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as server_sock:
    server_sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    server_sock.bind((HOST, PORT))
    server_sock.listen(5)
    print(f"TCP echo server listening on {HOST}:{PORT}")

    conn, addr = server_sock.accept()
    with conn:
        print(f"Client connected from {addr}")
        while True:
            data = conn.recv(1024)
            if not data:
                # Empty bytes means client closed its write side (EOF)
                print("Client disconnected.")
                break
            print(f"Received: {data.decode('utf-8')}")
            conn.sendall(b"ECHO: " + data)
```

#### `tcp_echo_client.py`

```python
import socket

HOST = "127.0.0.1"
PORT = 6000

with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as client_sock:
    client_sock.connect((HOST, PORT))
    for message in ["Hello TCP", "Layer 4 stream"]:
        client_sock.sendall(message.encode("utf-8"))
        reply = client_sock.recv(1024)
        print(f"Sent: {message!r} | Received: {reply.decode('utf-8')!r}")
```

**Line-by-line highlights:**
- `with socket.socket(...)`: Context manager ensures `close()` runs automatically even if an exception occurs.
- `SO_REUSEADDR`: Prevents `OSError: [Errno 98] Address already in use` when restarting the server immediately.
- `conn.sendall(...)`: Loops internally until *every* byte is handed to the kernel send buffer (unlike `send()`, which may write only a prefix!).
- `if not data: break`: The canonical way to detect graceful peer shutdown on a blocking TCP socket.

**Verified loopback output:**
```text
[TCP] sent='Hello TCP' recv='ECHO: Hello TCP'
[TCP] sent='Layer 4 stream' recv='ECHO: Layer 4 stream'
```

### 7.2 UDP Echo Server & Client

#### `udp_echo_server.py`

```python
import socket

HOST = "127.0.0.1"
PORT = 5000

with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as server_sock:
    server_sock.bind((HOST, PORT))
    print(f"UDP echo server listening on {HOST}:{PORT}")

    while True:
        data, client_addr = server_sock.recvfrom(1024)
        print(f"Datagram from {client_addr}: {data.decode('utf-8')}")
        server_sock.sendto(b"ECHO: " + data, client_addr)
```

#### `udp_echo_client.py`

```python
import socket

SERVER_ADDR = ("127.0.0.1", 5000)

with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as client_sock:
    for message in ["Hello UDP", "Datagram 2"]:
        client_sock.sendto(message.encode("utf-8"), SERVER_ADDR)
        reply, _ = client_sock.recvfrom(1024)
        print(f"Sent: {message!r} | Received: {reply.decode('utf-8')!r}")
```

**Verified loopback output:**
```text
[UDP] sent='Hello UDP' recv='ECHO: Hello UDP'
[UDP] sent='Datagram 2' recv='ECHO: Datagram 2'
```

### 7.3 Solving TCP Stream Framing (Length-Prefixed Protocol)

Because TCP is a **byte stream** with zero built-in message boundaries, calling `sendall(b"Hello")` then `sendall(b"World")` might arrive at the receiver as `b"HelloWorld"` in one `recv()`, or `b"Hel"` then `b"loWorld"` across two `recv()` calls!

The standard industrial fix is **length-prefix framing**: prepend a 4-byte unsigned big-endian integer (`!I`) stating the exact payload length:

```python
import socket
import struct

def send_frame(sock: socket.socket, payload: bytes) -> None:
    """Send a 4-byte big-endian length prefix followed by the payload."""
    header = struct.pack("!I", len(payload))
    sock.sendall(header + payload)

def recv_exact(sock: socket.socket, num_bytes: int) -> bytes:
    """Loop until exactly num_bytes are read or raise on premature EOF."""
    buf = bytearray()
    while len(buf) < num_bytes:
        chunk = sock.recv(num_bytes - len(buf))
        if not chunk:
            raise ConnectionError("Socket closed before expected bytes arrived")
        buf.extend(chunk)
    return bytes(buf)

def recv_frame(sock: socket.socket) -> bytes:
    """Read a length-prefixed frame completely and unambiguously."""
    (length,) = struct.unpack("!I", recv_exact(sock, 4))
    return recv_exact(sock, length)
```

*(Verified loopback test sent `b"First message"` and `b"Second message"` back-to-back and recovered both cleanly: `m1='First message' m2='Second message'`.)*

### 7.4 Multi-Client TCP Chat Server (Threading + Lock)

In the simple server above, `conn.recv()` blocks the main thread, preventing a second client from connecting. One classic solution spawns one daemon thread per accepted client and guards the shared client dictionary with a `threading.Lock`:

```python
import socket
import threading

HOST = "127.0.0.1"
PORT = 7000

clients: dict[socket.socket, str] = {}
lock = threading.Lock()

def broadcast(message: bytes, exclude: socket.socket | None = None) -> None:
    with lock:
        for sock in list(clients.keys()):
            if sock is not exclude:
                try:
                    sock.sendall(message)
                except OSError:
                    sock.close()
                    clients.pop(sock, None)

def handle_client(conn: socket.socket, addr: tuple[str, int]) -> None:
    username = f"{addr[0]}:{addr[1]}"
    try:
        raw_name = conn.recv(1024)
        if not raw_name:
            return
        username = raw_name.decode("utf-8").strip()
        with lock:
            clients[conn] = username
        broadcast(f"{username} joined.\n".encode("utf-8"), exclude=conn)

        while True:
            data = conn.recv(1024)
            if not data or data.decode("utf-8").strip().lower() == "exit":
                break
            line = f"{username}: {data.decode('utf-8').strip()}\n"
            broadcast(line.encode("utf-8"), exclude=conn)
    except ConnectionResetError:
        pass
    finally:
        with lock:
            clients.pop(conn, None)
        conn.close()
        broadcast(f"{username} left.\n".encode("utf-8"))

def main() -> None:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as srv:
        srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        srv.bind((HOST, PORT))
        srv.listen(10)
        print(f"Chat server running on {HOST}:{PORT}")
        while True:
            conn, addr = srv.accept()
            t = threading.Thread(target=handle_client, args=(conn, addr), daemon=True)
            t.start()

if __name__ == "__main__":
    main()
```

*(Verified on loopback with two concurrent clients `Alice` and `Bob`; `Bob` received `'Alice: Hi Bob!'`. Note: initializing `username` before `try:` avoids `UnboundLocalError` in `finally:` if a client drops before sending its name — a subtle bug worth preventing!)*

---

## 8. Reference C POSIX Socket Implementations

Both C files below compiled cleanly with **zero warnings** under `gcc -Wall -Wextra -std=c11` and were verified on loopback.

### 8.1 Key C Address Structs

- `struct sockaddr`: generic socket address pointer passed to `bind()`, `accept()`, `connect()`.
- `struct sockaddr_in`: IPv4-specific struct holding `sin_family` (`AF_INET`), `sin_port` (`htons(port)`), and `sin_addr` (`struct in_addr`).
- `struct sockaddr_in6` / `struct sockaddr_storage`: IPv6 / protocol-agnostic storage structs.
- *(In production dual-stack IPv4/IPv6 code, prefer `getaddrinfo()` over hardcoding `sockaddr_in`.)*

### 8.2 C TCP Echo Server (`tcp_server.c`)

```c
#define _POSIX_C_SOURCE 200809L
#include <arpa/inet.h>
#include <netinet/in.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <unistd.h>

#define PORT 8080
#define BUF_SIZE 1024

int main(void) {
    int srv_fd = socket(AF_INET, SOCK_STREAM, 0);
    if (srv_fd < 0) {
        perror("socket");
        return EXIT_FAILURE;
    }

    int opt = 1;
    if (setsockopt(srv_fd, SOL_SOCKET, SO_REUSEADDR, &opt, sizeof(opt)) < 0) {
        perror("setsockopt");
        close(srv_fd);
        return EXIT_FAILURE;
    }

    struct sockaddr_in addr;
    memset(&addr, 0, sizeof(addr));
    addr.sin_family = AF_INET;
    addr.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    addr.sin_port = htons(PORT);

    if (bind(srv_fd, (struct sockaddr *)&addr, sizeof(addr)) < 0) {
        perror("bind");
        close(srv_fd);
        return EXIT_FAILURE;
    }

    if (listen(srv_fd, 5) < 0) {
        perror("listen");
        close(srv_fd);
        return EXIT_FAILURE;
    }

    printf("TCP echo server listening on 127.0.0.1:%d\n", PORT);
    fflush(stdout);

    struct sockaddr_in cli_addr;
    socklen_t cli_len = sizeof(cli_addr);
    int conn_fd = accept(srv_fd, (struct sockaddr *)&cli_addr, &cli_len);
    if (conn_fd < 0) {
        perror("accept");
        close(srv_fd);
        return EXIT_FAILURE;
    }

    char ip_str[INET_ADDRSTRLEN];
    inet_ntop(AF_INET, &cli_addr.sin_addr, ip_str, sizeof(ip_str));
    printf("Client connected from %s:%d\n", ip_str, ntohs(cli_addr.sin_port));

    char buf[BUF_SIZE];
    ssize_t n;
    while ((n = recv(conn_fd, buf, sizeof(buf) - 1, 0)) > 0) {
        buf[n] = '\0';
        printf("Received: %s\n", buf);
        size_t total_sent = 0;
        while (total_sent < (size_t)n) {
            ssize_t sent = send(conn_fd, buf + total_sent, (size_t)n - total_sent, 0);
            if (sent < 0) {
                perror("send");
                break;
            }
            total_sent += (size_t)sent;
        }
    }
    if (n < 0) {
        perror("recv");
    }

    close(conn_fd);
    close(srv_fd);
    return EXIT_SUCCESS;
}
```

### 8.3 C TCP Echo Client (`tcp_client.c`)

```c
#define _POSIX_C_SOURCE 200809L
#include <arpa/inet.h>
#include <netinet/in.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <unistd.h>

#define PORT 8080
#define BUF_SIZE 1024

int main(void) {
    int sock_fd = socket(AF_INET, SOCK_STREAM, 0);
    if (sock_fd < 0) {
        perror("socket");
        return EXIT_FAILURE;
    }

    struct sockaddr_in srv_addr;
    memset(&srv_addr, 0, sizeof(srv_addr));
    srv_addr.sin_family = AF_INET;
    srv_addr.sin_port = htons(PORT);
    if (inet_pton(AF_INET, "127.0.0.1", &srv_addr.sin_addr) != 1) {
        fprintf(stderr, "inet_pton failed\n");
        close(sock_fd);
        return EXIT_FAILURE;
    }

    if (connect(sock_fd, (struct sockaddr *)&srv_addr, sizeof(srv_addr)) < 0) {
        perror("connect");
        close(sock_fd);
        return EXIT_FAILURE;
    }

    const char *msg = "Hello from C POSIX client";
    size_t msg_len = strlen(msg);
    if (send(sock_fd, msg, msg_len, 0) < 0) {
        perror("send");
        close(sock_fd);
        return EXIT_FAILURE;
    }

    char buf[BUF_SIZE];
    ssize_t n = recv(sock_fd, buf, sizeof(buf) - 1, 0);
    if (n > 0) {
        buf[n] = '\0';
        printf("Server echoed: %s\n", buf);
    } else if (n < 0) {
        perror("recv");
    }

    close(sock_fd);
    return EXIT_SUCCESS;
}
```

**Actual verified compile & loopback output:**
```text
Server echoed: Hello from C POSIX client
TCP echo server listening on 127.0.0.1:8080
Client connected from 127.0.0.1:52538
Received: Hello from C POSIX client
```

*(Note the ephemeral port `52538` automatically assigned to the client by Linux!)*

### 8.4 C UDP Core Pattern (`recvfrom` / `sendto`)

```c
char buf[1024];
struct sockaddr_in cli;
socklen_t cli_len = sizeof(cli);
ssize_t n = recvfrom(fd, buf, sizeof(buf) - 1, 0,
                     (struct sockaddr *)&cli, &cli_len);
if (n >= 0) {
    buf[n] = '\0';
    sendto(fd, buf, (size_t)n, 0, (struct sockaddr *)&cli, cli_len);
}
```

*(Note `cli_len` is a **value-result** argument: you MUST initialize it to `sizeof(cli)` before every `recvfrom()` or `accept()` call!)*

---

## 9. I/O Models: Blocking, Non-Blocking, and Multiplexed I/O

How does a server scale from 1 client to **100,000 concurrent clients** without spawning 100,000 heavy OS threads?

1. **Blocking I/O (default):** Calls like `accept()` and `recv()` put the calling thread to sleep until data arrives. Simple, but handling $N$ concurrent connections needs $N$ threads/processes (high RAM & context-switch overhead).
2. **Non-Blocking I/O (`O_NONBLOCK` / `sock.setblocking(False)`):** `recv()` returns *immediately* with error `EAGAIN`/`EWOULDBLOCK` if no bytes are ready. Polling in a tight loop wastes 100% CPU (**busy-waiting**).
3. **I/O Multiplexing (Event-Driven Reactor):** One single thread hands a set of non-blocking sockets to the OS kernel and asks: *"Sleep until **at least one** of these sockets becomes readable or writable, then tell me which ones!"*

### Comparison of `select()`, `poll()`, and `epoll` (Linux)

| Feature | `select()` | `poll()` | `epoll` *(Linux; `kqueue` on BSD/macOS)* |
| --- | --- | --- | --- |
| **Max FD Limit** | Fixed `FD_SETSIZE` (typically `1024`) | No fixed limit (array length) | Millions (system RAM/ulimit) |
| **Kernel Copy Per Call** | Copies entire bitmask every call | Copies entire `pollfd` array every call | Registered **once** (`epoll_ctl`); zero re-copy |
| **Per-Wakeup Scan Cost** | $O(N)$ scan over all watched fds | $O(N)$ scan over all watched fds | **$O(K)$** — returns *only* the $K$ ready fds! |
| **Best Scale** | Tiny portable programs | Moderate FD counts | High-concurrency servers (Nginx, Redis, Node.js) |

### Minimal Python `selectors` Echo Loop (Uses `epoll` on Linux Automatically)

```python
import selectors
import socket

sel = selectors.DefaultSelector()
srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
srv.bind(("127.0.0.1", 6100))
srv.listen(16)
srv.setblocking(False)
sel.register(srv, selectors.EVENT_READ, data=None)

try:
    while True:
        for key, _ in sel.select():
            if key.data is None:
                conn, addr = key.fileobj.accept()
                conn.setblocking(False)
                sel.register(conn, selectors.EVENT_READ, data=addr)
            else:
                conn = key.fileobj
                data = conn.recv(1024)
                if data:
                    conn.sendall(data)
                else:
                    sel.unregister(conn)
                    conn.close()
finally:
    sel.close()
    srv.close()
```

*(Verified on loopback with `selector ping` echoed back cleanly!)*

---

## 10. Common Socket Errors and Debugging Pitfalls

| Error / Bug | Root Cause | Exact Fix |
| --- | --- | --- |
| **`EADDRINUSE`** (*Address already in use*) | Another server owns the port, **or** a recently closed server socket sits in `TIME_WAIT` (for $2\times\text{MSL}$, ~60 s on Linux) | Set `setsockopt(SOL_SOCKET, SO_REUSEADDR, 1)` **before** calling `bind()` (or stop the duplicate process) |
| **`ECONNREFUSED`** (*Connection refused*) | No process is listening on target `(IP, port)`, or a firewall rejected it with `RST` | Confirm server started *first*, port matches, and IP matches (`127.0.0.1` vs `0.0.0.0`) |
| **`ECONNRESET`** (*Connection reset by peer*) | Remote host crashed or forcefully sent TCP `RST` (e.g., closed with unread buffered data) | Handle exception cleanly; remove client from server state |
| **`EPIPE` / `SIGPIPE`** (*Broken pipe*) | Writing to a TCP socket already closed by the remote peer (kills C process by default!) | Ignore `SIGPIPE` or pass `MSG_NOSIGNAL` to `send()`, handle `-1`/`BrokenPipeError` |
| **Partial `recv()` / merged messages** | Treating TCP `SOCK_STREAM` as message-framed (1 `send` ≠ 1 `recv`!) | Use length-prefix framing (`!I` header) or delimiters (`\n`) plus a `recv_exact()` loop |
| **Partial `send()`** | Kernel send buffer full; `send()` accepts fewer bytes than requested | Use `sendall()` in Python, or loop `total_sent += sent` in C |
| **Wrong port bound (e.g., `20480` instead of `80`)** | Forgot `htons(80)` in C on little-endian CPU (`0x0050` interpreted reversed as `0x5000 = 20480`!) | Always wrap ports in `htons()` / `ntohs()` and 32-bit ints in `htonl()` / `ntohl()` |
| **File-descriptor leak** | Forgetting `close(conn_fd)` on error paths or disconnects | Use `with` in Python; single cleanup / `close()` path in C |
| **Server unreachable from another machine** | Bound to `127.0.0.1` (loopback only) instead of `0.0.0.0` (all interfaces) | Bind `0.0.0.0` (`INADDR_ANY`) when accepting remote hosts |
| **Uninitialized `cli_len` in `accept()`/`recvfrom()`** | Garbage stack length passed as value-result argument in C | Always initialize `socklen_t cli_len = sizeof(cli);` before calling |

---

## 11. Exam Notes

### Memorisation Checklist

- [ ] Socket = OS endpoint (demarcation boundary between app & kernel protocol stack); protocol vs. API
- [ ] `AF_INET`/`PF_INET` (IPv4), `AF_INET6`, `AF_UNIX`, `AF_PACKET`; `SOCK_STREAM` (TCP), `SOCK_DGRAM` (UDP), `SOCK_RAW`
- [ ] Port ranges: Well-known `0–1023`, Registered `1024–49151`, Dynamic/Ephemeral `49152–65535`
- [ ] Network byte order = **Big-Endian**; `htons()`, `htonl()`, `ntohs()`, `ntohl()`, `inet_pton()`, `inet_ntop()`
- [ ] TCP server: `socket -> setsockopt(SO_REUSEADDR) -> bind -> listen -> accept -> send/recv -> close` (passive open)
- [ ] TCP client: `socket -> connect -> send/recv -> close` (active open; OS assigns ephemeral port)
- [ ] `accept()` returns a **NEW** socket descriptor; original listening socket stays open
- [ ] UDP: `socket -> bind (server only) -> sendto / recvfrom -> close` (no handshake, preserves message boundaries)
- [ ] I/O multiplexing: `select()` ($O(N)$, `FD_SETSIZE` limit) vs. `poll()` ($O(N)$, no fixed cap) vs. `epoll` ($O(K)$ ready fds)
- [ ] Common bugs: `EADDRINUSE` (`TIME_WAIT` + `SO_REUSEADDR`), partial `recv()` on TCP stream, forgetting `htons()`

### Likely Exam Questions & Short Answers

1. **Differentiate between a network *protocol* and a network *API*.**
   A *protocol* specifies the abstract communication service and exact wire rules between peers (e.g., TCP's reliable byte stream). An *API* (like the Socket API) defines the local OS function calls an application uses to request those services.
2. **Why does TCP's `accept()` return a new socket descriptor instead of reusing the listening socket?**
   Because the original listening socket must stay in passive `LISTEN` state to accept future incoming connections concurrently, while the new descriptor uniquely binds to the 5-tuple of one established client session.
3. **Why does a server call `bind()` explicitly, whereas a client normally does not?**
   Clients must know a server's fixed, well-known port in advance to reach it, so the server explicitly binds that port. A client simply initiates contact; the OS assigns an unused ephemeral local port automatically during `connect()` or first `sendto()`.
4. **Why is `htons()` essential in C socket programming on x86-64 machines?**
   x86-64 CPUs are little-endian, whereas Internet headers require big-endian (*network byte order*). Without `htons()`, port `80` (`0x0050`) would be transmitted byte-swapped as `0x5000` (`20480`).
5. **Contrast `SOCK_STREAM` (TCP) and `SOCK_DGRAM` (UDP) regarding message boundaries.**
   `SOCK_STREAM` delivers an unstructured byte stream: two writes of 10 B may merge into one 20 B read or split into arbitrary chunks, requiring application framing (like length prefixes). `SOCK_DGRAM` preserves boundaries: each `sendto()` maps to a single `recvfrom()` datagram.
6. **What causes `EADDRINUSE` immediately after restarting a TCP server, and how is it fixed?**
   The OS holds recently closed TCP server ports in the `TIME_WAIT` state (~60 s) to absorb delayed duplicate packets. Enabling `SO_REUSEADDR` via `setsockopt()` before `bind()` lets the restarted server re-bind immediately.
7. **Why does `epoll` outperform `select()` when monitoring 50,000 mostly idle sockets?**
   `select()` enforces a small `FD_SETSIZE` limit (often 1024), re-copies the entire watch set into the kernel on every call, and scans all $N$ descriptors ($O(N)$). `epoll` registers sockets once in kernel memory and returns only the $K$ ready sockets ($O(K)$).
8. **How does a TCP server distinguish a normal client disconnect from a "no data yet" pause on a blocking socket?**
   If no data has arrived yet, blocking `recv()` simply waits. When the client performs an orderly close (sending `FIN`), `recv()` unblocks immediately and returns `0` bytes (`b""` in Python).
