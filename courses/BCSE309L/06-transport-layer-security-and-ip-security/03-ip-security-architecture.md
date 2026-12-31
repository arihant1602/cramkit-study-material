---
title: "IP Security Architecture"
summary: "IPsec services, AH and ESP, transport and tunnel modes, Security Associations, SPD, SAD and IKE."
---

# IP Security Architecture

## The idea in plain language

IPsec protects data at the IP layer, so every application above gets security without change. It is the basis of many VPNs.

## Uses and benefits

- Branch office connection over the internet, remote access, partner links.
- In a firewall or router it protects all traffic crossing it.
- Transparent to applications and users; protects routing messages too.

## Services

| Service | AH | ESP (encrypt only) | ESP (with authentication) |
|---|---|---|---|
| Access control | yes | yes | yes |
| Connectionless integrity | yes | no | yes |
| Data origin authentication | yes | no | yes |
| Replay protection | yes | yes | yes |
| Confidentiality | no | yes | yes |
| Limited traffic flow confidentiality | no | yes | yes |

## Components

| Part | Role |
|---|---|
| AH (Authentication Header) | integrity and origin, no encryption |
| ESP (Encapsulating Security Payload) | encryption and optional integrity |
| IKE | negotiates keys and security associations |
| SPD, SAD | policy and state databases |

## Transport and tunnel modes

| | Transport | Tunnel |
|---|---|---|
| Protects | the IP payload | the whole original packet |
| Endpoints | host to host | gateway to gateway or host to gateway |
| New IP header | no | yes |
| Hides inner addresses | no | yes (with ESP) |

```text
Original:   [IP][TCP][Data]
Transport:  [IP][ESP hdr][TCP][Data][ESP trl][ICV]
Tunnel:     [new IP][ESP hdr][IP][TCP][Data][ESP trl][ICV]
```

## Security Association (SA)

A **one way** agreement on how to protect traffic; two way communication needs two. It is identified by:

- **SPI** (Security Parameters Index), 32 bit number in the header,
- destination IP address,
- protocol (AH or ESP).

**SAD entry:** SPI, sequence counter, counter overflow flag, anti replay window, keys and algorithms, lifetime, mode, path MTU.

**SPD** entry: selectors (source and destination addresses, ports, protocol) and an action: **PROTECT**, **BYPASS** or **DISCARD**.

```mermaid
flowchart TD
    P["Outgoing IP packet"] --> S["Look up SPD"]
    S --> D["Discard"]
    S --> B["Bypass: send as is"]
    S --> R["Protect: find SA in SAD, or ask IKE"]
    R --> E["Apply AH or ESP and send"]
```

Inbound: find the SA from the SPI, process, then check the packet against the SPD selectors.

## Combining SAs

A **bundle** applies several SAs, for example ESP in transport mode between hosts inside an ESP tunnel between gateways (iterated tunnelling).

## IKE

Based on **Oakley** (a Diffie-Hellman improvement) and **ISAKMP** (message framework). It adds to plain DH:

- **Cookies** to resist clogging attacks.
- **Nonces** against replay.
- **Authentication** by pre shared keys, signatures or public key encryption against man in the middle.

IKEv2 first creates a protected IKE SA (`IKE_SA_INIT`, `IKE_AUTH`), then child SAs for traffic.

## Authentication Header

Fields: next header, payload length, reserved, SPI, sequence number, integrity check value. It also covers the unchanging fields of the outer IP header, which is why AH breaks with NAT.

## Remote branch design

A firm linking two offices runs ESP in tunnel mode between the two gateway routers, with IKEv2 and certificates. Hosts need no change. Devices that cannot do IPsec sit behind a gateway that can, or use TLS for their own applications. Performance is helped by AES-GCM with hardware support and by protecting only the traffic the SPD selects.

| Need | Choice |
|---|---|
| Hide internal addressing | tunnel mode ESP |
| Host to host inside a LAN | transport mode |
| Header integrity with no secrecy | AH (rare) |
| Crossing NAT | ESP inside UDP port 4500 |

## Common mistakes

- Saying one SA covers both directions.
- Saying AH encrypts.
- Confusing tunnel mode with the SSL record layer.

## Exam notes

**Memorise**

- [ ] AH, ESP, IKE; two modes; SA identifiers

**Likely questions**

1. **What identifies an SA?**
   SPI, destination address and protocol.
2. **When is tunnel mode used?**
   Gateway VPNs.
3. **Three SPD actions?**
   Protect, bypass, discard.
4. **Difference between AH and ESP?**
   Only ESP encrypts.
5. **What negotiates SAs?**
   IKE.
