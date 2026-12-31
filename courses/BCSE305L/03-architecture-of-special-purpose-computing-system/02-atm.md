---
title: "Automated Teller Machine"
summary: "ATM requirements, hardware and software architecture, transaction state machine and design constraints."
---

# Automated Teller Machine

## The idea

An ATM lets a customer withdraw cash, check a balance or change a PIN without a clerk. It is a special purpose terminal connected to the bank's computer. The machine itself does not hold account balances: it asks the bank.

## Requirements

**Functional:** read the card, verify the PIN, show a menu, check balance, withdraw, deposit (on some), print a receipt, log every event.

**Non-functional:** secure, available 24 hours, correct (money is never lost or given twice), responsive, tamper resistant, works on backup power long enough to finish or cancel safely.

## Hardware architecture

```mermaid
flowchart TD
    CR["Card reader: magnetic stripe and EMV chip"] --> C["Controller"]
    EPP["Encrypting PIN pad"] --> C
    SC["Screen and keys"] <--> C
    C --> CD["Cash dispenser: cassettes, motors, note counting sensors"]
    C --> PR["Receipt printer"]
    C --> SP["Speaker"]
    SEN["Door, tamper, vibration sensors and camera"] --> C
    C <-->|"encrypted link"| SW["ATM switch and bank host"]
    UPS["Power supply and UPS"] --> C
    M["Storage: software and journal"] <--> C
```

| Part | Key point |
| --- | --- |
| Encrypting PIN pad | Encrypts the PIN inside the keypad; the plain PIN never reaches application software |
| Cash dispenser | Picks notes one at a time; optical and thickness sensors catch double picks |
| Card reader | Motorised or dip type |
| Journal | Permanent record used to settle disputes |

## Software architecture

| Layer | Contents |
| --- | --- |
| Application | Screens, menus, transaction logic |
| Security | PIN and message encryption, authentication |
| Communication | Messages to the host (ISO 8583 is the common card format) |
| Device drivers | Reader, dispenser, printer, keypad |
| Operating system | Embedded or RTOS based platform |

## Working: state machine

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> ReadCard : card inserted
    ReadCard --> EnterPIN : card valid
    ReadCard --> Eject : card invalid
    EnterPIN --> Verify : PIN entered
    Verify --> EnterPIN : wrong, tries left
    Verify --> Retain : third wrong try
    Verify --> Menu : PIN correct
    Menu --> Amount : withdraw
    Menu --> Show : balance
    Show --> Menu
    Amount --> Authorise : amount entered
    Authorise --> Dispense : approved
    Authorise --> Menu : declined
    Dispense --> Eject : card and cash taken
    Menu --> Eject : cancel
    Eject --> Idle
    Retain --> Idle
```

## Withdrawal in pseudocode

```text
read card
tries = 0
repeat
    get PIN
    ok = host_verify(card, encrypted PIN)
    tries = tries + 1
until ok or tries = 3
if not ok: retain card, log, stop
get amount
if amount not a multiple of the note value, or cassettes cannot make it: ask again
reply = host_authorise(card, amount)
if reply = approved:
    eject card
    dispense cash
    if dispense failed: send reversal to host, log
    print receipt
else:
    show reason, eject card
```

The **reversal** is important: if the bank has debited the account but cash did not come out, the machine must tell the bank to undo it.

## Constraints and challenges

| Challenge | Remedy |
| --- | --- |
| Card skimming, PIN theft | Anti-skimming devices, chip cards, shielded keypad |
| Physical attack | Steel safe, tamper and tilt sensors |
| Network failure | Time out, do not dispense, reverse |
| Power failure mid transaction | UPS, journal, recovery on restart |
| Note jam | Sensors, retract tray, fault report |
| Software tampering | Secure boot, signed updates, encryption |
| User error | Clear prompts, timeouts |

## Real-time classification

Screen response is **soft** real time. Dispenser motor and note sensor timing is **hard** at the device level: a missed sensor pulse means a wrong count. Overall the ATM is usually called a firm or soft real-time system.

## Worked example: note selection

Request 3700 rupees with 500 and 200 rupee cassettes. Use as many 500s as leave a remainder that 200s can make: 7 x 500 = 3500 leaves 200, so **7 notes of 500 and 1 note of 200**. For 3600, 7 x 500 leaves 100, which cannot be made, so take 6 x 500 = 3000 and 3 x 200 = 600. A pure greedy choice fails here, so the software must step back.

## Common mistakes

- Verifying the PIN only inside the ATM and storing it.
- Leaving out reversal and journal.
- Dispensing before the card is taken back, which leads to forgotten cards.
- Omitting security and power blocks in the diagram.

## Exam notes

**Memorise:** block diagram, software layers, state machine, three security measures.

**Likely questions**

1. *What are the hardware components of an ATM?* Card reader, PIN pad, screen, dispenser, printer, controller, network link, sensors, UPS.
2. *Why an encrypting PIN pad?* The PIN is protected at the point of entry.
3. *What happens on host timeout?* The transaction is cancelled or reversed and logged.
4. *Is an ATM embedded?* Yes, it is dedicated equipment built around a computer for a fixed function.
