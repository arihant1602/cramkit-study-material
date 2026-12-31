---
title: "Service Agents and Middleware"
summary: "The small event driven programs and the software layer that sit between cloud components."
---

# Service Agents and Middleware

## The idea in plain language

Many things in a cloud happen "by watching": counting requests, checking health, adding a server when busy. A **service agent** is a small program that watches messages or resources and reacts. **Middleware** is the software layer that lets separate applications talk without each one solving networking, queuing and security itself.

## Service agent

A service agent is an **event-driven program** that does not necessarily expose a published interface. It intercepts messages at run time.

| Type | Behaviour |
|---|---|
| **Active** | On intercepting a message, it takes action and may change the message or its route |
| **Passive** | Only reads a copy of the message, then captures parts for monitoring, logging or reporting |

```mermaid
flowchart LR
    C["Cloud service consumer"] --> A["Service agent"]
    A --> S["Cloud service"]
    A -.->|"usage record"| L["Log or monitoring store"]
```

Cloud mechanisms built from service agents include the usage monitor, the automated scaling listener, the failover system's monitor and the pay-per-use monitor.

## Middleware

**Middleware** is software between the operating system and applications that provides common services to distributed programs.

| Kind | Job | Example |
|---|---|---|
| Message oriented | Asynchronous queues and topics | RabbitMQ, Kafka, Amazon SQS |
| Remote procedure call | Call a function on another machine | gRPC |
| Web and application servers | Host application logic | Nginx, Apache Tomcat |
| Database middleware | Uniform database access | JDBC, ODBC |
| API gateway and service bus | Routing, authentication, transformation | Amazon API Gateway, enterprise service bus |

It hides differences in operating systems, languages and locations, and adds loose coupling.

### Why queues help

With a direct call, both sides must be up and equally fast. With a queue, the producer drops a message and carries on; consumers take messages at their own speed. A burst becomes a backlog, not an error.

## Worked example 1: a passive agent measuring usage

```python
def service(request):
    return "ok:" + request

usage = {}

def agent(consumer, request):
    usage[consumer] = usage.get(consumer, 0) + 1   # record only
    return service(request)                        # message unchanged

for consumer, req in [("asha", "a"), ("ravi", "b"), ("asha", "c")]:
    agent(consumer, req)

print(usage)
```

Output:

```text
{'asha': 2, 'ravi': 1}
```

This is passive: the request reaches the service unchanged. An **active** agent could reject the third request or send it to a different server.

## Worked example 2: queue backlog

Orders arrive at 500 per second for 60 seconds. Workers process 300 per second.

- Backlog after 60 s: $(500 - 300) \times 60 = 12000$ messages.
- After the burst, with no new arrivals, time to drain: $12000 / 300 = 40$ s.

Nothing is lost if the queue can hold 12000 messages. With a direct call and no buffer, up to 200 requests a second would fail or time out.

## Service agent versus cloud service

| Point | Service agent | Cloud service |
|---|---|---|
| Published interface | Usually none | Yes |
| Invoked by | An event, such as a passing message | A consumer calling it |
| Typical job | Observe, filter, record, trigger | Provide a business function |

## Where agents are placed

An agent can sit inside the consumer's runtime, on the network path, or beside the service on the provider's host. On the path it sees every message but adds a little delay, and if it fails the traffic can stop. A passive agent that works on a copy of the traffic avoids that risk.

## Worked example 3: an active agent

A provider limits each consumer to 3 requests per window. An active agent counts them and rejects the extra ones before they reach the service. For the requests asha, asha, ravi, asha, asha it forwards the first, second, third and fourth, and rejects the fifth, because it is Asha's fourth request. The service never sees the rejected message, which is what separates an active agent from a passive one.

## Common mistakes

- Calling every microservice a service agent. An agent reacts to events and need not publish an interface.
- Saying a passive agent modifies messages.
- Treating middleware as one product. It is a category.

## Exam notes

**Memorise**

- [ ] Active versus passive service agent
- [ ] Middleware: message, RPC, application server, database, API gateway

**Likely questions**

1. **Give an example of a mechanism that is a service agent.**
   Cloud usage monitor or automated scaling listener.
2. **Why use message middleware between tiers?**
   To decouple them and absorb bursts.
