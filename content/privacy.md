# Privacy policy

ZePhone is published by Zenoova. This policy describes what the ZePhone application and this website do with your information. The short version: your calls go straight between you and the SIP server you chose, and we do not run a server that sees them. The only things that reach us are optional crash reports and anonymous usage statistics, and you can turn them off.

## What stays on your device

ZePhone stores the following in the application's private storage on your device. None of it is sent to Zenoova.

- **Your SIP accounts:** server, port, transport, username. Passwords are kept in the system keychain (macOS, iOS) or in the application's private, encrypted-by-the-system storage (Android), never in clear text.
- **Call history:** numbers or addresses, direction, time, duration, result.
- **Contacts** you add in ZePhone, favourites and groups.
- **Call recordings**, if automatic recording is on (it is on by default and can be turned off in Settings → Audio). Files stay on your device. Depending on where you and the other person are, recording a call may require their consent: informing them is your responsibility.
- **Settings**, such as shortcuts, audio devices and theme.

Deleting the application removes this data from your device.

## Where your calls go

ZePhone connects to the SIP server you configure (your employer's PBX or your provider). Signalling and audio travel directly between your device and that server, and between that server and the other party. Whether they are encrypted depends on the transport (TLS) and media encryption (SRTP) your server supports. Your server operator, not Zenoova, has access to the call information they process. Server certificates are always verified.

## Permissions

- **Microphone:** to talk during calls and, if you use it, to test your audio devices. Audio is never captured outside a call or an audio test that you start.
- **Contacts (optional):** only if you add your device's contacts as a directory source. They are read on the device, are read-only and are not uploaded.
- **Notifications:** to show incoming and missed calls.
- **Bluetooth (Android):** to use a Bluetooth headset.
- **Local network:** the app listens on local ports so that it can receive calls, as any softphone does.

## Company directories

If you connect an LDAP or Active Directory server, or Microsoft 365, ZePhone reads the people and numbers you are allowed to see and caches them on your device. The connection is made from your device to your organization's service; nothing passes through Zenoova. You can remove a source at any time, which deletes its cache.

## What is sent to Zenoova's service providers

Two optional features exist. Both are on by default. Nothing is sent before a notice at first launch, and you can turn each one off at any time in Settings → General → Diagnostics.

### Crash reports (Sentry)

When ZePhone crashes or the interface hits an unexpected error, it sends the error message and the place in the code where it happened, the ZePhone version, the operating system and its architecture, and a random installation identifier. A crash report is written locally and sent at the next start. Turning crash reports off deletes anything waiting. Provider: Sentry (Functional Software, Inc.).

### Usage statistics (Google Analytics)

Only these four events are sent, with the ZePhone version, the operating system and the random identifier:

| Event | When |
|---|---|
| `app_open` | ZePhone starts |
| `account_added` | A SIP account is created (with its transport: UDP, TCP or TLS) |
| `call_outgoing` | A call is placed (no number, no address) |
| `call_incoming` | A call arrives (no number, no address) |

The provider, Google, receives the IP address of the request as any server does, and may derive an approximate location from it; ZePhone adds nothing to it. This data is not used for advertising and is not combined with data from other apps.

### What is never sent

Phone numbers, SIP addresses, display names, e-mail addresses, passwords, tokens, the content of calls, recordings, contacts, the call history and directory data. Everything that leaves the device passes through a scrubbing step first.

### The random identifier

A random number created on first use that tells installations apart (for example, how many people are affected by a crash). It is linked to no account and no person. Reset in the Diagnostics settings replaces it.

## This website

This website sets no cookies and has no analytics or advertising trackers. It is hosted on GitHub Pages: like any web host, GitHub receives the IP address and the technical details of each request. To show the star count, the releases, the changelog and the list of Zenoova projects, your browser also asks GitHub for them, and keeps some of the answers in the tab for a few minutes. The download links lead to GitHub, to the stores and to package repositories, which have their own policies.

## What we do not do

- We do not sell personal information.
- We do not show advertising and we do not use advertising identifiers.
- We do not require an account with Zenoova.
- We do not receive your calls, recordings, contacts or history.

## Children

ZePhone is a general-purpose communication tool and is not directed to children under 13.

## Your choices and rights

You can turn crash reports and statistics off and reset the identifier in the app. Because we cannot link the identifier to a person, we usually cannot look up data about you; if you believe we hold personal information about you, or want to exercise a right you have under the law that applies to you (such as access or deletion), write to us and we will answer.

## Changes

If this policy changes we will update the date above, and tell you in the application when the change affects what is collected.

## Contact

Zenoova · [kellis@zenoova.com](mailto:kellis@zenoova.com)
