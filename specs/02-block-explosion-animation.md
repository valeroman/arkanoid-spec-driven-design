# Spec 02 — Animación de Explosión al Destruir Bloques

- **Estado:** Implementado
- **Fecha:** 2026-05-23
- **Dependencias:** Spec 01 (MVP Arkanoid jugable, aprobado)
- **Objetivo:** Reproducir la animación de explosión del spritesheet en la posición de cada bloque destruido, permitiendo múltiples explosiones simultáneas, sin alterar la lógica de colisiones existente.

---

## Scope

### Dentro del spec

- Al destruir un bloque, iniciar su animación de explosión en la posición del bloque
- La animación usa `EXPLOSION_FRAMES[color]` del spritesheet (4 frames por color) renderizados con `drawFrame(ctx, frame, x, y, w, h)`
- Las explosiones son puramente visuales: el bloque deja de ser colisionable inmediatamente (sin cambios al comportamiento actual)
- Múltiples explosiones corren en paralelo sin limitación de cantidad
- Cada explosión dura 4 frames × 150 ms = 600 ms; al terminar desaparece
- La explosión se renderiza en la misma área del bloque (72×24 px)
- Las explosiones persisten correctamente entre cambios de phase (ej. si el último bloque destruido activa `won`, la explosión igual termina de dibujarse)

### Fuera de este spec

- Sonidos (break-sound.mp3)
- Power-ups o efectos visuales de otro tipo
- Animación de la bola o el paddle
- Persistencia o puntaje relacionado con combos

---

## Modelo de Datos

### Cambio en `gameState`

Se añade un array `explosions` al estado existente:

```js
{
  phase:      'waiting' | 'playing' | 'won' | 'lost',
  lives:      Number,
  score:      Number,
  paddle:     { x, y },
  ball:       { x, y, vx, vy },
  blocks:     [{ x, y, color, alive }],
  explosions: [{ x, y, color, startedAt }]  // ← nuevo
}
```

### Estructura de cada explosión

| Campo       | Tipo   | Descripción                                              |
| ----------- | ------ | -------------------------------------------------------- |
| `x`         | Number | Posición izquierda del bloque destruido (px)             |
| `y`         | Number | Posición superior del bloque destruido (px)              |
| `color`     | String | Color del bloque; clave para `EXPLOSION_FRAMES[color]`   |
| `startedAt` | Number | Timestamp `performance.now()` del momento de destrucción |

### Cálculo del frame en tiempo de render

```js
const elapsed = performance.now() - explosion.startedAt;
const frameIndex = Math.floor(elapsed / 150); // 0–3
const frame = EXPLOSION_FRAMES[explosion.color][frameIndex];
drawFrame(ctx, frame, explosion.x, explosion.y, 72, 24);
```

Las explosiones con `frameIndex >= 4` se eliminan del array antes de dibujar.

### `initState`

`explosions` se inicializa como `[]` en `initState()` (incluido al reiniciar).

---

## Plan de Implementación

1. **Inicialización.** En `initState()`, añadir `explosions: []` al objeto `gameState`. El array se resetea automáticamente al reiniciar.

2. **Generar explosión al destruir bloque.** En el punto donde se marca `block.alive = false`, añadir inmediatamente:

   ```js
   gameState.explosions.push({
     x: block.x,
     y: block.y,
     color: block.color,
     startedAt: performance.now(),
   });
   ```

   La colisión no cambia; el bloque queda no colisionable en el mismo frame.

3. **Purgar explosiones expiradas en el update.** Al inicio de cada frame en la función de update, filtrar el array:

   ```js
   gameState.explosions = gameState.explosions.filter(
     (e) => performance.now() - e.startedAt < 600,
   );
   ```

   Esto corre en todo momento, independientemente de `phase`.

4. **Renderizar explosiones en el draw.** Después de dibujar los bloques (vivos) y antes del HUD, iterar `gameState.explosions`:
   ```js
   for (const e of gameState.explosions) {
     const frameIndex = Math.floor((performance.now() - e.startedAt) / 150);
     const frame = EXPLOSION_FRAMES[e.color][frameIndex];
     if (frame) drawFrame(ctx, frame, e.x, e.y, 72, 24);
   }
   ```
   El guard `if (frame)` protege contra el edge case en que el purge y el render caigan en el mismo frame con índice 4.

---

## Criterios de Aceptación

- [x] Al destruir un bloque, aparece una animación de explosión del color correspondiente en su posición exacta.
- [x] La animación muestra los 4 frames de `EXPLOSION_FRAMES[color]` en orden, 150 ms por frame.
- [x] La animación desaparece completamente a los 600 ms de iniciarse.
- [x] Si la bola destruye varios bloques en el mismo frame o en frames consecutivos, todas las explosiones se reproducen en paralelo sin interferirse.
- [x] El bloque destruido deja de ser colisionable en el mismo frame en que se inicia la animación (comportamiento actual no regresado).
- [x] Las explosiones siguen reproduciéndose aunque `phase` cambie a `won` o `lost` durante la animación.
- [x] Al reiniciar el juego, `explosions` queda vacío y no hay animaciones residuales.
- [x] No hay errores en consola relacionados con frames fuera de rango de `EXPLOSION_FRAMES`.

---

## Decisiones Tomadas y Descartadas

| Decisión                           | Elegido                               | Descartado                                             | Motivo                                                                                       |
| ---------------------------------- | ------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| Colisionabilidad durante animación | Bloque no colisionable inmediatamente | Mantener colisión mientras dura la explosión           | Consistente con el comportamiento del MVP; simplifica la lógica                              |
| Almacenamiento de explosiones      | Array `explosions` en `gameState`     | Datos en el propio objeto bloque (`block.explodingAt`) | Separación clara entre estado lógico (bloques) y estado visual (explosiones)                 |
| Referencia temporal                | `performance.now()`                   | Contador de frames                                     | `performance.now()` es independiente del frame rate; la duración de 150 ms/frame es absoluta |
| Purga de explosiones               | En el update, antes del draw          | En el draw                                             | El array queda limpio antes de renderizar; evita iterar entradas expiradas                   |
| Escala del sprite de explosión     | 72×24 px (igual que el bloque)        | Tamaño cuadrado centrado en el bloque                  | Simplicidad; no requiere calcular offsets adicionales                                        |
| Sonido                             | Excluido de este spec                 | `break-sound.mp3` disponible en assets                 | Fuera del alcance; se reserva para un spec dedicado a audio                                  |

---

## Riesgos Identificados

1. **Distorsión visual por escala no uniforme.** Los frames de `EXPLOSION_FRAMES` son recortes del spritesheet diseñados para bloques de 32×16 px. Al escalarlos a 72×24 px se mantiene la proporción 2:1, por lo que no debería haber distorsión. Si visualmente no queda bien, ajustar el tamaño de render en el paso 4 del plan es el único cambio necesario.

2. **`performance.now()` llamado dos veces por frame** (en purge y en draw). Los valores diferirán por microsegundos; irrelevante en práctica, pero si se quisiera consistencia exacta se puede capturar `const now = performance.now()` una sola vez al inicio del game loop y pasarlo a update y draw.
