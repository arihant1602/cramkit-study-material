---
title: "ElGamal Encryption"
summary: "Discrete logarithm based public key encryption with key generation, randomised encryption and worked examples."
---

# ElGamal Encryption

## The idea in plain language

ElGamal is Diffie-Hellman turned into encryption. The sender makes a fresh one time secret, derives a shared value with the receiver's public key, and multiplies the message by it.

## Setup

Public: a prime $q$ and a primitive root $\alpha$.

**Key generation** (receiver):

1. Choose private $X$ with $1 < X < q-1$.
2. $Y = \alpha^{X} \bmod q$. Publish $\{q, \alpha, Y\}$.

## Encryption of $M$ ($0 \le M < q$)

1. Choose random $k$, $1 \le k \le q-1$.
2. One time key $K = Y^k \bmod q$.
3. $C_1 = \alpha^k \bmod q$, $C_2 = KM \bmod q$.

## Decryption

1. $K = C_1^{X} \bmod q$.
2. $M = C_2 K^{-1} \bmod q$.

**Why:** $C_1^X = \alpha^{kX} = Y^k = K$.

```mermaid
sequenceDiagram
    participant S as Sender
    participant R as Receiver
    R->>S: q, alpha, Y
    Note over S: pick k, compute K, C1, C2
    S->>R: C1 and C2
    Note over R: K = C1 to the X, M = C2 times inverse of K
```

## Worked example

$q=89$, $\alpha=3$, $X=33$.

$Y = 3^{33} \bmod 89 = 12$.

**Encrypt $M=56$ with $k=15$:**

- $K = 12^{15} \bmod 89 = 52$
- $C_1 = 3^{15} \bmod 89 = 60$
- $C_2 = 52 \times 56 \bmod 89 = 64$

Ciphertext $(60, 64)$.

**Decrypt:** $60^{33} \bmod 89 = 52$, $52^{-1} \bmod 89 = 12$, and $64 \times 12 \bmod 89 = 56$.

### Finding $C_2$ when $C_1$ is given

Suppose the same $M=56$ is sent again and $C_1 = 27$. For a small modulus, find $k$ from $3^k \equiv 27$: $k=3$. Then $C_2 = 56 \times 12^3 \bmod 89 = 25$.

## Code

```python
q, a, X = 89, 3, 33
Y = pow(a, X, q)
k, M = 15, 56
C1, C2 = pow(a, k, q), M * pow(Y, k, q) % q
print(Y, C1, C2)                          # 12 60 64
print(C2 * pow(pow(C1, X, q), -1, q) % q) # 56
```

## Properties

- **Probabilistic**: a new $k$ gives a different ciphertext for the same message.
- **Expansion**: ciphertext is twice the size of the message.
- **Security** rests on discrete logarithm and Diffie-Hellman problems.
- **Never reuse $k$**: two messages with the same $k$ give $C_2/C_2' = M/M'$, so one known message reveals the other.
- **Malleable**: multiplying $C_2$ by 2 doubles the decrypted message.

| Point | RSA | ElGamal |
|---|---|---|
| Hard problem | factoring | discrete log |
| Randomised | only with padding | built in |
| Ciphertext size | same as modulus | double |
| Homomorphism | multiplicative | multiplicative |

## Second example: recovering $k$ from $C_1$

With the same keys ($q=89$, $\alpha=3$, $Y=12$), a sender encrypts $M=33$ with $k=5$: $C_1 = 3^5 \bmod 89 = 65$ and $C_2 = 33\cdot12^5 \bmod 89 = 49$.

An attacker who sees $C_1=65$ can find $k=5$ here by trying powers, then compute $K=Y^k$ and divide it out. This works only because $q$ is tiny.

## Breaking a small system

Given only the public values, solve $3^X \equiv 12 \pmod{89}$. Trying exponents (or baby-step giant-step) gives $X=33$, after which every message can be read. With a 2048 bit $q$ this search is infeasible.

## Common mistakes

- Using $Y^X$ at decryption instead of $C_1^X$.
- Dividing $C_2$ by $K$ as ordinary numbers. Use the modular inverse.
- Choosing $\alpha$ that is not a primitive root.

## Exam notes

**Memorise**

- [ ] $Y=\alpha^X$, $(C_1,C_2)=(\alpha^k, MY^k)$, $M=C_2(C_1^X)^{-1}$

**Likely questions**

1. **Why choose a new $k$ each time?**
   Reuse leaks the ratio of the messages.
2. **Which problem protects the private key?**
   Discrete logarithm.
3. **Size of ciphertext?**
   Two numbers mod $q$.
4. **Is ElGamal deterministic?**
   No, it uses a random $k$.
5. **What is $K$?**
   The one time key $Y^k$, equal to $C_1^X$.
