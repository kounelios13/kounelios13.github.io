---
layout: post
title: "Keeping Remote Media Sessions Alive on Android: Contributing Wake Locks and Auto-Reconnect to Orchard"
date: 2026-12-18 10:00:00 +0200
author: "Manos Kounelakis"
description: "A walkthrough of PR #305 to SFG5453/Orchard: why remote controller sessions dropped when the screen slept on Android, and how wake locks plus targeted reconnect fixed it."
project: orchard-connect
tags: [android, kotlin, open-source, media3, networking]
---

One of the nicest ways to sharpen your systems instincts is fixing an annoyance in an open-source app you actually use. [**Orchard**](https://github.com/SFG5453/Orchard) is an open-source music player for Windows, Linux, and Android (native Qt + Rust audio core on desktop, Kotlin + Media3 on Android) with **Orchard Connect**—a feature that lets your phone act as a live remote controller for playback running on another device.

While using Orchard Connect on Android, I ran into a classic mobile power-management snag: when controlling remote playback and letting the phone screen lock, Android could put the CPU and Wi-Fi radio to sleep, causing the Connect session to stall or drop and leaving the notification out of sync.

I forked the repo and submitted [**PR #305**](https://github.com/SFG5453/Orchard/pull/305) (merged in `e3a3c06`), which keeps active remote controller sessions awake cleanly and recovers gracefully if a transient network drop still occurs.

## Why Remote Sessions Behave Differently from Local Playback

When an Android media app plays audio locally through ExoPlayer with `WAKE_MODE_NETWORK`, the player automatically holds a partial CPU wake lock and a Wi-Fi lock while playback is active.

In **Orchard Connect's controller mode**, however, the phone is *not* decoding audio locally—it is maintaining a remote session and mirroring playback state into a Media3 `MediaSession` notification. Without explicit wake locks tied to remote playback state, Android assumes the device is idle as soon as the screen turns off.

## The Fix Across Three Kotlin Components

The change stayed focused—53 insertions and 4 deletions across three files in `dev.sfg.orchard.mobile`:

### 1. Tracking Active Remote Playback (`ConnectSessionPlayer.kt`)

Previously, `ConnectSessionPlayer` only notified its session host when `hasMedia` flipped (a track appeared or disappeared). Holding wake locks whenever `hasMedia` is true would drain battery even while paused.

I introduced an `isActive` property that captures when remote playback actually needs a live link:

```kotlin
val isActive: Boolean
    get() = hasMedia && (snapshot.isPlaying ||
        snapshot.status == PlaybackStatus.BUFFERING ||
        snapshot.status == PlaybackStatus.LOADING)
```

Whenever the collected remote snapshot changes either `hasMedia` or `isActive`, `onMediaChanged(hasMedia)` fires so the media session can immediately sync lock state.

### 2. Mirroring ExoPlayer's `WAKE_MODE_NETWORK` (`ConnectMediaSession.kt`)

Inside `ConnectMediaSession`, we lazily allocate two non-reference-counted locks (`setReferenceCounted(false)` so repeated sync calls are safely idempotent):

- `PowerManager.PARTIAL_WAKE_LOCK` to keep the session processing remote updates while the screen is off.
- `WifiManager.WIFI_MODE_FULL_LOW_LATENCY` to keep the Wi-Fi link responsive for control commands and state updates.

```kotlin
private fun syncWakeLocks(active: Boolean) {
    if (active) {
        runCatching { if (wakeLock?.isHeld == false) wakeLock?.acquire() }
        runCatching { if (wifiLock?.isHeld == false) wifiLock?.acquire() }
    } else {
        runCatching { if (wakeLock?.isHeld == true) wakeLock?.release() }
        runCatching { if (wifiLock?.isHeld == true) wifiLock?.release() }
    }
}
```

Both locks are acquired only while `player.isActive` is true, released automatically on pause/stop, and unconditionally released inside `release()`.

### 3. Auto-Reconnecting Only on Unintentional Drops (`ConnectRepository.kt`)

Wake locks prevent most sleep-induced disconnects, but mobile networks still blip. In `ConnectRepository`, I added `@Volatile private var reconnectTargetId: String? = null` with strict intent separation:

- When a controller session ends, we inspect the disconnect reason. If it was **intentional** (`user_disconnected`, `switched_target`, or `role_change`), `reconnectTargetId` stays `null`.
- If the drop was **unexpected**, we store `ended.peer.id` in `reconnectTargetId`.
- The next time the device list updates and that peer is visible again—with no active controller session or pending connection—`ConnectRepository` automatically calls `connectTo(target)`.
- Manual actions (`connectTo`, `stopControlling`, `accountChanged`, or establishing a new controller session) always clear `reconnectTargetId` so the app never fights the user.

## Small Diff, Real Quality-of-Life Win

What I liked most about this contribution is how clean the lifecycle boundaries stayed: lock acquisition is strictly scoped to active playback states, non-reference-counted locks avoid leak bugs, and reconnect logic respects explicit user intent.

You can browse the project at [**SFG5453/Orchard**](https://github.com/SFG5453/Orchard) or view the exact commit in [**PR #305**](https://github.com/SFG5453/Orchard/pull/305).
