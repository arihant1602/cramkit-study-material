---
title: "Kerberos"
summary: "Kerberos version 4 and 5: the authentication server, ticket granting server, tickets, authenticators and message exchange."
---

# Kerberos

## The idea in plain language

A campus has many servers (mail, library, files) and you want to type your password **once**. Kerberos is a trusted third party that checks you once and hands you time limited tickets for each service. It uses only symmetric cryptography, and the password never crosses the network.

## Parties

| Party | Role |
|---|---|
| C | client workstation |
| AS | authentication server; knows every user password key |
| TGS | ticket granting server |
| V | application server |

AS and TGS together form the **KDC**.

## Tickets and authenticators

- **Ticket:** encrypted for the server, holds the session key, client ID, client address, times and lifetime. Reusable until it expires.
- **Authenticator:** built by the client, encrypted with the session key, holds client ID and a timestamp. Used **once**.

## Version 4 exchange

```mermaid
sequenceDiagram
    participant C as Client
    participant A as AS
    participant T as TGS
    participant V as Server
    C->>A: 1. ID c, ID tgs, TS1
    A->>C: 2. E(Kc, Kc-tgs, ID tgs, TS2, Lifetime2, Ticket-tgs)
    C->>T: 3. ID v, Ticket-tgs, Authenticator
    T->>C: 4. E(Kc-tgs, Kc-v, ID v, TS4, Ticket-v)
    C->>V: 5. Ticket-v, Authenticator
    V->>C: 6. E(Kc-v, TS5 + 1)
```

- $Ticket_{tgs} = E(K_{tgs}, [K_{c,tgs}, ID_c, AD_c, ID_{tgs}, TS_2, Life_2])$
- $Ticket_v = E(K_v, [K_{c,v}, ID_c, AD_c, ID_v, TS_4, Life_4])$
- $Auth = E(K_{c,tgs} \text{ or } K_{c,v}, [ID_c, AD_c, TS])$

| Phase | Messages | How often |
|---|---|---|
| Authentication service | 1, 2 | once per logon |
| Ticket granting service | 3, 4 | once per service type |
| Client server | 5, 6 | once per session |

**Single sign on:** the password derives $K_c$, used only to open message 2. Later services need only the ticket granting ticket.

## Threats and countermeasures

| Threat | Countermeasure |
|---|---|
| Password sniffing | password never sent |
| Impersonating a user with a stolen ticket | authenticator proves knowledge of the session key |
| Replay | timestamps, short lifetimes, replay cache |
| Fake server | step 6: only the real server can read the ticket and reply |
| Workstation reuse | ticket lifetimes and addresses |

## Realms

A **realm** is one KDC and its users and servers. For another realm, the local TGS issues a ticket for the remote TGS; the two share an inter realm key.

## Version 4 against version 5

| Point | v4 | v5 |
|---|---|---|
| Encryption | DES only | any, identified in the message |
| Network addresses | IP only | any type |
| Lifetime | 8 bit units of 5 minutes (about 21 hours) | explicit start and end times |
| Forwarding | no | yes |
| Inter realm | $N^2$ relationships | hierarchical trust |
| Double encryption of tickets | yes (wasteful) | removed |
| Pre authentication | no | available, slows password guessing |

## Limitations

- KDC is a single point of failure and a high value target.
- Clocks must be synchronised.
- Weak passwords can be guessed offline.

## Why a stolen message is of little use

An eavesdropper captures messages 1 to 6. Message 2 is encrypted with the user's password key, the tickets with server keys, and each authenticator with a session key. Reusing an authenticator fails the timestamp and replay checks. The one remaining attack is guessing a weak password against message 2, which pre authentication makes harder.

## Scaling

With $n$ users and $m$ services, Kerberos stores $n+m$ long term keys (plus the TGS key) instead of $n\times m$ passwords.

## Common mistakes

- Saying the password is sent to the AS.
- Treating ticket and authenticator as the same.
- Leaving out which key encrypts each item.

## Exam notes

**Memorise**

- [ ] Six messages and the two tickets

**Likely questions**

1. **Why a TGS as well as an AS?**
   So the password key is used once.
2. **Why is the authenticator needed?**
   A stolen ticket alone is then useless.
3. **What gives mutual authentication?**
   The server's reply with $TS_5+1$.
4. **What is in an authenticator?**
   Client ID, address and timestamp.
5. **What is a realm?**
   The users and servers served by one Kerberos database.
