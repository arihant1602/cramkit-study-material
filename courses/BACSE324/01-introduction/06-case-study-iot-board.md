---
title: "Case Study: IoT Development Board (ESP32)"
summary: "Presents a complete architectural case study of the ESP32-WROOM-32 IoT board—core, memory, wireless stack, power regulation, sleep modes, pinout caveats, firmware pipeline, worked battery-life math, Arduino-ESP32 sketch, and comparison with NodeMCU (ESP8266), Arduino Uno, and Raspberry Pi."
---

## 1. Why an IoT Board Case Study Brings Module 1 Together

Everything you studied in Module 1—embedding computers, multirate real-time constraints, Wolf's design process, power/energy trade-offs, and choosing an MCU vs. SoC vs. MPU—becomes tangible the moment you pick up a real **Internet of Things (IoT) development board**. An IoT node must simultaneously read physical sensors, process data reliably, talk wirelessly to the cloud, survive on a battery for weeks or months, and still stay cheap enough to deploy in dozens or thousands of rooms, fields, or machines.

> [!WARNING]
> **Course Material Ambiguity:** The BACSE324 Module 1 slide deck lists comparison links for popular IoT boards without mandating one specific model (while the lab syllabus uses **Arduino Uno** for Experiments 3–8 and **8051** for Experiment 1). This case study centers on the **ESP32 (ESP32-WROOM-32 DevKit V1)**—the most widely adopted university and industry Wi-Fi/BLE IoT board—and compares it directly against **NodeMCU (ESP8266)**, **Arduino Uno R3 (ATmega328P)**, and **Raspberry Pi** so you can answer case-study exam questions regardless of which board your faculty emphasizes.

---

## 2. Choosing the Right Board: 4-Way Comparison

| Feature | **Arduino Uno R3** | **NodeMCU (ESP8266)** | **ESP32 DevKit V1** *(Case Study Focus)* | **Raspberry Pi 4B / Zero 2 W** |
| :--- | :--- | :--- | :--- | :--- |
| **Core Chip Class** | 8-bit **MCU** (ATmega328P, AVR) | 32-bit **SoC** (ESP8266EX, Xtensa L106) | 32-bit **Dual-Core SoC** (ESP32, Xtensa LX6) | 64-bit **MPU/SoC** (ARM Cortex-A72 / A53) |
| **Clock Speed** | 16 MHz | 80 MHz (up to 160 MHz) | **Up to 240 MHz** (2 cores + ULP) | 1.0–1.8 GHz (quad-core) |
| **RAM** | **2 KB** SRAM | ~80 KB user DRAM (~160 KB total) | **520 KB** internal SRAM (+ opt. PSRAM) | 512 MB (Zero 2 W) – 8 GB (Pi 4B) |
| **Storage / Flash** | 32 KB Flash + 1 KB EEPROM | 4 MB external SPI Flash | **4 MB** external SPI Flash | microSD card (16–128 GB+) |
| **Logic Voltage** | **5 V** | **3.3 V** *(not 5 V tolerant!)* | **3.3 V** *(not 5 V tolerant!)* | **3.3 V** *(not 5 V tolerant!)* |
| **Wireless Radios** | None (needs external shield) | Wi-Fi 802.11 b/g/n (2.4 GHz) | **Wi-Fi b/g/n + Bluetooth 4.2 / BLE** | Wi-Fi (2.4/5 GHz) + BLE + Ethernet (4B) |
| **ADC / DAC** | 6× 10-bit ADC; no DAC | 1× 10-bit ADC (0–1 V chip); no DAC | **18× 12-bit SAR ADC + 2× 8-bit DAC** | **No built-in ADC/DAC!** (needs MCP3008/ADS1115) |
| **PWM / Timers** | 6 hardware PWM pins | Software PWM only (basic) | **16 LEDC PWM** + 4× 64-bit timers + MCPWM | Limited HW PWM (OS jitter!) |
| **OS Model** | Bare-metal (`setup`/`loop`) | Bare-metal / FreeRTOS SDK | **FreeRTOS** (native under ESP-IDF & Arduino) | Full **Linux** (Raspberry Pi OS) |
| **Typical Active Power** | ~45–50 mA @ 5 V (~0.25 W) | ~70–170 mA @ 3.3 V | ~160–240 mA Wi-Fi TX (~0.5–0.8 W) | **0.6 W–7 W+** (needs wall PSU) |
| **Typical Deep Sleep (Chip)** | ~µA (ATmega bare); ~35 mA on Uno board | ~20 µA (chip) | **~10 µA** (chip; ~5 µA hibernation) | No true µA deep sleep |
| **Approx. Retail Price** | `$4`–`$25` | `$3`–`$6` | **`$4`–`$9`** | `$15`–`$75` |
| **Best Suited For** | Learning electronics, 5 V sensors, hard real-time hobby control | Ultra-cheap single-sensor Wi-Fi plugs | **Battery/smart IoT nodes, BLE+Wi-Fi gateways, edge DSP** | Vision/AI cameras, local web/MQTT servers, heavy Linux apps |

