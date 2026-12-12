# Construye index.html: una sola página con los dos módulos.
#
#   fuentes/shell.html      estructura y CSS del cromo + ejercicios
#   fuentes/ejercicios.js   motor del módulo de escritura
#   fuentes/nube.js         motor de la nube (adaptado de phrasal/app.js)
#   fuentes/chino.css       CSS del módulo de chino
#   fuentes/chino.js        motor de chino (vocabulario + gramática)
#   fuentes/chino-*.js      datos de chino (caracteres, chunks, temas HSK2)
#   fuentes/chunks-datos.js dataset de chunks
#   fuentes/banco-*.js      mazos de creación libre (uno por tema)
#   fuentes/nube-shell.html CSS y HTML de la nube (copiado del módulo antiguo)
#   fuentes/limite.js       medidor de exigencia (metodología "al límite")
#   fuentes/phrasal.js      índice de partículas de phrasal verbs
#   fuentes/constelacion.js nubes de chino (chunks y hanzi)
#   fuentes/modulos.css     CSS de medidor, nubes de chino e índice de phrasal
#   phrasal/datos.js        los 72 phrasal verbs (window.PVERBS)
#
# El HTML de la raíz no se edita a mano: se regenera con este script.

import re
import subprocess
import sys
from pathlib import Path

raiz = Path(__file__).resolve().parent
fuentes = raiz / "fuentes"

# ---------------------------------------------------------------- nube: CSS
shell_nube = (fuentes / "nube-shell.html").read_text(encoding="utf-8")
bloque_css = re.search(r"<style>(.*?)</style>", shell_nube, re.S)
if not bloque_css:
    sys.exit("build: nube-shell.html no tiene bloque <style>")
css = bloque_css.group(1)

# Los selectores globales se acotan al contenedor del módulo para que no
# toquen el resto de la app (ambos módulos comparten documento).
css = css.replace(":root {", "#mod-nube {", 1)
css = css.replace("  body {\n", "  #mod-nube {\n", 1)
css = css.replace("  body.con-ficha { overflow: hidden; }\n", "")
css = css.replace(
    ":is(button, input, textarea, [tabindex]):focus-visible",
    "#mod-nube :is(button, input, textarea, [tabindex]):focus-visible",
)
css = css.replace(
    ":is(button, input, textarea, [tabindex]):focus:not(:focus-visible)",
    "#mod-nube :is(button, input, textarea, [tabindex]):focus:not(:focus-visible)",
)

# ---------------------------------------------------------------- nube: HTML
cuerpo = shell_nube.split("<body>", 1)[1].split("<script>", 1)[0]
cuerpo = re.sub(r'<header class="cabecera">.*?</header>\s*', "", cuerpo, flags=re.S)

cambios_html = [
    ('data-criterio="particula" aria-pressed="false">Partícula<',
     'data-criterio="funcion" aria-pressed="false">Función<'),
    ('data-criterio="verbo" aria-pressed="false">Verbo base<',
     'data-criterio="registro" aria-pressed="false">Registro<'),
    ('        <button class="criterio" data-criterio="sentido" aria-pressed="false">Literal / idiomático</button>\n', ""),
    ("mismo verbo base", "mismo registro"),
    ("misma partícula", "misma función"),
    ("partículas opuestas", "funciones opuestas"),
    ('placeholder="Buscar verbo…"', 'placeholder="Buscar chunk…"'),
    ('aria-label="Buscar phrasal verb"', 'aria-label="Buscar chunk"'),
    ('aria-label="Nube de phrasal verbs"', 'aria-label="Nube de chunks"'),
    ("clic en un verbo para abrir su ficha", "clic en un chunk para abrir su ficha"),
]
for viejo, nuevo in cambios_html:
    if viejo not in cuerpo:
        sys.exit(f"build: no encontré en el HTML de la nube: {viejo!r}")
    cuerpo = cuerpo.replace(viejo, nuevo)

# ---------------------------------------------------------------- chino: CSS
css_chino = (fuentes / "chino.css").read_text(encoding="utf-8")

# ---------------------------------------------------------------- datos + motores
partes_datos = []
archivos_chunks = sorted(fuentes.glob("chunks-*.js"))
for f in archivos_chunks:
    partes_datos.append(f.read_text(encoding="utf-8"))
for f in sorted(fuentes.glob("banco-*.js")):
    partes_datos.append(f.read_text(encoding="utf-8"))

