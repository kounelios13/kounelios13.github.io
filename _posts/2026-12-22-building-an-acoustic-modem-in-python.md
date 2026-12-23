---
layout: post
title: "Sending Files Over Sound: Building an Acoustic Modem in Python"
date: 2026-12-22 18:00:00 +0200
author: "Manos Kounelakis"
description: "How text-audio-encoder-decoder transmits encrypted text and multi-megabyte files between laptops over speakers and microphones using FSK, MFSK, and OFDM."
tags: [python, dsp, audio, networking, open-source]
---

What if you need to transfer text or files between two laptops with zero network connectivity—no Wi-Fi, no Bluetooth, no USB drive? That's the problem behind [**text-audio-encoder-decoder**](https://github.com/kounelios13/text-audio-encoder-decoder) (`acoustic-modem`), an offline laptop-to-laptop communication tool for Linux and Windows engineered to work across noisy rooms (2–5+ meters).

## From Simple WAV Encoding to Multi-Profile OFDM

The project started as a minimal standard-library WAV encoder/decoder (`main.py`), and evolved into a full-featured v2 architecture (`src/acoustic_modem/`) supporting multiple modulation profiles depending on the channel:

- **Dual-tone FSK (`audible-robust`)** — frequency-diversity modulation designed for reliable short messages across noisy rooms.
- **Parallel multi-tone MFSK (`audible-turbo`, `audible-ultra`)** — higher throughput for small binary files up to 64 KB.
- **High-throughput OFDM (`ofdm-air-robust`, `ofdm-air-fast`, `ofdm-cable`)** — built for transmitting **5–10+ MB files (up to 32 MB)** over air, AUX cable, or loopback, paired with Linear FM chirp synchronization.

## Reliability, Security, and Resumability

Transmitting data over an acoustic channel means dealing with room reverb, background noise, and dropped frames. Protocol v4 addresses this with:

- **Upfront Manifest + per-chunk AES-256-GCM AEAD** encryption using a shared passphrase, plus smart compression.
- **Constant-memory streaming I/O** so large transfers don't blow up RAM.
- **SQLite WAL resumable checkpoints** (`acoustic-modem transfers`) so interrupted large-file transfers can resume by re-sending only the missing chunks.
- **Optional two-way windowed ARQ (`--arq`)** and interactive half-duplex chat.

## CLI, TUI, and Web Interfaces

Depending on how you want to use it, `acoustic-modem` ships with three interfaces:

```bash
# Listen continuously on the microphone and save incoming files
acoustic-modem listen --profile audible-robust --passphrase "shared-secret" --save-dir ./inbox

# Send a message or file over the speaker
acoustic-modem send "Meet at 18:00" --profile audible-robust --passphrase "shared-secret"
acoustic-modem send --file archive.zip --profile ofdm-cable --arq --passphrase "shared-secret"
```

Beyond the CLI, there's a **Textual TUI dashboard** (`acoustic-modem tui`) and a **FastAPI + WebSocket web app** with streaming WAV support and `--https` for local network access.

---

Check out the full source code and setup instructions on GitHub: [kounelios13/text-audio-encoder-decoder](https://github.com/kounelios13/text-audio-encoder-decoder).
