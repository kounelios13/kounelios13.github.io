---
layout: post
title: "Offline PDF Toolbox: Building a Strictly Offline Android PDF Utility with Flutter, Kotlin, and Rust"
date: 2026-12-19 15:00:00 +0200
author: "Manos Kounelakis"
description: "Inside offline-pdf-toolbox — a free, ad-free, strictly offline Android PDF app combining Flutter UI, Kotlin WorkManager orchestration, and a 16 KB-aligned Rust JNI engine."
tags: [flutter, dart, rust, android, kotlin, privacy, open-source]
---

Most mobile PDF utilities either upload your documents to a remote server, bury basic tools behind subscriptions, or ship with ad SDKs. [**offline-pdf-toolbox**](https://github.com/kounelios13/offline-pdf-toolbox) takes the opposite approach: a **strictly offline, free, ad-free Android PDF utility** engineered from the ground up for privacy, reliability, and native performance.

## Strictly Offline by Construction

Privacy isn't just a promise in the UI—it's enforced at the manifest and runtime layers:

- **No network permission** — `AndroidManifest.xml` explicitly strips `INTERNET` via `tools:node="remove"` and disables cloud backups (`allowBackup="false"`).
- **Isolated PDF rendering** — `PdfiumIsolatedRenderService` runs with `isolatedProcess="true"`, sandboxing untrusted PDF parsing away from the main app process.
- **Secret hygiene** — Password-protected PDFs go through a dedicated gatekeeper (`CompositePdfEngine` + `PdfBoxGatekeeper`) that inspects and authenticates documents before rendering, and zeroizes decoded password buffers in `finally` blocks (`Arrays.fill`).
- **Debug hardening** — `StrictMode` is enabled in debug builds to catch accidental network access or closable/URI/activity leaks early.

## Hybrid Flutter + Kotlin + Rust Architecture

Instead of forcing one language to do everything, the app splits responsibilities cleanly across three layers:

1. **Flutter UI & Domain (`app/lib/`)** — Material Design UI with English and Greek (`EN` & `EL`) localization, dynamic text-scale accessibility layouts, custom filename pattern validation, and typed platform channels generated with **Pigeon**.
2. **Kotlin Background Orchestration (`app/android/`)** — A `WorkManager`-backed job queue (`PdfJobQueueWorker` & `JobQueueRepository`) enforcing a **single-active-slot invariant** (`RUNNING` / `CANCELLING`), safe state transitions, throttled progress/ETA reporting, and a cancel watchdog that cleanly frees the slot and resumes queued jobs.
3. **Native Rust Engine (`libpdf_poc_rust.so`)** — Heavyweight operations like PDF compression (`nativeCompressPdfWithCancel`) and image-to-PDF conversion (`nativeImagesToPdfWithCancel`) run in Rust via JNI with cooperative native cancel tokens (`nativeCreateCancelToken` / `nativeCancelToken`). The library is compiled with `cargo ndk` across `arm64-v8a`, `x86_64`, and `armeabi-v7a` with **16 KB (`0x4000`) ELF alignment** for modern Android devices.

## Built Like a Production System

The repository also includes full architectural decision records (`adrs/`), product & technical specifications, code audit findings, and release hardening reports documenting each milestone from POC to release gate.

---

Explore the codebase and architecture docs on GitHub: [kounelios13/offline-pdf-toolbox](https://github.com/kounelios13/offline-pdf-toolbox).
