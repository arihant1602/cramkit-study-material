---
title: "Birthday Attack"
summary: "The birthday paradox, collision probability estimates and how collisions defeat digital signatures."
---

# Birthday Attack

## The idea in plain language

In a room of just 23 people, the chance that two share a birthday is already over half. Pairs grow much faster than people. For hashes this means collisions appear after about the **square root** of the number of possible outputs.

## The birthday paradox

Probability that $k$ random values from $N$ are all different:

$$P(\text{no match}) = \prod_{i=0}^{k-1}\left(1-\frac iN\right) \approx e^{-k(k-1)/2N}$$

So the chance of at least one match is $P \approx 1 - e^{-k^2/2N}$. Solving for $k$:

$$k \approx \sqrt{2N\ln\frac{1}{1-P}}$$

For $P = \tfrac12$: $k \approx 1.177\sqrt N$.

For birthdays, $N=365$: $k \approx 22.5$, and the exact probability with 23 people is **0.507**.

## For an n bit hash

$N = 2^n$, so $k \approx 1.177 \cdot 2^{n/2}$.

| Hash length | Samples for 50% |
|---|---|
| 64 bits | about $5.1\times10^{9}$ |
| 128 bits (MD5) | about $2.2\times10^{19}$ |
| 160 bits (SHA-1) | about $1.4\times10^{24}$ |
| 256 bits | about $4.0\times10^{38}$ |

A 64 bit hash is useless: $5$ billion hashes is trivial today. To get $s$ bits of collision security you need a $2s$ bit hash.

### Worked example

A hash gives 20 bits. How many random messages give a 90% chance of collision?

$N = 2^{20} = 1048576$. $k \approx \sqrt{2 \cdot 1048576 \cdot \ln 10} = \sqrt{4828871} \approx 2197$.

## Yuval's attack on signatures

The attacker wants Alice's signature on a fraudulent contract.

1. Write a harmless document and a fraudulent one.
2. Make about $2^{n/2}$ variants of **each** that mean the same (extra spaces, synonyms).
3. Hash all variants and find a harmless one $M$ and a fraudulent one $M'$ with $H(M)=H(M')$.
4. Get Alice to sign $H(M)$.
5. Attach that signature to $M'$. It verifies.

```mermaid
flowchart TD
    A["Variants of good document"] --> C["Find equal hash"]
    B["Variants of fraudulent document"] --> C
    C --> D["Victim signs the good one"]
    D --> E["Signature also fits the fraudulent one"]
```

Variants are cheap: 32 optional changes give $2^{32}$ versions.

## Defences

- Use a hash of at least 256 bits.
- The signer makes a small change (or adds a random salt, as RSA-PSS does) before signing.
- Keep your own copy of what you signed.

## Impact on MACs and HMAC

The attack on a keyed MAC needs tags produced under the victim's key, so it cannot be done offline. That is one reason HMAC with a weaker hash lasts longer than the plain hash.

```python
import math
for n in (64, 128, 160):
    print(n, f"{math.sqrt(2 * 2**n * math.log(2)):.2e}")
```

## Worked comparisons

**How long for a 64 bit hash?** $5.1\times10^9$ evaluations at $10^9$ per second take about 5 seconds.

**Same machine, 128 bit hash:** $2.2\times10^{19}$ evaluations take about 700 years, which is why dedicated cryptanalysis, not brute force, is what broke MD5.

**Which length for 128 bit security?** A 256 bit hash, since $2^{256/2} = 2^{128}$.

## Two set version

Yuval's attack looks for a match **between two sets** of size $k$. The probability is $P \approx 1 - e^{-k^2/N}$, so with $k = \sqrt N = 2^{n/2}$ it is about $1-e^{-1} = 0.63$.

| Question asked | Work |
|---|---|
| Any two messages collide | $1.18 \cdot 2^{n/2}$ |
| A good and a bad document collide (50%) | about $0.83 \cdot 2^{n/2}$ of each |
| Match one fixed hash | $2^n$ |

## Why the paradox surprises

With $k$ items there are $k(k-1)/2$ pairs, and each pair is a chance to match. 23 people give 253 pairs; a million hashes give about $5\times10^{11}$ pairs.

## Common mistakes

- Using $2^n$ for collisions. That is for preimages.
- Thinking the attack finds a match for a **given** document.
- Forgetting the square root in $\sqrt N$.

## Exam notes

**Memorise**

- [ ] $k\approx1.177\sqrt N$
- [ ] Five steps of Yuval's attack

**Likely questions**

1. **Trials to find a collision for SHA-1 by birthday search?**
   About $2^{80}$.
2. **Why should a signer alter a document before signing?**
   It destroys a prepared collision.
3. **Preimage against collision cost?**
   $2^n$ against $2^{n/2}$.
4. **Samples for a 50% collision in a 32 bit hash?**
   About 77,000.
5. **Can a birthday attack recover a key from a hash?**
   No, it only finds colliding inputs.
