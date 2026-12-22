---
title: "Security Attacks, Trust and Threats"
summary: "What can go wrong on a shared network, the security properties each attack breaks, the role of trust assumptions, and the basic cryptographic tools used in defence."
---

# Security Attacks, Trust and Threats

A network carries your data across links and devices that you do not control. Network security starts by asking two questions: **who might misbehave**, and **what are we willing to assume is safe**.

---

## 1. Trust and Threat

- **Threat:** a potential event or adversary behaviour that the system should prevent or limit.
- **Attack:** an actual attempt to carry out a threat.
- **Vulnerability:** a weakness that an attack can exploit.
- **Trust:** an assumption that some party, link or component will behave correctly.

Trust and threat are two sides of one design decision. Whatever you do not trust must be treated as a threat and defended against.

| Environment | What is usually trusted | What is treated as a threat |
| --- | --- | --- |
| Open cafe Wi-Fi | Your own device | Anyone in radio range can listen or inject frames |
| Cable between two servers in a locked room | The physical link | Software bugs and insiders |
| Company LAN | Staff machines, to a degree | Outsiders, infected laptops, malicious staff |
| Public Internet | Very little | Every router and host on the path |

No system removes all trust. Even strong encryption still trusts the operating system that holds the key.

> [!NOTE]
> The early Internet connected a small community that largely trusted its members. Security was not built into IP or TCP, so protocols such as IPsec, TLS, SSH and DNSSEC were added later.

---

## 2. Security Goals

| Property | Question it answers | Typical mechanism |
| --- | --- | --- |
| **Confidentiality** | Can others read it? | Encryption |
| **Integrity** | Was it changed? | Message authentication code (MAC), digital signature |
| **Authentication** | Who sent it, or who am I talking to? | Certificates, shared keys, signatures |
| **Availability** | Can legitimate users use the service? | Redundancy, rate limiting, filtering |
| **Access control** | Is this party allowed to do this? | Firewalls, permissions |
| **Non-repudiation** | Can the sender later deny it? | Digital signature |
| **Freshness (anti-replay)** | Is this a new message, not an old copy? | Sequence numbers, nonces, timestamps |

The first three of confidentiality, integrity and availability are often called the **CIA triad**.

A MAC gives integrity and origin authentication, but **not** non-repudiation: both parties hold the same key, so either could have created the message.

---

## 3. Passive and Active Attacks

| Aspect | Passive attack | Active attack |
| --- | --- | --- |
| Action | Observes traffic | Alters, injects, blocks or replays traffic |
| Examples | Eavesdropping, traffic analysis | Spoofing, modification, replay, denial of service |
| Property harmed | Confidentiality | Integrity, authentication, availability |
| Detection | Very hard, nothing changes | Often possible |
| Main strategy | Prevent (encrypt) | Detect and recover |

### 3.1 Common attacks

- **Eavesdropping (sniffing):** capturing packets and reading their contents.
- **Traffic analysis:** learning who talks to whom, when and how much, even if contents are encrypted.
- **Spoofing (masquerade):** faking an identity, such as a source IP address, ARP reply or DNS answer.
- **Man in the middle:** the attacker sits between two parties and relays or alters messages while each believes the link is direct.
- **Modification:** changing data in transit.
- **Replay:** re-sending a valid captured message, for example a payment request.
- **Denial of service (DoS):** exhausting bandwidth, memory or CPU. A **distributed** DoS uses many compromised hosts.
- **SYN flood:** many TCP SYNs with no final ACK fill the server's half-open connection queue. SYN cookies defend against it.
- **Session hijacking:** taking over an established session, for example with a stolen cookie.
- **Phishing:** tricking a person into giving up credentials. It attacks the user rather than the protocol.

### 3.2 Man in the middle

```mermaid
sequenceDiagram
    participant A as Alice
    participant M as Mallory
    participant B as Bank
    A->>M: "Login request (believes this is the bank)"
    M->>B: "Forwards login as Alice"
    B-->>M: "Session granted"
    M-->>A: "Fake confirmation"
    M->>B: "Sends own transfer request"
```

The defence is **authentication of the other end**, such as checking the server certificate in TLS. Encryption alone does not help if you encrypted to the attacker.

---

## 4. Malicious Software

| Type | Defining feature | Needs a host program? | Needs user action? |
| --- | --- | --- | --- |
| **Virus** | Attaches to a file or program and copies itself | Yes | Usually |
| **Worm** | Self-contained and spreads over the network by itself | No | Usually not |
| **Trojan horse** | Looks useful but hides harmful behaviour | No | Yes |
| **Spyware** | Secretly collects information | No | Varies |
| **Ransomware** | Encrypts or locks data and demands payment | No | Varies |
| **Backdoor** | Hidden way around normal authentication | No | No |
| **Botnet** | Many infected hosts under one remote controller | No | No |

