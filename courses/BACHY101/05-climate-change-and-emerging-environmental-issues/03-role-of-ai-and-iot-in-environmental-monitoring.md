---
title: "Role of AI and IoT in Environmental Monitoring"
summary: "IoT sensor architecture, AI methods, applications in air, water, forests and disasters, a working anomaly detection example, and the limits and footprint of these technologies."
---

# Role of AI and IoT in Environmental Monitoring

**Environmental monitoring** is the systematic, repeated measurement of environmental conditions.

- **IoT (Internet of Things):** physical devices with sensors that send data over networks.
- **AI (Artificial Intelligence):** computer methods that perform tasks such as recognising patterns, predicting and deciding. **Machine learning** learns these from data.

IoT **senses**. AI **makes sense** of the data.

---

## 1. IoT architecture

```mermaid
flowchart LR
    S["Sensors: perception layer"] --> G["Gateway: LoRaWAN, NB-IoT, Wi-Fi"]
    G --> C["Cloud: storage"]
    C --> A["Analytics and AI"]
    A --> U["Dashboard, alerts, control"]
```

| Layer | Job |
| :--- | :--- |
| Perception | Measure: PM sensor, gas sensor, pH, DO, turbidity, sound level, temperature |
| Network | Transmit: LoRaWAN (long range, low power), NB-IoT, cellular, satellite |
| Processing | Store and analyse, at the **edge** (on device) or in the cloud |
| Application | Maps, warnings, automatic action |

**MQTT** is a lightweight publish and subscribe protocol often used here.

## 2. AI methods used

| Method | Use |
| :--- | :--- |
| Regression | Predict PM2.5 or water demand |
| Classification | Identify species from images or calls; sort waste |
| Time series forecasting | River levels, air quality |
| Computer vision | Deforestation and oil spills from satellite images |
| Anomaly detection | Illegal discharge, leaks, faulty sensor |
| Optimisation and control | Aeration in treatment plants, irrigation, traffic |

## 3. Applications

| Area | IoT role | AI role |
| :--- | :--- | :--- |
| Air | Continuous and low-cost sensor networks | Forecast, source identification, calibration |
| Water | pH, DO, flow sensors in rivers and pipes | Detect contamination and leaks |
| Forest and wildlife | Acoustic sensors, camera traps, collars | Recognise species, detect chainsaws, fires |
| Agriculture | Soil moisture probes | Schedule irrigation, find disease |
| Waste | Smart bins with fill sensors | Plan collection routes, sort with vision |
| Disasters | Rain gauges, seismometers | Flood and cyclone warning |
| Climate | Satellites, buoys | Downscaling, faster weather models |
| Energy | Smart meters | Forecast load and renewable output |

**Examples in practice:** CPCB's Continuous Ambient Air Quality Monitoring Stations; India's SAFAR air quality forecasting; Global Forest Watch alerts from satellite data; Google's flood forecasting service.

## 4. Benefits and limitations

| Benefits | Limitations |
| :--- | :--- |
| Real-time, continuous data | Low-cost sensors drift and need calibration |
| Covers remote places | Power and network gaps |
| Early warning | Models fail outside the conditions they learned |
| Saves manual effort | Biased or sparse data gives wrong results |
| Supports enforcement | Privacy, cost, cyber security |
| | E-waste from devices |

### The footprint of AI itself

Data centres use electricity and cooling water. The IEA (2025) estimated about **415 TWh** of data centre electricity use in 2024, around 1.5% of the world's total, and projected roughly **945 TWh** by 2030. This covers all data centres, not AI alone.

**Green computing:** smaller models, efficient hardware, clean power, running work only when needed.

---

## 5. Worked examples

### Example 1: Detect a spike in sensor data

A river pH sensor sends readings. Flag any value far from the recent average.

```python
from statistics import mean, stdev
readings = [7.2, 7.1, 7.3, 7.2, 7.2, 7.1, 7.3, 7.2, 5.4, 7.2, 7.3]
window = 6
for i in range(window, len(readings)):
    past = readings[i - window:i]
    z = (readings[i] - mean(past)) / stdev(past)
    flag = "ALERT" if abs(z) > 3 else "ok"
    print(f"reading {i}: pH {readings[i]}  z = {z:6.1f}  {flag}")
```

```text
reading 6: pH 7.3  z =    1.5  ok
reading 7: pH 7.2  z =    0.0  ok
reading 8: pH 5.4  z =  -24.1  ALERT
reading 9: pH 7.2  z =    0.4  ok
reading 10: pH 7.3  z =    0.5  ok
```

The drop to 5.4 is flagged, which could mean an acidic discharge or a faulty sensor. A person or a second sensor should confirm. After the spike, the window's spread is larger, so it becomes less sensitive for a while.

### Example 2: Calibrate a low-cost PM2.5 sensor

Compare the sensor with a reference station and fit a straight line. The data are invented.

```python
import numpy as np
sensor = np.array([20, 35, 50, 70, 90, 120])
ref    = np.array([15, 27, 40, 55, 72, 97])
m, c = np.polyfit(sensor, ref, 1)
pred = m * sensor + c
rmse_raw = np.sqrt(np.mean((sensor - ref) ** 2))
rmse_cal = np.sqrt(np.mean((pred - ref) ** 2))
print(f"reference = {m:.3f} * sensor + ({c:.2f})")
print(f"RMSE before {rmse_raw:.1f}, after {rmse_cal:.1f} ug/m3")
print(f"sensor 100 -> estimate {m * 100 + c:.1f}")
```

```text
reference = 0.818 * sensor + (-1.49)
RMSE before 14.5, after 0.4 ug/m3
sensor 100 -> estimate 80.3
```

Real calibration also uses humidity and temperature, and is checked on new data.

### Example 3: Design a smart waste system

1. Ultrasonic sensor in each bin measures fill level.
2. NB-IoT sends the level a few times a day.
3. A model predicts when each bin will be full.
4. A route planner visits only the nearly full bins.
5. Measure success: fuel used, overflow complaints.

---

## Common mistakes

- Saying IoT and AI are the same.
- Trusting sensor data without calibration.
- Assuming correlation found by a model shows the cause.
- Ignoring the energy and e-waste cost of the system.

## Exam notes

**Memorise**

- Four IoT layers.
- Three or four applications with sensor and AI role.
- Two limitations.
- Edge versus cloud.

**Likely questions**

1. *How does IoT help monitor air quality?* A network of sensors sends continuous readings to a server for mapping and alerts.
2. *Role of AI in disaster management?* Forecasting floods or fires from past and live data.
3. *Why calibrate low-cost sensors?* They are affected by humidity, temperature and drift.
4. *What is edge computing?* Processing near the sensor.
5. *One environmental cost of AI?* High electricity and water use in data centres.
