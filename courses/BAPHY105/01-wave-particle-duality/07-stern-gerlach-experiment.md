---
title: "Stern-Gerlach Experiment"
summary: "Splitting of a silver atom beam in a non-uniform magnetic field, why two spots show that spin is quantised, and the force and deflection calculation."
---

# Stern-Gerlach Experiment

A beam of silver atoms passes through a **non-uniform** magnetic field. Classical physics predicts a continuous smear on the screen. The experiment (Stern and Gerlach, 1922) shows **two separate spots**.

So the component of the atom's magnetic moment along the field can take only **two values**. This is direct evidence of **quantisation** and, as understood later, of **electron spin**.

---

## 1. Apparatus

```text
                         N pole (sharp edge)
                        \    /
   +------+   slits      \  /                        |  * spot (spin up)
   | oven |---| |------- -  - ----------------------->|
   | (Ag) |              ____                         |  * spot (spin down)
   +------+             |    |                       screen
                         S pole (flat or grooved)

             beam along y, field and its gradient along z
```

- Oven: evaporates silver.
- Collimating slits: make a thin beam.
- Magnet with one pointed and one grooved pole: makes $B_z$ change strongly with $z$.
- Everything is in vacuum.

---

## 2. Theory of the Force

A magnetic moment $\vec\mu$ in a field has potential energy

$$U = -\vec\mu\cdot\vec B = -\mu_zB_z$$

The force is minus the gradient:

$$F_z = -\frac{\partial U}{\partial z} = \mu_z\frac{\partial B_z}{\partial z}$$

- **Uniform field:** gradient zero, only a torque, **no deflection**.
- **Non-uniform field:** a net force proportional to $\mu_z$.

So the screen position **measures $\mu_z$**.

---

## 3. Why Silver

- Silver has 47 electrons. 46 form closed shells with zero net angular momentum.
- The single outer electron is in a $5s$ state, so its orbital angular momentum is $l = 0$.
- The atom is neutral, so there is no Lorentz force to swamp the effect.
- What remains is the outer electron's **spin** magnetic moment.

---

## 4. Predictions Against Result

| | Expected spots |
| :--- | :--- |
| Classical: $\mu_z = \mu\cos\theta$, any angle | Continuous band |
| Orbital quantisation: $2l+1$ values | Odd number (1 spot for $l = 0$) |
| **Observed** | **2 spots** |

Two values means $2s + 1 = 2$, so $s = \tfrac12$.

$$S_z = m_s\hbar = \pm\frac{\hbar}{2} \qquad \mu_z = -g_s\frac{e}{2m_e}S_z \approx \mp\mu_B$$

with $g_s\approx2$ and the **Bohr magneton** $\mu_B = e\hbar/2m_e = 9.274\times10^{-24}$ J/T.

> [!NOTE]
> The electron's charge is negative, so $\vec\mu$ points opposite to $\vec S$: spin up ($S_z = +\hbar/2$) has $\mu_z = -\mu_B$.

Uhlenbeck and Goudsmit proposed spin in 1925, three years after the experiment.

---

## 5. Deflection Calculation

An atom of mass $m$ and speed $v$ spends time $t = L/v$ in a magnet of length $L$.

$$a_z = \frac{F_z}{m} \qquad z = \frac12a_zt^2 = \frac{\mu_B}{2m}\frac{\partial B_z}{\partial z}\left(\frac{L}{v}\right)^2$$

### Example 1: silver atoms

$m = 107.87$ u $= 1.79\times10^{-25}$ kg, $v = 550$ m/s, $\partial B_z/\partial z = 1.00\times10^{3}$ T/m, $L = 3.50$ cm (sample values).

1. Force: $F = \mu_B\times1000 = 9.27\times10^{-21}$ N.
2. Acceleration: $a = F/m = 5.18\times10^{4}$ m/s².
3. Time: $t = 0.0350/550 = 6.36\times10^{-5}$ s.
4. Deflection at magnet exit: $z = \frac12at^2 = 1.05\times10^{-4}$ m $= 0.105$ mm.
5. Separation of the two beams at the exit: $0.210$ mm.

The acceleration is about 5300 times $g$, so gravity can be ignored.

### Example 2: field-free flight after the magnet

If the screen is 0.500 m beyond the magnet:

1. Sideways speed at exit: $v_z = at = 3.29$ m/s.
2. Extra drift: $v_z\times(0.500/550) = 2.99$ mm.
3. Total deflection: $0.105 + 2.99 = 3.10$ mm, separation $6.2$ mm.

---

## 6. State Description

In this course the spin states along $z$ are

$$\lvert{\uparrow}\rangle = \lvert0\rangle = \begin{pmatrix}1\\0\end{pmatrix} \qquad \lvert{\downarrow}\rangle = \lvert1\rangle = \begin{pmatrix}0\\1\end{pmatrix}$$

A general spin state is $\lvert\chi\rangle = \alpha\lvert0\rangle + \beta\lvert1\rangle$ with $|\alpha|^2+|\beta|^2 = 1$. The beam splits with probabilities $|\alpha|^2$ and $|\beta|^2$. This two-level system is a natural **qubit** (Module 5). Magnets in sequence are treated in Module 3.

---

## 7. What the Experiment Establishes

- Angular momentum components are **quantised** (space quantisation).
- The electron has an intrinsic angular momentum of spin $\tfrac12$.
- Measurement gives only **eigenvalues**, never in-between values.
- A measurement **prepares** a state: atoms in the upper beam are spin up along $z$.

---

## 8. Common Mistakes

- **"A uniform field splits the beam."** Only a gradient gives a net force.
- **"Spin means the electron is a spinning ball."** It is an intrinsic quantum property.
- **"The split is due to orbital angular momentum."** $l = 0$ for the outer electron.
- **Using a beam of electrons.** The Lorentz force and uncertainty would blur the splitting; neutral atoms are used.
- **Forgetting the sign:** $\mu_z$ is opposite to $S_z$ for an electron.

---

## Exam notes

**Memorise**

- $F_z = \mu_z\,\partial B_z/\partial z$
- Silver: single $5s$ electron, $l = 0$, $s = 1/2$
- Classical: continuous band. Observed: two spots.
- $S_z = \pm\hbar/2$, $\mu_B = 9.27\times10^{-24}$ J/T

**Likely questions**

1. **Why is the field non-uniform?**
   - A uniform field exerts no net force on a dipole.

2. **Why did two spots surprise physicists?**
   - Orbital angular momentum gives an odd number $2l+1$; two requires half-integer angular momentum.

3. **What would happen with atoms of zero total angular momentum?**
   - No splitting: a single spot.

4. **How many beams for spin $3/2$?**
   - $2s+1 = 4$.
