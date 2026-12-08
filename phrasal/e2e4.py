"""Aceptación de la iteración 3: nodos circulares, auto-ajuste y aristas activas.

Ejecutar dentro de browser_exec.
"""
import time

URL = "file:///C:/Users/juanp/Documents/Proyectos/english-practice/phrasal-cloud.html"
new_tab(URL)
wait_for_load()
time.sleep(1.5)
cdp("Page.bringToFront")
# el override debe aplicarse DESPUÉS de crear la pestaña, o no llega al target
cdp("Emulation.setDeviceMetricsOverride", width=1440, height=950, deviceScaleFactor=1, mobile=False)
time.sleep(0.8)
js("window.dispatchEvent(new Event('resize'))")
time.sleep(0.8)
ancho = js("window.innerWidth")
if ancho < 1200:
    fallos.append(f"viewport no aplicado: {ancho}px")
fallos = []


def check(cond, msg):
    if not cond:
        fallos.append(msg)


def abrir_ficha(texto):
    encontrado = js(f"""(() => {{
      const n = Array.from(document.querySelectorAll('#nube .nodo'))
        .find(x => new RegExp('^' + {texto!r} + '$', 'i').test((x.querySelector('.etiqueta') || x).textContent.trim()));
      if (!n) return false;
      n.click(); return true;
    }})()""")
    if not encontrado:
        fallos.append(f"no encontré el nodo {texto}")
    time.sleep(1.2)


# --- 1. forma del nodo ---
forma = js("""(() => {
  const n = document.querySelector('#nube .nodo');
  if (!n) return null;
  const hijo = n.firstElementChild;
  const cs = hijo ? getComputedStyle(hijo) : null;
  const cn = getComputedStyle(n);
  return {
    hijos: n.children.length,
    radioHijo: cs ? cs.borderRadius : null,
    esCirculo: cs ? (parseFloat(cs.borderRadius) >= parseFloat(cs.width) / 2 - 1) : false,
    fondoNodo: cn.backgroundColor,
    bordeNodo: cn.borderTopWidth + ' ' + cn.borderTopStyle,
    texto: n.textContent.trim().slice(0, 20),
  };
})()""")
print("forma del nodo:", forma)
if forma:
    check(forma["esCirculo"], f"el hijo del nodo no es un circulo: radio {forma['radioHijo']}")
    check(forma["fondoNodo"] in ("rgba(0, 0, 0, 0)", "transparent"), f"el nodo sigue teniendo fondo: {forma['fondoNodo']}")
    check(forma["bordeNodo"].endswith("none") or forma["bordeNodo"].startswith("0px"), f"el nodo conserva borde de pildora: {forma['bordeNodo']}")

# --- 2. legibilidad ---
leg = js("""(() => {
  const n = Array.from(document.querySelectorAll('#nube .nodo'));
  return { minOp: Math.min(...n.map(e => parseFloat(getComputedStyle(e).opacity))),
           minFuente: Math.min(...n.map(e => parseFloat(getComputedStyle(e.querySelector('.etiqueta') || e).fontSize))) };
})()""")
print("legibilidad:", leg)
check(leg["minOp"] >= 0.84, f"opacidad minima {leg['minOp']}")
check(leg["minFuente"] >= 11, f"fuente minima {leg['minFuente']}")

# --- 3. auto-ajuste con la ficha abierta ---
abrir_ficha("turn up")
dentro = js("""(() => {
  const panel = document.getElementById('panel');
  const pr = panel.getBoundingClientRect();
  const esc = document.getElementById('escenario').getBoundingClientRect();
  const panelAbierto = pr.left < esc.right - 40 && pr.width > 100;
  if (!panelAbierto) return { error: 'el panel no se abrió', pr: Math.round(pr.left) };
  const limiteDerecho = Math.min(pr.left, esc.right);
  const nodos = Array.from(document.querySelectorAll('#nube .nodo'));
  const fuera = nodos.filter(e => {
    const r = e.getBoundingClientRect();
    return r.left < esc.left - 2 || r.right > limiteDerecho + 2 || r.top < esc.top - 2 || r.bottom > esc.bottom + 2;
  }).length;
  const activo = nodos.find(e => /turn up/.test(e.textContent));
  const ar = activo ? activo.getBoundingClientRect() : null;
  const tapado = ar ? (ar.right > pr.left + 1) : true;
  return { total: nodos.length, fuera, tapadoPorPanel: tapado, panelAbierto };
})()""")
print("con ficha abierta:", dentro)
check("fuera" in dentro and dentro["fuera"] == 0, f"{dentro['fuera']} nodos quedan fuera del area visible con la ficha abierta")
check(dentro.get("tapadoPorPanel") is False, "el nodo activo queda tapado por el panel")

# --- 4. aristas activas de los tres tipos ---
activas = js("""(() => {
  const porTipo = { base: 0, particula: 0, oposicion: 0 };
  document.querySelectorAll('.arista').forEach(a => {
    const c = (a.getAttribute('class') || '');
    const activa = /activa|resaltada|destacada|foco|highlight/.test(c) || parseFloat(getComputedStyle(a).opacity) > 0.7;
    if (!activa) return;
    if (/oposicion/.test(c)) porTipo.oposicion++;
    else if (/particula/.test(c)) porTipo.particula++;
    else if (/base/.test(c)) porTipo.base++;
  });
  return porTipo;
})()""")
print("aristas activas por tipo (turn up):", activas)
check(activas["base"] >= 1, "no se ilumina ninguna arista de verbo base")
check(activas["particula"] >= 1, "no se ilumina ninguna arista de particula (turn up comparte 'up')")

# --- 5. solapes con ficha cerrada, 7 criterios ---
js("""(() => { const b = Array.from(document.querySelectorAll('#panel button')).find(x => /cerrar|×/i.test(x.textContent.trim()));
  if (b) b.click(); })()""")
time.sleep(0.6)
MEDIR = """(() => { const n=Array.from(document.querySelectorAll('#nube .nodo')), r=n.map(e=>e.getBoundingClientRect());
 let s=0; for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++){const a=r[i],b=r[j];
 if(a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1)s++;}
 const e=document.getElementById('escenario').getBoundingClientRect();
 const f=r.filter(q=>q.left<e.left-2||q.right>e.right+2||q.top<e.top-2||q.bottom>e.bottom+2).length;
 return {solapes:s,fuera:f};})()"""
for i in range(js("document.querySelectorAll('.criterio').length")):
    js(f"document.querySelectorAll('.criterio')[{i}].click()")
    time.sleep(0.45)
    m = js(MEDIR)
    if m["solapes"] or m["fuera"]:
        fallos.append(f"criterio {i}: {m['solapes']} solapes / {m['fuera']} fuera")

print("\n=== RESULTADO ===")
print("FALLOS:", fallos if fallos else "ninguno")
