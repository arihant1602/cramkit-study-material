---
title: "Open Research Threads and Standards"
summary: "Open lines of work in C2F2T modelling and the standards bodies and protocols that matter for fog and edge."
---

# Open Research Threads and Standards

## The idea in plain language

Two things are still settling in this field. **Threads** here means the open lines of research and the recurring difficulties. **Standards** are the agreements that let equipment from different makers work together. Without them, federation is very hard.

## Open threads

| Thread | Question |
|---|---|
| Scalability | Can models and controllers handle millions of devices? |
| Mobility | How do we model moving things and migrating services? |
| Heterogeneity | How do we describe very different hardware and networks in one model? |
| Multi-objective evaluation | How do we balance energy, delay, cost and security together? |
| Security and privacy | Why are they rarely modelled, and how can they be measured? |
| Validation | Do models match real test beds and measurements? |
| Dependability | How do failures propagate across layers? |

## Standards bodies and efforts

| Body or standard | What it covers |
|---|---|
| **OpenFog Consortium** | OpenFog Reference Architecture for fog computing; merged into the Industrial Internet Consortium in 2019 |
| **IEEE 1934** | IEEE adoption of the OpenFog reference architecture |
| **ETSI MEC** | Multi-access Edge Computing architecture and APIs for telecom networks |
| **ETSI NFV** | Management and orchestration (MANO) of virtual network functions |
| **3GPP** | 5G system, including network slicing and support for edge computing |
| **Open Networking Foundation** | OpenFlow and SDN specifications |
| **OASIS** | MQTT and AMQP messaging |
| **IETF** | CoAP, HTTP, TLS, DTLS and other Internet protocols |
| **oneM2M** | A common service layer for machine-to-machine and IoT systems |
| **IEEE 802.15.4, 802.11** | Low-power and Wi-Fi radio layers |

### OpenFog pillars

The reference architecture is organised around eight pillars: **security, scalability, openness, autonomy, RAS** (reliability, availability, serviceability), **agility, hierarchy** and **programmability**.

## Why standards matter

```mermaid
flowchart LR
    S["Common standards"] --> I["Interoperability"]
    I --> F["Federation across vendors and domains"]
    I --> C["Lower development and maintenance cost"]
    I --> L["Less vendor lock-in"]
```

## Protocol comparison

| Protocol | Style | Transport | Typical use |
|---|---|---|---|
| MQTT | Publish and subscribe through a broker | TCP | Telemetry from many devices |
| CoAP | Request and response | UDP | Very constrained devices |
| AMQP | Message queues | TCP | Reliable enterprise messaging |
| HTTP | Request and response | TCP (QUIC in HTTP/3) | Web APIs |

## Worked example: header overhead

A sensor sends a 10-byte reading. Suppose protocol and lower headers add 60 bytes with one protocol and 300 bytes with a verbose one.

- Efficiency of the first: $10 / 70 = 14.3\%$.
- Efficiency of the second: $10 / 310 = 3.2\%$.

For tiny messages, headers dominate, which is why lightweight protocols were standardised. The header sizes are assumed for illustration.

## Which standard answers which need

| Need | Look to |
|---|---|
| Overall fog architecture and vocabulary | OpenFog reference architecture, IEEE 1934 |
| Computing inside a mobile network | ETSI MEC |
| Running and chaining virtual network functions | ETSI NFV MANO |
| Slicing across a mobile system | 3GPP 5G specifications |
| Programming switches | OpenFlow |
| Device messaging | MQTT, CoAP, AMQP |
| Shared IoT service functions | oneM2M |

## Example: a multi-vendor deployment

A city buys sensors from one firm, gateways from another and cloud services from a third. If all speak MQTT with an agreed topic and data format, a gateway can be replaced without rewriting applications. If each uses a private protocol, every pairing needs an adapter: with 3 sensor types and 4 platforms that is $3 \times 4 = 12$ adapters, against $3 + 4 = 7$ when everyone maps to one common format.

## Common mistakes

- Saying there is one single fog standard that everything follows.
- Writing that CoAP uses TCP by default; it runs over UDP.
- Forgetting that east-west and northbound SDN interfaces lack firm standards.

## Exam notes

**Memorise**

- [ ] OpenFog and IEEE 1934; ETSI MEC and NFV
- [ ] MQTT and CoAP difference
- [ ] Eight OpenFog pillars

**Likely questions**

1. **Which standard adopts the OpenFog architecture?**
   IEEE 1934.
2. **Why are standards needed for federation?**
   Different owners and vendors must interoperate.
3. **Name two open research threads.**
   Mobility modelling and security modelling.
