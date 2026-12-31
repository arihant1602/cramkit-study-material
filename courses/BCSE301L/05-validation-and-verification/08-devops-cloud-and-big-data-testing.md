---
title: "DevOps Testing, Cloud Testing and Big Data Testing"
summary: "Testing inside a delivery pipeline, in cloud environments and over large data."
---

# DevOps Testing, Cloud Testing and Big Data Testing

## The idea in plain language

Modern software is released continuously, runs on rented elastic servers and processes huge data. Testing has to keep pace.

## DevOps testing

**DevOps** joins development and operations with automation. **Continuous testing** runs tests at every pipeline stage.

```mermaid
flowchart LR
  C["Commit"] --> B["Build and unit tests"] --> I["Integration and API tests"] --> S["Staging: UI, security, load"] --> D["Deploy"] --> M["Monitor in production"]
  M --> C
```

- **CI** merges and tests frequently; **CD** keeps releases deployable.
- **Shift left**: test early. **Shift right**: monitor and test in production.
- **Canary** release to a few users; **blue green** switches between two environments; **feature flags** hide unfinished work.
- **Infrastructure as code** makes test environments repeatable.

| DORA metric | Meaning |
|---|---|
| Deployment frequency | How often we release |
| Lead time for changes | Commit to production |
| Change failure rate | Share of releases causing problems |
| Time to restore | Recovery time |

Example: 40 releases with 4 failures gives a change failure rate of 10 percent.

Tools: Git, Jenkins, GitHub Actions, Docker, Kubernetes, Selenium, SonarQube.

## Cloud testing

Two meanings: testing **applications in the cloud**, and using the **cloud as a test lab**.

| Test | Question |
|---|---|
| Scalability and elasticity | Does it add and release resources with load? |
| Multi tenancy | Can one customer see another's data? |
| Availability and failover | What if a zone dies? |
| Security | Access control, encryption |
| Cost | Do autoscaling limits hold? |

Benefits: on demand environments, many configurations, pay per use. Challenges: data privacy, provider limits, results that vary between runs.

### Worked example: capacity

Each server handles 120 requests per second; peak is 1,000; keep utilisation at 70 percent. Servers $= \lceil 1000 / (120 \times 0.7) \rceil = \lceil 11.9 \rceil = 12$. A load test should confirm that autoscaling reaches 12.

## Big data testing

Big data has **volume, velocity, variety, veracity** (and value).

| Stage | Validate |
|---|---|
| Ingestion | All records arrived, correct format |
| Processing (MapReduce, Spark) | Business logic, aggregation |
| Storage and output | No loss or duplication in the warehouse |
| Performance | Throughput, memory, job time |

### Worked example: reconciliation

Source 10,000,000 records, 3,200 rejected by rules, 9,996,800 loaded. Check: $10{,}000{,}000 - 3{,}200 = 9{,}996{,}800$. Compare control sums (total amount) and sample records as well. Challenges: no full manual check, need sampling and automation, test environment cost.

## Pipeline quality gates

| Gate | Fail the build when |
|---|---|
| Unit tests | Any test fails |
| Coverage | Below the agreed level, for example 70 percent |
| Static analysis | A new critical issue |
| Security scan | A high severity dependency flaw |
| Performance | p95 latency over budget |

## DevSecOps

Security checks run in the pipeline from the start instead of at the end: dependency scanning, secret detection and static and dynamic analysis.

## Big data testing approaches

Test with a small representative sample first, compare the output with an independent computation, then scale up and check performance. Validate both the structure of the data (schema, types, null rates) and the business rules.

## Common mistakes

- Automating deployment without automated tests.
- Testing cloud apps only on one machine.
- Checking only record counts.

## Exam notes

**Memorise**

- [ ] CI, CD, shift left
- [ ] Four Vs
- [ ] Multi tenancy

**Likely questions**

1. **What is a canary release?**
   Releasing to a small group first.
2. **Elasticity?**
   Automatic scaling up and down.
3. **How to verify a big data load?**
   Counts, control totals and samples.
