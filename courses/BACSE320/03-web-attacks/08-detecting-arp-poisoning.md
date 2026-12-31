---
title: "Detecting ARP Poisoning"
summary: "Manual checks, a small detection script, Wireshark filters and switch features that reveal forged ARP messages."
---

# Detecting ARP Poisoning

## The idea in plain language

A poisoned network shows contradictions: **one MAC claiming several IP addresses**, or the **gateway's MAC suddenly changing**. Detection is mostly about noticing these.

## Manual check

```bash
ip neigh show
arp -a            # Windows, macOS
```

Sample poisoned table:

```text
192.168.56.1   dev eth0 lladdr 08:00:27:aa:aa:aa REACHABLE
192.168.56.103 dev eth0 lladdr 08:00:27:aa:aa:aa STALE
192.168.56.104 dev eth0 lladdr 08:00:27:bb:bb:bb STALE
```

The gateway `.1` shares its MAC with `.103`. Unless `.103` is really the gateway (or one device holds both addresses), suspect spoofing.

## A small detector

This reads text in the format above and reports shared and changed MACs. It only reads data.

```python
from collections import defaultdict

def parse(table):
    pairs = {}
    for line in table.strip().splitlines():
        f = line.split()
        if "lladdr" in f:
            pairs[f[0]] = f[f.index("lladdr") + 1]
    return pairs

def check(table, baseline):
    pairs = parse(table)
    owners = defaultdict(list)
    for ip, mac in pairs.items():
        owners[mac].append(ip)
    alerts = [f"{mac} claims {', '.join(ips)}" for mac, ips in owners.items() if len(ips) > 1]
    alerts += [f"{ip} changed {baseline[ip]} -> {mac}"
               for ip, mac in pairs.items() if ip in baseline and baseline[ip] != mac]
    return alerts

TABLE = """
192.168.56.1   dev eth0 lladdr 08:00:27:aa:aa:aa REACHABLE
192.168.56.103 dev eth0 lladdr 08:00:27:aa:aa:aa STALE
192.168.56.104 dev eth0 lladdr 08:00:27:bb:bb:bb STALE
"""
for alert in check(TABLE, {"192.168.56.1": "08:00:27:11:11:11"}):
    print(alert)
```

Output:

```text
08:00:27:aa:aa:aa claims 192.168.56.1, 192.168.56.103
192.168.56.1 changed 08:00:27:11:11:11 -> 08:00:27:aa:aa:aa
```

## Wireshark

| Filter | Finds |
|---|---|
| `arp` | All ARP traffic |
| `arp.opcode == 2` | Replies; many unsolicited ones are suspicious |
| `arp.duplicate-address-detected` | Wireshark has seen one IP with two MACs |

## Network tools

| Tool | What it does |
|---|---|
| `arpwatch` | Records IP to MAC pairs and reports changes |
| Snort or Suricata rules and preprocessors | Alert on ARP anomalies or their effects |
| Switch Dynamic ARP Inspection | Drops invalid ARP and logs it |
| SIEM correlation | Joins switch logs with DHCP leases |

## Active verification

Send your own request and count the answers:

```bash
sudo arping -c 3 -I eth0 192.168.56.1
```

Replies from two different MACs for one IP indicate a conflict.

## False positives

| Cause | Why it looks like spoofing |
|---|---|
| Failover pairs (VRRP, HSRP), clusters | A virtual address moves between machines |
| Router with secondary addresses | One MAC for several IPs |
| Proxy ARP | Router answers for other hosts |
| DHCP reassigning an address | An IP gets a new MAC |

Always compare with the inventory and DHCP leases.

## Worked example: response

1. Alert: gateway MAC changed at 14:05.
2. Look up the new MAC in the switch table: it is on port 17.
3. Port 17 belongs to a guest desk laptop.
4. Disable the port, keep the logs and capture as evidence.
5. Clear ARP caches (`sudo ip neigh flush all`), reset passwords sent over plain protocols, enable Dynamic ARP Inspection.

## Detection and defence

Detection is covered above. Prevention: DHCP snooping plus Dynamic ARP Inspection, 802.1X, segmentation, static entries for a few critical hosts, and encryption so that interception gains little.

## Reading the packets

An ARP message carries sender MAC, sender IP, target MAC and target IP. Two checks reveal many forgeries:

| Check | Suspicious when |
|---|---|
| Ethernet source against ARP sender MAC | They differ |
| Sender IP and MAC against DHCP lease | No matching lease |
| Replies against requests | Replies with no preceding request, repeating every few seconds |

A careful attacker can make the first pair match, so the lease and baseline checks matter more.

## Common mistakes

- Treating any duplicate MAC as proof.
- Having no baseline to compare against.
- Only checking the victim; the gateway's table is poisoned too.
- Fixing the cache without finding the source.

## Exam notes

**Memorise**

- [ ] Shared MAC and changed gateway MAC
- [ ] `ip neigh`, `arpwatch`, Wireshark duplicate filter
- [ ] Dynamic ARP Inspection

**Likely questions**

1. **Give one sign of ARP poisoning.**
   The gateway IP maps to the same MAC as another host.
2. **Why keep a baseline?**
   A change can only be recognised against a known good value.
3. **Name a false positive.**
   A failover router pair moving a virtual IP.
4. **What do you do first on confirmation?**
   Isolate the offending port while preserving evidence.
