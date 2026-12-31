---
title: "RSA Algorithm"
summary: "Key generation, encryption, decryption, CRT speed up, message encoding and the known attacks."
---

# RSA Algorithm

## The idea in plain language

Multiplying two large primes is easy; recovering them from the product is very hard. RSA hides the private key behind that fact.

## Key generation

1. Choose large primes $p \ne q$.
2. $n = pq$ and $\phi(n) = (p-1)(q-1)$.
3. Choose $e$ with $1<e<\phi(n)$ and $\gcd(e,\phi(n))=1$.
4. $d = e^{-1} \bmod \phi(n)$.
5. Public key $\{e,n\}$, private key $\{d,n\}$.

## Encryption and decryption

$$C = M^e \bmod n,\qquad M = C^d \bmod n,\qquad 0 \le M < n$$

**Why it works.** $ed = 1 + k\phi(n)$, so $C^d = M^{ed} = M\cdot(M^{\phi(n)})^k \equiv M$ by Euler. By CRT it also holds when $M$ shares a factor with $n$.

## Worked example

$p=17$, $q=23$: $n = 391$, $\phi = 16\times22 = 352$. Take $e=7$.

**Find $d$** with the extended Euclidean algorithm:

| $q$ | $r_1$ | $r_2$ | $r$ | $t_1$ | $t_2$ | $t$ |
|---|---|---|---|---|---|---|
| 50 | 352 | 7 | 2 | 0 | 1 | -50 |
| 3 | 7 | 2 | 1 | 1 | -50 | 151 |
| 2 | 2 | 1 | 0 | -50 | 151 | -352 |

$d = 151$. Check: $7\times151 = 1057 = 3\times352 + 1$.

**Encrypt $M=88$:** $e = 111_2$.

| Bit | square | multiply |
|---|---|---|
| 1 | 1 | 88 |
| 1 | 315 | 350 |
| 1 | 117 | 130 |

$C = 130$.

**Decrypt:** $d = 151 = 10010111_2$; square and multiply on 130 gives the successive values $130, 87, 140, 244, 104, 44, 267, 88$. So $M = 88$.

### Decrypting with CRT

$d_p = d \bmod 16 = 7$, $d_q = d \bmod 22 = 19$.

$m_p = 130^{7} \bmod 17 = 3$, $m_q = 130^{19} \bmod 23 = 19$. Recombine with $q^{-1} \bmod p = 3$:

$$h = 3(m_p - m_q) \bmod 17 = 3(-16) \bmod 17 = 3,\qquad M = m_q + qh = 19 + 23\cdot3 = 88$$

## Encoding text

Map letters to two digit numbers ($A=00$ to $Z=25$, or as the question states) and group them into blocks smaller than $n$.

With $p=53$, $q=61$, $n=3233$, $\phi=3120$, $e=17$, $d=2753$: `CODE` = `02 14 03 04`, blocks 0214 and 0304.

| Block | $C = M^{17} \bmod 3233$ | $C^{2753} \bmod 3233$ |
|---|---|---|
| 214 | 2971 | 214 |
| 304 | 1585 | 304 |

## Code

```python
p, q, e = 17, 23, 7
n, phi = p * q, (p - 1) * (q - 1)
d = pow(e, -1, phi)
c = pow(88, e, n)
print(d, c, pow(c, d, n))  # 151 130 88
```

## Attacks and defences

| Attack | Idea | Defence |
|---|---|---|
| Factoring $n$ | recover $p,q$ | $n$ of 2048 bits or more |
| Small $e$, small message | $C = M^3$ without wrapping, take cube root | random padding (OAEP) |
| Common modulus | same $n$ with two exponents reveals $M$ | never share $n$ |
| Small $d$ | Wiener's continued fractions | large $d$ |
| Chosen ciphertext | $C' = C r^e$ decrypts to $Mr$ | OAEP |
| Timing | measure decryption time | blinding, constant time code |
| $p$ close to $q$ | Fermat factorisation | choose primes far apart |

If a plaintext block shares a factor with $n$, then $\gcd(C,n)$ reveals $p$ or $q$, and the key is broken.

Textbook RSA is deterministic: the same $M$ gives the same $C$. Real systems pad with **OAEP** for encryption and **PSS** for signatures.

## Reading an intercepted ciphertext

Public key $e=13$, $n=77$, ciphertext $C=20$. Factor $77 = 7\times11$, $\phi = 60$, $d = 13^{-1} \bmod 60 = 37$, so $M = 20^{37} \bmod 77 = 48$. RSA is only as strong as factoring $n$ is hard.

## Common mistakes

- Computing $d$ mod $n$ instead of mod $\phi(n)$.
- Choosing $e$ that shares a factor with $\phi(n)$.
- Using $M \ge n$.

## Exam notes

**Memorise**

- [ ] Five key generation steps
- [ ] $C=M^e$, $M=C^d$
- [ ] Why it works (Euler)

**Likely questions**

1. **$p=5$, $q=11$, $e=3$: find $d$.**
   $\phi=40$, $3\times27 = 81 \equiv 1$, $d=27$.
2. **Intercepted $C$ with public $e, n$ for small $n$: can you read it?**
   Yes: factor $n$, compute $\phi$ and $d$.
3. **Why can $e$ be small but not $d$?**
   Small $e$ is safe with good padding; small $d$ allows Wiener's attack.
4. **Which values must stay secret?**
   $d$, $p$, $q$ and $\phi(n)$.
5. **What does OAEP add?**
   Randomness and structure to the plaintext before exponentiation.
