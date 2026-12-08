"""Prueba end-to-end de phrasal-cloud.html ejecutada a través de browser_exec.

No se corre con `python`: este archivo se lee y se ejecuta dentro de una llamada
a browser_exec, que provee js(), cdp(), new_tab(), wait_for_load(), click_at_xy().

Uso desde Hermes:
    exec(open(r"...\\phrasal\\e2e.py").read())

Cubre lo que node no puede ver: solapes en la nube, la ficha, el botón de
copiar prompt y el modo móvil.
"""
import time

M = 1  # margen de tolerancia en px para comparar rectángulos
URL = "file:///C:/Users/juanp/Documents/Proyectos/english-practice/phrasal-cloud.html"

new_tab(URL)
wait_for_load()
time.sleep(1.2)
cdp("Page.bringToFront")

fallos = []

base = js("({verbos: window.PVERBS.length, criterios: document.querySelectorAll('.criterio').length,"
          " nodos: document.querySelectorAll('#nube .nodo').length})")
print("estado inicial:", base)
if base["verbos"] < 60:
    fallos.append(f"se esperaban >=60 verbos, hay {base['verbos']}")

MEDIR = """(() => {
  const nodos = Array.from(document.querySelectorAll('#nube .nodo'));
  const r = nodos.map(e => e.getBoundingClientRect());
  let solapes = 0;
  for (let i = 0; i < r.length; i++) {
    for (let j = i + 1; j < r.length; j++) {
      const a = r[i], b = r[j];
      if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) solapes++;
    }
  }
  const esc = document.getElementById('escenario').getBoundingClientRect();
  const fuera = r.filter(q => q.left < esc.left - 2 || q.right > esc.right + 2
                            || q.top < esc.top - 2 || q.bottom > esc.bottom + 2).length;
  return { nodos: nodos.length, solapes, fuera };
})()"""

tabs = js("Array.from(document.querySelectorAll('.criterio')).map(t => t.dataset.criterio || t.textContent.trim())")
print("criterios:", tabs)
for i, nombre in enumerate(tabs):
    js(f"document.querySelectorAll('.criterio')[{i}].click()")
    time.sleep(0.45)
    m = js(MEDIR)
    print(f"  {nombre}: {m}")
    if m["solapes"] or m["fuera"]:
        fallos.append(f"{nombre}: {m['solapes']} solapes, {m['fuera']} fuera")

# --- ficha + botón de copiar prompt ---
js("document.querySelector('.criterio').click()")
time.sleep(0.3)
js("document.querySelector('#nube .nodo').click()")
time.sleep(0.5)

estado_ficha = js("""(() => {
  window.__copiado = null;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText = t => { window.__copiado = t; return Promise.resolve(); };
  }
  const oe = document.execCommand.bind(document);
  document.execCommand = c => {
    if (c === 'copy') {
      const a = document.activeElement;
      const v = a && (a.value !== undefined ? a.value : a.textContent);
      if (v) window.__copiado = v;
    }
    return oe(c);
  };
  const areas = Array.from(document.querySelectorAll('#panel textarea'));
  const botones = Array.from(document.querySelectorAll('#panel button')).map(b => b.textContent.trim());
  return { areas: areas.length, botonesConCopiar: botones.filter(t => /copiar/i.test(t)) };
})()""")
print("ficha:", estado_ficha)
if estado_ficha["areas"] < 2:
    fallos.append(f"la ficha tiene {estado_ficha['areas']} textareas, se esperan 2")
if not estado_ficha["botonesConCopiar"]:
    fallos.append("no hay botón de copiar en la ficha")

# guardia de vacío
js("""(() => {
  const b = Array.from(document.querySelectorAll('#panel button')).find(x => /copiar/i.test(x.textContent));
  const a = document.querySelector('#panel textarea');
  a.value = ''; a.dispatchEvent(new Event('input', { bubbles: true }));
  window.__copiado = null; b.click();
})()""")
time.sleep(0.4)
vacio = js("({copiado: window.__copiado})")
if vacio["copiado"]:
    fallos.append("el botón copió algo con el textarea vacío")
else:
    print("  guardia de vacío: ok")

# copia real
texto = "Last summer I set off at dawn and got to the coast before noon."
js(f"""(() => {{
  const a = document.querySelector('#panel textarea');
  a.value = {texto!r}; a.dispatchEvent(new Event('input', {{ bubbles: true }}));
  window.__copiado = null;
  const b = Array.from(document.querySelectorAll('#panel button')).find(x => /copiar/i.test(x.textContent));
  b.click();
}})()""")
time.sleep(0.5)
copiado = js("window.__copiado") or ""
print("  prompt copiado:", (copiado[:90] + "...") if copiado else "VACIO")
for esperado in (texto, "Phrasal verb", "Revisa en este orden", "no inventes errores"):
    if esperado.lower() not in copiado.lower():
        fallos.append(f"el prompt no contiene: {esperado}")

# --- móvil ---
cdp("Emulation.setDeviceMetricsOverride", width=390, height=844, deviceScaleFactor=2, mobile=True)
time.sleep(0.6)
js("window.dispatchEvent(new Event('resize'))")
time.sleep(0.6)
movil = js("""(() => {
  const nodos = Array.from(document.querySelectorAll('#nube .nodo'));
  const desborde = document.documentElement.scrollWidth - window.innerWidth;
  return { nodos: nodos.length, desborde };
})()""")
print("móvil:", movil)
if movil["desborde"] > 2:
    fallos.append(f"desborde horizontal en móvil: {movil['desborde']}px")
cdp("Emulation.clearDeviceMetricsOverride")

errores = js("window.__err || []")
if errores:
    fallos.append(f"errores de consola: {errores}")

print("\n=== RESULTADO ===")
if fallos:
    print(f"FALLAN {len(fallos)} comprobaciones:")
    for f in fallos:
        print("  -", f)
else:
    print("TODO OK: nube sin solapes, ficha con 2 prácticas, botón copia el prompt y no copia vacío, móvil sin desborde")
