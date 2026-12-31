---
title: "Wordlist Cracking"
summary: "Dictionary, rule and brute force guessing against a captured handshake or hash, with keyspace and time calculations."
---

# Wordlist Cracking

## The idea in plain language

People choose predictable passwords. Instead of every possible string, try likely ones first: a list of words and leaked passwords, with common changes such as a capital letter or a year at the end. Success depends entirely on whether the password is guessable.

## Attack types

| Type | Tries | Strength | Weakness |
|---|---|---|---|
| Dictionary | Entries in a list | Fast | Misses anything not listed |
| Rule based | List plus mutations | Catches human habits | Bigger search |
| Mask | A pattern, such as word then 4 digits | Efficient when the pattern is known | Needs a good guess |
| Brute force | All combinations | Always succeeds eventually | Exponential |
| Rainbow table | Precomputed hashes | Fast lookup | Useless against salts |

## Online and offline

| Point | Online | Offline |
|---|---|---|
| Target | Live login service | Captured hash or handshake |
| Rate | Limited by the server | Limited by hardware |
| Defence | Lockout, rate limit, MFA | Slow salted hashing, strong passwords |

## Lab procedure for your own network

You already have a capture containing the handshake from your own access point.

```bash
aircrack-ng lab-01.cap                              # confirms "1 handshake"
aircrack-ng -w wordlist.txt -b AA:BB:CC:00:11:22 lab-01.cap
```

Kali ships a well known list at `/usr/share/wordlists/rockyou.txt.gz`. For a demonstration, set your lab passphrase to an entry in a short list you wrote. GPU tools such as hashcat do the same test much faster.

For local password auditing on a system you administer, John the Ripper reads a file of hashes:

```bash
john --wordlist=wordlist.txt --rules hashes.txt
john --show hashes.txt
```

## Keyspace and entropy

$$N = C^L \qquad H = L \log_2 C \text{ bits}$$

$C$ is the alphabet size and $L$ the length. The formula holds only when characters are chosen **at random**.

## Worked example 1: time to search

Assume 500,000 WPA2 guesses per second (a strong GPU rig; an assumption for comparison).

| Passphrase | Keyspace | Bits | Full search |
|---|---|---|---|
| 8 digits | $10^8$ | 26.6 | about 3.3 minutes |
| 8 lower case letters | $26^8 \approx 2.09 \times 10^{11}$ | 37.6 | about 4.8 days |
| 8 letters and digits | $62^8 \approx 2.18 \times 10^{14}$ | 47.6 | about 13.8 years |
| 5 random words from 7776 | $7776^5 \approx 2.84 \times 10^{19}$ | 64.6 | about 1.8 million years |

On average the password is found after half the space. WPA2 requires at least 8 characters.

## Worked example 2: rules

A list of 14 million words takes $14{,}000{,}000 / 500{,}000 = 28$ seconds. Applying 64 rules (capitalise, append digits and so on) gives 896 million candidates, $896 \times 10^6 / 5 \times 10^5 = 1792$ s, about 30 minutes.

So a password like a dictionary word plus `@123` offers little: it is inside the rules, however long it looks.

## Comparing difficulty (lab experiment)

| Password style | Expected result |
|---|---|
| Common word | Found at once by dictionary |
| Word with capital and number | Found with rules |
| Random 8 mixed characters | Not in list; brute force takes years at this rate |
| Random 5 word passphrase | Not practical |

## Detection and defence

**Detection**

- Offline cracking is invisible to the victim.
- Online guessing: many failed logins, many accounts tried with one password (**password spraying**), logins from unusual sources.

**Defence**

- Long, random passphrases; a password manager.
- Block known breached passwords at set time.
- MFA, rate limiting, lockout with care.
- Salted slow hashing for stored passwords.
- WPA3 to remove offline guessing.
- Change default router passwords.

Current NIST guidance (SP 800-63B) favours length and breached password checks over forced composition rules and routine expiry.

## Common mistakes

- Using $C^L$ for a password that a person invented.
- Saying a wordlist attack always succeeds.
- Ignoring rules and mask attacks when judging strength.
- Running guessing against accounts you are not authorised to test.

## Exam notes

**Memorise**

- [ ] Dictionary, rule, mask, brute force
- [ ] $N = C^L$, $H = L\log_2 C$
- [ ] Online versus offline defences

**Likely questions**

1. **Find the entropy of a random 12 character password from 95 symbols.**
   $12 \times \log_2 95 \approx 78.8$ bits.
2. **Why are rainbow tables defeated by salt?**
   Each salt would need its own table.
3. **What is password spraying?**
   Trying a few common passwords across many accounts to avoid lockout.
4. **Why is wordlist success not guaranteed?**
   The password may not be in the list or its variations.
