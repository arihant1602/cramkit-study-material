---
title: "IPv6 Addressing, Header Format, and Routing"
summary: "Covers motivation for IPv6, 128-bit notation and zero-compression rules, address types, the fixed 40-byte header vs IPv4, chained extension headers, NDP and SLAAC with an EUI-64 worked example, IPv6 routing protocols, and Dual-Stack/Tunneling/NAT64 transition strategies."
---

# IPv6 Addressing, Header Format, and Routing

With only $4.29 \times 10^9$ IPv4 addresses for tens of billions of phones, laptops, cloud servers, and IoT sensors, **IPv6 (RFC 8200)** replaces 32-bit addresses with **128-bit addresses** ($2^{128} \approx 3.4 \times 10^{38}$), streamlines the router header for faster forwarding, removes router fragmentation, and integrates autoconfiguration and security natively.

---

## 1. Why IPv6 Was Needed

- **Address exhaustion:** NAT broke end-to-end connectivity; IPv6 gives virtually every grain of sand on Earth trillions of unique public addresses!
- **Header simplification:** Fixed **40-byte** header, **no header checksum**, **no options in base header** — routers process packets faster.
- **No router fragmentation:** Only the **source host** fragments (via Path MTU Discovery + `ICMPv6 Packet Too Big`).
- **Built-in capabilities:** Native **SLAAC** autoconfiguration, **Flow Label** QoS support, and **IPsec** framework (AH/ESP).

---

## 2. 128-Bit Notation and Abbreviation Rules

An IPv6 address is **128 bits (16 bytes)** displayed as **eight 16-bit groups** (hextets) of **4 hexadecimal digits** separated by colons:

`2001:0db8:0000:0000:0000:ff00:0042:8329`

### Two Mandatory Compression Rules (RFC 5952)

- **Rule 1 — Drop leading zeros** inside every 4-digit group:
  - `0db8` $\to$ `db8`, `0042` $\to$ `42`, `0000` $\to$ `0`.
  - **Never** drop *trailing* zeros (`ff00` stays `ff00`, `fff0` stays `fff0`!).

- **Rule 2 — Zero compression (`::`):**
  - Replace **one** contiguous run of all-zero groups (such as `0:0:0`) with `::`.
  - **At most ONCE per address!** Using `::` twice makes it impossible to know how many zeros each `::` replaced.

### Worked Compress & Expand Examples (Python `ipaddress`-Verified)

| Original / Shorthand | Operation | Result |
| --- | --- | --- |
| `2001:0db8:0000:0000:0000:ff00:0042:8329` | Compress | **`2001:db8::ff00:42:8329`** |
| `fe80:0000:0000:0000:0202:b3ff:fe1e:8329` | Compress | **`fe80::202:b3ff:fe1e:8329`** |
| `fdec:0074:0000:0000:0000:b0ff:0000:fff0` | Compress *(pick longest zero run!)* | **`fdec:74::b0ff:0:fff0`** |
| `2001:db8::1` | Expand | **`2001:0db8:0000:0000:0000:0000:0000:0001`** |
| `fe80::a1b:2c00:0:9` | Expand | **`fe80:0000:0000:0000:0a1b:2c00:0000:0009`** |
| `::1` | Expand | **`0000:0000:0000:0000:0000:0000:0000:0001`** |

---

## 3. IPv6 Address Categories & Prefixes

**Key difference from IPv4:** IPv6 supports **Unicast**, **Multicast**, and **Anycast** — there is **NO Broadcast address** in IPv6 (replaced by targeted multicast groups)!

| Category | Prefix / Address | Scope / Purpose |
| --- | --- | --- |
| **Global Unicast** | **`2000::/3`** | Publicly routable Internet addresses *(modern standard)* |
| **Link-Local Unicast** | **`fe80::/10`** | Auto-assigned per interface; valid on **single link only** (never routed) |
| **Unique Local (ULA)** | **`fc00::/7`** *(usually `fd00::/8`)* | Private internal org space (modern RFC 4193 replacement for deprecated `fec0::/10` site-local) |
| **Multicast** | **`ff00::/8`** | Format: `ff` + `Flags (4b)` + `Scope (4b: 1=node, 2=link, 5=site, 8=org, e=global)` + `Group ID` (e.g., `ff02::1` all nodes, `ff02::2` all routers) |
| **Anycast** | Drawn from unicast space | Assigned to multiple interfaces; packet routes to the **nearest** one |
| **Loopback** | **`::1/128`** | Equivalent to IPv4 `127.0.0.1` |
| **Unspecified** | **`::/128`** | Equivalent to IPv4 `0.0.0.0` (during boot/DAD) |
| **IPv4-Mapped** | **`::ffff:a.b.c.d`** | Lets dual-stack sockets represent IPv4 peers in IPv6 format |

