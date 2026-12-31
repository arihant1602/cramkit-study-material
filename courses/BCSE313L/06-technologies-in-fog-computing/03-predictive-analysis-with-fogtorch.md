---
title: "Predictive Analysis with FogTorch"
summary: "How FogTorch estimates QoS assurance and fog resource consumption of deployments using Monte Carlo simulation."
---

# Predictive Analysis with FogTorch

## The idea in plain language

Before installing an application, you want to know: **which placements would work, and how often?** Network quality is not constant, so **FogTorch** (the textbook's FogTorch$\Pi$, written FogTorchPI in code) tries many random network conditions and counts how often each placement succeeds.

## Inputs and outputs

| Inputs | Outputs |
|---|---|
| Infrastructure: cloud and fog nodes with hardware, software, connected things | Set of eligible deployments |
| Links with **probability distributions** of latency and bandwidth | **QoS-assurance** of each |
| Application components and links with requirements | **Fog resource consumption** of each |
| Constraints such as required things | Monthly cost in extended versions |

## How it works

```mermaid
flowchart TB
    A["Sample a QoS value for every link from its distribution"] --> B["Backtracking search for all eligible deployments"]
    B --> C["Record which deployments were found"]
    C --> D{"Enough runs?"}
    D -->|"No"| A
    D -->|"Yes"| E["Compute statistics"]
```

This repeated random sampling is the **Monte Carlo** method.

## The two main measures

**QoS-assurance** of deployment $\Delta$:

$$QA(\Delta) = \frac{\text{number of runs in which } \Delta \text{ is eligible}}{\text{total runs}}$$

**Fog resource consumption** averages the fraction of fog RAM and fog storage the deployment uses:

$$F(\Delta) = \frac{1}{2}\left(\frac{\text{fog RAM used}}{\text{total fog RAM}} + \frac{\text{fog storage used}}{\text{total fog storage}}\right)$$

Higher QoS-assurance is better. Lower consumption leaves room for later applications.

## Worked example 1: QoS-assurance

A deployment needs one link with latency at most 40 ms (true with probability 0.9) and another with enough bandwidth (probability 0.95). If independent:

$$QA = 0.9 \times 0.95 = 0.855$$

A simulation with many runs gives a value near 0.855, for example 8550 successes out of 10000.

## Worked example 2: resource consumption

Total fog resources are 16 GB RAM and 128 GB storage. A deployment puts 6 GB RAM and 40 GB storage on fog nodes.

$$F = \tfrac{1}{2}\left(\tfrac{6}{16} + \tfrac{40}{128}\right) = 0.344$$

## Worked example 3: choosing

| Deployment | QoS-assurance | Fog consumption | Monthly cost |
|---|---|---|---|
| D1 | 0.855 | 0.34 | \$20 |
| D2 | 0.99 | 0.55 | \$28 |
| D3 | 0.60 | 0.10 | \$12 |

Requirement: assurance at least 0.95, budget \$30. Only D2 qualifies. With a requirement of 0.80, D1 is a good choice because it is cheaper and leaves more fog capacity.

## Uses

What-if analysis (upgrade a link and rerun), comparing placements before buying hardware, and planning with variable networks such as mobile links.

## Limitations

Results depend on the assumed distributions; exhaustive search grows exponentially; independence of links may not hold.

## Sampling a link

A link's latency might be described as 20 ms with probability 0.90 and 80 ms with probability 0.10 (a congested state). In each run the tool draws a random number between 0 and 1; below 0.90 the link gets 20 ms, otherwise 80 ms. A deployment needing at most 40 ms over this link succeeds in about 90% of runs.

## Exact value against simulation

With two or three links the probability can be computed by hand, as in example 1. With hundreds of links, many possible values and shared paths, hand calculation is impractical and Monte Carlo gives an estimate. Its error shrinks roughly as $1/\sqrt{N}$: for $p = 0.855$ and $N = 10000$ runs, the standard error is $\sqrt{0.855 \times 0.145 / 10000} = 0.0035$. Quadrupling the runs only halves it.

## What-if analysis

Suppose one link in example 1 is upgraded so that its latency requirement is met with probability 0.99 instead of 0.9. Then $QA = 0.99 \times 0.95 = 0.9405$. Upgrading the other link to 0.99 instead gives $0.9 \times 0.99 = 0.891$. The first upgrade helps more, because it improves the weaker link. A designer reruns the tool for each candidate change and compares the gain with its price.

## Where it fits in the life cycle

FogTorch is mainly a **design and deployment time** tool: it needs estimates of link behaviour and is run before components are installed. Run-time monitoring can later supply better distributions, after which the analysis is repeated.

## Common mistakes

- Reading QoS-assurance as the speed of the application.
- Including cloud resources in the fog consumption ratio.
- Trusting results from too few runs.

## Exam notes

**Memorise**

- [ ] Monte Carlo plus backtracking
- [ ] QoS-assurance and fog resource consumption formulas
- [ ] Inputs and outputs

**Likely questions**

1. **What is QoS-assurance?**
   The estimated probability that a deployment meets all requirements.
2. **Why Monte Carlo?**
   Link latency and bandwidth vary.
3. **Compute $F$ for 4 of 16 GB and 32 of 128 GB.**
   0.25.
