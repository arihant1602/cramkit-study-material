---
title: "Actuator Interfacing"
summary: "Driving relays, DC motors with PWM, stepper motors, servos, LEDs and LCD displays from the 8051."
---

# Actuator Interfacing

## The idea

An **actuator** turns an electrical command into physical action: motion, heat, light or sound. A port pin supplies only a few milliamps, so a **driver** sits between the microcontroller and the load.

```mermaid
flowchart LR
    M["Microcontroller pin"] --> D["Driver: transistor, L293D, ULN2003, relay"] --> A["Actuator"]
    P["Separate power supply"] --> D
```

## Types of movement

| Movement | Actuator |
| --- | --- |
| Continuous rotation | DC motor |
| Fixed angular steps | Stepper motor |
| Set an angle | Servo motor |
| Straight line | Solenoid, linear actuator |

## Relay

An electromagnetic switch that lets a 5 V signal control a mains load with isolation. Drive it with a transistor or ULN2003 and place a **flyback diode** across the coil to absorb the voltage spike.

## DC motor with H-bridge

Speed follows average voltage; direction follows polarity. An **H-bridge** such as the L293D reverses polarity.

| IN1 | IN2 | Motor |
| --- | --- | --- |
| 1 | 0 | Clockwise |
| 0 | 1 | Anticlockwise |
| 0 | 0 | Stop |
| 1 | 1 | Stop (brake) |

The enable pin takes PWM for speed.

### Worked program: door motor controlled by a sensor

Sensor S on P2.7: 0 closes the door (clockwise), 1 opens it (anticlockwise). IN1 = P1.0, IN2 = P1.1.

```c
#include <reg51.h>
sbit S   = P2^7;
sbit IN1 = P1^0;
sbit IN2 = P1^1;

void main(void)
{
    S = 1;                     /* input */
    while (1) {
        if (S == 0) { IN2 = 0; IN1 = 1; }
        else        { IN1 = 0; IN2 = 1; }
    }
}
```

A real door adds limit switches that stop the motor at each end.

## PWM speed control

**Duty cycle** $= T_{on}/(T_{on}+T_{off})$, and average voltage $=$ duty $\times$ supply.

With 12 V and 75 percent duty the motor sees an average of 9 V.

The classic 8051 has no PWM hardware, so use a timer interrupt:

```c
#include <reg51.h>
sbit EN = P1^2;
unsigned char duty = 60;       /* percent */
unsigned char tick = 0;

void t0_isr(void) interrupt 1
{
    if (++tick >= 100) tick = 0;
    EN = (tick < duty);
}

void main(void)
{
    TMOD = 0x02;
    TH0 = TL0 = 0x9C;          /* 100 counts = 100 us at 12 MHz */
    IE = 0x82;
    TR0 = 1;
    while (1);
}
```

PWM period $= 100 \times 100$ microseconds $= 10$ ms (100 Hz). Change `duty` to vary speed, for example from a temperature reading.

## Stepper motor

Rotates in fixed steps as its coils are energised in sequence. Position is known by counting steps, without feedback (open loop).

$$\text{steps per revolution} = \frac{360}{\text{step angle}}$$

1.8 degrees gives 200 steps; 7.5 degrees gives 48.

**Full step, two phases on** (P1.0 to P1.3 drive coils A, B, C, D through a ULN2003, unipolar motor):

| Step | D C B A | Hex |
| --- | --- | --- |
| 1 | 1001 | 09H |
| 2 | 1100 | 0CH |
| 3 | 0110 | 06H |
| 4 | 0011 | 03H |

Reverse the order to reverse direction.

```text
        ORG 0000H
AGAIN:  MOV P1,#09H         ; A and D
        ACALL DELAY
        MOV P1,#0CH         ; D and C
        ACALL DELAY
        MOV P1,#06H         ; C and B
        ACALL DELAY
        MOV P1,#03H         ; B and A
        ACALL DELAY
        SJMP AGAIN

DELAY:  MOV R6,#20
D1:     MOV R7,#250
D2:     DJNZ R7,D2
        DJNZ R6,D1
        RET
        END
```

At 12 MHz each step lasts about 10 ms, so a 200 step motor turns once in about 2 s (30 rpm). Too short a delay makes it miss steps.

## Servo motor

Position set by pulse width, repeated every 20 ms: roughly 1 ms for one end, 1.5 ms for centre, 2 ms for the other end. Exact limits depend on the model. A robotic arm uses one servo per joint.

## Displays

A **16x2 LCD** (HD44780) uses 8 (or 4) data lines, **RS** (0 command, 1 data), **RW** and **E** (a high to low pulse latches).

```c
#include <reg51.h>
sbit RS = P2^0;
sbit RW = P2^1;
sbit E  = P2^2;

void delay(unsigned int n) { while (n--); }

void lcd_write(unsigned char v, bit is_data)
{
    P1 = v;
    RS = is_data;
    RW = 0;
    E = 1; delay(50); E = 0;
    delay(500);                /* let the LCD finish */
}

void main(void)
{
    char *p = "TEMP: 27 C";
    delay(5000);
    lcd_write(0x38, 0);        /* 8 bit, 2 lines */
    lcd_write(0x0C, 0);        /* display on, cursor off */
    lcd_write(0x01, 0);        /* clear */
    delay(2000);
    while (*p) lcd_write(*p++, 1);
    while (1);
}
```

A **seven segment display** needs one pin per segment; several digits are multiplexed by enabling one at a time quickly.

## Application sketch: cleaning robot

Two DC motors (L293D) for drive, a third for the brush, ultrasonic and IR cliff sensors, and a battery monitor. Both motors forward to move; opposite directions to turn on the spot.

## Common mistakes

- Driving a motor or relay directly from a pin.
- No common ground between controller and driver supply.
- No flyback diode.
- Sending stepper codes in the wrong order.

## Exam notes

**Memorise:** H-bridge table, duty cycle formula, stepper sequence and steps formula, LCD control pins.

**Likely questions**

1. *Why use a driver?* To supply the current and voltage the pin cannot, and protect the controller.
2. *DC versus stepper?* DC rotates continuously and needs feedback for position; stepper moves in known steps.
3. *Average voltage at 40 percent duty of 12 V?* 4.8 V.
4. *Steps for 90 degrees with a 1.8 degree motor?* 50.
