---
title: "From Concept to Working Prototype"
summary: "Prototype stages, tool choice, design calculations for water and power, control logic and safe integration."
---

# From Concept to Working Prototype

A **prototype** is an early working version built to answer questions before anyone trusts the design.

---

## 1. Stages

| Stage | Question | DripMate example |
| :--- | :--- | :--- |
| Sketch or mock-up | Does the layout make sense? | Drawing of bed, tank, box |
| Proof of concept | Does the risky idea work? | Probe reading changes with moisture; valve opens from tank pressure |
| Breadboard | Do the parts work together? | Board, probe and valve on the bench |
| Integrated prototype | Does it work where it will be used? | Boxed unit on the terrace |

```mermaid
flowchart LR
    R["Requirements"] --> D["Design calculations"]
    D --> U["Build and test each part"]
    U --> I["Integrate"]
    I --> T["Test against requirements"]
    T -->|fail| D
    T -->|pass| F["Freeze and document"]
```

Test the **riskiest** part first, not the easiest.

---

## 2. Tools

| Job | Common choices |
| :--- | :--- |
| 3D parts and enclosure | FreeCAD, Fusion, Onshape |
| Circuit and board drawing | KiCad |
| Firmware | Arduino IDE, PlatformIO |
| Circuit simulation | Wokwi, Tinkercad Circuits |
| Data and plots | Python, spreadsheet |
| Files and history | Git |
| Task tracking | Kanban board, shared sheet |

Choose what your team can learn in time. In the report, name each tool, its version and what you used it for.

---

## 3. Design calculations come before buying

### Worked example 1: water demand and run time

Crop water use of 5 mm a day and drip efficiency of 0.9 are assumptions for the example. One millimetre of water over one square metre is one litre.

$$V = \frac{A \times ET}{\eta} = \frac{10 \times 5}{0.9}, \qquad t = \frac{V}{n q}$$

```python
# Water demand, valve run time and tank size for the example garden.
area = 10.0            # square metres
et_mm = 5.0            # assumed crop water use, mm per day
efficiency = 0.90      # assumed drip application efficiency
emitters, flow = 20, 4.0               # number, litres per hour each

demand = area * et_mm / efficiency     # 1 mm on 1 m2 = 1 litre
system_flow = emitters * flow
minutes = demand / system_flow * 60
print(f"daily water need : {demand:.1f} L")
print(f"system flow      : {system_flow:.0f} L/h")
print(f"valve open time  : {minutes:.1f} min/day")
print(f"200 L tank lasts : {200 / demand:.1f} days")
```

Output:

```text
daily water need : 55.6 L
system flow      : 80 L/h
valve open time  : 41.7 min/day
200 L tank lasts : 3.6 days
```

So the valve is open about 42 minutes a day, and a 200 L tank needs refilling every 3 days or so.

### Worked example 2: energy, battery and panel

Energy is power times time. The load is divided by converter efficiency to find what the battery supplies.

$$E = V I t, \qquad \text{days} = \frac{C V \times \text{DoD}}{E_{battery}}, \qquad P_{panel} \ge \frac{E_{battery}}{h_{sun} \times \eta_{sys}}$$

```python
# Daily energy, battery autonomy and panel size. Currents are assumed
# design values; replace them with your own measurements.
wakes, awake_s = 96, 10                  # every 15 minutes, 10 s awake
awake_h = wakes * awake_s / 3600
controller = 5.0 * 0.085 * awake_h       # 5 V, 85 mA board plus probes
sleep = 5.0 * 0.010 * (24 - awake_h)     # 5 V, 10 mA board in sleep
valve = 6.0 * (41.7 / 60)                # 6 W solenoid, 41.7 min a day
load = controller + sleep + valve
battery_side = load / 0.80               # 80 % conversion efficiency
for name, e in [("awake", controller), ("sleep", sleep), ("valve", valve)]:
    print(f"{name:6}{e:6.2f} Wh/day")
print(f"load  {load:6.2f} Wh/day, from battery {battery_side:.2f} Wh/day")

usable = 12.8 * 3 * 0.80                 # V x Ah x depth of discharge
print(f"usable battery energy {usable:.1f} Wh")
print(f"days without sun      {usable / battery_side:.1f}")
panel = battery_side / (4.0 * 0.60)      # 4 peak sun hours, 60 % system factor
print(f"minimum panel power   {panel:.2f} W")
```

