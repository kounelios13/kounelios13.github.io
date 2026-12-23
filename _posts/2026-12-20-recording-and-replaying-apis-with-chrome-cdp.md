---
layout: post
title: "API Recorder: Recording and Replaying XHR/Fetch Traffic with Chrome CDP"
date: 2026-12-20 14:00:00 +0200
author: "Manos Kounelakis"
description: "How chrome-api-recorder uses the Chrome Debugger API (CDP) to record named API scenarios, edit response payloads, and replay them transparently without monkey-patching."
tags: [chrome-extension, javascript, devtools, testing, open-source]
---

Frontend development and debugging often stall when a backend endpoint is flaky, slow, or hard to put into a specific edge-case state. [**chrome-api-recorder**](https://github.com/kounelios13/chrome-api-recorder) is a Manifest V3 Chrome extension that records a page's `fetch` and `XMLHttpRequest` traffic into named **scenarios** and replays them transparently—per tab, per request body—with a one-click **Live mode** switch to return to the real network at any time.

## Why Chrome Debugger API (CDP)?

Instead of injecting scripts into the page to monkey-patch `window.fetch` or `XMLHttpRequest`, API Recorder uses the **Chrome Debugger API (CDP)**. Recording is completely passive, and replay fulfills requests at the network layer—so the web application never knows its responses are mocked.

## Key Features

- **Body-aware matching** — recordings are keyed by `METHOD + normalized URL + exact request body`, meaning `POST /api/items {"id":1}` and `POST /api/items {"id":2}` are stored and replayed independently.
- **Smart fallback & live-pass diagnostics** — when no exact match exists, replay falls back to the sole recording for the same URL or path (ignoring query strings) if unambiguous. Requests that still pass through live are surfaced in the popup with the exact reason (no recording, body differs, ambiguous, etc.).
- **Editable payloads on the fly** — open any recorded request in Settings, tweak the response payload to test error states or edge cases, and restore the original payload with one click. Edits take effect immediately—even mid-replay.
- **Fast filtering & per-host scoping** — filter recorded requests by method, status code, content type, URL fragment, or body token, and toggle between scenarios for the current host or all hosts.
- **Single & bulk JSON import/export** — export one scenario or your entire library (with match keys and response bodies intact) to share with teammates or move across browser profiles.

---

Check out the extension on GitHub: [kounelios13/chrome-api-recorder](https://github.com/kounelios13/chrome-api-recorder).
