---
layout: post
title: "Several People, One Document: Inside a Collaborative Text Editor"
date: 2026-12-24 20:00:00 +0200
author: "Manos Kounelakis"
description: "How a shared editor merges simultaneous typing without locks, lets the right people in, and why the next version tries to need its server less."
project: live-text-editor
tags: [typescript, react, nestjs, websockets, crdt]
---

A shared text editor looks like an ordinary one with extra cursors. The difference appears when two people change the same sentence at the same moment, or when one of them has been offline for an hour.

Live Text Editor is a working first version of that kind of editor. The source is private for now, so this post covers the ideas: merging, access, storage, and what I'd like to change next.

## Merging without a referee

One classic approach sends every keystroke to a server, which adjusts it to fit everything that happened meanwhile. It works, but the rules are hard to get right, and the server has to be there for every edit.

This editor uses a *CRDT*, a data structure designed to be merged. Each edit carries enough information about its place in the document that any two copies can be combined, in any order, with the same result. The library that does this is [Yjs](https://yjs.dev).

That one choice settles several others:

- **Typing is instant.** An edit applies to your own copy first and travels afterwards.
- **Offline is nothing special.** It's a very slow connection. Edits wait in the browser and merge when it returns.
- **The server isn't a referee.** It passes edits along and stores them, but doesn't decide who wins.

The price is size. The document carries more than its text, and the editor is a large download, so it loads only when you open a document. The build fails if it grows past a set limit.

Four tests pin the merging down: simultaneous typing, an offline client coming back, updates arriving out of order, and restoring from a saved snapshot.

## Getting through the door

Ordinary requests prove who you are with a token in a header. Browsers don't let you set headers on a WebSocket, which is the connection live editing needs.

The usual workarounds have problems. A token in the address can end up in server logs. Cookies are sent automatically, which can let another website open a connection as you unless you also check where it came from.

So the editor uses tickets. The page asks for one over a normal, authenticated request, then hands it over when the live connection opens. A ticket:

- lasts 30 seconds
- works once
- is valid for one document and one role

The "once" needs care when several servers run side by side. If reading and deleting a ticket were separate steps, two connections could both read it before either deleted it. Redis can do both in a single step, so only one gets in.

Both routes, the ordinary requests and the live connection, ask the same piece of code who may do what. Two copies of a permission check tend to drift apart.

## Saving something that never stops changing

Saving on each keystroke would be wasteful. Saving only the visible text would throw away the information that makes merging possible.

The server waits for a short pause and then adds the document's state to a log. When the log grows long, it's folded into a single snapshot. The aim is that opening an old document takes no longer than opening a new one.

## Using libraries for the hard, solved parts

The sync protocol, cursor sharing and connection handling come from [Hocuspocus](https://hocuspocus.dev), and the editing interface from [BlockNote](https://www.blocknotejs.org). Those problems have many edge cases, and other people have already met them.

What's specific to this project is the policy around them: who gets in, what they can do and how documents are stored. It connects to the libraries at a few defined points, so either side can be replaced.

## What isn't done

This is a first version, and it isn't running as a public service. The browser tests exist but aren't yet part of the automated checks. Shutting down cleanly in the middle of an edit still has to be proven, not assumed.

## Needing the server less

The merging doesn't need a central server. Accounts, permissions and storage still do. Having built several tools that work without one, I find that hard to leave alone.

The proposed next version turns it around. Documents live on your devices, and changes travel between them encrypted. A server becomes an optional relay that passes along data it can't read.

Some of that gets harder, not easier. Removing someone's access is simple when a server checks every request. When they already hold a copy, you can only stop sharing what comes next. And if nobody else holds a copy, losing your device means losing the document, unless you made a backup.

An experimental branch explores the first pieces. When there's something to show, I'll write about it.
