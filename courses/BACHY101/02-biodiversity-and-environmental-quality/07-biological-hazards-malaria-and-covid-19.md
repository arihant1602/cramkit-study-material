---
title: "Biological Hazards: Malaria and COVID-19"
summary: "Cause, transmission, life cycle, symptoms, control and environmental links of malaria and COVID-19, with simple epidemic calculations."
---

# Biological Hazards: Malaria and COVID-19

A **biological hazard** is a living organism, or a product of one, that harms health: viruses, bacteria, protozoa, fungi, toxins.

---

## 1. Malaria

### Agent and vector

- **Agent:** protozoan parasite *Plasmodium*. Five species commonly infect humans: *P. falciparum* (most deadly), *P. vivax* (common in India, can relapse), *P. malariae*, *P. ovale*, *P. knowlesi*.
- **Vector:** female *Anopheles* mosquito (in India, for example *An. culicifacies* and *An. stephensi*).
- **History:** Ronald Ross showed mosquito transmission in 1897 in India; Laveran had found the parasite in 1880.

### Life cycle

```mermaid
flowchart LR
    A["Mosquito bite injects sporozoites"] --> B["Liver cells: multiply to merozoites"]
    B --> C["Red blood cells: cycles of multiplication and bursting"]
    C --> D["Some form gametocytes"]
    D --> E["Mosquito takes them in a blood meal"]
    E --> F["Fertilisation and sporozoites in mosquito"]
    F --> A
```

- Humans are the **intermediate host**; the mosquito is the **definitive host** (sexual stage).
- Fever comes in cycles when red cells burst together.
- *P. vivax* and *P. ovale* leave dormant **hypnozoites** in the liver, causing relapse.

### Symptoms, diagnosis, treatment

| Item | Detail |
| :--- | :--- |
| Symptoms | Fever with chills and sweating, headache, anaemia, enlarged spleen; severe cases affect brain and kidneys |
| Diagnosis | Blood smear microscopy, rapid diagnostic test (RDT) |
| Treatment | *Falciparum*: artemisinin-based combination therapy (ACT). *Vivax*: chloroquine plus primaquine to clear the liver stage |
| Caution | Primaquine is avoided in pregnancy and needs care in G6PD deficiency |
| Vaccines | RTS,S (recommended by WHO in 2021) and R21 (2023), for children in areas with *falciparum* transmission |

### Environmental causes and control

| Cause | Control |
| :--- | :--- |
| Stagnant water, poor drainage | Remove breeding sites, drain, cover tanks |
| Construction pits, irrigation canals | Manage water use |
| Warm humid climate, heavy rain | Climate-based early warning |
| Open housing | Screens, long-lasting insecticidal nets (LLINs) |
| Mosquito resistance to insecticide | Rotate chemicals, integrated vector management |

Other tools: indoor residual spraying, larvivorous fish (*Gambusia*), larvicides.

### Figures and targets

- WHO World Malaria Report 2026: about **287 million cases and 634,000 deaths in 2025**; most deaths were in Africa and most were children under five.
- India aims for zero indigenous cases by **2027** and elimination by **2030**.

## 2. COVID-19

### Agent and spread

- **Agent:** **SARS-CoV-2**, an enveloped, single-stranded RNA coronavirus. It enters cells using the **spike protein** which binds the **ACE2** receptor.
- **First reported:** Wuhan, China, December 2019. WHO declared a Public Health Emergency of International Concern on 30 January 2020, called it a pandemic on 11 March 2020, and ended the emergency on **5 May 2023**.
- **Spread:** respiratory droplets and aerosols, close contact, contaminated surfaces to a lesser degree.
- **Zoonosis:** an infection that passes from animals to humans. The exact origin of SARS-CoV-2 is still not settled.

### Symptoms and control

| Item | Detail |
| :--- | :--- |
| Symptoms | Fever, cough, tiredness, loss of taste or smell, breathlessness in severe cases |
| Higher risk | Elderly, and people with diabetes, heart or lung disease |
| Diagnosis | RT-PCR, rapid antigen test |
| Prevention | Vaccination, masks, ventilation, hand hygiene, distancing, test-trace-isolate |
| Vaccines in India | Covishield and Covaxin, from January 2021 |
| Variants | Alpha, Beta, Gamma, Delta, Omicron |

