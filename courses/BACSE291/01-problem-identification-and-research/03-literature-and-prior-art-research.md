---
title: "Literature, Patent and Prior Art Research"
summary: "Searching papers, standards, patents and products, using search logic and classification codes, and turning findings into a design gap."
---

# Literature, Patent and Prior Art Research

## The idea in plain language

Before designing, find out what others already did. It saves months, sets a realistic benchmark, and stops you claiming something old as new.

**Definition.** *Prior art* is everything made available to the public, anywhere, in any form, before the date in question: patents, papers, theses, products, websites, videos, talks. A patent is only one kind of prior art.

## Kinds of sources

| Source | What it gives | Where to look |
| :--- | :--- | :--- |
| Journal and conference papers | Methods, measured results | Google Scholar, IEEE Xplore, ACM DL, ScienceDirect |
| Patents | Technical detail, claimed territory | Google Patents, Espacenet, WIPO PATENTSCOPE, Indian Patent Office search |
| Standards | Required limits and test methods | BIS, IEC, ISO, ASHRAE, via your library |
| Datasheets and app notes | Real component limits | Manufacturer sites |
| Commercial products | Benchmarks, prices, complaints | Catalogues, manuals, reviews |
| Open-source projects | Reference designs and code | Repositories, hardware sites (check the licence) |

## A search method that works

1. **State the question.** "How do low-power devices measure CO2 indoors, and how accurate are they?"
2. **List concepts and synonyms.** CO2, carbon dioxide; monitor, sensor, indicator; indoor air quality, ventilation; classroom, school.
3. **Combine with Boolean logic.** OR joins synonyms, AND joins concepts:

```text
("carbon dioxide" OR CO2) AND (ventilation OR "indoor air quality")
AND (classroom OR school) AND (sensor OR monitor) AND ("low power" OR battery)
```

4. **Screen** by title, then abstract, then full text.
5. **Snowball.** Follow a good paper's references (backward) and the papers that cite it (forward).
6. **Log it.** Database, query, date, hits, what you kept. A search you cannot repeat is not evidence.

### Judging a source

- Peer reviewed? Who tested it, on how many samples, against what reference?
- Recent enough for the technology?
- Does the claim rest on data or on marketing words?

## Patent searching

### Parts of a patent document

| Part | Use |
| :--- | :--- |
| Title and abstract | Quick filter |
| Drawings and description | How it works |
| **Claims** | What is legally protected |
| Cited documents | More prior art |
| Filing and priority date | Which came first |
| Classification codes | Find related inventions that use different words |

### Classification codes

Patents are sorted by the **IPC** and **CPC** schemes. Keywords miss documents written in unusual language; codes catch them. Find one relevant patent, note its codes, then search those codes. Gas analysis by optical methods sits under **G01N 21**; check the current scheme for the exact subgroup.

### Patentability basics

| Requirement | Meaning |
| :--- | :--- |
| Novelty | Not disclosed publicly before the filing date |
| Inventive step | Not obvious to a person skilled in the field |
| Industrial applicability | Can be made or used in industry |

In India a patent lasts **20 years from filing**. A *provisional* application secures a date, and the complete specification must follow within 12 months. Some subject matter is not patentable, for example abstract algorithms and computer programs as such.

> [!CAUTION]
> Showing your idea publicly (a demo, a poster, a public repository, a paper) before filing can destroy novelty. If your work may be patentable, talk to your guide and the institute's intellectual property cell **before** disclosing it. These notes are not legal advice.

## Comparing what you found

Make a **prior art matrix**: rows are solutions, columns are the needs.

## Worked example 1: a prior art matrix

The entries below are **generic product types with invented ratings**, for the AirCue example.

| Solution type | Real CO2 reading | Glanceable | Over 30 days without charging | Low cost |
| :--- | :---: | :---: | :---: | :---: |
| Handheld meter | Yes | No | Partly | No |
| Smart home air monitor | Varies | Partly | No (mains) | No |
| Gas sensor hobby kit (estimated CO2) | No | Partly | Partly | Yes |
| Building management system | Yes | No | Mains | No |
| **Gap targeted** | **Yes** | **Yes** | **Yes** | **Yes** |

**Design gap statement:** a battery powered, true CO2 indicator that is read at a glance and is cheap enough for every room.

> [!NOTE]
> Important technical finding to check in any such search: low-cost metal oxide "eCO2" sensors respond to volatile organic compounds and only **estimate** CO2. Non-dispersive infrared (NDIR) sensors measure CO2 itself, from the absorption of infrared light.

## Worked example 2: reading a claim

An invented claim: "A device comprising (a) a gas sensor, (b) a controller, (c) a light indicator and (d) a wireless transmitter."

A device infringes an independent claim only if it has **every** element of it (or an equivalent).

| Your design | Has a | Has b | Has c | Has d | Falls inside this claim? |
| :--- | :---: | :---: | :---: | :---: | :--- |
| AirCue without radio | Yes | Yes | Yes | No | No |
| AirCue with Wi-Fi | Yes | Yes | Yes | Yes | Yes, so seek advice |

Novelty is a different test: a design is not new if **one** earlier disclosure already contains all its features.

> [!WARNING]
> Real infringement analysis depends on claim wording, country, legal status and doctrine of equivalents. Treat this as a teaching sketch only.

## Citing and avoiding plagiarism

- Cite every borrowed idea, figure, dataset and code block.
- Put text in your own words; changing a few words is still copying.
- IEEE style numbers references in order of first mention, for example: `[1] A. Author and B. Author, "Title of paper," Journal Name, vol. 1, no. 2, pp. 10-20, 2024.` (format sample only, not a real work).
- Use a reference manager from day one.

## Common mistakes

- Searching one database with one keyword, then declaring "nothing exists".
- Reading only abstracts of the papers you cite.
- Ignoring products because they are not academic.
- Calling an idea "novel" after ten minutes of searching. Say "we did not find", and state where you looked.
- Copying figures without permission or credit.

## Exam notes

**Memorise**

- Definition of prior art. Novelty, inventive step, industrial applicability.
- Parts of a patent; the claims define protection.
- IPC and CPC codes. Boolean search. Forward and backward snowballing.
- Disclosure before filing can destroy novelty.

**Likely review and viva questions**

1. **How is your work different from existing solutions?**
   - Point to the prior art matrix and name the specific gap.
2. **Which databases and search strings did you use?**
   - Show the search log.
3. **Is your project patentable?**
   - Answer in terms of novelty and inventive step, and do not disclose sensitive detail carelessly.
4. **Novelty versus inventive step?**
   - Novelty: no single earlier disclosure has all features. Inventive step: not obvious, even from combined knowledge.
5. **Is open-source code free to use in any way?**
   - No. Follow its licence, including attribution and sharing terms.
