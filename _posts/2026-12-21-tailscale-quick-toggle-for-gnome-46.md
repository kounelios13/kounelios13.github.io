---
layout: post
title: "Tailscale Quick Toggle: Controlling Exit Nodes from GNOME 46 Quick Settings"
date: 2026-12-21 16:00:00 +0200
author: "Manos Kounelakis"
description: "Wrapping a command-line tool in a GNOME Shell extension without freezing the desktop, trusting exit codes too much, or resetting someone's settings."
project: tailscale-quick-toggle
tags: [gnome, tailscale, linux, javascript, gjs]
---

Changing a Tailscale exit node from the terminal is fine until you do it several times a day. [Tailscale Quick Toggle](https://github.com/kounelios13/tailscale-quick-toggle) moves it into GNOME 46's Quick Settings, next to Wi-Fi and Bluetooth.

The menu has three choices: on and direct, on through your exit node, or off. The pill shows which one is active. Behind that is a wrapper around the `tailscale` command, and most of the work went into making the wrapper dependable.

## `set`, not `up`

The command you find first for choosing an exit node is `tailscale up --exit-node=...`. The catch is that `up` with flags treats them as the complete configuration and resets settings you didn't mention.

A toggle that quietly changes your other settings would be a bad toggle. So the extension runs a plain `tailscale up` only when you're disconnected, and changes the exit node separately:

```bash
tailscale set --exit-node=my-exit-node --exit-node-allow-lan-access=true
```

`set` touches only what you name. Turning it off uses `tailscale down`, which disconnects but leaves the background service running.

## Never block the shell

GNOME Shell extensions run inside the desktop's own process. A slow synchronous call doesn't freeze your extension, it freezes the whole screen.

Every command therefore goes through an asynchronous `Gio.Subprocess` with a 15-second timeout. If time runs out, the process is stopped and the menu says so. Disabling the extension cancels whatever is still running.

Cancellation had a trap in it. In GJS, disconnecting a cancellation handler from inside that same handler deadlocks. The code clears its stored ID and leaves the handler alone:

```js
parentCancelId = this._cancellable.connect(() => {
    // Never disconnect parentCancelId from inside its own callback (deadlocks in GJS).
    parentCancelId = 0;
    cancelled = true;
    clearTimeoutSource();
    terminateProcess();
    cmdCancellable.cancel();
});
```

## Check the result, not the exit code

A successful exit code means the command was accepted. It doesn't mean traffic is flowing through the exit node yet.

After each action, the extension polls `tailscale status --json` for up to five seconds until the state matches the request. If it never does, you see an error such as "Exit node did not become active", and the toggle doesn't claim something that isn't true.

Two updates can also overlap: a background refresh might start just before you click. Each request takes a number, and a reply is ignored if a newer request has started since. Without that, an old status could overwrite the new one and make the toggle flicker back.

## Errors people can act on

The most common failure is a permissions one, and Tailscale's raw output isn't much help in a small menu. Known cases are translated:

| Tailscale reports | The menu says |
|---|---|
| Access denied, or a mention of the operator | Run `sudo tailscale set --operator=$USER` once, then retry |
| Can't connect to local `tailscaled` | Is the Tailscale service running? |
| Anything else | The first line of the error |

The pill keeps showing the last known state, with "Error (open menu)" beside it. The full output goes to the system journal. The extension never runs `sudo` itself.

## A small settings window

Preferences are built with GTK 4 and libadwaita. You can type an exit node or accept a detected one, allow access to your local network, connect at login, and set how often the status refreshes.

The exit node field accepts an IP address or a hostname, and it must start with a letter or digit. That rule catches typing mistakes, and it means the value can't be mistaken for another command-line flag.

Hiding the toggle also stops the background polling. An invisible feature shouldn't keep waking your laptop.

## Testing without a tailnet

`TailscaleClient` accepts a replacement for the function that runs commands. The tests pass in a fake that returns prepared JSON, so they cover status parsing, exit-node matching and errors without Tailscale installed. A GitHub Actions workflow runs them along with the schema and packaging checks.

It has been verified on Pop!_OS 24.04 with GNOME 46. Install steps are in the [README](https://github.com/kounelios13/tailscale-quick-toggle).
