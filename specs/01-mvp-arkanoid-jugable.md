# Spec 01 — MVP Arkanoid Jugable

- **Estado:** Implementado
- **Fecha:** 2026-05-23
- **Dependencias:** ninguna (primera spec)
- **Objetivo:** Implementar un juego Arkanoid completo y jugable en un solo `index.html` con canvas, física de bola, paddle controlable por mouse y teclado, bloques destructibles, 3 vidas, puntuación y overlays de victoria/game over.

---

## Scope

### Dentro del MVP

- Canvas 800×600 px con game loop usando `requestAnimationFrame`
- Paddle controlable simultáneamente con mouse y teclas ←/→
- Bola con física de rebote (paredes, techo, paddle)
- Bola pegada al paddle al inicio y tras perder vida; se lanza con clic o barra espaciadora
- Layout fijo: 10 columnas × 6 filas de bloques (colores del spritesheet)
- Colisiones: bola–paddle, bola–bloques, bola–paredes
- Sistema de 3 vidas; se pierde una cuando la bola cae por debajo del paddle
- Puntuación: 10 puntos por bloque destruido, visible en pantalla
- Overlay de victoria cuando se destruyen todos los bloques
- Overlay de game over cuando se agotan las 3 vidas
- Botón "Reiniciar" en el overlay para volver a empezar

### Fuera del MVP

- Pantalla de inicio
- Múltiples niveles
- Power-ups
- Persistencia de high score
- Controles táctiles/mobile
- Pausa
- Ajustes de dificultad
- Animación de explosión al destruir bloques
- Sonidos

---

## Modelo de Datos

### Constantes

```js
CANVAS_W = 800;
CANVAS_H = 600;
COLS = 10;
ROWS = 6;
BLOCK_W = 72; // bloque renderizado (escala sobre los 32px del spritesheet)
BLOCK_H = 24; // bloque renderizado (escala sobre los 16px del spritesheet)
BLOCK_GAP = 4; // píxeles entre bloques
BLOCK_OFFSET_X = 16; // margen izquierdo de la cuadrícula
BLOCK_OFFSET_Y = 60; // margen superior de la cuadrícula
BLOCK_COLORS = ["red", "hotpink", "magenta", "cyan", "yellow", "green"]; // una por fila
PADDLE_W = 162;
PADDLE_H = 14;
BALL_R = 8;
BALL_SPEED = 5;
```

### Estado del juego (`gameState`)

```js
{
  phase: 'waiting' | 'playing' | 'won' | 'lost',
  lives: Number,
  score: Number,
  paddle: { x, y },
  ball:   { x, y, vx, vy },
  blocks: [{ x, y, color, alive }]
}
```

### Notas

- `phase: 'waiting'` = bola pegada al paddle, esperando lanzamiento.
- Al destruir un bloque se marca `alive: false`; simplemente deja de dibujarse y colisionarse.
- El paddle se posiciona verticalmente fijo a 40 px del borde inferior.

---

## Plan de Implementación

1. **Scaffold HTML.** Crear `index.html` con canvas 800×600, CSS de centrado, e incluir `assets/spritesheet.js` antes del código del juego. Inicializar `gameState` y arrancar el game loop con `requestAnimationFrame`.

2. **Paddle.** Renderizar el sprite `'paddle'` y moverlo con mouse (`mousemove`) y teclas ←/→ simultáneamente. Clampear al ancho del canvas.

3. **Bola — movimiento básico.** Renderizar el sprite `'ball'` y moverla en `playing` phase con `vx`/`vy`. Rebotar en paredes laterales y techo.

4. **Colisión bola–paddle.** Detectar impacto y reflejar `vy`. El ángulo de salida varía según dónde golpee el paddle (centro → recto, bordes → más diagonal).

5. **Fase `waiting` y lanzamiento.** En `waiting`, la bola viaja pegada al centro del paddle. Al hacer clic o presionar espacio, `phase → 'playing'` y se asigna el vector inicial.

6. **Grid de bloques.** Generar el array de 60 bloques (10×6) con posiciones y colores por fila. Renderizar solo los `alive`.

7. **Colisión bola–bloque.** Al colisionar, marcar `alive = false` y sumar 10 puntos.

