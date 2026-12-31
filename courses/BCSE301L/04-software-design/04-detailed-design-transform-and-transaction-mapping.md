---
title: "Detailed Design: Transform and Transaction Mapping"
summary: "Turning a data flow diagram into a structure chart, plus notations for detailed design."
---

# Detailed Design: Transform and Transaction Mapping

## The idea in plain language

**Structured design** converts a DFD into a **structure chart** (a tree of modules that call one another). The method depends on the shape of the data flow.

## Two kinds of flow

- **Transform flow**: data enters (**incoming**), is changed by a central part (**transform centre**), leaves (**outgoing**).
- **Transaction flow**: one item (the transaction) arrives at a **transaction centre**, which sends it down **one of several action paths**.

| | Transform | Transaction |
|---|---|---|
| Shape | Pipeline | Hub with branches |
| Example | Compute a payslip | Menu: deposit, withdraw, enquiry |
| Top module | Coordinates input, process, output | Dispatcher |

## Transform mapping steps

1. Review the fundamental system model (context diagram).
2. Refine the DFD to level 2 or 3.
3. Decide whether the flow is transform or transaction.
4. Mark **incoming** and **outgoing** boundaries, isolating the transform centre.
5. **First level factoring**: a controller with input, transform and output controllers.
6. **Second level factoring**: map each bubble to a module.
7. Refine using cohesion and coupling heuristics.

## Worked example 1: home security monitoring

Sensors are read, values formatted and checked, configured limits looked up, then alarm and phone signals produced.

```text
read sensor -> format reading | compare with limits, select action | format alarm -> ring, dial
  incoming                         transform centre                      outgoing
```

```mermaid
flowchart TB
  M["Monitor sensors (main)"] --> I["Input controller"]
  M --> T["Alarm condition controller"]
  M --> O["Output controller"]
  I --> I1["Read sensor"]
  I --> I2["Format reading"]
  T --> T1["Get limits"]
  T --> T2["Compare and select"]
  O --> O1["Sound alarm"]
  O --> O2["Dial phone"]
```

## Transaction mapping steps

1 to 3 as above. 4. Find the **transaction centre** and the flow type of each action path. 5. Map to a structure with a **reception branch** (gets and classifies) and a **dispatch branch** with one module per action. 6. Factor each path (often by transform mapping). 7. Refine.

## Worked example 2: ATM

```mermaid
flowchart TB
  A["ATM controller"] --> R["Get and classify request"]
  A --> D["Dispatcher"]
  D --> W["Withdraw"]
  D --> B["Balance enquiry"]
  D --> T["Transfer"]
  W --> W1["Check funds"]
  W --> W2["Dispense cash"]
```

A food ordering system where each request (new order, cancel, track) follows its own path is **transaction** flow; within "new order" the validate, price, confirm chain is **transform** flow. Large systems mix both.

## Component level notations

- **Flowcharts**, **decision tables**, **pseudocode (PDL)**.

### Decision table example: discount rule

| Condition | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| Member | Y | Y | N | N |
| Total at least 1000 | Y | N | Y | N |
| Discount | 15% | 5% | 10% | 0% |

For $n$ yes or no conditions there are $2^n$ rules; here $2^2 = 4$.

## Worked example 3: payslip by transform mapping

DFD: read timesheet, validate, **compute gross and tax**, format slip, print.

- Incoming: read timesheet, validate.
- Transform centre: compute gross, compute tax, compute net.
- Outgoing: format slip, print.

Structure chart: `Main` calls `Get valid timesheet`, then `Compute pay`, then `Produce slip`. Data moves **up** from input modules and **down** to output modules, so arrows on the chart carry valid timesheet, pay record and slip.

## Pseudocode (PDL) for the transform

```text
procedure compute_pay(sheet)
    gross = sheet.hours * sheet.rate
    if gross > 50000 then tax = 0.1 * gross
    else tax = 0
    return gross - tax
end
```

## Heuristics after mapping

Split modules with several jobs, merge those that only pass data through, reduce fan-out where one controller does too much, and keep a module's effects inside the modules it controls.

## Common mistakes

- Drawing a structure chart that mirrors execution order as a chain.
- Putting processing in the top module.
- Treating a single "if" as transaction flow.

## Exam notes

**Memorise**

- [ ] Transform and transaction definitions
- [ ] Factoring levels

**Likely questions**

1. **What is a transaction centre?**
   The point where one of several paths is chosen.
2. **Output of mapping?**
   A structure chart.
3. **Rules in a table of 3 conditions?**
   8.
