---
title: "User Interface Design and Storyboarding"
summary: "Golden rules, the design process, usability heuristics and a mobile banking storyboard with mockups."
---

# User Interface Design and Storyboarding

## The idea in plain language

The interface is the system, as far as the user can see. Design it around the **user's goals**, not the program's structure.

## Golden rules (Mandel)

**1. Place the user in control**
- Do not force unnecessary actions; allow undo and interrupt.
- Allow keyboard, touch and voice where useful.
- Hide technical internals.

**2. Reduce memory load**
- Show, do not make people remember.
- Give sensible defaults and shortcuts.
- Reveal information progressively.

**3. Make the interface consistent**
- Same words, colours and positions everywhere.
- Follow platform conventions.

## Design process

```mermaid
flowchart LR
  A["Analysis: users, tasks, content, environment"] --> D["Design: objects, actions, layout"] --> B["Build prototype"] --> V["Validate with users"] --> A
```

| Analysis | Questions |
|---|---|
| User | Age, skill, language, frequency of use |
| Task | What steps, in what order? |
| Content | What is shown and where does it come from? |
| Environment | Noisy street, one handed, low light? |

## Usability heuristics (Nielsen)

Visibility of system status; match to the real world; user control and freedom; consistency; error prevention; recognition rather than recall; flexibility; minimal design; help users recover from errors; help and documentation.

## Fitts's law

Time to reach a target grows with distance and falls with size:

$$MT = a + b \log_2\left(\frac{D}{W} + 1\right)$$

With illustrative constants $a = 0.1$ s, $b = 0.15$ s and distance $D = 240$ px: a 48 px button gives $\log_2 6 = 2.585$ and $MT = 0.49$ s; a 96 px button gives $\log_2 3.5 = 1.807$ and $MT = 0.37$ s. Make the main button large.

**Hick's law:** decision time grows with the logarithm of the number of choices. Keep menus short.

## Storyboarding

A **storyboard** is a sequence of sketches that shows a user achieving a goal. Each frame: screen, user action, system response.

## Worked example 1: mobile banking transfer

```mermaid
flowchart LR
  L["1 Log in"] --> H["2 Home: balance"] --> T["3 Transfer form"] --> C["4 Review and confirm"] --> R["5 Receipt"]
  L -->|"wrong PIN"| L
  C -->|"edit"| T
```

| Frame | User action | System response |
|---|---|---|
| 1 | Enter PIN or fingerprint | Verify, or show clear error |
| 2 | Views balance, taps Transfer | Opens form |
| 3 | Picks payee, enters amount | Validates amount against balance |
| 4 | Checks details, confirms with a second factor | Sends transfer |
| 5 | Reads receipt, shares it | Shows reference number |

### Mockups

```text
+----------------------+  +----------------------+  +----------------------+
| MyBank               |  | Balance  12,450      |  | Send money           |
|                      |  | [eye] show or hide   |  | To   [Ravi       v]  |
| PIN  [ * * * * * * ] |  |                      |  | Rs   [ 500        ]  |
| [    Log in        ] |  | [ Transfer ] [ Pay ] |  | Balance after 11,950 |
| Use fingerprint      |  | Recent: -200 Cafe    |  | [     Continue     ] |
+----------------------+  +----------------------+  +----------------------+
+----------------------+  +----------------------+
| Confirm              |  | Success              |
| 500 to Ravi          |  | 500 sent to Ravi     |
| Fee: 0               |  | Ref 88213            |
| [ Back ] [ Confirm ] |  | [ Share ]  [ Done ]  |
+----------------------+  +----------------------+
```

Check: $12450 - 500 = 11950$.

## Worked example 2: critique a screen

| Problem | Heuristic broken | Fix |
|---|---|---|
| "Error 0x41" after a failed transfer | Help users recover | "Not enough balance. You have 450." |
| No spinner while sending; user taps twice | Visibility of status, error prevention | Disable button and show progress |
| "Cancel" and "Confirm" look identical | Error prevention | Different styles and spacing |
| Account number retyped each time | Recognition over recall | Saved payees |

## Accessibility

Good contrast, text that scales, labels for screen readers, targets large enough for touch, never colour as the only signal.

## Interface design steps for one task

| Step | Result for "transfer money" |
|---|---|
| Identify objects | Account, payee, amount, receipt |
| Identify actions | Select, enter, confirm, share |
| Define events and states | Form empty, valid, sending, done, failed |
| Draw each state | Include the loading and error screens |
| Show how the user reads state | Spinner, message, reference number |

## Design issues to handle

- **Response time**: acknowledge a tap at once; show progress if work takes more than about a second.
- **Help**: inline hints beside fields.
- **Errors**: say what happened and what to do, in plain words.
- **Menus and commands**: consistent labels.
- **Internationalisation**: space for longer translated text, local number and date formats.

## Usability measurement

| Measure | Example target (assumed) |
|---|---|
| Task success | 9 of 10 users complete a transfer |
| Time on task | under 60 s |
| Errors per task | at most 1 |
| Satisfaction | average 4 out of 5 |

## Common mistakes

- Designing from the database outward.
- Skipping user testing: five users already find many problems.
- Showing all options at once.
- No confirmation before irreversible actions.

## Exam notes

**Memorise**

- [ ] Three golden rules
- [ ] Four analyses
- [ ] Several Nielsen heuristics
- [ ] Storyboard = screen, action, response

**Likely questions**

1. **State the golden rules.**
   User in control, reduce memory load, consistent interface.
2. **What is a storyboard?**
   A sequence of sketches showing a user completing a task.
3. **State Fitts's law in words.**
   Bigger, closer targets are faster to hit.
4. **How to reduce memory load in a transfer screen?**
   Show saved payees, balance and a summary before confirming.
