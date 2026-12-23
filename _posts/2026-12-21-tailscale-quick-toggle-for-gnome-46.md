---
layout: post
title: "Tailscale Quick Toggle: Controlling Exit Nodes from GNOME 46 Quick Settings"
date: 2026-12-21 16:00:00 +0200
author: "Manos Kounelakis"
description: "A native GNOME Shell 46 extension for switching Tailscale between direct mode, a dedicated exit node, and disconnected right from Quick Settings."
tags: [gnome, tailscale, linux, javascript, open-source]
---

Switching Tailscale exit nodes from the terminal works fine, but when you toggle between direct connections and a dedicated exit node several times a day on Linux, you want it one click away. [**tailscale-quick-toggle**](https://github.com/kounelios13/tailscale-quick-toggle) brings Tailscale controls straight into **GNOME Shell 46 Quick Settings**.

## What It Does

The extension adds a GSConnect-style expandable Quick Settings pill and panel indicator with live status subtitles—such as `Direct (no exit node)`, `Exit node: my-exit-node`, or `Off (disconnected)`.

Expanding the menu gives you three clear radio-style actions:

- **Turn on (direct)** — brings Tailscale up if needed and clears any exit node (`tailscale set --exit-node=`).
- **Use Dedicated Exit Node** — connects through your configured exit node with your chosen LAN access setting (`--exit-node-allow-lan-access`).
- **Turn off (disconnect)** — runs `tailscale down` without stopping the underlying `tailscaled` daemon.

If a command fails, the pill shows `Error (open menu)` while preserving the last known connection state, and the full error message is displayed inside the menu and logged to the GNOME Shell journal under `[Tailscale Quick Toggle]`.

## Native GTK 4 / libadwaita Preferences

The preferences window (`prefs.js`) is built with GTK 4 and libadwaita and includes:

- **Exit node configuration** with live IP/hostname syntax validation, an explicit **Apply** button, and a one-click **Use detected** suggestion pulled from `tailscale status --json`.
- **Allow LAN access** and **Auto-connect on login** toggles.
- **Show in Quick Settings** (which pauses background polling when hidden) and a configurable **status refresh interval** (5–300 seconds).

## Clean, Dependency-Free Architecture

Under the hood, `tailscaleClient.js` wraps the `tailscale` CLI using asynchronous `Gio.Subprocess` calls with per-command timeouts and parses JSON directly in GJS—no `jq` dependency required. The repo also includes GJS unit tests (`tests/tailscaleClient.test.js`) and a `Makefile` for linting, testing, compiling schemas, and packaging.

---

Explore the code or install it on GNOME 46: [kounelios13/tailscale-quick-toggle](https://github.com/kounelios13/tailscale-quick-toggle).