**Engineering takeaway:** Use **Arduino Uno** for simple 5 V deterministic learning/actuation; **ESP8266** for ultra-cheap Wi-Fi relays; **ESP32** as the sweet spot for connected, low-power, real-time IoT nodes; and **Raspberry Pi** when you need gigabytes of RAM, HDMI, camera pipelines, or full Linux servers—not microamp battery life!

---

## 3. ESP32-WROOM-32 Hardware Block Diagram

The **ESP32 DevKit V1** board pairs a shielded **ESP32-WROOM-32 module** (containing the ESP32-D0WDQ6 silicon, 40 MHz crystal, 4 MB QSPI Flash, PCB trace antenna, and RF passives) with board-level support circuitry (USB-to-UART bridge, voltage regulator, auto-reset transistors, EN/BOOT buttons, and status LEDs).

```mermaid
flowchart TB
    USB["Micro-USB / USB-C (5 V + Serial)"] --> REG["3.3 V LDO Regulator (AMS1117 on DevKit)"]
    USB <--> UARTBR["USB-to-UART Bridge (CP2102 / CH340) + Auto-Flash"]
    REG -->|"3.3 V Rail"| MOD

    subgraph MOD["ESP32-WROOM-32 Shielded Module"]
        CPU["Dual-Core Xtensa LX6 (up to 240 MHz) + ULP Coprocessor"]
        MEM["520 KB SRAM + 448 KB ROM + 16 KB RTC SRAM"]
        FLASH["4 MB External QSPI Flash (GPIO6-11)"]
        RF["2.4 GHz Radio (Wi-Fi 802.11 b/g/n + BT 4.2 / BLE)"]
        ANT["2.4 GHz PCB Antenna"]
        PER["Peripherals: 2x 12-bit ADC, 2x 8-bit DAC, 16x PWM, 10x Touch, 3x UART, 2x I2C, 4x SPI, I2S, TWAI/CAN"]
        RTC["RTC Power Domain + Watchdogs + Brown-Out"]
        CPU <--> MEM
        CPU <--> FLASH
        CPU <--> RF
        RF <--> ANT
        CPU <--> PER
        CPU <--> RTC
    end

    UARTBR <-->|"UART0 (TX0/RX0, EN, GPIO0)"| CPU
    PER <--> HDR["External Header Pins (30-pin / 38-pin)"]
```

### 3.1 Core, Memory, and Wireless Stack Specs

- **CPU Architecture:** Dual-core **Xtensa 32-bit LX6** (`PRO_CPU` = Core 0 typically runs Wi-Fi/BLE stack; `APP_CPU` = Core 1 typically runs user Arduino `setup()`/`loop()` or FreeRTOS tasks), configurable at 80 / 160 / 240 MHz, plus an **Ultra-Low-Power (ULP)** finite-state/RISC coprocessor that can read sensors and wake the main cores from deep sleep!
- **Internal Memory:**
  - **448 KB ROM:** Bootloader, Wi-Fi/BLE helper libraries, flash routines.
  - **520 KB SRAM:** Split across instruction RAM (IRAM) and data RAM (DRAM) for code, heap, stacks, and Wi-Fi buffers.
  - **16 KB RTC SRAM** (8 KB **RTC FAST** + 8 KB **RTC SLOW**): Retains variables (marked `RTC_DATA_ATTR` in C) **across deep sleep!**
