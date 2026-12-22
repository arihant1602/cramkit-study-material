---
title: "Protection Domains, Access Matrix and Capability Based Systems"
summary: "Least privilege, domains as sets of access rights, the access matrix with copy, owner and control rights, access lists, capability lists and capability systems."
---

# Protection Domains, Access Matrix and Capability Based Systems

**Protection** ensures each process uses only the resources it is allowed to, in the allowed ways.

**Principle of least privilege:** give only the rights needed for the job. The **need to know** rule is the same idea applied at each moment.

---

## 1. Domains

A **domain** is a set of **access rights**, written as (object, {operations}). A process runs in a domain.

- A domain may be a user, a process or a procedure.
- Association may be **static** (fixed for the life of the process) or **dynamic** (it can switch).
- UNIX: the domain is tied to the user ID. The **setuid bit** switches domain when a program runs.
- Hardware rings: kernel and user mode form two domains.

---

## 2. Access Matrix

Rows are domains, columns are objects.

| Domain | F1 | F2 | F3 | Printer | D1 | D2 |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| D1 | read | | read | | | switch |
| D2 | | | | print | | |
| D3 | | read | execute | | | |
| D4 | read, write | | read, write | | switch | |

Domains also appear as objects, so **switch** is just another right: D1 may switch to D2.

### Special rights

| Right | Meaning |
| :--- | :--- |
| copy (`read*`) | may copy the right to another domain **in the same column** |
| owner | may add or remove any right in that column |
| control | a domain may remove rights in another domain's **row** |

### Worked example

D2 has `read*` on F2. D2 may grant `read` on F2 to D3. It may not grant `write` it does not have. If D1 **owns** F1, it may give any domain any right on F1.

---

## 3. Implementations

| Method | Stored as | Fast check of | Weakness |
| :--- | :--- | :--- | :--- |
| Global table | triples (domain, object, rights) | simple | too large |
| **Access control list** | per object: list of (domain, rights) | who can use this object | searching a long list |
| **Capability list** | per domain: list of (object, rights) | what this process can do | revocation is hard |
| Lock and key | objects have locks, domains have keys | bit patterns | key management |

### Worked example: same matrix two ways

**Access lists (columns)**

| Object | List |
| :--- | :--- |
| F1 | D1: read. D4: read, write |
| F2 | D3: read |
| Printer | D2: print |

**Capability lists (rows)**

| Domain | List |
| :--- | :--- |
| D1 | (F1, read), (F3, read), (D2, switch) |
| D3 | (F2, read), (F3, execute) |

---

## 4. Capability Based Systems

A **capability** is an unforgeable token naming an object with rights. Holding it is permission. The process cannot edit it: it is kept by the kernel or protected by hardware tags or cryptography.

| System | Note |
| :--- | :--- |
| Hydra | research system with user definable rights |
| Cambridge CAP | hardware and software capabilities |
| seL4 | modern microkernel built on capabilities |
| Linux capabilities | splits root powers into units such as binding low ports. These are privileges, not object capabilities |

A UNIX **file descriptor** behaves much like a capability: once `open` has checked permission, holding the descriptor allows the operations of that mode.

**Revocation** in capability systems: reacquisition, back pointers, indirection through a table, or keys.

### Worked example: UNIX permission check

File owned by `ann`, group `staff`, mode `640`.

| User | Class | Read | Write |
| :--- | :--- | :---: | :---: |
| ann | owner | yes | yes |
| bob in staff | group | yes | no |
| eve | others | no | no |

---

## Common Mistakes

- **Swapping ACL and capability list.** ACL belongs to the object, capability list to the domain.
- **"Protection is security."** Protection is the internal mechanism.
- **Forgetting copy rights apply within a column.**

---

## Exam notes

**Memorise**

- Matrix, copy, owner, control, switch.
- ACL is by column, capability is by row.

**Likely questions**

1. **What is a protection domain?**
   - A set of object and rights pairs.

2. **Why is revocation easy with ACLs?**
   - Just edit the object's list.

3. **What is least privilege?**
   - Only the rights needed, only as long as needed.
