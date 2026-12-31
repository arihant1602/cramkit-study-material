---
title: "Elliptic Curve Cryptography"
summary: "ECDLP, key generation, ECDH key exchange and elliptic curve encryption with a full worked example."
---

# Elliptic Curve Cryptography

## The idea in plain language

ECC does Diffie-Hellman and ElGamal using curve points instead of numbers mod $p$. Because the underlying problem is harder, keys can be much shorter.

## Elliptic curve discrete logarithm problem

Given $P$ and $Q = kP$, find $k$. For well chosen curves the best attacks take about $\sqrt n$ operations.

| Symmetric | RSA or DH modulus | ECC |
|---|---|---|
| 112 | 2048 | 224 |
| 128 | 3072 | 256 |
| 192 | 7680 | 384 |
| 256 | 15360 | 512 |

## Domain parameters and keys

Public: curve $E_p(a,b)$ and base point $G$ of large order $n$.

- Private key: random $d$ with $1 \le d < n$.
- Public key: $Q = dG$.

## ECDH

A computes $Q_A = d_A G$, B computes $Q_B = d_B G$. Each multiplies the other's public key by their own private key: $d_A Q_B = d_A d_B G = d_B Q_A$.

## EC ElGamal encryption

Message is mapped to a point $P_m$.

- **Encrypt** for B with random $k$: $C_1 = kG$, $C_2 = P_m + kQ_B$.
- **Decrypt**: $P_m = C_2 - d_B C_1$.

It works because $d_B C_1 = k d_B G = kQ_B$. Subtracting a point means adding its negative.

## Worked example

Curve $y^2=x^3+3x+5$ over $GF(17)$, $G=(1,3)$, $n=23$ (multiples are tabulated in the previous topic).

**Keys.** $d_B = 7$, $Q_B = 7G = (15,12)$.

**Encrypt** $P_m = (12,16)$ with $k=3$:

- $C_1 = 3G = (4,8)$
- $kQ_B = 3Q_B = 21G = (16,1)$
- $C_2 = (12,16)+(16,1)$: $\lambda = \frac{1-16}{16-12} = 2\cdot4^{-1} = 2\cdot13 \equiv 9$. $x = 81-12-16 = 53 \equiv 2$. $y = 9(12-2)-16 = 74\equiv 6$.

Ciphertext $\{(4,8), (2,6)\}$.

**Decrypt.** $d_B C_1 = 7\cdot(4,8) = (16,1)$, negative is $(16,16)$.

$(2,6)+(16,16)$: $\lambda = \frac{10}{14} = 10\cdot 11 \equiv 8$. $x = 64-2-16 = 46 \equiv 12$. $y = 8(2-12)-6 = -86 \equiv 16$. So $P_m = (12,16)$.

**ECDH.** With $d_A=4$, $d_B = 9$: $Q_A = (11,3)$, $Q_B = (2,6)$, shared key $36G = 13G = (6,1)$.

### Solving a small ECDLP

To find $k$ with $kG = (5,14)$, keep adding $G$: $(1,3), (16,16), (4,8), (11,3), (5,14)$. So $k=5$. Large curves make this impossible.

## Mapping messages to points

One method: take $x = mK + j$ for $j = 0,1,\dots$ until $x^3+ax+b$ is a square. Recover $m = \lfloor x/K \rfloor$. In practice ECC is used to agree a symmetric key, which encrypts the data.

## Advantages and limits

| Advantage | Limit |
|---|---|
| Short keys, less bandwidth and power | More complex to implement |
| Fast private key operations | Curve choice matters; must validate received points |
| Good for mobiles and smart cards | Broken by Shor on a large quantum computer |

Common curves: P-256, Curve25519, secp256k1.

## Decryption checklist

To recover a message from $(C_1, C_2)$ with only the public key $Q$ (small curve):

1. Find $d$ by computing $G, 2G, 3G, \dots$ until you reach $Q$.
2. Compute $dC_1$ with doubling and adding.
3. Negate it: $(x, y) \to (x, p-y)$.
4. Add to $C_2$.

If the point you add has the same $x$ as $C_2$, check whether it is a doubling (same $y$) or gives $O$ (opposite $y$).

## Why $kQ$ hides the message

An eavesdropper sees $C_1 = kG$ and $Q = dG$ and would need $kdG$, the elliptic curve Diffie-Hellman problem. A new random $k$ each time means the same message encrypts differently. Reusing $k$ gives $C_2 - C_2' = P_m - P_m'$, leaking the difference of the messages.

## Common mistakes

- Computing $C_2 - d_B C_1$ by subtracting coordinates. Negate $y$ and use point addition.
- Reducing scalars mod $p$. Scalars are mod $n$, the order of $G$.
- Sending $d$ instead of $Q$.

## Exam notes

**Memorise**

- [ ] $Q=dG$; $C_1=kG$, $C_2=P_m+kQ$; $P_m=C_2-dC_1$

**Likely questions**

1. **Why is ECC preferred for small devices?**
   Same security with far shorter keys.
2. **State ECDLP.**
   Find $k$ from $P$ and $kP$.
3. **ECDH shared secret?**
   $d_A d_B G$.
4. **Public values in ECC?**
   The curve, $G$, its order and each public key $Q$.
5. **Key size matching RSA 3072?**
   About 256 bits.
