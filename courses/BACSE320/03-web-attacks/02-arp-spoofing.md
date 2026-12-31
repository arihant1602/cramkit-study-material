---
title: "ARP Spoofing"
summary: "How ARP maps addresses, why it can be poisoned, what the attack does to traffic and how switches block it."
---

# ARP Spoofing

## The idea in plain language

On a local network, packets are delivered by **MAC address**. To find the MAC for an IP, a host asks with **ARP** and trusts whatever answer arrives. ARP spoofing sends false answers so that traffic meant for the gateway goes to the attacker.

## How normal ARP works

```mermaid
sequenceDiagram
  participant H as Host 10.0.0.5
  participant L as Everyone on the LAN
  participant G as Gateway 10.0.0.1
  H->>L: Who has 10.0.0.1? (broadcast)
  G->>H: 10.0.0.1 is at gg:gg (unicast)
  Note over H: Stores the pair in its ARP cache
```

```bash
ip neigh show        # Linux ARP cache
arp -a               # Windows and macOS
```

## Why it is weak

ARP has **no authentication**. Many systems also update their cache from replies they never asked for (**gratuitous** or unsolicited ARP, which has legitimate uses such as failover).

## The attack

The attacker tells the victim "the gateway's IP is at my MAC" and tells the gateway "the victim's IP is at my MAC". Both caches are now wrong. The attacker forwards packets so the connection keeps working. The false messages must be repeated because entries expire and get corrected.

| Device | Before | After poisoning |
|---|---|---|
| Victim cache for 10.0.0.1 | gg:gg | aa:aa (attacker) |
| Gateway cache for 10.0.0.5 | vv:vv | aa:aa (attacker) |

## Lab demonstration

Two virtual machines and a virtual gateway on a host-only network that you own:

```bash
sudo sysctl -w net.ipv4.ip_forward=1                       # forward, do not black-hole
sudo arpspoof -i eth0 -t 192.168.56.102 192.168.56.1       # terminal 1
sudo arpspoof -i eth0 -t 192.168.56.1 192.168.56.102       # terminal 2
```

Then check `ip neigh` on the victim: the gateway's MAC has changed. Stop the tools (they restore entries on a clean exit) and set forwarding back to 0. Ettercap and bettercap offer the same function.

## What it enables and its limits

- Sniffing unencrypted traffic, session cookies and DNS queries.
- Modifying or dropping traffic.
- It works **only within one broadcast domain**: ARP is not routed.
- IPv6 does not use ARP; it uses Neighbor Discovery, which has its own similar spoofing and protections (RA Guard, SEND).

## Worked example: packet rate and effect

The attacker refreshes both victims every 2 seconds. In a 10 minute test:

- Replies per target $= 600 / 2 = 300$.
- For two targets $= 600$ forged ARP replies.

A normal host sends a handful of ARP replies in that time, so this volume of unsolicited replies is a clear signature.

If forwarding were left disabled, every packet from the victim to the internet would reach the attacker and be discarded: the victim experiences a denial of service instead of a silent interception.

## Detection and defence

**Detection**

- Two IP addresses sharing one MAC in an ARP table.
- A gateway MAC that changes.
- Tools such as `arpwatch`; IDS rules for unsolicited replies.

**Defence**

| Control | How it helps |
|---|---|
| Dynamic ARP Inspection | Switch checks ARP packets against the DHCP snooping binding table and drops mismatches |
| DHCP snooping | Builds that table and blocks rogue DHCP |
| Static ARP entries | For critical pairs; hard to maintain |
| Port security, 802.1X | Controls who may connect |
| Encryption | Makes intercepted data useless |

## Why the attacker keeps sending

The victim's real gateway still answers ARP requests. Whenever the victim's entry ages out and it asks again, a truthful reply competes with the forged one, so the attacker repeats the forgery often enough to overwrite it. This repetition is what makes the attack noisy and detectable.

## Common mistakes

- Saying ARP spoofing works across the internet.
- Poisoning only one direction and calling it full MITM.
- Believing a switch alone stops it.
- Forgetting IP forwarding.

## Exam notes

**Memorise**

- [ ] ARP request broadcast, reply unicast, no authentication
- [ ] Both caches poisoned
- [ ] Dynamic ARP Inspection with DHCP snooping

**Likely questions**

1. **Why is ARP vulnerable?**
   It accepts replies without verification, even unsolicited ones.
2. **What is ARP cache poisoning?**
   Inserting false IP to MAC mappings into a host's cache.
3. **Which switch feature prevents it?**
   Dynamic ARP Inspection.
4. **Why must the attacker enable forwarding?**
   So traffic still reaches its destination and the victim does not notice.
