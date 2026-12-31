---
title: "Diffie-Hellman and the Man-in-the-Middle Attack"
summary: "Agreeing a shared key over a public channel, why it is secure against eavesdroppers, and how an active attacker breaks it."
---

# Diffie-Hellman and the Man-in-the-Middle Attack

## The idea in plain language

Two people can agree on a secret while everyone listens. Each mixes a private number into a public base; each then mixes their own secret into what they received, and both arrive at the same value.

## Protocol

Public: prime $q$ and primitive root $\alpha$.

| Step | Alice | Bob |
|---|---|---|
| Private | $X_A < q$ | $X_B < q$ |
| Public | $Y_A = \alpha^{X_A} \bmod q$ | $Y_B = \alpha^{X_B} \bmod q$ |
| Exchange | sends $Y_A$ | sends $Y_B$ |
| Key | $K = Y_B^{X_A} \bmod q$ | $K = Y_A^{X_B} \bmod q$ |

Both equal $\alpha^{X_A X_B} \bmod q$.

## Worked example

$q=97$, $\alpha=5$, $X_A=36$, $X_B=58$.

- $Y_A = 5^{36} \bmod 97 = 50$
- $Y_B = 5^{58} \bmod 97 = 44$
- Alice: $44^{36} \bmod 97 = 75$
- Bob: $50^{58} \bmod 97 = 75$

Shared key **75**.

## Security against listeners

Eve sees $q, \alpha, Y_A, Y_B$. To get $K$ she must solve a **discrete logarithm** (the Diffie-Hellman problem). Infeasible for $q$ of 2048 bits or more. Use a safe prime to avoid small subgroup attacks.

**What if the parties sent $X^\alpha \bmod q$ instead?** If $\gcd(\alpha,q-1)=1$, anyone can take the $\alpha$-th root by raising to $\alpha^{-1} \bmod (q-1)$. The other party could use this to learn $X$ and agree on, say, $X_AX_B$, but Eve can do exactly the same. With $q=11$, $\alpha=3$, $X=4$: sent value $4^3 \equiv 9$, and $3^{-1} \bmod 10 = 7$ gives $9^7 \bmod 11 = 4$. Security comes from the secret being in the **exponent**.

## Man-in-the-middle attack

Diffie-Hellman does **not authenticate** anyone. Darth intercepts and replaces both public values.

```mermaid
sequenceDiagram
    participant A as Alice
    participant D as Darth
    participant B as Bob
    A->>D: YA
    D->>B: YD1
    B->>D: YB
    D->>A: YD2
    Note over A,D: key K2
    Note over D,B: key K1
```

With the values above, Darth uses $X_{D1}=11$ for Bob and $X_{D2}=29$ for Alice.

| Value | Computation | Result |
|---|---|---|
| $Y_{D1}$ to Bob | $5^{11} \bmod 97$ | 71 |
| $Y_{D2}$ to Alice | $5^{29} \bmod 97$ | 74 |
| Alice's key | $74^{36} \bmod 97$ | 47 |
| Darth with Alice | $50^{29} \bmod 97$ | 47 |
| Bob's key | $71^{58} \bmod 97$ | 49 |
| Darth with Bob | $44^{11} \bmod 97$ | 49 |

Alice and Bob hold different keys (47 and 49), each shared with Darth. Darth decrypts Alice's message with 47, reads or changes it, re-encrypts with 49 and forwards it. Neither notices.

```python
q, a = 97, 5
xa, xb, d1, d2 = 36, 58, 11, 29
print(pow(a, xa, q), pow(a, xb, q))                        # 50 44
print(pow(pow(a, d2, q), xa, q), pow(pow(a, d1, q), xb, q))  # 47 49
```

## Countermeasures

- Sign the public values with certified private keys (**authenticated DH**, station to station).
- Use certificates, as TLS does.
- Use pre shared keys or password authenticated key exchange.
- Compare key fingerprints over another channel.

**Ephemeral** DH (new $X$ each session) with signatures also gives **forward secrecy**: stealing a long term key later does not reveal old sessions.

## Recovering a private key in a small group

With $q=23$, $\alpha=5$ and $Y=11$: powers of 5 are $5, 2, 10, 4, 20, 8, 17, 16, 11$, so $X=9$. Anyone can do this for tiny $q$; the shared key then follows as $Y_{other}^{X}$.

## Choosing parameters

Use a standard safe prime group of at least 2048 bits, check that received values lie in $[2, q-2]$, and hash the shared secret before using it as a key. A value of 1 or $q-1$ from an attacker would force the key into a tiny set.

## Common mistakes

- Computing $K$ as $Y_A \cdot Y_B$.
- Believing DH encrypts data. It only agrees a key.
- Thinking a bigger prime stops man in the middle. Only authentication does.

## Exam notes

**Memorise**

- [ ] The four formulas
- [ ] MITM diagram and countermeasure

**Likely questions**

1. **$q=23$, $\alpha=5$, $X_A=6$, $X_B=15$: the key?**
   $Y_A=8$, $Y_B=19$, $K=2$.
2. **Why is DH vulnerable to MITM?**
   The public values are not authenticated.
3. **What gives forward secrecy?**
   Fresh ephemeral keys per session.
4. **Does DH provide authentication?**
   No.
5. **What is the hard problem?**
   Computing $\alpha^{ab}$ from $\alpha^a$ and $\alpha^b$.
