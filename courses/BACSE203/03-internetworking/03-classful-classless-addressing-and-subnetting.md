---
title: "Classful, Classless Addressing, and Subnetting"
summary: "Covers IPv4 classful addressing (Classes A-E), private RFC 1918 and special blocks, why classful failed, FLSM and VLSM subnetting methods, CIDR and supernetting rules, and five Python-verified worked problems including /21, /26, and /29 masks."
---

# Classful, Classless Addressing, and Subnetting

Every interface on the IPv4 Internet needs a unique 32-bit address ($2^{32} = 4{,}294{,}967{,}296$ total). How those 32 bits are split between **Network ID** and **Host ID** evolved from rigid **classful blocks** to flexible **subnetting**, **VLSM**, and **CIDR** — rescuing the Internet from early collapse.

---

## 1. Classful IPv4 Addressing (Historical Foundation)

Early IPv4 divided all addresses into **5 fixed classes** identified strictly by the leftmost leading bits:

| Class | Leading Bits | 1st Octet Range | Default Mask | Net / Host Bits | Networks | Usable Hosts / Network | Purpose |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **A** | `0` | `0 – 127` *(1–126 usable)* | `255.0.0.0` (`/8`) | `8 / 24` | $126$ *(excl. 0, 127)* | $2^{24} - 2 = 16{,}777{,}214$ | Huge ISPs / orgs |
| **B** | `10` | `128 – 191` | `255.255.0.0` (`/16`) | `16 / 16` | $16{,}384$ ($2^{14}$) | $2^{16} - 2 = 65{,}534$ | Mid-large orgs |
| **C** | `110` | `192 – 223` | `255.255.255.0` (`/24`) | `24 / 8` | $2{,}097{,}152$ ($2^{21}$) | $2^8 - 2 = 254$ | Small LANs |
| **D** | `1110` | `224 – 239` | N/A | N/A | $2^{28}$ group addrs | N/A | **Multicast** |
| **E** | `1111` | `240 – 255` | N/A | N/A | $2^{28}$ addrs | N/A | Reserved / experimental |

### Essential Special & RFC 1918 Private Address Ranges

| Address Block | Scope / Meaning |
| --- | --- |
| **`10.0.0.0/8`** (`10.0.0.0 – 10.255.255.255`) | Private RFC 1918 (Class A block; non-routable on public Internet) |
| **`172.16.0.0/12`** (`172.16.0.0 – 172.31.255.255`) | Private RFC 1918 (16 contiguous `/16` blocks) |
| **`192.168.0.0/16`** (`192.168.0.0 – 192.168.255.255`) | Private RFC 1918 (256 contiguous `/24` blocks) |
| **`127.0.0.0/8`** (`127.0.0.1` typical) | Loopback (`localhost` — never leaves the host) |
| **`169.254.0.0/16`** | Link-local / APIPA (auto-assigned when DHCP fails) |
| **`0.0.0.0/8`** (`0.0.0.0` unspecified) | "This host / this network" (e.g., DHCP Discover source) |
| **`255.255.255.255/32`** | Limited broadcast (stays inside local LAN) |

### Why Classful Addressing Failed

- **Massive address waste:** A campus needing `500` hosts couldn't fit inside Class C (`254` hosts), so it grabbed a Class B (`65,534` hosts) — wasting **99.2%** of the block!
- **Routing-table bloat:** Giving an org 16 separate Class C networks forced every global core router to store **16 separate entries** instead of 1 summarized prefix.

---

## 2. Core Subnetting Formulas & "Magic Number" Method

Borrow $b$ bits from the host field (leaving $h = 32 - n$ host bits, where $n$ is the new CIDR prefix length):

$$\text{Number of Subnets} = 2^b$$

$$\text{Total Addresses per Subnet} = 2^h$$

$$\text{Usable Hosts per Subnet} = 2^h - 2 \qquad (\text{subtract Network ID + Broadcast})$$

