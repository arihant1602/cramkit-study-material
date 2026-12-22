---
title: "Applications: Flow Modelling and CPU Temperature"
summary: "Lagrange equations for transport along streamlines and separation of variables for heat conduction in a chip."
---

# Applications: Flow Modelling and CPU Temperature

## 1. Transport by a flow

Let $u(x,t)$ be a concentration carried by a flow of speed $c$. Conservation gives

$$u_t+c\,u_x=0$$

This is Lagrange's equation with $(P,Q,R)=(1,c,0)$:

$$\frac{dt}{1}=\frac{dx}{c}=\frac{du}{0}$$

The invariants are $x-ct$ and $u$, so $u=f(x-ct)$: the initial profile **moves without changing shape**.

| Equation | Solution | Behaviour |
| :--- | :--- | :--- |
| $u_t+cu_x=0$ | $f(x-ct)$ | travels |
| $u_t+cu_x=-\lambda u$ | $e^{-\lambda t}f(x-ct)$ | travels and decays |
| $u_t+cu_x=S$ | $f(x-ct)+St$ | travels and builds up |
| $u_t+x\,u_x=0$ | $f(xe^{-t})$ | stretches |

The curves $x-ct=$ constant are **characteristics**, the paths of fluid particles.

## 2. Heat in a processor

Temperature $u(x,t)$ above ambient across a thin strip of length $L$ obeys

$$u_t=\alpha\,u_{xx}$$

where $\alpha$ is the thermal diffusivity. With both ends held at ambient, $u(0,t)=u(L,t)=0$.

**Separation:** put $u=X(x)T(t)$:

