# Spec 03 — Niveles, Pausa y Audio

- **Estado:** Implementado
- **Fecha:** 2026-05-23
- **Dependencias:** Spec 01 (MVP Arkanoid jugable), Spec 02 (animación explosión)
- **Objetivo:** Implementar 5 niveles con layouts únicos y velocidad progresiva, pausa con selector de nivel, y audio (rebote en paddle + destrucción de bloque) con control de volumen y mute.

---

## Scope

### Dentro del spec

- 5 niveles definidos como datos, cada uno con: layout de bloques (2D), multiplicador de velocidad y nombre
- Layouts creativos: pirámide, tablero, diamante, fortaleza, clásico
- Al completar un nivel (< 5): avanzar automáticamente al siguiente, velocidad base × 1.1^(nivel-1), bola vuelve al paddle (`waiting`)
- Al completar el nivel 5: overlay "Completaste el juego" con botón "Reiniciar"
- Tecla ESC (o P) para pausar/reanudar desde `playing` o `waiting`
- Overlay de pausa con: botón "Reanudar", selector de niveles (1–5)
- Seleccionar nivel desde pausa: cambia layout y velocidad al natural del nivel, mantiene vidas y score, bola vuelve al paddle
- HUD muestra número de nivel actual
- `ball-bounce.mp3` suena al rebotar la bola en el paddle
- `break-sound.mp3` suena al destruirse un bloque (soporta múltiples simultáneos)
- Botón mute y slider de volumen visibles en HUD en todo momento
- El estado de audio (volumen, mute) persiste entre niveles y reinicios

### Fuera de este spec

- Bloques que aguantan varios golpes
- Música de fondo
- Sonido al rebotar en paredes o techo
- Sonido al perder vida
- Animación o transición entre niveles
- Controles táctiles/mobile
- Persistencia de progreso o high score entre sesiones
- Pausa disponible en `won`, `lost` o `completed`

---

## Modelo de Datos

### Definición de niveles (`LEVELS`)

Array de 5 objetos. `layout` es una matriz 2D donde `null` = celda vacía y un string = color del bloque.

```js
const LEVELS = [
  {
    id: 1,
    name: "Clásico",
    speedMultiplier: 1.0,
    layout: [
      ["red", "red", "red", "red", "red", "red", "red", "red", "red", "red"],
      [
        "hotpink",
        "hotpink",
        "hotpink",
        "hotpink",
        "hotpink",
        "hotpink",
        "hotpink",
        "hotpink",
        "hotpink",
        "hotpink",
      ],
      [
        "magenta",
        "magenta",
        "magenta",
        "magenta",
        "magenta",
        "magenta",
        "magenta",
        "magenta",
        "magenta",
        "magenta",
      ],
      [
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        "cyan",
      ],
      [
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        "yellow",
      ],
      [
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
      ],
    ],
  },
  {
    id: 2,
    name: "Pirámide",
    speedMultiplier: 1.1,
    layout: [
      [null, null, null, null, "red", "red", null, null, null, null],
      [
        null,
        null,
        null,
        "hotpink",
        "hotpink",
        "hotpink",
        "hotpink",
        null,
        null,
        null,
      ],
      [
        null,
        null,
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        null,
        null,
      ],
      [
        null,
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        null,
      ],
      [
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
      ],
    ],
  },
  {
    id: 3,
    name: "Tablero",
    speedMultiplier: 1.21,
    layout: [
      ["red", null, "red", null, "red", null, "red", null, "red", null],
      [
        null,
        "hotpink",
        null,
        "hotpink",
        null,
        "hotpink",
        null,
        "hotpink",
        null,
        "hotpink",
      ],
      [
        "magenta",
        null,
        "magenta",
        null,
        "magenta",
        null,
        "magenta",
        null,
        "magenta",
        null,
      ],
      [null, "cyan", null, "cyan", null, "cyan", null, "cyan", null, "cyan"],
      [
        "yellow",
        null,
        "yellow",
        null,
        "yellow",
        null,
        "yellow",
        null,
        "yellow",
        null,
      ],
      [
        null,
        "green",
        null,
        "green",
        null,
        "green",
        null,
        "green",
        null,
        "green",
      ],
    ],
  },
  {
    id: 4,
    name: "Diamante",
    speedMultiplier: 1.331,
    layout: [
      [null, null, null, null, "red", "red", null, null, null, null],
      [
        null,
        null,
        null,
        "hotpink",
        "hotpink",
        "hotpink",
        "hotpink",
        null,
        null,
        null,
      ],
      [
        null,
        null,
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        null,
        null,
      ],
      [
        null,
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        null,
      ],
      [
        null,
        null,
        "magenta",
        "magenta",
        "magenta",
        "magenta",
        "magenta",
        "magenta",
        null,
        null,
      ],
      [null, null, null, "green", "green", "green", "green", null, null, null],
      [null, null, null, null, "gray", "gray", null, null, null, null],
    ],
  },
  {
    id: 5,
    name: "Fortaleza",
    speedMultiplier: 1.4641,
    layout: [
      ["red", "red", "red", "red", "red", "red", "red", "red", "red", "red"],
      ["hotpink", null, null, null, null, null, null, null, null, "hotpink"],
      [
        "hotpink",
        null,
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        "cyan",
        null,
        "hotpink",
      ],
      [
        "hotpink",
        null,
        "cyan",
        null,
        null,
        null,
        null,
        "cyan",
        null,
        "hotpink",
      ],
      [
        "hotpink",
        null,
        "cyan",
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        "cyan",
        null,
        "hotpink",
      ],
      ["hotpink", null, null, null, null, null, null, null, null, "hotpink"],
      [
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
      ],
    ],
  },
];
```

