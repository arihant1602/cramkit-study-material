---
title: "Keyloggers"
summary: "Hardware and software keyloggers, how they capture and exfiltrate input in principle, and how to detect and resist them."
---

# Keyloggers

## The idea in plain language

A **keylogger** records what is typed. It defeats encryption in transit, because it reads the data **before** the application encrypts it. It is a form of spyware.

> [!IMPORTANT]
> Installing a keylogger on a device without the owner's informed permission is illegal (IT Act sections 43 and 66, and privacy provisions). This note explains the concept and the defences only.

## Types

| Type | Where it sits | Notes |
|---|---|---|
| Hardware | Device between keyboard and computer, or inside the keyboard | Invisible to software; needs physical access |
| Wireless sniffing | Receives signals of weakly protected wireless keyboards | Affects some older models |
| Kernel level | Keyboard driver stack | Hard to detect, needs administrator rights |
| User level (API) | Subscribes to keyboard events or polls key state | Most common |
| Web based | Script in a page listens to input fields | Arrives through XSS or a tampered third party script |
| Acoustic or visual | Listens to sounds or watches the keyboard | Research and targeted cases |

## How one works, conceptually

```mermaid
flowchart LR
  K["Key press"] --> O["Operating system input layer"]
  O --> L["Logger observes event"]
  O --> A["Application receives key"]
  L --> B["Buffer"]
  B --> E["Sent out or stored for collection"]
```

It needs three things: a way to **observe** input, **persistence** to survive restarts, and a way to **retrieve** the data. Each is an opportunity for detection.

## Delivery

Bundled with untrusted downloads, phishing attachments, exploitation of an unpatched flaw, physical installation, or a malicious browser extension.

## Legitimate uses

Accessibility tools and input methods also read keystrokes. Some organisations monitor company devices, which requires a clear policy, notice to users and a lawful basis.

## Worked example: how much a logger collects

A user types 30 words per minute at about 5 characters per word, for 6 hours a day.

- Characters per day $= 30 \times 5 \times 360 = 54{,}000$.
- Over a 22 day month $= 1{,}188{,}000$ characters, about 1.2 MB.

The data is tiny, so exfiltration is easy to hide in ordinary traffic. Volume based alerts are not enough; watch **which process** connects **where**.

## Worked example: why MFA helps

| Credential | Captured by logger? | Useful to attacker later? |
|---|---|---|
| Password | Yes | Yes, until changed |
| Time based one time code | Yes | Only within its short window, normally once |
| Hardware security key (FIDO2) | Nothing typed to capture | No |
| Password filled by a manager | Often not typed, though clipboard or memory theft remains possible | Reduced |

A one time code does not stop malware that controls the whole session, but it blocks later reuse of a stolen password.

## Detection and defence

**Detection**

- Endpoint protection and EDR: unknown processes hooking keyboard input, new autostart entries, unsigned drivers.
- Review running processes and startup items.
- Network monitoring for periodic uploads to unknown hosts.
- Inspect cables and ports for unfamiliar adapters.
- Browser: review extensions; watch for scripts from unexpected domains.

```bash
systemctl --user list-units --type=service     # user services on Linux
sudo lsof -i -P -n | grep ESTABLISHED          # which process talks to whom
lsusb                                          # attached USB devices
```

**Defence**

- Do not run untrusted software; keep the system patched.
- Least privilege, so kernel loggers cannot be installed casually.
- MFA, preferably security keys.
- Password manager.
- Physical security; avoid sensitive logins on public computers.
- Content Security Policy to limit which scripts run on your site.
- After a suspected infection, change passwords **from a clean device**.

## Common mistakes

- Thinking HTTPS protects against keyloggers.
- Believing antivirus will catch a hardware logger.
- Changing passwords on the infected machine.
- Relying on on-screen keyboards, which screen capture can defeat.

## Exam notes

**Memorise**

- [ ] Hardware, kernel, user level, web based
- [ ] Observe, persist, exfiltrate
- [ ] MFA and EDR defences

**Likely questions**

1. **What is a keylogger?**
   Software or hardware that records keystrokes.
2. **Why does encryption not help?**
   Keys are captured before they are encrypted.
3. **How is a hardware keylogger found?**
   By physical inspection.
4. **Best single protection against reuse of stolen passwords?**
   Multi-factor authentication.
