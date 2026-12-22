---
title: "Sequential Stern-Gerlach Experiment"
summary: "Stern-Gerlach magnets in series along z and x, the probabilities at each stage, and what they show about state collapse and incompatible observables."
---

# Sequential Stern-Gerlach Experiment

Put Stern-Gerlach magnets **one after another** and keep only one output beam at each stage. The results cannot be explained by atoms carrying fixed values of both $S_z$ and $S_x$.

Notation: SGz is a magnet with its field gradient along $z$. Each one splits a beam into "up" and "down".

$$\lvert{\uparrow_z}\rangle = \lvert0\rangle,\quad\lvert{\downarrow_z}\rangle = \lvert1\rangle,\quad\lvert{\uparrow_x}\rangle = \lvert+\rangle,\quad\lvert{\downarrow_x}\rangle = \lvert-\rangle$$

---

## 1. Experiment A: z then z

```text
oven --> [SGz] --up-----> [SGz] --up-----  100 %
              \--down(blocked)     \--down   0 %
```

The first magnet **prepares** $\lvert0\rangle$. The second confirms it: $|\langle0\mid0\rangle|^2 = 1$. Measurements are repeatable.

## 2. Experiment B: z then x

```text
oven --> [SGz] --up-----> [SGx] --up_x    50 %
              \--down(blocked)     \--down_x  50 %
```

$$\lvert0\rangle = \frac{\lvert+\rangle+\lvert-\rangle}{\sqrt2}$$

So each $x$ result has probability $|1/\sqrt2|^2 = \frac12$. An atom with definite $S_z$ has **no definite $S_x$**.

## 3. Experiment C: z, then x, then z

```text
oven --> [SGz] --up--> [SGx] --up_x--> [SGz] --up     50 % of its input
              \-down(X)     \-down_x(X)    \--down   50 % of its input
```

We had already removed every "$z$ down" atom. Yet "down" **reappears**.

$$\lvert+\rangle = \frac{\lvert0\rangle+\lvert1\rangle}{\sqrt2}$$

The $x$ measurement collapsed the state to $\lvert+\rangle$, erasing the earlier $z$ information.

### Intensity through the whole chain

Let $N$ atoms enter the first SGz.

| Stage | Surviving atoms |
| :--- | :--- |
| After SGz, up kept | $N/2$ |
| After SGx, up kept | $N/4$ |
| Final SGz, up | $N/8$ |
| Final SGz, down | $N/8$ |

---

## 4. Experiment D: Recombining Without Looking

Let the SGx split the beam and then **merge both** beams again without recording which path was taken (an idealised reverse magnet).

- State after merging: $\lvert+\rangle\langle+\mid0\rangle+\lvert-\rangle\langle-\mid0\rangle = \lvert0\rangle$.
- The final SGz gives **100 % up**.

Amplitudes add: the two paths cancel for "down" and reinforce for "up". This is the spin version of the double slit.

| SGx beams | Final $z$ result |
| :--- | :--- |
| One blocked (path known) | 50 up, 50 down |
| Both open and recombined | all up |

---

## 5. Magnet at a General Angle

For magnets along axes separated by angle $\theta$, an atom that left the first as "up" leaves the second as

$$P(\text{up}) = \cos^2\frac\theta2,\qquad P(\text{down}) = \sin^2\frac\theta2$$

| $\theta$ | 0° | 60° | 90° | 120° | 180° |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $P(\text{up})$ | 1 | 0.75 | 0.5 | 0.25 | 0 |

---

## 6. Worked Examples

### Example 1: three magnets at 0, 60 and 0 degrees

1000 atoms leave the first magnet as "up".

1. Pass the 60° magnet as up: $1000\times0.75 = 750$.
2. Final $z$: up $750\times0.75 = 562.5$ on average, down $187.5$.

### Example 2: order matters

Starting from $\lvert0\rangle$, keep "up" each time.

- $x$ then $z$: $\frac12\times\frac12 = \frac14$ survive.
- $z$ then $x$: $1\times\frac12 = \frac12$ survive.

The projectors do not commute, just as $S_x$ and $S_z$ do not: $[S_z,S_x] = i\hbar S_y$.

### Simulation

```python
import numpy as np

def n_up(theta):
    """spin up state along an axis in the x-z plane, theta from z"""
    return np.array([np.cos(theta/2), np.sin(theta/2)])

def through(state, theta):
    """keep the up beam: returns (fraction transmitted, new state)"""
    u = n_up(theta)
    amp = np.vdot(u, state)
    return abs(amp)**2, u

z, x = 0.0, np.pi/2
start = n_up(z)                                  # prepared by the first SGz

f1, s = through(start, x)
f_up, _ = through(s, z)
print("SGx kept:", round(f1, 4), " then z up:", round(f1*f_up, 4), " z down:", round(f1*(1-f_up), 4))

merged = sum(n_up(a) * np.vdot(n_up(a), start) for a in (x, -x))
print("recombined state:", merged.round(4) + 0.0)

f1, s = through(start, np.radians(60))
f2, _ = through(s, z)
print("0-60-0 per 1000:", round(1000*f1, 1), round(1000*f1*f2, 1), round(1000*f1*(1-f2), 1))
```

```text
SGx kept: 0.5  then z up: 0.25  z down: 0.25
recombined state: [1. 0.]
0-60-0 per 1000: 750.0 562.5 187.5
```

Here `n_up(-x)` is the spin-down state along $x$ (up along $-x$).

---

## 7. What It Teaches

- A measurement **changes the state** (collapse).
- $S_x$, $S_y$, $S_z$ are **incompatible**: no state has sharp values of two of them.
- Results follow **amplitudes**, not a list of pre-set properties.
- Blocking a beam is a **measurement**; recombining unobserved beams is not.

---

## 8. Common Mistakes

- **"Atoms remember they were z up."** After SGx they do not.
- **Adding probabilities in the recombined case.** Add amplitudes.
- **Using $\cos^2\theta$** instead of $\cos^2(\theta/2)$. That is for photon polarisers.
- **Forgetting the earlier losses** when asked for the fraction of the original beam.

---

## Exam notes

**Memorise**

- $\lvert0\rangle = (\lvert+\rangle+\lvert-\rangle)/\sqrt2$, $\lvert+\rangle = (\lvert0\rangle+\lvert1\rangle)/\sqrt2$
- $z\to x\to z$: the down beam reappears with 50 %
- $P = \cos^2(\theta/2)$

**Likely questions**

1. **Explain the SGz, SGx, SGz sequence.**
   - Use the three stages of section 3 with the two expansions, then state that measuring $S_x$ destroys knowledge of $S_z$.

2. **Which commutator is responsible?**
   - $[S_z,S_x] = i\hbar S_y\ne0$.

3. **What if the middle magnet is also SGz?**
   - 100 % up at the end.

4. **What if both SGx beams are recombined?**
   - The original state returns; 100 % up.
