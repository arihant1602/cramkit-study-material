---
title: "Testing Web and Mobile Applications, Automation Tools"
summary: "Web and mobile test types, their differences, automation and common tools."
---

# Testing Web and Mobile Applications, Automation Tools

## The idea in plain language

Web and mobile apps run in many environments the developer does not control, so testing must cover content, navigation, devices, networks and security.

## Web application testing

| Area | Checks |
|---|---|
| Content | Accuracy, consistency, data from database |
| Function | Forms, links, business rules |
| Usability | Understandability, layout, accessibility |
| Navigation | Every link and path, bookmarks, errors |
| Interface | Client server messages, API, sessions |
| Configuration / compatibility | Browsers, operating systems, screen sizes |
| Performance | Load, stress, soak |
| Security | Injection, cross site scripting, authentication, HTTPS |

Order of work: review content, interface and design models, unit test components, test navigation, configurations, security and performance, then user testing.

## Mobile application testing

Extra concerns: many devices and OS versions; touch gestures and rotation; limited battery, memory and storage; unreliable networks (offline, 2G to Wi-Fi switching); interruptions (calls, notifications); permissions; install and upgrade; sensors such as GPS and camera. Test on **emulators** for breadth and **real devices** for truth; device clouds give many models.

## Web against mobile

| | Web | Mobile |
|---|---|---|
| Delivery | Server updates instantly | App store release, old versions live on |
| Variation | Browsers | Devices and OS |
| Network | Usually stable | Changing |
| Input | Mouse, keyboard | Touch, sensors |

## Test automation

Automate stable, repetitive, data driven tests (regression, smoke, load). Keep exploratory and usability testing manual.

**Test pyramid**: many unit tests, fewer service tests, few UI tests.

| Tool | Use |
|---|---|
| Selenium, Playwright, Cypress | Web UI |
| Appium | Cross platform mobile UI (Android, iOS, hybrid) |
| Espresso (Android), XCUITest (iOS) | Native mobile UI |
| JUnit, pytest | Unit |
| Postman, REST Assured | API |
| JMeter, LoadRunner | Load |
| OWASP ZAP, Burp Suite | Security |

## Worked example: a delivery app

| Scenario | Device or condition | Expected |
|---|---|---|
| Place order, network drops at payment | Toggle airplane mode | Order not duplicated, clear retry message |
| Incoming call during checkout | Real phone | Cart preserved |
| Rotate on address form | Tablet and phone | Typed data kept |
| Deny location permission | Android, iOS | Manual address entry offered |
| 1,000 users browse | JMeter | p95 under 2 s |

**Automation return:** manual regression 16 hours per release; script writing 80 hours; each automated run needs 1 hour of attention. Saving per release $= 15$ hours, break even after $80/15 = 5.33$, so the 6th release.

## WebApp testing dimensions

```mermaid
flowchart LR
  C["Content"] --> I["Interface"] --> N["Navigation"] --> Co["Component"] --> Cf["Configuration"] --> P["Performance and security"]
```

## Load, stress, soak and spike

| Test | Load applied |
|---|---|
| Load | Expected peak |
| Stress | Beyond peak until failure |
| Soak | Normal load for hours, finds leaks |
| Spike | Sudden jump |

## Automation script sketch (Playwright style)

```text
open shop page
search "shoes"
add first item to cart
checkout with test card
assert page shows "Order confirmed"
```

Scripts should use stable element identifiers, create their own test data and clean up afterwards.

## Common mistakes

- Testing only on an emulator or one browser.
- Automating a changing screen too early.
- Forgetting upgrade tests.

## Exam notes

**Memorise**

- [ ] Web test areas
- [ ] Mobile specific concerns
- [ ] Appium against Selenium

**Likely questions**

1. **Which tool for mobile UI across platforms?**
   Appium.
2. **Why is compatibility testing needed?**
   Behaviour differs across browsers and devices.
3. **What not to automate?**
   One time and usability checks.
