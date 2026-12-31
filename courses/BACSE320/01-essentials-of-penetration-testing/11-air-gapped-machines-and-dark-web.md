---
title: "Air-gapped Machines and the Dark Web"
summary: "What an air gap protects and how it can be crossed; the surface, deep and dark web and how Tor hides traffic."
---

# Air-gapped Machines and the Dark Web

## The idea in plain language

An **air-gapped** computer is not connected to the internet or any untrusted network. It is used for very sensitive work such as industrial control, military systems and offline signing keys. The **dark web** is a part of the internet reachable only through anonymity software.

## Air gaps

### What it gives and does not give

An air gap removes remote network attacks. It does **not** remove people, removable media or the supply chain.

| Way across | How it works | Defence |
|---|---|---|
| Removable media | Infected USB stick carried in (the route associated with Stuxnet) | Ban or control USB; scan on a separate kiosk; one way transfer |
| Insider | A person with access copies or plants | Two person rule, logging, vetting |
| Supply chain | Tampered hardware or update arrives already compromised | Verify signatures and hashes; trusted vendors |
| Hidden connection | A forgotten Wi-Fi card, modem or maintenance laptop | Remove radios; audit cabling |
| Covert channels | Research shows data can leak slowly through sound, light, heat or electromagnetic emission | Physical separation, shielding, control of nearby devices |

Covert channels need the target to be compromised already and usually carry very little data.

A **data diode** is hardware that allows traffic in only one direction.

### Detection and defence

- Log every device insertion and alert on unknown ones.
- Keep an inventory and compare it regularly.
- File integrity checks on the isolated machines, since they cannot report to online tools.
- Patch through a controlled, verified offline process. Unpatched isolated systems are easy prey once something gets in.

## Surface, deep and dark web

| Layer | Meaning | Example |
|---|---|---|
| Surface web | Indexed by search engines | Public sites |
| Deep web | Not indexed, usually behind a login | Email, bank account, student portal |
| Dark web | Needs special software; addresses such as `.onion` | Tor onion services |

The deep web is far larger than the surface web and is mostly ordinary. The dark web is a small part with both legitimate uses (privacy, censorship resistance, whistle blowing) and criminal markets.

## How Tor works

```mermaid
flowchart LR
  U["User"] --> G["Entry guard"]
  G --> M["Middle relay"]
  M --> E["Exit relay"]
  E --> S["Website"]
```

The client wraps data in three layers of encryption (**onion routing**). Each relay removes one layer and learns only the previous and next hop.

| Node | Knows the user? | Knows the destination? |
|---|---|---|
| Entry guard | Yes | No |
| Middle | No | No |
| Exit | No | Yes, and can read the content if it is not HTTPS |

For onion services the traffic stays inside Tor: client and service meet at a **rendezvous point** and no exit relay is used.

Limits: a party that observes both ends can correlate timing; logging in with your real name removes anonymity; browser flaws can reveal you.

## Worked example: why an exit relay matters

A student visits `http://example.org` through Tor.

- The college network sees an encrypted connection to a Tor relay, not the site.
- The site sees the exit relay's address.
- The exit relay sees the plain request, because it was HTTP.

With `https://` the exit relay sees the destination name but not the page content.

## Why a security team cares

Organisations monitor for leaked credentials and data offered for sale, usually through a **threat intelligence service**. Buying, downloading or browsing illegal material is itself an offence, and stolen data must not be collected just because it is visible.

**Detection and defence** on a corporate network: published Tor relay lists can be used to flag connections to and from Tor; block or alert according to policy; if company credentials appear in a leak, force resets and require MFA.

## Common mistakes

- Saying an air gap makes a system unhackable.
- Using "deep web" and "dark web" as the same thing.
- Claiming Tor encrypts the final hop to an HTTP site.
- Assuming anonymity makes an act legal.

## Exam notes

**Memorise**

- [ ] Ways to cross an air gap
- [ ] Surface, deep, dark
- [ ] Three relays and what each knows

**Likely questions**

1. **What is an air gap?**
   Physical isolation of a system from untrusted networks.
2. **How did Stuxnet-style attacks reach isolated systems?**
   Through infected removable media and supply chain contact.
3. **Why is it called onion routing?**
   The data is encrypted in layers that relays peel off one at a time.
4. **What can an exit relay see?**
   The destination and any unencrypted content, but not the user's address.
