---
title: "WPA and WPA2 Handshake Theory"
summary: "How the passphrase becomes keys, what each of the four handshake messages does, and why a capture allows offline guessing."
---

# WPA and WPA2 Handshake Theory

## The idea in plain language

The client and access point both know the passphrase and want to prove it **without sending it**. They exchange two random numbers, both compute the same session key, and each proves possession with a check value. Anyone who records this can later test guesses against the check value.

## The key hierarchy

$$\text{PMK} = \text{PBKDF2-HMAC-SHA1}(\text{passphrase}, \text{SSID}, 4096, 256 \text{ bits})$$

$$\text{PTK} = \text{PRF}(\text{PMK}, \text{"Pairwise key expansion"}, \min(AA,SA) \parallel \max(AA,SA) \parallel \min(AN,SN) \parallel \max(AN,SN))$$

where AA and SA are the AP and station MAC addresses and AN and SN are their nonces.

| Key | Full name | Use |
|---|---|---|
| PSK | Pre-shared key | In personal mode this **is** the PMK |
| PMK | Pairwise master key | Long term, never sent |
| PTK | Pairwise transient key | Fresh per association |
| KCK | Key confirmation key (part of PTK) | Computes the MIC |
| KEK | Key encryption key | Encrypts the group key in transit |
| TK | Temporal key | Encrypts data |
| GTK | Group temporal key | Broadcast and multicast traffic |

For CCMP the PTK is 384 bits: KCK 128, KEK 128, TK 128.

## The four way handshake

```mermaid
sequenceDiagram
  participant A as AP (authenticator)
  participant S as Station (supplicant)
  A->>S: 1. ANonce
  Note over S: Derives PTK
  S->>A: 2. SNonce and MIC
  Note over A: Derives PTK, verifies MIC
  A->>S: 3. Encrypted GTK, install keys, MIC
  S->>A: 4. Acknowledge, MIC
```

The messages travel as **EAPOL-Key** frames. A **MIC** (message integrity code) is an HMAC computed with the KCK.

## Why a capture is enough to test guesses

Everything needed except the passphrase is in clear: SSID, both MAC addresses, both nonces, the message and its MIC. For each candidate passphrase:

1. Derive the PMK (4096 iterations).
2. Derive the PTK.
3. Compute the MIC over the captured message.
4. Compare with the captured MIC.

A match means the guess is correct. No contact with the network is needed, so the AP cannot lock the attacker out. Capturing messages 1 and 2 is sufficient for this test.

There is also a **PMKID** value that some APs include in the first message; it allows a similar offline test without any client.

## Computing a PMK

This runs in Python's standard library and shows the role of the SSID as salt.

```python
import hashlib

def pmk(passphrase, ssid):
    return hashlib.pbkdf2_hmac("sha1", passphrase.encode(), ssid.encode(), 4096, 32)

for ssid in ("LabNet", "LabNet-2"):
    print(ssid, pmk("correct horse battery staple", ssid).hex()[:32])
```

The same passphrase gives different PMKs for different SSIDs:

```text
LabNet b1cf8441a5682615e7f1d570dc5488dd
LabNet-2 9dfe2edddee3557ede4ecd78b0828cf4
```

So precomputed tables must be built per SSID, and an unusual SSID removes the value of tables made for default names.

## Worked example: cost of one guess

PBKDF2 with 4096 iterations and a 256 bit output using SHA-1 (160 bit output) needs two blocks. Each iteration is one HMAC, which is about 2 SHA-1 compressions once the key pads are prepared.

$$\text{work} \approx 2 \text{ blocks} \times 4096 \times 2 = 16{,}384 \text{ SHA-1 compressions}$$

A device doing $10^9$ compressions per second could therefore try about $10^9 / 16384 \approx 61{,}000$ passphrases per second. The deliberate slowness is what makes a long random passphrase safe.

## WPA versus WPA2 versus WPA3

| Point | WPA | WPA2 | WPA3-Personal |
|---|---|---|---|
| Cipher | TKIP | CCMP | CCMP or GCMP |
| Authentication | 4 way handshake | 4 way handshake | SAE, then 4 way handshake |
| Offline guessing from capture | Yes | Yes | No |
| Forward secrecy | No | No | Yes |

**SAE** (Simultaneous Authentication of Equals) is a password authenticated key exchange: each guess needs a live exchange with the network.

## Detection and defence

**Detection**: the capture itself is silent. The forced reconnect before it may be visible as deauthentication frames.

**Defence**: long random passphrase, unique SSID, WPA3, PMF, update firmware (the 2017 KRACK attacks targeted handshake message replay and were fixed by patches).

## Common mistakes

- Saying the password is sent in the handshake.
- Saying the handshake can be "decrypted". It is only used to verify guesses.
- Confusing PMK with PTK.
- Forgetting that the SSID is the salt.

## Exam notes

**Memorise**

- [ ] PMK formula and 4096 iterations
- [ ] Contents of the four messages
- [ ] Why offline guessing works; SAE fixes it

**Likely questions**

1. **What are ANonce and SNonce for?**
   They make the session keys fresh for every association.
2. **What is the MIC?**
   A keyed checksum proving the sender holds the right PTK and the message was not altered.
3. **Why is the GTK sent in message 3?**
   The station needs it to decrypt broadcast traffic, and by then it can be protected with the KEK.
4. **What does WPA3 change?**
   SAE replaces the pre-shared key derivation from a password, blocking offline guessing and adding forward secrecy.
