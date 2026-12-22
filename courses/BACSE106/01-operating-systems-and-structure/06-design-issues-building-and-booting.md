---
title: "OS Design Issues, Building and Booting"
summary: "Design goals and trade-offs, how an operating system is configured and built, the boot sequence from power on to login, and a small bootloader."
---

# OS Design Issues, Building and Booting

Designing an OS has no single correct answer. The choices depend on the hardware and on what the system is for.

---

## 1. Design Goals

| User goals | System goals |
| :--- | :--- |
| Convenient, easy to learn | Easy to design, implement and maintain |
| Reliable and safe | Flexible |
| Fast | Error free and efficient |

## 2. Design Issues

| Issue | Question | Typical tension |
| :--- | :--- | :--- |
| Efficiency | How little overhead? | against protection checks |
| Robustness | How are faults contained? | against speed |
| Flexibility | Can policies change? | against simplicity |
| Portability | How much code depends on the CPU? | against using special hardware features |
| Compatibility | Will old programs run? | against a clean design |
| Security | Who may do what? | against convenience |
| Scalability | Does it work on 1 core and on 128? | lock design gets complex |

Two principles help:

- **Separate policy from mechanism.**
- **Least privilege:** give each part only the rights it needs.

**Implementation language:** early systems used assembly. Today most kernels are mostly C (some C++ or Rust), with small assembly parts for booting, context switching and interrupt entry. Higher level code is easier to port and maintain.

### Worked example: matching design to use

| System | Most important | Likely decision |
| :--- | :--- | :--- |
| Pacemaker | Reliability, timing | Tiny real-time kernel, no virtual memory |
| Phone | Battery, security | Sandboxed apps, aggressive sleeping |
| Database server | Throughput | Large pages, many cores, tuned I/O scheduler |

---

## 3. Building an Operating System

**System generation** produces a kernel for a given machine.

1. Get or write the source.
2. **Configure** it for the hardware (CPU, devices, file systems, schedulers).
3. **Compile** the kernel and modules.
4. **Install** kernel, modules and bootloader entry.
5. **Boot** the new system.

For Linux the usual steps are below. They are for study: they change the system and are not run here.

```bash
# not runnable here: kernel build outline
make menuconfig            # choose options, writes .config
make -j"$(nproc)"          # compile kernel image and modules
sudo make modules_install  # copy modules to /lib/modules
sudo make install          # copy kernel image, update boot entry
```

| Approach | Meaning | Trade-off |
| :--- | :--- | :--- |
| Compiled for one machine | Only needed code built in | Small and fast, not portable |
| Modular | Drivers loaded at run time | Flexible, general purpose |
| Precompiled generic | Vendor builds once for many machines | Convenient, larger |

---

## 4. Booting

**Booting** is loading the kernel into memory and starting it.

```mermaid
flowchart TB
    P["Power on"] --> F["Firmware in ROM or flash: BIOS or UEFI"]
    F --> T["POST: test and initialise hardware"]
    T --> D["Find boot device"]
    D --> B["Bootloader, for example GRUB"]
    B --> K["Load kernel and initial RAM file system"]
    K --> I["Kernel initialises memory, drivers, scheduler"]
    I --> N["First user process: init or systemd"]
    N --> L["Services and login screen"]
```

| Point | Legacy BIOS | UEFI |
| :--- | :--- | :--- |
| What is loaded first | 512 byte boot sector (MBR) at address `0x7C00` | An EFI program file from the EFI System Partition |
| CPU mode at hand-over | 16 bit real mode | 32 or 64 bit mode |
| Partition table | MBR | GPT |
| Secure Boot | No | Yes |

**Why a chain of stages?** The first code must be tiny, so it loads something bigger, which understands file systems and can load the kernel. The **initial RAM file system** carries drivers needed to reach the real root file system.

---

## 5. A Minimal Bootloader (Explanatory)

A BIOS boot sector is exactly 512 bytes and ends with the signature bytes `0x55 0xAA`. This one prints a message and halts.

```asm
; boot.asm: 16 bit BIOS boot sector
org 0x7c00              ; BIOS loads the sector here
bits 16

start:
    xor ax, ax
    mov ds, ax          ; data segment = 0 so labels resolve
    mov si, msg
.next:
    lodsb               ; AL = next byte, SI = SI + 1
    test al, al
    jz .halt            ; zero byte ends the string
    mov ah, 0x0e        ; BIOS teletype output
    int 0x10
    jmp .next
.halt:
    cli
    hlt
    jmp .halt

msg db "Booting...", 0

times 510 - ($ - $$) db 0   ; pad to 510 bytes
dw 0xaa55                   ; boot signature
```

`nasm -f bin boot.asm -o boot.bin` produces a 512 byte image whose last two bytes are `55 aa`. Try it only in an emulator such as QEMU (`qemu-system-x86_64 -drive format=raw,file=boot.bin`). Never write it to a real disk.

| Line | Why it is there |
| :--- | :--- |
| `org 0x7c00` | Addresses of labels must match the load address |
| `int 0x10` | BIOS video service, usable before any OS exists |
| `times ... db 0` | The sector must be exactly 512 bytes |
| `dw 0xaa55` | Stored little endian as `55 AA` |

### Worked example: padding arithmetic

If the code and string occupy 34 bytes, the padding is $510 - 34 = 476$ zero bytes. With the 2 byte signature the total is $34 + 476 + 2 = 512$.

---

## Common Mistakes

- **"The BIOS is the bootloader."** The firmware finds and starts the bootloader.
- **"The kernel is stored in ROM on a PC."** Only the firmware is. The kernel comes from disk.
- **Writing the signature as `dw 0x55aa`.** That stores the bytes in the wrong order.
- **Thinking `init` is part of the kernel.** It is the first user process (PID 1).

---

## Exam notes

**Memorise**

- Boot order: firmware, POST, bootloader, kernel, init, services.
- Boot sector: 512 bytes, signature `55 AA`, loaded at `0x7C00`.
- Build order: configure, compile, install, boot.

**Likely questions**

1. **What is a bootstrap program?**
   - The small program that initialises hardware and loads the kernel.

2. **Why is booting done in stages?**
   - The first stage is very small, and each stage loads a more capable one.

3. **List three OS design issues.**
   - Efficiency, reliability, portability (also security, flexibility, compatibility).

4. **BIOS against UEFI?**
   - BIOS loads a 512 byte sector in real mode. UEFI loads an EFI file, uses GPT and supports Secure Boot.
