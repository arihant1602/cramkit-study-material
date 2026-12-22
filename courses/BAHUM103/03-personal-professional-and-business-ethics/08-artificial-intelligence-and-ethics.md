---
title: "Artificial Intelligence and Ethics"
summary: "Ethical issues raised by AI such as bias, privacy, accountability and deepfakes, with principles, Indian guidance and case analysis."
---

# Artificial Intelligence and Ethics

**Artificial intelligence (AI)** refers to computer systems doing tasks that normally need human intelligence, such as recognising patterns, predicting, or generating text and images. **AI ethics** asks how such systems should be designed, used and governed.

## Why AI raises special questions

- Learns from data that may reflect past unfairness.
- Acts at large scale and speed.
- Often hard to explain ("black box").
- Responsibility is spread across many people.

## Key issues

| Issue | Meaning | Example |
| :--- | :--- | :--- |
| Bias | Unfair results for some groups | Hiring tool trained on mostly male resumes |
| Privacy | Data collected or inferred without consent | Face recognition in public |
| Transparency | No reasons given | Loan refused by a score |
| Accountability | Who answers for harm? | Self-driving car crash |
| Misinformation | Fake but convincing content | Cloned voice asking for money |
| Intellectual property | Use of creators' work | Image in an artist's style |
| Jobs | Tasks automated | Routine support roles |
| Safety | Wrong but confident output | Invented medical advice |
| Autonomy | Manipulating choices | Feeds tuned to keep you scrolling |
| Environment | Energy and water use | Large model training |

## Principles

| Principle | Question to ask |
| :--- | :--- |
| Fairness | Are error rates similar across groups? |
| Transparency and explainability | Can the affected person get reasons? |
| Accountability | Is a named person or body responsible? |
| Privacy | Is data minimal and lawful? |
| Safety and reliability | Tested for failure? |
| Human oversight | Can a human review and override? |
| Beneficence and non-maleficence | Does it help, and avoid harm? |

## Governance

### India

- **India AI Governance Guidelines** (MeitY, November 2025): **voluntary** guidance, built on seven sutras: trust is the foundation; people first; innovation over restraint; fairness and equity; accountability; understandable by design; safety, resilience and sustainability.
- There is **no single AI statute**. The IT Act, DPDP Act, BNS and consumer law apply.
- **IT Rules amendment, 2026** (in force 20 February 2026): requires labelling of synthetically generated audio, visual and audio-visual content and shortens takedown times, to **3 hours** for unlawful content on court or government direction and **2 hours** for non-consensual intimate imagery.

### World

- **UNESCO Recommendation on the Ethics of AI** (2021).
- **European Union AI Act** (2024): rules scaled by risk, with some uses banned.

## A lifecycle checklist

```mermaid
flowchart LR
    Q["Is AI needed?"] --> D["Representative, consented data"]
    D --> T["Test by group"]
    T --> H["Human oversight and appeal"]
    H --> M["Monitor and fix"]
    M --> D
```

## Worked example 1: biased shortlisting (invented case)

A tool shortlists applicants. Out of 200 men it selects 60; out of 100 women it selects 15.

| Group | Applied | Selected | Rate |
| :--- | :---: | :---: | :---: |
| Men | 200 | 60 | 30% |
| Women | 100 | 15 | 15% |

- The women's rate is half the men's rate (ratio $15/30 = 0.5$).
- A gap alone does not prove bias, but it demands investigation. The "four-fifths" rule of thumb used in US employment practice flags ratios below 0.8.
- Removing the gender column is not enough: proxies such as college or career break can carry the bias.
- **Action:** audit features and training data, test matched profiles, keep human review and an appeal route.

## Worked example 2: cloned voice call (invented case)

An uncle gets a call in his niece's voice asking for urgent money.

- **Ethical wrong:** deception and misuse of identity.
- **Law:** cheating by personation (BNS 319; IT Act 66D).
- **Defence:** hang up, call the known number, use a family code word, report to 1930.

## Using AI as a student

| Acceptable (if rules allow) | Not acceptable |
| :--- | :--- |
| Explaining a concept, checking grammar | Submitting generated work as yours |
| Brainstorming, then verifying | Citing sources you never checked |
| Declaring use | Uploading others' private data |

## Worked example 3: AI proctoring (invented case)

A college proposes webcam software that flags "suspicious" behaviour in online tests.

| Concern | Safeguard |
| :--- | :--- |
| False flags for disability, poor light or shared rooms | Human review before any penalty |
| Privacy of the home | Collect the minimum, delete after the appeal period |
| Consent | Clear notice and an alternative, such as a centre based test |
| Bias | Test error rates across groups |

## Common mistakes

- "The computer decided, so it is neutral."
- Assuming fluent output is true.
- Saying India has a dedicated AI Act.
- Blaming the tool: people remain accountable.

## Exam notes

**Memorise**

- Issues: bias, privacy, transparency, accountability, misinformation, jobs.
- Principles: fairness, explainability, accountability, oversight, safety.
- India AI Governance Guidelines 2025; IT Rules amendment 2026.

**Likely questions**

1. **Why can AI be biased?** Biased or unrepresentative data, proxies, design choices.
2. **Who is accountable for AI harm?** Developers, deployers and users according to their control; never "the machine".
3. **Suggest steps for responsible AI.** Fair data, testing, disclosure, human oversight, redress.
