---
title: "Encapsulating Security Payload"
summary: "ESP packet format, encapsulation and decapsulation, padding, anti replay window and the two modes."
---

# Encapsulating Security Payload

## The idea in plain language

ESP wraps the data in an envelope: a header that tells the receiver which keys to use, the encrypted contents, and a seal that shows nothing was altered.

## Packet format

| Field | Size | Protection | Purpose |
|---|---|---|---|
| SPI | 32 bits | authenticated | selects the SA |
| Sequence number | 32 bits | authenticated | anti replay |
| Payload data | variable | encrypted and authenticated | protected data (with IV if needed) |
| Padding | 0 to 255 bytes | encrypted and authenticated | block alignment, hides length |
| Pad length | 8 bits | encrypted and authenticated | |
| Next header | 8 bits | encrypted and authenticated | type of payload, e.g. 6 for TCP |
| ICV | variable | | integrity check value |

ESP is IP protocol number 50; AH is 51.

## Padding: worked example

Payload 100 bytes, 16 byte cipher block. The encrypted part is payload + padding + 2 bytes. $100 + 2 = 102$; next multiple of 16 is 112, so **padding = 10 bytes**. With 8 byte header, 16 byte IV and 16 byte ICV the ESP part is $8+16+112+16 = 152$ bytes.

## Sender (tunnel mode)

1. Look up the SPD, then the SA.
2. Take the whole original IP packet.
3. Append padding, pad length and next header (4 means IPv4 inside).
4. Encrypt.
5. Prepend SPI and sequence number (incremented).
6. Compute the ICV over header and ciphertext.
7. Add a new outer IP header with gateway addresses.

## Receiver (decapsulation)

1. Use SPI (with destination and protocol) to find the SA.
2. Check the sequence number against the replay window.
3. Verify the ICV. Discard if wrong.
4. Decrypt and remove padding.
5. Extract the inner packet, check it against the SPD, and forward.

```mermaid
flowchart LR
    A["Inner IP packet"] --> B["Add trailer"]
    B --> C["Encrypt"]
    C --> D["Add ESP header"]
    D --> E["Add ICV"]
    E --> F["Add new IP header"]
```

Authenticating **after** encrypting lets the receiver reject forged packets without decrypting.

## Transport against tunnel ESP

| | Transport | Tunnel |
|---|---|---|
| Encrypted | transport segment and trailer | entire inner packet and trailer |
| Authenticated | ESP header plus encrypted part | same |
| Outer IP header | original, not authenticated | new, not authenticated |
| Traffic analysis | endpoints visible | inner endpoints hidden |

## Anti replay window

Window size $W$ (default 64). Highest accepted number $N$.

| Received number | Action |
|---|---|
| inside $N-W+1$ to $N$ and new | verify, mark |
| inside window and already marked | discard |
| greater than $N$ | verify, slide window right |
| smaller than the window | discard |

Example: $W=64$, $N=200$: window is 137 to 200. Packet 150 (unmarked) is accepted, 100 is discarded, 210 moves the window to 147 to 210.

The counter must not wrap; a new SA is negotiated first.

## Algorithms

Encryption: AES-CBC, AES-GCM, ChaCha20-Poly1305. Integrity: HMAC-SHA-256-128. AEAD modes give both at once.

## Common mistakes

- Saying ESP protects the outer IP header.
- Authenticating plaintext rather than ciphertext.
- Sliding the window before verifying the ICV, which lets forged numbers push it forward.

## Exam notes

**Memorise**

- [ ] Field order and which are encrypted
- [ ] Window rules

**Likely questions**

1. **Which fields are not encrypted?**
   SPI, sequence number, ICV.
2. **Why pad?**
   Cipher block size, field alignment, hiding length.
3. **How does tunnel mode protect the whole packet?**
   The original header and data become the encrypted payload.
4. **IP protocol number of ESP?**
   50.
5. **Purpose of the sequence number?**
   Replay protection.
