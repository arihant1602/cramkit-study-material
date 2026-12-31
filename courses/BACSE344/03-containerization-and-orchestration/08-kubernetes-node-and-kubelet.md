---
title: "Kubernetes Node and Kubelet"
summary: "The worker machine in a cluster and the agent on it that runs pods."
---

# Kubernetes Node and Kubelet

## The node

### The idea in plain language

A Kubernetes **node** is one machine, physical or virtual, that runs your containers. The control plane decides what runs where; nodes do the running.

### Components on every node

| Component | Job |
|---|---|
| **kubelet** | Agent that makes sure the containers described for this node are running |
| **Container runtime** | Runs containers through the CRI (containerd, CRI-O) |
| **kube-proxy** | Maintains network rules so Service addresses reach the right pods (some network plugins replace it) |

```mermaid
flowchart TD
    subgraph N["Worker node"]
        K["kubelet"] --> RT["Container runtime"]
        RT --> P1["Pod A"]
        RT --> P2["Pod B"]
        KP["kube-proxy"] --> P1
        KP --> P2
    end
    API["API server"] <--> K
```

### Node status

A node reports **conditions**: `Ready`, `MemoryPressure`, `DiskPressure`, `PIDPressure`, `NetworkUnavailable`. It renews a heartbeat lease; if it stops, it is marked not ready and after a timeout its pods are evicted and controllers make replacements elsewhere.

### Capacity and allocatable

**Allocatable** = node capacity minus reservations for the system and Kubernetes daemons minus eviction thresholds. The scheduler places pods by their **requests** against allocatable.

### Scheduling controls

| Control | Effect |
|---|---|
| `nodeSelector` / affinity | Pod chooses nodes by label |
| Taints and tolerations | Node repels pods unless they tolerate it |
| `kubectl cordon` | No new pods on the node |
| `kubectl drain` | Evicts pods for maintenance |

### Worked example: how many pods fit

A node has 8 CPUs and 32 GiB. Reserved: 0.5 CPU and 2 GiB. Each pod requests 500m CPU and 1 GiB.

- Allocatable CPU: $8000 - 500 = 7500$ millicores, so $7500/500 = 15$ pods.
- Allocatable memory: $32 - 2 = 30$ GiB, so 30 pods.

CPU is the limit: **15 pods**. (A default per-node pod cap of 110 also applies.)

### Commands

```bash
kubectl get nodes -o wide
kubectl describe node worker-1
kubectl drain worker-1 --ignore-daemonsets
kubectl uncordon worker-1
```

## The kubelet

### The idea in plain language

The **kubelet** is the foreman on each node. It reads the work order (pod specification), makes sure it is done and reports back.

### Definition

The kubelet is an agent that runs on every node. It takes a set of **PodSpecs**, mainly from the API server, and ensures the containers described in them are running and healthy. It does not manage containers that Kubernetes did not create.

### What it does

1. Registers the node with the API server.
2. Watches for pods assigned to its node.
3. Asks the container runtime (over the **CRI**) to pull images and start containers.
4. Sets up volumes and, through the network plugin used by the runtime, pod networking.
5. Runs **liveness, readiness and startup probes**.
6. Reports pod and node status and renews the node lease.
7. Evicts pods when the node is short of memory or disk.

```mermaid
sequenceDiagram
    participant S as Scheduler
    participant A as API server
    participant K as kubelet
    participant R as Runtime
    S->>A: Bind pod to node
    K->>A: Watch pods for this node
    A-->>K: PodSpec
    K->>R: Pull image and create containers
    R-->>K: Running
    K->>A: Update status
```

### Static pods

The kubelet can also run pods from files in a local directory, without the API server. These **static pods** are how `kubeadm` clusters start the control plane components.

### Restart policy

| `restartPolicy` | Restarts the container |
|---|---|
| Always (default) | Whenever it exits |
| OnFailure | On non-zero exit |
| Never | Never |

Repeated crashes are restarted with growing delays, shown as `CrashLoopBackOff`.

### Worked example 1: liveness timing

```yaml
livenessProbe:
  httpGet:
    path: /healthz
    port: 80
  initialDelaySeconds: 10
  periodSeconds: 5
  failureThreshold: 3
```

If the app hangs after it is healthy, three consecutive failures 5 s apart are needed, so a restart is triggered roughly 10 to 15 s after the hang (plus any probe timeout).

### Worked example 2: back-off

With a delay that starts at 10 s, doubles each time and is capped at 300 s, the delays are 10, 20, 40, 80, 160, 300, 300.

## Common mistakes

- Saying the scheduler places pods by actual usage. It uses requests.
- Putting the scheduler or etcd in the list of worker node components.
- Forgetting to uncordon after maintenance.
- Saying the kubelet schedules pods. The **scheduler** does; the kubelet runs them.
- Saying the kubelet runs as a pod. It normally runs as a system service on the node.

## Exam notes

**Memorise**

- [ ] kubelet, runtime, kube-proxy
- [ ] Allocatable and requests; drain and cordon
- [ ] Node agent; PodSpec; CRI; probes; status reporting

**Likely questions**

1. **What happens to pods when a node fails?**
   Controllers create replacement pods on healthy nodes (bare pods are not replaced).
2. **Difference between cordon and drain?**
   Cordon stops new scheduling; drain also evicts current pods.
3. **Who talks to the container runtime?**
   The kubelet.
4. **What is a static pod?**
   A pod managed directly by the kubelet from a local manifest.
5. **What does CrashLoopBackOff mean?**
   A container keeps failing and restarts are being delayed.
