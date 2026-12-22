---
title: "Environmental Impact Assessment (EIA)"
summary: "Purpose and principles of EIA, its history in India, project categories under the 2006 notification, the four stages, methods such as checklists and matrices, and limits."
---

# Environmental Impact Assessment (EIA)

**EIA** is the process of predicting and evaluating the environmental, social and health effects of a proposed project **before** a decision is taken, so that harm can be avoided or reduced.

It is a **preventive** tool.

---

## 1. Objectives and benefits

- Identify impacts early, when design can still change.
- Compare alternatives, including **no project**.
- Plan mitigation and monitoring.
- Give affected people a say.
- Help decision makers approve, modify or reject.

## 2. History

| Year | Event |
| :---: | :--- |
| 1969 | US National Environmental Policy Act (NEPA) introduced formal impact statements |
| 1978 to 1979 | India began appraising river valley projects |
| 1994 | EIA Notification (27 January) made environmental clearance mandatory for listed projects |
| 2006 | New EIA Notification (14 September), with categories and state-level authorities |
| 2020 | A draft new notification drew wide comment and was not finalised |

The notification is issued under the **Environment (Protection) Act, 1986**. It has been amended many times.

## 3. Project categories (2006 notification)

| Category | Appraised by | Full EIA |
| :--- | :--- | :--- |
| **A** | MoEFCC, on advice of the Expert Appraisal Committee (EAC) | Yes |
| **B** | SEIAA (State Environment Impact Assessment Authority), on advice of SEAC | Decided by screening |
| **B1** | State | Yes |
| **B2** | State | No EIA report required |

A or B depends on project size and likely impact.

## 4. Four stages of clearance

```mermaid
flowchart LR
    S["1 Screening: only Category B"] --> SC["2 Scoping: Terms of Reference"]
    SC --> PC["3 Public consultation"]
    PC --> AP["4 Appraisal"]
    AP --> DEC["Clearance granted or refused"]
```

| Stage | What happens |
| :--- | :--- |
| Screening | Decides if a B project needs an EIA (B1) or not (B2) |
| Scoping | The expert committee fixes the **Terms of Reference**: what to study |
| Public consultation | **Public hearing** near the site for local people, plus written comments from others |
| Appraisal | Committee examines the final EIA, hearing record and responses, then recommends |

Some project types are exempt from public hearing.

### Full EIA work cycle

```mermaid
flowchart TB
    A["Project proposal"] --> B["Baseline data: air, water, soil, ecology, people"]
    B --> C["Impact prediction"]
    C --> D["Evaluate significance and alternatives"]
    D --> E["Environmental Management Plan"]
    E --> F["Report, hearing, decision"]
    F --> G["Monitoring and compliance"]
```

**Environmental Management Plan (EMP):** the mitigation measures, who does them, cost, schedule and monitoring.

**Mitigation hierarchy:** avoid, then minimise, then restore, then offset.

**Related:** **SEA** (strategic environmental assessment) applies to policies and plans; **SIA** looks at social impacts; **life cycle assessment** studies a product from cradle to grave.

## 5. Methods of impact identification

| Method | Idea | Strength | Weakness |
| :--- | :--- | :--- | :--- |
| Ad hoc | Expert opinion | Fast | Subjective |
| Checklist | List of possible impacts | Simple | Misses links |
| Matrix (Leopold, 1971) | Activities against environmental factors | Shows cause and effect | Secondary impacts hidden |
| Network | Chains of impacts | Shows indirect effects | Gets complex |
| Overlay (GIS) | Map layers stacked | Spatial | Data needed |

## 6. Limitations

- Baseline data may be weak or collected for one season.
- Consultants are paid by the project proponent.
- Public hearings may be poorly informed.
- Cumulative impacts of many projects are often missed.
- Weak monitoring after clearance.

---

## 7. Worked examples

### Example 1: Leopold-style matrix for a highway

Each cell is magnitude (−5 to +5) times importance (1 to 5). Scores are illustrative.

```python
factors = {"air quality": 4, "water bodies": 5, "forest and wildlife": 5, "local jobs": 3}
activities = {"clearing":     [-2, -2, -4, 1],
              "construction": [-3, -2, -2, 4],
              "operation":    [-3, -1, -3, 3]}
weights = list(factors.values())
total = [0] * len(weights)
for name, mags in activities.items():
    scores = [m * w for m, w in zip(mags, weights)]
    total = [t + s for t, s in zip(total, scores)]
    print(f"{name:13s} {scores}  sum = {sum(scores)}")
for f, t in zip(factors, total):
    print(f"{f:20s} {t:4d}")
print("Net score:", sum(total))
```

```text
clearing      [-8, -10, -20, 3]  sum = -35
construction  [-12, -10, -10, 12]  sum = -20
operation     [-12, -5, -15, 9]  sum = -23
air quality           -32
water bodies          -25
forest and wildlife   -45
local jobs             24
Net score: -78
```

Forest and wildlife has the most negative total, so it gets priority for mitigation: realign away from forest, add underpasses.

### Example 2: EMP rows for a factory

| Impact | Mitigation | Monitoring |
| :--- | :--- | :--- |
| Stack dust | Bag filter | Continuous stack monitor |
| Effluent | ETP, reuse | BOD, COD daily |
| Noise | Enclosures | Quarterly dB(A) at boundary |
| Water draw | Rainwater harvesting | Meter readings |

### Example 3: Which stage?

| Activity | Stage |
| :--- | :--- |
| Villagers object to groundwater use | Public consultation |
| Committee asks for a two-season bird survey | Scoping |
| Deciding a small B project needs no EIA report | Screening |
| Committee recommends clearance with conditions | Appraisal |

---

## Common mistakes

- Saying EIA is done after construction.
- Putting public consultation before scoping.
- Saying B2 needs a full EIA.
- Treating the EMP as the whole EIA.

## Exam notes

**Memorise**

- Definition; NEPA 1969; India 1994 and 2006.
- Categories A, B1, B2.
- Screening, scoping, public consultation, appraisal.
- Checklist, matrix, network, overlay.

**Likely questions**

1. *What is EIA?* Prediction and evaluation of a project's impacts before approval.
2. *Under which Act is India's EIA notification issued?* Environment (Protection) Act, 1986.
3. *What is scoping?* Fixing the Terms of Reference.
4. *Who appraises Category A?* The Centre (MoEFCC) with the EAC.
5. *What is an EMP?* The plan to mitigate and monitor impacts.
