# Ghost in the Room — Spec

## Overview

A haunted gallery web app for the Kiroween Hackathon (Frankenstein category). The user browses thirteen cursed objects in a circular carousel. Selecting one triggers red theater curtains that close and reopen to reveal a full Stephen King-style horror story, narrated aloud by Lord Mortimer Ashgrove — the ghost of a Victorian nobleman who haunts the room.

The core requirement: a first-time visitor can open the page, select two different objects, and receive a different, grounded horror story for each — with working narration — without any configuration.

---

## Requirements

### Functional

1. **Carousel** — All 13 objects are displayed in a circular, infinitely looping carousel. The center card is the active selection. Navigation via scroll wheel, swipe, arrow keys, and prev/next buttons.

2. **Card icons** — Each card displays an inline SVG icon representing its object (no external image requests).

3. **Curtain transition** — Selecting the center card triggers:
   - Red velvet theater curtains slide closed (600ms)
   - Story panel becomes visible behind curtains
   - Curtains slide open to reveal the story (600ms)
   - Reversed on "Return to the Gallery"

4. **Story panel** — Displays the object's name and full story. Paragraphs fade in sequentially (500ms stagger). Clicking the story body reveals all paragraphs instantly.

5. **Stories** — Each object has a pre-written 2–4 paragraph story in the style of Stephen King: grounded in the specific object, built from ordinary detail turning sinister, ending on an unsettling note. All 13 stories are available with zero configuration.

6. **LLM stories (optional)** — If `OPENAI_API_KEY` is set in `.env`, stories are generated live by an LLM using the ghost character prompt. Falls back to pre-written stories on timeout (8s) or error.

7. **Narration** — The story is read aloud on reveal. Three-tier fallback:
   - Python HuggingFace TTS server on `localhost:5001` (auto-detected)
   - OpenAI TTS `onyx` voice (if API key set)
   - Browser Web Speech API (always available, rate 0.65, pitch 0.0)

8. **Narration controls** — 🔊 button top-right toggles narration on/off. Stopping a story stops audio immediately.

9. **Keyboard navigation** — `←` / `→` browse carousel. `Enter` selects. `Escape` closes story and returns to gallery.

10. **Touch support** — Swipe left/right on the carousel stage navigates cards.

11. **Atmosphere** — Drifting fog layers, floating dust particles, page background `#05050a`.

12. **No stuck / no hang** — Every fetch has a client-side `AbortController` timeout. The carousel is never pointer-locked. Story mode disables carousel interaction cleanly.

---

## The 13 Objects

| # | Name | Description |
|---|------|-------------|
| 1 | The Coffin | Weathered pine, lid propped open, cobwebbed iron hinges |
| 2 | The Crystal Ball | Brass stand, blue glow, dark velvet table |
| 3 | The Grandfather Clock | Dark oak, frozen at midnight, motionless pendulum |
| 4 | The Painting | Pale woman, gilded frame, eyes that follow |
| 5 | The Bookshelf | Ancient leather tomes, faded gold titles, one book open |
| 6 | The Skull | Stone pedestal, yellowed bone, lit candle stub on top |
| 7 | The Candelabra | Brass, three arms, three flames, wax drips |
| 8 | The Mirror | Tarnished silver frame, dark clouded surface |
| 9 | The Rocking Chair | Empty, facing the wall, worn rockers |
| 10 | The Pipe Organ | Dark wood, brass pipes, yellowed keys |
| 11 | The Music Box | Open lid, brass mechanism visible |
| 12 | The Ouija Board | Wooden board, heart-shaped planchette at center |
| 13 | The Raven | Taxidermied, glass eyes, wooden perch stand |

---

## Architecture

```
Browser (vanilla JS)
  │
  ├── GET /             → public/index.html
  ├── GET /app.js       → public/app.js
  ├── GET /style.css    → public/style.css
  ├── GET /images/*.svg → public/images/
  │
  ├── POST /api/ghost   → server.js → LLM API (optional) or fallback stories
  └── POST /api/tts     → server.js → Python TTS (port 5001)
                                    → OpenAI TTS (if key)
                                    → 204 (browser uses Web Speech API)
```

---

## Ghost Character Prompt

```
You are the ghost of Lord Mortimer Ashgrove, a Victorian nobleman who haunts
this room and serves as its storyteller. You speak in the style of Stephen King:
grounded in small-town dread, mundane details that turn sinister, psychological
horror that builds slowly through ordinary observations.

When a visitor selects an object, tell its story in 2-4 paragraphs. Ground it
in the specific object described. Build dread through ordinary details — names,
dates, the weather, what someone had for breakfast. End on an unsettling note.
Separate paragraphs with a blank line (\n\n).

Rules:
- Stay in character at all times.
- Never mention being an AI or language model.
- Never use stage directions, brackets, or parenthetical notes.
- Do not include a greeting or preamble — begin the story immediately.
- Write in a literary, atmospheric style. These are stories, not quips.
```

---

## Non-requirements

- No user accounts, no persistence, no database
- No build step, no bundler, no TypeScript
- No mobile-specific layout (responsive but not mobile-first)
- The Python TTS server is optional — the app ships complete without it
- The `.env` file is optional — the app ships complete without it

---

## Tasks completed during build

- [x] Scaffold Express server with `/api/ghost`, `/api/tts`, `/api/health`
- [x] Write 13 pre-written Stephen King-style fallback stories (server.js)
- [x] Build circular carousel with depth perspective and smooth transitions
- [x] Implement red curtain open/close transition (CSS + JS)
- [x] Build story overlay panel with staggered paragraph reveal
- [x] Implement three-tier TTS fallback with Chrome keep-alive fix
- [x] Write Python HuggingFace TTS server with horror sample-rate effect
- [x] Generate 13 atmospheric SVG card illustrations (generate-images.mjs)
- [x] Replace SVG illustrations with inline SVG icons in app.js
- [x] Add mouse wheel + touch swipe carousel navigation
- [x] Add keyboard navigation (←→ Enter Escape)
- [x] Fix stuck issue: remove pointer capture, add AbortController timeouts
- [x] Write README, LICENSE, .kiro directory
- [x] Push to GitHub: https://github.com/RyannB01/ghost_in_the_room
