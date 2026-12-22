---
title: "Remote Procedure Call"
summary: "RPC model and stub workflow, marshaling and XDR, SunRPC and gRPC, failure semantics, the BLAST, CHAN and SELECT protocols and differences from local calls."
---

# Remote Procedure Call

**RPC** lets a program call a procedure on **another machine** using the syntax of an ordinary local call.

---

## 1. Intuition

A local call:

```text
total = add(2, 3)
```

With RPC the line looks the same, but `add` runs on a server. Hidden machinery packs the arguments, sends them, waits, and unpacks the result.

It fits the **request/reply** pattern better than a byte stream does: one message out, one message back.

---

## 2. Architecture and Stub Workflow

| Component | Job |
| --- | --- |
| **Client** | Calls the procedure normally |
| **Client stub** | **Marshals** arguments into a message and later unmarshals the result |
| **RPC runtime** | Sends, retransmits, matches replies to requests |
| **Server stub** | Unmarshals arguments and calls the real procedure |
| **Server** | Does the work |

Stubs are usually **generated** by a compiler from an interface description (IDL).

```mermaid
sequenceDiagram
    participant C as Client
    participant CS as Client Stub
    participant CR as Client Runtime
    participant SR as Server Runtime
    participant SS as Server Stub
    participant S as Server
    C->>CS: 1. local call add(2, 3)
    CS->>CR: 2. marshal into request message
    CR->>SR: 3. request over the network
    SR->>SS: 4. deliver message
    SS->>S: 5. unmarshal and call add
    S->>SS: 6. return 5
    SS->>SR: 7. marshal reply
    SR->>CR: 8. reply over the network
    CR->>CS: 9. match reply to request
    CS->>C: 10. unmarshal and return 5
```

**Marshaling** (serialisation) converts in-memory values into a byte format both sides understand. Machines may differ in **byte order**, integer size and string representation.

---

## 3. Data Representation: XDR

**XDR (External Data Representation, RFC 4506)** is the encoding used by SunRPC.

- Big-endian.
- Every item occupies a multiple of **4 bytes**.
- A string is a 4-byte length, the bytes, then zero padding.

Example: the integer 7 and the string `hello`.

```python
import struct

def xdr_int(n):
    return struct.pack("!i", n)

def xdr_string(s):
    raw = s.encode()
    pad = (4 - len(raw) % 4) % 4
    return struct.pack("!I", len(raw)) + raw + b"\x00" * pad

msg = xdr_int(7) + xdr_string("hello")
print(msg.hex(" ", 4), len(msg))
# 00000007 00000005 68656c6c 6f000000 16
```

---

## 4. A Runnable RPC Example

Python's standard library ships XML-RPC, which shows the stub idea with no extra packages.

```python
import threading
from xmlrpc.client import ServerProxy
from xmlrpc.server import SimpleXMLRPCServer

server = SimpleXMLRPCServer(("127.0.0.1", 0), logRequests=False)
server.register_function(lambda a, b: a + b, "add")
threading.Thread(target=server.serve_forever, daemon=True).start()

port = server.server_address[1]
proxy = ServerProxy(f"http://127.0.0.1:{port}")  # client stub
print(proxy.add(2, 3))                            # prints 5
server.shutdown()
```

- `register_function` plays the role of the server stub table.
- `proxy.add` marshals the arguments into XML and sends them over HTTP.

---

## 5. RPC Systems in Brief

| System | Interface language | Encoding | Transport | Notes |
| --- | --- | --- | --- | --- |
| **SunRPC (ONC RPC)** | `.x` files (rpcgen) | XDR | UDP or TCP | Basis of NFS, port mapper on port 111 |
| **DCE/RPC** | IDL | NDR | Various | Used in Windows networking |
| **gRPC** | Protocol Buffers | Binary protobuf | HTTP/2 | Streaming, deadlines, many languages |

**SunRPC identifies a procedure by** program number, version number and procedure number. A **transaction ID (XID)** matches replies to requests.

---

## 6. Failures and Call Semantics

The hard case: the client sends a request and **no reply arrives**. It cannot tell which happened:

- The request was lost.
- The server crashed before executing.
- The server executed it, then crashed or the reply was lost.
- The server is just slow.

