---
title: "Offline PDF Toolbox"
description: "An Android app for merging, splitting, organizing, converting and compressing PDFs. It has no internet permission, so your files can't leave the phone."
icon: /images/projects/offline-pdf-toolbox.svg
platform: "Android 12 and later"
tech: [Flutter, Kotlin, Rust, PDFium, PDFBox]
github: "https://github.com/kounelios13/offline-pdf-toolbox"
links:
  - label: "Specification and audit"
    url: "https://github.com/kounelios13/toolbox-pdf-designs"
featured: true
order: 1
---

Most phone PDF tools want an upload, a subscription or an ad view. This one does six jobs and nothing else: merge, split, organize pages, images to PDF, PDF to images, and compress.

## What makes it different

- **Offline is enforced by the manifest.** The build strips the `INTERNET` permission, along with broad storage access, even if a plugin tries to add it back.
- **Untrusted files are parsed in a sandbox.** PDFium renders pages in an isolated Android process that has no file or network access of its own.
- **Owner passwords are respected.** If a PDF forbids an operation, the app asks for the owner password. It doesn't quietly drop the restriction.
- **Large files fit in memory.** Compressing a 569 MB, 500-page test file peaked at about 349 MB of memory on an Android 13 phone and 91 MB on an Android 16 one.
- **English and Greek**, with layouts checked at large text sizes.

## How it was built

The project started as a specification, an audit of that specification and seven architecture decision records. Code came after. Each candidate PDF engine then had to pass a security and memory gate before it was allowed in, and none of them passed alone. The app combines three.