> [!NOTE]
> **Legacy Textbook Note:** Older lecture slides (following Forouzan) list Provider-Based Unicast prefix `010` (`INTERNIC/RIPNIC/APNIC`), Site-Local `fec0::/10`, and IPv4-Compatible `::/96`. Modern IETF RFCs superseded those with **`2000::/3`** (Global Unicast) and **`fc00::/7`** (ULA), and deprecated `fec0::/10` and `::/96`.

---

## 4. Fixed 40-Byte IPv6 Header vs. IPv4

```text
 0                   1                   2                   3
 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+  Byte 0
|Version| Traffic Class |           Flow Label                  |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+  Byte 4
|         Payload Length        |  Next Header  |   Hop Limit   |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+  Byte 8
|                                                               |
+                                                               +
|                   Source Address (128 bits)                   |  16 Bytes
+                                                               +
|                                                               |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+  Byte 24
|                                                               |
+                                                               +
|                Destination Address (128 bits)                 |  16 Bytes
+                                                               +
|                                                               |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+  Byte 40
```

| Feature | IPv4 | IPv6 |
| --- | --- | --- |
| **Address size** | `32 bits` (`4 B`) | **`128 bits` (`16 B`)** |
| **Base header length** | Variable **`20–60 B`** | **Fixed `40 B`** (only 8 fields!) |
| **Header length field (`IHL`)** | Yes | **Removed** (always 40 B) |
| **Length field meaning** | `Total Length` (hdr + data) | **`Payload Length`** (excludes 40 B base hdr; includes ext. hdrs!) |
| **TTL field** | `TTL` | Renamed **`Hop Limit`** |
| **Upper-layer demux** | `Protocol` | **`Next Header`** (points to 1st ext. header OR L4 proto) |
| **Header checksum** | Yes (recomputed every hop) | **Removed!** (relies on L2 CRC + L4 checksum) |
| **Router fragmentation** | Allowed (if `DF = 0`) | **Forbidden!** (source-only via Extension Header) |
| **QoS flow ID** | None (`DSCP/ECN` only) | **`Traffic Class` (8b) + `Flow Label` (20b)** |
| **Broadcast** | Yes | **Removed** (uses multicast) |
| **IPsec support** | Optional add-on | Built into protocol design (AH/ESP ext. headers) |

---

## 5. Chained Extension Headers

Optional IPv6 features sit **between** the 40-byte base header and the L4 segment, chained together by **`Next Header`** numbers — routers **ignore** most extension headers!

```text
[IPv6 Base (NH=43)] -> [Routing Ext (NH=44)] -> [Fragment Ext (NH=6)] -> [TCP Segment]
```

| Extension Header | `Next Header` ID | Role |
| --- | --- | --- |
| **Hop-by-Hop Options** | `0` | Processed by **every** router along the path (must appear first!) |
| **Routing** | `43` | Loose/strict source-specified waypoint list |
| **Fragment** | `44` | Source-generated fragmentation (`16b ID`, `13b Offset`, `M` bit) |
| **ESP** *(Encapsulating Security Payload)* | `50` | IPsec encryption + integrity |
| **AH** *(Authentication Header)* | `51` | IPsec authentication + integrity |
| **Destination Options** | `60` | Options read only by the final destination |

---

## 6. NDP, SLAAC, and Worked EUI-64 Example

### 6.1 Neighbor Discovery Protocol (NDP — over ICMPv6)

**NDP** replaces **ARP**, ICMP Redirect, and router discovery cleanly using 5 ICMPv6 messages:
- **RS / RA** (*Router Solicitation / Advertisement*): Hosts ask for routers; routers advertise the local **`/64` prefix** + default gateway + MTU.
- **NS / NA** (*Neighbor Solicitation / Advertisement*): Replaces **ARP Request/Reply** using **solicited-node multicast** instead of noisy broadcast! (Also performs **DAD** — *Duplicate Address Detection*!)
- **Redirect:** Same optimization hint as IPv4 ICMP Redirect.

### 6.2 SLAAC (Stateless Address Autoconfiguration)

A booting host configures a **globally routable IPv6 address with NO DHCP server**:
- Combines the **`/64` network prefix** from the Router Advertisement (RA) with a **64-bit Interface ID** (historically **EUI-64** from its MAC, or randomized **RFC 8981 privacy address** so trackers cannot identify your MAC!).

### Worked EUI-64 Calculation (`MAC = 00:1A:2B:3C:4D:5E`)

- **Step 1:** Split 48-bit MAC in half and insert **`FF:FE`** in the middle:
  - `00:1A:2B` **`FF:FE`** `3C:4D:5E`
- **Step 2:** Flip the **7th bit** (the Universal/Local `U/L` bit — XOR first byte with `0x02`!):
  - First byte `0x00` (`0000 0000`) $\oplus$ `0x02` (`0000 0010`) = **`0x02`**
- **Step 3:** Group into 16-bit colon hex blocks:
  - **`021a:2bff:fe3c:4d5e`**
