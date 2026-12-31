---
title: "Intruders and Intrusion Detection"
summary: "Classes of intruders, intrusion techniques, statistical and rule based detection, IDS types, base rate fallacy and honeypots."
---

# Intruders and Intrusion Detection

## The idea in plain language

No wall is perfect, so we also watch for people who get past it. An **intrusion detection system** (IDS) looks for behaviour that should not happen and raises an alarm.

## Classes of intruder

| Class | Description |
|---|---|
| Masquerader | outsider using a legitimate account |
| Misfeasor | legitimate user misusing access |
| Clandestine user | takes supervisory control and evades auditing |

Others: hackers (status), criminals (money), insiders (often hardest to detect), activists, state groups.

## Typical stages

Reconnaissance, scanning, gaining access, escalating privilege, maintaining access, covering tracks.

Password capture methods: guessing, Trojan horses, sniffing, phishing, keyloggers, stealing the password file.

## Intrusion detection basics

Assumption: intruder behaviour differs measurably from a legitimate user. The two overlap, so there are:

- **False positives**: normal activity flagged.
- **False negatives**: intrusion missed.

## Approaches

| Approach | Idea | Strength | Weakness |
|---|---|---|---|
| Signature or rule based (misuse) | match known attack patterns | few false alarms | misses new attacks |
| Anomaly (statistical) | deviation from a profile | can find new attacks | more false alarms |

**Statistical anomaly detection:** threshold detection (count events in a time window) and profile based (mean, standard deviation, multivariate, Markov or time series models).

**Rule based:** anomaly rules learned from history, and penetration identification using expert system rules.

**Audit records** are the input: native OS logs or detection specific records with subject, action, object, exception condition, resource usage and timestamp.

## By location

| Type | Watches | Good at | Cannot see |
|---|---|---|---|
| Host based (HIDS) | logs, files, processes on a host | insiders, local changes | other hosts |
| Network based (NIDS) | packets on a segment | scans, network attacks | encrypted content |
| Distributed | many sensors with a central manager | coordinated attacks | |

```mermaid
flowchart LR
    S["Sensors"] --> A["Analyser"]
    A --> C["Console and alerts"]
    DB["Signatures and profiles"] --> A
```

An **IPS** sits in line and can block; an IDS only detects and reports.

## Base rate fallacy

Intrusions are rare, so even a good detector mostly raises false alarms.

**Example:** 1 event in 10000 is an intrusion; detection rate 99%, false alarm rate 1%. In 1000000 events: 100 intrusions, 99 detected; 999900 normal, 9999 false alarms. Probability an alarm is real $= 99/(99+9999) \approx 0.0098$, under **1%**.

## Honeypots

Decoy systems with no real use, so any contact is suspicious. They divert attackers, collect information and delay them while responders act.

## Improving detection

Combine signature and anomaly methods, keep signatures updated, tune thresholds, place sensors at choke points and watch outgoing traffic. A signature IDS that saw unusual outbound connections from new malware without a signature would miss it; anomaly detection on traffic volume and destinations would help.

## Threshold and profile example

A user averages 4 failed logins a day with standard deviation 2. A rule "alarm above mean plus 3 standard deviations" fires above 10. Today's count of 25 raises an alarm. A patient attacker who tries 3 guesses a day stays under it, which is why thresholds alone are weak.

## A scenario

Staff report slow machines and unusual outbound traffic, and the signature IDS raised nothing. Likely reasons: the malware has no signature yet, its traffic is encrypted, or the sensor does not see that segment. Improvements: anomaly detection on traffic volume and destinations, host sensors watching new processes and file changes, central log correlation, egress filtering and a response plan.

## Intrusion response

Detect, contain (isolate hosts, block accounts), eradicate, recover from clean backups, then record lessons and add new signatures.

## Common mistakes

- Saying signature systems detect zero day attacks.
- Confusing IDS with firewall.
- Ignoring false alarm cost.

## Exam notes

**Memorise**

- [ ] Three intruder classes; anomaly against signature; HIDS against NIDS

**Likely questions**

1. **Which detects unknown attacks?**
   Anomaly detection.
2. **What is a honeypot?**
   A decoy to lure and study attackers.
3. **Why do false alarms dominate?**
   Intrusions are a tiny fraction of events.
4. **What is a false negative?**
   An intrusion that raises no alarm.
5. **What is a distributed IDS?**
   Sensors on many hosts and networks reporting to a central analyser.
