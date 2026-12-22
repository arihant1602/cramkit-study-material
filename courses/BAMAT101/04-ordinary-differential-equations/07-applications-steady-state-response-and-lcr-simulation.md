---
title: "Applications: Steady State Response and LCR Simulation"
summary: "Frequency response of second order systems to sinusoidal inputs, gain and phase, and numerical simulation of circuits."
---

# Applications: Steady State Response and LCR Simulation

## 1. Systems view

A second order system turns an **input** $x(t)$ into an **output** $y(t)$:

$$y''+a\,y'+b\,y=x(t),\qquad a>0,\;b>0$$

- With $a>0,b>0$ the complementary function decays.
- What remains is the **steady state response**.
- In signal processing, such a system is a **filter**: it boosts some frequencies and suppresses others.

## 2. Frequency response

Put a complex input $x=e^{i\omega t}$ and try $y=H\,e^{i\omega t}$:

$$(-\omega^2+ia\omega+b)\,H=1\;\Rightarrow\;H(i\omega)=\frac{1}{(b-\omega^2)+ia\omega}$$

For the input $A\cos\omega t$ the steady state is

$$y_{ss}=A\,\vert H\vert\cos(\omega t+\varphi)$$

| Quantity | Formula |
| :--- | :--- |
| Gain | $\vert H\vert=\dfrac{1}{\sqrt{(b-\omega^2)^2+a^2\omega^2}}$ |
| Phase | $\varphi=-\mathrm{atan2}(a\omega,\;b-\omega^2)$ |
| Peak gain frequency | $\omega_r=\sqrt{b-a^2/2}$, when $b>a^2/2$ |

The **frequency does not change**. Only amplitude and phase change. By linearity, a sum of sinusoids gives the sum of the responses.

## 3. Worked examples

### Example 1 (easy)

Steady state of $y''+3y'+2y=10\cos t$.

1. $b-\omega^2=1$, $a\omega=3$.
2. $H=\dfrac{1}{1+3i}=\dfrac{1-3i}{10}$.
3. $y_{ss}=\mathrm{Re}\left[10H e^{it}\right]=\mathrm{Re}\left[(1-3i)(\cos t+i\sin t)\right]=\cos t+3\sin t$.
4. Amplitude $\sqrt{10}\approx3.162$, phase $-71.6^\circ$.

### Example 2: LCR steady state

For $q''+8q'+25q=50\sin2t$, find amplitude and phase.

1. $b-\omega^2=21$, $a\omega=16$.
2. $\vert H\vert=1/\sqrt{441+256}=1/\sqrt{697}$.
3. Amplitude $50/\sqrt{697}\approx1.894$.
4. Phase $-\arctan(16/21)\approx-37.3^\circ$, so the charge lags the source.
5. It matches $\sqrt{800^2+1050^2}/697$ from the direct solution.

### Example 3: near resonance

$y''+2y'+26y=13\cos5t$.

1. $b-\omega^2=1$, $a\omega=10$.
2. $\vert H\vert=1/\sqrt{101}$, amplitude $13/\sqrt{101}\approx1.2935$.
3. Phase $-\arctan10\approx-84.3^\circ$.
4. Peak gain is at $\omega_r=\sqrt{24}\approx4.90$, with gain $0.1$.

### Example 4: the system as a filter

Gain of $y''+2y'+26y=x$ at several frequencies.

| $\omega$ | 1 | 4 | 4.90 | 6 | 10 |
| :--- | :-: | :-: | :-: | :-: | :-: |
| Gain | $0.040$ | $0.078$ | $0.100$ | $0.064$ | $0.013$ |
| Phase | $-4.6^\circ$ | $-38.7^\circ$ | $-78.5^\circ$ | $-129.8^\circ$ | $-164.9^\circ$ |

It passes a band around $\omega\approx5$ and attenuates high frequencies.

### Example 5 (exam level): two frequencies

Steady state of $y''+3y'+2y=10\cos t+20\sin2t$.

1. The first term gives $\cos t+3\sin t$ (Example 1).
2. For $\omega=2$: $b-\omega^2=-2$, $a\omega=6$, so $H=\dfrac{1}{-2+6i}=\dfrac{-2-6i}{40}$.
3. $20\sin2t=\mathrm{Im}[20e^{2it}]$, so response $=\mathrm{Im}\left[(-1-3i)e^{2it}\right]=-3\cos2t-\sin2t$.
4. $y_{ss}=\cos t+3\sin t-3\cos2t-\sin2t$.

## 4. Simulating the circuit

Write the second order equation as two first order equations: $q'=i$, $i'=(E-Ri-q/C)/L$.

```python
import numpy as np
from scipy.integrate import solve_ivp

def rhs(t, s):
    q, i = s
    return [i, (100*np.sin(2*t) - 16*i - q/0.02) / 2]

sol = solve_ivp(rhs, (0, 3), [0, 0], t_eval=[1, 2, 3], rtol=1e-10, atol=1e-12)
for t, q in zip(sol.t, sol.y[0]):
    exact = (np.exp(-4*t)*(800/697*np.cos(3*t) + 1100/2091*np.sin(3*t))
             - 800/697*np.cos(2*t) + 1050/697*np.sin(2*t))
    print(int(t), round(q, 6), round(exact, 6))
```

