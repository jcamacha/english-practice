# english-practice

App personal para practicar inglés y chino en un solo archivo HTML, sin servidor
ni build en el navegador. Todo el contenido vive en JavaScript y el CSS se
compila a `index.html` con `build.py`.

**En línea:** https://jcamacha.github.io/english-practice/

## Qué hay

- **`index.html`** — la app completa:
  - **Escritura** — 140 tareas de creación libre. Escribes, copias un prompt y la IA te corrige.
  - **Chunks** — nube de 100 bloques del inglés hablado, agrupables por seis criterios.
  - **Phrasal verbs** — índice de 120 verbos por partícula, con ficha, trampa frecuente y dos ejercicios.
  - **语法 Gramática** — 14 temas de chino desde HSK2, 34 tareas con molde, vocabulario con pinyin y dos modelos. Cada tema arranca en nivel 10 y el medidor registra dónde se rompe.
  - **词块 / 汉字** — dos nubes de chino: 60 chunks de conversación y 90 caracteres de alta frecuencia.
- **`phrasal-cloud.html`** — la app de la nube de phrasal verbs con grafo, ficha lateral
  y repaso espaciado (SM-2). Es el módulo original, conservado aparte.

## Cómo se construye

```bash
python build.py          # fuentes/ -> index.html
python phrasal/build.py  # phrasal/ -> phrasal-cloud.html
```

Los dos son deterministas: correr el build dos veces da el mismo `sha256`.
`build.py` valida la sintaxis de cada bloque con `node --check` antes de escribir
y comprueba que estén los marcadores del shell; si falta uno, falla.

## Estructura

```
fuentes/    todo lo editable del artefacto principal (datos, motores, CSS, shell)
phrasal/    la app de la nube de verbos (datos, motor, shell propio)
```

## Notas

- No hay dependencias ni red en tiempo de ejecución, salvo las fuentes de Google
  (con respaldo al sistema si no cargan).
- El progreso se guarda en `localStorage`, por módulo, para no mezclar borradores.
- El empaquetado de las nubes usa un índice espacial: 120 nodos se repintan en
  ~100 ms. El criterio «verbo base» (23 grupos) es el caso lento, ~350 ms.
- El chino está escrito a mano; la estructura se valida por código, pero los tonos
  y la naturalidad conviene revisarlos con un hablante antes de estudiarlos en serio.
