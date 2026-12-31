---
title: "Homomorphic Encryption"
summary: "Computing on ciphertexts, with RSA and ElGamal multiplication, Paillier addition and the levels of homomorphism."
---

# Homomorphic Encryption

## The idea in plain language

Normally data must be decrypted before you can work on it. A homomorphic scheme lets a server compute on ciphertexts, and the result decrypts to what you would get by computing on the plaintexts.

$$D(E(a) \star E(b)) = a \circ b$$

## Levels

| Type | Operations allowed | Example |
|---|---|---|
| Partially homomorphic | one operation, unlimited | RSA, ElGamal (multiply); Paillier (add) |
| Somewhat homomorphic | add and multiply, limited depth | early lattice schemes |
| Levelled | depth chosen in advance | BGV, BFV, CKKS |
| Fully homomorphic | any computation | Gentry 2009, using bootstrapping |

```mermaid
flowchart LR
    C["Client encrypts data"] --> S["Server computes on ciphertext"]
    S --> R["Encrypted result"]
    R --> D["Client decrypts"]
```

## RSA is multiplicative

$$E(a)E(b) = a^e b^e = (ab)^e = E(ab) \pmod n$$

**Proof with decryption:** $(E(a)E(b))^d = a^{ed}b^{ed} \equiv ab \pmod n$.

Example: $n=391$, $e=7$.

- $E(5) = 316$, $E(9) = 257$
- $316 \times 257 \bmod 391 = 275$
- $E(45) = 275$. They match.

The result is $ab \bmod n$, so keep $ab < n$ if you need the true product.

## ElGamal is multiplicative

Multiply component wise: $(C_1 C_1', C_2 C_2')$ encrypts $MM'$ with $k+k'$.

With $q=89$, $\alpha=3$, $X=33$, $Y=12$: encrypting 4 with $k=7$ gives $(51,30)$; 6 with $k=10$ gives $(42,63)$. The product is $(6,21)$, which decrypts to $24$.

## Paillier is additive

**Keys:** $n=pq$, $g = n+1$, $\lambda = \operatorname{lcm}(p-1,q-1)$, $\mu = (L(g^\lambda \bmod n^2))^{-1} \bmod n$ where $L(u) = \frac{u-1}{n}$.

**Encrypt:** $c = g^m r^n \bmod n^2$. **Decrypt:** $m = L(c^\lambda \bmod n^2)\,\mu \bmod n$.

**Worked example:** $p=7$, $q=11$, $n=77$, $\lambda=30$, $\mu=18$.

- $E(12)$ with $r=2$: $2636$
- $E(30)$ with $r=3$: $4464$
- Product mod $5929$: $3968$
- Decrypt $3968$: **42** $= 12+30$.

```python
from math import lcm
n = 77; n2 = n * n; lam = lcm(6, 10); g = n + 1
L = lambda u: (u - 1) // n
mu = pow(L(pow(g, lam, n2)), -1, n)
enc = lambda m, r: pow(g, m, n2) * pow(r, n, n2) % n2
c = enc(12, 2) * enc(30, 3) % n2
print(L(pow(c, lam, n2)) * mu % n)  # 42
```

## Uses

- Electronic voting: add encrypted votes, decrypt only the total.
- Cloud computation on private medical or financial data.
- Private aggregation and private set intersection.

## Limits

- Fully homomorphic schemes are far slower than plaintext computation and have large ciphertexts.
- Homomorphism implies **malleability**: an attacker can change a ciphertext in a predictable way, so integrity needs a separate mechanism and textbook RSA padding rules apply. OAEP destroys the property.

## Homomorphism over text blocks

Encrypt the ASCII codes of a word one by one with RSA, multiply the ciphertexts mod $n$, and decrypt once. The answer equals the product of the codes mod $n$. To present it:

1. Find $p,q$, $\phi(n)$ and the missing exponent with the extended Euclidean algorithm.
2. Encrypt each block $C_i = M_i^e$.
3. Compute $C = \prod C_i \bmod n$.
4. Decrypt $C^d \bmod n$.
5. Separately compute $\prod M_i \bmod n$ and show both agree.

### Short example

$n=143$, $d=103$, $e=7$, blocks 9 and 5: $9^7 \bmod 143 = 48$ and $5^7 \bmod 143 = 47$. Product $48\cdot47 = 2256 \equiv 111$. Then $111^{103} \bmod 143 = 45 = 9\cdot5$.

## Extra Paillier facts

- Raising a ciphertext to a constant multiplies the plaintext: $D(E(m)^k) = km \bmod n$.
- It is probabilistic: encrypting the same vote twice gives different ciphertexts, which textbook RSA cannot do.

## Why fully homomorphic is hard

Lattice schemes hide the message under small **noise**. Each operation grows the noise, and too much noise breaks decryption. **Bootstrapping** evaluates the decryption circuit homomorphically to refresh a ciphertext and is the costly step.

## Common mistakes

- Claiming RSA is fully homomorphic. It supports only multiplication.
- Saying RSA adds: $E(a)+E(b) \ne E(a+b)$.
- Forgetting the result is reduced modulo $n$.

## Exam notes

**Memorise**

- [ ] Definition and the levels
- [ ] RSA proof line
- [ ] Paillier adds by multiplying ciphertexts

**Likely questions**

1. **Show RSA's multiplicative property.**
   $a^e b^e = (ab)^e \bmod n$.
2. **Which scheme suits tallying votes?**
   Paillier.
3. **Who built the first fully homomorphic scheme?**
   Craig Gentry, 2009.
4. **Name a partially homomorphic additive scheme.**
   Paillier.
5. **Why is malleability a risk?**
   Ciphertexts can be altered meaningfully without the key.