```text
1 1.828008 1.828008
2 -0.389533 -0.389533
3 -1.522993 -1.522993
```

Simulating the filter of Example 3 and reading the late peak:

```python
import numpy as np
from scipy.signal import lti, lsim

system = lti([1], [1, 2, 26])          # y'' + 2y' + 26y = x(t)
t = np.linspace(0, 20, 200001)
_, y, _ = lsim(system, 13*np.cos(5*t), t)
H = 1 / (26 - 5**2 + 2j*5)
print("simulated peak:", round(float(np.abs(y[t > 15]).max()), 4))
print("predicted    :", round(13*abs(H), 4))
print("phase (deg)  :", round(float(np.degrees(np.angle(H))), 2))
```

```text
simulated peak: 1.2935
predicted    : 1.2935
phase (deg)  : -84.29
```

## 5. Link to digital signal processing

A sampled system uses a **difference equation** such as $y[n]+a_1y[n-1]+a_2y[n-2]=x[n]$. The method is the same: put $x=e^{i\omega n}$ and read the gain $\vert H(e^{i\omega})\vert$. The continuous equation above is the analogue prototype of such a filter.

## 6. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Control System Toolbox)
sys = tf(1, [1 2 26]);
bode(sys)          % gain and phase against frequency
```

## 7. Common mistakes

- Including the transient when the question asks for steady state only.
- Using $\arctan(a\omega/(b-\omega^2))$ without fixing the quadrant when $b<\omega^2$.
- Changing the output frequency. A linear system cannot.
- Forgetting to divide by $L$ before reading $a$ and $b$.

## Why the real part works

The equation has real coefficients. If $y$ solves it with the complex input $e^{i\omega t}$, then the real part of $y$ solves it with input $\cos\omega t$ and the imaginary part solves it with $\sin\omega t$. So one complex division replaces two simultaneous equations.

**Gain and phase from $H$.** Write $H=|H|e^{i\varphi}$. Then $He^{i\omega t}=|H|e^{i(\omega t+\varphi)}$, whose real part is $|H|\cos(\omega t+\varphi)$.

**Peak gain derivation.** The gain is largest when $g(\omega)=(b-\omega^2)^2+a^2\omega^2$ is smallest. Put $s=\omega^2$: $g=(b-s)^2+a^2s$. Then $dg/ds=-2(b-s)+a^2=0$ gives $s=b-a^2/2$.

## A complete exam style solution

A series circuit has $L=0.1$ H, $R=2\,\Omega$, $C=0.001$ F and $E=10\cos100t$. Find the steady current.

1. $0.1q''+2q'+1000q=10\cos100t$, so $q''+20q'+10000q=100\cos100t$.
2. $b-\omega^2=10000-10000=0$. The circuit is driven at its natural frequency.
3. $H=\dfrac{1}{20\cdot100\,i}=\dfrac{-i}{2000}$.
4. $q_{ss}=\mathrm{Re}\left[100H e^{100it}\right]=0.05\sin100t$.
5. $i_{ss}=q'=5\cos100t$ amperes.
6. The current is in phase with the source and equals $E/R$: at resonance the inductor and capacitor cancel.

## Practice set with full solutions

**P1.** Steady state of $y''+2y'+2y=5\sin t$.

1. $b-\omega^2=1$, $a\omega=2$, so $H=\dfrac{1}{1+2i}=\dfrac{1-2i}{5}$.
2. $\mathrm{Im}\left[5He^{it}\right]=\mathrm{Im}\left[(1-2i)e^{it}\right]=\sin t-2\cos t$.
3. Amplitude $\sqrt5$.

**P2.** Steady state of $y''+4y'+3y=6$.

1. A constant input has $\omega=0$.
2. Gain $1/b=\tfrac13$, so $y_{ss}=2$.

**P3.** For which $\omega$ is the output of $y''+y'+9y=\cos\omega t$ shifted by exactly $-90^\circ$?

1. The phase is $-90^\circ$ when the real part $b-\omega^2$ vanishes.
2. $\omega=3$, and then the gain is $1/(a\omega)=\tfrac13$.

## Understanding the ideas

**Low, middle and high frequency.** For slow inputs the derivative terms are tiny, so $y\approx x/b$. For very fast inputs $y''$ dominates, so the gain falls like $1/\omega^2$. In between, near $\sqrt b$, the system may respond strongly if the damping $a$ is small.

## Exam notes

**Memorise**

- $H(i\omega)$, gain, phase and superposition.

**Likely questions**

1. **What is the steady state response?** The part left after transients decay.
2. **Gain at $\omega=0$.** $1/b$.
3. **Why are sinusoids used to test filters?** Each comes out as a sinusoid of the same frequency.
