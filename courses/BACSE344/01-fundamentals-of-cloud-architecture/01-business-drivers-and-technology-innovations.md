---
title: "Business Drivers and Technology Innovations"
summary: "Why organisations move to cloud, and the technologies that made cloud computing possible."
---

# Business Drivers and Technology Innovations

## The idea in plain language

A company buys servers to run its business. Buy too few and the website crashes on the busiest day. Buy too many and most machines sit idle while still costing money. Cloud computing exists because businesses wanted a way out of this trap, and because a set of technologies matured enough to offer one.

A **business driver** is a pressure or goal that pushes an organisation to adopt a technology. A **technology innovation** is an earlier technical advance that the cloud is built from.

## The business drivers

### 1. Capacity planning

**Capacity planning** is deciding how much IT resource will be needed in the future and providing it. The gap between capacity and demand costs money in both directions:

- **Over-provisioning**: capacity is greater than demand, so money is wasted.
- **Under-provisioning**: demand is greater than capacity, so users are turned away.

Three strategies are used:

| Strategy | When capacity is added | Risk |
|---|---|---|
| Lead | Before demand, based on a forecast | Waste if the forecast is high |
| Lag | After equipment reaches full capacity | Lost business while waiting |
| Match | In small steps as demand grows | Frequent changes, still some error |

```mermaid
xychart-beta
    title "Demand against a lead strategy (servers)"
    x-axis [Q1, Q2, Q3, Q4, Q5, Q6]
    y-axis "Servers" 0 --> 50
    line [10, 14, 30, 18, 22, 40]
    bar [20, 20, 40, 40, 40, 40]
```

### 2. Cost reduction

IT cost has two parts: buying new infrastructure, and owning it afterwards (power, cooling, staff, maintenance, licences, space, security). Operating overhead often grows to rival or exceed the purchase cost over the life of the equipment.

### 3. Organisational agility

**Agility** is how quickly a business can respond to change. A new product idea that needs a three month hardware purchase may miss the market. If resources can be obtained in minutes, experiments are cheap and failures can be switched off.

## The technology innovations

| Innovation | What it contributed |
|---|---|
| **Clustering** | Independent machines working as one system, with failover and higher reliability |
| **Grid computing** | Pooling many distributed computers as a single virtual computing platform |
| **Capacity planning practice** | Methods for sizing and measuring resources |
| **Virtualisation** | One physical machine running many isolated virtual machines, decoupled from hardware |
| **Containerisation** | Lightweight packaging of an application with its dependencies, sharing the host kernel |
| **Serverless environments** | Running code without the consumer managing any server |

Other enabling technologies are broadband networks and the internet architecture, data centre technology, web technology and multitenant software.

The line of development is: clustering gives many machines that act as one, grid widens that across organisations and locations, virtualisation separates software from hardware, and cloud adds on-demand, metered access on top.

## Worked example: own or rent for a spiky workload

An online store needs 40 servers on its peak days but only 9 on average.

- Owning: each server costs Rs 3,00,000 spread over 48 months, plus Rs 3,500 a month to run. Monthly cost per server is $300000/48 + 3500 = 9750$.
- Renting: an equivalent virtual server costs Rs 14 per hour, about 730 hours a month.

**Own for peak:** $40 \times 9750 = 390000$ rupees a month.

**Rent for actual demand:** $9 \times 730 \times 14 = 91980$ rupees a month.

**Utilisation of the owned fleet** is $9/40 = 22.5\%$.

**Break-even utilisation:** renting one server full time costs $730 \times 14 = 10220$, so owning is cheaper only if a server is busy more than $9750/10220 \approx 95.4\%$ of the time. With these prices, the spiky store should rent.

The answer depends on the prices and the shape of demand. A flat, predictable workload running all day can be cheaper to own, or to rent on a committed discount.

## How the drivers map to cloud features

| Driver | Cloud feature that answers it | Effect on the business |
|---|---|---|
| Capacity planning | Elastic, on-demand resources | Capacity follows demand |
| Cost reduction | Pay-per-use, provider-run facilities | Less capital tied up |
| Agility | Self-service provisioning | Projects start in minutes |

## Worked example: the cost of guessing wrong

A shop forecasts a peak of 40 servers but the real peak is 55. With a fixed fleet of 40, 15 servers worth of demand is turned away. If each missing server means Rs 2,000 of lost sales per peak hour and the peak lasts 10 hours, the loss is $15 \times 2000 \times 10 = 3{,}00{,}000$ rupees. If the peak had been only 25, 15 bought servers would sit idle, costing $15 \times 9750 = 1{,}46{,}250$ rupees every month. Elastic capacity removes the need to choose one forecast in advance.

## Common mistakes

- Mixing up drivers (business reasons) with innovations (technologies).
- Saying cloud is always cheaper. It depends on utilisation and usage pattern.
- Calling virtualisation and cloud the same thing. Virtualisation is a building block; cloud adds self-service, pooling, elasticity and metering.

## Exam notes

**Memorise**

- [ ] Three drivers: capacity planning, cost reduction, organisational agility
- [ ] Lead, lag and match strategies
- [ ] Innovations: clustering, grid, virtualisation, containerisation, serverless

**Likely questions**

1. **What is capacity planning?**
   Determining and fulfilling future demand for an organisation's IT resources.
2. **Difference between over-provisioning and under-provisioning?**
   Capacity above demand (waste) versus demand above capacity (lost service).
3. **Which strategy adds capacity in anticipation of demand?**
   Lead strategy.
4. **How does virtualisation enable cloud?**
   It lets physical hardware be split into isolated, software-defined servers that can be created and moved on demand.
