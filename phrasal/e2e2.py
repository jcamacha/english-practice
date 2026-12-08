"""Prueba end-to-end de las funciones nuevas: SRS, criterio de repaso y grafo.

Se ejecuta dentro de browser_exec:
    exec(open(r"...\\phrasal\\e2e2.py").read())

Tolerante a nombres de clase: busca por texto y por estructura, no por CSS exacto.
"""
import time

URL = "file:///C:/Users/juanp/Documents/Proyectos/english-practice/phrasal-cloud.html"
new_tab(URL)
wait_for_load()
time.sleep(2.0)
cdp("Page.bringToFront")

fallos = []

# warm-up: el primer wheel se pierde si el layout aún no enganchó listeners
js("""(() => { const e = document.getElementById('escenario'); const r = e.getBoundingClientRect();
  e.dispatchEvent(new WheelEvent('wheel', { deltaY: 0, clientX: r.left + r.width/2,
    clientY: r.top + r.height/2, bubbles: true, cancelable: true })); })()""")
time.sleep(0.4)


def revisar(cond, msg):
    if not cond:
        fallos.append(msg)
    return cond


# --- 1. criterios y aristas ---
base = js("""({
  criterios: Array.from(document.querySelectorAll('.criterio')).map(t => (t.dataset.criterio || t.textContent).trim()),
  nodos: document.querySelectorAll('#nube .nodo').length,
  aristas: document.querySelectorAll('.arista').length,
})""")
print("criterios:", base["criterios"])
print("nodos:", base["nodos"], "| aristas:", base["aristas"])
revisar(len(base["criterios"]) >= 7, f"solo {len(base['criterios'])} criterios, se esperan 7")
revisar(base["nodos"] == 72, f"{base['nodos']} nodos visibles, se esperan 72")
revisar(base["aristas"] > 0, "no hay aristas dibujadas")
revisar(base["aristas"] <= 400, f"demasiadas aristas: {base['aristas']}")

# --- 2. zoom con rueda ---
antes = js("getComputedStyle(document.getElementById('nube')).transform")
js("""(() => {
  const esc = document.getElementById('escenario');
  const r = esc.getBoundingClientRect();
  esc.dispatchEvent(new WheelEvent('wheel', { deltaY: -240, clientX: r.left + r.width/2,
    clientY: r.top + r.height/2, bubbles: true, cancelable: true }));
})()""")
time.sleep(0.5)
despues = js("getComputedStyle(document.getElementById('nube')).transform")
print("transform antes:", antes[:40], "| después:", despues[:40])
revisar(antes != despues, "la rueda no cambió el zoom")

# reset con doble clic
js("""(() => { const esc = document.getElementById('escenario');
  esc.dispatchEvent(new MouseEvent('dblclick', { bubbles: true })); })()""")
time.sleep(0.4)

# --- 3. criterio repaso ---
js("""(() => { const t = Array.from(document.querySelectorAll('.criterio'))
  .find(x => /repaso/i.test(x.dataset.criterio || x.textContent)); if (t) t.click(); })()""")
time.sleep(0.7)
repaso = js("""({
  nodos: document.querySelectorAll('#nube .nodo').length,
  leyenda: (document.querySelector('#resumen') || {}).textContent || '',
  boton: Array.from(document.querySelectorAll('button')).some(b => /empezar repaso|nada pendiente/i.test(b.textContent)),
})""")
print("criterio repaso:", repaso)
revisar(repaso["nodos"] == 72, f"el criterio repaso muestra {repaso['nodos']} nodos")
revisar(repaso["boton"], "no hay botón de empezar repaso")

# --- 4. SRS: calificar un verbo y comprobar persistencia ---
js("try { localStorage.removeItem('pv-srs-v1'); } catch (e) {}")
js("""(() => { const t = Array.from(document.querySelectorAll('.criterio'))
  .find(x => /gramatica/i.test(x.dataset.criterio || x.textContent)); if (t) t.click(); })()""")
time.sleep(0.5)
js("document.querySelector('#nube .nodo').click()")
time.sleep(0.6)
etiquetas = js("Array.from(document.querySelectorAll('#panel button')).map(b => b.textContent.trim())")
print("botones de la ficha:", [e for e in etiquetas if "copiar" not in e.lower()][:8])
calificado = js("""(() => {
  const b = Array.from(document.querySelectorAll('#panel button'))
    .find(x => /dominado/i.test(x.textContent));
  if (!b) return false;
  b.click();
  return true;
})()""")
time.sleep(0.5)
estado = js("(() => { try { return localStorage.getItem('pv-srs-v1'); } catch (e) { return null; } })()")
print("pv-srs-v1:", (estado or "")[:120])
revisar(calificado, "no hay botón 'Dominado' en la ficha")
revisar(bool(estado) and "due" in (estado or ""), "la calificación no se guardó en pv-srs-v1")

# --- 5. solapes con el grafo (los 8 criterios) ---
MEDIR = """(() => {
  const nodos = Array.from(document.querySelectorAll('#nube .nodo'));
  const r = nodos.map(e => e.getBoundingClientRect());
  let solapes = 0;
  for (let i = 0; i < r.length; i++)
    for (let j = i + 1; j < r.length; j++) {
      const a = r[i], b = r[j];
      if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) solapes++;
    }
  const esc = document.getElementById('escenario').getBoundingClientRect();
  const fuera = r.filter(q => q.left < esc.left - 2 || q.right > esc.right + 2
                            || q.top < esc.top - 2 || q.bottom > esc.bottom + 2).length;
  return { solapes, fuera };
})()"""
tabs = js("document.querySelectorAll('.criterio').length")
for i in range(tabs):
    js(f"document.querySelectorAll('.criterio')[{i}].click()")
    time.sleep(0.45)
    m = js(MEDIR)
    if m["solapes"] or m["fuera"]:
        fallos.append(f"criterio {i}: {m['solapes']} solapes, {m['fuera']} fuera")

print("\n=== RESULTADO ===")
if fallos:
    print(f"FALLAN {len(fallos)}:")
    for f in fallos:
        print("  -", f)
else:
    print("TODO OK: 7 criterios, aristas, zoom, SRS persistente, cero solapes")
