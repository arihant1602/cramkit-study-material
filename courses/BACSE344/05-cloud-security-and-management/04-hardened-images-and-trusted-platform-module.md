---
title: "Hardened Images and Trusted Platform Module"
summary: "Starting servers from locked down templates and anchoring trust in hardware."
---

# Hardened Images and Trusted Platform Module

## The idea in plain language

A new server should start secure, not be secured later. And to trust the software on a machine, something that software cannot fake has to check it.

## Hardened virtual server images

**Hardening** is the process of stripping unnecessary software from a system to limit potential vulnerabilities that attackers can exploit. A **hardened virtual server image** is a template for virtual service instance creation that has been subjected to this process.

Typical steps:

- Remove unneeded packages, services and programs.
- Close unnecessary ports.
- Disable default and unused accounts and root or guest login.
- Apply patches.
- Enforce key based access and least privilege.
- Enable logging and a host firewall.
- Check against a benchmark such as the CIS Benchmarks.
- Scan, sign and version the image; rebuild regularly.

```mermaid
flowchart LR
    B["Base image"] --> H["Harden and patch"] --> S["Scan and test"] --> G["Signed golden image"] --> I["Instances"]
```

For containers: a minimal base, run as non-root, no secrets in layers, read-only filesystem where possible.

## Trusted Platform Module

A **TPM** is a dedicated security chip (or firmware equivalent) that generates and protects cryptographic keys and records measurements of the software that boots.

| Function | Meaning |
|---|---|
| Secure key storage | Private keys never leave the chip in clear |
| Platform Configuration Registers (PCRs) | Hold a chain of hashes of boot components |
| Sealing | Data is released only if PCRs match expected values |
| Remote attestation | A signed quote of PCRs proves the boot state to another system |
| Random numbers | Hardware generator |

A PCR cannot be set directly. It can only be **extended**:

$$PCR_{new} = H(PCR_{old} \,\Vert\, H(\text{component}))$$

**Secure boot** (a UEFI feature) refuses to run unsigned code; **measured boot** records what ran in the TPM. Clouds offer virtual TPMs to VMs.

## Worked example: extending a PCR

```python
import hashlib

def extend(pcr, component):
    return hashlib.sha256(pcr + hashlib.sha256(component).digest()).digest()

def boot(parts):
    pcr = bytes(32)
    for p in parts:
        pcr = extend(pcr, p)
    return pcr.hex()[:16]

print(boot([b"firmware-v1", b"bootloader-v1", b"kernel-v1"]))
print(boot([b"firmware-v1", b"bootloader-v1", b"kernel-EVIL"]))
print(boot([b"bootloader-v1", b"firmware-v1", b"kernel-v1"]))
```

Output:

```text
64daa026940d0671
fcb62e2a72a6c2d7
96947f3f9e3f9d05
```

The first is the good boot. A tampered kernel gives a different value, and so does the same components in another order. An attestation server that expects the first value rejects the others.

## Worked example: attack surface

A default image runs 14 listening services; the web server needs 2 (HTTPS and SSH from an admin network). Hardening removes 12, so about 86% of the listening services, each a possible entry point, disappear.

## Where the two fit together

A provider builds a hardened image, signs it and boots it on a host with a TPM. Measured boot records the host software, attestation confirms the host is in the expected state, and only then are keys released to start workloads. Hardening reduces what can be attacked; the TPM shows whether something changed.

## Common mistakes

- Treating hardening as one-off. Images age as new flaws appear.
- Saying a TPM encrypts the whole disk by itself. It protects the key that disk encryption uses.
- Saying a TPM prevents tampering. It detects and records it.

## Exam notes

**Memorise**

- [ ] Hardening: remove the unnecessary; template for instances
- [ ] TPM: keys, PCR extend, attestation

**Likely questions**

1. **Why use a hardened image?**
   Every instance starts with a reduced attack surface and consistent settings.
2. **What is remote attestation?**
   Proving the platform's software state using a TPM signed quote.
