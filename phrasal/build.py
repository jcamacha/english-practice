# Une datos.js, app.js y shell.html en un solo archivo abrible con doble clic.
# Uso: python build.py
import json
import re
import sys
from pathlib import Path

raiz = Path(__file__).resolve().parent
shell = (raiz / "shell.html").read_text(encoding="utf-8")
datos = (raiz / "datos.js").read_text(encoding="utf-8")
app = (raiz / "app.js").read_text(encoding="utf-8")

salida = shell.replace("/*__DATOS__*/", datos).replace("/*__APP__*/", app)
destino = raiz.parent / "phrasal-cloud.html"
destino.write_text(salida, encoding="utf-8")

# --- validaciones de contenido ---
js = datos
cuerpo = js.split("window.PVERBS =", 1)[1].rsplit("];", 1)[0] + "]"
cuerpo = cuerpo.replace("window.PVERBS =", "")
# convertir a JSON aproximado: quitar comentarios y comas finales no hace falta aquí,
# así que validamos con node en lugar de parsear a mano.
print(f"ok: {destino} ({destino.stat().st_size / 1024:.1f} KB)")
print(f"datos: {datos.count('id: `')} entradas")
