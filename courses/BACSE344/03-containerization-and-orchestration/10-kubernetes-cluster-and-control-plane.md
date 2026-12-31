---
title: "Kubernetes Cluster and Control Plane"
summary: "Control plane components, the reconciliation loop, quorum and autoscaling."
---

# Kubernetes Cluster and Control Plane

## The idea in plain language

You declare what you want, such as "three copies of this app". Kubernetes keeps comparing what exists with what you asked for and fixes the difference.

A **cluster** is a **control plane** plus a set of worker **nodes**.

## Control plane components

| Component | Role |
|---|---|
| **kube-apiserver** | Front door; all reads and writes go through its REST API |
| **etcd** | Consistent key-value store holding all cluster state |
| **kube-scheduler** | Picks a node for each new pod |
| **kube-controller-manager** | Runs controllers (node, ReplicaSet, job and others) |
| **cloud-controller-manager** | Links to the cloud provider's load balancers, nodes and routes |

```mermaid
flowchart LR
    U["kubectl"] --> A["kube-apiserver"]
    A <--> E[("etcd")]
    S["scheduler"] <--> A
    C["controller manager"] <--> A
    CC["cloud controller manager"] <--> A
    A <--> K1["Node 1 kubelet"]
    A <--> K2["Node 2 kubelet"]
```

Only the API server talks to etcd.

## The reconciliation loop

1. You apply a manifest; the API server validates and stores it.
2. The deployment controller creates a ReplicaSet, which creates pod objects.
3. The scheduler **filters** nodes that can run each pod, **scores** them and binds it.
4. The kubelet on that node starts the containers.
5. Controllers keep watching and replace anything missing.

## High availability and quorum

Production control planes run several API servers and an odd number of etcd members. etcd needs a majority (**quorum**) to accept writes:

$$q = \left\lfloor \frac{n}{2} \right\rfloor + 1, \qquad \text{failures tolerated} = n - q$$

| Members | Quorum | Tolerates |
|---|---|---|
| 1 | 1 | 0 |
| 3 | 2 | 1 |
| 4 | 3 | 1 |
| 5 | 3 | 2 |

Four members tolerate no more failures than three.

## Autoscaling

| Autoscaler | Changes |
|---|---|
| Horizontal Pod Autoscaler (HPA) | Number of pods |
| Vertical Pod Autoscaler (add-on) | Requests and limits |
| Cluster Autoscaler or Karpenter | Number of nodes |

The HPA formula is:

$$\text{desired} = \left\lceil \text{current} \times \frac{\text{currentMetric}}{\text{targetMetric}} \right\rceil$$

It does nothing if the ratio is within a tolerance of 1.0 (default 0.1).

## Worked example 1: HPA

Target CPU utilisation is 60% of requests.

| Current pods | Current CPU | Ratio | Desired |
|---|---|---|---|
| 4 | 90% | 1.5 | $\lceil 6 \rceil = 6$ |
| 6 | 30% | 0.5 | $\lceil 3 \rceil = 3$ |
| 5 | 63% | 1.05 | 5 (within tolerance) |

Scale down is also delayed by a stabilisation window (default 5 minutes) to avoid flapping.

## Worked example 2: rolling update

A Deployment with 10 replicas, `maxSurge: 25%` and `maxUnavailable: 25%`. Surge rounds up to 3 and unavailable rounds down to 2. During the update there are at most $10 + 3 = 13$ pods and at least $10 - 2 = 8$ available.

```bash
kubectl set image deployment/web web=nginx:1.28
kubectl rollout status deployment/web
kubectl rollout undo deployment/web
```

## Services and networking

Every pod gets its own IP and pods can reach each other across nodes. A **Service** selects pods by label and offers a stable virtual IP and DNS name.

| Service type | Reachable from |
|---|---|
| ClusterIP (default) | Inside the cluster |
| NodePort | A port on every node |
| LoadBalancer | Outside, through a cloud load balancer |

**Ingress** (or the newer Gateway API) routes outside HTTP traffic to Services by host and path.

In a managed service such as Amazon EKS, the provider runs the control plane and you look after workloads and, unless serverless, the nodes.

## Common mistakes

- Saying kubectl talks to etcd or nodes directly.
- Using an even number of etcd members.
- Confusing HPA (pods) with cluster autoscaling (nodes).

## Exam notes

**Memorise**

- [ ] API server, etcd, scheduler, controller manager, cloud controller manager
- [ ] Quorum and HPA formulas

**Likely questions**

1. **Where is cluster state stored?**
   etcd.
2. **How does the scheduler choose a node?**
   Filter then score.
3. **What is declarative management?**
   You state the desired state and controllers make the actual state match.
