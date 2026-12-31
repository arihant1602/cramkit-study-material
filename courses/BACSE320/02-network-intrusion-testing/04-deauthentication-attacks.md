---
title: "De-authentication Attacks"
summary: "How forged management frames disconnect clients, why attackers do it, and how Protected Management Frames stop it."
---

# De-authentication Attacks

## The idea in plain language

802.11 has a frame that means "you are disconnected". In older setups it carries **no proof of who sent it**. An attacker forges one with the AP's address and the client obediently drops off.

## How it works

```mermaid
sequenceDiagram
  participant C as Client
  participant A as Access point
  participant X as Attacker
  C->>A: Normal data
  X->>C: Deauthentication (source forged as AP)
  X->>A: Deauthentication (source forged as client)
  C->>A: Authentication and association again
  A->>C: Four way handshake again
```

The attacker needs only the BSSID, the client MAC and to be in range. The passphrase is not needed.

## Why it is used

| Purpose | Explanation |
|---|---|
| Denial of service | Keeps devices offline |
| Capture a handshake | The reconnect repeats the four way handshake |
| Push clients to a fake AP | A disconnected device looks for the network again |
| Reveal a hidden SSID | The reconnect frames contain the name |

## Lab demonstration

On your own AP and your own client, while a targeted capture runs in another terminal:

```bash
sudo aireplay-ng --deauth 5 -a AA:BB:CC:00:11:22 -c AA:BB:CC:33:44:55 wlan0mon
```

| Option | Meaning |
|---|---|
| `--deauth 5` | Send 5 rounds |
| `-a` | Access point BSSID |
| `-c` | Target client; without it the frames are broadcast to all |

Use a small count and only on your own devices. A continuous or broadcast flood disrupts everyone and is never acceptable on a shared network.

## Deauthentication versus disassociation

| Frame | Effect |
|---|---|
| Disassociation | Ends the association; authentication may remain |
| Deauthentication | Ends both, so the client starts over |

## Protected Management Frames (802.11w)

After the keys are established, PMF adds integrity protection to deauthentication and disassociation frames. A forged frame fails the check and is ignored.

| Setting | Meaning |
|---|---|
| Disabled | No protection |
| Capable or optional | Used by clients that support it |
| Required | Only clients that support it may join |

PMF is **mandatory in WPA3**.

PMF does not stop radio jamming or floods against other frame types.

## Worked example: recognising the attack in a capture

A monitoring capture shows 640 deauthentication frames from the lab BSSID in 10 seconds, all with reason code 7, while the AP's log records no decision to disconnect anyone.

- Rate $= 640 / 10 = 64$ frames per second. Normal operation produces only an occasional one.
- The sequence numbers jump back and forth, inconsistent with the AP's other frames.
- Signal strength of these frames differs from that of the real beacons.

Conclusion: forged frames from a second transmitter. Reason code 7 means a class 3 frame was received from a station that is not associated.

Wireshark filter: `wlan.fc.type_subtype == 0x0c && wlan.bssid == aa:bb:cc:00:11:22`

## Detection and defence

**Detection**

- WIDS alert on a high rate of deauthentication or disassociation frames.
- Many clients reconnecting at the same moment in AP logs.
- Mismatch in signal strength or sequence numbers for one source address.

**Defence**

- Require PMF, or move to WPA3.
- Strong passphrase, so a captured handshake is not useful.
- Wired connections for critical devices.
- Locate and remove the source using signal strength from several sensors.
- Tell users not to join a second network with the same name after a disconnection.

## Common mistakes

- Thinking the attack reveals the password. It only forces a disconnect.
- Thinking WPA2 encryption protects management frames by default.
- Omitting `-c` in a lab and disconnecting devices you did not intend to.
- Saying PMF prevents all wireless denial of service.

## Exam notes

**Memorise**

- [ ] Forged management frame, no authentication without PMF
- [ ] Four reasons an attacker uses it
- [ ] 802.11w and WPA3

**Likely questions**

1. **Why does the client accept a forged deauthentication?**
   The frame has no integrity protection, so the client cannot tell who sent it.
2. **How does it help a password attack?**
   It causes a reconnect that exposes a new handshake for offline testing.
3. **What prevents it?**
   Protected Management Frames.
4. **Which security property is attacked?**
   Availability.
