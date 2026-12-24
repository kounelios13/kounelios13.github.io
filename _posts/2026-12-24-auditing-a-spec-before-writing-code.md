---
layout: post
title: "The PDF Export That Lost Ten Tables: Auditing a Spec Before Writing Code"
date: 2026-12-24 17:00:00 +0200
author: "Manos Kounelakis"
description: "Before Offline PDF Toolbox had any code, its specification went through an audit. It recorded 19 problems, and showed that the document itself was incomplete."
project: offline-pdf-toolbox
tags: [architecture, documentation, adr, planning]
---

[toolbox-pdf-designs](https://github.com/kounelios13/toolbox-pdf-designs) has no code in it. It holds the planning for [Offline PDF Toolbox](https://github.com/kounelios13/offline-pdf-toolbox): a requirements document, three versions of a technical specification, an audit report and seven architecture decision records.

The app's repository started a day later. This is what that day was worth.

## The document was missing its tables

The specification existed as a Word file and a PDF. The audit compared them and found that the PDF export had dropped **every table**, all ten of them.

Nothing looked broken. The PDF was six pages of sensible prose. But the missing tables held the list of split methods, the file-naming rules, the retention policy and a 51-row record of decisions already made. Anyone working from the PDF would have found gaps and filled them with guesses.

Restoring the tables exposed a contradiction, too. One said unsaved results are kept for 24 hours. The text said history lasts only for the session. Both had been there all along, but not in the same file.

The lesson I'd keep: when a document exists in two formats, check that they say the same thing before arguing about what it means.

## Nineteen findings, nine of them critical

With a complete document, the audit looked at it from several angles: security, Android architecture, Play Store rules, licensing, accessibility, testing and the interfaces between parts. It recorded 9 critical findings, 7 high and 3 medium. A few examples:

- **Encryption could be stripped silently.** The spec said when to ask for an owner password. It never said whether the *output* should stay protected. Unlock a restricted PDF, split it, and you might get unrestricted copies.
- **Cancelling would leave broken files behind.** One section chose the save location before the job ran. Another offered Save afterwards. The first approach leaves empty files in the user's folder when something goes wrong.
- **The Cancel button could become unreachable.** Announcing a timer every second floods Android's screen reader, so a blind user might never get to the button.
- **The offline promise had holes.** Plugins can add internet permission, and Android's default backup can upload temporary files.
- **A licence was wrong.** The spec called PDFium MIT-licensed. The wrapper is. PDFium itself is BSD, and it bundles libraries with their own notices.

None of these is a coding mistake, and a code review would have had trouble catching them. The code would have done what the document said.

## The verdict was "not yet"

The report's conclusion was specific: not ready for parallel development, but ready for a proof of concept.

The biggest open question was which PDF engine to use. The spec listed candidates with strengths and weaknesses. The audit turned that into tests with pass marks, such as:

- Can it tell the owner password from the user password, for every encryption type?
- Does it stay under 320 MB of memory on a phone with 3 GB?
- Are its native libraries aligned for 16 KB memory pages, as newer Android versions need?

"Acceptable performance" can be argued about. A number can't.

That paid off within a day. The proof of concept showed that one engine edited restricted files with only the user password, which ruled it out as the only engine. [The post about the app]({% post_url 2026-12-19-offline-pdf-toolbox-flutter-rust-android %}) covers what replaced it.

## Decisions you can look up

The answers became seven architecture decision records. Each one states the problem, the options considered, the choice and its consequences:

1. A replaceable PDF engine behind one interface
2. Password and permission rules that refuse when unsure
3. Background jobs and an isolated process for rendering
4. Two-step saving and how long files are kept
5. Image scaling, compression and metadata removal
6. Offline guarantees, Play Store rules and licences
7. Accessibility, Greek support and measurable quality gates

They kept being useful after the planning. When the proof of concept settled a question, the result was added to the record, measurements included. Later code reviews could then cite a decision by number, and "this skips the gatekeeper, see ADR-001" is a short conversation.

## Would I do it for everything?

No. A one-button browser extension doesn't need an audit report.

This app handles private documents, runs native parsers on files from strangers and has to pass a store review. Mistakes there are costly to undo. The test I'd use is whether a wrong assumption would be cheap to fix later. If it would, start coding.

The [audit report](https://github.com/kounelios13/toolbox-pdf-designs/blob/HEAD/offline_pdf_toolbox_audit_report.html) and every version of the spec are in the repository, including the PDF with the missing tables.
