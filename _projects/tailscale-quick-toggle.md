---
title: "Tailscale Quick Toggle"
description: "A GNOME Shell extension that puts Tailscale in Quick Settings: direct, through an exit node, or off."
icon: /images/projects/tailscale-quick-toggle.svg
platform: "GNOME Shell 46"
tech: [JavaScript, GJS, GTK 4, libadwaita]
github: "https://github.com/kounelios13/tailscale-quick-toggle"
featured: true
order: 4
---

Switching exit nodes from a terminal is fine once. Several times a day, it belongs next to the Wi-Fi and Bluetooth toggles.

## What it does

- Shows the current state at a glance, including which exit node is active.
- Switches between direct, exit node and off from one menu.
- Suggests an exit node it finds on your tailnet, and checks what you type before saving it.
- Explains failures in plain words, with the fix where there is one. The full error goes to the system journal.
- Can connect when you log in, if you turn that on.

It calls the `tailscale` command you already have, never asks for `sudo`, and needs no extra packages.

## Install

```bash
git clone https://github.com/kounelios13/tailscale-quick-toggle.git
cd tailscale-quick-toggle
make install
```

Log out and back in, then enable it with `gnome-extensions enable tailscale-quick-toggle@mkcodergr.github.io`.