- **First usable host** = Network ID $+ 1$.
- **Last usable host** = Broadcast Address $- 1$.
- **Magic Number (Block Size)** in the "interesting octet" (the octet where the mask is neither `255` nor `0`):

$$\text{Block Size} = 256 - \text{Mask Value in Interesting Octet}$$

*(Every valid subnet starts at an exact multiple of `Block Size`: $0, B, 2B, 3B, \dotsc$)*

### Quick Reference Table (Common CIDR Prefixes)

| CIDR | Subnet Mask | Interesting Octet | Block Size | Total Addrs | Usable Hosts |
| --- | --- | --- | --- | --- | --- |
| `/21` | `255.255.248.0` | 3rd (`248`) | `8` *(in 3rd octet)* | `2,048` | `2,046` |
| `/22` | `255.255.252.0` | 3rd (`252`) | `4` *(in 3rd octet)* | `1,024` | `1,022` |
| `/23` | `255.255.254.0` | 3rd (`254`) | `2` *(in 3rd octet)* | `512` | `510` |
| `/24` | `255.255.255.0` | — | `1` *(in 3rd octet)* | `256` | `254` |
| `/25` | `255.255.255.128` | 4th (`128`) | `128` | `128` | `126` |
| `/26` | `255.255.255.192` | 4th (`192`) | `64` | `64` | `62` |
| `/27` | `255.255.255.224` | 4th (`224`) | `32` | `32` | `30` |
| `/28` | `255.255.255.240` | 4th (`240`) | `16` | `16` | `14` |
| `/29` | `255.255.255.248` | 4th (`248`) | `8` | `8` | `6` |
| `/30` | `255.255.255.252` | 4th (`252`) | `4` | `4` | `2` *(P2P WANs)* |

*(Special case: **RFC 3021 `/31`** allows 2 usable point-to-point router IPs with no network/broadcast overhead; `/32` = single host route!)*

---

## 3. CIDR, Three Allocation Rules, and Supernetting

**CIDR (Classless Inter-Domain Routing, RFC 4632)** completely removes Class A/B/C boundaries, writing blocks as `x.y.z.t/n` (`0 <= n <= 32`).

### Three Mandatory CIDR Block Rules

- **1. Contiguous:** All addresses in the block must be consecutive.
- **2. Power-of-2 size:** Total addresses $N = 2^{32 - n}$.
- **3. Alignment:** The first (network) address **must be evenly divisible by $N$** (its rightmost $32 - n$ bits must all be `0`).

### Supernetting (Route Aggregation)

Combines multiple contiguous smaller blocks into **one larger CIDR prefix** (shrinking `1`s in the mask — e.g., `/24 -> /22`) so core BGP routers stay small!

- **Conditions to aggregate $K = 2^m$ blocks of `/n` into `/(n - m)`:**
  - Exact count $K$ must be a **power of 2** (`2, 4, 8, 16`).
  - Blocks must be **strictly contiguous**.
  - The **lowest block address must be divisible by the supernet size** (all lower `32 - (n - m)` bits = `0`)!

---

## 4. Five Fully Worked Problems (Python `ipaddress`-Verified)

### Problem 1: FLSM — Split `192.168.10.0/24` into 4 Equal Subnets

- Need $4 = 2^2$ subnets $\implies$ borrow $b = 2$ bits $\implies$ prefix `/24 + 2 =` **`/26`** (`255.255.255.192`).
- Block size $= 256 - 192 = \mathbf{64}$; usable hosts $= 2^6 - 2 = \mathbf{62}$ per subnet.

| Subnet # | Network ID | First Host | Last Host | Broadcast | Usable |
| --- | --- | --- | --- | --- | --- |
| 1 | `192.168.10.0/26` | `192.168.10.1` | `192.168.10.62` | `192.168.10.63` | `62` |
| 2 | `192.168.10.64/26` | `192.168.10.65` | `192.168.10.126` | `192.168.10.127` | `62` |
| 3 | `192.168.10.128/26` | `192.168.10.129` | `192.168.10.190` | `192.168.10.191` | `62` |
| 4 | `192.168.10.192/26` | `192.168.10.193` | `192.168.10.254` | `192.168.10.255` | `62` |

