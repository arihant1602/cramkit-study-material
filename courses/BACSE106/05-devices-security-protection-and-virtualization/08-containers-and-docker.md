---
title: "OS Level Virtualization, Containers and Docker"
summary: "Containers built from namespaces and control groups, Docker images, layers, commands and a Dockerfile, and a comparison with virtual machines."
---

# OS Level Virtualization, Containers and Docker

**OS level virtualization** runs several isolated user spaces on **one shared kernel**. Each is a **container**: an isolated group of processes with its own view of the system.

---

## 1. How Containers Work on Linux

| Feature | Provides |
| :--- | :--- |
| **Namespaces** | isolated views: PID, network, mount, user, hostname (UTS), IPC |
| **Control groups (cgroups)** | limits on CPU, memory, I/O |
| Union file system (overlay) | stacked read only layers plus a writable layer |
| Capabilities and seccomp | reduce privileges and system calls |

A process inside a container can see itself as PID 1 while the host sees an ordinary PID.

---

## 2. Docker Basics

| Term | Meaning |
| :--- | :--- |
| Image | read only template made of layers |
| Container | a running (or stopped) instance of an image |
| Dockerfile | recipe to build an image |
| Registry | store of images, for example Docker Hub |
| Daemon (`dockerd`) | builds and runs containers, driven by the `docker` client |
| Volume | data kept outside the container's writable layer |

```mermaid
flowchart LR
    F["Dockerfile"] -->|"docker build"| I["Image"]
    I -->|"docker push"| R["Registry"]
    R -->|"docker pull"| I
    I -->|"docker run"| C["Container"]
```

### A Dockerfile

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY app.py .
CMD ["python", "app.py"]
```

### Commands

These need a Docker installation and are not run here.

```bash
# not runnable here: needs Docker
docker build -t hello:1 .                 # build from the Dockerfile
docker run --rm hello:1                   # run once, then remove
docker run -d -p 8080:80 --name web nginx # background, map port 8080 to 80
docker ps -a                              # list containers
docker logs web                           # output
docker stop web && docker rm web          # stop and remove
docker run --memory 256m --cpus 0.5 hello:1   # cgroup limits
```

### Image layers: worked example

Two images share a 120 MB base and add 30 MB and 50 MB of their own. Stored separately they need $150 + 170 = 320$ MB. With shared layers: $120 + 30 + 50 = 200$ MB.

---

## 3. Containers Against Virtual Machines

| Point | Container | Virtual machine |
| :--- | :--- | :--- |
| Includes | app and libraries | full guest OS |
| Kernel | shared with host | own kernel |
| Start time | seconds or less | longer, a whole OS boots |
| Size | usually MB | usually GB |
| Isolation | weaker (kernel shared) | stronger |
| Different OS kernel | not possible | possible |
| Density | high | lower |

```mermaid
flowchart TB
    subgraph VM["Virtual machines"]
        A1["App, libs, guest OS"] --> H["Hypervisor"]
        A2["App, libs, guest OS"] --> H
        H --> M1["Hardware"]
    end
    subgraph CT["Containers"]
        B1["App, libs"] --> E["Container engine and host kernel"]
        B2["App, libs"] --> E
        E --> M2["Hardware"]
    end
```

On Windows and macOS, Linux containers run inside a lightweight Linux VM.

### Worked example: how many fit

A host has 32 GB, with 2 GB for itself. Each app needs 200 MB. A VM adds 1 GB for its guest OS, a container about 10 MB (assumed figures).

- VMs: $\lfloor 30 \times 1024 / 1224 \rfloor = 25$.
- Containers: $\lfloor 30 \times 1024 / 210 \rfloor = 146$.

### Which to use

| Case | Choice |
| :--- | :--- |
| Run Windows software on a Linux server | VM |
| Many copies of one microservice | containers |
| Untrusted tenants needing strong isolation | VMs (often with containers inside) |

---

## Common Mistakes

- **"A container is a small VM."** It has no own kernel.
- **Keeping data only inside the container.** It is lost when the container is removed. Use volumes.
- **Confusing image and container.**

---

## Exam notes

**Memorise**

- Namespaces isolate, cgroups limit.
- Image, container, Dockerfile, registry.
- Container against VM table.

**Likely questions**

1. **What makes containers lightweight?**
   - They share the host kernel.

2. **What do cgroups do?**
   - Limit and account for resources.

3. **Image against container?**
   - Template against running instance.
