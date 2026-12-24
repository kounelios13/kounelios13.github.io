---
title: "Live Text Editor"
description: "A rich-text editor where several people write in the same document at once, see each other's cursors, and can keep typing through a lost connection."
icon: /images/projects/live-text-editor.svg
platform: "Modern browsers, with a Node.js server"
tech: [TypeScript, React, NestJS, Yjs, PostgreSQL, Redis]
featured: true
order: 4
---

Two people edit the same paragraph, one of them on a train with no signal. When the connection returns, both sets of changes should be there, with nobody asked to resolve a conflict. This is a working first version of an editor built around that.

## What it does

- **Live editing** with everyone's cursor and name visible.
- **Offline editing.** Changes are kept in the browser and merged on reconnect.
- **Sharing** with owner, editor and viewer roles.
- **One server or several.** With Redis, copies of the server pass edits to each other.

## Where it's going

The current version depends on a central server for accounts, permissions and storage. The next design moves documents onto people's own devices, encrypted, with servers as optional relays. That work is experimental and hasn't replaced the version described here.
