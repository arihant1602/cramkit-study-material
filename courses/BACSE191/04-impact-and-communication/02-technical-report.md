---
title: "Writing the Technical Report"
summary: "Report structure, clear technical writing, figures and citations, and documenting each member's individual contribution."
---

# Writing the Technical Report

The syllabus requires a technical report that **explains each member's individual contribution**. The report should let a stranger understand, repeat and judge your work.

> [!IMPORTANT]
> Use the format, length, citation style and similarity limit your guide or school gives. The structure below is a general one for when you need a starting point.

---

## 1. Structure

| Section | Contains |
| :--- | :--- |
| Title page, certificate, abstract | As per the given format |
| Introduction | Problem, users, objectives, scope |
| Existing work | What others did and the gap |
| Requirements | The measurable list |
| Design | Concepts, selection, block diagram, calculations |
| Implementation | Hardware, software, mechanical build, tools |
| Testing and results | Methods, data, verification table |
| Cost, sustainability, ethics | BOM, payback, impact, risks |
| Individual contributions | Who did what, with evidence |
| Conclusion and future work | What was met, limits, next steps |
| References, appendices | Sources, code, drawings, raw data |

**Abstract in four sentences:** problem, what you built, main measured result, main limit.

> Example abstract (invented project): Fixed-habit watering of terrace pots wastes water and stresses plants. We built a solar-powered unit that opens a drip valve based on calibrated soil moisture. In a 14 day side-by-side trial it used 25.3% less water than a timer. The trial covered one site and season, and on water value alone the unit is not cost-effective for a single small garden.

---

## 2. Writing clearly

### Worked example 1: rewriting a results paragraph

**Weak:** "Our system is very efficient and accurate and saves a lot of water. It was tested many times and worked perfectly."

**Better:** "The calibrated probe had a maximum error of 1.62 percentage points on five samples not used for fitting. Over 14 days the unit used 41.7 L a day against 55.9 L for the timer (Table 5). The two beds were not swapped, so position effects cannot be ruled out."

| Change | Why |
| :--- | :--- |
| Numbers with units replace "very" and "a lot" | Can be checked |
| Test conditions stated | Can be repeated |
| Limit stated | Honest, and pre-empts the question |

---

## 3. Figures, tables, references

- Number and caption every figure and table, and refer to each in the text.
- Label axes with units.
- Draw block diagrams and flowcharts rather than pasting blurred screenshots.
- Cite every outside fact, figure, design and code where you use it.
- One common numbered style is IEEE: authors, title in quotes, source, volume, pages, year. Cite in text as [1].
- Never cite something you have not read. Check that each reference exists.

**Appendices:** wiring table, code (or repository link and commit), CAD drawings, BOM with bills, raw data.

---

## 4. Individual contribution

Keep a **weekly log** from the start: date, member, task, hours, output. Hours alone do not show value, so link each entry to an output (file, drawing, test sheet, commit).

### Worked example 2: summarise the log

The hours here are invented for the example.

```python
# Summarise the team's work log (hours) for the contribution section.
log = [  # member, work package, hours
    ("A","sensing",22), ("A","power",18), ("A","testing",14), ("A","report",8),
    ("B","firmware",30), ("B","data logging",12), ("B","testing",10), ("B","report",9),
    ("C","enclosure",20), ("C","plumbing",16), ("C","testing",15), ("C","report",8),
    ("D","water study",18), ("D","plumbing",8), ("D","testing",22), ("D","report",17),
]
total = sum(h for *_, h in log)
by_member = {}
for m, pkg, h in log:
    by_member.setdefault(m, []).append((h, pkg))
for m, items in by_member.items():
    hours = sum(h for h, _ in items)
    main = ", ".join(p for _, p in sorted(items, reverse=True)[:2])
    print(f"{m}: {hours:3} h ({100*hours/total:4.1f}%)  mainly {main}")
print("team total:", total, "h")
```

Output:

```text
A:  62 h (25.1%)  mainly sensing, power
B:  61 h (24.7%)  mainly firmware, data logging
C:  59 h (23.9%)  mainly enclosure, plumbing
D:  65 h (26.3%)  mainly testing, water study
team total: 247 h
```

Then write the statement as **work and evidence**:

| Member | Responsible for | Evidence | Shared work |
| :--- | :--- | :--- | :--- |
| A (ECE) | Probe circuit, calibration fit, power budget | Schematic, calibration sheet | Integration |
| B (CSE) | Firmware, fault handling, data logging | Source code history | Testing |
| C (Mechanical) | Enclosure, mounting, drip layout | CAD files, photos | Spray test |
| D (Civil) | Water demand, field trial, data analysis | Calculation sheet, raw data | Plumbing, report editing |

- Every member can explain their own part **and** the whole system.
- Do not copy one paragraph four times with the names changed.
- Agree the table together before submitting.

---

## 5. Final checklist

1. Each objective is answered in the conclusion.
2. Each requirement appears in the verification table.
3. Numbers match between abstract, text and tables.
4. Units on every quantity.
5. All figures, tables and references are cited in the text.
6. Another person has proofread it.

---

## 6. Common mistakes

- Writing everything in the last week.
- Pages of theory about microcontrollers and one page of your own results.
- Text copied from datasheets or websites.
- Screenshots of code across many pages.
- Conclusions claiming more than the tests showed.

---

## Exam notes

**Memorise**

- Order: introduction, existing work, requirements, design, implementation, results, impact and cost, contributions, conclusion.
- Abstract: problem, solution, result, limit.
- Contribution: task plus evidence.

**Likely review and viva questions**

1. *Summarise your project in a minute.* Use the four abstract sentences.
2. *Which part did you write and do?* Point to your row and evidence.
3. *Where did this figure or code come from?* Know every source.
4. *Can another team repeat your test?* Yes, if set-up, instruments, steps and raw data are recorded.
5. *What would you change?* One specific, evidence-based improvement.
