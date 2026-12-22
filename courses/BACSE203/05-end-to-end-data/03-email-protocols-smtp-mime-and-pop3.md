---
title: "Email Protocols: SMTP, MIME and POP3"
summary: "How email travels from sender to reader, with full SMTP and POP3 dialogues, message format, MIME headers and worked Base64 encoding."
---

# Email Protocols: SMTP, MIME and POP3

Email uses separate tools for separate jobs: one protocol to **send** (SMTP), one format to **carry rich content** (MIME) and another protocol to **fetch** mail (POP3 or IMAP).

---

## 1. Architecture

| Component | Role |
| --- | --- |
| **User Agent (UA)** | Program used to write and read mail |
| **Mail Submission Agent (MSA)** | Accepts outgoing mail from the UA |
| **Message Transfer Agent (MTA)** | Relays mail between servers |
| **Mail Delivery Agent (MDA)** | Places mail in the recipient's mailbox |
| **Mail access server** | Lets the UA read the mailbox with POP3 or IMAP |

```mermaid
flowchart LR
    A["Sender UA"] -->|"SMTP submission"| S["Sender mail server"]
    S -->|"SMTP relay"| R["Recipient mail server"]
    R --> M["Mailbox"]
    M -->|"POP3 or IMAP"| B["Recipient UA"]
```

- SMTP **pushes** mail; POP3 and IMAP **pull** it.
- The sender's server finds the recipient's server with a DNS **MX** lookup.
- If the destination is down, the server queues the message and retries.

| Port | Use |
| --- | --- |
| 25 | SMTP server-to-server relay |
| 587 | Message submission, upgraded with `STARTTLS` |
| 465 | Submission over implicit TLS |
| 110 / 995 | POP3 / POP3 over TLS |
| 143 / 993 | IMAP / IMAP over TLS |

---

## 2. Message Format (RFC 5322)

A message is a **header**, a blank line, then a **body**.

```text
From: Alice <alice@example.com>
To: Bob <bob@example.org>
Date: Tue, 22 Dec 2026 10:00:00 +0530
Subject: Meeting

Bob, the meeting is at 3 pm.
```

The **envelope** is different from the header. It is given by the SMTP commands `MAIL FROM` and `RCPT TO` and controls delivery. A Bcc recipient appears in the envelope but not in the delivered header.

RFC 5322 is the current successor of RFC 822.

---

## 3. SMTP (RFC 5321)

**Simple Mail Transfer Protocol** is a text protocol over TCP. The client sends commands; the server answers with a three-digit code.

### 3.1 Full dialogue

`C:` is the client and `S:` is the server.

```text
S: 220 mail.example.org ESMTP ready
C: EHLO mail.example.com
S: 250-mail.example.org
S: 250-SIZE 35882577
S: 250 8BITMIME
C: MAIL FROM:<alice@example.com>
S: 250 OK
C: RCPT TO:<bob@example.org>
S: 250 OK
C: RCPT TO:<carol@example.org>
S: 550 No such user here
C: DATA
S: 354 Start mail input; end with <CRLF>.<CRLF>
C: From: Alice <alice@example.com>
C: To: Bob <bob@example.org>
C: Subject: Meeting
C:
C: Bob, the meeting is at 3 pm.
C: .
S: 250 OK: queued
C: QUIT
S: 221 mail.example.org closing connection
```

- The message still goes to Bob even though Carol was rejected.
- A line containing only `.` ends the data.
- **Dot stuffing:** if a body line starts with a dot, the client adds another dot and the receiver removes it.

### 3.2 Commands

| Command | Meaning |
| --- | --- |
| `HELO` / `EHLO` | Identify the client; `EHLO` also asks for extensions |
| `MAIL FROM` | Start a transaction and give the return path |
| `RCPT TO` | One recipient; repeated for each |
| `DATA` | Send header and body |
| `RSET` | Abort the current transaction |
| `VRFY` | Check an address (often disabled) |
| `NOOP` | Do nothing |
| `QUIT` | Close the session |
| `STARTTLS` | Upgrade to TLS (RFC 3207) |
| `AUTH` | Authenticate the user (RFC 4954) |

