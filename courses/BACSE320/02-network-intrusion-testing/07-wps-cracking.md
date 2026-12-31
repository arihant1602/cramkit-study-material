---
title: "WPS Cracking"
summary: "How Wi-Fi Protected Setup works, why its PIN design cuts 100 million guesses to 11,000, and how to defend."
---

# WPS Cracking

## The idea in plain language

**Wi-Fi Protected Setup (WPS)** lets a device join without typing the passphrase: press a button or enter an 8 digit PIN. The PIN method has a design flaw that makes guessing it practical, and the router then hands over the real WPA passphrase.

## Methods

| Method | How | Risk |
|---|---|---|
| Push button (PBC) | Press on router, then device, within 2 minutes | Low, needs physical access and timing |
| PIN | Enter 8 digits | **Online guessing** |
| NFC | Tap | Rarely used |

## The flaw

The 8 digit PIN appears to give $10^8 = 100{,}000{,}000$ possibilities. But:

1. The last digit is a **checksum** of the other seven, so only $10^7$ PINs are valid.
2. The registration protocol checks the **first four digits** and the **last four** separately, and the failure point reveals which half was wrong.

So the attacker solves two small problems:

- First half: $10^4 = 10{,}000$ possibilities.
- Second half: 3 free digits plus the checksum, $10^3 = 1{,}000$.

$$\text{Worst case} = 10^4 + 10^3 = 11{,}000 \text{ attempts}$$

$$\text{Average} \approx 5{,}000 + 500 = 5{,}500 \text{ attempts}$$

## Worked example 1: time needed

At 3 seconds per attempt:

| Case | Attempts | Time |
|---|---|---|
| Designed as intended (7 free digits, checked together) | $10^7$ | about 347 days |
| With split checking, worst case | 11,000 | about 9.2 hours |
| With split checking, average | 5,500 | about 4.6 hours |

A strong WPA passphrase gives no protection here, because success returns the passphrase itself.

## Worked example 2: with lockout

The router locks WPS for 60 seconds after every 10 wrong PINs, and attempts themselves are instantaneous compared with the lock. Worst case waiting is about

$$\frac{11000}{10} \times 60 = 66{,}000 \text{ s} \approx 18.3 \text{ hours}$$

A temporary lockout only slows the attack. A lockout that stays until an administrator resets it stops it.

## The checksum digit

For the first seven digits, take the digits in odd positions (1st, 3rd, 5th, 7th) times 3 and add the digits in even positions. The check digit brings the total to a multiple of 10.

For PIN body `1234567`:

- Odd positions: $1+3+5+7 = 16$, times 3 is $48$.
- Even positions: $2+4+6 = 12$.
- Total $60$. Check digit $= (10 - 60 \bmod 10) \bmod 10 = 0$.

The full PIN is `12345670`, a well known example value that should never be a router's PIN.

## Offline variant

Some router chipsets generated the protocol's secret random numbers poorly. Then a single exchange allows the PIN to be tested **offline** (known as the Pixie Dust attack), in seconds. Whether a device is affected depends on its firmware.

## Lab check

```bash
sudo wash -i wlan0mon     # lists nearby APs with WPS enabled and lock status
```

To test your own router, tools such as Reaver or Bully perform the online guessing. The practical assessment result is simply "WPS PIN enabled: yes or no", and the recommendation is to disable it, so there is rarely a reason to run the full attack.

## Detection and defence

**Detection**

- Router logs showing repeated failed WPS registrations or WPS lock messages.
- Many EAP exchanges from one unknown client.

**Defence**

- **Disable WPS** (or at least the PIN method) in the router settings and verify with `wash` that it is really off.
- Update firmware.
- Require lockout after failed attempts.
- Change the Wi-Fi passphrase if WPS was exposed, because it may already be known.
- WPA3 networks do not use WPS.

## WPS attack compared with passphrase cracking

| Point | WPS PIN | WPA2 passphrase |
|---|---|---|
| Where guessing happens | Online against the router | Offline against a captured handshake |
| Speed limit | Router response time and lockout | Attacker's hardware |
| Depends on password strength | No | Yes |

## Common mistakes

- Writing $10^8$ as the effective search space.
- Saying a long passphrase protects a WPS enabled router.
- Forgetting the checksum when counting the second half.
- Trusting the router's "disabled" toggle without checking.

## Exam notes

**Memorise**

- [ ] 8 digits, 4 plus 4 split, last is checksum
- [ ] 11,000 worst case
- [ ] Disable WPS

**Likely questions**

1. **Why can a WPS PIN be found quickly?**
   The two halves are verified separately and one digit is a checksum.
2. **How many attempts at most?**
   11,000.
3. **What does the attacker obtain?**
   The network's WPA or WPA2 credentials.
4. **Best countermeasure?**
   Disable WPS PIN.
