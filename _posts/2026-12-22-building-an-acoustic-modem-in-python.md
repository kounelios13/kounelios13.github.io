---
layout: post
title: "Sending Files Over Sound: Building an Acoustic Modem in Python"
date: 2026-12-22 18:00:00 +0200
author: "Manos Kounelakis"
description: "How two laptops can exchange encrypted files using only a speaker and a microphone, and what echoes, coughs and drifting clocks do to the design."
project: acoustic-modem
tags: [python, dsp, audio, networking, cryptography]
---

Two laptops, no Wi-Fi, no Bluetooth, no USB stick. They still have speakers and microphones. [acoustic-modem](https://github.com/kounelios13/text-audio-encoder-decoder) uses those to send text and files as sound.

Here is a short message, as the sending laptop plays it:

{% include signal-player.html caption="A 34-byte message in the audible-turbo profile. It lasts 2.4 seconds, and the modem can still decode it from this MP3." %}

You can see the whole design in that picture. This post walks through it from left to right.

## Finding the start

The receiver is listening to a room. It has to notice that a message has begun, and work out exactly when.

That's the job of the diagonal line: a *chirp*, a tone that sweeps upward. The receiver compares incoming audio with a copy of the chirp and looks for a sharp peak. Ordinary room noise doesn't sweep like that, so it scores low.

Two adjustments make this work with real hardware. The comparison ignores phase, so a microphone that flips the signal doesn't matter. It is also scaled by the local loudness, so a quiet laptop across the room scores as well as a loud one nearby.

## Turning bytes into tones

After the chirp come the dashes. In this profile, the band is split into six parts, and each part plays one of 16 tones at a time. One of 16 choices is four bits, so six tones carry three bytes per step.

The slower `audible-robust` profile takes another approach. It sends just two bits per step but plays every symbol as **two** tones, far apart in pitch. Echoes in a room can cancel one narrow frequency almost completely. They're unlikely to cancel both.

Between steps there is a short silence so the echo of one symbol fades before the next. The two laptops' clocks also run at slightly different speeds, so the receiver keeps nudging its timing as it reads.

## Surviving a cough

Noise in a room comes in bursts. A cough or a door slam wipes out several bytes in a row.

The modem adds Reed–Solomon error correction, the family of codes that lets scratched CDs play. In the robust profile, each block can repair up to 32 damaged bytes. Before sending, the bytes are also shuffled across blocks. A burst then becomes a few errors in many places, which the code can fix, and not many errors in one place, which it can't.

The header gets its own protection. If the receiver misreads the message length, nothing after it makes sense.

## Speed is a choice

Every setting trades speed for toughness, so there are eight profiles. These are the project's own estimates:

| Profile | Rate | Made for |
|---|---|---|
| `audible-robust` | about 2 bytes/s | Noisy rooms, 2 to 5 metres |
| `audible-turbo` | about 51 bytes/s | Normal rooms, 1 to 2 metres |
| `audible-ultra` | about 206 bytes/s | Quiet and close |
| `ofdm-air-fast` | about 18.8 kbit/s | Large files, under a metre |
| `ofdm-cable` | 75 kbit/s or more | An audio cable between the two |

The difference is easy to feel. I encoded the message above with three profiles. It takes 0.7 seconds in `audible-ultra`, 2.4 in `audible-turbo` and 50 in `audible-robust`.

The OFDM profiles work differently. They send hundreds of narrow carriers at once, as Wi-Fi does, and use them to move files of up to 32 MB. Over a cable, 5 MB takes about nine minutes. That won't replace a USB stick, but it does work without one.

## Everyone in the room can hear it

Sound has no private channel. Anyone nearby can record a transmission and decode it later, so there is optional encryption: AES-256-GCM, with the key derived from a shared passphrase using `scrypt`.

File names and nicknames are encrypted along with the content. For large files, the first packet is encrypted too, so a wrong passphrase fails straight away and not after a nine-minute transfer.

## Long transfers get interrupted

Large files are cut into chunks, each checked on its own. Finished chunks go into a small SQLite database on disk. If the transfer stops, the receiver knows what it has, and the sender can repeat only the gaps:

```bash
acoustic-modem transfers --save-dir ./inbox
acoustic-modem send --file archive.zip --profile ofdm-cable \
  --transfer-id A1B2C3D4 --chunks 7-12,45
```

With `--arq`, the laptops sort this out between themselves, using short replies that are also sound. Chat mode works the same way. It mutes its own microphone while speaking, waits for the echo to fade, and checks that the room is quiet before replying.

## Testing a room without a room

The receiver is a plain Python class that accepts blocks of samples. It doesn't know whether they came from a microphone, a WAV file or a browser. That one decision made nearly everything else testable.

The tests can simulate echo and noise, or connect two chat sessions in memory and let them talk, with no sound card involved. The command line, the terminal dashboard and the web app all share that same receiver.

## If you try it

Turn off your microphone's noise suppression first. Its purpose is to remove steady tones that aren't speech, and that is exactly what this is.

Setup for Linux and Windows is in the [README](https://github.com/kounelios13/text-audio-encoder-decoder), along with nine short design records explaining each choice.
