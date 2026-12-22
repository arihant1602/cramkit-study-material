---
title: "Alternative Design Choices: SCTP"
summary: "Limits of TCP and UDP, SCTP multi-streaming, multi-homing, cookie handshake, shutdown and packet format, with a UDP, TCP, SCTP and QUIC comparison."
---

# Alternative Design Choices: SCTP

TCP and UDP are two points in a larger design space. **SCTP (Stream Control Transmission Protocol, RFC 9260)** picks a different mix.

---

## 1. Design Choices in Transport Protocols

| Choice | Options | TCP | UDP |
| --- | --- | --- | --- |
| Data model | Byte stream or messages | Byte stream | Messages |
| Delivery | Reliable or best effort | Reliable | Best effort |
| Ordering | Strict, partial or none | Strict | None |
| Setup | Connection or connectionless | Connection | Connectionless |
| Window | Window-based or rate-based | Window | None |

**Where they hurt:**

| Limitation | Effect |
| --- | --- |
| TCP has no message boundaries | Applications must add framing |
| TCP strict ordering | One lost segment stalls everything behind it (**head-of-line blocking**) |
| TCP tied to one IP address pair | Losing that interface breaks the connection |
| TCP handshake state | Open to **SYN flooding** without extra measures |
| UDP gives no reliability or congestion control | Each application must build its own |

SCTP was designed first for carrying **telephone signalling** (SS7) over IP, where these limits matter.

---

## 2. SCTP Core Features

- **Connection-oriented and reliable**, with congestion and flow control similar to TCP.
- **Message-oriented**, so boundaries are preserved.
- **Multi-streaming** inside one association.
- **Multi-homing** across several IP addresses.
- **Four-way handshake** with a signed cookie.
- Optional **unordered delivery** per message.

An SCTP connection is called an **association**. It runs directly over IP with protocol number **132**.

---

## 3. Multi-Streaming

One association carries several independent **streams**. Order is maintained **within** a stream, not across streams.

```mermaid
flowchart LR
    subgraph A["One SCTP association"]
        S0["Stream 0: M1, M2, M3"]
        S1["Stream 1: N1, N2 (N1 lost)"]
        S2["Stream 2: K1, K2"]
    end
    S0 --> D0["Delivered at once"]
    S1 --> D1["Waits for retransmitted N1"]
    S2 --> D2["Delivered at once"]
```

**Example:** a web page with three images. Over one TCP connection, a loss in image 1 delays images 2 and 3. Over three SCTP streams, only image 1 waits.

Two numbers keep this working:

- **TSN (Transmission Sequence Number):** counts data chunks across the whole association and is used for reliability.
- **SSN (Stream Sequence Number):** orders messages within one stream.

---

## 4. Multi-Homing

Each end may have several IP addresses, all listed at setup.

- One path is **primary** and carries data.
- Other paths are monitored with **HEARTBEAT** chunks.
- If the primary fails repeatedly, traffic **fails over** to an alternate, and the association survives.

```mermaid
flowchart LR
    A1["Host A: interface 1"] -->|"primary path"| B1["Host B: interface 1"]
    A2["Host A: interface 2"] -.->|"backup path"| B2["Host B: interface 2"]
```

> [!NOTE]
> Base SCTP uses multi-homing for **failover**, not for load sharing across both paths.

---

## 5. Four-Way Handshake with Cookie

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    C->>S: INIT (my tag, streams, initial TSN)
    Note over S: builds signed State Cookie, keeps no state
    S->>C: INIT ACK (server tag, State Cookie)
    C->>S: COOKIE ECHO (data may be bundled)
    Note over S: verifies signature, allocates state
    S->>C: COOKIE ACK (data may be bundled)
    Note over C,S: ESTABLISHED
```

**Why this stops SYN-flood style attacks:**

- The server stores **nothing** after INIT. All needed information is inside the cookie.
- The cookie carries a **message authentication code** and a timestamp, so it cannot be forged or replayed later.
- A spoofed source address never receives the INIT ACK, so it cannot echo the cookie.

**Cost:** data can flow from the third message, so there is little extra delay compared with TCP.

The **verification tag** exchanged here must appear in every later packet, which blocks blind injection and stale packets.

---

## 6. Three-Way Shutdown

```mermaid
sequenceDiagram
    participant A as Closer
    participant B as Peer
    A->>B: SHUTDOWN
    Note over B: sends any remaining queued data first
    B->>A: SHUTDOWN ACK
    A->>B: SHUTDOWN COMPLETE