- **External Non-Volatile Memory:** Typically **4 MB QSPI Flash** holding bootloader, partition table, firmware app (often dual **OTA** slots!), and filesystem (LittleFS/SPIFFS/NVS).
- **Wireless Stack:** Integrated 2.4 GHz MAC/baseband/RF transceiver supporting **Wi-Fi 802.11 b/g/n** (Station, SoftAP, or both; WPA2/WPA3; TLS 1.2/1.3) and **Bluetooth v4.2 BR/EDR + BLE** (shared antenna with hardware coexistence arbiter).
- **Security Hardware:** AES, SHA-2, RSA, ECC accelerators, true RNG, **Secure Boot**, and **Flash Encryption**.

---

## 4. Pinout Map and Critical Boot / Strapping Caveats

The ESP32 chip multiplexes most functions through a flexible **GPIO Matrix**, letting you remap UART, I2C, SPI, or PWM to almost any output-capable pin. However, several hardware constraints trip up almost every beginner!

### 4.1 Must-Know GPIO Groups on ESP32-WROOM-32

| GPIO Group | Pins | Critical Rule / Hardware Behavior |
| :--- | :--- | :--- |
| **Internal SPI Flash** | `GPIO6–GPIO11` | **DO NOT USE!** Hardwired to the module's 4 MB Flash. Wiring anything here causes instant crashes or boot loops. |
| **Input-Only Pins** | `GPIO34, 35, 36 (VP), 39 (VN)` | **Input only!** Cannot drive LEDs/relays, and have **NO internal pull-up or pull-down** resistors—add external 10 kΩ pull-ups for buttons or I2C-style lines. |
| **ADC1 (Wi-Fi Safe)** | `GPIO32, 33, 34, 35, 36, 39` *(+ 37, 38 internally)* | **12-bit SAR ADC (`0–4095`) — ALWAYS prefer ADC1** when Wi-Fi is active! Step at 3.3 V ≈ $\frac{3.3}{4095} = \mathbf{0.806\text{ mV}}$ *(note ESP32 ADC nonlinearity near 0 V and 3.3 V rails).* |
| **ADC2 (Wi-Fi Conflict!)** | `GPIO0, 2, 4, 12–15, 25–27` | Shared with the Wi-Fi RF driver—**`analogRead()` fails/blocks whenever Wi-Fi is turned ON!** |
| **DAC (True Analog Out)** | `GPIO25 (DAC1), GPIO26 (DAC2)` | 8-bit (`0–255`) continuous voltage output (0 V–3.3 V). |
| **Default Serial (`UART0`)** | `GPIO1 (TX0), GPIO3 (RX0)` | Connected to USB-UART bridge for flashing and Serial Monitor. Avoid attaching sensors here. |
| **Default I2C** | `GPIO21 (SDA), GPIO22 (SCL)` | Standard Arduino-ESP32 Wire defaults (remappable). |
| **Default SPI (`VSPI` / `HSPI`)** | `VSPI`: `18 (SCK), 19 (MISO), 23 (MOSI), 5 (CS)`; `HSPI`: `14, 12, 13, 15` | `SPI0`/`SPI1` are reserved for Flash; use `VSPI` or `HSPI`. |
| **Capacitive Touch** | `T0–T9` (`GPIO4, 0, 2, 15, 13, 12, 14, 27, 33, 32`) | Detect finger proximity without mechanical switches; can wake ESP32 from deep sleep! |
| **Onboard Blue LED** | `GPIO2` *(most DevKit V1)* | Active-HIGH on standard 30-pin DevKit V1. |

### 4.2 Strapping Pins (Sampled Only During Reset / Boot)

| Strapping Pin | Boot Function | Danger if Pulled Wrong Way at Reset! |
| :--- | :--- | :--- |
| **`GPIO0`** | `HIGH` = normal SPI Flash boot; `LOW` = **UART Download (Flash) mode** | Holding a button on GPIO0 at power-up prevents firmware from starting |
| **`GPIO2`** | Must be `LOW` or floating to enter UART Download mode | A sensor holding GPIO2 HIGH breaks USB flashing |
| **`GPIO5`** | Controls SDIO slave timing | Minor edge pulse at boot |
| **`GPIO12` (`MTDI`)** | Selects **Flash supply voltage** (`LOW` = 3.3 V; **`HIGH` = 1.8 V!**) | Pulling GPIO12 HIGH at boot starves a 3.3 V Flash chip → **boot failure loop!** |
| **`GPIO15` (`MTDO`)** | `HIGH` = normal ROM boot messages; `LOW` = silences UART0 boot log | Emits a brief PWM pulse during boot |