Network encryption does not stop malware. Malicious code on an endpoint sees data before it is encrypted and after it is decrypted.

---

## 5. Cryptographic Building Blocks

### 5.1 Symmetric and public-key ciphers

| Aspect | Symmetric (secret key) | Asymmetric (public key) |
| --- | --- | --- |
| Keys | One shared key | Public and private key pair |
| Speed | Fast | Much slower |
| Main problem | Distributing the key safely | Verifying who owns a public key |
| Examples | AES, ChaCha20 | RSA, elliptic-curve schemes |
| Typical use | Bulk data | Authentication and key establishment |

- For **confidentiality** with public keys: encrypt with the receiver's public key, decrypt with the receiver's private key.
- For a **signature**: sign with the sender's private key, verify with the sender's public key.

Real protocols are **hybrid**: public-key methods (often Diffie-Hellman) establish a session key, then a symmetric cipher protects the data.

### 5.2 Hashes, MACs and signatures

- **Cryptographic hash** (SHA-256): a fixed-length digest with no key. Alone it does not stop an attacker, who can change the message and recompute the hash.
- **MAC** (HMAC-SHA-256): a hash keyed with a shared secret. Gives integrity and origin authentication.
- **Digital signature:** created with a private key, so third parties can verify it.

### 5.3 Key length

**Kerckhoffs's principle:** a system should stay secure even if everything except the key is public.

An $n$-bit key has $2^n$ possible values, and brute force needs $2^{n-1}$ trials on average.

Worked example: at $10^{12}$ trials per second, how long does a 56-bit key take on average?

$$t = \frac{2^{55}}{10^{12}} \approx 3.6 \times 10^{4} \text{ s} \approx 10 \text{ hours}$$

For a 128-bit key the same machine needs about $1.7 \times 10^{26}$ s, which is about $5.4 \times 10^{18}$ years.

---

## 6. Where Security Sits in the Stack

| Layer | Mechanism | Protects |
| --- | --- | --- |
| Application | PGP, S/MIME, SSH | One application's data |
| Between transport and application | TLS | One connection |
| Network | IPsec | All IP traffic between two points |
| Link | WPA3, MACsec | One link only |
| Boundary | Firewall, IDS/IPS | A site or host |

An **IDS** (intrusion detection system) watches and raises alerts. An **IPS** (intrusion prevention system) sits in the traffic path and can block.

---

## 7. Worked Scenario: An Online Purchase

| Threat | Property broken | Defence |
| --- | --- | --- |
| Someone on the Wi-Fi reads the card number | Confidentiality | TLS encryption |
| Order quantity changed from 1 to 100 | Integrity | TLS record authentication |
| Fake shop site answers the request | Authentication | Server certificate check |
| Captured payment request sent again | Freshness | Sequence numbers in TLS, transaction IDs in the application |
| Customer denies placing the order | Non-repudiation | Signed transaction |
| Shop flooded during a sale | Availability | DDoS filtering, capacity |

---

## 8. Common Mistakes

- **"Encryption gives integrity."** Plain encryption may let an attacker flip bits without detection. Use a MAC or an authenticated cipher mode.
- **"A hash proves who sent it."** Anyone can compute an unkeyed hash. Use a MAC or signature.
- **Mixing up virus and worm.** A worm spreads on its own; a virus needs a host file.
- **Calling a replayed message a modification.** A replay is unchanged, so its MAC still verifies. Freshness checks are needed.
- **"A firewall makes the network secure."** It does nothing against traffic that never crosses it.

---

## 9. Exam Notes

### Checklist

- [ ] Define threat, attack, vulnerability and trust
- [ ] Security properties with one mechanism each
- [ ] Passive versus active attacks with examples
- [ ] Virus, worm, Trojan, botnet, backdoor, spyware
- [ ] Symmetric versus public key; hash versus MAC versus signature
- [ ] Which key encrypts and which key signs

### Likely Questions and Short Answers

1. **Why are trust and threats linked?**
   A designer either trusts a component or defends against it. Changing the environment changes which assumptions are safe.

2. **Why are passive attacks hard to detect?**
   They do not alter traffic, so there is nothing to notice. The remedy is prevention by encryption.

3. **How do you stop replay attacks?**
   Put a sequence number, nonce or timestamp inside the authenticated part of each message and reject repeats.

4. **Why use both public-key and symmetric cryptography?**
   Public-key methods solve authentication and key agreement, while symmetric ciphers are fast enough for bulk data.

5. **What does a MAC not provide?**
   Confidentiality and non-repudiation.
