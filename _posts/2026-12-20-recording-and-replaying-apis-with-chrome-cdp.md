---
layout: post
title: "API Recorder: Recording and Replaying API Traffic with Chrome CDP"
date: 2026-12-20 14:00:00 +0200
author: "Manos Kounelakis"
description: "How a Chrome extension answers API requests from a recording without the page noticing, why it refuses to guess, and the workaround WebSockets needed."
project: api-recorder
tags: [chrome-extension, javascript, devtools, testing, websockets]
---

Front-end work stalls when the backend is down, slow, or impossible to coax into the state you need. [API Recorder](https://github.com/kounelios13/chrome-api-recorder) is a Chrome extension for those days. You record a page's API traffic as a named scenario, then replay it. The page gets the same responses, and matching requests never reach the server.

## Working below the page

The common way to mock requests in a browser is to replace `window.fetch` and `XMLHttpRequest` with your own versions. The page can notice, other scripts can overwrite your patch, and anything that ran earlier escapes it.

API Recorder uses the Chrome DevTools Protocol instead, the same interface DevTools uses. The two halves use different parts of it:

- **Recording** listens to the `Network` domain. It reads each request body and response body as they pass and stores them in IndexedDB. Nothing is paused, so recording can't break the page.
- **Replay** turns on the `Fetch` domain, which pauses each request before it leaves. A match is answered with `Fetch.fulfillRequest`. Anything else continues with `Fetch.continueRequest`.

The cost is visible: Chrome shows a "debugging this browser" bar while a session is active. For a developer tool, that seems a fair trade.

## What counts as the same request?

A recording is identified by a hash of three things:

```text
METHOD \n normalized-url \n exact-request-body-bytes
```

Normalizing sorts the query parameters and drops the fragment, so `?b=2&a=1` and `?a=1&b=2` are the same. The body is compared byte for byte. That's what keeps `POST /api/items {"id":1}` separate from `{"id":2}`.

Real APIs are messier. They put timestamps in bodies and cache-busters in URLs, so an exact match may never happen twice. Replay therefore tries three levels:

1. The exact key.
2. The same method and URL with any body, if there is **only one** such recording.
3. The same method and path with any query string, if there is **only one**.

The "only one" rule is the important part. When two recordings could fit, the lookup returns a reason and not a response:

```js
if (sameUrl === 1) {
  return { entry: urlCandidates[0], matchedVia: 'url', reason: null, sameUrl, samePath };
}
if (sameUrl > 1) {
  return { entry: null, matchedVia: null, reason: 'ambiguous-body', sameUrl, samePath };
}
```

The request then goes to the real server, and the popup lists it with the explanation. A mock that silently returns the wrong data is worse than no mock, because you end up debugging a bug that isn't there.

## Changing the past

Once a response is stored, you can edit it. Open the scenario, find the request, change the JSON and save. The next matching request gets the new version, even in the middle of a replay. The original is kept and can be restored.

Edits aren't checked for validity beyond a warning. Seeing what your interface does with broken JSON is a perfectly good reason to save broken JSON.

## WebSockets needed another route

The protocol can observe WebSocket frames but has no way to intercept them. For HTTP the extension could stay out of the page. Here it couldn't.

During replay, it installs a wrapper around `WebSocket` before any page script runs. The wrapper talks to the extension over a private binding, which it captures and deletes at once so page code can't call it. Sockets without a recording pass through to the real thing.

A recorded connection becomes a script. Frames the server sent first are delivered on open. After that, each message from the page triggers the frames that followed it in the recording, with delays you can keep, cap or skip.

[Socket.IO](https://socket.io) and [SignalR](https://learn.microsoft.com/aspnet/core/signalr/introduction) needed more care:

- **Handshakes.** Both can start with ordinary HTTP requests carrying random values. Those are grouped by purpose and replayed in their recorded order.
- **Acknowledgements.** A reply has to carry the ID of the message it answers, so recorded IDs are rewritten to match the live ones.
- **Keepalives.** The recording can't predict how long you'll leave the tab open, so pings are generated on the spot.

Switching back to live closes the simulated sockets with code `1001`, "going away". Clients then reconnect on their own and reach the real server.

## Limits worth knowing

- GraphQL requests are left alone by default. The setting can be changed.
- Sockets inside an iframe from another site aren't intercepted and can still reach the network.
- Cross-origin requests still send their CORS preflight to the real server.
- Exported scenarios contain full response bodies. Check them for private data before sharing.

## Testing it for real

The matching logic is made of pure functions, tested with Node's built-in runner and no dependencies. The rest runs in an actual copy of Chrome against a small local server.

The most useful trick there is simple. After recording, the test server changes its version number. If replay returns the old version, the response came from the recording. If the new one shows up, something leaked to the network.

The extension is MIT licensed. The source and install steps are on [GitHub](https://github.com/kounelios13/chrome-api-recorder).
