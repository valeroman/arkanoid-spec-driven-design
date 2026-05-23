# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Arkanoid (Breakout clone) in vanilla HTML/CSS/JS — zero dependencies, playable in browser. Not yet implemented; assets are ready.

## Running the Game

No build step. Serve from a local HTTP server (required for spritesheet image loading — `file://` won't work):

```
npx serve .
# or
python -m http.server
```

Open `index.html` in the browser.

## Architecture

The game is implemented as a single `index.html` with vanilla JS modules. No bundler.

**Ready-to-use assets:**
- `assets/spritesheet-breakout.png` — sprite atlas (559×337 px)
- `assets/spritesheet.js` — sprite API (must be included before game code)
- `assets/sounds/ball-bounce.mp3` — ball collision sound
- `assets/sounds/break-sound.mp3` — block destruction sound

**Sprite API (`assets/spritesheet.js`):**

```js
loadSpritesheet(cb)               // async load; cb fires when ready
drawSprite(ctx, name, x, y, w, h) // name: 'paddle', 'ball', 'block_red', etc.
drawFrame(ctx, frame, x, y, w, h) // draw a raw {sx,sy,sw,sh} frame object
```

Block color names: `gray`, `red`, `yellow`, `cyan`, `magenta`, `hotpink`, `green`.
Each color has a 4-frame explosion animation in `EXPLOSION_FRAMES[color]` (duration: 150 ms).

Sprite dimensions:
- Paddle: 162×14 px
- Ball: 16×16 px
- Blocks: 32×16 px

## Development Workflow

This project uses spec-driven development:

1. `/spec <feature>` — design and save a spec to `specs/`
2. `/spec-impl` — implement an approved spec (creates a git branch `spec-NN-slug`)

Implement features only after a spec is Approved.
