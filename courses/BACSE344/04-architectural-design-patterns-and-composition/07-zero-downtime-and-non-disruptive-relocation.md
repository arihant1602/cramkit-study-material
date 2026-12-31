---
title: "Zero Downtime and Non-Disruptive Service Relocation"
summary: "Moving virtual servers and services without interrupting users, and the live migration arithmetic."
---

# Zero Downtime and Non-Disruptive Service Relocation

## The idea in plain language

A physical server needs repair, but its users should not notice. So the workload is moved while it keeps running.

## Zero downtime architecture

A physical server is a single point of failure for all the virtual servers on it. The zero downtime architecture establishes a failover system that lets virtual servers be **moved dynamically to another physical host** when the original fails or needs maintenance, using **live VM migration**.

Virtual server images are kept on **shared cloud storage** that all the hosts can reach. A cluster manages the group of physical servers.

```mermaid
flowchart LR
    subgraph H1["Host A (failing)"]
        V1["VM"]
    end
    subgraph H2["Host B"]
        V2["VM (moved)"]
    end
    V1 -->|"live migration"| V2
    V1 --- S[("Shared storage")]
    V2 --- S
```

## Non-disruptive service relocation

A cloud service can become unavailable when its demand rises too far, or when its host is upgraded or decommissioned. This architecture establishes a system by which a predefined event triggers the **duplication or migration of the cloud service at runtime**, avoiding disruption.

Steps:

1. A scaling listener or monitor detects the condition.
2. A second implementation is created on a destination host (by migration or a fresh duplicate).
3. State is synchronised.
4. Requests are redirected to the new instance.
5. The original is removed.

Migration is used for a whole virtual server; duplication for a service implementation, often with the old one serving until the new one is ready.

## Live migration: pre-copy

1. Copy all memory while the VM keeps running.
2. Copy again the pages changed (**dirtied**) during the last round.
3. Repeat until the remainder is small.
4. Pause briefly, copy the rest and CPU state, resume on the destination.

It converges only if the dirty rate is lower than the link rate.

## Worked example: migration time

VM memory 8 GB, link 10 Gbps = 1.25 GB/s, dirty rate 0.25 GB/s. Stop and copy when 0.1 GB or less remains.

| Round | Data sent | Time | Dirtied meanwhile |
|---|---|---|---|
| 1 | 8 GB | 6.4 s | 1.6 GB |
| 2 | 1.6 GB | 1.28 s | 0.32 GB |
| 3 | 0.32 GB | 0.256 s | 0.064 GB |
| Stop and copy | 0.064 GB | 0.0512 s | 0 |

Total time $6.4 + 1.28 + 0.256 + 0.0512 = 7.99$ s; data sent 9.98 GB; **downtime about 51 ms**, plus switch-over overhead.

"Zero downtime" means no noticeable interruption, not literally zero pause.

## Kubernetes equivalent

A rolling update starts new pods, waits until they pass readiness checks, then removes old ones. **Blue-green** runs two full environments and switches traffic at once; **canary** sends a small share to the new version first.

## Deployment strategies compared

| Strategy | Extra capacity needed | Rollback | Users see the new version |
|---|---|---|---|
| Recreate | None | Redeploy, with downtime | All at once, after a gap |
| Rolling update | Small | Roll back gradually | Gradually |
| Blue-green | A full second environment | Switch traffic back | All at once |
| Canary | Small | Remove the canary | A few first |

A canary that receives 5% of 20,000 requests with a 2% error rate causes $20000 \times 0.05 \times 0.02 = 20$ failed requests before it is withdrawn, against 400 if everyone had received the faulty version.

## Common mistakes

- Saying live migration can recover a VM from a host that has already crashed. A dead host cannot send its memory; the VM is restarted elsewhere from shared storage.
- Forgetting state synchronisation during relocation.

## Exam notes

**Memorise**

- [ ] Zero downtime: live migration plus shared storage
- [ ] Relocation: duplicate or migrate, then redirect
- [ ] Pre-copy steps

**Likely questions**

1. **Why is shared storage needed?**
   So disks need not be copied; only memory and state move.
2. **When does pre-copy fail to converge?**
   When memory is dirtied faster than it can be sent.
