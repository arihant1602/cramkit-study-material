---
title: "Presentation, Demonstration and Viva"
summary: "Planning a timed talk, designing slides, running a safe live demonstration and answering questions."
---

# Presentation, Demonstration and Viva

Reviewers judge what they can understand in a few minutes. Show the problem, the working thing and the evidence.

> [!NOTE]
> The slot length, slide template and marking scheme come from your guide. The 10 minute slot below is an assumption.

---

## 1. Story order

```mermaid
flowchart LR
    P["Problem"] --> R["Requirements"] --> C["Design choice"] --> B["Build"] --> D["Demo"] --> T["Results"] --> I["Cost and impact"] --> L["Limits"]
```

---

## 2. Timing

### Worked example 1: a 10 minute plan

```python
# Plan a 10 minute talk (assumed slot) and show each speaker's share.
slides = [  # title, speaker, seconds
    ("Problem and users",        "D", 60), ("Requirements",       "D", 45),
    ("Concepts and selection",   "C", 60), ("Mechanical and water","C", 60),
    ("Electronics and power",    "A", 90), ("Firmware and control","B", 75),
    ("Live demo",                "B", 75), ("Test results",        "A", 60),
    ("Cost, impact, ethics",     "D", 45), ("Limits and next steps","C", 30),
]
clock, share = 0, {}
for title, who, s in slides:
    print(f"{clock//60:2}:{clock%60:02}  {who}  {title}")
    clock += s
    share[who] = share.get(who, 0) + s
print(f"total {clock//60}:{clock%60:02} of 10:00, spare {600-clock} s")
print("speaking time:", ", ".join(f"{k}={v}s" for k, v in sorted(share.items())))
```

Output:

```text
 0:00  D  Problem and users
 1:00  D  Requirements
 1:45  C  Concepts and selection
 2:45  C  Mechanical and water
 3:45  A  Electronics and power
 5:15  B  Firmware and control
 6:30  B  Live demo
 7:45  A  Test results
 8:45  D  Cost, impact, ethics
 9:30  C  Limits and next steps
total 10:00 of 10:00, spare 0 s
speaking time: A=150s, B=150s, C=150s, D=150s
```

Everyone speaks for the same time and presents their own work. The plan has **no spare time**, so rehearse; if the guide cuts the slot, trim "Concepts" and "Cost" first and keep the demo and results.

---

## 3. Slides

- One idea per slide, with the point as the title: "Moisture control used 25% less water".
- A diagram or chart before a paragraph.
- Large text, high contrast, units on axes.
- Keep backup slides: calibration data, BOM, power budget, critical path.

### Worked example 2: fixing a slide

| Before | After |
| :--- | :--- |
| Title "Results" | Title "25% less water than a timer in 14 days" |
| Eight lines of text | Chart of daily litres for both beds |
| No conditions | Footnote: one bed each, one site, beds not swapped |

---

## 4. Demonstration

A terrace cycle takes hours, so prepare a **bench demo** that shows the same logic in seconds.

1. Show a dry pot: reading below threshold, valve opens, water drips into a tray.
2. Move the probe to wet soil: valve closes.
3. Unplug the probe: valve stays closed, fault shown.

| Might go wrong | Backup |
| :--- | :--- |
| Battery flat | Charged spare, checked that morning |
| Wi-Fi or laptop fails | Demo works without them |
| Valve jams | Recorded video, **labelled as recorded** |
| Water spills | Tray, towel, electronics raised |

> [!TIP]
> Add a "demo mode" that samples every few seconds. Say that you are using it, so no one thinks the field unit reacts that fast.

---

## 5. Answering questions

1. Listen to the whole question.
2. Repeat it briefly if it was long.
3. Answer first, then give one reason or number.
4. If you do not know: "We did not test that. We expect this, and we would check it by doing that."
5. Let the owner of that part answer, and do not correct each other sharply.

### Question bank by area

| Area | Question | Short answer for the example |
| :--- | :--- | :--- |
| Electronics | Why a flyback diode? | The coil produces a voltage spike when switched off |
| Power | Why LiFePO4? | Long cycle life and better thermal stability than many lithium-ion chemistries |
| Software | Why hysteresis? | Stops the valve switching repeatedly near one threshold |
| Mechanical | Why this enclosure? | Sealed, screw-closed, serviceable; spray tested |
| Water | How was demand found? | Area times daily crop water use divided by efficiency, with assumed values |
| Testing | Is 14 days enough? | Enough to show the effect here, not across seasons |
| Cost | Would you buy it? | Not for one small garden on water value alone |
| Team | What failed? | Cable entry leaked in the spray test, fixed and retested |

---

## 6. Common mistakes

- Reading slides aloud.
- First rehearsal on the review day.
- Spending most of the time on background.
- Hiding limitations until asked.
- One member answering everything.

---

## Exam notes

**Memorise**

- Problem, requirements, design, demo, results, impact, limits.
- Every member speaks and knows the whole system.
- Say when something is recorded, simulated or assumed.

**Likely review and viva questions**

1. *What is new or useful here?* Calibrated, solar, low-cost control with tested fail-safes; be modest about novelty.
2. *What is your main result?* 25.3% less water than a timer in a 14 day trial.
3. *What is the biggest limitation?* One site, one season, one bed of each kind.
4. *How would you scale it?* One controller with several valves, rechecking power, pressure and calibration.
5. *What did you learn from another discipline?* Give one concrete thing and how you used it.
