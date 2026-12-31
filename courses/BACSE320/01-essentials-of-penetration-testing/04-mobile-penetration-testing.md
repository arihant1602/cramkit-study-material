---
title: "Mobile Penetration Testing"
summary: "The mobile attack surface, OWASP Mobile Top 10, static and dynamic analysis, and how to defend an app."
---

# Mobile Penetration Testing

## The idea in plain language

A mobile app runs on a device the attacker may fully control. So anything inside the app (code, stored files, hidden keys, checks) can be read or changed. Testing looks at the app, what it stores, what it sends, and the server it talks to.

## Attack surface

| Area | Questions |
|---|---|
| App package (APK or IPA) | Are secrets or debug features inside? |
| Local storage | Are tokens or personal data stored in plain text? |
| Network | Is all traffic on TLS with correct certificate checks? |
| Platform interaction | Are exported components, deep links or WebViews exposed? |
| Backend API | Does the server check authorisation itself? |

## OWASP Mobile Top 10 (2024)

| ID | Risk |
|---|---|
| M1 | Improper credential usage |
| M2 | Inadequate supply chain security |
| M3 | Insecure authentication and authorisation |
| M4 | Insufficient input and output validation |
| M5 | Insecure communication |
| M6 | Inadequate privacy controls |
| M7 | Insufficient binary protections |
| M8 | Security misconfiguration |
| M9 | Insecure data storage |
| M10 | Insufficient cryptography |

The OWASP **MASVS** states the requirements and the **MASTG** describes how to test them.

## Android and iOS

| Point | Android | iOS |
|---|---|---|
| Package | APK or app bundle | IPA |
| Isolation | Each app runs as its own Linux user | Sandbox containers |
| Secure key storage | Android Keystore | Keychain and Secure Enclave |
| Test access | Emulator, developer options, adb | Usually needs a test device and special setup |

## Testing approach

1. **Get authorisation** for the app and its backend; use a test build.
2. **Static analysis**: inspect the package without running it. Decompile with `jadx`, read `AndroidManifest.xml`, search for keys and URLs. MobSF automates much of this.
3. **Dynamic analysis**: run the app on an emulator, use it, then inspect files and logs.
4. **Traffic analysis**: route the emulator through an intercepting proxy such as ZAP or Burp with the proxy certificate installed on the test device.
5. **API testing**: change identifiers and roles in requests and see whether the server refuses.

```bash
adb devices                                  # list your emulator
adb shell pm list packages | grep demo       # find your test app
adb logcat | grep -i token                   # does the app log secrets?
jadx -d out demo-app.apk                     # decompile your own build
```

## Worked example: review of a demo app

| Observation | Why it matters | Fix |
|---|---|---|
| `android:debuggable="true"` in release build | Anyone can attach a debugger | Disable for release builds |
| API key in a string resource | Readable by anyone who downloads the app | Keep secrets on the server; restrict the key |
| Session token in SharedPreferences as plain text | Readable on a rooted or backed up device | Encrypt with a Keystore-protected key |
| Activity `AdminActivity` exported | Other apps can start it directly | Set `android:exported="false"` or require a permission |
| `GET /api/marks?student=1002` returns another student's marks | Server trusts the client | Check ownership on the server for every request |

The last row is the most serious: it works without touching the phone at all.

## Detection and defence

**Defence**

- Enforce every authorisation decision on the server.
- Never embed long-lived secrets in the app.
- Use TLS, do not disable certificate validation, consider certificate pinning with a rotation plan.
- Store sensitive values with the platform keystore; keep them out of logs, backups, screenshots and clipboard.
- Validate deep link and intent input.
- Obfuscation raises effort but is not a security boundary.

**Detection**

- Server logs: one account requesting many different record IDs, impossible travel, unknown app versions.
- Platform attestation (Play Integrity, App Attest) helps spot modified apps or emulators.
- Alert on repeated failed logins and token reuse from two places.

> [!WARNING]
> Platform defaults change between Android and iOS versions (for example cleartext traffic and user-installed certificate trust). Check the documentation for the version you test.

## Common mistakes

- Testing only the screens and ignoring the API.
- Believing root detection or obfuscation makes stored secrets safe.
- Testing a production app store build of someone else's app without permission.
- Leaving the proxy certificate installed on a personal phone.

## Exam notes

**Memorise**

- [ ] Static versus dynamic analysis
- [ ] Five or more OWASP mobile risks
- [ ] Server side authorisation is the key defence

**Likely questions**

1. **Why should an API key not be stored in the app?**
   The package can be decompiled, so the key is effectively public.
2. **What is static analysis of an APK?**
   Examining the decompiled code, manifest and resources without running the app.
3. **What does an exported activity risk?**
   Another app can launch it and skip the intended flow.
4. **Why use an intercepting proxy?**
   To see and alter the app's requests and test what the server accepts.