> [!CAUTION]
> **Logic-Level Safety:** The ESP32 is strictly a **3.3 V device**. Connecting a 5 V sensor output (such as an HC-SR04 `ECHO` pin or a 5 V Arduino `TX`) directly to an ESP32 GPIO can permanently damage the chip—always use a voltage divider (e.g., 1 kΩ + 2 kΩ) or bidirectional level shifter!

---

## 5. Power Regulation and Sleep Modes

Power management decides whether an IoT sensor lasts **one week** or **one year**. The ESP32 provides five power modes that progressively shut down clocks, radio, CPU cores, and SRAM:

| Power Mode | What Stays Active | Typical **Chip** Current (Datasheet) | Wake-Up Source & Recovery |
| :--- | :--- | :--- | :--- |
| **Active (Wi-Fi TX/RX)** | Dual CPU + Wi-Fi/BT RF + all peripherals | **160–240 mA** *(peaks ~350 mA during RF cal; CPU-only no-RF ~20–68 mA)* | Already running |
| **Modem-Sleep** | CPU + peripherals ON; **RF radio sleeps** between AP beacons | **~20–30 mA** *(lower at 80 MHz)* | Automatic beacon timer (Wi-Fi stays associated!) |
| **Light-Sleep** | Digital clocks gated; **CPU paused**; RAM & states retained | **~0.8 mA** | Timer, GPIO, UART, touch → **resumes exact instruction (~1 ms)** |
| **Deep-Sleep** | **Only RTC controller, RTC SRAM (16 KB), & ULP ON**; CPU & main SRAM OFF | **~10 µA** *(chip only!)* | RTC timer, `ext0`/`ext1` GPIO, touch, ULP → **full reboot (`setup()` runs again!)** |
| **Hibernation** | Only RTC timer + minimal wake logic (even RTC SRAM & ULP OFF) | **~2.5–5 µA** | RTC timer / `ext0` → cold reboot |

### 5.1 Worked Battery-Life Calculation: Why Board Choice Matters!

Consider an IoT temperature/humidity node powered by a **2500 mAh Li-ion 18650** cell (assuming **80% usable capacity** to account for aging, temperature, and cutoff voltage → $C_{\text{eff}} = 2500 \times 0.80 = \mathbf{2000\text{ mAh}}$).

Every **5 minutes** ($T_{\text{cycle}} = 300\text{ s}$), the node wakes up, reads a sensor, connects to Wi-Fi, publishes an MQTT packet, and returns to deep sleep:
- Sensor read phase: $t_{\text{sensor}} = 0.5\text{ s}$ at $I_{\text{sensor}} = 40\text{ mA}$
- Wi-Fi connect + MQTT publish phase: $t_{\text{wifi}} = 3.0\text{ s}$ at $I_{\text{wifi}} = 160\text{ mA}$
- Deep-sleep phase: $t_{\text{sleep}} = 300 - 0.5 - 3.0 = \mathbf{296.5\text{ s}}$

**Formula:**
$$I_{\text{avg}} = \frac{I_{\text{sensor}} t_{\text{sensor}} + I_{\text{wifi}} t_{\text{wifi}} + I_{\text{sleep}} t_{\text{sleep}}}{T_{\text{cycle}}}, \qquad \text{Battery Life (hours)} = \frac{C_{\text{eff (mAh)}}}{I_{\text{avg (mA)}}}$$

**Active charge per cycle (same for both designs):**
$$Q_{\text{active}} = (40 \times 0.5) + (160 \times 3.0) = 20.0 + 480.0 = \mathbf{500.0\text{ mA}\cdot\text{s}}$$

#### Case A: Custom Bare ESP32-WROOM-32 + Low-$I_Q$ Regulator (`2 µA` quiescent + `10 µA` chip = `0.012 mA`)

