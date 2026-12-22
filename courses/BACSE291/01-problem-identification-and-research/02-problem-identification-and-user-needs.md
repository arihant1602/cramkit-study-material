---
title: "Problem Identification and User Needs"
summary: "Finding and framing a worthwhile problem, writing a mission statement, collecting user needs and ranking them."
---

# Problem Identification and User Needs

## The idea in plain language

A perfect solution to the wrong problem is worthless. This stage answers three questions: **who** has the problem, **what** goes wrong, and **how much** it matters.

**Definition.** A *user need* is a statement, in the user's terms, of something the product should do or be. It says nothing about how to achieve it.

- Need: "I can tell the air state from the back row."
- Not a need: "Use a 10 mm RGB LED." (that is a design decision)

## Finding a problem worth doing

Sources: your own frustrations, observing people work, talking to a department or small business, complaint records, and published "future work" sections.

Test a candidate problem against five questions:

| Test | Question |
| :--- | :--- |
| Real | Can you point to people who have it? |
| Measurable | Is there a quantity that shows improvement? |
| Feasible | Can 2 or 3 students solve a part of it in one year? |
| Open | Is there room to do better than what exists? |
| Safe and ethical | Can you build and test it without harming anyone? |

### Root cause: the five whys

Ask "why" repeatedly until you reach something you can act on. The number five is a habit, not a law.

1. Why are students drowsy? The room feels stuffy.
2. Why stuffy? Little fresh air is entering.
3. Why? Windows stay closed.
4. Why? Outside noise, and nobody knows when it becomes necessary.
5. Why does nobody know? Stale air builds up slowly and there is no signal.

Root cause to work on: **no timely, visible signal**.

> [!WARNING]
> A chain of whys is a hypothesis, not proof. Confirm it with observation or measurement before building on it.

## The mission statement

Ulrich and Eppinger recommend a short mission statement that bounds the project before detailed work starts.

**AirCue (invented example)**

| Field | Content |
| :--- | :--- |
| Product description | Wall indicator that shows when a classroom needs fresh air |
| Benefit proposition | Occupants act in time, without reading numbers |
| Primary market | College classrooms of about 40 seats |
| Secondary market | Small offices, libraries |
| Assumptions | Windows can be opened; no central ventilation control |
| Constraints | One year, 2 or 3 students, low budget, no mains wiring work |
| Stakeholders | Students, teachers, maintenance staff, institute administration |

The **assumptions** row matters most. If windows are sealed, the whole product is useless.

## Collecting needs

| Method | Good for | Watch out for |
| :--- | :--- | :--- |
| Interview | Depth, reasons behind behaviour | Leading questions |
| Observation | What people actually do | People behave differently when watched |
| Focus group | Many views quickly | One loud voice dominates |
| Survey | Counting how common something is | Poor at discovering new needs |
| Using existing products | Finding their weak points | Your experience is not the user's |

### Ethics and consent

- Tell people what the data is for, and let them refuse.
- Collect the minimum. Remove names from notes.
- Follow your institute's rules before studying people.

### Good questions

- "Tell me about the last time the room felt stuffy. What did you do?"
- "What annoys you about devices mounted in class?"

Bad: "Would you like a smart CO2 monitor?" Almost everyone says yes, which teaches nothing.

## Interpreting raw statements into needs

Rules (from Ulrich and Eppinger's approach, in our words): say **what**, not how; keep the detail of the original; write positively; describe an attribute of the product; avoid "must" and "should" at this stage.

## Worked example 1: interpretation

| Raw statement (invented) | Interpreted need |
| :--- | :--- |
| "I do not want to charge it every week" | The unit runs for a long time between charges |
| "I will not stare at a number during a lecture" | The air state is understood at a glance |
| "My friend's gadget beeps and everyone hates it" | The alert does not disturb the class |
| "If it says red when the air is fine, we will ignore it" | The reading can be trusted |
| "We cannot drill holes everywhere" | The unit mounts without damaging the wall |
| "The college will not pay much per room" | The unit is affordable for many rooms |

## Organising and ranking needs

Group related needs, then rate importance from 1 (nice) to 5 (essential).

| Code | Need | Importance |
| :--- | :--- | :---: |
| N1 | Reading can be trusted | 5 |
| N2 | Long time between charges | 4 |
| N3 | State understood at a glance, without disturbance | 4 |
| N4 | Easy to mount without damage | 3 |
| N5 | Affordable per room | 3 |
| N6 | Safe on a wall among people | 2 |

> [!TIP]
> Safety is rated 2 here only as a *differentiator*: users assume it. Such **basic needs** are not traded off. Treat safety as a constraint that every concept must pass.

## Worked example 2: ranking from a small survey

Suppose 20 people (invented) each pick the **two** needs that matter most to them, giving 40 votes:

| Need | Votes | Share | 
| :--- | :---: | :---: |
| N1 trust | 15 | 37.5% |
| N2 battery | 9 | 22.5% |
| N3 glance | 8 | 20.0% |
| N5 cost | 4 | 10.0% |
| N4 mounting | 3 | 7.5% |
| N6 safety | 1 | 2.5% |

Trust comes first. The single safety vote does **not** mean safety is unimportant; nobody votes for what they take for granted.

With only 20 people the shares are rough. Report the count, not just the percentage.

## The Kano view

| Category | If present | If absent | AirCue example |
| :--- | :--- | :--- | :--- |
| Basic | Not noticed | Strong anger | Does not catch fire |
| Performance | More is better | Less is worse | Battery life |
| Delighter | Pleasant surprise | Not missed | Shows how long until red |

## Common mistakes

- Asking friends who want to be kind.
- Writing solutions as needs.
- Forgetting stakeholders who are not users, such as the person who must recharge it.
- Inventing survey results in the report. Never do this; say what you actually did.
- Stopping after one round. Go back and confirm the needs list with users.

## Exam notes

**Memorise**

- Need versus solution. Mission statement fields.
- Methods: interview, observation, survey, focus group.
- Interpretation rules: what not how, keep detail, positive wording, attribute of product.
- Kano: basic, performance, delighter.

**Likely review and viva questions**

1. **Who are your users and stakeholders?**
   - Separate the person who uses, the one who pays and the one who maintains.
2. **How did you collect needs and from how many people?**
   - Give method, number, and the limits of the sample.
3. **Rewrite "add a buzzer" as a need.**
   - "Occupants notice when action is required without watching the unit."
4. **Why not simply ask users what to build?**
   - Users know problems well but are rarely able to see all technical options.
5. **What if your main assumption is false?**
   - Name it, and say how you checked it.
