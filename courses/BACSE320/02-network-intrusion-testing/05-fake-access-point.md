---
title: "Fake Access Points"
summary: "Rogue access points and evil twins: why devices join them, what risk they create, and how to detect and prevent them."
---

# Fake Access Points

## The idea in plain language

A device joins a Wi-Fi network mostly by **name**. Anyone can broadcast any name. If a victim joins an attacker's copy, the attacker becomes the victim's router and sits in the middle of the traffic.

## Terms

| Term | Meaning |
|---|---|
| Rogue AP | Any unauthorised AP on or near the organisation's network |
| Evil twin | A rogue AP that imitates a legitimate SSID |
| Captive portal phishing | A fake login page shown after joining, asking for passwords |
| Karma-style attack | AP answers yes to whatever network a device probes for |

## Why victims connect

- Same SSID and the same open or known security type.
- Stronger signal than the real AP.
- Saved open networks join automatically.
- The real connection was just broken, for example by deauthentication.
- Users trust names such as "Airport Free WiFi".

## How it works conceptually

```mermaid
flowchart LR
  V["Victim device"] --> F["Fake AP"]
  F --> R["Attacker host: DHCP, DNS, routing"]
  R --> I["Internet"]
```

The attacker's host runs the access point, hands out addresses with DHCP (naming itself as gateway and DNS server), and forwards traffic onward so the victim notices nothing. Because it controls DNS and routing, it can observe unencrypted traffic and redirect names.

This note does not give a build recipe. To see the risk in a lab, create a second access point with your phone's hotspot using the same name as your test network and watch how your own test device chooses between them.

## What the attacker can and cannot do

| Traffic | Risk on a fake AP |
|---|---|
| HTTP | Read and modify |
| HTTPS | Sees destinations; cannot read without the user accepting a bad certificate or the site allowing a downgrade |
| VPN | Sees only the encrypted tunnel, if the VPN is on before any data is sent |
| Password typed into a fake portal | Fully captured, because the user handed it over |

## Why WPA2-Personal evil twins are limited

To complete the handshake the fake AP must know the passphrase; both sides prove knowledge of it. So a client with a saved WPA2 network will not silently connect to a twin that lacks the key. The typical trick is to offer an **open** network with the same name and a page asking the user to "re-enter the Wi-Fi password". In **Enterprise** networks, clients that do not validate the RADIUS server certificate can leak credentials to a fake server.

## Worked example: spotting a twin

A survey of a lab shows:

| SSID | BSSID | CH | ENC | PWR |
|---|---|---|---|---|
| CampusNet | AA:BB:CC:00:11:22 | 6 | WPA2 | -55 |
| CampusNet | AA:BB:CC:00:11:23 | 11 | WPA2 | -60 |
| CampusNet | 02:9F:31:77:10:04 | 1 | OPN | -30 |

Analysis:

1. Two entries share a vendor prefix and WPA2: normal, large sites use many APs with one SSID.
2. The third is **open** while the real network is encrypted.
3. Its MAC is locally administered (first byte `02`), so it is software assigned.
4. It is much stronger than the others.

Verdict: treat as an evil twin and locate it. A same-name AP alone is not proof; compare it with the inventory.

## Detection and defence

**Detection**

- WIDS compares heard BSSIDs with an authorised list and alerts on unknown ones using your SSID.
- Security type or channel that differs from the plan.
- Wired side: unknown MAC addresses or unexpected DHCP servers on switch ports (DHCP snooping).
- Users: a sudden certificate warning or a new login page.

**Defence**

- Enterprise authentication with **server certificate validation** enforced by device management.
- WPA3 with PMF.
- 802.1X on wired ports so staff cannot plug in their own AP.
- VPN for untrusted networks; remove saved open networks; disable auto-join.
- Never type a Wi-Fi or account password into a page that appears after joining.
- Periodic walk-around surveys.

## Common mistakes

- Treating every duplicate SSID as malicious.
- Believing the padlock on the Wi-Fi icon proves the network is genuine.
- Assuming HTTPS stops captive portal phishing.
- Forgetting the insider who plugs in a cheap router for convenience: also a rogue AP.

## Exam notes

**Memorise**

- [ ] Rogue AP versus evil twin
- [ ] Why clients connect
- [ ] WIDS, certificate validation, 802.1X, VPN

**Likely questions**

1. **What is an evil twin?**
   A malicious access point imitating a trusted network name.
2. **Why is it effective on open networks?**
   There is no shared secret that proves the AP is genuine.
3. **How does WPA2 enterprise protect users?**
   The server presents a certificate that the client can verify before sending credentials.
4. **Give two detection signs.**
   An unknown BSSID using your SSID; a security type different from the authorised one.
