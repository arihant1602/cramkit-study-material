---
title: "Applications of Second Order Linear Equations"
summary: "Spring mass systems, damping, resonance, the simple pendulum and LCR circuits modelled by second order equations."
---

# Applications of Second Order Linear Equations

## 1. Mass on a spring

Newton's law for displacement $x$ from equilibrium:

$$m\,x''+c\,x'+k\,x=F(t)$$

| Symbol | Meaning |
| :--- | :--- |
| $m$ | mass |
| $c$ | damping constant |
| $k$ | spring constant, force per unit extension |
| $F(t)$ | external force |

In equilibrium gravity is balanced by the initial stretch, so gravity does not appear.

## 2. Series LCR circuit

Kirchhoff's voltage law with charge $q$ and current $i=q'$:

$$L\,q''+R\,q'+\frac1C\,q=E(t)$$

| Mechanical | Electrical |
| :--- | :--- |
| $m$ | $L$ |
| $c$ | $R$ |
| $k$ | $1/C$ |
| $x$ | $q$ |
| $x'$ | $i$ |
| $F$ | $E$ |

## 3. Types of free motion

With $F=0$, look at $c^2-4mk$:

| Case | Type | Behaviour |
| :--- | :--- | :--- |
| $c=0$ | undamped | steady oscillation, $\omega_0=\sqrt{k/m}$ |
| $c^2<4mk$ | under-damped | decaying oscillation |
| $c^2=4mk$ | critically damped | fastest return without oscillating |
| $c^2>4mk$ | over-damped | slow return without oscillating |

```plot
y = exp(-x)*cos(4*x)
y = (1+3*x)*exp(-3*x)
x: 0, 5
y: -1, 1.2
```

**Resonance:** forcing an undamped system at $\omega_0$ makes the amplitude grow without bound.

**Transient and steady state:** in a damped forced system $y_c$ dies out (transient) and $y_p$ remains (steady state).

## 4. Worked examples

### Example 1 (easy): free oscillation

A 20 kg body hangs on a spring. A force of 40 kgf stretches the spring 10 cm. It is pulled 20 cm down and released. Take $g=9.8$ m/s$^2$.

1. $k=\dfrac{40\times9.8}{0.1}=3920$ N/m.
2. $20x''+3920x=0$, so $x''+196x=0$.
3. $x=C_1\cos14t+C_2\sin14t$.
4. $x(0)=0.2$, $x'(0)=0$: $x=0.2\cos14t$ metres.
5. Period $=2\pi/14=\pi/7$ s.

### Example 2: simple pendulum

$l\,\theta''+g\,\theta=0$ (small angles), $\theta(0)=\alpha$, $\theta'(0)=0$.

1. $m=\pm i\sqrt{g/l}$.
2. $\theta=C_1\cos\sqrt{g/l}\,t+C_2\sin\sqrt{g/l}\,t$.
3. $C_1=\alpha$, $C_2=0$: $\theta=\alpha\cos\sqrt{g/l}\,t$.
4. Period $2\pi\sqrt{l/g}$.

### Example 3: over-damped and critically damped

(a) $x''+5x'+4x=0$, $x(0)=1$, $x'(0)=0$. (b) $x''+4x'+4x=0$, same data.

1. (a) Roots $-1,-4$. $C_1+C_2=1$ and $-C_1-4C_2=0$.
2. $x=\tfrac43e^{-t}-\tfrac13e^{-4t}$.
3. (b) Double root $-2$. $x=(C_1+C_2t)e^{-2t}$ with $C_1=1$, $C_2=2$.
4. $x=(1+2t)e^{-2t}$.

### Example 4: forced damped spring

A 16 lb weight stretches a spring $\tfrac83$ ft. It starts from rest 2 ft below equilibrium. Damping is half the velocity and the force is $10\cos3t$ lb.

1. Mass $=16/32=\tfrac12$ slug. $k=16/(8/3)=6$ lb/ft.
2. $\tfrac12x''+\tfrac12x'+6x=10\cos3t$, so $x''+x'+12x=20\cos3t$.
3. $m=\dfrac{-1\pm i\sqrt{47}}{2}$.
4. Trial $A\cos3t+B\sin3t$: $\cos$: $3A+3B=20$. $\sin$: $3B-3A=0$. So $A=B=\tfrac{10}{3}$.
5. $x=e^{-t/2}\left(C_1\cos\tfrac{\sqrt{47}}2t+C_2\sin\tfrac{\sqrt{47}}2t\right)+\tfrac{10}{3}(\cos3t+\sin3t)$.
6. $x(0)=2$: $C_1=-\tfrac43$.
7. $x'(0)=0$: $-\dfrac{C_1}{2}+\dfrac{\sqrt{47}}{2}C_2+10=0$, so $C_2=-\dfrac{64}{3\sqrt{47}}$.

### Example 5: resonance

$x''+4x=\cos2t$, $x(0)=x'(0)=0$.

1. Forcing frequency equals $\omega_0=2$.
2. Trial $t(A\cos2t+B\sin2t)$ gives $-4A\sin2t+4B\cos2t=\cos2t$.
3. $B=\tfrac14$, $A=0$. Initial conditions give zero constants.
4. $x=\dfrac t4\sin2t$: the amplitude grows linearly.

```plot
y = x*sin(2*x)/4
x: 0, 15
y: -4, 4
```

### Example 6 (exam level): LCR circuit

$L=2$ H, $R=16\,\Omega$, $C=0.02$ F, $E=100\sin2t$ V, with $q(0)=i(0)=0$.

