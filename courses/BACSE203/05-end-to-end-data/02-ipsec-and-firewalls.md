---
title: "IPsec and Firewalls"
summary: "IPsec protocols AH and ESP, transport and tunnel modes, security associations and IKEv2, followed by firewall types and a worked packet-filter rule table."
---

# IPsec and Firewalls

**IPsec** protects IP packets with cryptography. A **firewall** decides which packets are allowed to cross a boundary. They solve different problems and are often deployed on the same gateway.

---

## 1. IPsec Overview (RFC 4301)

IPsec works at the **network layer**, so applications are protected without being changed.

It has three parts:

- **Security protocols:** AH and ESP, which define how packets are protected.
- **Security associations:** the agreed keys and algorithms.
- **Key management:** IKEv2, which negotiates the associations.

| Service | AH (RFC 4302) | ESP (RFC 4303) |
| --- | --- | --- |
| IP protocol number | 51 | 50 |
| Integrity and origin authentication | Yes | Yes (optional but normally on) |
| Anti-replay | Yes | Yes, when integrity is on |
| Confidentiality | No | Yes |
| Covers outer IP header | Yes, immutable fields | No |
| Works through NAT | No | Yes, with UDP encapsulation on port 4500 |

AH breaks under NAT because its integrity check covers the source and destination IP addresses. Fields that routers legitimately change, such as TTL and header checksum, are treated as zero when AH computes the check.

---

## 2. Packet Formats

### 2.1 AH header

| Field | Size | Purpose |
| --- | --- | --- |
| Next Header | 8 bits | Protocol that follows |
| Payload Length | 8 bits | AH length in 32-bit words, minus 2 |
| Reserved | 16 bits | Zero |
| SPI | 32 bits | Selects the security association |
| Sequence Number | 32 bits | Anti-replay counter |
| ICV | Variable | Integrity check value |

With a 12-byte ICV, AH is 24 bytes and Payload Length is $24/4 - 2 = 4$.

### 2.2 ESP layout

| Part | Contents | Encrypted | Integrity protected |
| --- | --- | --- | --- |
| ESP header | SPI (4 bytes), Sequence Number (4 bytes) | No | Yes |
| IV (if the cipher needs one) | For example 16 bytes for AES-CBC | No | Yes |
| Payload | Transport segment or whole inner IP packet | Yes | Yes |
| ESP trailer | Padding (0 to 255), Pad Length (1), Next Header (1) | Yes | Yes |
| ICV | Integrity check value | No | It is the check itself |

The SPI and sequence number stay in clear text because the receiver needs them to find the key before it can decrypt.

---

## 3. Transport Mode and Tunnel Mode

```text
Original:        [IP][TCP][Data]

Transport ESP:   [IP][ESP hdr][TCP][Data][ESP trailer][ICV]
Tunnel ESP:      [New IP][ESP hdr][IP][TCP][Data][ESP trailer][ICV]

Transport AH:    [IP][AH][TCP][Data]
Tunnel AH:       [New IP][AH][IP][TCP][Data]
```

| Aspect | Transport mode | Tunnel mode |
| --- | --- | --- |
| What is protected | The IP payload | The entire original IP packet |
| IP header | Original, visible | New outer header added |
| Endpoints | The communicating hosts | Usually security gateways |
| Typical use | Host to host | Site-to-site and remote-access VPN |
| Hides inner addresses | No | Yes, with ESP |
| Overhead | Lower | About 20 bytes more for IPv4 |

```mermaid
flowchart LR
    H1["Host A 10.1.0.5"] --> G1["Gateway 1: public 198.51.100.1"]
    G1 -->|"Encrypted ESP tunnel"| G2["Gateway 2: public 203.0.113.1"]
    G2 --> H2["Host B 10.2.0.9"]
```

Inside the tunnel the outer addresses are those of the gateways. The inner addresses, `10.1.0.5` and `10.2.0.9`, are encrypted.

---

## 4. Worked Numerical: ESP Size

