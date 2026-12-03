# 👻 Ghost in the Room

A haunted gallery web app built for the **Kiroween Hackathon** (Frankenstein category).

Thirteen cursed objects. Thirteen stories. A Victorian ghost named Lord Mortimer Ashgrove knows them all — and he will tell you, in his own time, in his own voice.

---

## What it is

You enter a dimly lit gallery. Thirteen objects from a haunted room are arranged in a circular carousel. Each one has a story — written in the style of Stephen King, grounded in the specific object, built around dread and ordinary detail.

Select an object and red theater curtains close over the screen, then split open to reveal the full story. The ghost narrates it aloud.

---

## Features

- **Circular carousel** — scroll, swipe, click arrows, or use keyboard to browse all 13 objects
- **Red curtain transition** — curtains close and open between the gallery and each story
- **Stephen King-style stories** — 2–4 paragraph horror narratives for every object, grounded in what's actually there
- **Horror voice narration** — three-tier TTS fallback:
  1. Local HuggingFace TTS server (`facebook/mms-tts-eng`) with horror pitch/rate effect
  2. OpenAI TTS (`onyx` voice) if an API key is configured
  3. Browser Web Speech API as the final fallback (always works, no setup needed)
- **13 objects**: The Coffin, The Crystal Ball, The Grandfather Clock, The Painting, The Bookshelf, The Skull, The Candelabra, The Mirror, The Rocking Chair, The Pipe Organ, The Music Box, The Ouija Board, The Raven
- **Atmospheric UI** — drifting fog, floating dust particles, Creepster gothic font, deep vignettes

---

## Stack

- **Frontend** — Vanilla JS, CSS animations, inline SVG icons, Web Speech API
- **Backend** — Node.js + Express
- **TTS (optional)** — Python + HuggingFace Transformers (`facebook/mms-tts-eng`)
- **LLM (optional)** — Any OpenAI-compatible API for AI-generated stories

---

## Running locally

### 1. Install and start the web server

```bash
npm install
node server.js
```

Open **http://localhost:3000**

The app works fully out of the box — all 13 stories are pre-written and the browser handles narration via Web Speech API.

### 2. (Optional) Better horror voice — HuggingFace TTS

In a separate terminal:

```bash
pip install -r requirements.txt
python tts_server.py
```

This runs a local TTS server on port 5001 using `facebook/mms-tts-eng`. The model (~100MB) downloads automatically on first run. The Node server detects it and routes narration through it automatically — no config needed.

### 3. (Optional) AI-generated stories

```bash
cp .env.example .env
# Edit .env and add your key:
# OPENAI_API_KEY=sk-your-key
```

Works with any OpenAI-compatible API (OpenAI, OpenRouter, Ollama, LM Studio). Set `OPENAI_BASE_URL` and `OPENAI_MODEL` to point at your provider.

---

## Controls

| Action | Result |
|--------|--------|
| Scroll / swipe | Browse the carousel |
| ← → arrow keys | Browse the carousel |
| Click center card | Enter its story |
| Enter key | Enter the focused story |
| Escape key | Return to the gallery |
| 🔊 button | Toggle narration on/off |

---

## Project structure

```
kiroween/
├── server.js              # Express server — stories API, TTS proxy
├── tts_server.py          # Python HuggingFace TTS server (optional)
├── requirements.txt       # Python deps for TTS
├── generate-images.mjs    # Script that generated the SVG card images
├── public/
│   ├── index.html         # App shell + UI overlays
│   ├── style.css          # All styling — curtains, carousel, story panel
│   ├── app.js             # All client logic — carousel, curtains, TTS, stories
│   └── images/            # 13 atmospheric SVG card illustrations
└── .env.example           # Environment variable template
```

---

## Kiroween Hackathon

**Category:** Frankenstein  
**Core requirement met:** Select any object → get a different, grounded horror story specific to that object, narrated in a ghostly voice. Works on first visit with zero configuration.

---

*"I know this room. I have known it for two hundred years. The objects remember everything. They are only waiting for someone to ask."*  
— Lord Mortimer Ashgrove
