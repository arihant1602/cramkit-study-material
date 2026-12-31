---
title: "Wi-Fi in Embedded Systems"
summary: "IEEE 802.11 standards, architecture, CSMA/CA, connection steps, security, ESP modules and power trade-offs."
---

# Wi-Fi in Embedded Systems

## The idea

**Wi-Fi** is the wireless LAN standard IEEE 802.11. It gives a device high data rates and direct access to IP networks and the cloud, at the price of more power and software than Bluetooth or Zigbee.

## Standards

| Standard | Common name | Band | Peak rate |
| --- | --- | --- | --- |
| 802.11b | | 2.4 GHz | 11 Mbit/s |
| 802.11a | | 5 GHz | 54 Mbit/s |
| 802.11g | | 2.4 GHz | 54 Mbit/s |
| 802.11n | Wi-Fi 4 | 2.4 and 5 GHz | 600 Mbit/s |
| 802.11ac | Wi-Fi 5 | 5 GHz | several Gbit/s |
| 802.11ax | Wi-Fi 6 | 2.4, 5 (6E: 6) GHz | about 9.6 Gbit/s |

Real throughput is much lower than the peak.

## Architecture

```mermaid
flowchart LR
    S1["Station: sensor node"] --- AP["Access point"]
    S2["Station: phone"] --- AP
    AP --- DS["Distribution system, router"] --- NET["Internet and cloud"]
```

- **BSS:** one access point and its stations, named by an SSID.
- **ESS:** several access points sharing an SSID.
- **Ad hoc (IBSS)** and **Wi-Fi Direct** work without an access point.
- A device may act as station, access point, or both.

## Medium access: CSMA/CA

A radio cannot hear a collision while sending, so it **avoids** it: wait for the channel to be idle, wait a random backoff, send, and expect an ACK. Optional **RTS/CTS** solves the **hidden node** problem.

## Joining a network

1. Scan (beacons or probes).
2. Authenticate.
3. Associate.
4. Exchange keys (WPA2 or WPA3).
5. Obtain an IP address by DHCP.

## Security

WEP is broken. WPA is obsolete. Use **WPA2** (AES) or **WPA3**, plus TLS for the application data.

## Embedded Wi-Fi modules

| Module | Note |
| --- | --- |
| ESP8266 | Low cost, TCP/IP on chip, can be a serial Wi-Fi modem with AT commands |
| ESP32 | Dual core, Wi-Fi and Bluetooth, many peripherals |

### Worked example: send a reading with AT commands

An 8051 or any controller with a UART drives an ESP8266 (its AT firmware usually defaults to 115200 baud; an 8051 at 11.0592 MHz would first set it to 9600).

```text
AT                                  -> OK
AT+CWMODE=1                         station mode
AT+CWJAP="LabNet","password"        join network
AT+CIPSTART="TCP","192.168.1.10",80
AT+CIPSEND=18                       wait for the > prompt
temperature = 27                    (18 bytes with CR LF)
AT+CIPCLOSE
```

`temperature = 27` is 16 characters; with carriage return and line feed it is 18 bytes, matching CIPSEND. Each command must wait for its reply before the next is sent.

## Power and energy

### Worked example

A node sends 2 KB every 10 minutes. Each wake takes 3 s at 80 mA; deep sleep draws 0.02 mA.

$$I_{avg} = \frac{3 \times 80 + 597 \times 0.02}{600} = 0.42\ \text{mA}$$

A 2000 mAh battery lasts about $2000/0.42 \approx 4760$ hours, around 6.5 months. Most of the energy goes into connecting, so send in batches.

## Choosing a wireless link

| Need | Choose |
| --- | --- |
| Video, internet access, high rate | Wi-Fi |
| Phone accessory, wearable | Bluetooth LE |
| Many battery sensors over a building | Zigbee |
| Wired, noisy factory or vehicle | CAN or RS485 |

## Case study

A weather station with an ESP32 reads temperature, humidity and rain sensors over I2C and ADC, buffers readings if the network is down, and publishes them with MQTT over TLS to a server with a dashboard. Challenges: power (sleep between readings), outdoor enclosure, weak signal (external antenna) and secure updates.

## Common mistakes

- Saying Wi-Fi uses CSMA/CD.
- Ignoring current peaks of a few hundred milliamps, which can reset a weak power supply.
- Storing the network password in plain firmware of a public product.
- Feeding 5 V signals into a 3.3 V module.

## Exam notes

**Memorise:** 802.11 table, BSS and ESS, CSMA/CA, connection steps, security.

**Likely questions**

1. *Why CSMA/CA and not CD?* A transmitting radio cannot detect collisions.
2. *What is an SSID?* The network name.
3. *Main drawback for sensors?* High power.
4. *Which security is recommended?* WPA2 or WPA3.
