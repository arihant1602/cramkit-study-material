---
title: "Post-connection Attacks and Man-in-the-Middle"
summary: "What an attacker can do once on the same network, and how man-in-the-middle positions are obtained and prevented."
---

# Post-connection Attacks and Man-in-the-Middle

## The idea in plain language

**Post-connection** attacks start after the attacker is on the network, as a guest, with a cracked key or through a compromised machine. From there they can discover other devices and try to place themselves **between** two parties. That is a **man-in-the-middle (MITM)** attack: both sides believe they talk directly, but everything passes through the attacker.

> [!IMPORTANT]
> Practise only on an isolated lab network of your own virtual machines, or with written authorisation. Intercepting other people's traffic is an offence under the IT Act, 2000.

## Discovery first

```bash
ip route                              # your gateway
sudo arp-scan --localnet              # hosts on this segment
sudo nmap -sn 192.168.56.0/24         # live hosts
sudo nmap -sV -O 192.168.56.102       # services and OS guess for one target
```

| Post-connection activity | Purpose |
|---|---|
| Host and service discovery | Find targets |
| MITM positioning | Read or change traffic |
| Credential interception | Capture unencrypted logins |
| Exploitation of services | Gain control of a host |

## Ways to get in the middle

| Method | Layer abused | Scope |
|---|---|---|
| ARP spoofing | Address resolution on the LAN | Same subnet |
| Rogue DHCP | Victim is told the attacker is the gateway or DNS | Same broadcast domain |
| DNS spoofing | Name resolution | Wherever DNS can be influenced |
| Evil twin | Wi-Fi association | Radio range |
| ICMP redirect | Routing hints | Same network, often disabled now |
| Malicious proxy setting | Host configuration | That host |

```mermaid
flowchart LR
  subgraph Normal
    V1["Victim"] --> G1["Gateway"]
  end
  subgraph Attacked
    V2["Victim"] --> M["Attacker"] --> G2["Gateway"]
  end
```

## Passive and active MITM

| Type | Action | Property harmed |
|---|---|---|
| Passive | Only reads and forwards | Confidentiality |
| Active | Changes, drops, injects or replays | Integrity and availability |

## Why TLS limits the damage

TLS authenticates the server with a certificate signed by a trusted authority. An attacker in the middle cannot produce a valid certificate for the real name, so the browser warns. The attack then depends on the user clicking through, an application that does not validate certificates, a malicious root certificate installed on the device, or a connection that was never encrypted.

## Worked example: what each protocol loses

An attacker is in the middle of a lab victim.

| Traffic | Read? | Modify unnoticed? |
|---|---|---|
| Telnet login | Yes | Yes |
| FTP | Yes | Yes |
| HTTP page | Yes | Yes |
| HTTPS with validated certificate | No | No |
| SSH with known host key | No | No; a warning appears if the key changes |
| Plain DNS query | Yes | Yes |

The attacker can still drop any of these, so MITM always threatens availability.

## Worked example: tracing a path change

Before: `traceroute` from the victim shows the gateway `192.168.56.1` as the first hop. During an ARP attack the gateway's IP still appears, but its MAC address in the ARP table has changed to the attacker's. A change in **link layer** address with the same **IP** is the clue (see Detecting ARP Poisoning).

## Detection and defence

**Detection**

- Unexpected certificate or SSH host key warnings.
- Changes in the ARP table or DHCP server.
- Duplicate IP or MAC alerts from switches and IDS.
- Unusual latency or an extra hop for routed redirection.

**Defence**

- Encrypt everything: HTTPS with HSTS, SSH, VPN.
- Switch protections: DHCP snooping, Dynamic ARP Inspection, port security.
- Client isolation on guest networks; segmentation.
- Authenticated network access (802.1X).
- Treat certificate warnings as a stop sign.

## Common mistakes

- Thinking MITM needs to break encryption; often it just exploits where none exists.
- Forgetting that the attacker must forward packets, otherwise the victim loses connectivity and notices.
- Saying a switch prevents MITM.
- Testing on a college or office LAN without permission.

## Exam notes

**Memorise**

- [ ] Definition; passive versus active
- [ ] ARP, DHCP, DNS, evil twin as methods
- [ ] TLS and switch features as defences

**Likely questions**

1. **What is a man-in-the-middle attack?**
   An attacker secretly relays and possibly alters communication between two parties.
2. **What is a post-connection attack?**
   One carried out after joining the target network.
3. **Why does HTTPS resist MITM?**
   The server's identity is verified by a certificate the attacker cannot forge.
4. **Give two switch level defences.**
   DHCP snooping and Dynamic ARP Inspection.
