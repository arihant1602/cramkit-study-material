---
title: "Edge and Fog Computing Architectures"
summary: "Processing data near where it is produced, and how edge, fog and cloud layers cooperate."
---

# Edge and Fog Computing Architectures

## The idea in plain language

Sending every sensor reading to a distant data centre is slow and expensive. Do the urgent work close to the device, and send the cloud only what it needs.

## Definitions

- **Edge computing**: an environment placed **physically close to the consumers or data sources**, so processing happens with low latency and less network load. It may be on the device or a nearby gateway or local server.
- **Fog computing**: an intermediate **layer between edge and cloud** that adds computation and storage across many local nodes (gateways, routers, local servers), coordinating several edge sites.

```mermaid
flowchart TD
    D["Devices and sensors"] --> E["Edge: gateway or on-device"]
    E --> F["Fog: regional or site nodes"]
    F --> C["Cloud: long term storage, training, global view"]
    C -.->|"updated rules and models"| E
```

## Comparison

| Point | Edge | Fog | Cloud |
|---|---|---|---|
| Location | At or next to the source | Local area network or region | Remote data centres |
| Latency | Lowest | Low | Higher |
| Capacity | Small | Medium | Very large |
| Scope | One device or site | Several sites | Global |
| Example | Camera detects motion | Factory server correlates machines | Model training across factories |

## Benefits and challenges

Benefits: low latency, less bandwidth, works through link outages, sensitive data can stay local. Challenges: many dispersed devices to patch and secure, physical tampering, limited power and capacity, data consistency.

In AWS: CloudFront edge locations (content caching), Lambda@Edge, IoT Greengrass, Outposts.

## Worked example 1: latency

Light in optical fibre travels about 200,000 km/s. A data centre 2000 km away has a propagation delay of 10 ms each way, **20 ms round trip**, before any processing or queuing. An edge node 20 km away gives 0.2 ms round trip. A control loop needing 10 ms cannot use the distant cloud.

## Worked example 2: bandwidth

100 cameras each stream 4 Mbps: 400 Mbps. Over 30 days that is

$$400 \times 10^6 \times 2592000 / 8 = 1.296 \times 10^{14} \text{ bytes} = 129.6 \text{ TB}$$

If edge analysis forwards only the 1% containing events, the uplink falls to 4 Mbps and about 1.3 TB a month.

## Placing work across the layers

| Task | Layer | Why |
|---|---|---|
| Stop a machine when a guard opens | Edge | Must react in milliseconds |
| Combine readings from a whole plant | Fog | Needs several devices, still local |
| Train a fault prediction model on a year of data | Cloud | Needs large compute and storage |

## Securing edge sites

Encrypt stored data, use per device certificates, sign updates, boot with a TPM where possible and be able to revoke a stolen device.

## Common mistakes

- Using edge and fog as the same word. Fog is the intermediate coordinating layer.
- Claiming edge replaces the cloud.

## Exam notes

**Memorise**

- [ ] Edge at the source; fog between edge and cloud
- [ ] Latency, bandwidth, privacy, resilience

**Likely questions**

1. **Give a use case that needs edge computing.**
   A vehicle braking decision or factory machine shut-off.
2. **What does fog add?**
   Aggregation and processing across many edge sites before the cloud.
