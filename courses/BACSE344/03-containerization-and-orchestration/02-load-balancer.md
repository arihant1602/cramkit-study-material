---
title: "Load Balancer"
summary: "Runtime workload distribution logic, common algorithms and layer 4 versus layer 7."
---

# Load Balancer

## The idea in plain language

With three checkout counters, someone should send each customer to a sensible queue. A **load balancer** does that for requests.

## Definition

The load balancer mechanism is a runtime agent with logic designed to distribute a workload across two or more IT resources, so that they together give higher capacity and reliability than one could.

Beyond simple even division it can provide:

- **Asymmetric distribution**: more work to resources with higher capacity.
- **Workload prioritisation**: schedule, queue, discard or distribute by priority.
- **Content aware distribution**: route based on what the request contains.

It can be a multi-layer network switch, a dedicated hardware appliance, software (common in server OSes) or a service agent. It usually sits between consumers and the resources.

```mermaid
flowchart LR
    C["Consumers"] --> LB["Load balancer"]
    LB --> A["Server A"]
    LB --> B["Server B"]
    LB --> D["Server C"]
    LB -.->|"health checks"| A
```

## Algorithms

| Algorithm | Rule | Good when |
|---|---|---|
| Round robin | Take turns | Servers and requests are similar |
| Weighted round robin | Turns in proportion to weight | Servers differ in size |
| Least connections | Choose the least busy | Request durations vary |
| IP or cookie hash | Same client goes to same server | Session affinity is needed |

## Layer 4 and layer 7

| Point | Layer 4 | Layer 7 |
|---|---|---|
| Looks at | IP and port | HTTP path, host, headers, cookies |
| Speed | Faster | More processing |
| AWS | Network Load Balancer | Application Load Balancer |

## Worked example: three algorithms

Weights are A = 3, B = 1, C = 1.

```python
import itertools
servers = {"A": 3, "B": 1, "C": 1}          # name: weight

cycle = itertools.cycle(servers)
print("round robin ", [next(cycle) for _ in range(6)])

weighted = [s for s, w in servers.items() for _ in range(w)]
cycle = itertools.cycle(weighted)
print("weighted    ", [next(cycle) for _ in range(6)])

active = {"A": 12, "B": 7, "C": 9}
picks = []
for _ in range(4):
    s = min(active, key=active.get)
    active[s] += 1
    picks.append(s)
print("least conn  ", picks, active)
```

Output:

```text
round robin  ['A', 'B', 'C', 'A', 'B', 'C']
weighted     ['A', 'A', 'A', 'B', 'C', 'A']
least conn   ['B', 'B', 'B', 'C'] {'A': 12, 'B': 10, 'C': 10}
```

Weighted round robin gives A three of every five requests. Least connections starts with B (7 active) and keeps choosing it until it ties with C at 9; ties here go to the server listed first, so B again, then C.

## Health checks

The balancer probes each server, for example `GET /health` every 10 s, and removes it after 3 failures, putting it back after some successes.

A dead server can stay in rotation for about 30 s. With 100 requests per second over 4 servers, it receives 25 per second, so up to about $25 \times 30 = 750$ requests may fail unless clients retry. Shorter intervals reduce this but risk removing a server that is only briefly slow.

## Beyond one region

**Global** balancing uses DNS answers or anycast to send users to a nearby healthy region, while a regional balancer spreads requests among servers there.

## Priority and content aware distribution

Under overload a balancer can serve paid customers first, queue free ones and discard the least important requests. With content awareness, video uploads go to servers with large disks and login requests to a small hardened group. Both need the balancer to read the request, so they work at layer 7.

## Common mistakes

- Making the balancer itself a single point of failure. Run it redundantly.
- Keeping sessions in server memory, which forces sticky routing and uneven load. Store sessions externally.
- Skipping health checks, so failed servers still get traffic.

## Exam notes

**Memorise**

- [ ] Asymmetric, priority and content aware distribution
- [ ] Four algorithms; layer 4 versus layer 7

**Likely questions**

1. **Which algorithm suits unequal servers?**
   Weighted round robin.
2. **How does path based routing work?**
   A layer 7 balancer sends, say, `/images` to one group and `/api` to another.
