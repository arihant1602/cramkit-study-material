---
title: "Formal Modelling Framework for Fog Computing"
summary: "The three-layer model with cloud, edge resources and end devices, their parameters, and how to formulate a problem with it."
---

# Formal Modelling Framework for Fog Computing

## The idea in plain language

To talk precisely, describe the fog as **three layers of resources joined by links**, and give each resource and link a few numbers. Then any particular problem is built from these.

## The three layers

```mermaid
flowchart TB
    C["Cloud c: very large, fast, cheap per unit, far away"] --- E1["Edge resource e1"]
    C --- E2["Edge resource e2"]
    E1 --- D1["End devices of e1"]
    E2 --- D2["End devices of e2"]
```

Higher layers have more capacity but are farther from the devices. Each end device connects to one edge resource, and every edge resource connects to the cloud.

## Notation

| Symbol | Meaning |
|---|---|
| $c$ | The cloud |
| $E$ | Set of edge resources |
| $D_e$ | End devices connected to edge resource $e$; $D$ is their union |
| $R = \{c\} \cup E \cup D$ | All resources |
| $a(r)$ | Compute capacity of resource $r$ |
| $s(r)$ | Compute speed of $r$ |
| $w(r)$ | Extra energy per instruction on $r$ |
| $L$ | All links: cloud-edge and edge-device |
| $t(l)$ | Latency of link $l$ |
| $b(l)$ | Bandwidth of link $l$ |
| $w(l)$ | Extra energy per byte sent on $l$ |

## Using the framework

For a task with $I$ instructions and $B$ bytes of input run on edge resource $e$ for device $d$:

$$T = t(de) + \frac{B}{b(de)} + \frac{I}{s(e)}$$

$$\text{Energy} = B\, w(de) + I\, w(e)$$

(The reply is ignored here.) For the cloud, add the edge-cloud link's latency, transfer time and energy.

## Worked example: edge or cloud?

$I = 10^9$ instructions, $B = 1$ MB.

| Item | Value |
|---|---|
| Device-edge link | $t = 2$ ms, $b = 10$ MB/s |
| Edge-cloud link | $t = 40$ ms, $b = 5$ MB/s |
| $s(e)$, $s(c)$ | $5 \times 10^9$, $2 \times 10^{10}$ instructions per second |

- Edge: $2 + 100 + 200 = 302$ ms.
- Cloud: $2 + 100 + 40 + 200 + 50 = 392$ ms.

Edge wins. With $I = 10^{10}$: edge $= 2102$ ms, cloud $= 842$ ms, so the cloud wins. The break-even is where the extra network time (240 ms) equals the computing time saved.

$$\frac{I}{5 \times 10^9} - \frac{I}{2 \times 10^{10}} = 0.24 \Rightarrow I = 1.6 \times 10^9$$

## Formulating a placement problem

For tasks $k$ and resources $r$, let $x_{kr} \in \{0,1\}$.

- Each task runs once: $\sum_r x_{kr} = 1$.
- Capacity: $\sum_k m_k x_{kr} \le a(r)$.
- Deadline: $T_{kr} x_{kr} \le T_k^{max}$.
- Objective: minimise $\sum_{k,r} \text{Energy}_{kr}\, x_{kr}$.

## Example for a patient monitoring system

| Part | Choice |
|---|---|
| Variables | $x_{kr}$ placement of each patient's analysis; bandwidth share $y_k$ |
| Domains | $x_{kr} \in \{0,1\}$; $y_k \in [0, B_{max}]$ |
| Constraints | CPU and memory of each fog node; alarm deadline; link bandwidth; sensitive data only on trusted nodes |
| Objectives | Minimise latency, minimise energy, maximise reliability (replicas) |

## Objective expressions for a task set

- **Total latency**: $\sum_{k,r} T_{kr}\, x_{kr}$.
- **Worst latency**: minimise $L$ subject to $\sum_r T_{kr} x_{kr} \le L$ for every task $k$.
- **Total energy**: $\sum_{k,r} E_{kr}\, x_{kr}$.
- **Cloud usage cost**: $\sum_k p_k\, x_{kc}$, with $p_k$ the price of running task $k$ in the cloud.

The "worst latency" form shows a standard trick: a minimise-the-maximum goal becomes linear by adding one variable.

## What the framework leaves out

It assumes the tree-like topology of each device under one edge resource, constant speeds and bandwidths, and energy proportional to work. Real systems add queuing, mobility, device-to-device links and idle power. State these simplifications when you use the model: a formalisation is chosen for the question being asked, not to describe everything.

## Common mistakes

- Using bits and bytes inconsistently.
- Forgetting the link latency and counting only transfer time.
- Writing constraints that no variable appears in.

## Exam notes

**Memorise**

- [ ] Three layers and sets $c$, $E$, $D$
- [ ] $a, s, w$ for resources; $t, b, w$ for links
- [ ] Time and energy expressions

**Likely questions**

1. **What parameters describe a link?**
   Latency, bandwidth and energy per byte.
2. **Formulate a multi-objective placement problem.**
   State variables, domains, constraints and at least three objectives, as above.
3. **When is the cloud better?**
   For compute-heavy tasks with modest data.
