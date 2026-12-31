---
title: "RSA and ElGamal Digital Signatures"
summary: "Signing and verification for both schemes with full numerical examples."
---

# RSA and ElGamal Digital Signatures

## The idea in plain language

To sign, use your **private** key on the message hash. To verify, anyone uses your **public** key.

## RSA signature

Keys as in RSA: $n=pq$, $ed \equiv 1 \pmod{\phi(n)}$.

- **Sign:** $S = H(M)^d \bmod n$
- **Verify:** check $S^e \bmod n = H(M)$

### Worked example

$p=13$, $q=17$: $n=221$, $\phi=192$. $e=11$ is valid since $\gcd(11,192)=1$.

Extended Euclid on (192, 11):

| $q$ | $r_1$ | $r_2$ | $r$ | $t_1$ | $t_2$ | $t$ |
|---|---|---|---|---|---|---|
| 17 | 192 | 11 | 5 | 0 | 1 | -17 |
| 2 | 11 | 5 | 1 | 1 | -17 | 35 |
| 5 | 5 | 1 | 0 | -17 | 35 | -192 |

$d=35$.

**Sign** hash 20: $35 = 100011_2$, giving $20, 179, 217, 16, 37, 197$. $S = 197$.

**Verify:** $197^{11} \bmod 221 = 20$. It matches: the signature is valid.

**Weakness of textbook RSA:** $S_1S_2$ is a valid signature on $H_1H_2$. **RSA-PSS** adds randomised padding.

## ElGamal signature

Public: prime $p$, primitive root $g$. Private $x$, public $y = g^x \bmod p$.

**Sign** $m = H(M)$:

1. Choose random $k$ with $\gcd(k, p-1) = 1$.
2. $S_1 = g^k \bmod p$.
3. $S_2 = k^{-1}(m - xS_1) \bmod (p-1)$.

**Verify:** accept if

$$g^{m} \equiv y^{S_1}\, S_1^{S_2} \pmod p$$

**Why:** $m \equiv xS_1 + kS_2 \pmod{p-1}$, so $g^m = g^{xS_1} g^{kS_2} = y^{S_1} S_1^{S_2}$.

### Worked example

$p=59$, $g=2$, $x=17$, $y = 2^{17} \bmod 59 = 33$. Message hash $m=30$, $k=15$ ($\gcd(15,58)=1$).

- $S_1 = 2^{15} \bmod 59 = 23$
- $k^{-1} \bmod 58 = 31$, since $15\cdot31 = 465 = 8\cdot58+1$
- $m - xS_1 = 30 - 391 = -361 \equiv 45 \pmod{58}$
- $S_2 = 31\cdot45 \bmod 58 = 3$

Signature $(23, 3)$.

**Verify:** left $= 2^{30} \bmod 59 = 57$. Right $= 33^{23}\cdot 23^{3} = 18 \cdot 13 = 234 \equiv 57$. Equal, so **valid**.

```python
p, g, x, m, k = 59, 2, 17, 30, 15
y = pow(g, x, p)
s1 = pow(g, k, p)
s2 = pow(k, -1, p - 1) * (m - x * s1) % (p - 1)
print(y, s1, s2)                                        # 33 23 3
print(pow(g, m, p) == pow(y, s1, p) * pow(s1, s2, p) % p)  # True
```

## Dangers with k

- **Reuse** of $k$ on two messages lets anyone solve for $x$.
- A leaked $k$ gives $x$ directly: $x = (m - kS_2)S_1^{-1}$.
- If $S_2 = 0$, choose another $k$.

| Point | RSA | ElGamal |
|---|---|---|
| Hard problem | factoring | discrete log |
| Signature | one number | two numbers |
| Randomised | no (textbook) | yes |
| Verification | fast with small $e$ | three exponentiations |

## Why sign the hash

Signing a long message block by block would be slow and would let an attacker reorder or drop blocks. Hashing first gives one short value bound to the whole message.

## Existential forgery without hashing

In textbook RSA an attacker picks any $S$ and declares $M = S^e \bmod n$. The pair verifies, although $M$ is probably meaningless. With a hash the attacker would need a message hashing to $M$, a preimage problem. In the example above, $S=2$ "signs" the value $2^{11} \bmod 221 = 59$.

## Signature with confidentiality

Send $E(PU_B, M \| S)$: sign with your private key, then encrypt with the receiver's public key. Note that each person's $n$ differs, so implementations use hybrid encryption to avoid size problems.

## Presenting an ElGamal answer

1. Compute $y$.
2. Check $\gcd(k,p-1)=1$.
3. Compute $S_1$, then $k^{-1} \bmod (p-1)$ with the extended Euclidean table.
4. Compute $S_2$, adding $p-1$ until it is non negative.
5. Show left and right sides of the verification separately and state valid or invalid.

## Common mistakes

- Working mod $p$ for $S_2$. It is mod $p-1$.
- Choosing $k$ not coprime to $p-1$.
- Verifying with the private key.

## Exam notes

**Memorise**

- [ ] $S_1$, $S_2$ and the verification equation

**Likely questions**

1. **How do you know $e$ is valid?**
   $1<e<\phi(n)$ and $\gcd(e,\phi(n))=1$.
2. **What if $k$ is reused?**
   The private key is exposed.
3. **What does verification prove?**
   Integrity, origin and non repudiation.
4. **Which key verifies a signature?**
   The signer's public key.
5. **Is $k$ public?**
   No. It is secret and used once.
