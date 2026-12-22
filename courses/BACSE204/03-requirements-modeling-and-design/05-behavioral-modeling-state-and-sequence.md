---
title: "Behavioral Modeling: State Transition and Sequence Diagrams"
summary: "States, events, guards and actions, with an account lifecycle worked and implemented."
---

# Behavioral Modeling: State Transition and Sequence Diagrams

## The idea in plain language

Structure says what exists. **Behavioral modeling** says how the system reacts to events over time. A **state** is a condition of an object in which it waits for events.

## Terms

| Term | Meaning |
|---|---|
| State | Condition with distinct behaviour |
| Event | Something that happens (deposit, timeout) |
| Transition | Move from one state to another |
| Guard | Condition that must be true: `[balance > 0]` |
| Action | What happens during the transition |
| Entry, do, exit | Activities inside a state |

Transition label form: `event [guard] / action`.

## Steps

1. Pick the object with interesting history (account, order).
2. List its states.
3. List events.
4. For each state, decide what each event does.
5. Mark the start state and final state.
6. Check for unreachable states and dead ends.

## Worked example 1: e-commerce account

Rules from the scenario: opening needs an initial deposit; purchases are limited by balance; an account is **suspended** for overdue payment and may be **closed** permanently or **reopened**. Assume the minimum deposit is 500 (the figure is our choice).

```mermaid
stateDiagram-v2
  [*] --> New
  New --> Active : open [deposit >= 500]
  Active --> Active : deposit / add to balance
  Active --> Active : purchase [amount <= balance] / deduct
  Active --> Suspended : overdue
  Suspended --> Active : payment received / resume
  Suspended --> Closed : expire
  Active --> Closed : close
  Closed --> Active : reopen [deposit >= 500]
  Closed --> [*]
```

### State transition table

| State | Event | Guard | Next state | Action |
|---|---|---|---|---|
| New | open | amount at least 500 | Active | set balance |
| Active | deposit | amount above 0 | Active | add |
| Active | purchase | amount at most balance | Active | deduct |
| Active | overdue | none | Suspended | block purchases |
| Suspended | payment | amount above 0 | Active | add, resume |
| Suspended | expire | none | Closed | notify |
| Active | close | none | Closed | refund balance |
| Closed | reopen | amount at least 500 | Active | set balance |

Events not listed for a state are rejected.

### Implementation and trace

```python
class Account:
    def __init__(self):
        self.state, self.balance = "New", 0

    def on(self, event, amount=0):
        s = self.state
        if s == "New" and event == "open" and amount >= 500:
            self.balance, self.state = amount, "Active"
        elif s == "Active" and event == "deposit" and amount > 0:
            self.balance += amount
        elif s == "Active" and event == "purchase" and 0 < amount <= self.balance:
            self.balance -= amount
        elif s == "Active" and event == "overdue":
            self.state = "Suspended"
        elif s == "Suspended" and event == "payment" and amount > 0:
            self.balance += amount
            self.state = "Active"
        elif s == "Suspended" and event == "expire":
            self.state = "Closed"
        elif s == "Active" and event == "close":
            self.state = "Closed"
        elif s == "Closed" and event == "reopen" and amount >= 500:
            self.balance, self.state = amount, "Active"
        else:
            return f"REJECTED {event}({amount}) in {s}"
        return f"{event}({amount}): {s} -> {self.state}, balance {self.balance}"

a = Account()
for ev, amt in [("open", 100), ("open", 1000), ("purchase", 300), ("purchase", 900),
                ("overdue", 0), ("purchase", 50), ("payment", 200), ("close", 0),
                ("deposit", 100), ("reopen", 500)]:
    print(a.on(ev, amt))
```

Output:

```text
REJECTED open(100) in New
open(1000): New -> Active, balance 1000
purchase(300): Active -> Active, balance 700
REJECTED purchase(900) in Active
overdue(0): Active -> Suspended, balance 700
REJECTED purchase(50) in Suspended
payment(200): Suspended -> Active, balance 900
close(0): Active -> Closed, balance 900
REJECTED deposit(100) in Closed
reopen(500): Closed -> Active, balance 500
```

Notice: purchase of 900 is rejected (guard), purchase while Suspended is rejected, and deposit after closing is rejected.

## Worked example 2: order object in food delivery

```mermaid
stateDiagram-v2
  [*] --> Placed
  Placed --> Paid : payment success
  Placed --> Cancelled : payment failed
  Paid --> Preparing : restaurant accepts
  Paid --> Refunded : restaurant rejects
  Preparing --> OnTheWay : picked up
  OnTheWay --> Delivered : handover
  Delivered --> [*]
  Cancelled --> [*]
  Refunded --> [*]
```

## Sequence diagram as behavior

A sequence diagram shows messages between objects in time order.

```mermaid
sequenceDiagram
  actor C as Customer
  participant A as App
  participant O as OrderService
  participant P as PaymentGateway
  C->>A: place order
  A->>O: createOrder(items)
  O->>P: charge(amount)
  alt success
    P-->>O: ok
    O-->>A: confirmed
  else declined
    P-->>O: declined
    O-->>A: payment failed
  end
  A-->>C: show result
```

| Diagram | Shows | Best for |
|---|---|---|
| State | One object's life | Rules tied to status |
| Sequence | Many objects, one scenario | Collaboration and order of calls |
| Activity | Workflow and decisions | Business process |

## Worked example 3: test cases from the state table

Cover every valid transition once, then invalid events.

| Test | Start state | Event | Expected |
|---|---|---|---|
| 1 | New | open(1000) | Active |
| 2 | Active | purchase(300) | Active, balance 700 |
| 3 | Active | purchase(900) | rejected |
| 4 | Active | overdue | Suspended |
| 5 | Suspended | purchase(50) | rejected |
| 6 | Suspended | payment(200) | Active |
| 7 | Active | close | Closed |
| 8 | Closed | deposit(100) | rejected |
| 9 | Closed | reopen(500) | Active |

The same order appears in the program trace above, so the implementation passes these.

## Activity diagram alongside

Use an activity diagram when the question is workflow with decisions, for example "open account": collect details, check identity, take deposit, activate.

## Common mistakes

- Using actions as state names ("Purchase"). States are conditions ("Active").
- No initial state.
- Two transitions from one state on the same event with overlapping guards.
- Forgetting what happens on events not shown.

## Exam notes

**Memorise**

- [ ] `event [guard] / action`
- [ ] Difference between state and sequence diagrams

**Likely questions**

1. **What is a guard?**
   A boolean condition that must hold for the transition to occur.
2. **What is the initial pseudostate?**
   The filled circle marking where the object starts.
3. **Why model behaviour?**
   To define correct responses to events and derive test cases.
4. **How do you test a state model?**
   Cover every state and transition, plus invalid events.
