---
title: "Commutation Relations and Uncertainty"
summary: "Commutators and their identities, the position momentum relation, compatible observables and the general uncertainty relation."
---

# Commutation Relations and Uncertainty

Doing $B$ then $A$ may differ from doing $A$ then $B$. The **commutator** measures the difference:

$$[A,B] = AB-BA$$

- $[A,B] = 0$: the operators **commute**.
- The **anticommutator** is $\{A,B\} = AB+BA$.

---

## 1. Identities

| Identity | Statement |
| :--- | :--- |
| Antisymmetry | $[A,B] = -[B,A]$, so $[A,A] = 0$ |
| Linearity | $[A,B+C] = [A,B]+[A,C]$ |
| Product rule | $[A,BC] = [A,B]C+B[A,C]$ |
| Product rule | $[AB,C] = A[B,C]+[A,C]B$ |
| Jacobi | $[A,[B,C]]+[B,[C,A]]+[C,[A,B]] = 0$ |
| Adjoint | $[A,B]^\dagger = [B^\dagger,A^\dagger]$ |

**Proof of the product rule:** $[A,B]C+B[A,C] = ABC-BAC+BAC-BCA = ABC-BCA = [A,BC]$.

---

## 2. Canonical Commutator

$\hat x = x$ and $\hat p = -i\hbar\,d/dx$. Act on a test function $f$:

$$[\hat x,\hat p]f = x(-i\hbar f')-(-i\hbar)(xf)' = -i\hbar xf'+i\hbar(f+xf') = i\hbar f$$

$$\boxed{[\hat x,\hat p] = i\hbar}$$

Also $[\hat x,\hat y] = 0$, $[\hat p_x,\hat p_y] = 0$, $[\hat x,\hat p_y] = 0$.

### Angular momentum

$$[L_x,L_y] = i\hbar L_z,\quad[L_y,L_z] = i\hbar L_x,\quad[L_z,L_x] = i\hbar L_y,\quad[L^2,L_z] = 0$$

Spin obeys the same relations.

---

## 3. Compatible Observables

**Theorem:** two Hermitian operators commute if and only if they have a **common orthonormal set of eigenvectors**.

**Proof of one direction (non-degenerate case).** Let $A\lvert a\rangle = a\lvert a\rangle$ and $[A,B] = 0$. Then $A(B\lvert a\rangle) = BA\lvert a\rangle = a(B\lvert a\rangle)$. So $B\lvert a\rangle$ is also an eigenvector of $A$ with value $a$, hence a multiple of $\lvert a\rangle$. So $\lvert a\rangle$ is an eigenvector of $B$.

| $[A,B] = 0$ | $[A,B]\ne0$ |
| :--- | :--- |
| Can both be sharp together | Generally cannot |
| Order of measurement does not matter | Order matters |
| Example: $S^2$ and $S_z$ | Example: $S_x$ and $S_z$ |

---

## 4. General Uncertainty Relation

$$\Delta A\,\Delta B\ge\frac12\left|\langle[A,B]\rangle\right|$$

**Derivation.**

1. Define $\lvert f\rangle = (A-\langle A\rangle)\lvert\psi\rangle$ and $\lvert g\rangle = (B-\langle B\rangle)\lvert\psi\rangle$.
2. Then $(\Delta A)^2 = \langle f\mid f\rangle$ and $(\Delta B)^2 = \langle g\mid g\rangle$.
3. Schwarz: $(\Delta A)^2(\Delta B)^2\ge|\langle f\mid g\rangle|^2$.
4. Any complex $z$ satisfies $|z|^2\ge(\text{Im}\,z)^2 = \left(\dfrac{z-z^*}{2i}\right)^2$.
5. With $z = \langle f\mid g\rangle$: $z-z^* = \langle[A,B]\rangle$, since the mean terms cancel.
6. So $(\Delta A)^2(\Delta B)^2\ge\left(\dfrac{\langle[A,B]\rangle}{2i}\right)^2$. Take the square root.

For $x$ and $p$: $\Delta x\,\Delta p\ge\hbar/2$.

---

## 5. Worked Examples

### Example 1: $[\hat x,\hat p^2]$

$$[x,p^2] = [x,p]p+p[x,p] = 2i\hbar p$$

### Example 2: $[\hat p,x^n]$

$[p,x^n]f = -i\hbar\,nx^{n-1}f$, so $[p,x^n] = -i\hbar nx^{n-1}$.

### Example 3: Pauli commutator

$[X,Y] = XY-YX = iZ-(-iZ) = 2iZ$. Hence $[S_x,S_y] = \frac{\hbar^2}{4}2iZ = i\hbar S_z$.

### Example 4: uncertainty of spin

State $\lvert0\rangle$: $\Delta S_x = \Delta S_y = \hbar/2$ and $\langle S_z\rangle = \hbar/2$.

$$\Delta S_x\Delta S_y = \frac{\hbar^2}{4},\qquad\frac12|\langle[S_x,S_y]\rangle| = \frac12\hbar\cdot\frac\hbar2 = \frac{\hbar^2}{4}$$

The bound is met exactly.

```python
import numpy as np

X = np.array([[0, 1], [1, 0]])
Y = np.array([[0, -1j], [1j, 0]])
Z = np.diag([1, -1])
com = lambda a, b: a @ b - b @ a
print("[X,Y] = 2iZ:", np.allclose(com(X, Y), 2j * Z))
print("[X, YZ] = [X,Y]Z + Y[X,Z]:", np.allclose(com(X, Y @ Z), com(X, Y) @ Z + Y @ com(X, Z)))

def spread(A, s):
    mean = np.vdot(s, A @ s).real
    return np.sqrt(np.vdot(s, A @ A @ s).real - mean**2)

rng = np.random.default_rng(0)
for s in [np.array([1, 0]), rng.normal(size=2) + 1j * rng.normal(size=2)]:
    s = s / np.linalg.norm(s)
    lhs = spread(X/2, s) * spread(Y/2, s)                # in units of hbar^2
    rhs = abs(np.vdot(s, com(X/2, Y/2) @ s)) / 2
    print(f"dSx dSy = {lhs:.4f}   bound = {rhs:.4f}")
```

```text
[X,Y] = 2iZ: True
[X, YZ] = [X,Y]Z + Y[X,Z]: True
dSx dSy = 0.2500   bound = 0.2500
dSx dSy = 0.2200   bound = 0.2187
```

---

## 6. Common Mistakes

- **Forgetting the test function** when computing differential commutators.
- **Reordering operators** in the product rule.
- **"Uncertainty is instrument error."** It is a property of the state.
- **"If $[A,B]\ne0$ no state is ever sharp in both."** Some special states can be, for example when $\langle[A,B]\rangle = 0$ and both spreads vanish.

---

## Exam notes

**Memorise**

- $[x,p] = i\hbar$, $[L_x,L_y] = i\hbar L_z$
- Product rule
- $\Delta A\,\Delta B\ge\frac12|\langle[A,B]\rangle|$ with derivation

**Likely questions**

1. **What does non-commutation mean physically?**
   - The observables are incompatible; measuring one disturbs the definiteness of the other.

2. **Evaluate $[x,p]$.**
   - $i\hbar$.

3. **Show the commutator of two Hermitian operators is anti-Hermitian.**
   - $[A,B]^\dagger = BA-AB = -[A,B]$.

4. **Can energy and momentum of a free particle be known together?**
   - Yes: $H = p^2/2m$ commutes with $p$.