### 3.3 Reply codes

| Class | Meaning | Examples |
| --- | --- | --- |
| 2xx | Success | 220 ready, 221 closing, 250 OK, 251 will forward |
| 3xx | More input needed | 354 start mail input |
| 4xx | Temporary failure, retry later | 421 service unavailable, 450 mailbox busy, 452 insufficient storage |
| 5xx | Permanent failure | 500 syntax error, 550 mailbox unavailable, 554 transaction failed |

### 3.4 Limitations

- Original SMTP carries only 7-bit ASCII with limited line length.
- No built-in sender authentication, which makes spoofing easy. **SPF**, **DKIM** and **DMARC** add checks using DNS records.
- It cannot retrieve mail from a mailbox.

---

## 4. MIME (RFC 2045 to 2049)

**Multipurpose Internet Mail Extensions** let email carry non-English text, images and attachments while remaining compatible with text-only mail transport. MIME does not replace SMTP.

### 4.1 Headers

| Header | Purpose |
| --- | --- |
| `MIME-Version` | Always `1.0` |
| `Content-Type` | Type and subtype of the data |
| `Content-Transfer-Encoding` | How the body is encoded for transport |
| `Content-Disposition` | Inline or attachment, with filename (RFC 2183) |
| `Content-ID` | Unique identifier of a part |
| `Content-Description` | Human-readable description |

Common types: `text/plain`, `text/html`, `image/jpeg`, `audio/mpeg`, `video/mp4`, `application/pdf`, `multipart/mixed`, `multipart/alternative`, `message/rfc822`.

| Encoding | Use |
| --- | --- |
| `7bit` | Plain ASCII, no change |
| `8bit` / `binary` | Needs transport support |
| `quoted-printable` | Mostly ASCII text; other bytes written as `=XX` |
| `base64` | Arbitrary binary data |

### 4.2 Multipart example

```text
MIME-Version: 1.0
Content-Type: multipart/mixed; boundary="XYZ123"

--XYZ123
Content-Type: text/plain; charset="utf-8"
Content-Transfer-Encoding: 7bit

The note is attached.
--XYZ123
Content-Type: application/octet-stream
Content-Disposition: attachment; filename="word.bin"
Content-Transfer-Encoding: base64

TmV0d29yaw==
--XYZ123--
```

Each part starts with `--` followed by the boundary. The final boundary also ends with `--`.

---

## 5. Base64

Take 3 bytes (24 bits), split into four 6-bit groups, and map each value to a character.

| Value | 0 to 25 | 26 to 51 | 52 to 61 | 62 | 63 |
| --- | --- | --- | --- | --- | --- |
| Character | `A` to `Z` | `a` to `z` | `0` to `9` | `+` | `/` |

### 5.1 Encoding "Man"

| Character | M | a | n |
| --- | --- | --- | --- |
| ASCII | 77 | 97 | 110 |
| Bits | `01001101` | `01100001` | `01101110` |

Regrouped: `010011` `010110` `000101` `101110`, giving 19, 22, 5, 46, which is **`TWFu`**.

### 5.2 Padding

| Leftover input bytes | Characters produced | Padding |
| --- | --- | --- |
| 0 | None extra | None |
| 1 | 2 | `==` |
| 2 | 3 | `=` |

- `Ma`: 16 bits plus two zero bits give 19, 22, 4, so the output is **`TWE=`**.
- `M`: 8 bits plus four zero bits give 19, 16, so the output is **`TQ==`**.

### 5.3 A longer example: "Network"

The 7 bytes form two full groups and one leftover byte.

| 6-bit group | `010011` | `100110` | `010101` | `110100` | `011101` |
| --- | --- | --- | --- | --- | --- |
| Value | 19 | 38 | 21 | 52 | 29 |
| Character | T | m | V | 0 | d |

