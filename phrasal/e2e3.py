"""Test de aceptación del rediseño del grafo (iteración 2).

Ejecutar dentro de browser_exec. Verifica los defectos reportados:
zoom invertido, reset roto, exceso de aristas, legibilidad y grupos del repaso.
"""
import time

URL = "file:///C:/Users/juanp/Documents/Proyectos/english-practice/phrasal-cloud.html"
new_tab(URL)
wait_for_load()
time.sleep(2.0)          # la nube se dibuja y engancha listeners después del primer layout
cdp("Page.bringToFront")
fallos = []


def calentar():
    """Primer wheel a veces se pierde: se descarta y se mide sobre estado estable."""
    js("""(() => {
      const e = document.getElementById('escenario');
      const r = e.getBoundingClientRect();
      e.dispatchEvent(new WheelEvent('wheel', { deltaY: 0, clientX: r.left + r.width/2,
        clientY: r.top + r.height/2, bubbles: true, cancelable: true }));
    })()""")
    time.sleep(0.3)


calentar()


def check(cond, msg):
    if not cond:
        fallos.append(msg)


def escala():
    t = js("getComputedStyle(document.getElementById('nube')).transform")
    if t.startswith("matrix("):
        return float(t[7:].split(",")[0])
    return 1.0


def rueda(delta):
    js(f"""(() => {{
      const esc = document.getElementById('escenario');
      const r = esc.getBoundingClientRect();
      esc.dispatchEvent(new WheelEvent('wheel', {{ deltaY: {delta},
        clientX: r.left + r.width/2, clientY: r.top + r.height/2,
        bubbles: true, cancelable: true }}));
    }})()""")
    time.sleep(0.4)


# --- zoom ---
inicial = escala()
rueda(-300)
acercado = escala()
rueda(300)
alejado = escala()
print(f"zoom: inicial {inicial:.3f} | rueda arriba {acercado:.3f} | rueda abajo {alejado:.3f}")
check(acercado > inicial, f"la rueda hacia arriba no acerca ({inicial:.3f} -> {acercado:.3f})")
check(alejado <= acercado, "la rueda hacia abajo no aleja")
check(0.69 <= alejado <= 2.61, f"zoom fuera de límites: {alejado:.3f}")

js("document.getElementById('escenario').dispatchEvent(new MouseEvent('dblclick', { bubbles: true }))")
time.sleep(0.5)
tras_reset = escala()
trans = js("getComputedStyle(document.getElementById('nube')).transform")
print("tras doble clic:", trans)
check(abs(tras_reset - 1.0) < 0.01, f"el doble clic no restablece (escala {tras_reset:.3f})")
check(trans.startswith("matrix(1, 0, 0, 1, 0, 0)") or trans == "none",
      f"queda traslación tras el reset: {trans}")

# --- aristas y anclajes ---
conteo = js("""({
  aristas: document.querySelectorAll('.arista').length,
  anclajes: document.querySelectorAll('.arista-ancla').length,
  leyenda: /mismo verbo base|misma partícula|opuestas/i.test(document.body.innerText),
})""")
print("aristas:", conteo["aristas"], "| anclajes:", conteo["anclajes"], "| leyenda:", conteo["leyenda"])
check(80 <= conteo["aristas"] <= 140, f"aristas fuera de rango: {conteo['aristas']}")
check(conteo["leyenda"], "no hay leyenda que explique las aristas")
check(conteo["anclajes"] >= conteo["aristas"] * 2, "faltan puntos de anclaje (se esperan 2 por arista)")

# --- legibilidad ---
leg = js("""(() => {
  const n = Array.from(document.querySelectorAll('#nube .nodo'));
  const cs = n.map(e => parseFloat(getComputedStyle(e).opacity));
  const fs = n.map(e => parseFloat(getComputedStyle(e).fontSize));
  return { minOpacidad: Math.min(...cs), minFuente: Math.min(...fs), n: n.length };
})()""")
print("legibilidad:", leg)
check(leg["minOpacidad"] >= 0.75, f"algún nodo con opacidad {leg['minOpacidad']:.2f} < 0.75")
check(leg["minFuente"] >= 11, f"algún nodo con fuente {leg['minFuente']}px < 11")

# --- grupos del repaso ---
js("""(() => { const t = Array.from(document.querySelectorAll('.criterio'))
  .find(x => /repaso/i.test(x.dataset.criterio || x.textContent)); t && t.click(); })()""")
time.sleep(0.8)
grupos = js("""(() => {
  const etiquetas = Array.from(document.querySelectorAll('#nube [class*=grupo], #nube .etiqueta-grupo, .grupo-label'))
    .map(e => e.textContent.trim()).filter(Boolean);
  return [...new Set(etiquetas)];
})()""")
print("grupos del repaso:", grupos)
check(len(grupos) >= 3, f"solo {len(grupos)} grupos en repaso: {grupos}")

print("\n=== RESULTADO ===")
print("FALLOS:", fallos if fallos else "ninguno")