Output:

```text
awake   0.11 Wh/day
sleep   1.19 Wh/day
valve   4.17 Wh/day
load    5.47 Wh/day, from battery 6.84 Wh/day
usable battery energy 30.7 Wh
days without sun      4.5
minimum panel power   2.85 W
```

**What this shows**

- The valve uses most of the energy.
- Among the electronics, **sleep** current matters far more than awake current, because sleep lasts almost all day. Development boards often waste current in their regulator and USB chip.
- 4.5 days of autonomy meets R4 (3 days), and a 5 W panel is above the 2.85 W minimum.

---

## 4. Control logic

With one threshold, the valve would chatter on and off as the reading wobbles around it. **Hysteresis** uses two: open below a low value, close at or above a high value.

```mermaid
stateDiagram-v2
    [*] --> Closed
    Closed --> Open: moisture below 25
    Open --> Closed: moisture 35 or more
```

The simulation below uses made-up drying and watering rates, in hourly steps.

```python
# Simulate on/off control with hysteresis for 4 hot days, hour by hour.
low, high = 25.0, 35.0        # open below low, close at or above high (% vol)
moisture, valve = 30.0, False
loss, gain = 0.6, 8.0         # assumed %-points per hour: drying, watering
openings, lows, highs = 0, moisture, moisture
for hour in range(96):
    if not valve and moisture < low:
        valve, openings = True, openings + 1
        print(f"hour {hour:2}: moisture {moisture:4.1f} -> valve OPEN")
    elif valve and moisture >= high:
        valve = False
        print(f"hour {hour:2}: moisture {moisture:4.1f} -> valve CLOSE")
    moisture += (gain if valve else 0.0) - loss
    lows, highs = min(lows, moisture), max(highs, moisture)
print(f"openings={openings}, min={lows:.1f}, max={highs:.1f}")
```

Output:

```text
hour  9: moisture 24.6 -> valve OPEN
hour 11: moisture 39.4 -> valve CLOSE
hour 35: moisture 25.0 -> valve OPEN
hour 37: moisture 39.8 -> valve CLOSE
hour 62: moisture 24.8 -> valve OPEN
hour 64: moisture 39.6 -> valve CLOSE
hour 89: moisture 24.6 -> valve OPEN
hour 91: moisture 39.4 -> valve CLOSE
openings=4, min=24.6, max=39.8
```

The readings overshoot 35 because the check runs only once per step. A real controller checks more often while the valve is open, and water keeps spreading in soil after the valve closes.

**Fail-safe rules to add in firmware**

- Maximum open time per watering, so a broken probe cannot empty the tank.
- Treat impossible readings (probe unplugged) as a fault and keep the valve closed.
- Use a **normally closed** valve, so losing power stops the water.

---

## 5. Integration and safety

1. Test each module alone and record the result.
2. Join two at a time, not all at once.
3. Put a fuse next to the battery.
4. Add a flyback diode across the valve coil, to absorb the voltage spike at switch off.
5. Keep water below electronics, with a drip loop in every cable.
6. Keep to low voltage DC. Use only proper chargers for lithium cells.

---

## 6. Common mistakes

- Buying parts before calculating current, voltage and flow.
- Powering the valve from a microcontroller pin. A pin cannot supply that current; use a driver.
- Forgetting a common ground between controller and driver (unless the driver is isolated).
- Keeping the only copy of the code on one laptop.
- Building a finished-looking box before the circuit works.

---

## Exam notes

**Memorise**

- Stages: proof of concept, breadboard, integrated prototype.
- $E=VIt$; 1 mm over 1 square metre is 1 L.
- Hysteresis stops chattering; normally closed valve fails safe.

**Likely review and viva questions**

1. *Show your block diagram and explain the signal flow.* Probe, microcontroller, driver, valve, water; battery and panel supply power.
2. *Why this microcontroller?* Enough inputs, sleep mode, familiar tools, cost.
3. *How long will the battery last?* Give the energy budget and the measured test.
4. *What happens if the probe fails?* Fault detection and maximum open time.
5. *Which part did you prototype first and why?* The riskiest: the valve at tank pressure and the probe response.
