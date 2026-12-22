---
title: "Nature of Software, Software Engineering and Practice"
summary: "What software is, what software engineering adds to programming, the software process, and the principles of practice."
---

# Nature of Software, Software Engineering and Practice

## The idea in plain language

A program that works on your laptop is not the same thing as a product that thousands of people rely on for years. Software engineering is the discipline that closes that gap: it asks how to build the right thing, at a known cost, so that it keeps working when it changes.

## What software is

Software is more than code. It has three parts:

- **Programs**: instructions that run.
- **Data structures**: the information the programs work on.
- **Documentation**: descriptions of how to use, operate and change it.

### How software differs from hardware

| Point | Hardware | Software |
|---|---|---|
| How it is made | Manufactured, each unit has a cost | Developed once, copying is almost free |
| Failure cause | Wear, heat, dust | Design and coding defects, changes |
| Failure curve | Bathtub: high, low, high again | Should fall and stay flat, but rises after each change |
| Repair | Replace with a spare part | No spare part; the design itself must change |
| Building | Assembled from standard parts | Much is still custom built, more reuse over time |

Software does not wear out, but it **deteriorates**. Every change can add new defects. Before the failure rate settles, the next change arrives, so the minimum failure level slowly creeps up.

```mermaid
flowchart LR
  A["Release"] --> B["Defects found and fixed, failure rate falls"]
  B --> C["Change requested"]
  C --> D["Change adds new defects, failure rate spikes"]
  D --> B
```

### Application domains

| Domain | Example |
|---|---|
| System software | Compiler, operating system |
| Application software | Payroll, library system |
| Engineering and scientific | Weather simulation |
| Embedded | Washing machine controller |
| Product line | Accounting package sold to many firms |
| Web and mobile | Food delivery app |
| Artificial intelligence | Recommender, image classifier |

**Legacy software** is old software that still matters to the business. It is often poorly documented and hard to change, yet too valuable to drop.

## Software engineering

**Definition (IEEE):** the application of a systematic, disciplined, quantifiable approach to the development, operation and maintenance of software.

Three words to remember:

- **Systematic**: follows defined steps.
- **Disciplined**: the steps are actually followed.
- **Quantifiable**: cost, size and quality are measured.

### The layered view

| Layer (top to bottom) | Role |
|---|---|
| Tools | Automate the methods and the process (IDE, Git, test runner) |
| Methods | The technical how: modeling, design, testing techniques |
| Process | The framework that ties work together and allows control |
| Quality focus | The foundation: commitment to continuous improvement |

## Software process

A **process** is a set of activities, actions and tasks performed to create a work product.

- **Activity**: a broad goal, for example communication with stakeholders.
- **Action**: a group of tasks producing a major product, for example architectural design.
- **Task**: a small, well defined job, for example writing one unit test.

A process is **adaptable**. A two person college app and a bank's core system do not need the same ceremony.

## Software engineering practice

### Polya's problem solving steps, applied to software

1. **Understand the problem** (communication and analysis). Who are the stakeholders? What are the unknowns? Can it be split?
2. **Plan a solution** (modeling and design). Have you seen a similar problem? Is there a reusable component?
3. **Carry out the plan** (coding). Does the code follow the design? Is each part correct?
4. **Examine the result** (testing and quality). Can each part be tested? Does it meet all stakeholder needs?

### Hooker's seven principles

| No. | Principle | Meaning |
|---|---|---|
| 1 | The reason it all exists | Every decision should add value for users |
| 2 | Keep it simple | As simple as possible, but no simpler |
| 3 | Maintain the vision | Keep one consistent architecture |
| 4 | What you produce, others will consume | Write so that others can read and maintain it |
| 5 | Be open to the future | Do not box the system into today's assumptions |
| 6 | Plan ahead for reuse | Reuse saves cost only if designed for |
| 7 | Think | Clear thought before action gives better results |

### Software myths

| Myth | Reality |
|---|---|
| Management: we have a book of standards, so we are fine | The book helps only if it is current and used |
| Management: if we are late, add programmers | New people need training and add communication; a late project can get later (Brooks) |
| Customer: a general statement of objectives is enough to start | Vague requirements are a main cause of failure |
| Customer: change is easy because software is flexible | Change cost grows sharply the later it arrives |
| Practitioner: once the program runs, the job is done | Much of the total effort comes after first delivery |
| Practitioner: the only product is the working program | Models, documents and tests are products too |

## Worked example 1: communication paths

Why adding people costs effort. A team of $n$ people has $\frac{n(n-1)}{2}$ possible pairs.

| Team size | Pairs |
|---|---|
| 4 | $4 \times 3 / 2 = 6$ |
| 8 | $8 \times 7 / 2 = 28$ |
| 16 | $16 \times 15 / 2 = 120$ |

Doubling the team from 8 to 16 multiplies the pairs by about 4.3.

## Worked example 2: applying Polya to an online exam platform

A university wants online internal and semester exams.

1. **Understand**: students, faculty, IT staff and the exam office are stakeholders. Unknowns: how many sit at once, how subjective answers are marked.
2. **Plan**: split into authentication, question bank, paper generator, grader, reports. Reuse the university login.
3. **Carry out**: build login and question bank first, then paper generation.
4. **Examine**: test that two students never see the same order by mistake of seeding, that grading matches an answer key, and that a lost connection does not lose answers.

## Common mistakes

- Treating software engineering as only coding.
- Saying software wears out. It deteriorates because of change.
- Mixing up process (what and when) with method (how).
- Writing the IEEE definition without the three adjectives.

## Exam notes

**Memorise**

- [ ] Software = programs + data structures + documentation
- [ ] IEEE definition
- [ ] Layers: quality focus, process, methods, tools
- [ ] Polya's four steps and Hooker's seven principles
- [ ] Hardware and software failure curves

**Likely questions**

1. **Why does software not wear out?**
   It has no physical parts. Failures come from defects, and each change can add new ones.
2. **What is the foundation layer of software engineering?**
   Quality focus.
3. **Differentiate activity, action and task.**
   An activity is a broad goal, an action produces a major work product, a task is a small concrete job.
4. **Give one management myth and the reality.**
   Adding people to a late project speeds it up. It often delays it further because of training and communication overhead.
