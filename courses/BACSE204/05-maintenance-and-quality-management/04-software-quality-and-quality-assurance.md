---
title: "Software Quality and Software Quality Assurance"
summary: "Quality views and models, the cost of quality, elements of SQA and statistical SQA with Six Sigma."
---

# Software Quality and Software Quality Assurance

## The idea in plain language

**Quality** means the software does what users need, does it reliably, and can be maintained. **SQA** is the set of planned activities that make quality likely rather than lucky.

**Definition:** software quality comes from a sound process that yields a useful product with measurable value for both its makers and its users.

## Views of quality

**Garvin's dimensions:** performance, features, reliability, conformance, durability, serviceability, aesthetics, perception.

**McCall's factors** in three groups:

| Product operation | Product revision | Product transition |
|---|---|---|
| Correctness, reliability, efficiency, integrity, usability | Maintainability, flexibility, testability | Portability, reusability, interoperability |

**ISO/IEC 25010 (2011 edition):** functional suitability, performance efficiency, compatibility, usability, reliability, security, maintainability, portability. The 2023 edition revises this list (it adds safety and renames some characteristics), so state which you use.

## Cost of quality

| Cost | Examples |
|---|---|
| Prevention | Planning, training, reviews process |
| Appraisal | Inspections, testing |
| Internal failure | Rework before release |
| External failure | Complaints, recalls, help desk, reputation |

Spending on prevention and appraisal usually reduces the much larger failure costs.

Also think of **good enough** software, **risk** and **liability**: a quality decision has legal and business consequences.

## Elements of SQA

- Standards (IEEE, ISO)
- Reviews and audits
- Testing
- Error and defect collection and analysis
- Change management
- Education
- Vendor management
- Security management
- Safety
- Risk management

### SQA tasks and goals

The SQA group prepares the SQA plan, reviews activities for compliance, audits products, records deviations and reports to management.

| Goal | Sample metric |
|---|---|
| Requirements quality | Ambiguous requirements count |
| Design quality | Architecture review issues |
| Code quality | Complexity, standard violations |
| Quality control effectiveness | DRE |

**SQA plan** (IEEE style) contents: purpose, references, management, documentation, standards, reviews, tests, problem reporting, tools, records and risk.

## Statistical SQA

1. Collect and categorise errors and defects.
2. Trace each to a cause.
3. Use **Pareto**: fix the vital few causes (often about 20 percent cause about 80 percent).
4. Correct the process.

### Worked example 1: Pareto analysis

```python
# cause: (serious, moderate, minor) defect counts
causes = {
    "Vague or wrong specification": (22, 48, 60),
    "Misread customer need":        (10, 40, 50),
    "Data representation error":    (14, 30, 26),
    "Incomplete testing":           (8, 22, 30),
    "Interface mismatch":           (6, 12, 22),
    "Logic design error":           (9, 8, 13),
    "Standards violation":          (0, 8, 12),
    "Other":                        (5, 15, 20),
}
total = sum(sum(v) for v in causes.values())
running = 0
print(f"{'cause':30s}{'count':>6s}{'%':>7s}{'cum %':>8s}")
for name, v in sorted(causes.items(), key=lambda kv: -sum(kv[1])):
    running += sum(v)
    print(f"{name:30s}{sum(v):6d}{100 * sum(v) / total:7.1f}{100 * running / total:8.1f}")
print("total", total)
```

Output:

```text
cause                          count      %   cum %
Vague or wrong specification     130   26.5    26.5
Misread customer need            100   20.4    46.9
Data representation error         70   14.3    61.2
Incomplete testing                60   12.2    73.5
Interface mismatch                40    8.2    81.6
Other                             40    8.2    89.8
Logic design error                30    6.1    95.9
Standards violation               20    4.1   100.0
total 490
```

The top two causes account for 46.9 percent. Start with vague specification and misread customer need: better elicitation and reviews.

### Error index

$$PI_i = w_s\frac{S_i}{E_i} + w_m\frac{M_i}{E_i} + w_t\frac{T_i}{E_i} \qquad EI = \frac{\sum i \cdot PI_i}{PS}$$

$w_s = 10$, $w_m = 3$, $w_t = 1$ are weights for serious, moderate and minor errors; $E_i$ errors in phase $i$; $PS$ product size. Later phases get more weight.

```python
def error_index(phases, size_kloc):
    total = 0
    for i, (name, E, S, M, T) in enumerate(phases, 1):
        pi = 10 * S / E + 3 * M / E + 1 * T / E
        total += i * pi
        print(f"{i} {name:12s} PI = {pi:.2f}   i*PI = {i * pi:.2f}")
    print(f"sum(i*PI) = {total:.2f}   EI = {total / size_kloc:.3f}")

phases = [("Requirements", 20, 2, 8, 10), ("Design", 50, 5, 15, 30),
          ("Coding", 80, 4, 26, 50), ("Testing", 30, 3, 12, 15)]
error_index(phases, 40)
```

Output:

```text
1 Requirements PI = 2.70   i*PI = 2.70
2 Design       PI = 2.50   i*PI = 5.00
3 Coding       PI = 2.10   i*PI = 6.30
4 Testing      PI = 2.70   i*PI = 10.80
sum(i*PI) = 24.80   EI = 0.620
```

## Six Sigma

A data driven method aiming at about 3.4 defects per million opportunities (with the customary 1.5 sigma shift).

- **DMAIC** (existing process): define, measure, analyse, improve, control.
- **DMADV** (new process): define, measure, analyse, design, verify.

### Worked example 2: DPMO

45 defects in 500 modules, 20 opportunities each:

$$DPMO = \frac{45}{500 \times 20} \times 10^6 = 4500$$

With the 1.5 shift this is about 4.1 sigma.

## Quality control versus assurance

| QC | QA |
|---|---|
| Find defects in products | Improve the process so defects are prevented |
| Reactive | Proactive |
| Testing, inspection | Audits, standards, training |

## Common mistakes

- Treating testing as the whole of SQA.
- Mixing up quality control and assurance.
- Confusing McCall groups.
- Quoting Six Sigma without the 1.5 shift.

## Exam notes

**Memorise**

- [ ] McCall groups, ISO 25010 list, four costs of quality
- [ ] SQA elements
- [ ] Error index weights 10, 3, 1; DMAIC

**Likely questions**

1. **List SQA elements.**
   Standards, reviews, audits, testing, defect analysis, change, education, vendor, security, safety, risk.
2. **What are costs of quality?**
   Prevention, appraisal, internal failure, external failure.
3. **What is statistical SQA?**
   Using defect data by cause to fix the most important sources.
4. **What does DMAIC stand for?**
   Define, measure, analyse, improve, control.
