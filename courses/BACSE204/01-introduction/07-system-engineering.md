---
title: "System Engineering"
summary: "How software fits into a larger system of hardware, people, data and procedures, and how system views are refined."
---

# System Engineering

## The idea in plain language

Software never works alone. A railway booking system includes servers, networks, payment banks, counter staff, rules for refunds and backup procedures. **System engineering** designs the whole, decides what each part does, and only then does software engineering build the software part.

## What is a computer based system

A set of elements organised to achieve a goal by processing information:

| Element | Railway booking example |
|---|---|
| Software | Booking application, payment integration |
| Hardware | Servers, kiosks, printers |
| People | Passengers, clerks, administrators |
| Database | Trains, seats, bookings |
| Documentation | Manuals, operating guides |
| Procedures | Refund rules, what to do when the network fails |

A system can contain smaller systems (**subsystems**); each is a system at its own level.

## The system hierarchy

Work from the broad view down:

1. **World view**: the whole business and its domains.
2. **Domain view**: one area of interest.
3. **Element view**: the elements of that domain (software, hardware, people).
4. **Detailed view**: the construction of each element.

```mermaid
flowchart TD
  W["World view: railway operations"] --> D["Domain view: ticketing"]
  D --> E["Element view: software, hardware, people, data"]
  E --> S["Detailed view: seat allocation module"]
```

## Two forms of system engineering

| Form | Context | Goal |
|---|---|---|
| Business process engineering | An organisation's information needs | Define data, application and technology architectures |
| Product engineering | A product such as a phone or car | Allocate requirements across components and integrate |

## Steps in system engineering

1. Identify stakeholders and the problem.
2. Gather and analyse system requirements.
3. Design the system architecture.
4. **Allocate** functions to software, hardware and people.
5. Develop each element.
6. Integrate and test the whole system.
7. Deploy, operate and retire.

## System modeling

Models help by showing **processes**, **inputs and outputs**, and **interfaces**. Restraining factors to state:

- **Assumptions**: reduce the number of possible variations.
- **Simplifications**: make the model tractable.
- **Limitations**: bound the system.
- **Constraints**: guide how it is built.
- **Preferences**: favoured data, functions or technology.

## Worked example 1: allocation

"A passenger should get a ticket in under 60 seconds at a station."

| Function | Allocated to | Time budget (s) |
|---|---|---|
| Choose journey | Person and kiosk screen | 30 |
| Check availability | Software and database | 3 |
| Payment | Bank gateway | 20 |
| Print ticket | Printer hardware | 5 |
| Total | | 58 |

The budget $30 + 3 + 20 + 5 = 58$ s leaves 2 s of margin. If the bank takes 30 s, the total is 68 s and the requirement fails even though the software is fast. System engineering catches this.

## Worked example 2: series reliability of elements

The kiosk works only if software (availability 0.99), network (0.98) and printer (0.95) all work.

$$A = 0.99 \times 0.98 \times 0.95 = 0.9217$$

A second printer that can take over raises the printer part to $1 - (0.05)^2 = 0.9975$, giving $0.99 \times 0.98 \times 0.9975 = 0.9678$. Improving the weakest element helps most.

## Software engineering within system engineering

| Point | System engineering | Software engineering |
|---|---|---|
| Scope | Whole system | Software elements |
| Early question | Which element does what? | How is the software built? |
| Output | System requirements and architecture | Software requirements, design, code |

## System requirements to software requirements

| System requirement | Allocated to | Derived software requirement |
|---|---|---|
| No seat is sold twice | Software and database | Seat updates must be atomic |
| Tickets available during power cuts of 30 minutes | Hardware (battery backup) | Save session state to disk |
| Staff can issue refunds only with approval | People and procedures | Require a supervisor login for refunds |

## Business process engineering layers

1. **Data architecture**: the business objects (train, passenger, booking) and their relations.
2. **Application architecture**: which programs transform that data.
3. **Technology architecture**: hardware and network that run them.

## Trade off example

A fraud check can be done by software (instant, rule based) or by staff (slower, better judgement). Allocation might be: software screens every payment and passes doubtful ones to a person. This choice creates a new software requirement (a review queue) and a new procedure.

## System integration and test

Elements are integrated gradually, as software modules are: software with test hardware first, then with the real network, then with staff following the procedures. Defects at this stage often lie in the **interfaces** between elements, such as a printer that reports success before printing.

## Common mistakes

- Starting to code before functions are allocated to elements.
- Ignoring people and procedures as parts of the system.
- Testing software alone and calling it system testing.
- Assuming parts in series average their availability. They multiply.

## Exam notes

**Memorise**

- [ ] Six system elements: software, hardware, people, database, documentation, procedures
- [ ] Hierarchy: world, domain, element, detail
- [ ] Business process engineering and product engineering

**Likely questions**

1. **List the elements of a computer based system.**
   Software, hardware, people, database, documentation and procedures.
2. **What is allocation?**
   Assigning each system function to a particular element.
3. **Why does system engineering precede software engineering?**
   Software requirements come from the role software plays in the whole system.
