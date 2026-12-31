---
title: "Common Container Technologies"
summary: "Engines, runtimes, image standards and orchestrators in the container world."
---

# Common Container Technologies

## The idea in plain language

"Containers" is not one product. There is a tool you type commands into, a lower layer that actually starts the processes, a standard so images work everywhere and a system that runs many containers across machines.

## The layers

```mermaid
flowchart TD
    O["Orchestrator: Kubernetes, Docker Swarm"] --> E["Engine or high level runtime: Docker, containerd, CRI-O, Podman"]
    E --> R["Low level runtime: runc"]
    R --> K["Linux kernel: namespaces and cgroups"]
```

## Main technologies

| Technology | What it is |
|---|---|
| **Docker** | The most widely used platform to build, ship and run containers |
| **containerd** | A runtime daemon that manages images and container lifecycle; used by Docker and Kubernetes |
| **runc** | Small tool that creates a container as the OCI runtime specification describes |
| **CRI-O** | A lightweight runtime made for Kubernetes |
| **Podman** | Daemonless engine with a Docker-like command line, supports rootless use |
| **LXC / LXD** | System containers that behave like light machines |
| **Kubernetes** | Orchestrator: schedules, scales and heals containers on a cluster |
| **Docker Swarm** | Docker's simpler built-in orchestrator |

### Cloud offerings (AWS)

| Service | Role |
|---|---|
| ECR | Image registry |
| ECS | AWS's own container orchestrator |
| EKS | Managed Kubernetes |
| Fargate | Runs containers without you managing servers |

## Standards

The **Open Container Initiative (OCI)** defines image, runtime and distribution specifications, so an image built by one tool runs under another. Kubernetes talks to runtimes through the **Container Runtime Interface (CRI)**.

> [!NOTE]
> Kubernetes removed its built-in Docker adapter (dockershim) in version 1.24. Images built with Docker still run, because they are OCI images run by containerd or CRI-O.

## Application containers and system containers

| Point | Application container | System container |
|---|---|---|
| Runs | One main process | Many services, like a small machine |
| Example | Docker | LXC |

## Worked example: picking tools

| Need | Choice |
|---|---|
| Build and test on a laptop | Docker or Podman |
| Run 3 containers on one server | Docker Compose |
| Run hundreds across many nodes with self healing | Kubernetes |
| Run containers with no server management on AWS | ECS or EKS with Fargate |

A `compose.yaml` for a web app and its database:

```yaml
services:
  web:
    image: nginx:1.27
    ports:
      - "8080:80"
    depends_on:
      - db
  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_PASSWORD: change-me
    volumes:
      - dbdata:/var/lib/postgresql/data
volumes:
  dbdata:
```

`docker compose up -d` starts both. `depends_on` here controls start order only, not readiness.

## What happens between the tools

When Docker starts a container, the client asks the daemon, the daemon asks containerd, and containerd uses runc to create the process. Kubernetes skips the Docker daemon and asks containerd or CRI-O directly through the CRI. Because all of them follow OCI formats, one image works in both paths.

## Image tags

An image name looks like `registry/repository:tag`. A tag such as `latest` can be moved to a new image at any time, so production deployments should pin a version tag, or a digest (`@sha256:...`), which always means exactly one image.

## Choosing an orchestrator on AWS

| Point | ECS | EKS |
|---|---|---|
| Model | AWS specific | Standard Kubernetes |
| Learning effort | Lower | Higher |
| Portability to other clouds | Low | High |
| Unit that runs | Task | Pod |

## Common mistakes

- Treating Docker and Kubernetes as competitors. One packages and runs containers; the other orchestrates them across machines.
- Saying Kubernetes can no longer run Docker images.

## Exam notes

**Memorise**

- [ ] Docker, containerd, runc, Podman, LXC, CRI-O
- [ ] OCI and CRI

**Likely questions**

1. **What is runc?**
   A low level OCI runtime that creates and runs containers.
2. **What does an orchestrator add?**
   Scheduling, scaling, self healing, service discovery and rolling updates.
