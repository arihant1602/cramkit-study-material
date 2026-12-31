---
title: "Packet Sniffing and Targeted Packet Sniffing"
summary: "Capturing traffic, focusing on one access point, reading captures in Wireshark, and why encryption limits what is seen."
---

# Packet Sniffing and Targeted Packet Sniffing

## The idea in plain language

**Sniffing** means recording the frames or packets passing by. **Targeted** sniffing narrows the capture to one network or one channel so you get complete data instead of fragments from everywhere.

## Why sniffing is possible

Radio is a shared medium: every card in range receives the signal and normally discards what is not addressed to it. Monitor mode keeps everything. On wired networks, **promiscuous mode** does the same for frames that reach the interface, but a switch sends each frame only to its destination port, so wired sniffing needs a mirror port or a redirection attack.

| Mode | Captures | Needs association? |
|---|---|---|
| Promiscuous | Frames on the joined network that reach the interface | Yes |
| Monitor | Raw 802.11 frames on a channel | No |

## General to targeted capture

General capture hops across channels, so it misses most of each conversation. A targeted capture stays on one channel and filters on one BSSID.

```bash
sudo airodump-ng --bssid AA:BB:CC:00:11:22 --channel 6 --write lab wlan0mon
```

| Option | Meaning |
|---|---|
| `--bssid` | Only this access point |
| `--channel` | Stay on this channel |
| `--write` | Save files with this prefix (`lab-01.cap` and others) |

## Reading a capture

```bash
wireshark lab-01.cap
tshark -r lab-01.cap -Y "eapol"          # only the key handshake frames
sudo tcpdump -i eth0 -nn port 80         # on a wired lab interface
```

### Useful Wireshark display filters

| Filter | Shows |
|---|---|
| `wlan.fc.type_subtype == 0x08` | Beacons |
| `wlan.fc.type_subtype == 0x0c` | Deauthentication frames |
| `eapol` | WPA handshake messages |
| `dns` | Name lookups |
| `http.request` | Unencrypted web requests |

**Capture filters** (BPF, such as `port 53`) decide what is recorded; **display filters** decide what is shown afterwards.

## What encryption hides

| Situation | Visible |
|---|---|
| Open Wi-Fi, HTTP | Everything, including form fields |
| Open Wi-Fi, HTTPS | Addresses, server name in most cases, sizes and timing; not content |
| WPA2 captured without the passphrase | 802.11 headers only |
| WPA2 with the passphrase **and** that client's handshake | Decrypted IP traffic (HTTPS content still protected) |

WPA2-Personal has no forward secrecy: anyone who knows the passphrase and captured the handshake can derive that session's keys. WPA3-SAE fixes this.

## Worked example 1: following a login in your lab

You host a test login page over HTTP on your own machine and submit the test account.

1. Capture with filter `tcp port 80`.
2. In Wireshark apply `http.request.method == "POST"`.
3. Use **Follow, TCP Stream**.
4. The body shows the field names and the test password in plain text.

Repeat over HTTPS: the stream is unreadable. That comparison is the finding and the fix.

## Worked example 2: size of a capture

A link carries 20 Mbit/s on average and you capture for 5 minutes.

$$\text{bytes} = \frac{20 \times 10^6}{8} \times 300 = 7.5 \times 10^8 = 750 \text{ MB}$$

Capture filters and a short, agreed window keep files manageable and reduce the personal data you hold.

## Detection and defence

**Detection**

- Passive wireless sniffing: not detectable.
- Wired sniffing by redirection: detectable as ARP anomalies or duplicate MAC entries. A host in promiscuous mode can sometimes be found with crafted probes, but this is unreliable.

**Defence**

- Encrypt at the highest layer possible: HTTPS, SSH, VPN.
- WPA3 for forward secrecy.
- Never use Telnet, FTP or plain HTTP for credentials.
- Switch security: port security, disable unused ports.

## Handling captures

Captures can hold passwords and private messages. Store them encrypted, share them only with the client, and delete them when the engagement ends.

## Common mistakes

- Leaving channel hopping on while trying to catch a handshake.
- Using a display filter and thinking other packets were not recorded.
- Saying HTTPS hides which server you visit.
- Expecting monitor mode to decrypt traffic by itself.

## Exam notes

**Memorise**

- [ ] Promiscuous versus monitor
- [ ] `--bssid`, `--channel`, `--write`
- [ ] Capture filter versus display filter

**Likely questions**

1. **Why do targeted captures use a fixed channel?**
   Hopping misses frames while the card is on other channels.
2. **Can WPA2 traffic be read by anyone nearby?**
   Not without the passphrase and the session handshake.
3. **What is the main defence against sniffing?**
   Strong encryption end to end.
4. **Why is sniffing harder on a switched network?**
   The switch forwards frames only to the destination port.
