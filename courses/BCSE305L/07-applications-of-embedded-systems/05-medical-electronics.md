---
title: "Medical Electronics"
summary: "Requirements of medical devices, heart rate monitor, insulin pump and ICU patient monitor designs, and security concerns."
---

# Medical Electronics

## The idea

Medical devices measure the body or act on it: pacemakers, monitors, infusion pumps, glucose meters, imaging machines. A fault can harm a patient, so **safety and reliability** outrank cost.

## Requirements

Accuracy and calibration, patient electrical isolation, alarms that cannot be silently lost, battery backup, low power for wearables and implants, data privacy, and approval against standards (for example IEC 60601 for electrical safety and IEC 62304 for software).

## Case study 1: heart rate monitor

A light sensor on a finger sees blood volume pulse; software times the beats.

```mermaid
flowchart LR
    S["Optical pulse sensor"] --> F["Amplifier and filter"] --> C["Comparator or ADC"] --> M["Microcontroller"]
    M --> D["LCD"]
    M --> SI["Siren"]
    M --> R["Radio to doctor"]
```

$$\text{BPM} = \frac{60}{\text{seconds between beats}}$$

**Two tasks:** pulse monitoring (periodic or interrupt driven, high priority) and notification (triggered).

```mermaid
stateDiagram-v2
    [*] --> Monitoring
    Monitoring --> Suspect : rate above limit
    Suspect --> Monitoring : rate normal
    Suspect --> Alert : high for 5 beats / siren, notify
    Alert --> Monitoring : acknowledged and normal
```

Requiring several beats rejects false alarms caused by movement.

### Worked example

Beat intervals of 0.50, 0.48, 0.52 and 0.50 s average 0.50 s, so the rate is $60/0.50 = 120$ BPM. With a limit of 110 the alert logic starts.

## Case study 2: insulin pump

A glucose sensor gives a reading every few minutes; the controller computes a dose; a small pump motor driven by PWM delivers it. LCD, speaker, buttons and reset.

```mermaid
flowchart TD
    A["Read glucose"] --> B{"Reading plausible"}
    B -->|"no"| E["Alarm, deliver nothing"]
    B -->|"yes"| C{"Above target"}
    C -->|"no"| S["No correction dose"]
    C -->|"yes"| D["Compute dose, limit to maximum"]
    D --> P["Run pump, log, verify"]
```

**Illustrative dose rule:** $\text{dose} = (\text{glucose} - \text{target})/\text{sensitivity}$. With glucose 220 mg/dL, target 120 and sensitivity 50 mg/dL per unit, the correction is 2 units. A 4 bit sensor code would give only 16 levels, so each code must be mapped to a range and treated conservatively.

> [!WARNING]
> These figures illustrate the computation only. Real dosing algorithms and limits are set and validated clinically.

Safety: hard upper dose limit, occlusion and empty reservoir detection, watchdog, and the safe state is **no delivery** with an alarm.

## Case study 3: ICU patient monitor

| Signal | Sensor | Alert example |
| --- | --- | --- |
| Blood pressure | Cuff and pressure sensor | Outside limits |
| Temperature | Thermistor | Fever |
| Oxygen saturation | Pulse oximeter | Low |
| Pain | Patient scale or button; indirect signs | Above threshold |

```text
every second:
    read all sensors, filter
    display values
    for each value:
        if out of limits for N samples: sound alarm, message nurse station
```

Pain cannot be measured directly, so use a patient rating input plus supporting signs such as heart rate.

## Security concerns in healthcare

1. Theft of patient data.
2. Unauthorised control of a device over wireless links.
3. Weak or default passwords.
4. Unpatched firmware in long-lived equipment.
5. Ransomware or denial of service on hospital networks.

Remedies: encryption, authentication, signed updates, network segmentation and audit logs.

## Common mistakes

- Alarming on a single noisy sample.
- No behaviour defined for sensor failure.
- Ignoring isolation between patient and mains.
- Treating a pacemaker as soft real time.

## Exam notes

**Memorise:** requirements, monitor block diagram, BPM formula, safe states, security list.

**Likely questions**

1. *Real time class of a pacemaker?* Hard.
2. *Why isolation?* To prevent current reaching the patient.
3. *How are false alarms reduced?* Filtering and persistence over several samples.
4. *Why log data?* Diagnosis, audit and safety investigation.
