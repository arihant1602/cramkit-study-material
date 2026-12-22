---
title: "Technical Documentation and Report Writing"
summary: "Engineering notebook, project records, report structure, clear technical writing, figures, tables and references."
---

# Technical Documentation and Report Writing

## The idea in plain language

If it is not written down, others cannot check it, repeat it or continue it. This course is evaluated by **reviews and report writing**, so documentation is a main deliverable.

> [!IMPORTANT]
> The official template, length, numbering and submission rules come from your **faculty guide** and school. The structure below is a general one.

## What to keep during the year

| Record | Contains |
| :--- | :--- |
| Engineering notebook | Dated ideas, calculations, observations, failures |
| Meeting minutes | Decisions and actions |
| Requirements and traceability matrix | What, why, how tested |
| Design files | Schematics, CAD models, drawings, BOM |
| Code repository | Version history, build instructions |
| Test records | Procedures, raw data, analysis scripts |
| Change log | What changed and why |

Rules for a notebook: date every entry, do not erase (strike through), record failures, say which version was tested.

## A general report structure

| Section | Answers |
| :--- | :--- |
| Title, certificate, acknowledgement | As per the institute format |
| Abstract | Problem, method, key result, meaning |
| Introduction | Background, problem statement, objectives, scope |
| Literature and prior art | What exists and the gap |
| Requirements and specifications | Measurable targets |
| Design | Concepts, selection, architecture, models |
| Implementation | Prototype, materials, code |
| Testing and results | Procedure, data, analysis |
| Discussion | Meaning, limits, comparison |
| Safety, cost and sustainability | Evaluation |
| Conclusion and future work | What was achieved, what remains |
| References and appendices | Sources, drawings, code, data |

**Write order:** methods and results first, discussion next, introduction and abstract last.

## Writing clearly

- One idea per paragraph; first sentence states it.
- Short sentences. Define each abbreviation once.
- Past tense for what you did, present for what figures show.
- Numbers with units and a sensible number of digits.
- Claims need evidence: a figure, a table, a calculation or a citation.

## Worked example 1: rewriting weak text

| Weak | Better |
| :--- | :--- |
| "Our device is very accurate and efficient." | "On five new points the largest difference from the reference meter was 9.7 ppm." |
| "The battery lasts long." | "From a measured average current of 2.3 mA, the calculated life is 32 days." |
| "Testing was done successfully." | "Six step tests were run; the pass criterion was an alert within 180 s." |
| "We used some sensor." | "An NDIR CO2 module was used because metal oxide sensors only estimate CO2." |

## Worked example 2: an abstract and a results paragraph

**Abstract** (invented example): *Occupants of crowded classrooms get no timely signal that fresh air is inadequate. We designed a battery powered indicator that measures CO2 with an NDIR sensor and shows three states. A mass balance model showed that a closed 40 seat room can exceed 1000 ppm within nine minutes. After linear calibration, the largest difference from a reference meter on new points was 9.7 ppm, smaller than the meter's own assumed uncertainty. The calculated battery life was 32 days from measured current. Long-term drift and classroom behaviour were not studied.*

It has problem, method, results with numbers and a limit.

**Results paragraph:** *Table 4 gives response times for both enclosures over six paired runs. The new enclosure was faster in every run, by a mean of 24 s (standard deviation 4.3 s; paired t = 13.7, p < 0.001). This reduces the share of the 180 s alert budget taken by air exchange.*

## Figures and tables

- Number them and refer to each in the text.
- Table titles usually go above; figure captions below (follow your template).
- A caption should make sense on its own.
- Use vector drawings or high resolution; photographs need a scale.
- Engineering drawings: views, dimensions, units, tolerances, material, revision.

## Significant figures and uncertainty

Write $1008 \pm 5$ ppm, not $1008.2 \pm 4.77858$ ppm. Match the decimal places of the value to those of the uncertainty.

## References

- Cite where the idea is used, and list every cited source once.
- IEEE numbers sources in order of appearance, such as "as reported in [3]".
- Format sample (not a real source): `[2] C. Author, Title of Book, 2nd ed. City: Publisher, 2020.`
- Note the access date for web pages.

## Integrity

- Never invent or "tidy" data.
- Run your text through the institute's similarity check, but remember that a low score does not prove good citation.
- Follow the institute's rules on the use of AI tools and declare it where asked.
- Do not publish confidential or possibly patentable details without clearance.

## A user manual and reproducibility

A short user guide: what the states mean, how to mount, charge, calibrate and dispose. A **README** that lets a new person build the firmware from the repository:

```text
AirCue firmware
1. Install the toolchain listed in docs/setup
2. Connect the board by USB
3. Build and flash using the script in tools
4. Run the self test: the LEDs cycle green, amber, red
```

## Common mistakes

- Writing the whole report in the final week.
- Results with no method, or method with no results.
- Screenshots of code pages in place of explanation.
- Figures never mentioned in the text.
- A conclusion that introduces new claims.
- Objectives in chapter 1 that are never answered in the conclusion.

## Exam notes

**Memorise**

- Abstract: problem, method, result, meaning.
- Notebook rules. Traceability. IEEE numbering.
- Every objective answered; every claim supported.

**Likely review and viva questions**

1. **Where is the evidence for this claim?**
   - Point to the exact table or figure.
2. **Could another team reproduce your work?**
   - Name the files that make it possible.
3. **What are the limitations?**
   - State them plainly with their effect.
4. **What is in your appendices?**
   - Drawings, BOM, code, raw data, test records.
5. **Difference between discussion and results?**
   - Results report what was observed; discussion explains what it means.
