---
title: "Securing Networks from Wireless Attacks"
summary: "A layered hardening plan for Wi-Fi that answers each attack in this module, with monitoring and an audit checklist."
---

# Securing Networks from Wireless Attacks

## The idea in plain language

Each attack relies on a particular weakness. Remove the weakness, limit what a successful attacker can reach, and watch for attempts.

## Attack to defence map

| Attack | Weakness used | Primary defence | Detection |
|---|---|---|---|
| Sniffing | Open or weak encryption | WPA3; HTTPS and VPN above it | Not detectable if passive |
| Deauthentication | Unprotected management frames | PMF required | WIDS frame rate alerts |
| Evil twin | Trust in the network name | 802.1X with certificate validation | Unknown BSSID alerts |
| WEP cracking | Broken cipher design | Remove WEP | Replay floods |
| WPS PIN guessing | Split PIN check | Disable WPS | Router logs |
| Handshake cracking | Weak passphrase | Long random passphrase, WPA3-SAE | Preceding deauthentication |
| Router takeover | Default admin password | Change it, disable remote admin | Config change logs |

## Configuration checklist

1. **Encryption**: WPA3 where clients allow; otherwise WPA2 with AES only. No TKIP, no WEP.
2. **Passphrase**: at least 15 random characters or 5 random words.
3. **PMF**: required, or optional during migration.
4. **WPS**: off, and verify.
5. **Administration**: new admin password, management only from the wired side, HTTPS for the interface.
6. **Firmware**: update; replace devices that no longer receive updates.
7. **SSID**: unique, with no personal or organisation-sensitive detail.

## Architecture

```mermaid
flowchart TD
  R["Router and firewall"] --> S["Staff WLAN: 802.1X"]
  R --> G["Guest WLAN: internet only, client isolation"]
  R --> I["IoT WLAN: restricted"]
  R --> W["Wired servers"]
```

**Segmentation** means a compromised guest or smart bulb cannot reach servers. **Client isolation** stops guests talking to one another, which also blocks many man-in-the-middle attacks between them.

## Personal versus Enterprise

| Point | Personal (PSK or SAE) | Enterprise (802.1X) |
|---|---|---|
| Secret | One shared passphrase | Per user credentials or certificates |
| Revoking one person | Change for everyone | Disable that account |
| Needs | Only the AP | RADIUS server |
| Suits | Home, small office | Organisations |

```mermaid
sequenceDiagram
  participant C as Client (supplicant)
  participant A as AP (authenticator)
  participant R as RADIUS server
  C->>A: Association and EAP start
  A->>R: Forwards EAP messages
  R->>C: Server certificate (through AP)
  C->>R: User credential inside TLS tunnel
  R->>A: Accept, with key material
  A->>C: Four way handshake
```

## Controls that are weak

| Control | Why |
|---|---|
| Hidden SSID | Name appears when clients connect |
| MAC filtering | Addresses are visible and can be copied |
| Disabling DHCP | Addressing is easy to work out from traffic |
| Reducing power only | A better antenna still hears |

They may tidy things up but must never be the main defence.

## Worked example: hardening plan for a small office

Current state: WPA2-PSK "office123", WPS on, default admin password, one network for staff, visitors and a CCTV recorder.

| Priority | Action | Reason |
|---|---|---|
| 1 | Change admin password, update firmware | Whole device at risk |
| 2 | Disable WPS | Bypasses any passphrase |
| 3 | New random passphrase, WPA2/WPA3 transition mode, PMF on | Stop guessing and deauthentication |
| 4 | Separate guest and CCTV networks | Limit reach |
| 5 | Plan 802.1X | Per user revocation |

Strength gain: "office123" is a word followed by digits, which rule based guessing finds quickly. A random 16 character passphrase from 62 symbols has $16 \log_2 62 \approx 95$ bits.

## Ongoing monitoring and testing

- Keep an inventory of authorised BSSIDs.
- WIDS or periodic surveys for rogue access points.
- Send AP, RADIUS and DHCP logs to a central log server.
- Retest after changes; review access for departed staff.

## Common mistakes

- Listing hidden SSID and MAC filtering as the solution.
- Upgrading to WPA3 transition mode and assuming WPA2 clients are now protected like WPA3 ones.
- Sharing one passphrase for years.
- Forgetting IoT devices and the router's own admin page.

## Exam notes

**Memorise**

- [ ] The attack to defence table
- [ ] Enterprise components: supplicant, authenticator, authentication server
- [ ] Segmentation and client isolation

**Likely questions**

1. **Give four steps to secure a home Wi-Fi network.**
   WPA2 or WPA3 with a strong passphrase, disable WPS, change the admin password, update firmware.
2. **Why is MAC filtering insufficient?**
   An attacker can observe an allowed address and use it.
3. **Name the three 802.1X roles.**
   Supplicant, authenticator, authentication server.
4. **What does client isolation do?**
   Prevents wireless clients from communicating directly with each other.
