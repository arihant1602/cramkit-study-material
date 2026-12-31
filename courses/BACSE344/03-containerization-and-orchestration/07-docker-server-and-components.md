---
title: "Docker Server and Components"
summary: "Docker's client-server architecture, objects, Dockerfile and core commands."
---

# Docker Server and Components

## The idea in plain language

You type `docker run`. A background program does the real work: it fetches the image, sets up isolation and starts your process.

## Architecture

Docker uses a **client-server** design.

```mermaid
flowchart LR
    CLI["docker CLI (client)"] -->|"REST API"| D["dockerd (Docker daemon)"]
    D --> C["containerd"]
    C --> R["runc"]
    R --> CT["Container"]
    D <-->|"pull and push"| REG["Registry"]
```

| Component | Role |
|---|---|
| **Docker client** | Command line that sends requests |
| **Docker daemon (`dockerd`)** | The server: builds images, runs containers, manages networks and volumes |
| **REST API** | Interface between them, over a Unix socket or network |
| **containerd and runc** | Manage and create the containers |
| **Registry** | Stores images; Docker Hub is the default public one |

The server, API and client together are called Docker Engine.

## Docker objects

| Object | Meaning |
|---|---|
| **Image** | Read-only layered template |
| **Container** | Running (or stopped) instance of an image, with a thin writable layer |
| **Dockerfile** | Text instructions to build an image |
| **Volume** | Storage managed by Docker that outlives containers |
| **Network** | Connects containers; the default driver is bridge; also host, none, overlay |

## Dockerfile

```dockerfile
FROM alpine:3
WORKDIR /app
COPY hello.sh .
RUN chmod +x hello.sh
CMD ["./hello.sh"]
```

With `hello.sh` containing:

```bash
#!/bin/sh
echo "Hello from $(uname -s), I am PID $$"
```

```bash
docker build -t hello:1.0 .
docker run --rm hello:1.0
```

Output:

```text
Hello from Linux, I am PID 1
```

The script is **PID 1** because the container has its own process namespace.

| Instruction | Purpose |
|---|---|
| `FROM` | Base image |
| `WORKDIR` | Working directory |
| `COPY` | Add files |
| `RUN` | Execute at **build** time, creating a layer |
| `CMD` | Default command at **run** time |
| `ENTRYPOINT` | The fixed executable; `CMD` then supplies its arguments |
| `EXPOSE` | Documents the port; it does not publish it |

## Everyday commands

| Command | Action |
|---|---|
| `docker pull` / `docker push` | Get or upload an image |
| `docker ps -a` | List containers |
| `docker run -d -p 8080:80 nginx` | Run in background, host 8080 to container 80 |
| `docker exec -it name sh` | Shell inside a running container |
| `docker logs name` | Output |
| `docker stop` / `docker rm` | Stop / delete |

## Layers and caching

Filesystem instructions create layers. Unchanged layers are reused from cache, and shared between images. So copy dependency lists and install before copying the whole source.

## Worked example 1: layer sharing

Three services use the same 80 MB base and add 20 MB, 35 MB and 5 MB.

- Stored separately: $3 \times 80 + 60 = 300$ MB.
- With shared base: $80 + 60 = 140$ MB.

## Worked example 2: resource limits

```bash
docker run --rm --memory=128m --cpus=0.5 hello:1.0
```

cgroups cap this container at 128 MiB of memory and half a CPU. A process that exceeds the memory limit can be killed by the kernel.

## Networking and volumes

On a user defined **bridge** network, containers find each other by name. The `host` driver removes network isolation, `none` disables networking and `overlay` spans several hosts.

```bash
docker network create appnet
docker volume create dbdata
docker run -d --name db --network appnet \
  -e POSTGRES_PASSWORD=change-me \
  -v dbdata:/var/lib/postgresql/data postgres:17-alpine
docker run -d --name web --network appnet -p 8080:80 nginx:1.27
```

`web` can reach the database at host name `db`, port 5432, while the database is not published to the outside at all.

## Common mistakes

- Confusing image and container.
- Confusing `RUN` with `CMD`.
- Assuming `EXPOSE` opens the port. Use `-p`.
- Putting passwords in a Dockerfile; they stay in image layers.

## Exam notes

**Memorise**

- [ ] Client, daemon, registry; image, container, volume, network
- [ ] Main Dockerfile instructions

**Likely questions**

1. **What does the daemon do?**
   Listens for API requests and manages images, containers, networks and volumes.
2. **How is data kept after a container is removed?**
   Use a volume.
3. **What does `-p 8080:80` do?**
   Publishes container port 80 on host port 8080.
