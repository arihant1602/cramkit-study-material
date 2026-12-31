---
title: "Software Requirements and Their Types"
summary: "User and system requirements, functional, non-functional and domain requirements, and stakeholders."
---

# Software Requirements and Their Types

## The idea in plain language

A **requirement** states what the system must do or how well it must do it. Get these wrong and even perfect code is useless.

## User and system requirements

| | User requirements | System requirements |
|---|---|---|
| Audience | Customers, users | Developers, testers |
| Style | Natural language, plain | Detailed, precise |
| Example | "Students can register for courses" | "The system shall reject a registration if the chosen slots overlap" |

## Functional, non-functional, domain

- **Functional**: services the system provides, reactions to inputs.
- **Non-functional**: constraints on those services (speed, security, usability).
- **Domain**: rules from the application field (credit limits per semester, GST rules on invoices).

### Kinds of non-functional requirements

| Group | Examples |
|---|---|
| Product | Performance, reliability, usability, security, portability, space |
| Organisational | Delivery date, standards, language to use |
| External | Legal, ethical, interoperability, privacy law |

Non-functional requirements must be **verifiable**.

| Vague | Testable |
|---|---|
| Fast | 95 percent of searches return within 2 s with 1,000 users |
| Reliable | Availability at least 99.5 percent per month |
| Easy to use | A new user places an order within 3 minutes without help |
| Secure | Passwords stored only as salted hashes; lock after 5 failures |

## Stakeholders

Anyone affected by or affecting the system. **Primary (direct)** users interact with it; **secondary (indirect)** ones benefit or are affected.

## Worked example: online food delivery

**Stakeholders:** direct: customer, restaurant, delivery agent, support staff. Indirect: owners, payment provider, food safety regulator.

| Functional | Non-functional |
|---|---|
| FR1 Customer registers and logs in | NFR1 Menu loads within 2 s |
| FR2 Customer searches restaurants | NFR2 Available 99.9 percent |
| FR3 Customer places and pays for order | NFR3 Card data handled only by the gateway |
| FR4 Restaurant accepts or rejects order | NFR4 Works on Android and iOS |
| FR5 Customer tracks the delivery agent | NFR5 Supports 5,000 concurrent orders |

### Why classification matters

Suppose "location updates every 5 seconds" is filed as a nice screen feature instead of a performance requirement. The design may poll the database directly, which fails at scale, and the fix means changing the architecture. Non-functional requirements shape **architecture**, so missing them is expensive.

## Telling them apart

Ask: does it describe an action the system performs (functional) or a quality or constraint on the actions (non-functional)? One non-functional need often produces functional ones: "secure" leads to "the system shall require login".

## Good requirement qualities

Correct, unambiguous, complete, consistent, ranked, verifiable, modifiable, traceable.

## Volere style requirement card

| Field | Example |
|---|---|
| Id | NFR-07 |
| Type | Performance |
| Description | Search results appear quickly |
| Rationale | Users leave slow pages |
| Fit criterion | 95 percent within 2 s with 1,000 users |
| Priority | Must |

The **fit criterion** is what makes it testable.

## Turning vague statements into requirements

| Customer says | Functional | Non-functional |
|---|---|---|
| "Keep my account safe" | The system shall support OTP login | OTP expires after 5 minutes |
| "Don't lose my order" | The system shall save the cart | No confirmed order is lost on server failure |
| "Work for everyone" | Offer language selection | Meets WCAG 2.1 AA contrast |

## Stakeholders for a telephone directory system

Public searchers, business and individual customers, company staff who update entries (primary); the accounting system team, network administrators and regulators (secondary).

## Common mistakes

- Writing design as a requirement ("use a MySQL index").
- Unmeasurable adjectives.
- Listing only customers as stakeholders.

## Exam notes

**Memorise**

- [ ] User against system requirements
- [ ] Three non-functional groups
- [ ] Qualities of a good requirement

**Likely questions**

1. **Is "encrypt data at rest" functional?**
   It is a non-functional security constraint.
2. **Give a domain requirement.**
   Banking: transfers above a limit need extra verification.
3. **Why are NFRs important?**
   They often decide the architecture and can make the system unusable if missed.