A 1000-byte TCP segment (header plus data) is protected with ESP. Use a 16-byte cipher block, 8-byte ESP header, 16-byte IV, 12-byte ICV and 20-byte IPv4 headers.

The data to be encrypted must include the 2 trailer bytes and end on a block boundary:

$$\text{Encrypted length} = 16 \left\lceil \frac{P + 2}{16} \right\rceil, \qquad \text{Pad} = \text{Encrypted length} - P - 2$$

| Step | Transport mode | Tunnel mode |
| --- | --- | --- |
| Payload $P$ | 1000 | 1020 (includes inner IP header) |
| Encrypted length | 1008 | 1024 |
| Padding | 6 | 2 |
| ESP = 8 + 16 + encrypted + 12 | 1044 | 1060 |
| Plus outer IP header | 1064 | 1080 |
| Extra over the 1020-byte original | 44 bytes (4.31%) | 60 bytes (5.88%) |

> [!TIP]
> Many textbook questions ignore the IV. Then the sizes are 1048 bytes (transport) and 1064 bytes (tunnel). State your assumption, and include the IV if the question gives one.

With the same parameters in tunnel mode, the largest inner TCP segment that fits a 1500-byte MTU is 1418 bytes. This is why VPN links use a smaller MSS.

---

## 5. Security Associations and IKEv2

### 5.1 Security association (SA)

An SA is a **one-way** agreement: which algorithm, which keys, the sequence number state and the lifetime.

- Two-way communication needs **two SAs**.
- An incoming SA is selected by the **SPI**, together with the destination address and protocol where needed.
- The **SAD** (Security Association Database) stores active SAs.
- The **SPD** (Security Policy Database) says, for each kind of traffic, whether to **discard**, **bypass** or **protect** it.

**Anti-replay:** the sender increments the sequence number for every packet. The receiver keeps a sliding window, commonly 64 packets or more, and drops duplicates and packets older than the window.

### 5.2 IKEv2 (RFC 7296)

IKEv2 runs over UDP port 500, and moves to port 4500 when NAT is detected.

```mermaid
sequenceDiagram
    participant I as Initiator
    participant R as Responder
    I->>R: "IKE_SA_INIT: proposals, Diffie-Hellman value, nonce"
    R-->>I: "IKE_SA_INIT: chosen proposal, Diffie-Hellman value, nonce"
    I->>R: "IKE_AUTH (encrypted): identity, proof, first Child SA"
    R-->>I: "IKE_AUTH (encrypted): identity, proof, SA accepted"
```

- **IKE_SA_INIT** creates a shared secret using Diffie-Hellman.
- **IKE_AUTH** authenticates the peers (pre-shared key, certificate or EAP) and creates the first **Child SA** used by ESP or AH.
- **CREATE_CHILD_SA** adds or rekeys SAs later.

The older IKEv1 used ISAKMP with two phases; IKEv2 replaces it.

---

## 6. Firewalls

A firewall is a device or program that filters traffic according to a policy. It only controls traffic that passes through it.

| Type | Decides using | Strength | Weakness |
| --- | --- | --- | --- |
| **Stateless packet filter** | Each packet's IP and port fields | Fast and simple | No idea whether a packet belongs to a connection |
| **Stateful inspection** | Header fields plus a connection table | Allows replies safely | Table memory; limited view of payload |
| **Circuit-level gateway** | Relays TCP sessions (for example SOCKS) | Hides internal hosts | Does not inspect content |
| **Application-level gateway (proxy)** | Application messages | Fine-grained control and logging | Slower; one proxy per protocol |
| **Next-generation firewall** | Application identity, users, intrusion signatures | Broad inspection | Cost; encrypted traffic limits visibility |

A firewall may also be **host-based** (on one machine) or **network-based** (at a boundary).

### 6.1 DMZ

Public servers are placed in a **demilitarised zone**, separated from both the Internet and the internal network.

```mermaid
flowchart LR
    I["Internet"] --> F["Firewall"]
    F --> D["DMZ: web, mail, DNS"]
    F --> L["Internal LAN"]
```

If a DMZ server is compromised, rules still block it from opening connections into the LAN.

### 6.2 Policy

