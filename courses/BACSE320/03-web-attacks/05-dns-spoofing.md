---
title: "DNS Spoofing"
summary: "How name resolution can be faked locally or poisoned in caches, and the protections DNSSEC and encrypted DNS give."
---

# DNS Spoofing

## The idea in plain language

DNS turns names into IP addresses. If an attacker can make you receive a **wrong address**, you connect to their server while typing the right name.

## Normal resolution

```mermaid
sequenceDiagram
  participant C as Client
  participant R as Recursive resolver
  participant T as Root and TLD
  participant A as Authoritative server
  C->>R: A record for lab.example?
  R->>T: Who serves example?
  T->>R: Referral
  R->>A: A record for lab.example?
  A->>R: 192.0.2.10 with TTL
  R->>C: 192.0.2.10 (cached)
```

## Ways to spoof

| Method | Where | Who is affected |
|---|---|---|
| Local answer forging after ARP spoofing | The LAN path | Targeted victims |
| Rogue DHCP handing out a bad DNS server | LAN | New clients |
| Resolver cache poisoning | Resolver | All its users, until TTL expires |
| Hosts file or router setting changed | Device or router | That device or home |
| Domain or registrar hijack | Source of truth | Everyone |

**Pharming** is redirecting users to fake sites by corrupting name resolution, with no click needed.

## Why it works

Classic DNS over UDP has no signatures. A resolver accepts the first reply that matches its query. To forge one from outside, an attacker must match the query name, type, the **16 bit transaction ID** and the **source port**, and arrive before the real answer.

## Worked example: search space

- Transaction ID only: $2^{16} = 65{,}536$ values. With 100 forged replies per query window, success chance per window is $100 / 65536 \approx 0.15\%$, and the attacker can trigger many windows.
- With source port randomisation across about $2^{16}$ ports the space is about $2^{32} \approx 4.3 \times 10^9$, so the same effort succeeds with chance $100 / 2^{32} \approx 2.3 \times 10^{-8}$.

The 2008 Kaminsky discovery showed how to get unlimited windows by asking for random subdomains, which is why port randomisation became standard.

## In a lab

After placing your attacker virtual machine in the middle of your own victim (see ARP Spoofing), tools such as bettercap include a DNS spoofing module that answers chosen lab names with a lab address. Use an invented name such as `test.lab` pointing to your own web server, then compare:

```bash
dig test.lab            # what the configured resolver answers
dig @1.1.1.1 example.org +short
resolvectl status       # which DNS server a Linux client uses
```

## What HTTPS changes

The spoofed server does not hold a valid certificate for the real name, so the browser warns. HSTS removes the option to continue. DNS spoofing alone therefore mainly harms plain protocols and careless users.

## Detection and defence

**Detection**

- Answers that differ between your resolver and a trusted one (allow for CDNs, which legitimately vary).
- Multiple replies for one query; unexpected changes in TTL.
- DHCP offering an unknown DNS server.
- Certificate warnings on well known sites.

**Defence**

| Control | Protects | Does not do |
|---|---|---|
| DNSSEC | Authenticity and integrity of records by signatures | Encrypt queries |
| DNS over HTTPS or TLS | Confidentiality and integrity between client and resolver | Prove the resolver's data is true |
| Source port and ID randomisation | Makes blind poisoning hard | Help against on-path attackers |
| DHCP snooping, Dynamic ARP Inspection | Blocks the LAN position | Stop upstream attacks |
| Registrar lock and MFA | Domain hijack | Local attacks |

Also: update resolver software, change router default passwords, check the hosts file, flush caches after an incident.

```bash
resolvectl flush-caches   # systemd based Linux
ipconfig /flushdns        # Windows
```

## Common mistakes

- Saying DNSSEC encrypts DNS.
- Saying encrypted DNS proves the answer is genuine.
- Ignoring that caches keep a poisoned entry for its TTL.
- Using real company names as spoof targets in a lab.

## Exam notes

**Memorise**

- [ ] Cache poisoning versus local spoofing
- [ ] 16 bit ID, random source port
- [ ] DNSSEC signs, DoH and DoT encrypt

**Likely questions**

1. **What is DNS cache poisoning?**
   Inserting a false record into a resolver's cache so later users get the wrong address.
2. **Why randomise source ports?**
   It greatly enlarges what a blind attacker must guess.
3. **What does DNSSEC guarantee?**
   That the record came from the zone owner and was not altered.
4. **Why does HTTPS limit DNS spoofing?**
   The fake server cannot present a trusted certificate for the name.
