---
title: "UDP: The Simple Demultiplexer"
summary: "Covers transport layer goals, the UDP header, pseudo-header checksum with a worked example, port ranges, demultiplexing and why applications choose UDP."
---

# UDP: The Simple Demultiplexer

IP delivers a packet from **one host to another**. A host runs many programs at once, so something must decide which program receives the packet. **UDP** adds exactly that (port numbers) and very little else.

---

## 1. What an End-to-End (Transport) Protocol Does

| Layer | Delivery scope | Address used |
| --- | --- | --- |
| Data link | Node to node (one link) | MAC address |
| Network (IP) | Host to host | IP address |
| Transport | **Process to process** | **Port number** |

Applications would like the transport layer to offer:

- Guaranteed, in-order delivery with at most one copy of each message.
- Arbitrarily large messages.
- Synchronisation between sender and receiver.
- Flow control, so the receiver is not overwhelmed.
- Support for many processes per host.

IP (best effort) may drop, reorder, duplicate and delay packets, and limits packet size. A transport protocol turns this weak service into whatever the application needs.

- **UDP** adds only demultiplexing and an error check.
- **TCP** adds nearly everything in the list above.

---

## 2. UDP in One Line

**UDP (User Datagram Protocol, RFC 768)** is a **connectionless, unreliable, message-oriented** transport protocol.

| Property | Meaning |
| --- | --- |
| **Connectionless** | No handshake, no teardown, no per-connection state |
| **Unreliable** | No ACKs, no retransmission, no ordering, no duplicate removal |
| **Message-oriented** | One send produces one datagram, and one receive returns that whole datagram |
| **No flow control** | A fast sender can overflow the receiver queue, and extra datagrams are dropped |
| **No congestion control** | The sending rate is whatever the application chooses |

> [!TIP]
> Message boundaries are preserved by UDP and destroyed by TCP. Two UDP sends of 100 B arrive as two 100 B datagrams (if neither is lost). Two TCP sends of 100 B may arrive as one 200 B read.

---

## 3. The 8-Byte UDP Header

```text
 0                              16                             31
+-------------------------------+-------------------------------+
|          Source Port          |        Destination Port       |
+-------------------------------+-------------------------------+
|            Length             |            Checksum           |
+-------------------------------+-------------------------------+
|                          Data (payload)                       |
+---------------------------------------------------------------+
```

| Field | Size | Meaning |
| --- | --- | --- |
| **Source Port** | 16 bits | Sender process, used for the reply. May be 0 if no reply is expected |
| **Destination Port** | 16 bits | Receiving process |
| **Length** | 16 bits | Header **plus** data in bytes. Minimum value is 8 |
| **Checksum** | 16 bits | Error detection over pseudo-header, header and data |

**Payload limits over IPv4:**

$$\text{Max UDP data} = 65535 - 20\ (\text{IP header}) - 8\ (\text{UDP header}) = 65507 \text{ bytes}$$

- A datagram larger than the path MTU is fragmented by IP. Losing one fragment loses the whole datagram.
- Applications usually keep datagrams below about 1472 B on Ethernet (1500 − 20 − 8).

---

## 4. The Checksum and the Pseudo-Header

### Why a pseudo-header?

UDP ports alone do not prove the datagram reached the right **host**. The checksum therefore also covers selected IP header fields, which catches misdelivery caused by a corrupted address.

The pseudo-header is **used only in the calculation**. It is never transmitted.

### IPv4 pseudo-header (12 bytes)

```text
 0                8               16                             31
+---------------------------------------------------------------+
|                       Source IP address                       |
+---------------------------------------------------------------+
|                     Destination IP address                    |
+----------------+----------------+-----------------------------+
|      Zero      |  Protocol (17) |          UDP Length         |
+----------------+----------------+-----------------------------+
```

Size: 4 + 4 + 1 + 1 + 2 = **12 bytes**.

### Algorithm (Internet checksum)

- Set the checksum field to 0.
- Concatenate pseudo-header, UDP header and data.
- If the total length is odd, pad with one zero byte (not transmitted).
- Add all 16-bit words using **ones' complement addition** (wrap any carry back into the low bit).
- Take the **ones' complement** (invert all bits) of the sum.

### Checksum rules

- In IPv4 the checksum is **optional**: a transmitted value of `0x0000` means "not computed".
- If the computed result happens to be `0x0000`, send `0xFFFF` instead.
- In IPv6 the UDP checksum is **mandatory** (with narrow tunnelling exceptions), because IPv6 has no header checksum.
- A datagram with a bad checksum is **silently discarded**.

---

## 5. Worked Checksum Example

**Given:** source `192.168.1.10:50000`, destination `192.168.1.20:53`, data = ASCII `HELLO` (5 bytes).

**UDP Length** = 8 + 5 = **13** (`0x000D`). One zero byte is padded after `O` for the calculation.

| Part | 16-bit word(s) | Running ones' complement sum |
| --- | --- | --- |
| Source IP | `C0A8`, `010A` | `C1B2` |
| Destination IP | `C0A8`, `0114` | `836F` |
| Zero and protocol | `0011` | `8380` |
| UDP length (pseudo-header) | `000D` | `838D` |
| Source port 50000 | `C350` | `46DE` |
| Destination port 53 | `0035` | `4713` |
| Length (UDP header) | `000D` | `4720` |
| Checksum placeholder | `0000` | `4720` |
| `HE` | `4845` | `8F65` |
| `LL` | `4C4C` | `DBB1` |
| `O` plus pad | `4F00` | `2AB2` |

$$\text{Checksum} = \overline{\text{0x2AB2}} = \text{0xD54D}$$

