---
title: "Access Control"
summary: "Identification, authentication and authorisation, the access control models, Bell-LaPadula and Biba, and testing for broken access control."
---

# Access Control

## The idea in plain language

Access control answers: **who are you, can you prove it, what are you allowed to do, and can we check what you did?** Most serious web flaws are a failure in the third question.

## The four steps (IAAA)

| Step | Question | Example |
|---|---|---|
| Identification | Who do you claim to be? | Username |
| Authentication | Prove it | Password, OTP, fingerprint |
| Authorisation | What may you do? | Read own marks only |
| Accountability | What did you do? | Audit log |

**Authentication factors**: something you know, have, are. Multi-factor authentication needs two **different** factors; a password plus a security question is not MFA.

## Access control models

| Model | Who decides | Example | Note |
|---|---|---|---|
| **DAC** (discretionary) | The owner of the object | Unix file permissions, sharing a document | Flexible, malware run by the owner inherits rights |
| **MAC** (mandatory) | A central policy on labels | Military classification, SELinux | Users cannot override |
| **RBAC** (role based) | Permissions attach to roles | Student, faculty, admin | Easy to manage |
| **ABAC** (attribute based) | Rules over attributes of user, object, context | "Faculty may edit marks of own course before the deadline" | Fine grained, complex |
| **Rule based** | Global rules | Firewall rules | Applies to all |

### Representations

An **access control matrix** has subjects as rows and objects as columns. Stored by column it is an **access control list** (per object); stored by row it is a **capability list** (per subject).

| Subject / object | marks.db | notes.txt |
|---|---|---|
| Faculty | read, write | read |
| Student | read (own) | read, write |

## Bell-LaPadula and Biba

| Model | Protects | Simple rule | Star rule |
|---|---|---|---|
| Bell-LaPadula | Confidentiality | No read up | No write down |
| Biba | Integrity | No read down | No write up |

Levels for Bell-LaPadula: unclassified < confidential < secret < top secret. A **secret** user may read confidential and secret, but may write only to secret or higher.

## Principles

- **Least privilege**: the minimum rights needed, for the minimum time.
- **Separation of duties**: no single person completes a sensitive action alone.
- **Default deny**: anything not explicitly allowed is refused.
- **Complete mediation**: check every request, not just the first.

## Worked example: Unix permissions

`-rwxr-x---` on a file owned by user `asha`, group `lab`.

| Class | Bits | Octal |
|---|---|---|
| Owner | rwx | $4+2+1 = 7$ |
| Group | r-x | $4+0+1 = 5$ |
| Others | --- | 0 |

So the mode is 750. A member of `lab` may read and execute but not modify.

## Broken access control

| Flaw | What happens |
|---|---|
| Insecure direct object reference | Changing `id=101` to `id=102` shows another user's record |
| Missing function level check | A normal user opens `/admin/delete` directly |
| Privilege escalation, horizontal | Act as another user at the same level |
| Privilege escalation, vertical | Gain administrator rights |

### Vulnerable and fixed

```python
MARKS = {101: {"owner": "asha", "score": 78}, 102: {"owner": "ravi", "score": 91}}

def get_marks_vulnerable(user, record_id):
    return MARKS.get(record_id)                 # trusts the id from the client

def get_marks_fixed(user, record_id):
    record = MARKS.get(record_id)
    if record is None or record["owner"] != user:
        return None                             # default deny
    return record

print(get_marks_vulnerable("asha", 102))
print(get_marks_fixed("asha", 102))
print(get_marks_fixed("asha", 101))
```

Output:

```text
{'owner': 'ravi', 'score': 91}
None
{'owner': 'asha', 'score': 78}
```

## Detection and defence

**Detection**

- Test with two accounts: replay account A's requests using account B's session and see what is allowed.
- Logs showing many denied requests or sequential ID access by one user.
- Alerts on role changes and on new administrator accounts.

**Defence**

- Enforce checks on the server, in one shared place, default deny.
- Check ownership as well as role.
- Random identifiers make guessing harder but **do not replace** the check.
- Review accounts and rights regularly; remove leavers.

## Common mistakes

- Hiding a button and calling it access control.
- Mixing authentication with authorisation.
- Reversing Bell-LaPadula and Biba.
- Giving a service account administrator rights "to make it work".

## Exam notes

**Memorise**

- [ ] IAAA; three factors
- [ ] DAC, MAC, RBAC, ABAC
- [ ] No read up, no write down (BLP); the reverse for Biba

**Likely questions**

1. **Which model lets the file owner grant access?**
   DAC.
2. **What is the star property of Bell-LaPadula?**
   A subject may not write to a lower classification level.
3. **What is IDOR?**
   Access to another user's object by changing its identifier, because ownership is not checked.
4. **ACL versus capability list?**
   An ACL is stored with the object and lists subjects; a capability list is stored with the subject and lists objects.