1. Sleep charge: $Q_{\text{sleep}} = 0.012 \times 296.5 = \mathbf{3.558\text{ mA}\cdot\text{s}}$.
2. Total charge per cycle: $500.0 + 3.558 = \mathbf{503.558\text{ mA}\cdot\text{s}}$ *(notice **99.29%** goes to active Wi-Fi, only **0.71%** to sleep!)*.
3. Average current:
   $$I_{\text{avg}} = \frac{503.558}{300} = \mathbf{1.6785\text{ mA}}$$
4. Battery life:
   $$\text{Life} = \frac{2000}{1.6785} = 1191.5\text{ h} = \mathbf{49.6\text{ days}\ (\approx 1.6\text{ months})}$$

#### Case B: Off-the-Shelf DevKit V1 (AMS1117 LDO + CP2102 USB Bridge + Power LED ≈ `10 mA` in Deep Sleep!)

1. Sleep charge: $Q_{\text{sleep}} = 10.0 \times 296.5 = \mathbf{2965.0\text{ mA}\cdot\text{s}}$ *(now **85.57%** of the battery is wasted doing nothing!)*.
2. Total charge per cycle: $500.0 + 2965.0 = \mathbf{3465.0\text{ mA}\cdot\text{s}}$.
3. Average current:
   $$I_{\text{avg}} = \frac{3465.0}{300} = \mathbf{11.550\text{ mA}}$$
4. Battery life:
   $$\text{Life} = \frac{2000}{11.550} = 173.2\text{ h} = \mathbf{7.2\text{ days}}$$

#### Case C: Effect of Wake Interval (Bare Module, `12 µA` Sleep)

| Reporting Interval ($T_{\text{cycle}}$) | Average Current ($I_{\text{avg}}$) | Estimated Life (Days) | Estimated Life (Months) |
| :--- | :--- | :--- | :--- |
| **30 s** | 16.6773 mA | **5.0 days** | 0.16 |
| **1 min (60 s)** | 8.3446 mA | **10.0 days** | 0.33 |
| **2 min (120 s)** | 4.1783 mA | **19.9 days** | 0.66 |
| **5 min (300 s)** | 1.6785 mA | **49.6 days** | 1.63 |
| **10 min (600 s)** | 0.8453 mA | **98.6 days** | 3.24 |
| **30 min (1800 s)** | 0.2898 mA | **287.6 days** | 9.45 |
| **60 min (3600 s)** | 0.1509 mA | **552.3 days** | **18.15** |

```plot
x: 1, 60
y: 0, 600
y = 2000 / (24 * ((500 + 0.012 * (60*x - 3.5)) / (60*x)))
```

*Huge design insight:* Once sleep current is minimized (`12 µA`), **radio-on time dominates battery life!** Batching 12 readings in RTC SRAM and uploading once per hour jumps life from **1.6 months to 18.2 months**—an `11×` gain without changing the battery! (To go even further, switch to **BLE advertising**, **static IP** to skip DHCP (~1 s saved!), or **ESP-NOW** / **LoRaWAN**.)

---

## 6. Firmware Architecture and Telemetry Pipeline

Production ESP32 firmware runs on top of **FreeRTOS** (even when you write Arduino-style `setup()` and `loop()`, they execute inside a FreeRTOS task pinned to Core 1 while the Wi-Fi/BLE stack runs on Core 0).

Two common firmware patterns exist:
1. **Duty-Cycled Deep-Sleep Node** *(ultra-low power, used in sketch below)*: Boot → read sensors → connect Wi-Fi → publish JSON over **MQTT** (or HTTPS) → flush → enter deep sleep. Every wake starts fresh in `setup()`, preserving counters/buffered samples in `RTC_DATA_ATTR`.
2. **Always-On Multitasking Node (FreeRTOS Tasks)**: Dedicated pinned tasks communicate via thread-safe queues—e.g., `Task_Sensor` (Core 1, periodic `vTaskDelayUntil`) → `Queue` → `Task_Telemetry` (Core 0, Wi-Fi + MQTT client + reconnect backoff) + `Task_Actuator` (local PID/relay safety loop running *even if Wi-Fi drops!*).