- **Default deny:** block everything not explicitly allowed. This is the safer choice.
- **Default allow:** allow everything not explicitly blocked.
- Rules are usually checked **top to bottom**, and the **first match wins**.

---

## 7. Worked Rule Table

Network: DMZ web server `203.0.113.10`, mail server `203.0.113.25`, internal LAN `10.10.0.0/16`. A known bad host is `192.0.2.66`. The firewall is **stateful**, so replies to allowed connections are accepted automatically. Assume address translation, if any, happens after filtering.

| No. | Source | Destination | Protocol | Dst port | Action |
| --- | --- | --- | --- | --- | --- |
| 1 | `192.0.2.66` | any | any | any | Deny |
| 2 | any | `203.0.113.10` | TCP | 443 | Allow |
| 3 | any | `203.0.113.25` | TCP | 25 | Allow |
| 4 | `10.10.0.0/16` | `203.0.113.25` | TCP | 995 | Allow |
| 5 | `203.0.113.0/24` | `10.10.0.0/16` | any | any | Deny |
| 6 | `10.10.0.0/16` | any | TCP | 80, 443 | Allow |
| 7 | any | any | any | any | Deny |

### 7.1 Tracing packets (new connections)

| Packet | First matching rule | Result |
| --- | --- | --- |
| `192.0.2.66` to `203.0.113.10` TCP 443 | 1 | Deny |
| `198.51.100.7` to `203.0.113.10` TCP 443 | 2 | Allow |
| `198.51.100.7` to `203.0.113.25` TCP 25 | 3 | Allow |
| `198.51.100.7` to `203.0.113.25` TCP 23 | 7 | Deny |
| `10.10.4.2` to `203.0.113.25` TCP 995 | 4 | Allow |
| `203.0.113.10` to `10.10.4.2` TCP 22 | 5 | Deny |
| `10.10.4.2` to `198.51.100.7` TCP 443 | 6 | Allow |

**Order matters:** if rules 1 and 2 were swapped, the bad host would reach the web server, because rule 2 would match first. Rule 1 is then **shadowed** for that traffic.

### 7.2 Why stateful matters

A stateless filter has to allow inbound replies to any high port, for example "source port 443, destination port 1024 to 65535". An attacker can set source port 443 and get through. A stateful firewall only admits a packet if it matches a connection already in its table.

---

## 8. Firewall Limits

- No protection against attacks that stay inside the network.
- Bypassed by rogue access points or infected devices carried in.
- Cannot judge encrypted payloads without decrypting them.
- Attacks on an allowed service, such as SQL injection over port 443, may pass.

---

## 9. Common Mistakes

- **Saying AH encrypts.** It only authenticates.
- **One SA for both directions.** SAs are simplex.
- **Saying tunnel mode is only for ESP.** AH also supports both modes.
- **Forgetting the trailer in padding calculations.** Pad Length and Next Header are encrypted too.
- **Putting a broad allow above a specific deny.** The deny never takes effect.

---

## 10. Exam Notes

### Checklist

- [ ] AH protocol 51, ESP protocol 50, IKE UDP 500 and 4500
- [ ] Draw transport and tunnel mode packets
- [ ] SA, SPI, SAD, SPD, anti-replay window
- [ ] IKE_SA_INIT and IKE_AUTH
- [ ] Firewall types, DMZ, default deny, first match

### Likely Questions and Short Answers

1. **Differentiate AH and ESP.**
   AH gives integrity, authentication and anti-replay and covers immutable outer header fields. ESP adds confidentiality and does not cover the outer IP header.

2. **Which mode suits a site-to-site VPN and why?**
   Tunnel mode: gateways protect whole inner packets, so internal hosts need no IPsec and inner addresses are hidden.

3. **What identifies the SA for an incoming packet?**
   The SPI, along with destination address and protocol where applicable.

4. **Stateless versus stateful firewall?**
   Stateless judges each packet alone; stateful remembers connections and admits only matching replies.

5. **Why place servers in a DMZ?**
   To limit damage: a compromised public server cannot freely reach the internal network.
