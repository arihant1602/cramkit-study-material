---
title: "Genetically Modified Crops"
summary: "How crops are genetically modified, major examples, benefits and risks, effect on biodiversity, and regulation in India and internationally."
---

# Genetically Modified Crops

A **genetically modified (GM) crop** is a plant whose DNA has been changed using genetic engineering, often by inserting a gene from another organism (a **transgene**).

| Method | Foreign DNA added? | Time and precision |
| :--- | :--- | :--- |
| Conventional breeding | No, mixes genes of related plants | Many generations |
| Transgenic (GM) | Usually yes | Faster, specific genes |
| Genome editing (CRISPR-Cas9) | Not necessarily | Changes chosen sites in the plant's own DNA |

---

## 1. How a transgenic crop is made

```mermaid
flowchart LR
    A["Find useful gene"] --> B["Put it in a vector"]
    B --> C["Transfer into plant cells"]
    C --> D["Select transformed cells"]
    D --> E["Regenerate plants by tissue culture"]
    E --> F["Biosafety and field trials"]
    F --> G["Regulatory approval"]
```

- **Agrobacterium tumefaciens:** a soil bacterium that naturally moves DNA (from its Ti plasmid) into plants. It is the common vector.
- **Gene gun (biolistics):** DNA-coated metal particles are shot into cells.

## 2. Main examples

| Crop | Added trait | Note |
| :--- | :--- | :--- |
| Bt cotton | *cry* gene from *Bacillus thuringiensis*; makes a protein toxic to certain insects such as bollworms | Approved in India in **2002**; still India's only approved GM food or fibre crop for commercial cultivation |
| Bt brinjal | Resists fruit and shoot borer | India placed a **moratorium in 2010**; grown in Bangladesh |
| GM mustard (DMH-11) | *barnase-barstar* system for hybrid seed, plus herbicide tolerance marker | Environmental release approved in 2022; still under Supreme Court challenge |
| Herbicide-tolerant soybean and maize | Survive glyphosate | Widely grown in the Americas |
| Golden rice | Produces beta-carotene (vitamin A precursor) | Approval has faced legal reversal in the Philippines |
| Flavr Savr tomato | Delayed softening | First GM food sold, USA, 1994 |

In **2025** India announced two **genome-edited** rice varieties (DRR Dhan 100 Kamala and Pusa DST Rice 1). These are edited, not transgenic.

## 3. Benefits and risks

| Benefits | Risks and concerns |
| :--- | :--- |
| Less spraying of some insecticides | Pests evolve resistance (pink bollworm in India) |
| Higher yield where pests are limiting | Herbicide use may rise with tolerant crops; "superweeds" |
| Nutrition enhancement | Possible allergens, so each event needs testing |
| Stress tolerance (drought, salt) | Gene flow to wild relatives |
| Longer shelf life | Effects on non-target organisms |
| Vaccines or useful compounds in plants | Seed costs and dependence on companies |

Major scientific bodies report no confirmed evidence that **approved** GM foods are less safe to eat than conventional ones. Environmental and social effects are judged case by case.

## 4. GM crops and biodiversity

- Wide planting of a few varieties reduces **genetic diversity**.
- Gene flow can contaminate local or organic varieties. This matters for India as a centre of diversity of brinjal.
- Broad herbicide spraying removes wild plants that insects need.
- On the other side, higher yield may spare forest from being cleared.

**Refuge strategy:** plant a strip of non-Bt plants so some susceptible insects survive and mate with resistant ones, slowing the spread of resistance.

## 5. Regulation

| Body or rule | Role |
| :--- | :--- |
| Rules of 1989 under the Environment (Protection) Act | Control of hazardous microorganisms and GM organisms |
| **GEAC** (Genetic Engineering Appraisal Committee), MoEFCC | Appraises environmental release |
| RCGM (Department of Biotechnology) | Reviews research and confined trials |
| Cartagena Protocol on Biosafety (2000, in force 2003) | Transboundary movement of living modified organisms; precautionary approach |
| FSSAI | Food safety |

---

## 6. Worked examples

### Example 1: Why does a refuge work?

Let resistance be a recessive gene $r$ with frequency $q$. Only $rr$ insects survive on Bt plants. Compare no refuge with a 20% refuge, assuming random mating and no other effects.

```python
def generations(refuge, q=0.01, target=0.5):
    g = 0
    while q < target:
        p = 1 - q
        rr, rs, ss = q * q, 2 * p * q, p * p
        w_rr, w_other = 1.0, refuge      # survival: susceptible survive only in refuge
        mean = rr * w_rr + (rs + ss) * w_other
        q = (rr * w_rr + 0.5 * rs * w_other) / mean
        g += 1
    return g

for ref in (0.0, 0.05, 0.20):
    print(f"refuge {ref:4.0%}: resistance allele reaches 50% after {generations(ref)} generations")
```

```text
refuge   0%: resistance allele reaches 50% after 1 generations
refuge   5%: resistance allele reaches 50% after 9 generations
refuge  20%: resistance allele reaches 50% after 30 generations
```

With no refuge, only resistant insects survive, so resistance fixes at once. A bigger refuge delays it. This is a simplified model.

### Example 2: Cost-benefit for a farmer (invented figures)

| Item | Non-Bt | Bt |
| :--- | ---: | ---: |
| Seed cost (Rs) | 1,000 | 2,000 |
| Pesticide (Rs) | 4,000 | 1,500 |
| Yield (quintal) | 6 | 8 |
| Price per quintal (Rs) | 6,000 | 6,000 |
| Return minus these costs (Rs) | 31,000 | 44,500 |

Check: $6 \times 6000 - 5000 = 31000$ and $8 \times 6000 - 3500 = 44500$. The advantage disappears if pests become resistant or rain fails.

### Example 3: Evaluate a proposal

"Introduce herbicide-tolerant crop X." Questions to ask: Are wild relatives nearby? Will herbicide use rise? Is it tested for allergens? Who owns the seed? Can effects be monitored and reversed?

---

## Common mistakes

- Saying all GM crops resist insects. Traits differ.
- Saying Bt toxin kills all insects. Cry proteins are specific to certain groups.
- Treating genome editing and transgenics as identical.
- Claiming GM brinjal is grown commercially in India. It is not approved.

## Exam notes

**Memorise**

- Definition, Agrobacterium, gene gun.
- Bt = *Bacillus thuringiensis*; Bt cotton, India, 2002.
- GEAC and Cartagena Protocol.
- Two benefits and two risks, plus the refuge idea.

**Likely questions**

1. *What is Bt cotton?* Cotton carrying a *cry* gene that makes it toxic to bollworms.
2. *Which body appraises GM crops in India?* GEAC under MoEFCC.
3. *One risk to biodiversity?* Gene flow to wild relatives or loss of local varieties.
4. *Why plant a refuge?* To delay insect resistance.
5. *What is golden rice?* Rice engineered to produce beta-carotene.
