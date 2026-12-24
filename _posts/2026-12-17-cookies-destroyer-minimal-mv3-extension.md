---
layout: post
title: "Cookies Destroyer: One-Click Origin Wiping in a Zero-Dependency Manifest V3 Extension"
date: 2026-12-17 10:00:00 +0200
author: "Manos Kounelakis"
description: "Building a single-purpose Manifest V3 Chrome extension that wipes cookies, localStorage, IndexedDB, service workers, and sessionStorage for the current origin in one gesture."
project: cookies-destroyer
tags: [chrome-extension, javascript, manifest-v3, devtools, web]
---

When you work on authentication flows, multi-tenant web apps, or stubborn front-end caches, you end up repeating the same five-click dance in Chrome DevTools dozens of times a day: *Open DevTools → Application → Storage → Clear site data → Refresh*.

[**Cookies Destroyer**](https://github.com/kounelios13/cookies-destroyer) replaces that entire sequence with a single gesture—no confirmation modal, no configuration screens, and zero dependencies.

## One Pipeline, Three Entry Points

In `background.js`, every trigger funnels into the same `runDestroy(tab)` function:

- **Toolbar popup:** Click the icon and hit the **Destroy Cookies Data** button.
- **Context menu:** Right-click anywhere on an `http://` or `https://` page and select **Destroy Cookies Data**.
- **Keyboard shortcut:** Press `Alt+Shift+D` on the active tab (remappable via `chrome://extensions/shortcuts`).

The moment you trigger it, the extension wipes the active tab's origin and reloads the page so you immediately see the fresh, logged-out state.

## The Subtle Detail: `browsingData` Doesn't Touch `sessionStorage`

Chrome's `chrome.browsingData.remove({ origins: [origin] }, dataTypes)` API handles persistent origin storage cleanly—cookies (including shared parent-domain cookies like `.example.com`), `localStorage`, `IndexedDB`, `cacheStorage`, `serviceWorkers`, and `webSQL`:

```javascript
const DATA_TYPES = {
  cacheStorage: true,
  cookies: true,
  indexedDB: true,
  localStorage: true,
  serviceWorkers: true,
  webSQL: true,
};

function removeSiteData(origin) {
  return new Promise((resolve, reject) => {
    chrome.browsingData.remove({ origins: [origin] }, DATA_TYPES, () => {
      const err = chrome.runtime.lastError;
      if (err) reject(new Error(err.message));
      else resolve();
    });
  });
}
```

There is one catch: **`sessionStorage` is not exposed as a `browsingData` data type, and it survives `chrome.tabs.reload()`**. If an app caches auth tokens or wizard state in `sessionStorage`, a `browsingData`-only wipe looks broken.

To close that gap, `runDestroy()` follows up with a best-effort script injection right before reloading the tab:

```javascript
async function clearSessionStorage(tabId) {
  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      func: () => {
        try {
          window.sessionStorage.clear();
        } catch {
          /* ignore */
        }
      },
    });
  } catch {
    /* best-effort only */
  }
}
```

Wrapping it as best-effort ensures that even if a tab is mid-navigation or blocks script injection, the persistent storage wipe and reload still complete cleanly.

## Guarding Protected Origins & Feedback Without a Popup

Because both the popup UI and the service worker need to decide whether a tab can be wiped, `shared.js` keeps pure URL validation free of `chrome.*` calls—blocking non-HTTP(S) schemes (`chrome://`, `edge://`, `about:`) and Chrome-protected hosts (`chromewebstore.google.com`, `chrome.google.com`).

When a wipe fails from the context menu or keyboard shortcut (where no popup is open to display an error message), the service worker briefly flashes a red badge (`✕` for non-wipeable pages, `!` for Chrome API errors) for two seconds so the failure never goes silently unnoticed.

## Minimal Permissions, Zero Telemetry

The entire Manifest V3 permission set is just four entries:

- `activeTab` — inspect and reload the tab you explicitly act on.
- `browsingData` — wipe origin-scoped storage.
- `contextMenus` — register the right-click entry.
- `scripting` — clear `sessionStorage` on the active tab.

No background host permissions, no network calls, no analytics, and no build step required—just load unpacked or pack straight for the Chrome Web Store.

Explore the full source in [**kounelios13/cookies-destroyer**](https://github.com/kounelios13/cookies-destroyer).
