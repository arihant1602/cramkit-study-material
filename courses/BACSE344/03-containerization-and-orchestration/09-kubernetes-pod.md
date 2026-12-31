---
title: "Kubernetes Pod"
summary: "The smallest deployable unit, its lifecycle, resources, probes and controllers."
---

# Kubernetes Pod

## The idea in plain language

Kubernetes does not schedule single containers. It schedules **pods**: a small wrapper holding one or more containers that must live together.

## Definition

A **pod** is the smallest deployable unit in Kubernetes: a group of one or more containers with shared storage and network resources, and a specification for how to run them. Containers in a pod:

- share one **IP address** and port space, and talk over `localhost`;
- can share **volumes**;
- are always scheduled on the same node.

Most pods have one container. A helper in the same pod is a **sidecar**. **Init containers** run to completion before the main ones.

## Lifecycle phases

| Phase | Meaning |
|---|---|
| Pending | Accepted, not yet running (scheduling or pulling images) |
| Running | Bound to a node, at least one container running |
| Succeeded | All containers ended successfully |
| Failed | All ended, at least one in failure |
| Unknown | State cannot be obtained |

Pods are **disposable**. A replacement has a new name and IP, so clients use a **Service**, which gives a stable address.

## Controllers

| Object | Use |
|---|---|
| **Deployment** | Stateless apps; manages ReplicaSets, rolling updates and rollback |
| **StatefulSet** | Stable names and storage, for databases |
| **DaemonSet** | One pod per node, for agents |
| **Job / CronJob** | Run to completion, once or on a schedule |

## Manifest

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: web
          image: nginx:1.27
          ports:
            - containerPort: 80
          resources:
            requests:
              cpu: 250m
              memory: 128Mi
            limits:
              cpu: 500m
              memory: 256Mi
---
apiVersion: v1
kind: Service
metadata:
  name: web
spec:
  selector:
    app: web
  ports:
    - port: 80
      targetPort: 80
```

## Requests, limits and QoS

A **request** is what the scheduler reserves; a **limit** is the maximum. Over the CPU limit, a container is throttled. Over the memory limit, it can be killed (OOMKilled).

| QoS class | Condition | Evicted |
|---|---|---|
| Guaranteed | Every container has CPU and memory requests equal to limits | Last |
| Burstable | At least one request or limit, not Guaranteed | Middle |
| BestEffort | None set | First |

## Probes

| Probe | If it fails |
|---|---|
| Liveness | Container is restarted |
| Readiness | Pod is removed from Service endpoints |
| Startup | Holds the other probes until the app has started |

## Worked example: totals for the manifest

Three replicas request $3 \times 250 = 750$ millicores and $3 \times 128 = 384$ MiB; limits total 1500 millicores and 768 MiB. Requests are below limits, so the pods are **Burstable**.

## Useful commands

```bash
kubectl apply -f web.yaml
kubectl get pods -o wide
kubectl describe pod web-abc123
kubectl logs web-abc123
kubectl exec -it web-abc123 -- sh
kubectl scale deployment web --replicas=5
```

The pod name is a placeholder. `describe` shows events, which explain why a pod is stuck: `Pending` often means no node has enough free requests, and `ImagePullBackOff` means the image name or registry access is wrong.

## Configuration

A **ConfigMap** supplies ordinary settings and a **Secret** supplies sensitive ones, as environment variables or mounted files. Secrets are only base64 encoded by default, so enable encryption at rest and restrict access.

## Common mistakes

- Equating pod and container.
- Creating bare pods and expecting them to come back after failure.
- Mixing up liveness and readiness.

## Exam notes

**Memorise**

- [ ] Shared network and storage; phases
- [ ] Deployment, StatefulSet, DaemonSet, Job
- [ ] Requests versus limits; QoS classes

**Likely questions**

1. **Why use a Service?**
   Pod IPs change; a Service gives a stable name and address and balances across pods.
2. **What is a sidecar?**
   A helper container in the same pod, for example a log shipper.
