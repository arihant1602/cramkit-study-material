---
title: "Integrated Rate Equations and Half Life"
summary: "Derivations for zero, first and second order reactions, their straight line plots and half lives, and the ester hydrolysis experiment."
---

# Integrated Rate Equations and Half Life

The rate law gives rate against concentration. **Integrating** it gives concentration against time, which is what we measure.

Notation: $a = [A]_0$, $[A] = a - x$ at time $t$. **Half life** $t_{1/2}$ is the time for $[A]$ to fall to $a/2$.

---

## 1. Zero order

$$-\frac{d[A]}{dt} = k \quad\Rightarrow\quad \int_a^{[A]} d[A] = -k\int_0^t dt$$

$$[A] = a - kt, \qquad t_{1/2} = \frac{a}{2k}$$

The reaction finishes completely at $t = a/k$. Examples: gas decomposition on a saturated catalyst surface.

---

## 2. First order

$$-\frac{d[A]}{dt} = k[A] \quad\Rightarrow\quad \int_a^{[A]}\frac{d[A]}{[A]} = -k\int_0^t dt$$

$$\ln\frac{[A]}{a} = -kt, \qquad [A] = a e^{-kt}, \qquad k = \frac{2.303}{t}\log\frac{a}{a-x}$$

Half life: put $[A] = a/2$:

$$t_{1/2} = \frac{\ln 2}{k} = \frac{0.693}{k}$$

It does **not** depend on $a$. Radioactive decay is first order.

---

## 3. Second order, one reactant

$$-\frac{d[A]}{dt} = k[A]^2 \quad\Rightarrow\quad \int_a^{[A]}\frac{d[A]}{[A]^2} = -k\int_0^t dt$$

$$\frac{1}{[A]} - \frac1a = kt, \qquad t_{1/2} = \frac{1}{ka}$$

### Second order, two reactants with $a \ne b$

$$kt = \frac{1}{a-b}\ln\frac{b(a-x)}{a(b-x)}$$

Obtained from $dx/dt = k(a-x)(b-x)$ by partial fractions.

---

## 4. Summary

| Order | Integrated form | Straight line plot | Slope | $t_{1/2}$ |
| :---: | :--- | :--- | :---: | :--- |
| 0 | $[A] = a - kt$ | $[A]$ vs $t$ | $-k$ | $a/2k$ |
| 1 | $\ln[A] = \ln a - kt$ | $\ln[A]$ vs $t$ | $-k$ | $0.693/k$ |
| 2 | $1/[A] = 1/a + kt$ | $1/[A]$ vs $t$ | $+k$ | $1/ka$ |

For order $n \ne 1$: $t_{1/2} = \dfrac{2^{n-1} - 1}{(n-1)ka^{n-1}}$.

```plot
y = exp(-0.5*x)
y = 1/(1 + 0.5*x)
y = 1 - 0.5*x
x: 0, 6
y: 0, 1.1
```

(First order: exponential. Second order: slower tail. Zero order: straight line, valid until it reaches zero at $t = 2$.)

---

## 5. Experiment: acid hydrolysis of ethyl acetate

The product is acetic acid, so the acidity of the mixture rises with time.

1. Put dilute HCl (catalyst) in a flask, add a small volume of ethyl acetate, start the clock.
2. At intervals, pipette an aliquot into ice cold water (this stops the reaction) and titrate with standard NaOH using phenolphthalein.
3. Take the **infinity reading** after completing the reaction (warm the rest, then cool).

Titre meanings: $V_0$ is for HCl alone, $V_t$ is HCl plus acid formed so far, $V_\infty$ is HCl plus all the acid. Therefore $a \propto V_\infty - V_0$ and $a - x \propto V_\infty - V_t$:

$$k = \frac{2.303}{t}\log\frac{V_\infty - V_0}{V_\infty - V_t}$$

Constant $k$ (or a straight line of $\log(V_\infty - V_t)$ against $t$, slope $-k/2.303$) confirms pseudo first order.

With sample readings $V_0 = 19.60$ mL, $V_\infty = 39.80$ mL:

```python
import math
import numpy as np

V0, Vinf = 19.60, 39.80
data = [(10, 20.5), (20, 21.3), (30, 22.2), (40, 22.9), (50, 23.7)]   # (min, mL)

for t, Vt in data:
    k = math.log((Vinf - V0) / (Vinf - Vt)) / t
    print(f"t={t:2d} min  Vinf-Vt={Vinf - Vt:5.1f}  k={k:.5f} min^-1")

t = np.array([d[0] for d in data])
y = np.log10([Vinf - d[1] for d in data])
slope = np.polyfit(t, y, 1)[0]
print(f"k from graph = {-2.303 * slope:.5f} min^-1")
```

```text
t=10 min  Vinf-Vt= 19.3  k=0.00456 min^-1
t=20 min  Vinf-Vt= 18.5  k=0.00440 min^-1
t=30 min  Vinf-Vt= 17.6  k=0.00459 min^-1
t=40 min  Vinf-Vt= 16.9  k=0.00446 min^-1
t=50 min  Vinf-Vt= 16.1  k=0.00454 min^-1
k from graph = 0.00453 min^-1
```

---

## 6. Worked examples

### Example 1: first order timings

$t_{1/2} = 20$ min. Find $k$, and the time for 90% and 99.9% completion.

- $k = 0.693/20 = 0.03466$ min$^{-1}$
- 90%: $t = \ln 10/k = 66.4$ min
- 99.9%: $t = \ln 1000/k = 199.3$ min (about 10 half lives)

### Example 2: percent decomposed

A first order reaction is 25% complete in 30 min.

$$k = \frac{1}{30}\ln\frac{100}{75} = 9.59\times10^{-3}\ \text{min}^{-1}, \qquad t_{1/2} = 72.3\ \text{min}$$

### Example 3: second order

$a = 0.050$ M, $k = 0.11$ L mol$^{-1}$ s$^{-1}$.

- $t_{1/2} = 1/(0.11 \times 0.050) = 182$ s
- 80% reacted ($[A] = 0.010$ M): $t = (1/0.010 - 1/0.050)/0.11 = 727$ s

Reaching 80% takes four times the first half life, because each later half life is longer.

### Example 4: zero order

$a = 0.50$ M, $k = 0.010$ M s$^{-1}$: $t_{1/2} = 25$ s, finished at 50 s.

---

## More numericals

### Example 5: radiocarbon age

$t_{1/2}$ of $^{14}$C is 5730 years, so $k = 1.21\times10^{-4}$ year$^{-1}$.

- 25% of the original activity left: $t = \ln 4/k = 11460$ years.
- 60% left: $t = \ln(1/0.60)/k = 4223$ years.

### Example 6: first order gas reaction followed by pressure

For $A(g) \rightarrow B(g) + C(g)$ at constant volume, let $p_0$ be the initial pressure and $p_t$ the total pressure at time $t$. If $A$ has lost $x$, total $= p_0 + x$, so $x = p_t - p_0$ and the pressure of $A$ left is $2p_0 - p_t$:

$$k = \frac1t\ln\frac{p_0}{2p_0 - p_t}$$

With $p_0 = 100$ torr and $p_t = 125$ torr at 10 min: $k = \frac{1}{10}\ln\frac{100}{75} = 0.0288$ min$^{-1}$.

---

## 7. Common mistakes

- Using $0.693/k$ for a second order reaction.
- Plugging "percent reacted" where "percent remaining" is needed.
- Forgetting the factor 2.303 when switching $\ln$ to $\log_{10}$.
- Forgetting $V_0$ in the hydrolysis formula.

---

## Exam notes

**Memorise**

- Three integrated equations, plots and half lives.
- $k$ from titres for ester hydrolysis.

**Likely questions**

1. *Derive the first order rate equation and its half life.* Separate variables, integrate, set $[A] = a/2$.
2. *Show that the time for 75% completion of a first order reaction is twice $t_{1/2}$.* 25% remains, which is $(1/2)^2$.
3. *A plot of $1/[A]$ against $t$ is linear. Order?* Two; slope is $k$.
4. *Why ice in the hydrolysis experiment?* To quench: it lowers $T$ and dilutes, so the composition does not change during titration.