**Receiver check:** add all the same words including `0xD54D`. The result is `0xFFFF`, so no error is detected.

The same calculation in Python (standard library only):

```python
import struct

def ones_complement_sum(buf):
    if len(buf) % 2:
        buf += b"\x00"
    total = 0
    for (word,) in struct.iter_unpack("!H", buf):
        total += word
        total = (total & 0xFFFF) + (total >> 16)
    return total

data = b"HELLO"
length = 8 + len(data)
pseudo = bytes([192, 168, 1, 10, 192, 168, 1, 20]) + struct.pack("!BBH", 0, 17, length)
header = struct.pack("!HHHH", 50000, 53, length, 0)

checksum = ~ones_complement_sum(pseudo + header + data) & 0xFFFF
print(hex(checksum))   # 0xd54d
```

---

## 6. Ports and Port Ranges

A **port** is a 16-bit number (0 to 65535) that identifies an endpoint on a host.

| Range | Name | Use |
| --- | --- | --- |
| 0 to 1023 | **Well-known** | Assigned by IANA to standard services, usually need admin rights to bind |
| 1024 to 49151 | **Registered** | Listed with IANA to avoid clashes |
| 49152 to 65535 | **Dynamic / ephemeral** | Picked temporarily for clients |

> [!NOTE]
> These are the IANA ranges. Operating systems may use a different ephemeral range (Linux defaults to 32768 to 60999).

**UDP ports worth memorising:**

| Port | Service |
| --- | --- |
| 53 | DNS |
| 67 / 68 | DHCP server / client |
| 69 | TFTP |
| 123 | NTP |
| 161 / 162 | SNMP agent / traps |
| 520 | RIP |
| 443 | QUIC (HTTP/3) |

**How a client finds a server port:** well-known ports, or a lookup service such as the **port mapper** used by SunRPC.

---

## 7. Demultiplexing

### UDP: keyed on the destination

A UDP socket is identified by **(destination IP, destination port)**. Datagrams from many different clients land in the **same queue**, and the server reads the source address to know whom to answer.

### TCP: keyed on the 4-tuple

A TCP connection is identified by **(source IP, source port, destination IP, destination port)**. A web server can hold thousands of connections on port 80, each with its own socket.

```mermaid
flowchart TB
    IP["IP layer: protocol field 17"] --> UDP["UDP: read destination port"]
    UDP --> Q53["Queue for port 53: DNS server"]
    UDP --> Q161["Queue for port 161: SNMP agent"]
    UDP --> Q50000["Queue for port 50000: client app"]
    UDP -.->|"no socket on port"| ICMP["Drop and send ICMP Port Unreachable"]
```

**Queue behaviour:**

- Each port has an incoming message queue of limited size.
- If the queue is full, new datagrams are **dropped** with no notice to the sender.
- If no process is bound to the port, the datagram is discarded and ICMP "Port Unreachable" is usually returned.

---

## 8. Why Applications Still Choose UDP

- **No connection setup delay:** a request and reply take one RTT.
- **Small header:** 8 B versus at least 20 B for TCP.
- **No server state:** one socket can serve very many clients.
- **No head-of-line blocking:** a lost packet does not delay later ones.
- **Application control:** the application decides what to retransmit and when to send.
- **Multicast and broadcast support:** TCP supports only unicast.

| Application | Why UDP fits |
| --- | --- |
| **DNS** | Tiny request and reply, the client simply retries |
| **DHCP** | The client has no IP address yet and must broadcast |
| **SNMP** | Lightweight monitoring that should work on a struggling network |
| **VoIP, live video** | A late packet is useless, so retransmission does not help |
| **Online games** | Newest state matters more than old state |
| **QUIC (HTTP/3)** | Builds reliability, streams and encryption in user space on top of UDP |

> [!IMPORTANT]
> "UDP is unreliable" does not mean applications using it are unreliable. TFTP, DNS and QUIC add their own recovery above UDP.

---

## 9. Common Mistakes

- **Mistake 1: Saying the pseudo-header is sent on the wire.** It only takes part in the checksum.
- **Mistake 2: Saying the pseudo-header is 8 bytes.** The IPv4 one is **12 bytes**. 8 bytes is the UDP header.
- **Mistake 3: Treating Length as data length only.** It includes the 8-byte header.
- **Mistake 4: Forgetting the end-around carry** when summing 16-bit words.
- **Mistake 5: Saying UDP has no error detection.** It detects errors through the checksum. It does not **recover** from them.

---

## 10. Exam Notes

### Checklist

- [ ] Transport layer gives process-to-process delivery
- [ ] UDP header: Source Port, Destination Port, Length, Checksum (16 bits each, 8 B total)
- [ ] Pseudo-header: source IP, destination IP, zero, protocol 17, UDP length (12 B)
- [ ] Port ranges: 0 to 1023, 1024 to 49151, 49152 to 65535
- [ ] Max UDP payload over IPv4: 65507 B
- [ ] UDP demux uses destination address and port, TCP uses the 4-tuple

### Likely Questions

1. **Why does UDP include a pseudo-header in its checksum?**
   To verify that the datagram arrived at the intended host and protocol. It covers the IP addresses, protocol number and UDP length.

2. **A UDP datagram has Length = 120. How much data does it carry?**
   120 − 8 = **112 bytes**.

3. **What happens when a datagram arrives for a port with no listener?**
   It is discarded, and the host normally sends ICMP Destination Unreachable (port unreachable).

4. **Give two reasons for choosing UDP over TCP for voice calls.**
   Retransmitted audio arrives too late to play, and UDP avoids the delay caused by in-order delivery and rate throttling.