```mermaid
flowchart LR
    WAKE["Wake (Timer / GPIO)"] --> SENS["Read Sensors (ADC1 / I2C)"]
    SENS --> RTCBUF["Update RTC SRAM Counter / Batch"]
    RTCBUF --> WIFI["Connect Wi-Fi (STA, timeout guard)"]
    WIFI -->|"OK"| MQTT["Publish JSON via MQTT Broker (TLS in prod)"]
    WIFI -->|"Fail / Timeout"| SLEEP["Configure Timer & Enter Deep Sleep"]
    MQTT --> DISC["Disconnect Wi-Fi Gracefully"]
    DISC --> SLEEP
    SLEEP -.->|"e.g., 300 s"| WAKE
```

**Why MQTT instead of raw HTTP for IoT nodes?** HTTP carries large text headers and opens a new TCP handshake for every request. **MQTT** is a lightweight binary publish–subscribe protocol (minimal 2-byte fixed header!) running over TCP/TLS with a central broker (e.g., Mosquitto, EMQX, AWS IoT), enabling tiny payloads, bidirectional command topics, QoS levels (0/1/2), and **Last Will and Testament (LWT)** offline detection.

---

## 7. Complete Runnable Arduino-ESP32 Sketch (Deep-Sleep MQTT Telemetry)

*Prerequisites:* Arduino IDE with the **esp32** board package (`Board: ESP32 Dev Module`) and **PubSubClient** library installed. Replace `YOUR_WIFI_SSID`, `YOUR_WIFI_PASSWORD`, and `MQTT_BROKER_IP` with your local test values (note: add TLS via `WiFiClientSecure` and broker authentication before any real-world deployment!).

```cpp
#include <WiFi.h>
#include <PubSubClient.h>

/* ---- Configuration ---- */
const char* WIFI_SSID     = "YOUR_WIFI_SSID";
const char* WIFI_PASS     = "YOUR_WIFI_PASSWORD";
const char* MQTT_BROKER   = "192.168.1.100";
const uint16_t MQTT_PORT  = 1883;
const char* MQTT_TOPIC    = "campus/node01/telemetry";

const uint8_t ADC_PIN     = 34;          /* ADC1_CH6: input-only, SAFE with Wi-Fi! */
const uint64_t SLEEP_SEC  = 300ULL;      /* 5-minute deep-sleep interval */
const uint32_t WIFI_TIMEOUT_MS = 10000;  /* Never drain battery hanging forever */

/* Retained in 8 KB RTC SLOW SRAM across deep-sleep reboots */
RTC_DATA_ATTR uint32_t boot_count = 0;

WiFiClient wifiClient;
PubSubClient mqtt(wifiClient);

void goToDeepSleep(void) {
    mqtt.disconnect();
    WiFi.disconnect(true);
    WiFi.mode(WIFI_OFF);                 /* Power down RF cleanly before sleep */
    Serial.flush();
    esp_sleep_enable_timer_wakeup(SLEEP_SEC * 1000000ULL);
    esp_deep_sleep_start();              /* Does not return; next wake runs setup() */
}

bool connectWiFi(void) {
    WiFi.mode(WIFI_STA);
    WiFi.begin(WIFI_SSID, WIFI_PASS);
    uint32_t start = millis();
    while (WiFi.status() != WL_CONNECTED && (millis() - start) < WIFI_TIMEOUT_MS) {
        delay(200);
    }
    return (WiFi.status() == WL_CONNECTED);
}

void setup(void) {
    Serial.begin(115200);
    boot_count++;

    /* 1. Read analog sensor BEFORE enabling Wi-Fi (lowest supply noise) */
    analogReadResolution(12);            /* 0..4095 */
    uint16_t raw = analogRead(ADC_PIN);
    float voltage = (raw / 4095.0f) * 3.3f;

    Serial.printf("Boot #%lu | raw=%u | V=%.3f V\n",
                  (unsigned long)boot_count, raw, voltage);

    /* 2. Bring up Wi-Fi with timeout guard */
    if (!connectWiFi()) {
        Serial.println("Wi-Fi timeout -> sleeping to save battery");
        goToDeepSleep();
    }

    /* 3. Connect to MQTT broker and publish compact JSON payload */
    mqtt.setServer(MQTT_BROKER, MQTT_PORT);
    if (mqtt.connect("esp32-node01")) {
        char payload[96];
        snprintf(payload, sizeof(payload),
                 "{\"boot\":%lu,\"raw\":%u,\"volt\":%.3f}",
                 (unsigned long)boot_count, raw, voltage);
        mqtt.publish(MQTT_TOPIC, payload, false);
        mqtt.loop();                     /* Allow TCP stack to transmit packet */
        delay(100);                      /* Short flush window before RF shutdown */
        Serial.printf("Published: %s\n", payload);
    } else {
        Serial.printf("MQTT connect failed, rc=%d\n", mqtt.state());
    }

    /* 4. Sleep immediately */
    goToDeepSleep();
}

void loop(void) {
    /* Unreachable in pure deep-sleep duty-cycled firmware */
}
```

