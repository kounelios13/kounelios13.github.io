---
title: "Cookies Destroyer"
description: "A Chrome extension with one button: wipe everything the current site has stored, then reload the page."
icon: /images/projects/cookies-destroyer.png
platform: "Chrome 117 and later"
tech: [JavaScript, Manifest V3]
github: "https://github.com/kounelios13/cookies-destroyer"
featured: false
order: 5
---

If you work on login flows, you clear site data all day. This turns that trip through DevTools into one click, one right-click or `Alt+Shift+D`.

## What it clears

Cookies (including ones shared with the parent domain), local and session storage, IndexedDB, the cache, service workers and WebSQL. Only the current site is touched. History, passwords and other tabs are left alone.

There is no confirmation step. The page reloads straight away, so you see the logged-out state.

## What it asks for

Four permissions, all used only when you trigger a wipe. It makes no network calls and keeps no data.
