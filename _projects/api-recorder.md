---
title: "API Recorder"
description: "A Chrome extension that records a page's API traffic, then replays it so you can keep working when the backend is down, slow or in the wrong state."
icon: /images/projects/api-recorder.png
platform: "Chrome 116 and later"
tech: [JavaScript, Manifest V3, Chrome DevTools Protocol, IndexedDB]
github: "https://github.com/kounelios13/chrome-api-recorder"
featured: true
order: 3
---

Record a scenario once by using your app normally. After that, matching requests are answered from the recording, and the page can't tell the difference. One click puts the tab back on the real network.

![The payload editor, with a recorded JSON response open for editing](/images/projects/api-recorder-payload-editor.png)

## What it does

- **Tells request bodies apart.** `POST /api/items {"id":1}` and `{"id":2}` are two recordings, not one.
- **Lets you edit responses**, so you can see how the interface handles an empty list, an error or broken JSON.
- **Replays WebSockets**, with specific support for Socket.IO and SignalR.
- **Refuses to guess.** If several recordings could match, the request goes to the real server and the popup says why.
- **Exports scenarios as JSON** to share with a teammate or move to another browser.

It only runs on sites you add, and recordings stay in your browser unless you export them.
