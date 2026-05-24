# Arkanoid

Clon de Breakout en HTML/CSS/JS puro — cero dependencias, sin build step, jugable en el navegador.

## Cómo jugar

```
npx serve .
# o
python -m http.server
```

Abre `index.html` en el navegador (requiere servidor HTTP; `file://` no carga los sprites).

### Controles

| Acción            | Tecla / Mouse  |
| ----------------- | -------------- |
| Mover paddle      | Mouse o ← →    |
| Lanzar bola       | Clic o Espacio |
| Pausar / Reanudar | ESC o P        |

### Mecánicas

- **5 niveles** con layouts únicos (Clásico, Pirámide, Tablero, Diamante, Fortaleza)
- Velocidad de la bola aumenta 10% por nivel
- 3 vidas; al destruir todos los bloques se avanza al siguiente nivel
- Puntuación: 10 puntos por bloque
- Animación de explosión al destruir bloques
- Audio: rebote en paddle y destrucción de bloque
- Control de volumen y mute en el HUD

## Estructura del proyecto

```
index.html                  ← todo el juego (HTML + CSS + JS)
assets/
  spritesheet-breakout.png  ← atlas de sprites (559×337 px)
  spritesheet.js            ← API de sprites
  sounds/
    ball-bounce.mp3
    break-sound.mp3
specs/                      ← especificaciones de cada feature
  01-mvp-arkanoid-jugable.md
  02-block-explosion-animation.md
  03-niveles-pausa-audio.md
```

## Specs implementadas

| #   | Feature                                    | Estado       |
| --- | ------------------------------------------ | ------------ |
| 01  | MVP jugable — canvas, física, vidas, score | Implementado |
| 02  | Animación de explosión al destruir bloques | Implementado |
| 03  | Niveles, pausa y audio                     | Implementado |

## Desarrollo

El proyecto usa **spec-driven development**: cada feature se define en un spec en `specs/` antes de implementarse. Ver [CLAUDE.md](CLAUDE.md) para el flujo completo.