```

- Both directions close together: there is **no half-close**, unlike TCP.
- Data already queued is delivered before the shutdown completes.
- **ABORT** is the abrupt equivalent of TCP's RST.

---

## 7. Packet and Chunk Format

An SCTP packet is a **12-byte common header** followed by one or more **chunks**.

```text
+-------------------------------+-------------------------------+
|          Source Port          |       Destination Port        |
+-------------------------------+-------------------------------+
|                       Verification Tag                        |
+---------------------------------------------------------------+
|                      Checksum (CRC32c)                        |
+---------------------------------------------------------------+
|                Chunk 1 (control or data)                      |
+---------------------------------------------------------------+
|                Chunk 2 (control or data)                      |
+---------------------------------------------------------------+
```

**Every chunk starts with:** Type (8 bits), Flags (8 bits), Length (16 bits), followed by the value, padded to 4 bytes.

**DATA chunk fields:** TSN (32 bits), Stream Identifier (16 bits), Stream Sequence Number (16 bits), Payload Protocol Identifier (32 bits), then user data.

| Type | Chunk | Role |
| --- | --- | --- |
| 0 | DATA | User data |
| 1 | INIT | Start association |
| 2 | INIT ACK | Reply with cookie |
| 3 | SACK | Selective acknowledgment |
| 4 / 5 | HEARTBEAT / HEARTBEAT ACK | Path monitoring |
| 6 | ABORT | Abrupt close |
| 7 / 8 | SHUTDOWN / SHUTDOWN ACK | Graceful close |
| 10 / 11 | COOKIE ECHO / COOKIE ACK | Complete handshake |
| 14 | SHUTDOWN COMPLETE | Final step |

**Bundling:** several chunks (for example a SACK and DATA) can share one packet.

---

## 8. UDP vs. TCP vs. SCTP

| Feature | UDP | TCP | SCTP |
| --- | --- | --- | --- |
| IP protocol number | 17 | 6 | 132 |
| Connection | None | Connection | Association |
| Header | 8 B | 20 to 60 B | 12 B plus chunk headers |
| Data model | Message | Byte stream | Message |
| Reliability | No | Yes | Yes (partial reliability is an extension) |
| Ordering | None | Strict | Per stream, or unordered |
| Flow control | No | Yes | Yes |
| Congestion control | No | Yes | Yes |
| Multi-streaming | No | No | Yes |
| Multi-homing | No | No | Yes |
| Setup | None | 3-way | 4-way with cookie |
| Teardown | None | FIN in each direction | 3-way |
| Half-close | Not applicable | Yes | No |
| SYN flood resistance | Not applicable | Needs SYN cookies | Built in |
| Checksum | Internet checksum | Internet checksum | CRC32c |
| Typical use | DNS, VoIP | Web, email, file transfer | Telecom signalling |

---

## 9. Modern Context: QUIC

SCTP is rare on the public Internet because many NATs and firewalls only pass TCP and UDP, and operating system and API support is uneven.

**QUIC (RFC 9000)** takes similar ideas and runs **inside UDP**:

- Multiple independent streams, so loss in one does not block others.
- Encryption (TLS 1.3) built in, with a 1-RTT setup and optional 0-RTT resumption.
- **Connection IDs** let a connection survive a change of IP address (for example Wi-Fi to mobile).
- Implemented in user space, so it can evolve without kernel updates.
- Used by HTTP/3.

Unlike SCTP, QUIC streams are **byte streams**, not message streams.

---

## 10. Common Mistakes

- **Mistake 1: Calling SCTP's handshake a 3-way handshake.** Setup is **4-way**, shutdown is 3-way.
- **Mistake 2: Thinking multi-streaming means multiple connections.** It is one association with one congestion state per path.
- **Mistake 3: Confusing TSN and SSN.**
- **Mistake 4: Saying multi-homing balances load** in base SCTP. It provides failover.
- **Mistake 5: Saying QUIC is built on SCTP.** It runs over UDP.

---

## 11. Exam Notes

### Checklist

- [ ] Message-oriented, multi-streaming, multi-homing
- [ ] INIT, INIT ACK, COOKIE ECHO, COOKIE ACK
- [ ] SHUTDOWN, SHUTDOWN ACK, SHUTDOWN COMPLETE
- [ ] 12 B common header: ports, verification tag, CRC32c
- [ ] Comparison table with TCP and UDP

### Likely Questions

1. **How does SCTP resist SYN flooding?**
   The server keeps no state after INIT. It sends a signed cookie and allocates resources only when the cookie is echoed correctly.

2. **What is head-of-line blocking and how does SCTP reduce it?**
   A lost segment delays all later data in an ordered stream. SCTP orders each stream separately, so only the affected stream waits.

3. **What is multi-homing?**
   One association using several IP addresses per end, with failover to an alternate path.

4. **Name two features SCTP shares with TCP and two it shares with UDP.**
   With TCP: reliability and congestion control. With UDP: message boundaries and the option of unordered delivery.