1. $2q''+16q'+50q=100\sin2t$, so $q''+8q'+25q=50\sin2t$.
2. $m=-4\pm3i$.
3. Trial $A\cos2t+B\sin2t$: $\cos$: $21A+16B=0$. $\sin$: $-16A+21B=50$.
4. Determinant $697$: $A=-\tfrac{800}{697}$, $B=\tfrac{1050}{697}$.
5. $q(0)=0$: $C_1=\tfrac{800}{697}$.
6. $q'(0)=0$: $-4C_1+3C_2+2B=0$, so $C_2=\tfrac{1100}{2091}$.
7. $$q=e^{-4t}\left(\frac{800}{697}\cos3t+\frac{1100}{2091}\sin3t\right)-\frac{800}{697}\cos2t+\frac{1050}{697}\sin2t$$
8. Current $i=q'$. The first bracket is transient, the last two terms are steady state.

### Example 7: interpret the result

$q''+2q'+q=2\sin2t$, $q(0)=q'(0)=0$.

1. $y_c=(C_1+C_2t)e^{-t}$.
2. Trial $A\cos2t+B\sin2t$: $-3A+4B=0$ and $-3B-4A=2$, so $A=-\tfrac{8}{25}$, $B=-\tfrac{6}{25}$.
3. $C_1=\tfrac{8}{25}$, and $C_2-C_1+2B=0$ gives $C_2=\tfrac45$.
4. $q=\left(\tfrac{8}{25}+\tfrac45t\right)e^{-t}-\tfrac{8}{25}\cos2t-\tfrac{6}{25}\sin2t$.
5. The circuit is critically damped. After a few seconds only an oscillation of amplitude $\tfrac25$ at the source frequency remains.

## 5. MATLAB lab

```matlab
% not runnable (MATLAB lab command)
f = @(t,s) [s(2); (100*sin(2*t) - 16*s(2) - s(1)/0.02)/2];
[t, s] = ode45(f, [0 10], [0; 0]);
plot(t, s(:,1))
```

## 6. Common mistakes

- Using weight as mass in foot pound units. Divide by $g=32$ ft/s$^2$.
- Forgetting $1/C$: $C=0.02$ means coefficient $50$.
- Mixing units (cm with N/m).
- Calling $y_c$ the steady state.

## Setting up a word problem

1. Choose the positive direction (usually downward for a spring) and the origin (equilibrium).
2. Convert all data to one unit system.
3. Find $k$ from "a force $F$ stretches the spring by $e$": $k=F/e$.
4. Translate the start: "released from rest" means $x'(0)=0$; "from equilibrium with a push" means $x(0)=0$.
5. Solve, then answer the question asked: period, amplitude, maximum, or long time behaviour.

**Amplitude and phase.** $C_1\cos\omega t+C_2\sin\omega t=A\cos(\omega t-\delta)$ with $A=\sqrt{C_1^2+C_2^2}$ and $\tan\delta=C_2/C_1$, taking the quadrant from the signs.

## One more circuit

An LCR circuit has $L=1$ H, $R=3\,\Omega$, $C=0.5$ F and no initial charge or current. A unit impulse of voltage of strength $10$ V s is applied at $t=0$. Find $q$ and $i$.

1. $q''+3q'+2q=10\,\delta(t)$.
2. An impulse changes the current instantly: integrating across $t=0$ gives $i(0^+)=10/L=10$, while $q(0^+)=0$.
3. For $t>0$ the equation is homogeneous: $q=C_1e^{-t}+C_2e^{-2t}$.
4. $C_1+C_2=0$ and $-C_1-2C_2=10$, so $C_1=10$, $C_2=-10$.
5. $q=10e^{-t}-10e^{-2t}$ and $i=-10e^{-t}+20e^{-2t}$.
6. The charge is greatest when $i=0$, that is at $t=\ln2$, where $q=2.5$ C.

## Practice set with full solutions

**P1.** A 2 kg mass on a spring with $k=50$ N/m is released from rest 0.1 m from equilibrium. Find the motion and greatest speed.

1. $2x''+50x=0$, so $x''+25x=0$.
2. $x=0.1\cos5t$.
3. Speed $=|-0.5\sin5t|$, greatest $0.5$ m/s.

**P2.** For $x''+cx'+16x=0$, which $c$ gives critical damping?

1. Critical damping: $c^2=4\cdot1\cdot16=64$.
2. $c=8$. Smaller values oscillate, larger ones are over-damped.

**P3.** An LC circuit has $L=0.1$ H and $C=0.001$ F, with $q(0)=0.01$ C and no current.

1. $0.1q''+1000q=0$, so $q''+10000q=0$.
2. $q=0.01\cos100t$.
3. $i=-\sin100t$ amperes, amplitude $1$ A.

**P4.** $x''+2x'+2x=0$, $x(0)=0$, $x'(0)=1$.

1. $m=-1\pm i$.
2. $x=e^{-t}\sin t$.
3. The first maximum is where $\tan t=1$, at $t=\pi/4$.

## Understanding the ideas

**Energy view.** Without damping, energy swaps between the spring $\tfrac12kx^2$ and the motion $\tfrac12mv^2$; in a circuit, between the capacitor $\dfrac{q^2}{2C}$ and the inductor $\tfrac12Li^2$. Damping (resistance) drains it at the rate $cv^2$ or $Ri^2$.

## Exam notes

**Memorise**

- Both model equations and the analogy table.
- The damping classification.

**Likely questions**

1. **Condition for an LCR circuit to oscillate.** $R^2<4L/C$.
2. **Natural frequency of an LC circuit.** $1/\sqrt{LC}$.
3. **What is resonance?** Large response when the forcing frequency is near the natural frequency.
