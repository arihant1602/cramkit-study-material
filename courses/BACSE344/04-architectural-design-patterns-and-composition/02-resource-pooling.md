---
title: "Resource Pooling Architecture"
summary: "Grouping identical resources into pools and keeping them synchronised, including hierarchical pools."
---

# Resource Pooling Architecture

## The idea in plain language

Keep spare parts in one shared store, not locked in separate cupboards. Whoever needs some takes it, and returns it when finished.

## Definition

A resource pooling architecture is based on one or more **resource pools**, in which identical IT resources are grouped and maintained by a system that automatically ensures they **remain synchronised**.

## Kinds of pool

| Pool | Contents |
|---|---|
| Physical server pool | Networked servers with OS installed, ready |
| Virtual server pool | VMs from chosen templates |
| Storage pool | File or block storage structures |
| Network pool | Preconfigured connectivity devices and virtual switches |
| CPU pool | Processing cores ready to allocate |
| Memory pool | RAM for new or growing servers |

Pools can be combined, one dedicated pool per cloud consumer or application.

## Hierarchical pools

- **Parent pool**: the top pool.
- **Sibling pools**: split from the same parent, isolated from each other, usually drawn from the same physical resource type. Consumers get access only to their own.
- **Nested pools**: a larger pool divided into smaller ones with the same kinds of resources, for example for departments.

```mermaid
flowchart TD
    P["Parent pool: 64 vCPU, 256 GB"] --> A["Sibling pool A: 40 vCPU, 160 GB"]
    P --> B["Sibling pool B: 24 vCPU, 96 GB"]
    A --> A1["Nested: web, 24 vCPU"]
    A --> A2["Nested: batch, 16 vCPU"]
```

Supporting mechanisms include the audit monitor, cloud usage monitor, hypervisor, logical network perimeter, pay-per-use monitor, remote administration system, resource management system and resource replication.

## Worked example 1: allocation and reclaim

Pool A above has 40 vCPUs. Events in order:

| Event | Allocated | Free |
|---|---|---|
| Web takes 24 | 24 | 16 |
| Batch takes 12 | 36 | 4 |
| Web asks for 8 more | refused, only 4 free | 4 |
| Batch job ends, releases 12 | 24 | 16 |
| Web takes 8 | 32 | 8 |

## Worked example 2: why pooling lowers total capacity

Two teams peak at 30 vCPUs each, at different times, and their combined use never exceeds 40. Separate capacity needs $30 + 30 = 60$; a shared pool needs 40, a third less.

## Keeping a pool healthy

The resource management system tracks each item as free or allocated, returns released items after cleaning them (wiping disks and memory so one tenant cannot read another's data), replaces failed items and tops the pool up before it runs out. **Thin provisioning** promises more capacity than physically exists on the bet that not all of it is used at once; it needs close monitoring.

## Worked example 3: thin provisioning

A 10 TB storage pool has 25 consumers, each allocated 1 TB, so 25 TB is promised: an overcommit of 2.5 to 1. If average use is 30%, real use is 7.5 TB, or 75% of the pool. At 40% average use it would reach 10 TB and the pool would be full.

## Why synchronisation matters

Items in a pool must be interchangeable. If one server in a virtual server pool has an older patch level, an application may behave differently depending on which one it receives. Pools are therefore built from one template and updated together.

## Common mistakes

- Treating a pool as a single big server. A VM still has to fit on a real host.
- Saying sibling pools share resources freely. They are isolated from one another.

## Exam notes

**Memorise**

- [ ] Identical resources, grouped, automatically synchronised
- [ ] Parent, sibling, nested

**Likely questions**

1. **Name four types of pool.**
   Server, storage, network, CPU, memory (any four).
2. **Difference between sibling and nested pools?**
   Siblings are separate pools split from one parent; nested pools are subdivisions inside a pool.
