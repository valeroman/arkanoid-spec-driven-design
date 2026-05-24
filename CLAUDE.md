# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Arkanoid (Breakout clone) in vanilla HTML/CSS/JS — zero dependencies, playable in browser.
Single `index.html` with canvas 800×600. No bundler, no build step.

## Running the Game

Serve from a local HTTP server (required for spritesheet image loading — `file://` won't work):

```
npx serve .
# or
python -m http.server
```

Open `index.html` in the browser.

## Architecture

All game code lives in `index.html` as vanilla JS modules. No external dependencies.

**Assets:**
- `assets/spritesheet-breakout.png` — sprite atlas (559×337 px)
- `assets/spritesheet.js` — sprite API (included before game code)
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

Sprite dimensions: Paddle 162×14 px · Ball 16×16 px · Blocks 32×16 px (rendered 72×24 px).

**Key constants:**

```js
CANVAS_W = 800; CANVAS_H = 600;
BLOCK_W = 72; BLOCK_H = 24; BLOCK_GAP = 4;
BLOCK_OFFSET_X = 16; BLOCK_OFFSET_Y = 60;
PADDLE_W = 162; PADDLE_H = 14;
BALL_R = 8; BALL_SPEED = 5;
```

**Game state (`gameState`):**

```js
{
  phase:        'waiting' | 'playing' | 'paused' | 'lost' | 'completed',
  prevPhase:    'waiting' | 'playing' | null,   // state before pausing
  currentLevel: Number,                          // 1–5
  lives:        Number,
  score:        Number,
  paddle:       { x, y },
  ball:         { x, y, vx, vy },
  blocks:       [{ x, y, color, alive }],
  explosions:   [{ x, y, color, startedAt }],
}
```

**Audio state (`soundState`, independent of `gameState`):**

```js
{ volume: 0.5, muted: false }  // never reset on level change or restart
```

**Levels (`LEVELS`):** Array of 5 objects `{ id, name, speedMultiplier, layout }`.
`layout` is a 2D array where `null` = empty cell, string = block color.
Speed formula: `BALL_SPEED * LEVELS[currentLevel-1].speedMultiplier` (applied at launch).

## Implemented Specs

| # | Title | Status |
|---|-------|--------|
| 01 | MVP Arkanoid jugable | Implementado |
| 02 | Animación de explosión al destruir bloques | Implementado |
| 03 | Niveles, Pausa y Audio | Implementado |

## Development Workflow

This project uses spec-driven development. **Never implement a feature without an Approved spec.**

### Spec lifecycle

1. `/spec <feature>` — design the spec and save it to `specs/NN-slug.md`
2. Review and approve the spec
3. `/spec-impl` — implement an approved spec (creates a git branch `spec-NN-slug`)

### Spec file format (`specs/NN-slug.md`)

```markdown
# Spec NN — Title

- **Estado:** Borrador | Aprobado | Implementado
- **Fecha:** YYYY-MM-DD
- **Dependencias:** Spec NN (title), ...
- **Objetivo:** one-sentence goal

---

## Scope
### Dentro del spec   ← what IS included
### Fuera de este spec ← explicit exclusions

## Modelo de Datos    ← new/changed state, constants, data structures

## Plan de Implementación  ← numbered steps, each atomic and verifiable

## Criterios de Aceptación  ← checkbox list; each item is independently testable

## Decisiones Tomadas y Descartadas  ← table: decision | chosen | rejected | reason

## Riesgos Identificados  ← numbered list of known risks and mitigations
```

### Spec numbering

Specs are numbered sequentially (`01`, `02`, …). Each spec's dependencies must already be **Implementado** before the new spec is approved.
