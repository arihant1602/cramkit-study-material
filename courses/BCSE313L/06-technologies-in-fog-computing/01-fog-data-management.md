---
title: "Fog Data Management"
summary: "The data life cycle in fog, data characteristics, filtering, aggregation, fusion, storage placement and privacy."
---

# Fog Data Management

## The idea in plain language

IoT produces more raw data than anyone wants to ship or keep. **Fog data management** decides, close to the source, what to clean, combine, keep, forward or discard.

## Definition

The collection, processing, storage, protection and movement of data across IoT devices, fog nodes and cloud, according to application needs for latency, privacy and cost.

## Data life cycle

```mermaid
flowchart LR
    A["Acquisition"] --> B["Light processing: clean, filter"]
    B --> C["Aggregation and compression"]
    C --> D["Transmission"]
    D --> E["Cloud processing and storage"]
    E --> F["Feedback to fog and devices"]
    B --> G["Local decision and short-term storage"]
```

## IoT data characteristics

Massive volume, high velocity, many formats, **time and location stamped**, noisy and sometimes missing, and often repetitive.

## Fog-side operations

| Operation | Meaning | Example |
|---|---|---|
| Cleaning | Fix errors and gaps | Fill one missed reading by interpolation |
| Filtering | Drop useless data | Ignore frames with no motion |
| Fusion | Combine sources | Smoke plus temperature to confirm fire |
| Aggregation | Summarise | One-minute mean, minimum, maximum |
| Compression | Encode smaller | Delta encoding |
| Anonymisation | Remove identity | Blur faces |
| Storage | Keep for short term | Last 24 hours on the gateway |

## Advantages and difficulties

Benefits: less traffic, lower latency, better privacy, operation during outages. Difficulties: small storage, consistency across nodes, deciding what can safely be discarded, security of physically exposed nodes, and data ownership.

## Where to store

| Data | Place | Retention |
|---|---|---|
| Live control values | Device or fog memory | Seconds |
| Recent history | Fog disk | Hours to days |
| Records and training sets | Cloud | Months to years |

## Worked example 1: aggregation

100 sensors send a 50-byte reading every second.

- Raw per day: $100 \times 50 \times 86400 = 432$ MB.
- One 50-byte summary per sensor per minute: $100 \times 50 \times 1440 = 7.2$ MB.

A 60-fold reduction. The loss: short spikes vanish from the average, so keep **maximum** and send abnormal raw readings immediately.

## Worked example 2: outlier check

Recent body temperatures: 36.6, 36.7, 36.5, 36.6, 36.8. Mean $\mu = 36.64$, sample standard deviation $s = 0.114$. A new reading of 39.4 has

$$z = \frac{39.4 - 36.64}{0.114} \approx 24.2$$

It is far outside normal variation, so forward it at once and check the sensor: it may be a real fever or a fault.

## Worked example 3: send-on-change

With a threshold of 0.5 degrees, readings 20.0, 20.1, 20.3, 20.6, 20.7, 21.2 send 20.0, then 20.6 (change 0.6 from last sent), then 21.2 (change 0.6). Three messages instead of six.

## Delta encoding

Readings that change slowly can be stored as a first value plus differences. Temperatures 2500, 2501, 2503, 2502 (in hundredths of a degree) become 2500, +1, +2, -1. With 2 bytes for the first value and 1 byte for each difference, four readings need 5 bytes instead of 8. This is **lossless**, unlike averaging.

## Lossy or lossless

| | Lossless | Lossy |
|---|---|---|
| Examples | Delta, entropy coding | Averaging, sampling, video compression |
| Original recoverable | Yes | No |
| Use when | Medical or legal records | Trends and monitoring |

## Consistency

If two fog nodes hold copies of the same record and the link between them breaks, they can diverge. Many fog designs accept **eventual consistency** and use timestamps to reconcile, but keep strict rules for actuator commands.

## A policy table

A practical design writes its rules down per data type: **what** is collected, **how often**, what the fog **keeps**, what it **sends**, and **when it deletes**. For room temperature this might be a reading every 10 s, one day kept locally, a 5-minute average sent up and deletion after 24 hours. For a smoke sensor it would be immediate forwarding of any alarm and a long retention of the event.

## Common mistakes

- Averaging away the event you care about.
- Comparing with the previous reading instead of the last **sent** value in send-on-change, which lets slow drift go unnoticed.
- Keeping personal raw data with no retention limit.

## Exam notes

**Memorise**

- [ ] Life cycle stages
- [ ] Cleaning, filtering, fusion, aggregation, compression, anonymisation
- [ ] Storage by layer

**Likely questions**

1. **Why manage data in fog?**
   To cut traffic and latency and protect privacy.
2. **What is data fusion?**
   Combining several sources into more reliable information.
3. **Data per day for 10 sensors, 100 bytes each second?**
   86.4 MB.
