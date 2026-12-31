---
title: "Recognising Suspicious Behaviour"
summary: "Baselines, network, host and account warning signs, intrusion detection types and how to measure detector quality."
---

# Recognising Suspicious Behaviour

## The idea in plain language

You cannot spot the unusual without knowing the usual. Record a **baseline** of normal traffic, logins and processes, then investigate departures from it.

## Warning signs

| Area | Sign | Possible cause |
|---|---|---|
| Network | ARP changes, new MAC, unknown DHCP or DNS server | MITM |
| Network | Port scans, many failed connections | Reconnaissance |
| Network | Regular small connections to an unknown host | Command and control |
| Network | Large uploads at night | Data theft |
| Wireless | Deauthentication bursts, duplicate SSID | Wireless attack |
| Web | Certificate warnings, missing padlock | Interception |
| Account | Many failures, then a success | Password guessing |
| Account | Login from two distant places close in time | Stolen credentials |
| Host | New service, account or scheduled task | Persistence |
| Host | Security tool disabled, logs cleared | Attacker covering tracks |

## Detection systems

| Type | How it decides | Strength | Weakness |
|---|---|---|---|
| Signature based | Matches known patterns | Precise for known attacks | Misses new ones |
| Anomaly based | Differs from baseline | Can find unknown attacks | More false alarms |
| NIDS | Watches network traffic | Broad view | Blind inside encryption |
| HIDS | Watches a host | Sees files and processes | One agent per host |
| IDS vs IPS | IDS alerts; IPS blocks in line | IPS stops attacks | A false positive blocks real users |

A **honeypot** is a decoy system that nobody should touch, so any contact is worth investigating. A **SIEM** collects logs and correlates them.

## Worked example 1: finding password guessing in a log

```python
from collections import Counter

LOG = """
10:00:01 FAIL user=asha ip=203.0.113.7
10:00:02 FAIL user=ravi ip=203.0.113.7
10:00:03 FAIL user=meena ip=203.0.113.7
10:00:04 FAIL user=john ip=203.0.113.7
10:00:09 FAIL user=asha ip=198.51.100.4
10:00:15 OK user=asha ip=198.51.100.4
10:00:20 OK user=john ip=203.0.113.7
"""
rows = [line.split() for line in LOG.strip().splitlines()]
fails = Counter(r[3] for r in rows if r[1] == "FAIL")
for r in rows:
    if r[1] == "OK" and fails[r[3]] >= 3:
        print("ALERT", r[3], "succeeded as", r[2], "after", fails[r[3]], "failures")
```

Output:

```text
ALERT ip=203.0.113.7 succeeded as user=john after 4 failures
```

One address trying many users is **password spraying**. A single failure followed by success is just a typing mistake.

## Worked example 2: how trustworthy is an alert?

A detector inspects 1,000,000 events of which 100 are attacks. It catches 99% of attacks and wrongly flags 0.1% of normal events.

- True positives $= 99$.
- False positives $= 999{,}900 \times 0.001 = 999.9 \approx 1000$.
- Precision $= 99 / (99 + 999.9) \approx 0.090$.

Only about 9% of alerts are real, even with a "good" detector, because attacks are rare. This is the **base rate fallacy**, and why tuning and correlation matter.

## Worked example 3: anomaly threshold

Daily outbound data for a host has mean 200 MB and standard deviation 40 MB. A threshold of mean plus 3 standard deviations is $200 + 3 \times 40 = 320$ MB. A day with 900 MB is $(900 - 200)/40 = 17.5$ standard deviations above normal: investigate.

## Handling an alert

```mermaid
flowchart LR
  A["Alert"] --> B["Triage: real?"]
  B -->|"No"| C["Tune rule"]
  B -->|"Yes"| D["Scope"]
  D --> E["Contain and escalate"]
```

## Detection and defence

Turn on logging **before** you need it, keep clocks synchronised with NTP, send logs to a separate server so an attacker cannot erase them, protect log access, and train users to report odd behaviour without blame.

## Common mistakes

- No baseline.
- Alerting on everything, so real alerts are ignored.
- Judging a detector only by its detection rate.
- Unsynchronised clocks that make timelines impossible.

## Exam notes

**Memorise**

- [ ] Signature versus anomaly; NIDS versus HIDS; IDS versus IPS
- [ ] Signs of MITM, scanning, guessing
- [ ] Base rate problem

**Likely questions**

1. **What is a baseline?**
   A record of normal behaviour used for comparison.
2. **Why do anomaly systems raise more false alarms?**
   Unusual is not always malicious.
3. **IDS versus IPS?**
   IDS detects and alerts; IPS also blocks traffic.
4. **What is a honeypot for?**
   Luring and observing attackers, with any contact being suspicious.
