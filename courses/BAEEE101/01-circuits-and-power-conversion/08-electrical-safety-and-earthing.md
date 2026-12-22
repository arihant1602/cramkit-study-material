---
title: "Electrical Safety and Earthing"
summary: "Effects of electric shock, hazards and protective devices, purpose and types of earthing, and earth resistance."
---

# Electrical Safety and Earthing

Electricity harms people in two ways: **current through the body** and **heat or arcing** that starts fires. Safety design limits both. **Earthing** is the most important basic measure.

## 1. Electric shock

The damage depends on the **current**, its **path** (hand to hand across the chest is worst), its **duration** and the frequency. Voltage matters because it drives the current: $I = V/R_{body}$.

Approximate effects of 50 Hz current (they vary between people):

| Current | Typical effect |
| :--- | :--- |
| About 1 mA | Just felt |
| 5 to 10 mA | Painful shock |
| 10 to 30 mA | Muscles may lock; cannot let go |
| 30 to 100 mA | Breathing difficulty, fibrillation possible with time |
| Above about 100 mA | Ventricular fibrillation likely, burns |

### Worked example 1: why wet hands are dangerous

On 230 V, taking a body resistance of 100 kilo-ohm (dry skin, assumed) and 1 kilo-ohm (wet skin, assumed):

- Dry: $I = 230/100000 = 2.3$ mA
- Wet: $I = 230/1000 = 230$ mA

The same voltage goes from a tingle to a likely fatal current.

## 2. Common hazards and precautions

| Hazard | Cause | Precaution |
| :--- | :--- | :--- |
| Direct contact | Touching a live part | Insulation, enclosures, switch off first |
| Indirect contact | Metal body made live by a fault | Earthing plus automatic disconnection |
| Overload | Too many loads | Correct fuse or MCB, no multi-plug chains |
| Short circuit | Damaged insulation | MCB or fuse, inspection |
| Earth leakage | Moisture, faulty appliance | RCCB (30 mA type for people) |
| Arc and fire | Loose joints | Tight terminations, correct wire size |

**Rules of thumb**

- Isolate, lock and **test** before working.
- Put the switch and fuse in the **live** (phase) wire, never only in neutral.
- Do not touch electrics with wet hands or while standing on a wet floor.
- Use a CO2 or dry powder extinguisher on electrical fires, **not water**.

### If someone is being shocked

1. Switch off the supply.
2. If you cannot, separate them with a dry insulating object. Do not touch them directly.
3. Call emergency help. Give CPR if trained and they are not breathing.

## 3. Protective devices

| Device | Protects against | How |
| :--- | :--- | :--- |
| Fuse | Overcurrent | Wire melts |
| MCB | Overload and short circuit | Thermal strip and magnetic trip, resettable |
| RCCB (RCD) | Earth leakage | Trips when live and neutral currents differ |
| ELCB | Older name; voltage or current type earth leakage breaker | Detects leakage |
| Surge protector | Voltage spikes | Diverts surge to earth |

An MCB will **not** normally trip on a 100 mA shock current. An RCCB is needed for that.

## 4. Earthing

**Earthing (grounding):** connecting the non-current-carrying metal parts of equipment (and the system neutral) to the general mass of earth through a low resistance path.

**Purpose**

- Keeps exposed metal near earth potential.
- Gives fault current an easy path so the fuse or breaker operates quickly.
- Protects against lightning and static charge.
- Fixes the system voltage with respect to earth.

```text
   Live  ----------------------[fuse]-----+
                                          |  insulation fails
                              +-----------X----+
                              | metal body     |-----+
                              +----------------+     |  earth wire (green or green-yellow)
   Neutral -------------------------------           |
                                                  ---+---   ground level
                                                     |
                                                   [ earth electrode ]
```

### Types of earthing

| Type | Construction | Use |
| :--- | :--- | :--- |
| Pipe earthing | GI pipe buried vertically, with salt and charcoal layers around it | Most common in buildings |
| Plate earthing | Copper or GI plate buried vertically in a pit | Substations, higher fault current |
| Rod earthing | Copper or steel rod driven into ground | Sandy soil, quick installation |
| Strip or wire earthing | Long horizontal strip in a trench | Rocky ground, transmission lines |

**System earthing** earths the neutral of the supply. **Equipment earthing** earths metal bodies.

### Lowering earth resistance

- Longer or larger electrode, several electrodes in parallel (spaced apart).
- Keep the soil moist; add salt and charcoal or bentonite.
- Choose low resistivity soil and go deeper.

### Measuring it

Earth resistance is measured with an **earth tester** (an earth "megger"), usually by the fall-of-potential method: a test current is passed between the electrode and a distant spike, and the voltage is measured with a second spike between them. $R_E = V/I$. An ordinary insulation megger measures mega-ohms and is a different instrument.

### Worked example 2: why low resistance matters

A live wire touches an earthed metal case. Take 230 V and ignore wiring resistance.

| Total earth loop resistance | Fault current | 16 A breaker |
| :--- | ---: | :--- |
| 1 ohm | 230 A | Trips at once (magnetic) |
| 10 ohm | 23 A | Slow: only 1.44 times rating |
| 100 ohm | 2.3 A | Never trips; case stays live |

This is why an RCCB is added where earth resistance is high.

## 5. Common mistakes

- Treating neutral and earth as the same wire at the appliance. Neutral carries current normally; earth only during faults.
- Thinking a fuse protects a person from shock.
- Replacing a fuse with thicker wire.
- Removing the earth pin from a plug.
- Saying insulation resistance and earth resistance should both be low. **Insulation high, earth low.**

## Exam notes

**Memorise:** definition and purpose of earthing, pipe and plate earthing, fuse vs MCB vs RCCB, instrument for earth resistance.

**Likely questions**

1. **Why is earthing needed?** To hold exposed metal at earth potential and to make protective devices operate on a fault.
2. **Which is more dangerous, high voltage or high current?** Current through the body does the harm; higher voltage drives more of it.
3. **Why are salt and charcoal used in an earth pit?** They hold moisture and improve conduction.
4. **Difference between MCB and RCCB?** MCB responds to overcurrent; RCCB to the difference between live and neutral current.
5. **Why is the third pin of a plug longer and thicker?** The earth connects first and breaks last, and the plug cannot be inserted wrongly.
