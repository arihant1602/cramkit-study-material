---
title: "Choosing a Problem and Writing Requirements"
summary: "How to find a real problem, screen candidates with scores, and turn the chosen one into measurable requirements."
---

# Choosing a Problem and Writing Requirements

A good project problem is one that **someone actually has**, that your team can **build a model for**, and whose success you can **measure**.

The syllabus asks for a model that realises a conceptual prototype and has its performance validated. If you cannot say what you will measure, you have not finished choosing the problem.

---

## 1. Finding candidates

- Watch people do a task and note where they waste time, water, energy or money.
- Ask a few likely users open questions: "What happened the last time you did this?"
- Look at places around you: hostel, mess, lab, parking, a relative's farm or shop.
- Read what already exists. If a product solves it well, find what it fails at (cost, power, repair).

> [!CAUTION]
> Before you interview or photograph people, say why you are doing it, take consent, and do not record names unless you need them.

---

## 2. Screening candidates

Score each idea on the same criteria. A **weighted score** is

$$S = \sum_{i=1}^{m} w_i s_i, \qquad \sum_{i=1}^{m} w_i = 1$$

where $w_i$ is the importance of criterion $i$ and $s_i$ is the idea's score on it.

### Worked example 1: three candidate problems

Weights: need 0.30, testable 0.25, uses three disciplines 0.20, feasible in time 0.15, affordable 0.10.

```python
# Screen three candidate problems. Scores are 1 (poor) to 5 (good).
weights = {"need": 0.30, "testable": 0.25, "three disciplines": 0.20,
           "feasible in time": 0.15, "affordable": 0.10}
problems = {
    "Terrace garden over or under watering": [4, 5, 5, 4, 4],
    "Traffic congestion in the whole city":  [5, 2, 3, 1, 1],
    "Another to-do list app":                [1, 3, 1, 5, 5],
}
assert abs(sum(weights.values()) - 1) < 1e-9
for name, s in sorted(problems.items(),
                      key=lambda kv: -sum(w*x for w, x in zip(weights.values(), kv[1]))):
    total = sum(w*x for w, x in zip(weights.values(), s))
    print(f"{total:.2f}  {name}")
```

Output:

```text
4.45  Terrace garden over or under watering
2.85  Traffic congestion in the whole city
2.50  Another to-do list app
```

- The traffic idea has the biggest need but cannot be tested with a student model.
- The to-do app is easy but uses one discipline.
- The terrace garden wins: a small, real, testable problem.

---

## 3. Writing the problem statement

Use this shape: **who** has **what difficulty**, **when**, with **what effect**, and what a good answer would do.

**Weak:** "Agriculture wastes water, so we will make a smart system."

**Better (example):** "People who grow vegetables in pots on a terrace water on a fixed habit. Plants get too much on cool days and too little on hot days or when the owner is away. We aim to build a unit that waters only when the soil is dry, runs without mains power, and costs little enough for a household."

The second version names the user, the failure and three things to test.

---

## 4. From statement to requirements

A **requirement** is a condition the finished model must meet, written so that a test can say pass or fail.

| Part | Question it answers | Example |
| :--- | :--- | :--- |
| Quantity | What is measured? | Water used per day |
| Target | How much is enough? | At least 20% less than a timer |
| Method | How will you measure it? | Two identical beds, 14 days |

### Worked example 2: DripMate requirements

| ID | Requirement | Test method |
| :--- | :--- | :--- |
| R1 | Moisture reading within 5 percentage points of the measured value | Compare with oven-dried soil samples |
| R2 | At least 20% less water than a timer, with plants not stressed | Side-by-side beds |
| R3 | Material cost with 10% contingency at most ₹6,000 | Bill of materials |
| R4 | Works 3 days with no sun | Disconnect the panel |
| R5 | Valve opens within 16 minutes of soil going below the threshold | Timed trials |
| R6 | Inside of enclosure stays dry after a 10 minute spray | Spray test with paper indicator |

**Why 16 minutes and not "instantly"?** The controller sleeps and wakes every 15 minutes to save power. The requirement allows one full interval plus a minute to act. Requirements must agree with each other: an instant response would have broken R4.

**Vague words to remove**

| Vague | Testable |
| :--- | :--- |
| "accurate" | "maximum error 5 points" |
| "low cost" | "at most ₹6,000" |
| "long battery life" | "3 days without sun" |
| "waterproof" | "dry inside after the stated spray test" |

---

## 5. Constraints and scope

- **Constraints:** time (two semesters), money, lab access, safety (keep to low voltage DC), site permission.
- **In scope:** one garden bed, one valve, local logging.
- **Out of scope:** phone app, weather forecasting, multiple crops.

Writing the out-of-scope list protects you from **scope creep**, where features keep being added until nothing is finished.

---

## 6. Common mistakes

- Starting from a solution ("let us use AI") instead of a problem.
- A problem too large to test.
- Requirements with no number or no test method.
- Claiming a need without asking a single user.
- Changing targets after seeing the test results. Record any change and why.

---

## Exam notes

**Memorise**

- Problem statement: user, difficulty, situation, effect, desired outcome.
- Requirement: quantity, target, test method.
- Weighted score $S=\sum w_i s_i$ with weights adding to 1.

**Likely review and viva questions**

1. *Who has this problem and how do you know?* State whom you asked, how many, and what they said, without inflating it.
2. *What exists already, and what is different in yours?* Compare on cost, power and how it decides to water.
3. *How will you know you succeeded?* Read out the requirements with their tests.
4. *Why did you reject the other ideas?* Show the screening scores.
5. *What is out of scope?* List it and say why.
