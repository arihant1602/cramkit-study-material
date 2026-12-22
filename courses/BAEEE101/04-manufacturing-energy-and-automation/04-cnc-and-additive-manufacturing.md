---
title: "CNC Machining and Additive Manufacturing"
summary: "How CNC machines work with basic G codes, and the principles, processes and applications of 3D printing."
---

# CNC Machining and Additive Manufacturing

## Part A: CNC machining

**CNC** (computer numerical control) means a computer drives the machine tool's axes from a **program**, so parts repeat accurately with little manual skill at the machine.

### 1. Elements

```mermaid
flowchart LR
    A["CAD model"] --> B["CAM toolpath"] --> C["Part program G code"] --> D["Machine control unit"] --> E["Servo drives"] --> F["Machine axes and spindle"]
    F --> G["Position feedback"] --> D
```

- **Axes:** X, Y, Z linear; A, B, C rotations about them. 3 axis and 5 axis are common.
- **Closed loop:** an encoder reports actual position. **Open loop** uses stepper motors without feedback.
- **Machines:** CNC lathe, machining centre (with automatic tool changer), router, laser and plasma cutters.

### 2. Common codes

| Code | Meaning |
| :--- | :--- |
| G00 | Rapid move |
| G01 | Straight line cut at feed rate |
| G02, G03 | Clockwise, anticlockwise arc |
| G21 | Millimetre units |
| G90, G91 | Absolute, incremental coordinates |
| M03, M05 | Spindle on (clockwise), stop |
| M06 | Tool change |
| M30 | Program end |
| S, F, T | Spindle speed, feed, tool |

### Worked example 1: cut a 40 x 30 rectangle outline

```text
G21 G90            (mm, absolute)
M03 S1200          (spindle on)
G00 X0 Y0 Z5       (rapid above start)
G01 Z-2 F100       (plunge 2 mm)
G01 X40 Y0 F200
G01 X40 Y30
G01 X0 Y30
G01 X0 Y0
G00 Z5
M05
M30
```

The tool centre follows this path; tool radius compensation is ignored here. Cutting path length is $2(40+30) = 140$ mm, so at 200 mm/min it takes 0.7 min plus the plunge.

**Advantages:** accuracy, repeatability, complex surfaces, less labour, quick changeover. **Limits:** high cost, programming skill, maintenance.

## Part B: Additive manufacturing (3D printing)

**Additive manufacturing** builds a part **layer by layer** from a digital model.

### 1. Workflow

```mermaid
flowchart LR
    A["CAD model"] --> B["STL mesh"] --> C["Slicer: layers and toolpath"] --> D["Print"] --> E["Remove supports and finish"]
```

### 2. Process families (ISO/ASTM 52900)

| Family | Example | Material |
| :--- | :--- | :--- |
| Material extrusion | FDM (FFF) | Thermoplastic filament |
| Vat photopolymerisation | SLA, DLP | Liquid resin |
| Powder bed fusion | SLS, SLM, DMLS, EBM | Polymer or metal powder |
| Binder jetting | Binder on powder | Sand, metal, ceramic |
| Material jetting | PolyJet | Photopolymer droplets |
| Directed energy deposition | Laser with powder or wire | Metals, repair |
| Sheet lamination | LOM, ultrasonic | Paper, foil |

### 3. Applications

Prototypes, patient specific implants and dental work, lightweight aerospace brackets, moulds and tooling, spare parts, architecture models, part consolidation (many parts printed as one).

### 4. Additive against subtractive

| Point | Additive | Subtractive (CNC) |
| :--- | :--- | :--- |
| Waste | Little | Chips |
| Complex internal shapes | Easy | Hard or impossible |
| Speed for mass production | Slow | Faster |
| Surface and tolerance | Stair steps, moderate | Excellent |
| Strength | Often direction dependent | Full material |
| Tooling | None | Cutters and fixtures |

### Worked example 2: layers

A 50 mm tall part has 250 layers at 0.2 mm and 500 layers at 0.1 mm. At an assumed 30 s per layer, 250 layers take 2.08 h; finer layers roughly double the time.

## Absolute against incremental

The same path in two styles:

| Move | G90 (absolute) | G91 (incremental) |
| :--- | :--- | :--- |
| Start at (10,10), go right 30 | X40 Y10 | X30 Y0 |
| Then up 20 | X40 Y30 | X0 Y20 |
| Then back to start | X10 Y10 | X-30 Y-20 |

**Worked example 3: arc.** From (40,0), `G03 X50 Y10 I0 J10 F150` cuts an anticlockwise quarter circle. I and J give the centre **relative to the start point**, so the centre is (40,10) and the radius 10. Path length $= \pi \times 10/2 = 15.7$ mm.

## Common mistakes

- Confusing G (motion) codes with M (machine) codes.
- Thinking 3D printing needs no post processing.
- Saying STL stores colour, units and design history. Plain STL is just triangles.

## Exam notes

**Memorise:** CNC block diagram, G00 to G03, M03 and M30, AM workflow, FDM, SLA and SLS.

**Likely questions**

1. **Expand CNC.** Computer numerical control.
2. **Open loop against closed loop?** Feedback is present only in closed loop.
3. **Which AM process uses filament?** FDM.
4. **Why are supports needed?** Overhangs cannot be printed on air.
5. **Two advantages of AM?** Complex geometry and low waste.