*Sample Serial Monitor Output (115200 baud, one wake cycle):*

```text
Boot #1 | raw=2048 | V=1.650 V
Published: {"boot":1,"raw":2048,"volt":1.650}
```

*Walkthrough Highlights:*
- **`RTC_DATA_ATTR`:** Places `boot_count` in RTC SRAM so it increments `1 → 2 → 3` across deep sleeps instead of resetting to `0`!
- **`ADC_PIN = 34`:** Uses **ADC1** (not ADC2!), avoiding Wi-Fi conflicts, and samples *before* starting the radio to avoid RF switching noise on the 3.3 V rail.
- **Timeout guard (`10 s`):** Essential embedded reliability practice! If the router goes down overnight, infinite `while (WiFi.status() != WL_CONNECTED)` loops drain the entire battery by morning.
- **Empty `loop()`:** Because `esp_deep_sleep_start()` cuts power to the CPU, execution never reaches `loop()`.

---

## 8. Common Mistakes and Misconceptions

1. **Using `ADC2` pins (e.g., GPIO4, GPIO12, GPIO25) while Wi-Fi is enabled.**
   *Truth:* The Wi-Fi driver monopolizes ADC2. Always assign analog sensors to **ADC1 (`GPIO32–39`)** in Wi-Fi projects.

2. **Expecting `10 µA` deep sleep from a `$5` DevKit board.**
   *Truth:* `10 µA` is the *bare chip* rating. The DevKit's AMS1117 regulator, CP2102/CH340 chip, and power LED burn ~8–12 mA continuously—killing battery life 7× faster (7.2 days vs. 49.6 days in our worked example!). Use a low-$I_Q$ regulator (e.g., MCP1700/HT7333) or dedicated low-power board for battery deployments.

3. **Attaching sensors to Flash pins (`GPIO6–11`) or strapping pins (`GPIO12`).**
   *Truth:* `GPIO6–11` crash the board; pulling `GPIO12` HIGH at boot switches Flash voltage to 1.8 V and prevents booting!

4. **Using `INPUT_PULLUP` on `GPIO34–39` or feeding 5 V into an ESP32 pin.**
   *Truth:* `GPIO34–39` are input-only with **no internal pull resistors**, and **no ESP32 pin is 5 V tolerant**.

5. **Picking a Raspberry Pi for simple battery-powered sensor nodes.**
   *Truth:* A Pi runs full Linux (~0.6–7 W), lacks built-in ADC and microamp deep sleep, and suffers SD-card corruption on abrupt power loss. Match the board to the requirements!

