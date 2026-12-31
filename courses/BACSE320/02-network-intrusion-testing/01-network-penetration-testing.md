---
title: "Network Penetration Testing and Wireless Basics"
summary: "The network testing workflow and the Wi-Fi terms, frames and adapter modes needed for the rest of the module."
---

# Network Penetration Testing and Wireless Basics

## The idea in plain language

Network testing asks: what is on this network, what is it offering, and can any of it be misused? Wireless is special because the signal leaves the building, so an attacker does not need a cable or a key card.

> [!IMPORTANT]
> Every wireless exercise here is for an access point and clients that **you own**, or that you have written authorisation to test. Intercepting or disrupting other people's networks is an offence under the IT Act, 2000 (sections 43 and 66).

## Workflow

| Stage | Network task | Tools |
|---|---|---|
| Discovery | Find live hosts | `nmap -sn`, `arp-scan` |
| Enumeration | Ports, versions, shares, users | `nmap -sV`, `enum4linux` |
| Vulnerability analysis | Match to known issues | OpenVAS, Nmap scripts |
| Exploitation | Prove impact | Metasploit in the lab |
| Post exploitation | Judge reach | Manual review |
| Report | Fixes | Written report |

Wireless testing adds a first stage: join or observe the radio network. The module follows the usual order: **pre-connection** (not joined), **gaining access** (breaking the key), **post-connection** (already on the network).

## Wi-Fi terms

| Term | Meaning |
|---|---|
| Station (STA) | A client device |
| Access point (AP) | Device that bridges wireless clients to the network |
| SSID | Network name |
| BSSID | MAC address of the AP's radio |
| Channel | Frequency slice used |
| Beacon | Frame the AP sends regularly to announce itself |
| RSSI or PWR | Signal strength; closer to 0 dBm is stronger |

## 802.11 frame types

| Type | Purpose | Examples |
|---|---|---|
| Management | Set up and end links | Beacon, probe, authentication, association, deauthentication |
| Control | Coordinate the medium | RTS, CTS, ACK |
| Data | Carry payload | Data, QoS data |

Management frames were traditionally **unprotected**, which is the root of several attacks. Frame headers, including MAC addresses, stay visible even when data is encrypted.

## Adapter modes

| Mode | Behaviour |
|---|---|
| Managed | Normal client; ignores frames not addressed to it |
| Monitor | Receives all 802.11 frames on the channel without joining |
| Master (AP) | Acts as an access point |

Monitor mode needs hardware and driver support; many built-in laptop cards lack injection support.

```bash
iw dev                        # list wireless interfaces
sudo airmon-ng check kill     # stop services that reset the card
sudo airmon-ng start wlan0    # creates a monitor interface, often wlan0mon
iw dev wlan0mon info          # confirm "type monitor"
sudo airmon-ng stop wlan0mon  # restore when done
```

`check kill` stops network management services, so restart NetworkManager afterwards.

## Changing the MAC address

The MAC address can be changed in software. Testers do this to avoid mixing lab devices up, and attackers to evade simple filtering.

```bash
sudo ip link set wlan0 down
sudo ip link set wlan0 address 02:11:22:33:44:55
sudo ip link set wlan0 up
```

The first byte `02` marks a locally administered, unicast address: in binary `00000010`, the second lowest bit is 1 (local) and the lowest bit is 0 (unicast).

## Security generations

| Standard | Key method | Cipher | State |
|---|---|---|---|
| Open | None | None | Readable by anyone nearby |
| WEP | Shared static key | RC4 | Broken |
| WPA | PSK or 802.1X | TKIP | Deprecated |
| WPA2 | PSK or 802.1X | AES-CCMP | Secure only with a strong passphrase |
| WPA3 | SAE or 802.1X | AES | Current recommendation |

**Personal** mode uses one shared passphrase; **Enterprise** (802.1X with a RADIUS server) gives each user their own credentials.

## Worked example: link budget for range

An AP transmits at 20 dBm with 2 dBi antennas at both ends, and the path loses 100 dB.

$$P_{rx} = P_{tx} + G_{tx} + G_{rx} - L = 20 + 2 + 2 - 100 = -76 \text{ dBm}$$

This is weak but usually still receivable at low data rates, which shows why a network is often visible from outside the building. An attacker with a higher gain antenna (say 9 dBi) would receive $20+2+9-100 = -69$ dBm.

## Detection and defence

**Detection**: wireless intrusion detection (WIDS) sensors report unknown access points, unusual management frame volumes and MAC addresses that appear in two places.

**Defence**: WPA3 or WPA2 with AES, strong passphrase, enterprise authentication for organisations, separate guest network, keep AP firmware updated. Hiding the SSID and MAC filtering are **not** real controls because both values appear in the air.

## Common mistakes

- Confusing SSID with BSSID.
- Assuming monitor mode joins the network.
- Relying on a hidden SSID or MAC filter.
- Forgetting to restore the adapter and network services.

## Exam notes

**Memorise**

- [ ] SSID, BSSID, channel, beacon
- [ ] Management, control, data frames
- [ ] Managed versus monitor mode

**Likely questions**

1. **What is monitor mode?**
   A mode in which the card captures all frames on a channel without associating.
2. **Why is MAC filtering weak?**
   Allowed addresses are visible in captured frames and can be copied.
3. **Which frames are central to wireless attacks?**
   Management frames such as deauthentication and beacons.
4. **Name the cipher in WPA2.**
   AES in CCMP mode.