### Cambios en `gameState`

```js
{
  phase:        'waiting' | 'playing' | 'paused' | 'lost' | 'completed',
  // 'won' desaparece — se reemplaza por avance automático de nivel
  prevPhase:    'waiting' | 'playing' | null,  // ← nuevo: estado antes de pausar
  currentLevel: Number,                         // ← nuevo: 1–5
  lives:        Number,
  score:        Number,
  paddle:       { x, y },
  ball:         { x, y, vx, vy },
  blocks:       [{ x, y, color, alive }],
  explosions:   [{ x, y, color, startedAt }],
}
```

**Notas sobre cambios a `phase`:**

- `'won'` se elimina. Al destruir todos los bloques: si `currentLevel < 5` → `currentLevel++`, recargar layout, `phase → 'waiting'`. Si `currentLevel === 5` → `phase → 'completed'`.
- `'paused'` se añade. Al pausar se guarda `prevPhase`; al reanudar se restaura.

### `soundState` (independiente de `gameState`)

```js
const soundState = {
  volume: 0.5, // 0–1
  muted: false,
};
```

No se resetea al cambiar de nivel ni al reiniciar la partida.

### Audio assets

```js
const sfxBounce = new Audio("assets/sounds/ball-bounce.mp3");
const sfxBreak = new Audio("assets/sounds/break-sound.mp3");
```

Para soportar múltiples destrucciones simultáneas, `sfxBreak` se reproduce clonando el nodo: `sfxBreak.cloneNode().play()`.

---

## Plan de Implementación

1. **Definir `LEVELS` y migrar `initState`.**
   Añadir el array `LEVELS` con los 5 niveles. Refactorizar `initState(level = 1)` para que genere `blocks` a partir de `LEVELS[level-1].layout` en lugar de las constantes `COLS`/`ROWS`. Añadir `currentLevel` y `prevPhase: null` al objeto `gameState`. El juego arranca en nivel 1 con el mismo comportamiento de antes.

2. **Velocidad por nivel.**
   En el punto donde se lanza la bola (transición `waiting → playing`), calcular el vector inicial usando `BALL_SPEED * LEVELS[currentLevel-1].speedMultiplier`. El multiplicador solo se aplica al lanzar, no en vuelo.