| 6-bit group | `110110` | `111101` | `110010` | `011010` | `110000` |
| --- | --- | --- | --- | --- | --- |
| Value | 54 | 61 | 50 | 26 | 48 |
| Character | 2 | 9 | y | a | w |

The last group was filled with zero bits, and two `=` are appended: **`TmV0d29yaw==`**.

### 5.4 Size overhead

$$\text{Output characters} = 4 \left\lceil \frac{n}{3} \right\rceil$$

For a 30000-byte file the output is 40000 characters. MIME limits encoded lines to 76 characters, giving 527 lines and 1054 extra bytes of CRLF, for 41054 bytes in total, about 36.8% larger.

> [!IMPORTANT]
> Base64 is an **encoding**, not encryption. Anyone can decode it.

---

## 6. POP3 (RFC 1939)

**Post Office Protocol version 3** downloads mail from a server mailbox over TCP port 110.

### 6.1 States

```mermaid
stateDiagram-v2
    [*] --> Authorization
    Authorization --> Transaction: "USER and PASS accepted"
    Transaction --> Update: "QUIT"
    Update --> [*]
```

### 6.2 Full session

```text
S: +OK POP3 server ready
C: USER bob
S: +OK
C: PASS secret
S: +OK maildrop has 2 messages (320 octets)
C: STAT
S: +OK 2 320
C: LIST
S: +OK 2 messages (320 octets)
S: 1 120
S: 2 200
S: .
C: UIDL
S: +OK
S: 1 whqtswO00WBw418f9t5JxYwZ
S: 2 QhdPYR00WBw1Ph7x7
S: .
C: RETR 1
S: +OK 120 octets
S: (lines of message 1)
S: .
C: DELE 1
S: +OK message 1 deleted
C: QUIT
S: +OK POP3 server signing off (1 message left)
```

- Replies are `+OK` or `-ERR`, not numeric codes.
- `DELE` only **marks** a message. Removal happens in the Update state after `QUIT`.
- `RSET` unmarks deleted messages. If the connection drops before `QUIT`, nothing is deleted.
- `TOP n k` fetches the header and first `k` lines.

### 6.3 POP3 and IMAP

| Aspect | POP3 | IMAP (RFC 9051) |
| --- | --- | --- |
| Model | Download, often then delete | Mail stays on the server |
| Multiple devices | Poor synchronisation | Synchronised |
| Server folders and flags | No | Yes |
| Partial download | Limited (`TOP`) | Individual MIME parts |
| Offline reading | Natural | Needs local cache |
| Complexity | Simple | Richer |

---

## 7. Common Mistakes

- **Using SMTP to read mail.** Readers use POP3 or IMAP.
- **Confusing envelope and header.** Delivery follows `RCPT TO`, not the `To:` line.
- **Saying MIME is a transfer protocol.** It is a message format.
- **Padding `=` for every message.** Padding appears only when the length is not a multiple of 3.
- **Thinking `DELE` removes mail at once.** It takes effect at `QUIT`.

---

## 8. Exam Notes

### Checklist

- [ ] UA, MTA, MDA, MX lookup, push versus pull
- [ ] SMTP command order and codes 220, 250, 354, 221, 550
- [ ] MIME headers, content types, multipart boundary
- [ ] Base64 steps, padding and about 33% growth before line breaks
- [ ] POP3 three states and commands

### Likely Questions and Short Answers

1. **Why is MIME needed?**
   SMTP was designed for 7-bit ASCII. MIME labels content and encodes binary data as safe text.

2. **Encode "Hi!" followed by a newline in Base64.**
   The 4 bytes give `SGkhCg==`.

3. **Differentiate SMTP and POP3.**
   SMTP pushes mail between senders and servers on port 25 or 587; POP3 lets a user pull mail from a mailbox on port 110.

4. **What does `354` mean?**
   The server is ready for the message; end it with a line containing only a dot.

5. **When is a POP3 message actually deleted?**
   In the Update state, after `QUIT`.
