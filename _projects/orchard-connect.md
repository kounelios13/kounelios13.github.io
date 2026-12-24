---
title: "Orchard: remote sessions that survive a locked phone"
description: "A merged fix for an open-source music player. Controlling another device from Android no longer stalls when the screen turns off."
icon: /images/projects/orchard-connect.svg
role: "Contributor. Orchard is built and maintained by SFG545."
platform: "Android"
tech: [Kotlin, Media3]
github: "https://github.com/SFG5453/Orchard"
links:
  - label: "Pull request #305"
    url: "https://github.com/SFG5453/Orchard/pull/305"
featured: false
order: 7
---

[Orchard](https://sfg545.dev/orchard) plays YouTube Music and Apple Music libraries on Windows, Linux and Android. Its Connect feature lets a phone control playback on another device.

With the screen locked, Android could put the phone's processor and Wi-Fi to sleep, because no audio was playing on the phone itself. The session then stalled or dropped.

## The change

- Hold a wake lock and a Wi-Fi lock, but only while the remote device is playing or loading.
- Reconnect after an unexpected drop.
- Stay disconnected when the user chose to disconnect or switched device.

It came to 53 added lines across three files, merged in December 2026.