$$\frac{T'}{\alpha T}=\frac{X''}{X}=-\lambda$$

1. $X''+\lambda X=0$ with $X(0)=X(L)=0$ gives non-zero solutions only for $\lambda=(n\pi/L)^2$, $X=\sin(n\pi x/L)$.
2. $T=e^{-\alpha\lambda t}$.
3. Superpose:

$$u=\sum_{n\ge1}B_n\sin\frac{n\pi x}{L}\,e^{-\alpha(n\pi/L)^2t}$$

4. $B_n=\dfrac2L\displaystyle\int_0^Lu(x,0)\sin\frac{n\pi x}{L}dx$.

The **time constant** of mode $n$ is $\tau_n=L^2/(n^2\pi^2\alpha)$: fine details smooth out fastest.

## 3. Worked examples

### Example 1 (easy): moving pulse

$u_t+2u_x=0$, $u(x,0)=e^{-x^2}$.

1. $u=f(x-2t)$.
2. $f(x)=e^{-x^2}$, so $u=e^{-(x-2t)^2}$.
3. The peak is at $x=2t$. At $t=3$ it is at $x=6$.

### Example 2: decaying pollutant

$u_t+2u_x=-3u$, $u(x,0)=e^{-x^2}$.

1. $\dfrac{dt}{1}=\dfrac{dx}{2}=\dfrac{du}{-3u}$.
2. $x-2t=c_1$ and $ue^{3t}=c_2$.
3. $u=e^{-3t}f(x-2t)=e^{-(x-2t)^2-3t}$.
4. The peak concentration halves in $t=\ln2/3\approx0.231$.

### Example 3: speed growing with x

$u_t+x\,u_x=0$, $u(x,0)=\sin x$.

1. $\dfrac{dt}{1}=\dfrac{dx}{x}$ gives $xe^{-t}=c_1$, and $u=c_2$.
2. $u=\sin(xe^{-t})$.

### Example 4: steady plane flow

A steady flow has velocity $(x,-y)$. A quantity $z$ carried by it satisfies $xz_x-yz_y=0$.

1. $\dfrac{dx}{x}=\dfrac{dy}{-y}$ gives $xy=c$.
2. So $z=f(xy)$. The streamlines are hyperbolas.
3. With $z=x^2$ on the line $y=1$: $f(x)=x^2$, so $z=x^2y^2$.

```plot
y = 1/x
y = 2/x
y = 4/x
x: 0.3, 4
y: 0, 5
```

### Example 5: two hot spots cooling

$L=0.01$ m, $\alpha=10^{-4}$ m$^2$/s (an illustrative value near that of silicon), $u(x,0)=30\sin\dfrac{\pi x}{L}+10\sin\dfrac{3\pi x}{L}$ degrees.

1. The data is already a sine series: $B_1=30$, $B_3=10$.
2. $u=30e^{-t/\tau}\sin\dfrac{\pi x}{L}+10e^{-9t/\tau}\sin\dfrac{3\pi x}{L}$ with $\tau=\dfrac{L^2}{\pi^2\alpha}$.
3. $\tau=\dfrac{10^{-4}}{9.8696\times10^{-4}}\approx0.101$ s.
4. At the centre $x=L/2$: $u=30e^{-t/\tau}-10e^{-9t/\tau}$.
5. At $t=\tau$: $30e^{-1}-10e^{-9}=11.04-0.001=11.04$ degrees.

### Example 6 (exam level): uniform start

Same strip with $u(x,0)=U_0$, a constant.

1. $B_n=\dfrac{2U_0}{L}\displaystyle\int_0^L\sin\frac{n\pi x}{L}dx=\dfrac{2U_0}{n\pi}\left(1-\cos n\pi\right)$.
2. So $B_n=4U_0/(n\pi)$ for odd $n$, and $0$ for even $n$.
3. $$u=\frac{4U_0}{\pi}\sum_{n\ \text{odd}}\frac1n\sin\frac{n\pi x}{L}\,e^{-n^2t/\tau}$$
4. For $t>\tau$ the first term is already very accurate.

### Example 7: a chip that keeps producing heat

With uniform heating, $u_t=\alpha u_{xx}+S$. Find the steady profile.

1. Steady means $u_t=0$: $u''=-S/\alpha$.
2. Integrate twice with $u(0)=u(L)=0$: $u=\dfrac{S}{2\alpha}x(L-x)$.
3. Hottest at the middle: $u_{max}=\dfrac{SL^2}{8\alpha}$.
4. The full solution is this profile plus a decaying transient of the form in section 2.

## 4. A numerical check

```python
import numpy as np

L, alpha, n = 0.01, 1e-4, 51
x = np.linspace(0, L, n)
u = 30*np.sin(np.pi*x/L) + 10*np.sin(3*np.pi*x/L)
tau = L**2/(np.pi**2*alpha)
steps = 4000
dt, dx = tau/steps, x[1] - x[0]
for _ in range(steps):
    u[1:-1] += alpha*dt/dx**2 * (u[2:] - 2*u[1:-1] + u[:-2])
exact = 30*np.exp(-1) - 10*np.exp(-9)
print("tau:", round(tau, 4))
print("numerical:", round(float(u[n//2]), 2), " exact:", round(float(exact), 2))
```

```text
tau: 0.1013
numerical: 11.04  exact: 11.04
```

## 5. MATLAB lab

```matlab
% not runnable (MATLAB lab command)
x = linspace(0, 0.01, 51);  t = linspace(0, 0.3, 100);
sol = pdepe(0, @(x,t,u,ux) deal(1e4, ux, 0), ...
      @(x) 30*sin(pi*x/0.01), @(xl,ul,xr,ur,t) deal(ul,0,ur,0), x, t);
surf(x, t, sol)
```

## 6. Common mistakes

- Writing $f(x+ct)$ for flow in the positive direction.
- Choosing a positive separation constant $-\lambda>0$ for the strip: only $u=0$ fits the ends.
- Using real temperature instead of temperature above ambient with zero end conditions.
- Forgetting $n^2$ in the decay rate.

## Where the two equations come from

**Transport.** In a pipe, the amount between $x$ and $x+\Delta x$ changes only by what flows in minus what flows out: $\dfrac{\partial}{\partial t}(u\,\Delta x)=cu(x)-cu(x+\Delta x)$. Divide by $\Delta x$ and let it shrink: $u_t=-c\,u_x$.

**Heat.** Heat flows from hot to cold at a rate proportional to $-u_x$ (Fourier's law). The change in a small slice is the difference of the flows at its two faces, which involves $u_{xx}$: $u_t=\alpha u_{xx}$.

| | Transport | Heat |
| :--- | :--- | :--- |
| Order in $x$ | 1 | 2 |
| Effect | moves the shape | smooths the shape |
| Conditions needed | initial profile | initial profile and both ends |

## Practice set with full solutions

**P1.** $u_t+4u_x=0$, $u(x,0)=\dfrac{1}{1+x^2}$. Where is the peak at $t=2$?

1. $u=\dfrac{1}{1+(x-4t)^2}$.
2. The peak is at $x=8$ with height $1$.

**P2.** $u_t+u_x=1$, $u(x,0)=0$.

1. $x-t=c_1$ and $u-t=c_2$.
2. $u=t+f(x-t)$, and $f=0$, so $u=t$.

**P3.** By what factor does the first heat mode fall in time $2\tau$?

1. The factor is $e^{-t/\tau}=e^{-2}\approx0.135$.

**P4.** A strip doubles its thickness. How does the cooling time change?

1. $\tau=L^2/(\pi^2\alpha)$.
2. It becomes four times longer.

## Understanding the ideas

**Boundary conditions.** A transport equation needs data only where the flow enters. A heat equation on a strip needs the starting temperature and a condition at each end: a fixed temperature (heat sink) or zero slope (insulated). With insulated ends the modes are cosines and the average temperature stays constant.

## Exam notes

**Memorise**

- $u_t+cu_x=0\Rightarrow f(x-ct)$.
- Heat solution modes and $\tau=L^2/(\pi^2\alpha)$.

**Likely questions**

1. **What are characteristics?** Curves along which the PDE becomes an ODE.
2. **What happens to the cooling time if the length doubles?** It becomes 4 times.
3. **Which method for the heat equation on a finite strip?** Separation of variables.
4. **Why does the high mode vanish first?** Its decay rate grows as $n^2$.
