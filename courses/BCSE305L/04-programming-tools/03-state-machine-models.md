---
title: "State Machine Models (FSM)"
summary: "Finite state machines, Moore and Mealy forms, design steps, transition tables, C implementation and worked controllers."
---

# State Machine Models (FSM)

## The idea

Reactive systems wait, notice an event, act and change what they are waiting for. A **finite state machine** describes this exactly: the system is always in one of a fixed set of states.

## Definition

An FSM has a finite set of **states**, a set of **events** (inputs), a **transition function**, a set of **actions** (outputs) and an **initial state**.

| Type | Output depends on | Note |
| --- | --- | --- |
| Moore | State only | Outputs stable, often more states |
| Mealy | State and input | Fewer states, reacts sooner |

## Design steps

1. List the inputs, events and outputs.
2. Name the states (situations the system can rest in).
3. Draw transitions labelled **event / action**.
4. Mark the start state.
5. Write the transition table.
6. Check every state for every event, including faults and timeouts.

## Worked example 1: water pump

A pump fills a tank. It starts when the level falls to 20 cm and stops at 80 cm. A dry sump raises a fault.

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Pumping : level at or below 20 / motor on
    Pumping --> Idle : level at or above 80 / motor off
    Pumping --> Fault : sump dry / motor off, alarm
    Fault --> Idle : reset
```

| Present state | Event | Next state | Action |
| --- | --- | --- | --- |
| Idle | level at or below 20 | Pumping | motor on |
| Pumping | level at or above 80 | Idle | motor off |
| Pumping | sump dry | Fault | motor off, alarm |
| Fault | reset | Idle | alarm off |

The two thresholds give **hysteresis**, so the motor does not switch rapidly.

### C implementation

```c
#include <stdio.h>

enum state { IDLE, PUMPING, FAULT };

enum state step(enum state s, int level, int dry, int reset)
{
    switch (s) {
    case IDLE:
        return level <= 20 ? PUMPING : IDLE;
    case PUMPING:
        if (dry) return FAULT;
        return level >= 80 ? IDLE : PUMPING;
    default:
        return reset ? IDLE : FAULT;
    }
}

int main(void)
{
    int level[] = {50, 20, 45, 80, 60};
    const char *name[] = {"Idle", "Pumping", "Fault"};
    enum state s = IDLE;
    int i;
    for (i = 0; i < 5; i++) {
        s = step(s, level[i], 0, 0);
        printf("%d:%s ", level[i], name[s]);
    }
    printf("\n");
    return 0;
}
```

Output: `50:Idle 20:Pumping 45:Pumping 80:Idle 60:Idle`

## Worked example 2: pick and place robot

**Inputs:** object detected, obstacle, at bin, bin full. **Outputs:** wheels, arm, gripper.

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Pick : object detected
    Pick --> Move : object gripped and classified
    Move --> Avoid : obstacle
    Avoid --> Move : path clear
    Move --> Place : at bin with space
    Move --> Wait : at bin and bin full
    Wait --> Place : bin emptied
    Place --> Return : object released
    Return --> Idle : at home
```

## Worked example 3: talker and listener handshake

An asynchronous transfer uses RTS (request to send) and ACK.

```mermaid
stateDiagram-v2
    [*] --> TIdle
    TIdle --> WaitAck : send true / put data, RTS = 1, send = 0
    WaitAck --> WaitDrop : ACK true / RTS = 0
    WaitDrop --> TIdle : ACK false
```

```mermaid
stateDiagram-v2
    [*] --> LIdle
    LIdle --> WaitReady : RTS true
    WaitReady --> Acked : recv true / latch data, ACK = 1
    Acked --> LIdle : RTS false / ACK = 0
```

(For the talker, "WaitDrop to TIdle" occurs when the listener has released ACK.) This **four phase handshake** needs no shared clock: each side waits for the other.

## Hierarchical and concurrent machines

Large designs group states (a "Running" state containing sub-states) or run several machines side by side, such as one for the user interface and one for the motor. **Statecharts** formalise both. This avoids state explosion.

## FSM versus CDFG

| FSM | CDFG |
| --- | --- |
| Behaviour over time: states and events | Structure of code: blocks and decisions |
| Suits reactive control | Suits computation and optimisation |

## Common mistakes

- Treating actions as states ("turn motor on" is an action; "Pumping" is a state).
- Missing transitions for error events.
- Two transitions from one state enabled by the same event.
- No initial state.

## Exam notes

**Memorise:** definition, Moore versus Mealy, design steps, the switch-case pattern.

**Likely questions**

1. *Which FSM type has output on transitions?* Mealy.
2. *How is an FSM coded?* A state variable and a switch or a transition table.
3. *Why add a fault state?* To put outputs in a safe condition and require recovery.
4. *What is state explosion?* The number of states multiplying when independent behaviours share one flat machine.
