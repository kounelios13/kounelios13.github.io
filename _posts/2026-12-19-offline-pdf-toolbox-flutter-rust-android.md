---
layout: post
title: "Offline PDF Toolbox: Building a Strictly Offline Android PDF Utility with Flutter, Kotlin, and Rust"
date: 2026-12-19 15:00:00 +0200
author: "Manos Kounelakis"
description: "No single PDF engine passed the security and memory gates for an offline Android app, so it uses three. How they fit together, and what the measurements changed."
project: offline-pdf-toolbox
tags: [flutter, dart, rust, android, kotlin, privacy]
---

Most mobile PDF utilities upload your documents to a server, hide basic tools behind a subscription, or ship with ad SDKs. [offline-pdf-toolbox](https://github.com/kounelios13/offline-pdf-toolbox) is an Android app that does six things (merge, split, organize, images to PDF, PDF to images, compress) and does all of them on the phone.

"Offline" is easy to claim and easy to break by accident. This post covers how the app enforces it, why it ended up with three PDF engines, and which decisions came from measurements.

## Making "offline" a build property

An Android app that never calls the network can still end up with network permission, because plugins merge their own manifest entries into yours. So the app manifest removes the permission explicitly:

```xml
<uses-permission
    android:name="android.permission.INTERNET"
    tools:node="remove" />
```

The same treatment applies to `MANAGE_EXTERNAL_STORAGE`, the legacy read and write storage permissions, and `READ_MEDIA_IMAGES`. Files come in and go out through Android's own document picker. The release check then dumps the permissions of the finished APK and expects to find none of those.

Backups needed the same attention. Android's automatic backup can copy an app's private files to the cloud, and here those files include half-finished PDFs. `allowBackup` is off, and the data extraction rules exclude the staging folder.

## No engine passed alone

The first milestone was a set of spikes, not a feature. Each candidate engine had to pass the same gates, including a set of encrypted PDFs covering RC4-40, RC4-128, AES-128 and AES-256.

| Engine | Good at | Why it couldn't stand alone |
|---|---|---|
| `pdf_manipulator` (Rust) | Compression, streaming | Compressed restricted files when given only the user password |
| PDFBox-Android | Telling owner from user passwords, structural edits | No page rendering, and it runs inside a small Java heap |
| PDFium via `pdfrx_engine` | Fast, accurate rendering | The wrapper mixed up two permission bits |

The first row matters most. A PDF can have a *user* password that opens it and an *owner* password that allows changes. The Rust engine treated the two alike, so the app would have edited documents their authors had locked.

The third is subtler. The wrapper checked the print bit when asked about copying, and the extract bit when asked about printing. On a restricted AES-256 test file it reported that copying was allowed.

The answer was a composite. PDFBox is the gatekeeper: it authenticates the password and reads the permissions first, every time. Only then does Rust do the heavy work, or PDFium draw the pages. The Flutter code sees one `PdfEngine` interface and never touches a vendor library.

That order has to hold everywhere, and a later review found two places where it didn't. `openSession` and `renderThumbnail` went straight to the renderer. Both now go through the gatekeeper, with tests.

## Rendering in a locked room

PDFium is a large C++ parser, and PDFs from strangers are a classic way to attack one. The app runs it in a service marked `isolatedProcess="true"`, which gives it no permissions, no storage and no network. It receives a file descriptor and returns pixels.

If a malformed file crashes it, the app survives. It also gives cancellation a firm fallback: a stuck render can be stopped by killing the process. The measured recovery time was about 107 ms on both test phones.

## Two measurements that changed the design

### Calling Rust directly

Background jobs run in a Kotlin `WorkManager` worker, so they continue when the screen is off. The Rust code could be reached by starting a headless Flutter engine, or directly through JNI.

On the three test devices, the headless engine added between 120 and 132 MB of memory and took 0.7 to 1.2 seconds to start. The direct route added 7 to 11 MB. JNI won.

### Not reading the whole file

The upstream Rust library opened documents by reading them entirely into memory. That's invisible with a 2 MB file. On an Android 13 phone, it looked like this:

| Test file | Peak memory before | After streaming patch |
|---|---|---|
| 306 MB, 120 pages | 486 MB | 199 MB |
| 569 MB, 500 pages | 898 MB | 349 MB |

*Memory figures use 1 MB = 1,000 KB.*

The fix is a small patch that opens the file as a stream with a bounded 8 MB object cache. It lives in the repository as a patch file, and a script applies it when preparing the native dependencies.

## Saving without leaving debris

The obvious save flow asks where to put the file, then writes it. If the job is cancelled or the phone dies halfway, the user finds an empty or corrupt PDF in Downloads.

The app works in two steps instead. A job writes to private staging, and the finished result appears with its size and details. Only when you tap **Save** does it ask for a destination and copy the file out.

Unsaved results are kept for up to 24 hours, with one exception. If you turned a password-protected PDF into images, those unprotected copies are removed when the session ends.

## Where it stands

The Phase 3 report lists 57 Flutter tests and 19 Rust tests passing, a minified release build, and native libraries aligned for Android's 16 KB memory pages.

Some things aren't finished:

- The release APK is 158 MB, because it carries native libraries for three processor types.
- `JobExecutionEngine.kt` had passed 2,000 lines when it was reviewed. Splitting it up is deferred.
- The on-device test run for the final hardening phase was still pending when that report was written.

The architecture decisions, gate reports and review findings are all in the [repository](https://github.com/kounelios13/offline-pdf-toolbox). The planning that came before the code has [its own post]({% post_url 2026-12-24-auditing-a-spec-before-writing-code %}).
