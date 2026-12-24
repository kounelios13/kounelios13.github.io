---
title: "Acoustic Modem"
description: "Sends encrypted text and files between laptops through the speaker and microphone. No Wi-Fi, Bluetooth or cable needed."
icon: /images/projects/acoustic-modem.svg
platform: "Linux and Windows 10/11, plus a browser interface for phones on the same network"
tech: [Python, NumPy, SciPy, FastAPI, Textual]
github: "https://github.com/kounelios13/text-audio-encoder-decoder"
featured: true
order: 2
---

One laptop plays a sound, the other listens, and a message or file comes out. The picture and sound on the [home page](/) are a real transmission made with it.

## What it does

- **Eight audio profiles**, from a slow, tough one for noisy rooms to a fast one for an audio cable that handles files up to 32 MB.
- **Error correction**, so a cough or a door slam costs a few repairable bytes and not the whole message.
- **Optional encryption** with a shared passphrase. Anyone in the room can record the sound, so this matters.
- **Resumable transfers.** Finished chunks are saved to disk, and only the missing ones are sent again.
- **Two-way chat** with delivery confirmations, also sent as sound.

You can use it from the command line, a terminal dashboard or a local web app.

## Try it

```bash
# On the receiving laptop
acoustic-modem listen --profile audible-turbo --passphrase "shared-secret"

# On the sending laptop
acoustic-modem send "Meet at 18:00" --profile audible-turbo --passphrase "shared-secret"
```
