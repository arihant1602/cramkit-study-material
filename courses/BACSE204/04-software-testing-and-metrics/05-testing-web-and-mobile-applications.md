---
title: "Testing Web and Mobile Applications"
summary: "Test dimensions for web and mobile apps, with functional and non-functional test cases for a railway booking system."
---

# Testing Web and Mobile Applications

## The idea in plain language

A web or mobile app runs on many browsers, devices and networks and serves many people at once. Testing must cover quality dimensions beyond function.

## Testing web applications

| Test | Checks |
|---|---|
| Content | Spelling, correctness, data shown matches database |
| Interface | Forms, client side scripts, cookies, sessions |
| Usability | Easy navigation, readable |
| Navigation | Links, redirects, bookmarks, back button |
| Component (function) | Business functions |
| Configuration and compatibility | Browsers, OS, screen sizes |
| Security | Injection, cross site scripting, authentication, authorisation, encryption |
| Performance | Load, stress, spike, endurance |
| Accessibility | Keyboard and screen reader use |

A common order: content and interface first, then navigation and components, then configuration, security and performance.

## Testing mobile applications

Extra challenges:

- **Device fragmentation**: many screen sizes, OS versions, makers.
- **Networks**: 2G to Wi-Fi, switching, offline.
- **Interrupts**: calls, notifications, low battery, app in background.
- **Gestures**: tap, swipe, pinch, rotate.
- **Resources**: battery, memory, storage, heat.
- **Permissions**: camera, location, denied paths.
- **Install, update, uninstall**.

| App type | Description |
|---|---|
| Native | Built for one platform |
| Web | Runs in the browser |
| Hybrid | Web content in a native shell |

**Emulators and simulators** are fast and cheap; **real devices** catch hardware and network behaviour. Use both.

## Worked example 1: railway ticket booking, functional test cases

| ID | Scenario | Input | Expected |
|---|---|---|---|
| F1 | Search trains | valid source, destination, date | list with availability |
| F2 | Same source and destination | Chennai, Chennai | validation error |
| F3 | Past date | yesterday | rejected |
| F4 | Book up to limit | 6 passengers | accepted |
| F5 | Above limit | 7 passengers | rejected |
| F6 | Payment success | valid test card | e-ticket with PNR |
| F7 | Payment failure | declined card | no ticket, seat released |
| F8 | Cancel confirmed ticket | PNR | refund per rule, seat freed |
| F9 | Status update | delayed train | user notified |

## Worked example 2: non-functional test cases

| ID | Type | Test | Pass criterion (assumed target) |
|---|---|---|---|
| N1 | Load | 10000 concurrent searches | 95th percentile under 2 s |
| N2 | Stress | ramp to 3 times peak | degrades gracefully, no data loss |
| N3 | Spike | booking window opening | queue works, no double booking |
| N4 | Security | SQL injection in search box | input treated as data |
| N5 | Security | open another user's PNR by changing id | access denied |
| N6 | Recovery | kill a server during payment | exactly one charge, state consistent |
| N7 | Compatibility | 3 browsers, 2 Android, 1 iOS | same behaviour |
| N8 | Usability | first time user books | done within 4 minutes |
| N9 | Mobile interrupt | incoming call during payment | resumes or fails cleanly |

**Last seat race** test: two users submit for the final seat at once; exactly one succeeds. It checks locking, a defect that single user tests never show.

### Performance arithmetic

If 10000 users each send one request every 20 s, the arrival rate is $10000/20 = 500$ requests per second. With average response time 0.8 s, Little's law gives about $500 \times 0.8 = 400$ requests in the system at once.

## Test levels for a web app

| Level | Tool type | Example check |
|---|---|---|
| Unit | pytest, Jest | Fare calculation |
| API | Postman, HTTP client | Booking endpoint rejects 7 passengers |
| UI | Selenium | User completes a booking |
| Load | JMeter, Locust | Behaviour at peak |

## Security checks in words

- **Injection**: enter quote characters and query fragments; the app must treat them as text.
- **Cross site scripting**: enter a script tag in a name; it must show as text.
- **Session**: after logout, the back button must not reveal the booking page data.
- **Transport**: every page with personal data uses HTTPS.

Do security testing only on systems you are authorised to test.

## Network conditions for mobile

| Condition | Expected behaviour |
|---|---|
| Slow network | Spinner, no duplicate request on double tap |
| Lost mid payment | On reconnect, show the true status, never charge twice |
| Wi-Fi to mobile data | Session continues |

## Common mistakes

- Testing only on one browser or one phone.
- Using real payment data in testing.
- Writing "app should be fast" instead of a measurable criterion.
- Skipping offline and interrupt cases.

## Exam notes

**Memorise**

- [ ] Web test types
- [ ] Mobile challenges
- [ ] Functional versus non-functional examples

**Likely questions**

1. **Why test mobile apps on real devices?**
   Sensors, battery, network and vendor differences are not emulated fully.
2. **Load versus stress testing?**
   Load checks expected volume; stress goes beyond it.
3. **Give two security tests for web.**
   SQL injection and unauthorised access to another user's data.
4. **What is compatibility testing?**
   Checking behaviour across browsers, devices and OS versions.