3. **Progresión de niveles y estado `completed`.**
   Al destruir el último bloque:
   - Si `currentLevel < 5`: `currentLevel++`, reconstruir `blocks` desde el nuevo layout, resetear `ball` al paddle, `phase → 'waiting'`. Score y vidas se mantienen.
   - Si `currentLevel === 5`: `phase → 'completed'`.

   Añadir overlay `completed`: texto "Completaste el juego", score final, botón "Reiniciar" que llama `initState(1)`. Eliminar el overlay `won` (ya no existe esa phase).

4. **Sistema de pausa.**
   Escuchar `keydown` para ESC y P. Al pausar desde `playing` o `waiting`: guardar `prevPhase`, `phase → 'paused'`. Al reanudar: `phase ← prevPhase`, borrar `prevPhase`. El game loop no actualiza ni dibuja lógica de juego cuando `phase === 'paused'` (solo dibuja el overlay de pausa sobre el último frame).

5. **Overlay de pausa con selector de nivel.**
   El overlay muestra: título "PAUSA", botones "1" a "5" (el nivel activo resaltado), botón "Reanudar".
   Al hacer clic en un nivel `n`: reconstruir `blocks` desde `LEVELS[n-1].layout`, `currentLevel = n`, resetear `ball` al paddle, `phase → 'waiting'`. Score y vidas no cambian.

6. **HUD — nivel actual.**
   Añadir "Nivel X" al HUD junto al score y las vidas.

7. **Sistema de audio.**
   Declarar `sfxBounce` y `sfxBreak` como `Audio`. Crear helper:

   ```js
   function playSound(sfx) {
     if (soundState.muted) return;
     const s = sfx.cloneNode();
     s.volume = soundState.volume;
     s.play().catch(() => {});
   }
   ```

   Integrar:
   - Colisión bola–paddle → `playSound(sfxBounce)`
   - Bloque `alive = false` → `playSound(sfxBreak)`

8. **Controles de volumen en HUD.**
   Añadir sobre el canvas (elementos HTML absolutos o dibujados en canvas) un `<input type="range">` (0–1, step 0.05) y un botón de mute (texto 🔊/🔇). Cambios actualizan `soundState.volume` y `soundState.muted`. El slider se deshabilita visualmente cuando `muted = true`.

---

## Criterios de Aceptación

### Niveles

- [ ] El juego arranca en nivel 1 con el layout "Clásico" (6×10, grid completo).
- [ ] Cada nivel muestra el layout correcto según `LEVELS` (pirámide, tablero, diamante, fortaleza).
- [ ] Al destruir todos los bloques de un nivel < 5, el juego carga el siguiente nivel automáticamente sin overlay intermedio, manteniendo score y vidas.
- [ ] Al iniciar cada nivel la bola está en el paddle en estado `waiting`.
- [ ] La velocidad de lanzamiento en nivel 2 es exactamente 10% mayor que en nivel 1; en nivel 5 es ~46.4% mayor que en nivel 1.
- [ ] Al completar el nivel 5 aparece el overlay "Completaste el juego" con el score final y el botón "Reiniciar".
- [ ] "Reiniciar" desde el overlay `completed` resetea nivel a 1, score a 0 y vidas a 3.

### Pausa y selector

- [ ] Presionar ESC o P durante `playing` o `waiting` pausa el juego (game loop detiene la lógica, el canvas congela el último frame).
- [ ] Presionar ESC o P de nuevo, o hacer clic en "Reanudar", devuelve el juego al estado exacto en que estaba antes de pausar.
- [ ] El overlay de pausa muestra 5 botones de nivel; el nivel activo está visualmente resaltado.
- [ ] Seleccionar un nivel distinto desde la pausa carga su layout, mantiene score y vidas, y pone la bola en `waiting`.
- [ ] La velocidad al lanzar tras cambiar de nivel desde la pausa corresponde al multiplicador del nivel seleccionado.
- [ ] No es posible pausar durante `lost` o `completed`.

### Audio

