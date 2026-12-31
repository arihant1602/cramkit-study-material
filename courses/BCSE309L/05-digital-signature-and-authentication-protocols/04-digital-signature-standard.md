---
title: "Digital Signature Standard (DSS/DSA)"
summary: "DSA parameters, signing and verification with a full worked example."
---

# Digital Signature Standard (DSS/DSA)

## The idea in plain language

DSS is the US standard (FIPS 186); its original algorithm is **DSA**, a variant of ElGamal that produces short signatures by working in a small subgroup. It only signs; it cannot encrypt. FIPS 186-5 (2023) no longer approves DSA for new signatures and keeps RSA and elliptic curve schemes, but DSA remains a standard exam topic.

## Global parameters

| Item | Meaning |
|---|---|
| $p$ | large prime (2048 or 3072 bits) |
| $q$ | prime divisor of $p-1$ (224 or 256 bits) |
| $g$ | $h^{(p-1)/q} \bmod p$, with $1<h<p-1$ and $g>1$ |

**User keys:** private $x$ with $0<x<q$; public $y = g^x \bmod p$. **Per message secret** $k$ with $0<k<q$.

## Signing

$$r = (g^k \bmod p) \bmod q$$
$$s = k^{-1}\big(H(M) + x r\big) \bmod q$$

Signature is $(r,s)$. If $r=0$ or $s=0$, pick a new $k$.

## Verifying

Check $0<r,s<q$, then:

1. $w = s^{-1} \bmod q$
2. $u_1 = H(M)\,w \bmod q$
3. $u_2 = r\,w \bmod q$
4. $v = (g^{u_1} y^{u_2} \bmod p) \bmod q$
5. Accept if $v = r$.

**Why:** $k \equiv s^{-1}(H + xr) = u_1 + x u_2 \pmod q$, so $g^k = g^{u_1}y^{u_2}$ since $g$ has order $q$.

```mermaid
flowchart LR
    M["Message"] --> H["Hash"]
    H --> S["Sign with x and k"]
    S --> RS["r and s"]
    RS --> V["Verify with y"]
    H --> V
    V --> C{"v equals r?"}
```

## Worked example

$p=103$, $q=17$ (since $102 = 6\cdot17$), $h=2$.

$g = 2^{6} \bmod 103 = 64$. $x=9$, $y = 64^9 \bmod 103 = 8$.

**Sign** with $H(M)=12$, $k=5$:

- $r = (64^5 \bmod 103) \bmod 17 = 93 \bmod 17 = 8$
- $k^{-1} \bmod 17 = 7$
- $s = 7(12 + 9\cdot8) \bmod 17 = 7\cdot84 \bmod 17 = 10$

Signature $(8,10)$.

**Verify:**

- $w = 10^{-1} \bmod 17 = 12$
- $u_1 = 12\cdot12 \bmod 17 = 8$
- $u_2 = 8\cdot12 \bmod 17 = 11$
- $v = (64^8 \cdot 8^{11} \bmod 103) \bmod 17 = (13\cdot23 \bmod 103) \bmod 17 = 93 \bmod 17 = 8$

$v = r$: **valid**.

```python
p, q, g, x, k, H = 103, 17, pow(2, 6, 103), 9, 5, 12
y = pow(g, x, p)
r = pow(g, k, p) % q
s = pow(k, -1, q) * (H + x * r) % q
w = pow(s, -1, q)
v = pow(g, H * w % q, p) * pow(y, r * w % q, p) % p % q
print(g, y, r, s, v)  # 64 8 8 10 8
```

A tampered hash, say 13, gives a different $v$ and is rejected.

## Is g prime?

$g$ is an integer of order $q$ mod $p$; it need not be a prime number (64 here is not). It must satisfy $g \ne 1$ and $g^q \equiv 1$.

## Comparison

| Point | DSA | RSA signature |
|---|---|---|
| Basis | discrete log | factoring |
| Signature size | $2\lvert q\rvert$ (512 bits for 256 bit $q$) | size of $n$ |
| Faster at | signing | verifying |
| Encryption | no | yes |

**ECDSA** is the same scheme on elliptic curves.

## Common mistakes

- Reducing $r$ only mod $p$.
- Computing $k^{-1}$ mod $p$.
- Using $H(M) - xr$ (that is the ElGamal form).
- Reusing $k$, which leaks $x$.

## Exam notes

**Memorise**

- [ ] $r, s, w, u_1, u_2, v$

**Likely questions**

1. **Size relation of $p$ and $q$?**
   $q$ divides $p-1$.
2. **Can DSA encrypt?**
   No.
3. **Effect of a repeated $k$?**
   Two equations, two unknowns: $x$ is found.
4. **What is $g$?**
   An element of order $q$ modulo $p$.
5. **Which value is recomputed at verification?**
   $v$, to compare with $r$.
