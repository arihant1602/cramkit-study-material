---
title: "Intrinsic and Extrinsic Semiconductors"
summary: "Carriers in pure silicon, n type and p type doping, carrier concentration and conductivity calculations, p-n junction and zinc oxide."
---

# Intrinsic and Extrinsic Semiconductors

## 1. Intrinsic semiconductor

A **very pure** semiconductor. Silicon has 4 valence electrons and forms 4 covalent bonds in the diamond structure.

- At 0 K all bonds are intact: no conduction.
- Heat or light breaks a bond: an electron goes to the CB and leaves a **hole** (a positive vacancy in the VB). Both carry current.
- Electrons and holes are created in pairs:

$$n = p = n_i$$

$$n_i \propto T^{3/2}e^{-E_g/2k_BT}$$

For Si at 300 K, $n_i$ is about $1.0\times10^{10}$ cm$^{-3}$ (older books use $1.5\times10^{10}$; these notes use the latter), against $5\times10^{22}$ atoms cm$^{-3}$.

$$\sigma_i = en_i(\mu_n + \mu_p)$$

| Material | $E_g$ (eV, 300 K) | Gap type |
| :--- | :---: | :--- |
| Ge | 0.66 | indirect |
| Si | 1.12 | indirect |
| GaAs | 1.42 | direct |
| ZnO | 3.37 | direct |

---

## 2. Extrinsic semiconductor

**Doping** adds a tiny, controlled amount of impurity to raise conductivity.

| | n-type | p-type |
| :--- | :--- | :--- |
| Dopant group | 15: P, As, Sb | 13: B, Al, Ga, In |
| Dopant role | donor: 4 electrons bond, 5th is free | acceptor: one bond is missing an electron |
| New level | donor level just **below CB** | acceptor level just **above VB** |
| Majority carrier | electrons | holes |
| Minority carrier | holes | electrons |
| Fermi level | moves towards CB | moves towards VB |

```text
     n-type                     p-type
  ===== CB =====             ===== CB =====
  - - - - - - -  donor
                             - - - - - - -  acceptor
  ##### VB #####             ##### VB #####
```

The crystal as a whole stays **electrically neutral**: dopant ions balance the mobile charges.

### Mass action law

At thermal equilibrium:

$$np = n_i^2$$

With donors $N_D \gg n_i$: $n \approx N_D$ and $p = n_i^2/N_D$.

### Temperature behaviour of a doped sample

1. **Freeze out** (very low $T$): dopants not ionised.
2. **Extrinsic** range: all ionised, carrier number nearly constant.
3. **Intrinsic** range (high $T$): thermally generated pairs dominate.

---

## 3. p-n junction

Joining p and n regions gives a depletion layer and a built-in field. It conducts easily in **forward bias** (p positive) and hardly at all in **reverse bias**. This is the basis of diodes, LEDs, transistors and solar cells.

---

## 4. A compound semiconductor: ZnO

ZnO is naturally **n-type** (oxygen vacancies and zinc interstitials), with a wide direct gap of 3.37 eV (absorbs UV). Used in sunscreens, photocatalysis, transparent electrodes, gas sensors and varistors.

**Preparation (precipitation and calcination):**

$$\text{Zn(NO}_3)_2 + 2\text{NaOH} \rightarrow \text{Zn(OH)}_2 + 2\text{NaNO}_3$$

$$\text{Zn(OH)}_2 \xrightarrow{\text{heat}} \text{ZnO} + \text{H}_2\text{O}$$

Wash, dry and calcine. **Characterise** by powder XRD (hexagonal wurtzite peaks, crystallite size) and UV-Vis (absorption edge near 370 nm, band gap from a Tauc plot).

---

## 5. Worked examples

### Example 1: intrinsic silicon

$n_i = 1.5\times10^{10}$ cm$^{-3}$, $\mu_n = 1350$, $\mu_p = 480$ cm$^2$V$^{-1}$s$^{-1}$.

$$\sigma = (1.602\times10^{-19})(1.5\times10^{10})(1830) = 4.40\times10^{-6}\ \text{S cm}^{-1}$$

$$\rho = 2.27\times10^{5}\ \Omega\,\text{cm}$$

### Example 2: phosphorus doped silicon

$N_D = 10^{16}$ cm$^{-3}$ (only 2 atoms in $10^7$):

- $n = 10^{16}$, $p = n_i^2/N_D = 2.25\times10^{4}$ cm$^{-3}$
- $\sigma = eN_D\mu_n = 2.16$ S cm$^{-1}$, $\rho = 0.46\ \Omega\,$cm
- about $4.9\times10^{5}$ times more conductive than pure Si

(Mobility actually drops somewhat at higher doping; that is ignored here.)

### Example 3: boron doped silicon

$N_A = 10^{16}$: $\sigma = eN_A\mu_p = 0.77$ S cm$^{-1}$, $\rho = 1.30\ \Omega\,$cm. Lower than n-type because holes are less mobile.

### Example 4: heating intrinsic material

From 300 K to 310 K, $n_i \propto T^{3/2}e^{-E_g/2k_BT}$ with $E_g = 1.12$ eV:

$$\frac{n_i(310)}{n_i(300)} = \left(\frac{310}{300}\right)^{3/2}\exp\left[\frac{E_g}{2k_B}\left(\frac1{300}-\frac1{310}\right)\right] = 2.1$$

Carriers about double for 10 K, so resistivity roughly halves. A plot of $\ln\sigma$ against $1/T$ has slope about $-E_g/2k_B$.

---

## Band gap and compensation

### Example 5: band gap from two conductivities

An intrinsic sample conducts 10 times better at 340 K than at 300 K. Ignoring the weak power of $T$, $\sigma \propto e^{-E_g/2k_BT}$:

$$E_g = \frac{2k_B\ln 10}{1/300 - 1/340} = 1.01\ \text{eV} \qquad (k_B = 8.617\times10^{-5}\ \text{eV K}^{-1})$$

### Example 6: both dopants present

$N_D = 5\times10^{16}$, $N_A = 2\times10^{16}$ cm$^{-3}$. Acceptors capture some donor electrons (**compensation**):

$$n \approx N_D - N_A = 3\times10^{16}, \qquad p = \frac{n_i^2}{n} = 7.5\times10^{3}\ \text{cm}^{-3}$$

The sample is n-type.

### Direct and indirect gaps

| Direct (GaAs, ZnO) | Indirect (Si, Ge) |
| :--- | :--- |
| electron and hole meet at the same crystal momentum | a phonon is also needed |
| emit light well: LEDs, lasers | emit light poorly |
| absorb strongly, thin films are enough | need thick absorbers |

---

## 6. Common mistakes

- Saying n-type silicon is negatively charged.
- Putting the donor level near the valence band.
- Forgetting that both electrons **and** holes conduct in intrinsic material.
- Using $E_g/k_BT$ instead of $E_g/2k_BT$.

---

## Exam notes

**Memorise**

- $n = p = n_i$, $np = n_i^2$, $\sigma = e(n\mu_n + p\mu_p)$.
- Dopant groups, donor and acceptor levels, the comparison table.
- Si $E_g = 1.12$ eV, Ge 0.66 eV.

**Likely questions**

1. *Why dope silicon?* To raise and control conductivity and to make p-n junctions.
2. *Which dopant gives p-type Si: B or P?* B.
3. *Why is Si preferred to Ge?* Larger gap (less leakage when warm), stable oxide $\text{SiO}_2$, abundance.
4. *$N_D = 10^{17}$, $n_i = 10^{10}$: hole density?* $10^{3}$ cm$^{-3}$.
