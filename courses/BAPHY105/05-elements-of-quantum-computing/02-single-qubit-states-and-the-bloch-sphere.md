---
title: "Single Qubit States and the Bloch Sphere"
summary: "The Bloch sphere parametrisation, Bloch vector components, positions of the common states and conversion in both directions."
---

# Single Qubit States and the Bloch Sphere

Every pure single-qubit state can be drawn as a **point on a sphere of radius 1**.

$$\boxed{\lvert\psi\rangle = \cos\frac\theta2\lvert0\rangle+e^{i\phi}\sin\frac\theta2\lvert1\rangle}\qquad0\le\theta\le\pi,\ 0\le\phi<2\pi$$

---

## 1. Where the Formula Comes From

1. Write $\alpha = r_0e^{i\gamma_0}$, $\beta = r_1e^{i\gamma_1}$.
2. Remove the global phase $e^{i\gamma_0}$. Then $\alpha$ is real and $\phi = \gamma_1-\gamma_0$.
3. $r_0^2+r_1^2 = 1$, so set $r_0 = \cos(\theta/2)$, $r_1 = \sin(\theta/2)$.

The half angle makes **orthogonal** states land on **opposite** points: $\lvert0\rangle$ at $\theta = 0$, $\lvert1\rangle$ at $\theta = 180^\circ$.

---

## 2. The Sphere

```text
                      z   |0>
                      |
                      *
                 .-'  |  '-.
               /      |      \
              |       o-------*----- y   |+i>
              |      /        |
               \    /        /
                 '-*.     .-'
                  /   '*'
                 x    |1>
               |+>
```

### Bloch vector

$$\vec r = (\sin\theta\cos\phi,\ \sin\theta\sin\phi,\ \cos\theta) = (\langle X\rangle,\ \langle Y\rangle,\ \langle Z\rangle)$$

In terms of amplitudes:

$$x = 2\,\text{Re}(\alpha^*\beta),\qquad y = 2\,\text{Im}(\alpha^*\beta),\qquad z = |\alpha|^2-|\beta|^2$$

---

## 3. Six Landmark States

| State | $\theta$ | $\phi$ | Bloch vector |
| :--- | :--- | :--- | :--- |
| $\lvert0\rangle$ | 0 | any | $(0,0,1)$ |
| $\lvert1\rangle$ | $\pi$ | any | $(0,0,-1)$ |
| $\lvert+\rangle$ | $\pi/2$ | 0 | $(1,0,0)$ |
| $\lvert-\rangle$ | $\pi/2$ | $\pi$ | $(-1,0,0)$ |
| $\lvert{+i}\rangle$ | $\pi/2$ | $\pi/2$ | $(0,1,0)$ |
| $\lvert{-i}\rangle$ | $\pi/2$ | $3\pi/2$ | $(0,-1,0)$ |

- **Poles:** the classical bit values.
- **Equator:** equal probabilities of 0 and 1; only the phase differs.
- **Latitude** fixes $P(0) = \cos^2(\theta/2) = (1+z)/2$.

> [!NOTE]
> The sphere describes **one** qubit in a pure state. It cannot show two-qubit entanglement. A single qubit taken from an entangled pair sits **inside** the sphere (at the centre for a Bell state).

---

## 4. Gates as Rotations

Every single-qubit gate is, up to a global phase, a **rotation** of the sphere:

$$R_n(\gamma) = e^{-i\gamma\,\hat n\cdot\vec\sigma/2}$$

| Gate | Rotation |
| :--- | :--- |
| $X$ | $180^\circ$ about $x$ |
| $Y$ | $180^\circ$ about $y$ |
| $Z$ | $180^\circ$ about $z$ |
| $H$ | $180^\circ$ about $(\hat x+\hat z)/\sqrt2$ |
| $S$, $T$ | $90^\circ$, $45^\circ$ about $z$ |

---

## 5. Worked Examples

### Example 1: angles to state

$\theta = 60^\circ$, $\phi = 90^\circ$:

$$\lvert\psi\rangle = \cos30^\circ\lvert0\rangle+i\sin30^\circ\lvert1\rangle = \frac{\sqrt3}{2}\lvert0\rangle+\frac i2\lvert1\rangle$$

Bloch vector $(0, 0.866, 0.5)$. $P(0) = 0.75$.

### Example 2: state to angles

$\lvert\psi\rangle = \dfrac{\lvert0\rangle+(1+i)\lvert1\rangle}{\sqrt3}$.

1. $\cos(\theta/2) = 1/\sqrt3$, so $\theta = 109.47^\circ$.
2. Phase of $1+i$: $\phi = 45^\circ$.
3. Bloch vector: $\left(\frac23,\frac23,-\frac13\right)$.

### Example 3: remove a global phase first

$\lvert\psi\rangle = \dfrac{i\lvert0\rangle+\lvert1\rangle}{\sqrt2}$. Factor out $i$: $i\,(\lvert0\rangle-i\lvert1\rangle)/\sqrt2$. So it is $\lvert{-i}\rangle$: $\theta = 90^\circ$, $\phi = 270^\circ$.

```python
import numpy as np

X = np.array([[0, 1], [1, 0]])
Y = np.array([[0, -1j], [1j, 0]])
Z = np.diag([1, -1])

def bloch(psi):
    psi = np.asarray(psi, complex)
    psi = psi / np.linalg.norm(psi)
    r = np.array([np.vdot(psi, M @ psi).real for M in (X, Y, Z)])
    theta = np.degrees(np.arccos(np.clip(r[2], -1, 1)))
    phi = np.degrees(np.arctan2(r[1], r[0])) % 360
    return r.round(4) + 0.0, round(float(theta), 2), round(float(phi), 2)

for label, s in [("(sqrt3, i)", [np.sqrt(3), 1j]), ("(1, 1+i)", [1, 1 + 1j]), ("(i, 1)", [1j, 1])]:
    r, th, ph = bloch(s)
    print(f"{label:11s} r = {r}  theta = {th}  phi = {ph}")
```

```text
(sqrt3, i)  r = [0.    0.866 0.5  ]  theta = 60.0  phi = 90.0
(1, 1+i)    r = [ 0.6667  0.6667 -0.3333]  theta = 109.47  phi = 45.0
(i, 1)      r = [ 0. -1.  0.]  theta = 90.0  phi = 270.0
```

---

## 6. Common Mistakes

- **Using $\theta$ instead of $\theta/2$** in the amplitudes.
- **Saying $\lvert0\rangle$ and $\lvert1\rangle$ are perpendicular on the sphere.** They are antipodal; orthogonality in Hilbert space is $180^\circ$ on the sphere.
- **Reading $\phi$ without removing the global phase.**
- **Wrong quadrant** for $\phi$: use both $x$ and $y$.

---

## Exam notes

**Memorise**

- Bloch formula with half angles
- Six landmark states
- $\vec r = (\langle X\rangle,\langle Y\rangle,\langle Z\rangle)$

**Likely questions**

1. **Why $\theta/2$?**
   - So that orthogonal states map to opposite points and each state has one point.

2. **Where do equal superpositions lie?**
   - On the equator.

3. **Where is $(\lvert0\rangle+e^{i\pi/4}\lvert1\rangle)/\sqrt2$?**
   - On the equator, $45^\circ$ from $+x$ toward $+y$.

4. **What does the north pole represent?**
   - $\lvert0\rangle$.