- [ ] `ball-bounce.mp3` suena cada vez que la bola rebota en el paddle.
- [ ] `break-sound.mp3` suena cada vez que un bloque se destruye.
- [ ] Múltiples destrucciones en el mismo frame producen múltiples instancias de sonido simultáneas sin silenciar las anteriores.
- [ ] El slider de volumen ajusta el nivel de los sonidos en tiempo real.
- [ ] El botón mute silencia todos los sonidos; al desactivarlo recuperan el volumen del slider.
- [ ] El estado de audio (volumen, mute) no se resetea al cambiar de nivel ni al reiniciar la partida.
- [ ] No hay errores en consola relacionados con autoplay policy (`.play()` falla silenciosamente si el navegador lo bloquea).

### HUD

- [ ] El HUD muestra "Nivel X" en todo momento, actualizado al avanzar o cambiar de nivel.

---

## Decisiones Tomadas y Descartadas

| Decisión                                    | Elegido                                      | Descartado                                        | Motivo                                                                                                |
| ------------------------------------------- | -------------------------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Formato de layouts                          | Array 2D de strings/null                     | JSON externo, clase Level                         | Zero dependencias; los 5 layouts caben en el mismo archivo sin overhead                               |
| Phase `won`                                 | Eliminada; avance automático entre niveles   | Mantener `won` como estado intermedio con overlay | Un overlay entre niveles interrumpe el ritmo; el avance inmediato es más fluido                       |
| Velocidad al seleccionar nivel desde pausa  | Multiplicador natural del nivel seleccionado | Mantener velocidad actual del jugador             | Consistencia: cada nivel tiene su contrato de dificultad esperado                                     |
| Tecla de pausa                              | ESC y P (ambas)                              | Solo ESC                                          | ESC puede ser interceptada por el navegador en algunos contextos; P es fallback seguro                |
| Reproducción de audio simultáneo            | `cloneNode()` por reproducción               | Web Audio API / AudioBuffer                       | `cloneNode()` es suficiente para 1-2 sonidos cortos; Web Audio API añade complejidad innecesaria aquí |
| Controles de volumen                        | HTML `<input range>` + botón sobre canvas    | Dibujado en canvas                                | Elementos HTML nativos son accesibles y no requieren hit-testing manual                               |
| Selector de nivel en pausa                  | Solo en overlay de pausa                     | También en pantalla de inicio                     | No hay pantalla de inicio (excluida en Spec 01); la pausa es el único punto de acceso                 |
| Estado de audio                             | `soundState` separado de `gameState`         | Dentro de `gameState`                             | El volumen/mute es preferencia del usuario, no estado de partida; no debe resetearse con el juego     |
| Definición rápida sin clarificación extensa | Aceptada por el usuario                      | Iteración adicional de preguntas                  | El usuario confirmó el alcance con suficiente detalle en dos bloques de preguntas                     |

---

## Riesgos Identificados

1. **Autoplay policy del navegador.** Los navegadores bloquean audio hasta que hay una interacción del usuario. Como el juego requiere clic o espacio para lanzar la bola antes de que ocurra cualquier sonido, el contexto de audio ya estará desbloqueado en la práctica. El `.catch(() => {})` cubre el edge case.

2. **Layouts con filas de distinta longitud.** Si un layout tiene menos de 10 elementos en una fila, `null` implícito puede causar `undefined` al leer el color. Mitigación: en el paso de generación de bloques, tratar `undefined` igual que `null`.

3. **Velocidad acumulada demasiado alta en nivel 5.** ×1.46 sobre la velocidad base puede resultar en tunneling (la bola atraviesa un bloque fino en un frame). Con `BALL_SPEED = 5` → nivel 5 ≈ 7.3 px/frame; los bloques miden 24 px de alto, por lo que el riesgo es bajo pero no nulo. Si ocurre, reducir `BALL_SPEED` base o añadir sub-stepping es el ajuste mínimo.

4. **ESC capturado por el navegador en fullscreen.** Si el juego se ejecuta en pantalla completa, ESC sale del modo fullscreen antes de llegar al listener. La tecla P sirve como alternativa funcional en ese escenario.