6. **Leaving Wi-Fi connect loops unbounded.**
   *Truth:* Always wrap network/sensor waits in timeouts (plus enable the **Task/Hardware Watchdog**) so transient outages sleep and retry instead of hanging forever.

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] **Board comparison:** Arduino Uno (8-bit AVR MCU, 5 V, 2 KB RAM, no Wi-Fi) vs. ESP8266 (80 MHz single-core, Wi-Fi only) vs. **ESP32** (240 MHz dual-core Xtensa LX6, 520 KB SRAM, Wi-Fi + BT/BLE, 12-bit ADC, DAC, ULP) vs. Raspberry Pi (ARM Cortex-A MPU, Linux, no ADC, high power).
- [ ] **ESP32 critical pins:** Flash `6–11` (forbidden), input-only `34–39` (no internal pull-ups), **ADC1** (`32–39`, Wi-Fi safe) vs. **ADC2** (conflicts!), DAC `25–26`, strapping `0, 2, 5, 12, 15` (`GPIO12` HIGH = 1.8 V Flash!).
- [ ] **Sleep modes:** Active (`160–240 mA`), Modem-sleep (`20–30 mA`), Light-sleep (`0.8 mA`, retains RAM), Deep-sleep (`10 µA` chip, RTC SRAM + ULP only, reboots!), Hibernation (`~2.5–5 µA`).
- [ ] **Battery-life formula:** $I_{\text{avg}} = \dfrac{\sum I_k t_k}{T_{\text{cycle}}}$, $\text{Life (h)} = \dfrac{C_{\text{eff (mAh)}}}{I_{\text{avg (mA)}}}$ (always derate battery capacity, e.g., 80%, and include regulator $I_Q$!).
- [ ] **DevKit trap:** AMS1117 + USB-UART bridge + LED draw ~8–12 mA in deep sleep.
- [ ] **Firmware:** FreeRTOS dual-core model (`PRO_CPU` + `APP_CPU`), `RTC_DATA_ATTR`, timeout guards, **MQTT** publish–subscribe (lightweight 2-byte header vs. heavy HTTP).

### Likely Exam Questions & Crisp Short Answers

1. **Q: Compare Arduino Uno, ESP32, and Raspberry Pi for designing a battery-powered smart agriculture soil-moisture sensor.**
   **A:** **Arduino Uno** lacks built-in wireless (needs extra shield/cost). **Raspberry Pi** runs Linux at watts of power, lacks built-in ADC, and cannot do microamp deep sleep—quickly draining batteries. **ESP32** is optimal: it integrates 12-bit ADC1, Wi-Fi/BLE, RTC deep sleep (~10 µA chip), and enough RAM/CPU for MQTT/TLS at low cost (`$4–$9`).

2. **Q: Why should `ADC1` pins be used instead of `ADC2` pins on an ESP32 node with Wi-Fi enabled?**
   **A:** The Wi-Fi hardware driver uses the `ADC2` subsystem internally. While Wi-Fi is active, `ADC2` calls fail or return errors, whereas `ADC1` (`GPIO32–39`) operates independently and reliably.

3. **Q: Distinguish between ESP32 Light-Sleep and Deep-Sleep modes.**
   **A:** In **Light-Sleep** (~0.8 mA), clocks are gated and the CPU pauses, but full SRAM and peripheral states stay powered so execution resumes right where it stopped (~1 ms). In **Deep-Sleep** (~10 µA chip), the CPU, radio, and main SRAM power down completely—only the RTC controller, 16 KB RTC SRAM, and ULP coprocessor stay alive, so waking performs a reboot into `setup()`.

4. **Q: Why does a real ESP32 DevKit prototype often drain its battery in a week despite a `10 µA` deep-sleep datasheet spec?**
   **A:** The `10 µA` rating applies to the bare ESP32 chip. DevKit boards include an AMS1117 linear regulator, a CP2102/CH340 USB-to-UART chip, and an always-on power LED that together draw ~8–12 mA continuously—dominating average current over long sleep intervals.

5. **Q: What happens if `GPIO12` is externally pulled HIGH during an ESP32 boot, and why are `GPIO6–11` off-limits?**
   **A:** `GPIO12` is a strapping pin that configures internal Flash voltage: pulling it HIGH selects 1.8 V instead of 3.3 V, causing 3.3 V Flash modules to fail booting. `GPIO6–11` are wired internally to the external QSPI Flash chip; attaching external circuitry corrupts code fetches and crashes the MCU.

6. **Q: Outline a formula-based method to estimate battery life for a duty-cycled IoT node.**
   **A:** Split one reporting period $T_{\text{cycle}}$ into active sub-phases (sensor read, radio connect/TX) and sleep. Compute weighted average current $I_{\text{avg}} = \left(\sum I_k t_k\right) / T_{\text{cycle}}$ (including regulator quiescent draw). Divide usable battery capacity $C_{\text{eff}} = \eta \cdot C_{\text{nominal}}$ (typically $\eta \approx 0.80$) by $I_{\text{avg}}$ to obtain runtime in hours.
