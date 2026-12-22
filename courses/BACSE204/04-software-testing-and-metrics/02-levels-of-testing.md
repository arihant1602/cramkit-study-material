---
title: "Levels of Testing: Unit, Integration, Validation, System and Acceptance"
summary: "What each level tests, integration strategies with stubs and drivers, system test types and acceptance testing."
---

# Levels of Testing: Unit, Integration, Validation, System and Acceptance

## The idea in plain language

Test pieces first, then how they fit together, then whether the whole meets needs. Each level finds different defects.

## Unit testing

Tests the smallest unit (function or class), usually by the developer. It checks:

- Interface (parameters in and out)
- Local data structures
- Boundary conditions
- Independent paths
- Error handling paths

A **driver** calls the unit under test. A **stub** stands in for something it calls.

```mermaid
flowchart TD
  D["Driver"] --> U["Unit under test"]
  U --> S1["Stub A"]
  U --> S2["Stub B"]
```

### Worked example 1: unit test with stubs

The payment gateway and notifier are replaced by mock objects.

```python
import unittest
from unittest.mock import Mock

def place_order(cart_total, gateway, notifier):
    if cart_total <= 0:
        raise ValueError("empty cart")
    if not gateway.charge(cart_total):
        return "FAILED"
    notifier.send("order placed")
    return "PLACED"

class PlaceOrderTest(unittest.TestCase):
    def test_success_sends_message(self):
        gw, note = Mock(), Mock()          # stubs stand in for real services
        gw.charge.return_value = True
        self.assertEqual(place_order(250, gw, note), "PLACED")
        note.send.assert_called_once_with("order placed")

    def test_declined_payment(self):
        gw, note = Mock(), Mock()
        gw.charge.return_value = False
        self.assertEqual(place_order(250, gw, note), "FAILED")
        note.send.assert_not_called()

    def test_empty_cart(self):
        with self.assertRaises(ValueError):
            place_order(0, Mock(), Mock())

suite = unittest.defaultTestLoader.loadTestsFromTestCase(PlaceOrderTest)
r = unittest.TextTestRunner(stream=__import__("io").StringIO()).run(suite)
print(f"ran={r.testsRun} failures={len(r.failures)} errors={len(r.errors)}")
```

Output:

```text
ran=3 failures=0 errors=0
```

## Integration testing

Checks that units work together: interfaces, data passing, timing.

| Strategy | Order | Needs | Pros | Cons |
|---|---|---|---|---|
| Big bang | All at once | Nothing | Simple | Hard to locate errors |
| Top down | Main module first, then callees | Stubs | Early view of control | Stubs can be poor; low level tested late |
| Bottom up | Lowest modules first | Drivers | Easy to test critical low parts | Whole program appears late |
| Sandwich | Top down and bottom up to a middle layer | Both | Faster | More planning |

Depth first integration follows one path down; breadth first goes level by level.

**Smoke testing**: build daily and run a quick set of tests to catch show stoppers. It lowers integration risk.

### Worked example 2: counting stubs and drivers

```mermaid
flowchart TD
  A["A"] --> B["B"]
  A --> C["C"]
  B --> D["D"]
  B --> E["E"]
  C --> F["F"]
```

- **Top down** starting at A: stubs needed for B, C first, then D, E, F as they are reached. Each non root module needs a stub at some step: 5.
- **Bottom up**: D, E, F need drivers; then B and C need one driver each until A exists: 5 drivers (one per module except A).

## Validation testing

Checks that the software meets requirements, using black box tests against the specification and a **configuration review** to make sure all items are present and catalogued.

## System testing

Tests the complete system with its environment.

| Type | Question |
|---|---|
| Recovery | Does it restart correctly after failure? |
| Security | Can it resist misuse and attack? |
| Stress | How does it behave beyond normal load? |
| Performance | Response and throughput in normal use |
| Deployment (configuration) | Works on each supported platform? |
| Usability | Can people use it? |
| Compatibility | With other systems and versions |

**Load** tests expected volume; **stress** pushes past it; **soak** runs long to find leaks.

## Acceptance testing

The customer or users decide whether to accept.

| Type | Who and where | Purpose |
|---|---|---|
| Alpha | Users at developer's site, developer watching | Find problems in a controlled setting |
| Beta | Users at their own sites | Real conditions |
| Contract | Against contract criteria | Formal sign off |
| Regulatory | Against laws and standards | Compliance |
| Operational | By operations staff | Backup, restore, maintenance |
| User acceptance (UAT) | Business users | Fit for daily work |

## Summary

| Level | Based on | Who |
|---|---|---|
| Unit | Component design and code | Developer |
| Integration | Architecture | Developer or testers |
| Validation | Requirements | Independent testers |
| System | System requirements | Testers |
| Acceptance | User needs | Customer |

## Integration test case, example

Unit tests passed for the cart and the payment service. Integration test: cart sends the amount in rupees, payment expects paise. A 250 rupee order charges 2.50. Only a test across the interface finds this, because each unit matched its own assumption.

## Worked example 3: integration plan for the food delivery app

| Build | Added | Test focus | Stubs needed |
|---|---|---|---|
| 1 | Order service and database | Save and read an order | Payment, notification |
| 2 | Payment service | Charge and failure paths | Notification |
| 3 | Notification service | Messages after each status | External SMS provider only |

## Entry and exit criteria

Each level should say when it starts and stops.

| Level | Entry | Exit |
|---|---|---|
| Unit | Code compiles | All unit tests pass, target coverage met |
| Integration | Units pass | No open interface defect of high severity |
| System | Build installed on test environment | Planned cases run, no critical defect |
| Acceptance | System exit met | Customer signs |

## Common mistakes

- Swapping stubs and drivers.
- Calling load testing and stress testing the same.
- Thinking alpha is by customers at their site.
- Skipping integration tests because unit tests pass.

## Exam notes

**Memorise**

- [ ] Stub replaces called module; driver calls the unit
- [ ] Four integration strategies
- [ ] Alpha versus beta

**Likely questions**

1. **What needs stubs, top down or bottom up?**
   Top down needs stubs; bottom up needs drivers.
2. **What is smoke testing?**
   A quick daily check that the build's main functions work.
3. **Alpha versus beta testing?**
   Alpha at the developer's site with developers present; beta at user sites without them.
4. **Name three system test types.**
   Recovery, security, performance.
