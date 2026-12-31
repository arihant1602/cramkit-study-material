---
title: "Pre-connection Attacks"
summary: "What can be learned or done against a Wi-Fi network without knowing its key, and how to notice and limit it."
---

# Pre-connection Attacks

## The idea in plain language

Before joining a network you can already **hear** it. Access points and clients transmit headers that anyone nearby can read. Pre-connection activity uses only this: discovering networks, listing clients, capturing frames, forcing disconnections and imitating access points.

## What is exposed without the key

| Information | Source frame |
|---|---|
| Network name (SSID) | Beacons and probe responses |
| AP address (BSSID) and channel | Beacons |
| Encryption type | Beacon security fields |
| Connected client addresses | Data frame headers |
| Names a device is looking for | Probe requests |
| Signal strength | Measured by your card |

## Passive and active

| Type | Example | Visible to defender? |
|---|---|---|
| Passive | Listening in monitor mode | Practically not |
| Active | Sending deauthentication frames, running a fake AP | Yes, frames can be detected |

## Discovering networks

```bash
sudo airodump-ng wlan0mon              # 2.4 GHz by default
sudo airodump-ng --band a wlan0mon     # 5 GHz, if the card supports it
```

Sample output (illustrative, for a home lab):

```text
 BSSID              PWR  Beacons  #Data  CH  ENC   CIPHER  AUTH  ESSID
 AA:BB:CC:00:11:22  -41      120     35   6  WPA2  CCMP    PSK   LabNet

 BSSID              STATION            PWR   Frames
 AA:BB:CC:00:11:22  AA:BB:CC:33:44:55  -52       48
```

### Reading the columns

| Column | Meaning |
|---|---|
| PWR | Signal level in dBm |
| Beacons | Announcements heard |
| #Data | Data packets seen, a sign of activity |
| CH | Channel |
| ENC, CIPHER, AUTH | Protection in use |
| STATION | A client's MAC address |

## Hidden SSIDs

A "hidden" network leaves the name out of beacons, but the name still appears in probe and association frames when a legitimate client connects. So hiding is not protection, and it can make client devices broadcast the name wherever they go while looking for it.

## The main pre-connection attacks

| Attack | Goal | Property harmed | Covered in |
|---|---|---|---|
| Reconnaissance | Map networks and clients | Confidentiality of metadata | This note |
| Deauthentication | Disconnect clients | Availability | De-authentication Attacks |
| Fake access point | Lure clients | Confidentiality, integrity | Fake Access Point |
| Probe tracking | Follow a device or learn its history | Privacy | This note |

## Worked example: assessing a survey

A lab survey shows:

| SSID | ENC | Note |
|---|---|---|
| LabNet | WPA2 CCMP PSK | 1 client |
| LabNet-Guest | OPN | 4 clients |
| Printer-Setup | WEP | 0 clients |

Findings, ranked:

1. **Printer-Setup uses WEP**: the key can be recovered; disable it or move to WPA2 or WPA3.
2. **Guest network is open**: traffic is readable over the air; use WPA3 Enhanced Open (OWE) or a password, and isolate clients from each other and from the internal network.
3. **LabNet**: check passphrase length and whether WPS is enabled.

## Privacy of probe requests

A phone that asks "Is HomeWiFi-Rao here?" reveals places it has visited. Modern phones reduce this by sending general probes and by **randomising MAC addresses**, though behaviour differs by device and version.

## Detection and defence

**Detection**

- Passive listening cannot be detected, so assume your beacons are public.
- WIDS detects floods of deauthentication frames, probe floods and duplicate SSIDs.

**Defence**

- WPA3, or WPA2 with a long passphrase.
- Protected Management Frames.
- Reduce transmit power so coverage matches the building.
- Do not put personal or department details in the SSID.
- On client devices, forget old networks and disable auto-join for open ones.

## Common mistakes

- Believing encryption hides MAC addresses.
- Treating a hidden SSID as security.
- Capturing on the wrong channel or band and concluding nothing is there.
- Collecting and keeping data about neighbours' networks, which is outside scope.

## Exam notes

**Memorise**

- [ ] What beacons and probes reveal
- [ ] airmon-ng then airodump-ng
- [ ] Passive versus active

**Likely questions**

1. **What is a pre-connection attack?**
   An action against a wireless network that needs no key or association.
2. **Can a hidden SSID be discovered?**
   Yes, from probe and association frames of real clients.
3. **What does the STATION column show?**
   MAC addresses of client devices.
4. **Why can passive sniffing not be detected?**
   The attacker transmits nothing.