| Semantics | Guarantee | How achieved | Suitable for |
| --- | --- | --- | --- |
| **Maybe** | 0 or 1 execution, no retry | Send once | Unimportant calls |
| **At-least-once** | Executed one or more times if a reply arrives | Retransmit until reply | **Idempotent** operations |
| **At-most-once** | Executed zero or one time | Retransmit plus **duplicate filtering** and cached replies | Non-idempotent operations |
| **Exactly-once** | Exactly one execution | Needs durable state and atomic commit, cannot be guaranteed by messaging alone | The ideal |

**Idempotent** means repeating the operation has the same effect as doing it once.

| Operation | Idempotent |
| --- | --- |
| `read block 5` | Yes |
| `set balance = 100` | Yes |
| `withdraw 100` | No |
| `append line to file` | No |

**Making retries safe:** attach a unique request ID, have the server remember processed IDs and return the stored reply for a repeat.

---

## 7. BLAST, CHAN and SELECT (Peterson and Davie)

The textbook builds RPC from three small protocols, each solving one problem.

```mermaid
flowchart TB
    APP["Application stubs"] --> SEL["SELECT: pick the procedure"]
    SEL --> CHAN["CHAN: request and reply, at-most-once"]
    CHAN --> BLAST["BLAST: fragmentation and reassembly"]
    BLAST --> IP["IP"]
```

### BLAST (bulk transfer)

- Splits a large message into fragments and sends them **all back to back**.
- The receiver asks for **only the missing fragments**, using a bit mask in a Selective Retransmission Request (SRR).
- The sender keeps a copy for a limited time (a timer). It does **not** guarantee delivery.

Example: 6 fragments, numbers 3 and 5 lost. The SRR mask marks 1, 2, 4 and 6 as received, so only 3 and 5 are resent.

### CHAN (request/reply channel)

- A **channel** has one outstanding request at a time, so several channels give concurrency.
- A **reply acts as the ACK** of the request, and the next request acknowledges the previous reply.
- If the server is slow, it sends an explicit ACK, and the client can probe to check it is alive.
- A **message ID** detects duplicates and a **boot ID** detects a rebooted peer, giving **at-most-once** behaviour.

### SELECT (dispatch)

- Maps a **procedure number** to the right procedure.
- Manages the pool of CHAN channels, making a caller wait if all are busy.

> [!NOTE]
> This three-part decomposition appears in earlier editions of Peterson and Davie. It is a teaching model rather than a deployed Internet standard.

---

## 8. RPC vs. Local Procedure Call

| Aspect | Local call | Remote call |
| --- | --- | --- |
| Address space | Shared | Separate |
| **Pointers and references** | Work directly | Meaningless remotely, so data is copied |
| Global variables | Accessible | Not accessible |
| Latency | Nanoseconds | Microseconds to hundreds of milliseconds |
| Failure | Whole program fails | **Partial failure**: one side or the network fails alone |
| Execution count | Exactly once | Depends on semantics |
| **Binding** | At link time | At run time: the client must locate the server |
| Data format | Same machine | Must be marshaled |
| Security | Same trust domain | Needs authentication and encryption |

### Binding with a port mapper

1. The server registers (program, version, protocol) and its port with the **port mapper**.
2. The client asks the port mapper on port 111.
3. The client calls the returned port.

**Takeaway:** RPC gives **syntactic** similarity, not identical behaviour. Always set timeouts and decide what retries mean.

---

## 9. Common Mistakes

- **Mistake 1: Assuming a timeout means the call did not execute.**
- **Mistake 2: Retrying non-idempotent operations** without request IDs.
- **Mistake 3: Confusing at-most-once with at-least-once.**
- **Mistake 4: Passing a pointer and expecting the server to see the client's memory.**
- **Mistake 5: Treating TCP as enough for exactly-once.** A reconnect and retry can still execute twice.

---

## 10. Exam Notes

### Checklist

- [ ] Ten-step stub workflow and diagram
- [ ] Marshaling and XDR
- [ ] At-least-once, at-most-once, exactly-once, idempotency
- [ ] BLAST = fragmentation, CHAN = request and reply, SELECT = dispatch
- [ ] Local vs. remote differences

### Likely Questions

1. **What does a client stub do?**
   Marshals arguments, hands the request to the runtime, waits and unmarshals the result.

2. **Why is exactly-once hard?**
   After a lost reply or crash the client cannot know whether the call ran, and message exchange alone cannot settle it.

3. **Which semantics suit a money transfer?**
   At-most-once with unique request IDs, plus a durable transaction record on the server.

4. **What is the role of BLAST's SRR?**
   To request retransmission of only the missing fragments.
