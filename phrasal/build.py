# Une los dos modulos de la nube (phrasal verbs y chunks) en un solo archivo
# abrible con doble clic.
#
#   shell.html        cromo, pestanas y el HTML de los dos modulos
#   datos.js          los 72 phrasal verbs (window.PVERBS)
#   app.js            motor de la nube de verbos
#   ../fuentes/chunks-*.js   los 60 chunks (window.CHUNKS)
#   ../fuentes/nube.js       motor de la nube de chunks
#
# Los chunks y su motor no se copian aqui: se leen de ../fuentes, que es donde
# viven desde que la app de ejercicios los usa. Una sola copia de cada dato.
import subprocess
import sys
from pathlib import Path

raiz = Path(__file__).resolve().parent
hermanas = raiz.parent / "fuentes"

shell = (raiz / "shell.html").read_text(encoding="utf-8")
# datos.js reasigna window.PVERBS; los bloques extra hacen concat. Por eso
# datos.js va primero y el resto detrás, o se pierden los verbos añadidos.
archivos_datos = sorted(raiz.glob("datos*.js"), key=lambda f: (f.name != "datos.js", f.name))
datos = "\n".join(f.read_text(encoding="utf-8") for f in archivos_datos)
app = (raiz / "app.js").read_text(encoding="utf-8")
chunks = "\n".join(f.read_text(encoding="utf-8") for f in sorted(hermanas.glob("chunks-*.js")))
nube = (hermanas / "nube.js").read_text(encoding="utf-8")

# ------------------------------------------------------------------ sintaxis
# El codigo de salida de otras herramientas miente; el de node --check no.
temporal = raiz.parent / ".agy" / "_check-phrasal.js"
temporal.parent.mkdir(exist_ok=True)
for nombre, texto in [("datos", datos), ("chunks", chunks), ("app", app), ("nube", nube)]:
    temporal.write_text(texto, encoding="utf-8")
    r = subprocess.run(["node", "--check", str(temporal)], capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit(f"build: error de sintaxis en {nombre}\n{r.stderr}")

# -------------------------------------------------------------------- salida
salida = (shell
          .replace("/*__DATOS__*/", datos)
          .replace("/*__CHUNKS__*/", chunks)
          .replace("/*__APP__*/", app)
          .replace("/*__NUBE__*/", nube))
destino = raiz.parent / "phrasal-cloud.html"
destino.write_text(salida, encoding="utf-8", newline="\n")

for marcador in ["__DATOS__", "__CHUNKS__", "__APP__", "__NUBE__", "__MODULO_CHUNKS__"]:
    if marcador in salida:
        sys.exit(f"build: quedo sin sustituir {marcador}")

print(f"ok: {destino} ({destino.stat().st_size / 1024:.1f} KB)")
print(f"verbos: {datos.count('id: `')} - chunks: {chunks.count('id: `')}")
