---
title: "Object Oriented Testing"
summary: "How testing changes for classes, inheritance and polymorphism, with class integration strategies."
---

# Object Oriented Testing

## The idea in plain language

In OO software the unit is the **class**, whose behaviour depends on **state** and on the order of method calls.

## Levels

| Level | Focus |
|---|---|
| Method | Single operation |
| Class (unit) | Operations together, states |
| Cluster / integration | Collaborating classes |
| System | Use cases |

## Why it differs

- **Encapsulation** hides state: check through public methods.
- **Inheritance**: inherited methods must be retested in the new context.
- **Polymorphism**: one call may run many methods, so test each binding.

## Class testing methods

- **Random testing**: random valid call sequences.
- **Partition testing**: by state (methods that change state or not), by attribute used, or by category.
- **State based testing**: cover every state transition.
- **Fault based testing**: aim at likely mistakes.

## Integration strategies

| Strategy | Idea |
|---|---|
| Thread based | All classes needed for one input or event |
| Use based | Independent classes first, then dependents |
| Cluster testing | A group of collaborating classes together |

Scenario based tests come from **use cases**.

## Worked example: state testing of an account

```python
class Account:
    def __init__(self):
        self.balance, self.open = 0, True

    def deposit(self, x):
        if not self.open or x <= 0:
            raise ValueError
        self.balance += x

    def withdraw(self, x):
        if not self.open or x <= 0 or x > self.balance:
            raise ValueError
        self.balance -= x

    def close(self):
        if self.balance != 0:
            raise ValueError
        self.open = False

a = Account()
a.deposit(100)
a.withdraw(100)
a.close()
print(a.balance, a.open)
try:
    a.deposit(5)
except ValueError:
    print("rejected after close")
```

Output:

```text
0 False
rejected after close
```

| Test | Sequence | Expected |
|---|---|---|
| T1 | open, deposit, withdraw all, close | Closed, balance 0 |
| T2 | close with money left | Error |
| T3 | deposit after close | Error |
| T4 | withdraw more than balance | Error |

## Integration test cases for a user story

"As a resident I arm the alarm with a password." (home security)

| Case | Steps | Check across components |
|---|---|---|
| I1 | Correct password, arm | Panel calls controller, sensors activated |
| I2 | Wrong password 3 times | Lockout, alert sent |
| I3 | Arm while a door is open | Sensor reports open, arming refused |
| I4 | Trigger sensor when armed | Alarm and notification fire |

## Fault based testing

Guess likely faults from the design, such as calling methods in the wrong order, passing the wrong object, or a subclass overriding a method with a different contract, and write tests to expose them.

## Inheritance retesting rule

If class `B` extends `A` and overrides `m`, test `B.m` and also every inherited method of `A` that calls `m`, since its behaviour has changed.

## Web and mobile systems

OO ideas apply to web and mobile apps through their classes and event handlers: test view models and services as units, test screen to service collaboration as clusters, and test use cases end to end. Web adds browser and session variation; mobile adds lifecycle events (pause, resume, kill) that change object state.

## Common mistakes

- Testing only each method in isolation.
- Assuming inherited methods need no retest.
- Ignoring call order.

## Exam notes

**Memorise**

- [ ] Thread, use, cluster strategies
- [ ] Random and partition testing

**Likely questions**

1. **Smallest OO unit?**
   The class.
2. **Effect of polymorphism?**
   Every possible binding should be exercised.
3. **Use based testing?**
   Start with classes that use few others.