### Toll

About 7 million deaths were officially reported worldwide. WHO estimated **14.9 million excess deaths in 2020 and 2021**, much higher than confirmed counts for those two years.

### Environmental links

- Habitat destruction and wildlife trade raise the chance of spillover.
- Lockdowns briefly cleaned air and cut emissions, then they rebounded.
- Waste from masks, gloves and test kits increased biomedical and plastic waste.
- **Wastewater surveillance** detects outbreaks early.
- **One Health:** human, animal and environmental health are linked.

---

## 3. Compare

| Feature | Malaria | COVID-19 |
| :--- | :--- | :--- |
| Agent | Protozoan | Virus |
| Spread | Mosquito vector | Person to person, airborne |
| Treatment | Antimalarial drugs | Mostly supportive; antivirals for some patients |
| Main environmental control | Water and vector management | Ventilation, hygiene, surveillance |

---

## 4. Worked examples

### Example 1: Basic reproduction number and herd immunity

$R_0$ is the average number of new cases caused by one case in a fully susceptible population. If $R_0 > 1$, the disease spreads. Under a simple model the immune share needed to stop spread is

$$p_c = 1 - \frac{1}{R_0}$$

```python
for R0 in (1.5, 2.5, 5, 12):
    print(f"R0 = {R0:4}: herd immunity threshold = {1 - 1 / R0:.0%}")
```

```text
R0 =  1.5: herd immunity threshold = 33%
R0 =  2.5: herd immunity threshold = 60%
R0 =    5: herd immunity threshold = 80%
R0 =   12: herd immunity threshold = 92%
```

The values of $R_0$ are chosen for practice. Real values differ by variant and setting, and immunity also wanes.

### Example 2: A simple SIR epidemic

People are **S**usceptible, **I**nfected or **R**ecovered. $\beta$ is the transmission rate, $\gamma$ the recovery rate, and $R_0 = \beta/\gamma$.

```python
def epidemic(beta, gamma=0.2, N=10000, I=10):
    S, R, peak, day_peak = N - I, 0, I, 0
    for day in range(1, 1001):
        new = beta * S * I / N
        rec = gamma * I
        S, I, R = S - new, I + new - rec, R + rec
        if I > peak:
            peak, day_peak = I, day
    print(f"beta={beta}: R0={beta/gamma:.1f} peak={peak:.0f} on day {day_peak}, ever infected={R + I:.0f}")

epidemic(0.5)
epidemic(0.3)
```

```text
beta=0.5: R0=2.5 peak=2495 on day 27, ever infected=9061
beta=0.3: R0=1.5 peak=655 on day 59, ever infected=5903
```

Cutting transmission (masks, ventilation, isolation) lowers the peak and delays it: "flattening the curve".

### Example 3: Case fatality ratio

A district records 10,000 confirmed cases and 150 deaths. $CFR = 150/10000 = 1.5\%$. The true infection fatality ratio is lower if many infections were never tested.

---

## Common mistakes

- Saying malaria is caused by a virus or bacterium.
- Saying male mosquitoes spread malaria. Only females bite for blood.
- Confusing *Anopheles* with *Aedes* (dengue, chikungunya, Zika).
- Calling SARS-CoV-2 the disease. The virus is SARS-CoV-2, the disease is COVID-19.
- Treating antibiotics as a cure for viral infection.

## Exam notes

**Memorise**

- *Plasmodium*, female *Anopheles*, sporozoite, liver, red cells, gametocyte.
- ACT; chloroquine plus primaquine for vivax.
- SARS-CoV-2, ACE2, RT-PCR; pandemic declared 11 March 2020.
- $p_c = 1 - 1/R_0$.

**Likely questions**

1. *Infective stage of malaria for humans?* Sporozoite.
2. *Why does vivax relapse?* Hypnozoites in the liver.
3. *Three environmental measures against malaria?* Drain water, nets, indoor spraying.
4. *What is a zoonotic disease?* One that passes from animals to humans.
5. *What is One Health?* Managing human, animal and environmental health together.