*(Notice Lab Exp 5 checks that `192.168.10.10/26` cannot ping `192.168.10.70/26` without a router — they lie in Subnet 1 vs. Subnet 2!)*

---

### Problem 2: VLSM Campus Design from `192.168.100.0/24`

**Rule:** **ALWAYS allocate the LARGEST subnet requirement FIRST** (prevents alignment fragmentation!).

**Requirements:** Engineering = `100` hosts, Sales = `50`, HR = `25`, IT = `12`, WAN `R1–R2` link = `2`.

| Order | Department | Need | $h$ ($2^h - 2 \ge \text{need}$) | Prefix & Mask | Network ID | Usable Range | Broadcast | Usable |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Engineering | `100` | `7` (`126`) | `/25` (`255.255.255.128`) | `192.168.100.0/25` | `.1 – .126` | `.127` | `126` |
| 2 | Sales | `50` | `6` (`62`) | `/26` (`255.255.255.192`) | `192.168.100.128/26` | `.129 – .190` | `.191` | `62` |
| 3 | HR | `25` | `5` (`30`) | `/27` (`255.255.255.224`) | `192.168.100.192/27` | `.193 – .222` | `.223` | `30` |
| 4 | IT | `12` | `4` (`14`) | `/28` (`255.255.255.240`) | `192.168.100.224/28` | `.225 – .238` | `.239` | `14` |
| 5 | WAN `R1–R2` | `2` | `2` (`2`) | `/30` (`255.255.255.252`) | `192.168.100.240/30` | `.241 – .242` | `.243` | `2` |

- **Remaining free addresses:** `192.168.100.244 – 192.168.100.255` (`12` addresses left for future `/30` links!).

---

### Problem 3: Tricky CIDR Lookups (`/21`, `/26`, `/29`)

Use the **Magic Number** method on the interesting octet:

- **(a) `172.16.45.200/21`:**
  - Mask = `255.255.248.0`. Interesting octet = **3rd** (`248`). Block size = $256 - 248 = \mathbf{8}$.
  - Multiples of 8: `0, 8, 16, 24, 32, 40, 48`. Since `45` lies in `[40, 48)`:
  - **Network:** `172.16.40.0` | **Broadcast:** `172.16.47.255` | **Usable:** `172.16.40.1 – 172.16.47.254` (`2,046` hosts).

- **(b) `10.20.30.137/26`:**
  - Mask = `255.255.255.192`. Interesting octet = **4th** (`192`). Block size = $64$.
  - Multiples of 64: `0, 64, 128, 192`. Since `137` lies in `[128, 192)`:
  - **Network:** `10.20.30.128` | **Broadcast:** `10.20.30.191` | **Usable:** `10.20.30.129 – 10.20.30.190` (`62` hosts).

- **(c) `192.168.5.94/29`:**
  - Mask = `255.255.255.248`. Interesting octet = **4th** (`248`). Block size = $8$.
  - Multiples of 8: `88, 96`. Since `94` lies in `[88, 96)`:
  - **Network:** `192.168.5.88` | **Broadcast:** `192.168.5.95` | **Usable:** `192.168.5.89 – 192.168.5.94` (`6` hosts — `.94` IS usable, the very last host!).

---

### Problem 4: Supernetting (Valid vs. Misaligned!)

- **Valid case:** Aggregate `198.51.100.0/24`, `198.51.101.0/24`, `198.51.102.0/24`, `198.51.103.0/24`:
  - Count $= 4 = 2^2$ (power of 2), contiguous.
  - Check start alignment: `100 mod 4 = 0` (**aligned!**).
  - Binary 3rd octet: `100 = 011001 00`, `103 = 011001 11` $\rightarrow$ first `6` bits match (`16 + 6 = 22`).
  - **Supernet:** **`198.51.100.0/22`** (mask `255.255.252.0`).

