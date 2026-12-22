---
title: "Program and Network Threats"
summary: "Security goals, malware types, code injection and buffer overflow, network attacks and the defences against each."
---

# Program and Network Threats

A system is **secure** if its resources are used and accessed as intended. A **threat** is a potential violation. An **attack** is an attempt.

| Goal | Meaning | Violated by |
| :--- | :--- | :--- |
| Confidentiality | only authorised reading | data theft |
| Integrity | only authorised change | tampering |
| Availability | usable when needed | denial of service |

Security needs work at four levels: **physical, network, operating system, application**. Humans (social engineering, phishing) matter too.

---

## 1. Program Threats

| Threat | What it is |
| :--- | :--- |
| Trojan horse | useful looking program that also does something hidden |
| Spyware | a trojan that collects information |
| Ransomware | encrypts data and asks for payment |
| Trap door (back door) | secret entry left in code |
| Logic bomb | code that triggers on a condition |
| Virus | code fragment that **attaches to a program or file** and spreads when it runs |
| Code injection | untrusted input becomes executed code or commands |

The **principle of least privilege** limits the damage any of these can do.

### Buffer overflow

Writing past the end of an array overwrites neighbouring memory, possibly a saved return address.

```c
/* not runnable: unsafe on purpose, shown to be recognised */
char name[8];
strcpy(name, input);      /* no length check */
```

The fix is to check the length:

```c
#include <stdio.h>

int main(void) {
    const char *input = "a-very-long-user-name";
    char name[8];
    int needed = snprintf(name, sizeof name, "%s", input);
    if (needed >= (int)sizeof name)
        printf("truncated: kept \"%s\", needed %d bytes\n", name, needed + 1);
    return 0;
}
```

Output:

```text
truncated: kept "a-very-", needed 22 bytes
```

**System defences:** non-executable stack and heap, address space layout randomisation, stack canaries, bounds checking languages.

---

## 2. System and Network Threats

| Threat | What it is | Defence |
| :--- | :--- | :--- |
| Worm | **self-replicating program** that spreads over a network by itself | patching, firewalls |
| Port scanning | probing for open services | close unused ports, monitoring |
| Denial of service (DoS, DDoS) | overload so that real users are refused | rate limiting, filtering, spare capacity |
| Sniffing | reading network traffic | encryption |
| Spoofing | pretending to be another host or user | authentication |
| Man in the middle | attacker relays and alters traffic | TLS with certificate checks |
| Replay | resending a captured message | nonces, timestamps |

### Virus against worm

| Point | Virus | Worm |
| :--- | :--- | :--- |
| Needs a host file | yes | no |
| Spreads | when infected content is run | by itself over the network |

---

## 3. Defences in Layers

- Authentication: passwords stored as **salted hashes**, multi-factor.
- Firewalls and intrusion detection.
- Antivirus and code signing.
- Updates, logging and backups.
- Sandboxing.

### Worked example: password strength

A password of length 8 from 26 lower case letters has $26^8 = 208{,}827{,}064{,}576$ values. With 62 letters and digits it is $62^8 = 218{,}340{,}105{,}584{,}896$, about 1,046 times more. Length helps even more than symbols.

### Worked example: classify an incident

| Incident | Type |
| :--- | :--- |
| A free game silently sends contacts away | Trojan horse |
| A server receives millions of requests and stops answering | DDoS |
| A program spreads to all machines on a LAN with no user action | worm |
| Code deletes files if a certain employee record disappears | logic bomb |

---

## Common Mistakes

- **Calling all malware a virus.**
- **"Encryption stops denial of service."** It does not.
- **Using `gets` or unchecked `strcpy`.**

---

## Exam notes

**Memorise**

- CIA triad.
- Virus, worm, trojan, trap door, logic bomb, DoS.

**Likely questions**

1. **Difference between a virus and a worm?**
   - A virus needs a host and user action. A worm spreads on its own.

2. **What is a buffer overflow?**
   - Writing beyond a buffer's end, which can change control flow.

3. **What is a trap door?**
   - A hidden way to bypass normal authentication.
