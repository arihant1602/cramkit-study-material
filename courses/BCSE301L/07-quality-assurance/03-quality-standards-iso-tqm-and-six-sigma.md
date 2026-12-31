---
title: "Quality Standards: ISO 9000, TQM and Six Sigma"
summary: "ISO 9001 principles and certification, total quality management and Six Sigma with DPMO."
---

# Quality Standards: ISO 9000, TQM and Six Sigma

## The idea in plain language

Standards give an agreed yardstick. ISO certifies a quality **system**, TQM is a company wide **philosophy**, Six Sigma is a data driven **method**.

## ISO 9000 family

- **ISO 9000**: concepts and vocabulary.
- **ISO 9001**: requirements for a quality management system (the certifiable one).
- **ISO/IEC 90003**: guidance for applying ISO 9001 to software.

**Seven principles:** customer focus, leadership, engagement of people, process approach, improvement, evidence based decision making, relationship management.

**Certification:** write a quality manual and procedures, follow them, internal audit, external audit by an accredited body, periodic surveillance. It certifies the process is defined and followed, not that the product is good.

## Total Quality Management (TQM)

Everyone is responsible; focus on the customer; continuous improvement (**kaizen**). Common steps: **kaizen** (measurable process), **atarimae hinshitsu** (intangibles that affect the process), **kansei** (how users apply the product), **miryokuteki hinshitsu** (quality that attracts in the marketplace).

## Six Sigma

A method to drive defects toward **3.4 defects per million opportunities** (with the customary 1.5 sigma shift).

$$DPMO = \frac{\text{defects}}{\text{units} \times \text{opportunities}} \times 10^6$$

| Sigma level | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|
| DPMO | 308,538 | 66,807 | 6,210 | 233 | 3.4 |

**DMAIC** (improve an existing process): Define, Measure, Analyse, Improve, Control. **DMADV** (design a new one): Define, Measure, Analyse, Design, Verify.

### Worked example

5,000 transactions, 6 defect opportunities each, 87 defects: $DPMO = 87 / 30{,}000 \times 10^6 = 2{,}900$. Yield $= 1 - 87/30{,}000 = 99.71\%$. This lies between 4 and 5 sigma.

| DMAIC | For this payment defect |
|---|---|
| Define | Failed payments hurt customers |
| Measure | 2,900 DPMO |
| Analyse | Most failures from timeout handling |
| Improve | Retry with idempotency key |
| Control | Dashboard and alert threshold |

## Comparison

| | ISO 9001 | TQM | Six Sigma |
|---|---|---|---|
| Type | Standard | Philosophy | Method |
| Certifiable | Yes, organisation | No | People (belts) |
| Focus | Documented system | Culture | Variation and defects |

## ISO 9001 documentation for software

A quality manual (scope and policy), procedures (change control, reviews, testing), work instructions and records (review minutes, test logs). An auditor checks that **you do what you wrote**.

## Choosing between them

| Goal | Choose |
|---|---|
| Show clients a certified quality system | ISO 9001 |
| Build a company culture of improvement | TQM |
| Cut a specific measurable defect | Six Sigma |
| Mature software processes level by level | CMMI |

They combine well: CMMI or ISO gives the framework, Six Sigma attacks particular problems.

## Sigma and yield

A process at 3 sigma has 66,807 DPMO, a yield of about 93.3 percent; at 4 sigma, 6,210 DPMO, about 99.4 percent.

## Common mistakes

- Saying ISO 9001 certifies the product.
- Computing DPMO without opportunities.
- Mixing DMAIC and DMADV.

## Exam notes

**Memorise**

- [ ] ISO 9001 purpose
- [ ] DMAIC, 3.4 DPMO

**Likely questions**

1. **Which ISO standard is certifiable?**
   ISO 9001.
2. **Main idea of TQM?**
   Continuous, company wide quality improvement.
3. **DPMO for 5 defects in 1,000 units with 10 opportunities?**
   500.
