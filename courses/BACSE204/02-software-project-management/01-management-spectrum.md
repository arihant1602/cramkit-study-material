---
title: "The Management Spectrum: People, Product, Process, Project"
summary: "The four Ps of software project management, team structures, communication, and the W5HH questions."
---

# The Management Spectrum: People, Product, Process, Project

## The idea in plain language

Managing software is managing four things that all start with P. Get the **people** right, understand the **product**, choose the **process**, and steer the **project**. The order matters: a great process cannot rescue a confused team building an undefined product.

## People

### Stakeholders

| Stakeholder | Concern |
|---|---|
| Senior managers | Business goals, budget |
| Project (technical) managers | Plan, team, delivery |
| Practitioners | Technical work |
| Customers | Requirements, value for money |
| End users | Ease of use |

### Team leadership

A practical view (the **MOI** model of leadership) needs:

- **Motivation**: encourage people to produce their best.
- **Organisation**: shape processes so ideas become products.
- **Ideas or innovation**: encourage creativity within limits.

Good leaders also solve problems, keep a managerial identity, reward achievement and read people.

### Team structures (Mantei)

| Structure | Decisions | Communication | Good for |
|---|---|---|---|
| Democratic decentralised | Group consensus, rotating leader | Horizontal | Hard, novel problems |
| Controlled decentralised | A leader coordinates sub groups | Both | Larger, modular work |
| Controlled centralised (chief programmer) | Leader decides | Vertical | Simple, well understood work with tight deadlines |

Constantine adds paradigms: **closed** (hierarchy), **random** (loose, innovative), **open** (mix of both) and **synchronous** (split by problem, little communication).

### Team toxicity

Watch for a frenzied atmosphere, friction, a poorly coordinated process, unclear roles and repeated exposure to failure. **Jelled** teams have a shared identity and are far more productive than the sum of their members.

### Communication cost

With $n$ people there are $\dfrac{n(n-1)}{2}$ channels. Keep teams small.

## Product

Before planning, establish **software scope**:

- **Context**: where the software sits and what constraints it has.
- **Information objectives**: what data goes in and out.
- **Function and performance**: what it does, how fast.

Then **decompose the problem**: break functions until each is small enough to estimate. Example: "manage orders" becomes "place order, change order, cancel order, track order".

## Process

Pick a process model to suit the product and team, then **meld product and process**: for every major product function, list the framework activities it needs. This grid feeds the work breakdown structure.

## Project

Signs a project is in trouble (commonly listed):

- Developers do not understand customer needs.
- Scope is poorly defined; changes are badly managed.
- Chosen technology changes; business needs change.
- Deadlines are unrealistic; users resist.
- Sponsorship is lost; team lacks skills.

Ways to avoid this: start on the right foot, keep momentum, track progress, make smart decisions, and do a postmortem.

### The W5HH principle (Boehm)

Ask these to plan a project.

| Question | Meaning |
|---|---|
| Why is the system being developed? | Business reason |
| What will be done? | Task set |
| When? | Schedule |
| Who is responsible? | Owners |
| Where are they organisationally located? | Customers and users also have roles |
| How will the job be done, technically and managerially? | Strategy |
| How much of each resource is needed? | Estimates |

## Worked example 1: the four Ps for an online exam platform

| P | Decision |
|---|---|
| People | 6 developers in two controlled decentralised sub teams (exam engine, administration), faculty as customers |
| Product | Scope: authentication, question bank, paper generation, grading, reports; 500 simultaneous students |
| Process | Scrum, two week sprints, early load testing |
| Project | 5 months; risks reviewed every sprint; pilot in sprint 8 |

## Worked example 2: communication and Brooks

A team of 6 has $6 \times 5 / 2 = 15$ channels. Adding 3 people gives $9 \times 8 / 2 = 36$, which is 2.4 times as many channels for 1.5 times the people. Some of the new effort goes into training and coordination. This is why adding staff to a late project can delay it further (Brooks's law).

If the 6 are split into two groups of 3 with one link person each: channels are $3 + 3 + 1 = 7$ instead of 15.

## Software team coordination

Coordination methods, from most to least formal:

| Method | Example |
|---|---|
| Formal impersonal | Specifications, tracking tools, change requests |
| Formal interpersonal | Reviews, status meetings |
| Informal interpersonal | Stand ups, chats, pairing |
| Electronic | Email, chat, video |
| Network | Talking to people outside the team |

Large teams need more of the first two; small co located teams rely on the third.

## Decomposing the product and the process together

The grid below is the meld of product and process. Each cell becomes tasks in the plan.

| Function | Communication | Modeling | Construction | Deployment |
|---|---|---|---|---|
| Question bank | Faculty interview | Class diagram | Code and unit test | Import old questions |
| Paper generation | Rules for randomness | Activity diagram | Algorithm and test | Trial paper |
| Grading | Marking scheme | State diagram | Auto grader | Compare with manual marks |

## Keeping a project on track

- **Right start**: clear objectives and a team that has what it needs.
- **Momentum**: incentives, few staff changes, quality from the first task.
- **Track progress**: review work products as they finish.
- **Smart decisions**: prefer reuse, standard interfaces and simple solutions.
- **Postmortem**: record lessons while memory is fresh.

## Common mistakes

- Writing only the four names without what each involves.
- Treating scope as a feature list with no performance limits.
- Choosing a team structure without looking at problem difficulty.
- Using W5HH as a memory trick but not answering the questions.

## Exam notes

**Memorise**

- [ ] People, product, process, project
- [ ] MOI; three team structures; channel formula
- [ ] W5HH questions

**Likely questions**

1. **Name the four Ps.**
   People, product, process, project.
2. **Which team structure suits an innovative, difficult problem?**
   Democratic decentralised.
3. **State Brooks's law.**
   Adding manpower to a late software project makes it later.
4. **What does W5HH stand for?**
   Why, what, when, who, where, how, how much.
