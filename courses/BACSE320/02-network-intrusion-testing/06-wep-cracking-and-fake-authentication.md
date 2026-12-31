---
title: "Gaining Access: WEP Cracking and Fake Authentication"
summary: "Why WEP is broken, how weak IVs are collected, and the role of fake authentication against an idle WEP network."
---

# Gaining Access: WEP Cracking and Fake Authentication

## The idea in plain language

**Gaining access** means obtaining what is needed to join the network. WEP, the first Wi-Fi protection, can be broken because it reuses values in a way that leaks the key. Collect enough packets and the key falls out, however complex it is.

> [!IMPORTANT]
> Run these only against a lab access point you own and deliberately set to WEP.

## How WEP encrypts

```mermaid
flowchart LR
  IV["24 bit IV"] --> S["Seed = IV followed by key"]
  K["40 or 104 bit key"] --> S
  S --> R["RC4 keystream"]
  P["Plaintext plus CRC-32"] --> X["XOR"]
  R --> X
  X --> C["Ciphertext, sent with IV in clear"]
```

$$C = (P \parallel \text{CRC}(P)) \oplus \text{RC4}(IV \parallel K)$$

## Why it fails

| Flaw | Consequence |
|---|---|
| IV is only 24 bits and sent in clear | IVs repeat; same IV and key give the same keystream |
| Key is static and prefixed by a public IV | Statistical attacks on RC4 (FMS, PTW) recover the key |
| CRC-32 is linear | Data can be altered and the checksum fixed up: no real integrity |
| No replay protection | Captured packets can be injected again |

### Keystream reuse

If two messages use the same keystream $R$:

$$C_1 \oplus C_2 = (P_1 \oplus R) \oplus (P_2 \oplus R) = P_1 \oplus P_2$$

The key stream cancels, exposing the relationship between plaintexts.

## Worked example 1: IV repetition

There are $2^{24} = 16{,}777{,}216$ IVs. With random IVs, the birthday estimate for a 50% chance of a repeat is about $1.1774 \sqrt{2^{24}} \approx 4823$ packets. At 500 packets per second that takes under 10 seconds.

Even if IVs are sequential, the whole space is used in $16{,}777{,}216 / 500 \approx 33{,}554$ seconds, about 9.3 hours.

## Worked example 2: XOR by hand

Keystream byte `1010 1100`, plaintext bytes `0100 0001` and `0100 0010`.

- $C_1 = 0100\,0001 \oplus 1010\,1100 = 1110\,1101$
- $C_2 = 0100\,0010 \oplus 1010\,1100 = 1110\,1110$
- $C_1 \oplus C_2 = 0000\,0011$, which equals $P_1 \oplus P_2$.

## Lab procedure

1. Capture on the target channel.

```bash
sudo airodump-ng --bssid AA:BB:CC:00:11:22 -c 6 -w wep wlan0mon
```

2. Wait for data packets (the `#Data` count, which reflects new IVs).
3. Test the capture. Tens of thousands of IVs are usually needed for the PTW method.

```bash
aircrack-ng wep-01.cap
```

## Fake authentication

### The problem

On an idle network there is little traffic, so few IVs. To generate traffic the attacker wants the AP to accept frames from the attacker's adapter. An AP **ignores** data from a station that is not associated.

### The idea

WEP networks commonly use **open system authentication**: the AP accepts anyone's authentication request, and the key matters only for data. So a station can authenticate and associate without knowing the key. This is **fake authentication**. It does not give network access; it only makes the AP willing to process the station's frames.

```bash
sudo aireplay-ng --fakeauth 0 -a AA:BB:CC:00:11:22 -h 02:11:22:33:44:55 wlan0mon
```

`-h` is your own adapter's MAC. After a successful association the client list shows it.

Once associated, captured ARP requests can be re-sent (**ARP request replay**). The AP answers each with a new IV, raising the data count quickly.

```bash
sudo aireplay-ng --arpreplay -b AA:BB:CC:00:11:22 -h 02:11:22:33:44:55 wlan0mon
```

| Authentication | How | Security note |
|---|---|---|
| Open system | No proof required | Fake authentication works |
| Shared key | AP sends a challenge to encrypt | Looks stronger, but exposes plaintext and ciphertext pairs, so it is worse |

## Detection and defence

**Detection**: repeated association from an unknown MAC, a sudden flood of identical sized ARP frames, rapidly rising data rates on a quiet network.

**Defence**: there is no safe WEP configuration. Replace it with WPA3, or WPA2 with AES. Remove or isolate devices that only support WEP. MAC filtering does not help since a permitted address can be copied.

## Common mistakes

- Saying a longer WEP key fixes it.
- Believing fake authentication means the attacker now knows the key.
- Counting beacons instead of data packets.
- Thinking shared key authentication is safer than open system for WEP.

## Exam notes

**Memorise**

- [ ] 24 bit IV, RC4, CRC-32
- [ ] Fake authentication then ARP replay
- [ ] $C_1 \oplus C_2 = P_1 \oplus P_2$

**Likely questions**

1. **Why is WEP insecure?**
   Short IVs sent in clear, RC4 key scheduling weakness, linear checksum and no replay protection.
2. **What is the purpose of fake authentication?**
   To associate with the AP so it accepts injected frames on a quiet network.
3. **Does a 104 bit key solve the problem?**
   No, the attack needs somewhat more packets but still works.
4. **Why replay ARP requests?**
   Each reply is encrypted under a new IV, supplying data for analysis.