- **Resulting Link-Local Address:** **`fe80::21a:2bff:fe3c:4d5e`** (verified by Python!).

---

## 7. IPv6 Routing & IPv4-to-IPv6 Transition Strategies

- **IPv6 routing protocols:** **RIPng** (UDP `521`, IPv6), **OSPFv3** (IP `89`, runs on link-local), **IS-IS**, and **MP-BGP** (Multiprotocol BGP).

- **Three transition mechanisms** (because the entire Internet cannot flip a switch overnight!):

| Strategy | How It Works | Strengths / Use Case |
| --- | --- | --- |
| **Dual Stack** | Nodes run **both IPv4 and IPv6 stacks** side by side | Simplest & preferred where both networks exist |
| **Tunneling** *(e.g., 6in4, 6to4, Teredo)* | Wraps IPv6 packet as payload inside an **IPv4 packet** (`Protocol = 41`) across IPv4-only routers | Connects IPv6 islands over legacy IPv4 cores |
| **Translation** *(NAT64 + DNS64)* | Rewrites IPv6 headers/addresses $\leftrightarrow$ IPv4 headers/addresses at a gateway | Lets IPv6-only phones reach legacy IPv4-only servers |

---

## 8. Common Mistakes and Misconceptions

- **Mistake 1: Using `::` twice in one IPv6 address (e.g., `2001::db8::1`).**
  - *Fix:* **Illegal!** `::` may appear **at most once** per address.

- **Mistake 2: Dropping trailing zeros (`0db8` → `db8` is right, `ff00` → `ff` is WRONG!).**
  - *Fix:* Drop only **leading** zeros.

- **Mistake 3: Forgetting to flip the 7th (`U/L`) bit when building EUI-64.**
  - *Fix:* Always XOR the **first MAC byte with `0x02`** (`00 -> 02`, `52 -> 50`).

- **Mistake 4: Thinking IPv6 `Payload Length` includes the 40-byte base header.**
  - *Fix:* Unlike IPv4 `Total Length`, IPv6 `Payload Length` counts **only bytes after the 40-byte base header** (extension headers + L4 data).

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] IPv6 = 128 bits (`8 × 16b` hex); drop leading zeros; **at most one `::`**
- [ ] Prefixes: `2000::/3` (Global), `fe80::/10` (Link-local), `fc00::/7` (ULA), `ff00::/8` (Multicast), `::1` (Loopback), `::` (Unspecified)
- [ ] **No broadcast** in IPv6; **no header checksum**; **no router fragmentation**
- [ ] Fixed **40 B** base header: Version, Traffic Class, Flow Label (20b), Payload Length, Next Header, Hop Limit, Src (128b), Dst (128b)
- [ ] Extension headers chained via `Next Header` (Hop-by-Hop `0`, Routing `43`, Fragment `44`, ESP `50`, AH `51`, Dest Opts `60`)
- [ ] **NDP** (ICMPv6: RS/RA, NS/NA, Redirect) replaces ARP; **SLAAC** + **EUI-64** (`FF:FE` insert + XOR 1st byte with `0x02`)
- [ ] Transition: **Dual Stack**, **Tunneling** (`IPv6-in-IPv4`, proto `41`), **Translation** (`NAT64/DNS64`)

### Likely Exam Questions & Short Answers

1. **Compress `2001:0db8:0000:0000:0000:ff00:0042:8329` and explain why `::` cannot be used twice.**
   `2001:db8::ff00:42:8329`. Using `::` twice leaves the number of zero hextets substituted at each location ambiguous, making expansion impossible.

2. **List four major architectural changes in IPv6's base header compared to IPv4.**
   (1) Fixed 40 B size (no IHL/options); (2) Header Checksum removed; (3) router fragmentation removed (source-only extension header); (4) 20-bit `Flow Label` added and `TTL`/`Protocol` renamed to `Hop Limit`/`Next Header`.

3. **Convert MAC `00:1A:2B:3C:4D:5E` to its EUI-64 link-local IPv6 address.**
   Insert `FF:FE` $\to$ `001A:2BFF:FE3C:4D5E`; XOR first byte with `0x02` (`00 -> 02`) $\to$ `fe80::21a:2bff:fe3c:4d5e`.

4. **How does IPv6 replace ARP and DHCPv4 for basic LAN setup?**
   **NDP** (`NS`/`NA` over ICMPv6 multicast) replaces ARP, and **SLAAC** combines an advertised `/64` prefix from `RA` messages with an interface ID (EUI-64 or privacy ID) without requiring a stateful DHCP server.

5. **Briefly compare Dual Stack, Tunneling, and NAT64.**
   *Dual Stack* runs both IPv4 and IPv6 on nodes; *Tunneling* wraps IPv6 inside IPv4 packets across IPv4-only cores; *NAT64* translates headers so IPv6-only hosts communicate with IPv4-only servers.