8. **Vidas.** Si la bola sale por el borde inferior: `lives--`, `phase → 'waiting'`. Si `lives === 0`, `phase → 'lost'`.

9. **Condición de victoria.** Si todos los bloques tienen `alive = false`, `phase → 'won'`.

10. **Overlays.** En phase `won`/`lost`, dibujar un overlay semitransparente con mensaje y botón "Reiniciar" que resetea `gameState` y vuelve a `waiting`.

11. **HUD.** Mostrar score y vidas restantes en todo momento sobre el canvas (texto plano, sin sprites).

---

## Criterios de Aceptación

- [ ] El canvas mide exactamente 800×600 px y se centra en pantalla.
- [ ] El paddle se mueve con el mouse y con ←/→ simultáneamente sin conflicto.
- [ ] El paddle no sale de los bordes del canvas.
- [ ] Al iniciar, la bola está pegada al paddle y no se mueve.
- [ ] La bola se lanza al hacer clic o presionar espacio.
- [ ] La bola rebota correctamente en paredes laterales, techo y paddle.
- [ ] El ángulo de rebote en el paddle varía según el punto de impacto.
- [ ] Los bloques se renderizan en una cuadrícula de 10×6 con un color distinto por fila.
- [ ] Al destruir un bloque desaparece inmediatamente y el score sube 10 puntos.
- [ ] El score y las vidas se muestran visibles en todo momento sobre el canvas.
- [ ] Al caer la bola por el borde inferior se descuenta una vida y la bola vuelve al paddle.
- [ ] Con 0 vidas aparece el overlay de "Game Over" con botón "Reiniciar".
- [ ] Al destruir todos los bloques aparece el overlay de "Victoria" con botón "Reiniciar".
- [ ] El botón "Reiniciar" resetea el juego completo (bloques, vidas, score) y vuelve a `waiting`.
- [ ] El juego funciona servido desde HTTP local (`npx serve .`) en Chrome/Firefox.

---

## Decisiones Tomadas y Descartadas

| Decisión                 | Elegido                                      | Descartado                               | Motivo                                                                          |
| ------------------------ | -------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------- |
| Pantallas de navegación  | Solo overlay de victoria/game over en canvas | Pantalla de inicio separada              | Reduce complejidad; el juego arranca directo                                    |
| Niveles                  | Un solo nivel fijo                           | Múltiples niveles                        | Fuera del alcance del MVP                                                       |
| Controles                | Mouse y teclado simultáneos                  | Solo uno de los dos                      | Mejor experiencia sin costo extra                                               |
| Animación de destrucción | Bloque desaparece inmediatamente             | Animación de explosión del spritesheet   | Suficiente para MVP; el spritesheet tiene los frames listos para un spec futuro |
| Sonidos                  | Sin audio                                    | ball-bounce.mp3 y break-sound.mp3        | Fuera del alcance del MVP; assets disponibles para spec futuro                  |
| Puntuación               | 10 puntos por bloque, sin persistencia       | High score guardado en localStorage      | Fuera del alcance del MVP                                                       |
| Escala de bloques        | 72×24 px renderizados                        | Tamaño nativo del spritesheet (32×16 px) | Tamaño nativo resulta demasiado pequeño para un canvas 800×600                  |

---

## Riesgos Identificados

1. **Coordenadas del mouse relativas al canvas.** `mousemove` devuelve coordenadas relativas a la ventana. Hay que usar `canvas.getBoundingClientRect()` para convertirlas correctamente; si no, el paddle se desplaza de forma incorrecta cuando el canvas está centrado.

2. **Bola atrapada en rebote horizontal infinito.** Si `vy` llega a ser 0 o casi 0, la bola rebota lateralmente para siempre. Mitigación: fijar un ángulo mínimo de `vy` al lanzar y al rebotar en el paddle.

3. **Tunneling en colisiones.** A BALL_SPEED=5 px/frame el riesgo es bajo, pero si el jugador modifica la velocidad en código podría atravesar bloques o el paddle. No es crítico para el MVP pero hay que documentarlo.

4. **Calidad visual del sprite escalado.** Los bloques se escalan de 32×16 a 72×24 px. Si el canvas usa el modo de interpolación por defecto puede verse borroso. Mitigación: aplicar `ctx.imageSmoothingEnabled = false` antes de dibujar.