- **Invalid single-prefix case:** `198.51.101.0/24` through `198.51.104.0/24`:
  - `101 mod 4 = 1 != 0` (**misaligned!**). Cannot combine into one `/22`!
  - Minimal CIDR representation requires **3 prefixes**: `198.51.101.0/24`, `198.51.102.0/23`, and `198.51.104.0/24`.

---

### Problem 5: Quick Python `ipaddress` Verification Check

```python
import ipaddress

net = ipaddress.IPv4Interface("172.16.45.200/21").network
print(net.network_address, net.broadcast_address, net.num_addresses - 2)
# Output: 172.16.40.0 172.16.47.255 2046
```

---

## 5. Common Mistakes and Misconceptions

- **Mistake 1: Forgetting `-2` for usable hosts (or forgetting `2^h` includes Network + Broadcast).**
  - *Fix:* `2^h` = total addresses; **`2^h - 2`** = usable host IPs (except `/31` P2P and `/32` host routes).

- **Mistake 2: Allocating VLSM subnets smallest-first.**
  - *Fix:* Always allocate **largest first** so every smaller block lands automatically on a power-of-2 aligned boundary!

- **Mistake 3: Assuming any 4 contiguous `/24` networks collapse into one `/22`.**
  - *Fix:* The 3rd octet of the *first* `/24` **must be divisible by 4** (e.g., `100` works; `101` fails!).

- **Mistake 4: Putting `172.32.0.1` inside RFC 1918 private space.**
  - *Fix:* Private Class B is `172.16.0.0 – 172.31.255.255` (`/12`), NOT `172.16–172.255`!

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] Classful: A (`0`, `1–126`, `/8`), B (`10`, `128–191`, `/16`), C (`110`, `192–223`, `/24`), D (`1110`, `224–239`), E (`1111`, `240–255`)
- [ ] RFC 1918 private: `10.0.0.0/8`, `172.16.0.0/12` (`16–31`), `192.168.0.0/16`
- [ ] Subnets $= 2^b$, Total $= 2^h$, Usable $= 2^h - 2$, Block size $= 256 - \text{mask octet}$
- [ ] CIDR 3 rules: *contiguous, power-of-2 size, start divisible by size*
- [ ] VLSM rule: **sort largest host requirement first**
- [ ] Supernetting reduces `1`s in mask (e.g., 4 × `/24` → `/22` when aligned!)

### Likely Exam Questions & Short Answers

1. **Find the network address, broadcast address, and usable host count for `172.16.45.200/21`.**
   Mask `255.255.248.0`, block size `8` in 3rd octet $\implies$ network **`172.16.40.0`**, broadcast **`172.16.47.255`**, usable hosts $= 2^{11} - 2 = \mathbf{2{,}046}$.

2. **Why must VLSM subnets be assigned from largest requirement to smallest?**
   CIDR requires every block of size $N$ to start at a multiple of $N$. Assigning largest blocks first guarantees every smaller subsequent block stays naturally aligned with zero wasted gaps or overlaps.

3. **Can `198.51.101.0/24` through `198.51.104.0/24` be aggregated into a single `/22`?**
   No. Although contiguous and count = 4, the starting third octet `101` is not divisible by `4` (lowest 2 bits are `01`, not `00`).

4. **How many usable hosts are in a `/29` subnet and a `/30` subnet?**
   `/29` ($h=3$): $2^3 - 2 = \mathbf{6}$ hosts. `/30` ($h=2$): $2^2 - 2 = \mathbf{2}$ hosts (ideal for point-to-point router links).

5. **Distinguish subnetting from supernetting.**
   *Subnetting* splits one network into smaller subnets by borrowing host bits (**increasing** `1`s in the mask, e.g., `/24 -> /26`). *Supernetting* merges aligned contiguous networks into one prefix (**decreasing** `1`s, e.g., `/24 -> /22`).
