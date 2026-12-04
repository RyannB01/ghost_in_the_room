---
inclusion: always
---

# Ghost in the Room — Project Steering

## What this project is

A haunted gallery web app built for the Kiroween Hackathon (Frankenstein category). Thirteen cursed objects are displayed in a circular carousel. Selecting one triggers a red curtain transition that reveals a full Stephen King-style horror story, narrated aloud by the ghost of Lord Mortimer Ashgrove.

## Stack

- **Frontend**: Vanilla JS (`public/app.js`), CSS (`public/style.css`), HTML (`public/index.html`) — no framework, no build step
- **Backend**: Node.js + Express (`server.js`) — serves static files and two API endpoints
- **TTS (optional)**: Python + HuggingFace Transformers (`tts_server.py`) on port 5001
- **Icons**: Inline SVG paths in `app.js` — zero network requests
- **Fonts**: Google Fonts CDN (Creepster, EB Garamond)

## API endpoints

- `POST /api/ghost` — returns a story `{ story, source }` for a given `{ object, description }`
- `POST /api/tts` — proxies to Python TTS server → OpenAI TTS → returns 204 if neither available
- `GET /api/health` — returns `{ status, llm }`

## Coding conventions

- ES modules throughout (`"type": "module"` in package.json)
- No TypeScript, no transpilation — plain `.js` and `.mjs`
- All client code is in a single `public/app.js` file — no module bundler
- CSS uses custom properties defined in `:root` for the colour palette
- All async operations have an `AbortController` timeout — never leave a fetch hanging
- No secrets ever hardcoded — all credentials go in `.env` (gitignored)
- The app must work fully with zero configuration (no `.env`, no Python server)

## Colour palette

```
--bg-dark:       #05050a   (page background)
--velvet-dark:   #2a0505   (curtain shadow)
--velvet:        #5a0a0a   (curtain body)
--velvet-light:  #7a1515   (curtain highlight)
--gold:          #8a7020   (curtain fringe, trim)
```

## Ghost character

Lord Mortimer Ashgrove — Victorian nobleman, dead two hundred years, theatrical, charming, morbid. Speaks in the style of Stephen King: grounded in ordinary detail, dread that builds slowly. Stories are 2–4 paragraphs, specific to the object, never generic.

## Three-tier TTS fallback (in order)

1. Python HuggingFace server on `localhost:5001` (`facebook/mms-tts-eng`, sample rate pitched down for horror effect)
2. OpenAI TTS `onyx` voice (if `OPENAI_API_KEY` set in `.env`)
3. Browser Web Speech API — rate 0.65, pitch 0.0, deepest available English voice

## File layout

```
kiroween/
├── server.js              # Express server
├── tts_server.py          # Python TTS server (optional)
├── requirements.txt       # Python deps
├── generate-images.mjs    # One-time SVG image generator
├── public/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── images/            # 13 atmospheric SVG card illustrations
└── .kiro/
    ├── steering/
    │   └── project.md     # This file
    ├── specs/
    │   └── ghost-in-the-room.md
    └── hooks/
        └── post-file-save.json
```
