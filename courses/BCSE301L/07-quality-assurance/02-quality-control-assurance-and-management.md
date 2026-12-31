---
title: "Quality Control, Quality Assurance and Quality Management"
summary: "What quality means, quality factors, QA against QC, and methods of managing quality."
---

# Quality Control, Quality Assurance and Quality Management

## The idea in plain language

**Quality** is conformance to requirements and fitness for use. Software can be functionally correct yet slow, insecure or unmaintainable, so it is **correct but not of good quality**.

Example: a library borrowing system that records loans correctly but fails when 300 students log in at once is correct but not **reliable**; if only its author can change it, it is not maintainable.

## QA, QC and QM

| | Quality assurance | Quality control |
|---|---|---|
| Focus | Process | Product |
| Aim | Prevent defects | Detect and fix |
| When | Throughout | After a product exists |
| Activities | Standards, audits, training | Testing, reviews of products |
| Who | QA group | Testers, developers |

**Quality management** includes **quality planning** (what standards and goals), **assurance** and **control**, plus improvement.

**SQA activities:** prepare an SQA plan, join reviews, audit work products, ensure deviations are documented and tracked, report to management.

## Quality factors

### McCall (three views)

| Operation | Revision | Transition |
|---|---|---|
| Correctness, reliability, efficiency, integrity, usability | Maintainability, flexibility, testability | Portability, reusability, interoperability |

### ISO/IEC 25010

Functional suitability, performance efficiency, compatibility, usability (renamed interaction capability in the 2023 edition), reliability, security, maintainability, portability (2023 adds safety and renames portability to flexibility). The older **ISO 9126** listed six: functionality, reliability, usability, efficiency, maintainability, portability.

### Garvin's dimensions

Performance, features, reliability, conformance, durability, serviceability, aesthetics, perception.

## Methods of quality management

Reviews and inspections, testing, **statistical SQA**, audits, standards, metrics, **PDCA** cycle (plan, do, check, act), root cause analysis (fishbone, 5 whys), **Pareto** analysis.

### Statistical SQA worked example

| Cause | Defects | Cumulative % |
|---|---|---|
| Unclear requirements | 40 | 40 |
| Design logic | 25 | 65 |
| Coding standard | 15 | 80 |
| Data handling | 12 | 92 |
| Other | 8 | 100 |

The first three causes give 80 percent of 100 defects; fix requirements first (**Pareto rule**: most defects come from few causes).

## Error index (idea)

Weight serious defects more than moderate and minor ones so improvement is measured by severity, not count.

## Elements of software quality assurance

Standards, reviews and audits, testing, error collection and analysis, change management, education, vendor management, security management, safety and risk management.

## The SQA plan

| Section | Content |
|---|---|
| Purpose and scope | Which products and phases |
| Standards | Coding and documentation rules |
| Reviews and audits | What, when, who |
| Problem reporting | How defects are tracked |
| Tools and records | What is kept |

## Worked example: cost of a late fix

If fixing a requirement error costs 1 unit in requirements, 5 in coding and 50 after release (illustrative relative costs), then catching 10 such errors in review costs 10 units against 500 units after release. This is why quality assurance acts early.

## Common mistakes

- Swapping QA and QC.
- Treating testing as all of QA.
- Quoting factors with no explanation.

## Exam notes

**Memorise**

- [ ] QA against QC table
- [ ] McCall's three views
- [ ] PDCA

**Likely questions**

1. **Is code review QA or QC?**
   Commonly treated as QC (examines a product); running the review process is QA.
2. **Which prevents defects?**
   QA.
3. **What is Pareto analysis?**
   Ranking causes to fix the vital few.
