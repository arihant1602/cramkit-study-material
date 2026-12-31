---
title: "Secure Hash Algorithm (SHA)"
summary: "The SHA family and SHA-512 in detail: padding, message schedule, round function and worked values."
---

# Secure Hash Algorithm (SHA)

## The idea in plain language

SHA is the NIST family of hash functions. SHA-512 works like MD5 with bigger registers, more steps and a message schedule that spreads each input bit widely.

| Algorithm | Digest | Block | Word | Steps | Length field | Status |
|---|---|---|---|---|---|---|
| SHA-1 | 160 | 512 | 32 | 80 | 64 | broken for collisions |
| SHA-256 | 256 | 512 | 32 | 64 | 64 | secure |
| SHA-384 | 384 | 1024 | 64 | 80 | 128 | secure |
| SHA-512 | 512 | 1024 | 64 | 80 | 128 | secure |

SHA-3 (Keccak) is a different sponge design.

## SHA-512 steps

1. **Pad** with `1` then zeros to length $896 \bmod 1024$.
2. **Append** the 128 bit length (big endian).
3. **Initialise** eight 64 bit buffers a to h.
4. **Process** each block with 80 rounds.
5. **Add** to the previous chaining value; output 512 bits.

| Buffer | Initial value |
|---|---|
| a | 6A09E667F3BCC908 |
| b | BB67AE8584CAA73B |
| c | 3C6EF372FE94F82B |
| d | A54FF53A5F1D36F1 |
| e | 510E527FADE682D1 |
| f | 9B05688C2B3E6C1F |
| g | 1F83D9ABFB41BD6B |
| h | 5BE0CD19137E2179 |

These are the fractional parts of the square roots of the first 8 primes. The round constants $K_t$ come from cube roots of the first 80 primes.

## Message schedule

$W_0..W_{15}$ are the block. For $t = 16..79$:

$$W_t = \sigma_1(W_{t-2}) + W_{t-7} + \sigma_0(W_{t-15}) + W_{t-16} \pmod{2^{64}}$$

$$\sigma_0(x) = ROTR^1 \oplus ROTR^8 \oplus SHR^7,\qquad \sigma_1(x) = ROTR^{19} \oplus ROTR^{61} \oplus SHR^6$$

## Round function

$$T_1 = h + \Sigma_1(e) + Ch(e,f,g) + K_t + W_t$$
$$T_2 = \Sigma_0(a) + Maj(a,b,c)$$

Then $h=g,\ g=f,\ f=e,\ e=d+T_1,\ d=c,\ c=b,\ b=a,\ a=T_1+T_2$.

| Function | Definition |
|---|---|
| $Ch(e,f,g)$ | $(e\wedge f)\oplus(\neg e\wedge g)$ |
| $Maj(a,b,c)$ | $(a\wedge b)\oplus(a\wedge c)\oplus(b\wedge c)$ |
| $\Sigma_0(a)$ | $ROTR^{28}\oplus ROTR^{34}\oplus ROTR^{39}$ |
| $\Sigma_1(e)$ | $ROTR^{14}\oplus ROTR^{18}\oplus ROTR^{41}$ |

```mermaid
flowchart LR
    B["1024 bit block"] --> S["Schedule W0 to W79"]
    S --> R["80 rounds on a to h with Kt"]
    CV["Previous chaining value"] --> R
    R --> A["Add word by word"]
    CV --> A
    A --> N["Next chaining value"]
```

## Worked example: message "CRAMKIT"

7 bytes = 56 bits. Padding $= 896 - 56 = 840$ bits, one block.

- $W_0 = $ `4352414D4B495480` (ASCII `43 52 41 4D 4B 49 54`, then `80`)
- $W_1$ to $W_{14}$ = 0
- $W_{15} = $ `0000000000000038` (56 in hex)

**Next words.** Zero words contribute nothing ($\sigma(0)=0$).

| Word | Non zero terms | Value |
|---|---|---|
| $W_{16}$ | $W_0$ | `4352414D4B495480` |
| $W_{17}$ | $\sigma_1(W_{15})$ | `00070000000001C0` |
| $W_{18}$ | $\sigma_1(W_{16})$ | `310F4B05274E2839` |
| $W_{19}$ | $\sigma_1(W_{17})$ | `00001C00E0000E07` |

**Round 0** with $K_0$ = `428A2F98D728AE22`:

| Value | Result |
|---|---|
| Ch(e,f,g) | 1F85C98C7B273D3B |
| Maj(a,b,c) | 3A6FE667F69CE92B |
| $\Sigma_1(e)$ | 9427E33BB5C9DBCA |
| $\Sigma_0(a)$ | 08C4DB56AAC80C2A |
| $T_1$ | 956AEAC766E13D20 |
| $T_2$ | 4334C1BEA164F555 |
| new a | D89FAC8608463275 |
| new e | 3ABAE001C5FE7411 |

## Code

```python
def rotr(x, n):
    return ((x >> n) | (x << (64 - n))) & (2**64 - 1)

def s0(x): return rotr(x, 1) ^ rotr(x, 8) ^ (x >> 7)
def s1(x): return rotr(x, 19) ^ rotr(x, 61) ^ (x >> 6)

m = b"CRAMKIT"
block = m + b"\x80" + bytes(111 - len(m)) + (8 * len(m)).to_bytes(16, "big")
W = [int.from_bytes(block[i:i + 8], "big") for i in range(0, 128, 8)]
for t in range(16, 20):
    W.append((s1(W[t-2]) + W[t-7] + s0(W[t-15]) + W[t-16]) % 2**64)
    print(t, f"{W[t]:016X}")
```

## SHA-1 in brief

Five 32 bit registers, 80 steps, with $W_t = ROTL^1(W_{t-3}\oplus W_{t-8}\oplus W_{t-14}\oplus W_{t-16})$. A practical collision was published in 2017.

## Common mistakes

- Padding to 448 mod 512 for SHA-512. It is 896 mod 1024.
- Treating $SHR$ as a rotation.
- Using XOR where addition mod $2^{64}$ is needed.
- Putting the length in $W_{14}$. For short messages it is in $W_{15}$.

## Exam notes

**Memorise**

- [ ] Sizes table
- [ ] Schedule formula, Ch, Maj, $T_1$, $T_2$

**Likely questions**

1. **Padding bits for a 2000 bit message in SHA-512?**
   $2000 \bmod 1024 = 976$; $896 + 1024 - 976 = 944$.
2. **Which buffers use Ch?**
   e, f, g.
3. **Why a message schedule?**
   So each message bit affects many rounds.
4. **Rounds in SHA-512?**
   80.
5. **Digest of SHA-1?**
   160 bits.