if not partes_datos:
    sys.exit("build: no hay datos (falta chunks-datos.js o banco-*.js)")

partes_chino = [f.read_text(encoding="utf-8") for f in sorted(fuentes.glob("chino-*.js"))]
if not partes_chino:
    sys.exit("build: no hay datos de chino (falta chino-vocab.js o chino-gramatica.js)")
datos_chino = "\n".join(partes_chino)

datos = "\n".join(partes_datos)
motor_ejercicios = (fuentes / "ejercicios.js").read_text(encoding="utf-8")
motor_nube = (fuentes / "nube.js").read_text(encoding="utf-8")
motor_chino = (fuentes / "chino.js").read_text(encoding="utf-8")
motor_limite = (fuentes / "limite.js").read_text(encoding="utf-8")
motor_phrasal = (fuentes / "phrasal.js").read_text(encoding="utf-8")
motor_constelacion = (fuentes / "constelacion.js").read_text(encoding="utf-8")
# datos.js reasigna window.PVERBS y los bloques extra hacen concat, asi que
# datos.js tiene que ir primero o los verbos anadidos desaparecen.
archivos_phrasal = sorted((raiz / "phrasal").glob("datos*.js"), key=lambda f: (f.name != "datos.js", f.name))
datos_phrasal = "\n".join(f.read_text(encoding="utf-8") for f in archivos_phrasal)

css_modulos = (fuentes / "modulos.css").read_text(encoding="utf-8")
shell = (fuentes / "shell.html").read_text(encoding="utf-8")

# Los marcadores son el contrato con el shell: si falta uno, el motor o los datos
# no llegan al artefacto y la app se queda en blanco sin error visible.
for marcador in ["/*__CSS_NUBE__*/", "<!--__HTML_NUBE__-->", "/*__DATOS__*/", "/*__EJERCICIOS__*/",
                 "/*__NUBE__*/", "/*__CSS_CHINO__*/", "/*__CHINO_DATOS__*/", "/*__CHINO__*/",
                 "/*__CSS_MODULOS__*/", "/*__LIMITE__*/", "/*__PHRASAL_DATOS__*/", "/*__PHRASAL__*/",
                 "/*__CONSTELACION__*/"]:
    if marcador not in shell:
        sys.exit(f"build: falta el marcador {marcador} en fuentes/shell.html")

# ---------------------------------------------------------------- comprobación de sintaxis
temporal = raiz / ".agy" / "_check.js"
temporal.parent.mkdir(exist_ok=True)
for nombre, texto in [("datos", datos), ("ejercicios", motor_ejercicios), ("nube", motor_nube),
                      ("chino-datos", datos_chino), ("chino", motor_chino), ("limite", motor_limite),
                      ("phrasal", motor_phrasal), ("phrasal-datos", datos_phrasal),
                      ("constelacion", motor_constelacion)]:
    temporal.write_text(texto, encoding="utf-8")
    r = subprocess.run(["node", "--check", str(temporal)], capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit(f"build: error de sintaxis en {nombre}\n{r.stderr}")

# ---------------------------------------------------------------- salida
salida = (shell
          .replace("/*__CSS_NUBE__*/", css)
          .replace("<!--__HTML_NUBE__-->", cuerpo.strip())
          .replace("/*__DATOS__*/", datos)
          .replace("/*__EJERCICIOS__*/", motor_ejercicios)
          .replace("/*__NUBE__*/", motor_nube)
          .replace("/*__CSS_CHINO__*/", css_chino)
          .replace("/*__CHINO_DATOS__*/", datos_chino)
          .replace("/*__CHINO__*/", motor_chino)
          .replace("/*__CSS_MODULOS__*/", css_modulos)
          .replace("/*__LIMITE__*/", motor_limite)
          .replace("/*__PHRASAL_DATOS__*/", datos_phrasal)
          .replace("/*__PHRASAL__*/", motor_phrasal)
          .replace("/*__CONSTELACION__*/", motor_constelacion))

destino = raiz / "index.html"
destino.write_text(salida, encoding="utf-8", newline="\n")

print(f"ok: {destino} ({destino.stat().st_size / 1024:.0f} KB)")
print(f"mazos: {len(list(fuentes.glob('banco-*.js')))} · archivos de chunks: {len(archivos_chunks)}")
entradas_chino = datos_chino.count("id: '")
print(f"chino: {entradas_chino} entradas de vocabulario y tareas embebidas")
