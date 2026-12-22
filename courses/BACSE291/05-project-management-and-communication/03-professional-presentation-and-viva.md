---
title: "Professional Presentation and Viva"
summary: "Structuring and timing a design talk, slide design, live demonstrations, posters and answering review questions."
---

# Professional Presentation and Viva

## The idea in plain language

A review is a short conversation in which you show that you **understand your decisions**. The audience wants the problem, what you did, the evidence, and what is next.

## Know the frame first

Ask your guide: time limit, slide template, demo expected, who attends, marking rubric. These differ and are set by the faculty.

## Structure of a design talk

1. Problem and who has it.
2. Gap in existing solutions.
3. Objectives and specifications.
4. Concepts and why this one.
5. Design and model.
6. Prototype and demo.
7. Test results against specifications.
8. Safety, cost, sustainability.
9. Limits, next steps, each member's contribution.

## Worked example 1: a 12 minute plan

| Slide | Content | Seconds |
| :---: | :--- | :---: |
| 1 | Title and one line problem | 30 |
| 2 | Users and need | 60 |
| 3 | Prior art and gap | 60 |
| 4 | Specifications | 60 |
| 5 | Concept scoring | 60 |
| 6 | Room model and power budget | 90 |
| 7 | Architecture and prototype | 60 |
| 8 | Live demo | 120 |
| 9 | Test results | 90 |
| 10 | Safety, cost, sustainability | 60 |
| 11 | Conclusion and future work | 30 |
| | **Total** | **720** |

720 s = 12 min exactly, which leaves **no margin**. Practise to finish in about 11 minutes. At a natural pace of roughly 130 words a minute (a rough guide), 11 minutes is about 1400 words.

## Slide design

- **Assertion and evidence:** the title is a full claim, the body proves it with a picture, chart or table.
  - Weak title: "Results". Strong: "New enclosure responds 24 s faster".
- One message per slide.
- Large text (about 24 pt or more), high contrast, few words.
- Charts over dense tables; label axes and units.
- Do not rely on colour alone.
- Number the slides so reviewers can point to them.

## Worked example 2: one slide, before and after

**Before**

```text
Testing
- We tested the sensor many times
- Calibration was performed
- Results were good and accurate
- Error was reduced
```

**After**

```text
Calibration cut error from 64 ppm to 6 ppm (RMSE)

            fitting points   new points
raw               64             -
calibrated         5             6
Reference meter's own assumed uncertainty: 40 ppm
```

The second makes a claim, gives numbers, separates fitted from new data and states the limit.

## Live demonstration

| Risk | Fallback |
| :--- | :--- |
| Battery flat | Charge the night before, carry a USB supply |
| Sensor warming up | Power on well before your slot |
| Room CO2 will not change | Breathe gently near the inlet, say what you are doing |
| Hardware fails | Recorded video and logged data |

Never fake a demo. If showing a recording or simulated data, **say so**.

## Delivery

- Open with the problem, not with your names and an outline alone.
- Face the audience, not the screen.
- Pause after a key number.
- Divide speaking so that every member explains something technical.
- Rehearse with a timer and one outsider.

## Posters

Readable from about 1.5 m; a clear title; the flow left to right or top to bottom; one main figure; a one minute spoken version ready.

## Answering questions

1. Listen to the whole question.
2. Repeat or rephrase if unclear.
3. Answer directly, then give the reason or evidence.
4. If you do not know, say so and say how you would find out.
5. Do not argue; note suggestions.

### Model answers for AirCue

| Question | Good answer |
| :--- | :--- |
| Why NDIR and not a cheaper sensor? | Metal oxide sensors estimate CO2 from other gases, so trust, our top need, would suffer. |
| Is 1000 ppm a legal limit? | No. It is a design choice based on common guidance, and it can be changed in software. |
| Does this stop disease spread? | No. It indicates ventilation only. We did not measure infection risk. |
| What would you do with more time? | Long-term drift study, adaptive sampling, a classroom behaviour trial. |

## Intellectual property during talks

If your work may be patentable, ask your guide what may be shown before any public presentation, poster or video.

## Common mistakes

- Reading paragraphs from slides.
- Spending half the time on background.
- Tiny code screenshots.
- No numbers in the results.
- "Future work" used to hide unfinished core work.
- One member answering every question.

## Exam notes

**Memorise**

- Problem, gap, specs, choice, design, test, evaluation, next steps.
- Claim titles with evidence.
- Demo fallback plan.

**Likely review and viva questions**

1. **Explain your project in one minute.**
   - Problem, solution, one key result, one limit.
2. **What is new here?**
   - Name the gap, carefully and honestly.
3. **Which specification did you fail to meet?**
   - Say it, with the reason and the plan.
4. **What did you personally do?**
   - Give specific work you can explain in depth.
5. **What would you change if you started again?**
   - A decision, the evidence against it, and the better alternative.
