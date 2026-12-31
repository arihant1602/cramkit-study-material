---
title: "User Interface Design"
summary: "Golden rules, design process, usability principles, response time and a sample screen."
---

# User Interface Design

## The idea in plain language

The interface **is** the product to a user. A good one is predictable, forgiving and fits the user's task.

## Mandel's three golden rules

1. **Place the user in control**: allow undo, do not force modes, hide technical internals.
2. **Reduce the user's memory load**: recognition over recall, sensible defaults, shortcuts, progressive disclosure.
3. **Make the interface consistent**: same words, layout and actions everywhere.

## Sommerville's six principles

| Principle | Meaning |
|---|---|
| User familiarity | Use the user's own terms |
| Consistency | Similar things work the same way |
| Minimal surprise | Behaviour is predictable |
| Recoverability | Undo and confirm |
| User guidance | Help and meaningful messages |
| User diversity | Support novices, experts, accessibility |

## Design process

```mermaid
flowchart LR
  A["User, task and environment analysis"] --> D["Interface design"] --> C["Construction: prototype"] --> V["Validation with users"]
  V --> A
```

**Analysis**: who the users are, their goals, tasks and environment. **Design**: objects, actions, layout. **Prototype**: paper then clickable. **Validate**: task success, time, errors, satisfaction.

## Response time

Two issues: **length** (too long frustrates) and **variability** (unpredictable). A steady 1.5 s is often better tolerated than one that is 0.1 s usually and 8 s sometimes: users think it has failed and press again, causing duplicate payments.

Common limits (Nielsen): 0.1 s feels instant, 1 s keeps flow, 10 s is the limit of attention. Over 1 s show a busy indicator; over 10 s show progress and allow cancel.

## Errors and help

A good message says what happened, why and what to do, in the user's language, without blaming.

- Bad: `Error 0x1F`.
- Good: "Card declined by your bank. Try another card or UPI."

## Worked example: ATM

| Principle | Applied |
|---|---|
| User control | Cancel button on every screen |
| Low memory load | Preset amounts, "last withdrawal" |
| Consistency | Confirm on the right, cancel on the left |
| Feedback | "Please take your card" with light |
| Error prevention | Cash only after card is removed |

```text
+-------------------------------------------+
| Withdraw cash          Balance: hidden    |
| [ 500 ]   [ 1000 ]   [ 2000 ]   [ Other ] |
| Selected: Rs 1000                         |
| [ Cancel ]                    [ Confirm ] |
+-------------------------------------------+
```

## Dashboard layout guidance

Most important status at top left, navigation in a fixed place, group related widgets, use colour with text or icons (not colour alone), and show the time of last update.

## Usability measures

Time to learn, speed of use, error rate, retention, satisfaction.

**Fitts's law** (bigger, closer targets are faster) and **Hick's law** (more choices, slower decision) support large buttons and short menus.

## Interaction styles

| Style | Strength | Weakness |
|---|---|---|
| Direct manipulation | Intuitive | Hard to build |
| Menu selection | Little learning | Slow for experts |
| Form fill in | Easy data entry | Uses screen space |
| Command language | Powerful and fast | Must be learnt |
| Natural language | Accessible | Ambiguous |

## Nielsen heuristics often asked for

Visibility of system status, match with the real world, user control and freedom, consistency and standards, error prevention, recognition over recall, flexibility and efficiency, minimal design, help users recover from errors, help and documentation.

## Annotated order tracking screen

```text
+--------------------------------------------+
| Order #4821        Updated 12:04  [Help]   |
| Placed > Paid > COOKING > On way > Done    |
| Arriving in about 18 min                   |
| [ Call restaurant ]     [ Cancel order ]   |
+--------------------------------------------+
```

The progress bar shows **system status**, "Cancel" gives **user control** (confirm first), and plain words give **familiarity**.

## Common mistakes

- Designing for developers, not users.
- Listing principles without pointing to the screen element.
- No feedback during slow operations.

## Exam notes

**Memorise**

- [ ] Three golden rules
- [ ] Six principles
- [ ] 0.1, 1, 10 seconds

**Likely questions**

1. **Three UI principles?**
   User control, low memory load, consistency.
2. **Why is variable response time bad?**
   Users cannot predict it and may repeat actions.
3. **Recognition against recall?**
   Choose from visible options rather than remember commands.
