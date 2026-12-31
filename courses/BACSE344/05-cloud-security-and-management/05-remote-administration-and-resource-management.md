---
title: "Remote Administration System and Resource Management System"
summary: "The portals and APIs consumers use and the system that coordinates resources behind them."
---

# Remote Administration System and Resource Management System

## The idea in plain language

One is the **control panel** you see. The other is the **engine room** that carries out what you press.

Cloud management mechanisms are the tools that control IT resources: remote administration, resource management, SLA management and billing management.

## Remote administration system

The remote administration system provides **tools and user interfaces** for external cloud resource administrators to configure and administer cloud-based IT resources. It can establish a portal to the management features of the underlying systems.

### Two portals

| Portal | Purpose |
|---|---|
| **Usage and administration portal** | General purpose: centralises management of the consumer's resources and reports usage |
| **Self service portal** | A shopping portal: browse offerings and leasing fees, choose and submit provisioning requests |

Common tasks: configuring and setting up services, provisioning and releasing, monitoring status and usage, tracking QoS and SLA fulfilment, managing costs, accounts and security credentials, capacity planning.

The system also exposes **APIs**, so a consumer can build its own console or migrate between providers that use standard APIs.

In AWS: Management Console, CLI, SDKs, infrastructure as code with CloudFormation.

## Resource management system

The resource management system **coordinates IT resources** in response to management actions from both consumers and providers. Its core is the **Virtual Infrastructure Manager (VIM)**, which coordinates server hardware so virtual server instances can be created from the best underlying physical server.

Tasks:

- Manage virtual IT resource templates and image repository.
- Allocate and release virtual resources into the available physical infrastructure.
- Coordinate IT resources with replication, load balancing and failover.
- Enforce usage and security policies across the lifecycle.
- Monitor operational conditions.

```mermaid
flowchart TD
    A["Administrator"] --> P["Portals and APIs (remote administration)"]
    P --> R["Resource management system (VIM)"]
    R --> DB[("Image and resource database")]
    R --> H["Hypervisors, storage, network"]
```

## Worked example 1: a provisioning request

1. A user picks "2 vCPU, 4 GB, Ubuntu" in the self service portal.
2. The portal checks the account and quota and sends the request.
3. The VIM selects a host with space and copies the image.
4. The hypervisor starts the VM; network rules are applied.
5. Usage recording begins and the portal shows the address.

## Worked example 2: infrastructure as code

```yaml
AWSTemplateFormatVersion: "2010-09-09"
Resources:
  Logs:
    Type: AWS::S3::Bucket
    Properties:
      VersioningConfiguration:
        Status: Enabled
```

Deploying this creates a versioned bucket; deleting the stack removes it (if the bucket is empty). The same file gives the same result every time, unlike manual clicking.

## Why remote administration must be secured

These portals can create, expose or delete everything, so they are a prime target. Require MFA for console users, give each person their own account with least privilege, avoid long lived access keys, and record every API call for audit (CloudTrail in AWS).

## Exam contrast

| Point | Usage and administration portal | Self service portal |
|---|---|---|
| Main use | Manage and monitor what you have | Order new things |
| Shows | Status, usage, cost, security settings | Catalogue and prices |

## Common mistakes

- Merging the two systems into one in answers. The first is the interface; the second does the coordination.
- Confusing hypervisor (one host) with VIM.

## Exam notes

**Memorise**

- [ ] Two portals
- [ ] VIM tasks

**Likely questions**

1. **Where does a consumer order a new server?**
   Self service portal.
2. **What is at the core of resource management?**
   The virtual infrastructure manager.
