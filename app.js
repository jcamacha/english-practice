/* Motor de práctica.
   Sin frameworks y sin fetch a propósito: el HTML se abre con doble clic
   y tiene que funcionar igual desde file://, sin servidor.
   El banco de ejercicios vive en banco.js. */
(function () {
  "use strict";

  var CLAVE = "gramatica-inglesa-v1";

  var ETIQUETAS_NIVEL = { zero: "Zero", first: "First", second: "Second", third: "Third", mixed: "Mixed" };
  var ETIQUETAS_TIPO = {
    opcion: "Opción múltiple",
    hueco: "Completar",
    corrige: "Detectar el error",
    clasifica: "Clasificar",
    empareja: "Emparejar",
    produce: "Producción"
  };

  var mazos = window.BANCO || [];
  var items = [];
  mazos.forEach(function (mazo) {
    mazo.items.forEach(function (it) {
      items.push(Object.assign({}, it, { mazo: mazo.tema }));
    });
  });

  var ajustes = { tema: "todos", nivel: "todos", tipo: "todos", soloFallos: false };
  var historial = {};
  var cola = [];
  var pos = 0;
  var sesion = { bien: 0, hechas: 0, falladas: [] };

  var actual = null;
  var respondido = null;   // null = sin corregir, true/false = resultado
  var apoyo = {};          // estado temporal de la pregunta en pantalla
  var enPractica = false;

  var raiz = document.getElementById("app");

  /* ---------------- utilidades ---------------- */

  function escapar(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function barajar(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  var CONTRACCIONES = [
    [/\bwon't\b/g, "will not"],
    [/\bcan't\b/g, "cannot"],
    [/\bwouldn't\b/g, "would not"],
    [/\bcouldn't\b/g, "could not"],
    [/\bshouldn't\b/g, "should not"],
    [/\bhadn't\b/g, "had not"],
    [/\bhasn't\b/g, "has not"],
    [/\bhaven't\b/g, "have not"],
    [/\bweren't\b/g, "were not"],
    [/\bwasn't\b/g, "was not"],
    [/\bisn't\b/g, "is not"],
    [/\baren't\b/g, "are not"],
    [/\bdon't\b/g, "do not"],
    [/\bdoesn't\b/g, "does not"],
    [/\bdidn't\b/g, "did not"],
    [/\b(\w+)n't\b/g, "$1 not"],
    [/\bwould've\b/g, "would have"],
    [/\bcould've\b/g, "could have"],
    [/\bi'm\b/g, "i am"],
    [/\bi've\b/g, "i have"],
    [/\byou're\b/g, "you are"],
    [/\bit's\b/g, "it is"],
    [/\bthat's\b/g, "that is"]
  ];

  /* El alumno escribe en el teléfono, con prisa y con el teclado en inglés
     a medio configurar. Comparamos sin mayúsculas, sin puntuación y con las
     contracciones expandidas en los dos lados, para no suspender a nadie por
     un apóstrofo. */
  function normaliza(txt) {
    var t = " " + String(txt == null ? "" : txt).toLowerCase() + " ";
    t = t.replace(/[\u2018\u2019\u00b4`]/g, "'");
    t = t.replace(/['\u2019]ll\b/g, " will");
    CONTRACCIONES.forEach(function (par) { t = t.replace(par[0], par[1]); });
    t = t.replace(/[.,!?;:\u00a1\u00bf"]/g, " ");
    return t.replace(/\s+/g, " ").trim();
  }

  function mismos(a, b) { return normaliza(a) === normaliza(b); }

  /* ---------------- persistencia ---------------- */

  function guardar() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify({
        ajustes: { tema: ajustes.tema, nivel: ajustes.nivel, tipo: ajustes.tipo, soloFallos: ajustes.soloFallos },
        historial: historial
      }));
    } catch (e) { /* modo privado o file:// restringido: seguimos sin guardar */ }
  }

  function cargar() {
    try {
      var crudo = JSON.parse(localStorage.getItem(CLAVE) || "{}");
      if (crudo.ajustes) {
        ajustes.tema = crudo.ajustes.tema || "todos";
        ajustes.nivel = crudo.ajustes.nivel || "todos";
        ajustes.tipo = crudo.ajustes.tipo || "todos";
        ajustes.soloFallos = !!crudo.ajustes.soloFallos;
      }
      if (crudo.historial && typeof crudo.historial === "object") historial = crudo.historial;
    } catch (e) { historial = {}; }
  }

  /* ---------------- filtros ---------------- */

  /* Cada mazo declara sus propios niveles: los de condicionales no sirven
     para «used to», así que aquí no se puede asumir nada. */
  function mazosVisibles() {
    return mazos.filter(function (m) {
      return ajustes.tema === "todos" || m.tema === ajustes.tema;
    });
  }

  function mapaNiveles() {
    var mapa = {};
    mazosVisibles().forEach(function (m) { Object.assign(mapa, m.niveles || ETIQUETAS_NIVEL); });
    return mapa;
  }

  function etiquetaNivel(nivel) {
    return mapaNiveles()[nivel] || nivel;
  }

  function rotuloNivel() {
    var vis = mazosVisibles();
    return vis.length === 1 ? (vis[0].rotuloNiveles || "Nivel") : "Nivel / estructura";
  }

  function nivelesDisponibles() {
    var orden = [];
    mazosVisibles().forEach(function (m) {
      (m.ordenNiveles || Object.keys(m.niveles || ETIQUETAS_NIVEL)).forEach(function (n) {
        if (orden.indexOf(n) === -1) orden.push(n);
      });
    });
    return orden.filter(function (n) {
      return items.some(function (it) { return it.nivel === n; });
    });
  }

  function tiposDisponibles() {
    var orden = ["opcion", "hueco", "corrige", "clasifica", "empareja", "produce"];
    return orden.filter(function (t) {
      return items.some(function (it) { return it.tipo === t; });
    });
  }

  function pasaFiltros(it) {
    if (ajustes.tema !== "todos" && it.mazo !== ajustes.tema) return false;
    if (ajustes.nivel !== "todos" && it.nivel !== ajustes.nivel) return false;
    if (ajustes.tipo !== "todos" && it.tipo !== ajustes.tipo) return false;
    return true;
  }

  function totales() {
    var bien = 0, mal = 0;
    Object.keys(historial).forEach(function (k) {
      bien += historial[k].bien || 0;
      mal += historial[k].mal || 0;
    });
    return { bien: bien, mal: mal };
  }

  function cuentaFallos() {
    return items.filter(function (it) {
      var h = historial[it.id];
      return h && (h.mal || 0) > 0;
    }).length;
  }

  function respuestaCorrecta(t) {
    if (t.tipo === "opcion" || t.tipo === "corrige" || t.tipo === "clasifica") {
      return t.opciones[t.correcta];
    }
    if (t.tipo === "hueco") {
      return t.respuestas.map(function (alts) { return alts[0]; }).join(" · ");
    }
    return null;
  }

  /* ---------------- pantalla de inicio ---------------- */

  function chips(clave, valores, etiquetas) {
    var html = '<button class="chip" data-filtro="' + clave + '" data-valor="todos" aria-pressed="' +
      (ajustes[clave] === "todos") + '">Todos</button>';
    valores.forEach(function (v) {
      html += '<button class="chip" data-filtro="' + clave + '" data-valor="' + escapar(v) + '" aria-pressed="' +
        (ajustes[clave] === v) + '">' + escapar(etiquetas[v] || v) + "</button>";
    });
    return html;
  }

  function inicio() {
    enPractica = false;
    pos = 0;

    var tot = totales();
    var respondidas = tot.bien + tot.mal;
    var pct = respondidas ? Math.round((tot.bien / respondidas) * 100) : 0;
    var fallos = cuentaFallos();

    // si venimos de otro tema, el nivel guardado puede no existir aquí
    if (mazosVisibles().length !== 1 && ajustes.nivel !== "todos") {
      ajustes.nivel = "todos";
      guardar();
    }

    var html = "";
    html += "<h1>Gramática inglesa — práctica</h1>";
    html += '<p class="sub">' + items.length + " ejercicios en el banco · " +
      (respondidas ? respondidas + " respuestas, " + pct + "% de acierto" : "todavía sin historial") +
      "</p>";

    if (mazos.length > 1) {
      var etiquetasMazo = {};
      mazos.forEach(function (m) { etiquetasMazo[m.tema] = m.corto || m.titulo; });
      html += '<div class="bloque"><p class="rotulo">Tema</p><div class="chips">' +
        chips("tema", mazos.map(function (m) { return m.tema; }), etiquetasMazo) + "</div></div>";
    }

    /* Los niveles son de cada mazo: con dos temas mezclados la fila de
       chips no significa nada, así que solo se pinta al elegir un tema. */
    if (mazosVisibles().length === 1) {
      html += '<div class="bloque"><p class="rotulo">' + escapar(rotuloNivel()) + '</p><div class="chips">' +
        chips("nivel", nivelesDisponibles(), mapaNiveles()) + "</div></div>";
    }

    html += '<div class="bloque"><p class="rotulo">Formato del ejercicio</p><div class="chips">' +
      chips("tipo", tiposDisponibles(), ETIQUETAS_TIPO) + "</div></div>";

    html += '<div class="bloque"><label class="interruptor">' +
      '<input type="checkbox" id="chkFallos"' + (ajustes.soloFallos ? " checked" : "") + ">" +
      "Practicar solo lo que he fallado (" + fallos + ")</label></div>";

    html += chuletaHtml();

    html += '<div class="acciones"><button class="btn primario" id="btnEmpezar">Empezar</button>';
    if (respondidas) html += '<button class="btn secundario" id="btnBorrar">Borrar historial</button>';
    html += "</div>";

    if (respondidas) {
      html += '<div class="bloque" style="margin-top:34px"><p class="rotulo">Por ' + escapar(rotuloNivel().toLowerCase()) + "</p>" +
        tablaPorNivel() + "</div>";
    }

    raiz.innerHTML = html;

    raiz.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var filtro = chip.dataset.filtro;
        var valor = chip.dataset.valor;
        ajustes[filtro] = valor;
        guardar();
        inicio();
      });
    });

    document.getElementById("chkFallos").addEventListener("change", function (e) {
      ajustes.soloFallos = e.target.checked;
      guardar();
    });

    document.getElementById("btnEmpezar").addEventListener("click", empezar);

    var btnBorrar = document.getElementById("btnBorrar");
    if (btnBorrar) {
      btnBorrar.addEventListener("click", function () {
        if (!confirm("¿Borrar todo el historial de aciertos y fallos?")) return;
        historial = {};
        guardar();
        inicio();
      });
    }
  }

  function tablaPorNivel() {
    var etiquetas = mapaNiveles();
    var filas = nivelesDisponibles().map(function (n) {
      var bien = 0, mal = 0, total = 0;
      items.forEach(function (it) {
        if (it.nivel !== n) return;
        total += 1;
        var h = historial[it.id];
        if (h) { bien += h.bien || 0; mal += h.mal || 0; }
      });
      return { nivel: n, bien: bien, mal: mal, total: total };
    });

    var html = '<table class="tabla-estadisticas"><tr><th>Tipo</th><th style="text-align:right">Ejercicios</th>' +
      '<th style="text-align:right">Aciertos</th><th style="text-align:right">Fallos</th></tr>';
    filas.forEach(function (f) {
      html += "<tr><td>" + escapar(etiquetas[f.nivel] || f.nivel) + "</td>" +
        '<td class="num">' + f.total + "</td>" +
        '<td class="num"><b>' + f.bien + "</b></td>" +
        '<td class="num"><i>' + f.mal + "</i></td></tr>";
    });
    html += "</table>";
    return html;
  }

  function chuletaHtml() {
    var visibles = mazos.filter(function (m) {
      return ajustes.tema === "todos" || m.tema === ajustes.tema;
    });
    var filas = "";
    visibles.forEach(function (m) {
      (m.chuleta || []).forEach(function (c) {
        filas += '<div class="regla">' +
          "<h3>" + escapar(c.titulo) + "</h3>" +
          '<p class="formula">' + escapar(c.formula) + "</p>" +
          '<p class="nota">' + escapar(c.nota) + "</p></div>";
      });
    });
    if (!filas) return "";
    return '<details class="chuleta"><summary>Chuleta de estructuras</summary>' +
      '<div class="reglas">' + filas + "</div></details>";
  }

  /* ---------------- arranque de la ronda ---------------- */

  function empezar() {
    var lista = items.filter(pasaFiltros);

    if (ajustes.soloFallos) {
      lista = lista.filter(function (it) {
        var h = historial[it.id];
        return h && (h.mal || 0) > 0;
      });
      // lo peor primero: así la ronda ataca justo lo que no se le da
      lista.sort(function (a, b) {
        var ha = historial[a.id], hb = historial[b.id];
        return (hb.mal - hb.bien) - (ha.mal - ha.bien);
      });
    } else {
      barajar(lista);
    }

    cola = lista;
    pos = 0;
    sesion = { bien: 0, hechas: 0, falladas: [] };
    enPractica = true;
    pintar();
  }

  function siguiente() {
    pos += 1;
    pintar();
  }

  /* ---------------- pintura de la pregunta ---------------- */

  function pintar() {
    if (!cola.length) {
      raiz.innerHTML = '<h1>No hay ejercicios con esos filtros</h1>' +
        '<p class="sub">Prueba a quitar filtros o a desactivar «solo lo que he fallado».</p>' +
        '<div class="acciones"><button class="btn primario" id="btnVolver">Volver</button></div>';
      document.getElementById("btnVolver").addEventListener("click", inicio);
      return;
    }

    if (pos >= cola.length) return resumen();

    actual = cola[pos];
    respondido = null;
    apoyo = {};

    var t = actual;
    var pct = Math.round((pos / cola.length) * 100);

    var html = "";
    html += '<div class="barra"><span style="width:' + pct + '%"></span></div>';
    html += '<div class="meta">';
    html += '<span class="et nivel-' + t.nivel + '">' + escapar(etiquetaNivel(t.nivel)) + "</span>";
    html += '<span class="et">' + ETIQUETAS_TIPO[t.tipo] + "</span>";
    html += '<span class="der"><b>✓ ' + sesion.bien + "</b> <i>✗ " + sesion.falladas.length +
      "</i> · " + (pos + 1) + "/" + cola.length + "</span>";
    html += "</div>";
    html += '<p class="consigna">' + escapar(t.consigna || "Responde.") + "</p>";
    html += '<div class="tarjeta">' + cuerpo(t) + '<div class="feedback" hidden></div></div>';

    html += '<div class="acciones">';
    html += '<button class="btn secundario" id="btnSalir">Salir</button>';
    if (t.pista) html += '<button class="btn secundario" id="btnPista">Pista</button>';
    html += '<span class="empuja"></span>';
    if (t.tipo === "produce") {
      html += '<button class="btn primario" id="btnModelos">Ver modelos</button>';
      html += '<button class="btn secundario oculto" id="btnSiguiente">Siguiente →</button>';
    } else {
      html += '<button class="btn primario" id="btnComprobar">Comprobar</button>';
      html += '<button class="btn primario oculto" id="btnSiguiente">Siguiente →</button>';
    }
    html += "</div>";
    if (t.tipo !== "produce") {
      html += '<p class="atajos">Enter comprueba, Enter otra vez avanza' +
        (t.tipo === "opcion" || t.tipo === "corrige" ? " · 1–4 eligen opción" : "") + "</p>";
    }

    raiz.innerHTML = html;

    document.getElementById("btnSalir").addEventListener("click", function () {
      if (pos > 0 && !confirm("¿Salir? Se pierde el progreso de esta ronda (el historial se conserva).")) return;
      inicio();
    });

    var btnPista = document.getElementById("btnPista");
    if (btnPista) {
      btnPista.addEventListener("click", function () {
        btnPista.disabled = true;
        var caja = raiz.querySelector(".feedback");
        caja.hidden = false;
        caja.innerHTML = '<p class="clave">Pista: ' + escapar(t.pista) + "</p>";
      });
    }

    conectar(t);
  }

  /* ---------------- cuerpo según el tipo ---------------- */

  function cuerpo(t) {
    if (t.tipo === "opcion" || t.tipo === "corrige" || t.tipo === "clasifica") {
      var opciones = t.opciones.slice();
      var correcta = t.correcta;

      // Las opciones se barajan en cada pasada menos en «clasificar»:
      // ahí Zero→Mixed en orden es parte de la información.
      if (t.tipo !== "clasifica") {
        var indices = opciones.map(function (_, i) { return i; });
        barajar(indices);
        opciones = indices.map(function (i) { return t.opciones[i]; });
        correcta = indices.indexOf(t.correcta);
      }

      apoyo.opciones = opciones;
      apoyo.correcta = correcta;

      var html = '<div class="enunciado">' +
        escapar(t.enunciado).replace(/___/g, '<span class="guion">_____</span>') + "</div>";
      html += '<div class="opciones' + (t.tipo === "clasifica" ? " cortas" : "") + '">';
      opciones.forEach(function (o, i) {
        html += '<button class="opcion" data-i="' + i + '" aria-pressed="false"><span class="num">' +
          (i + 1) + "</span><span>" + escapar(o) + "</span></button>";
      });
      html += "</div>";
      return html;
    }

    if (t.tipo === "hueco") {
      var partes = t.enunciado.split("___");
      var h = '<div class="enunciado">';
      for (var i = 0; i < partes.length; i++) {
        h += escapar(partes[i]);
        if (i < partes.length - 1) {
          h += '<input class="hueco-input" type="text" data-i="' + i + '" autocomplete="off" ' +
            'autocorrect="off" autocapitalize="off" spellcheck="false">';
        }
      }
      h += "</div>";
      return h;
    }

    if (t.tipo === "empareja") {
      var izquierdas = t.pares.map(function (p, i) { return { texto: p[0], par: i }; });
      var derechas = barajar(t.pares.map(function (p) { return p[1]; }));
      barajar(izquierdas);

      apoyo.izquierdas = izquierdas;
      apoyo.derechas = derechas;

      var html2 = '<div class="empareja">';
      izquierdas.forEach(function (fila, i) {
        html2 += '<div class="fila" data-i="' + i + '">';
        html2 += '<div class="izq">' + escapar(fila.texto) + "</div>";
        html2 += '<select class="sel" data-i="' + i + '"><option value="">— elige la mitad —</option>';
        derechas.forEach(function (d) {
          html2 += '<option value="' + escapar(d) + '">' + escapar(d) + "</option>";
        });
        html2 += "</select></div>";
      });
      html2 += "</div>";
      return html2;
    }

    if (t.tipo === "produce") {
      var html3 = '<div class="enunciado">' + escapar(t.enunciado) + "</div>";
      html3 += '<textarea class="libre" id="txtLibre" rows="3" placeholder="Tu frase en inglés…"></textarea>';
      html3 += '<div class="modelos" hidden></div>';
      return html3;
    }

    // Si algún día entra un tipo nuevo sin renderizador, no reventamos.
    return '<div class="enunciado">' + escapar(t.enunciado || "Ejercicio sin enunciado") + "</div>";
  }

  /* ---------------- interacción ---------------- */

  function conectar(t) {
    if (t.tipo === "opcion" || t.tipo === "corrige" || t.tipo === "clasifica") {
      raiz.querySelectorAll(".opcion").forEach(function (b) {
        b.addEventListener("click", function () {
          if (respondido !== null) return;
          apoyo.sel = Number(b.dataset.i);
          raiz.querySelectorAll(".opcion").forEach(function (o) { o.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true");
        });
      });
    }

    if (t.tipo === "hueco") {
      var entradas = raiz.querySelectorAll(".hueco-input");
      entradas.forEach(function (inp) {
        // el hueco crece con lo que escribes, para no perder de vista la frase
        inp.addEventListener("input", function () {
          inp.style.width = Math.min(26, Math.max(11, inp.value.length + 2)) + "ch";
        });
      });
      if (entradas.length) entradas[0].focus();
    }

    if (t.tipo === "empareja") {
      raiz.querySelectorAll(".sel").forEach(function (sel) {
        sel.addEventListener("change", function () {
          apoyo.pares = apoyo.pares || {};
          apoyo.pares[sel.dataset.i] = sel.value;
        });
      });
    }

    var btnComprobar = document.getElementById("btnComprobar");
    if (btnComprobar) btnComprobar.addEventListener("click", comprobar);

    var btnSiguiente = document.getElementById("btnSiguiente");
    if (btnSiguiente) btnSiguiente.addEventListener("click", siguiente);

    var btnModelos = document.getElementById("btnModelos");
    if (btnModelos) {
      btnModelos.addEventListener("click", function () {
        btnModelos.classList.add("oculto");
        document.getElementById("btnSiguiente").classList.remove("oculto");
        mostrarModelos();
      });
    }
  }

  /* ---------------- corrección ---------------- */

  function comprobar() {
    if (respondido !== null) return;
    var t = actual;
    var ok = false;

    if (t.tipo === "opcion" || t.tipo === "corrige" || t.tipo === "clasifica") {
      if (apoyo.sel == null) return avisar("Elige una opción antes de comprobar.");
      ok = apoyo.sel === apoyo.correcta;
      raiz.querySelectorAll(".opcion").forEach(function (b) {
        var i = Number(b.dataset.i);
        b.setAttribute("aria-pressed", "false");
        if (i === apoyo.correcta) b.classList.add("bien");
        else if (i === apoyo.sel) b.classList.add("mal");
        b.disabled = true;
      });
    }

    if (t.tipo === "hueco") {
      var entradas = raiz.querySelectorAll(".hueco-input");
      var todoBien = true;
      var vacio = false;
      entradas.forEach(function (inp, i) {
        var escrito = normaliza(inp.value);
        if (!escrito) vacio = true;
        var validas = (t.respuestas[i] || []).map(normaliza);
        var acierto = escrito !== "" && validas.indexOf(escrito) !== -1;
        inp.classList.add(acierto ? "bien" : "mal");
        inp.readOnly = true;
        if (!acierto) todoBien = false;
      });
      if (vacio) return avisar("Te falta rellenar algún hueco.");
      ok = todoBien;
    }

    if (t.tipo === "empareja") {
      var selects = raiz.querySelectorAll(".sel");
      var pendiente = false;
      selects.forEach(function (sel) {
        if (!sel.value) pendiente = true;
      });
      if (pendiente) return avisar("Hay filas sin emparejar.");
      var todasBien = true;
      selects.forEach(function (sel) {
        var i = Number(sel.dataset.i);
        var esperado = t.pares[apoyo.izquierdas[i].par][1];
        var fila = raiz.querySelector('.fila[data-i="' + i + '"]');
        var acierto = mismos(sel.value, esperado);
        fila.classList.add(acierto ? "bien" : "mal");
        sel.disabled = true;
        if (!acierto) {
          todasBien = false;
          // le enseñamos cuál era la buena en vez de dejarlo a ciegas
          var pista = document.createElement("div");
          pista.className = "clave";
          pista.style.gridColumn = "1 / -1";
          pista.textContent = "→ " + esperado;
          fila.appendChild(pista);
        }
      });
      ok = todasBien;
    }

    if (t.tipo === "produce") return;

    respondido = ok;
    registrar(t, ok);
    pintarFeedback(t, ok);

    var btnComprobar = document.getElementById("btnComprobar");
    if (btnComprobar) btnComprobar.classList.add("oculto");
    var btnSiguiente = document.getElementById("btnSiguiente");
    if (btnSiguiente) btnSiguiente.classList.remove("oculto");
    var btnPista = document.getElementById("btnPista");
    if (btnPista) btnPista.disabled = true;
  }

  function avisar(texto) {
    var caja = raiz.querySelector(".feedback");
    if (!caja) return;
    caja.hidden = false;
    caja.innerHTML = '<p class="aviso">' + escapar(texto) + "</p>";
  }

  function pintarFeedback(t, ok) {
    var caja = raiz.querySelector(".feedback");
    var html = "";

    html += '<p class="veredicto ' + (ok ? "bien" : "mal") + '">' +
      (ok ? "✓ Correcto" : "✗ No exactamente") + "</p>";

    if (!ok) {
      if (t.tipo === "hueco" || t.tipo === "opcion" || t.tipo === "corrige" || t.tipo === "clasifica") {
        html += '<p class="clave">Respuesta: ' + escapar(respuestaCorrecta(t)) + "</p>";
      }
      if (t.tipo === "empareja") {
        html += '<p class="clave">Pares correctos</p><ul class="pares">' +
          t.pares.map(function (p) {
            return "<li>" + escapar(p[0]) + " <b>" + escapar(p[1]) + "</b></li>";
          }).join("") + "</ul>";
      }
    }

    html += '<p class="explica">' + escapar(t.explicacion) + "</p>";
    caja.innerHTML = html;
    caja.hidden = false;
    caja.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function mostrarModelos() {
    var t = actual;
    var caja = raiz.querySelector(".modelos");
    if (!caja) return;
    var html = '<p class="rotulo">Respuestas modelo</p><ul>' +
      t.modelos.map(function (m) { return "<li>" + escapar(m) + "</li>"; }).join("") +
      "</ul>" +
      '<p class="explica">' + escapar(t.explicacion) + "</p>" +
      '<div class="acciones" style="margin-top:16px">' +
      '<button class="btn secundario" id="btnBien">Me salió</button>' +
      '<button class="btn secundario" id="btnMal">A repasar</button></div>';
    caja.innerHTML = html;
    caja.hidden = false;

    function cerrar(acierto) {
      if (respondido !== null) return;
      respondido = acierto;
      registrar(t, acierto);
      var aviso = document.createElement("p");
      aviso.className = "clave";
      aviso.textContent = acierto ? "Anotado como acierto." : "Anotado para repasar.";
      caja.appendChild(aviso);
      document.getElementById("btnBien").disabled = true;
      document.getElementById("btnMal").disabled = true;
      // refrescamos el marcador sin repintar la pregunta entera
      var meta = raiz.querySelector(".meta .der");
      if (meta) {
        meta.innerHTML = "<b>✓ " + sesion.bien + "</b> <i>✗ " + sesion.falladas.length +
          "</i> · " + (pos + 1) + "/" + cola.length;
      }
    }

    document.getElementById("btnBien").addEventListener("click", function () { cerrar(true); });
    document.getElementById("btnMal").addEventListener("click", function () { cerrar(false); });

    var libre = document.getElementById("txtLibre");
    if (libre) libre.blur();
  }

  function registrar(t, ok) {
    var h = historial[t.id] || (historial[t.id] = { bien: 0, mal: 0 });
    if (ok) { h.bien += 1; sesion.bien += 1; }
    else { h.mal += 1; sesion.falladas.push(t); }
    sesion.hechas += 1;
    guardar();
  }

  /* ---------------- resumen ---------------- */

  function resumen() {
    var total = sesion.hechas;
    var pct = total ? Math.round((sesion.bien / total) * 100) : 0;

    var html = "<h1>Ronda terminada</h1>";
    html += '<div class="tanteo">' +
      "<div>Aciertos<strong>" + sesion.bien + "</strong></div>" +
      "<div>Fallos<strong>" + sesion.falladas.length + "</strong></div>" +
      "<div>Ejercicios<strong>" + total + "</strong></div>" +
      "<div>Precisión<strong>" + pct + "%</strong></div>" +
      "</div>";

    if (sesion.falladas.length) {
      html += '<p class="rotulo">Para repasar</p>';
      sesion.falladas.forEach(function (t) {
        html += '<div class="revision">';
        html += '<p class="ref">' + escapar(etiquetaNivel(t.nivel)) + " · " + ETIQUETAS_TIPO[t.tipo] + "</p>";
        html += '<p class="fr">' + escapar(t.enunciado) + "</p>";
        var rc = respuestaCorrecta(t);
        if (rc) html += '<p class="clave">' + escapar(rc) + "</p>";
        if (t.tipo === "empareja") {
          html += '<ul class="pares">' + t.pares.map(function (p) {
            return "<li>" + escapar(p[0]) + " <b>" + escapar(p[1]) + "</b></li>";
          }).join("") + "</ul>";
        }
        html += '<p class="exp">' + escapar(t.explicacion) + "</p>";
        html += "</div>";
      });
    } else if (total) {
      html += '<p class="sub">Sin fallos en esta ronda. Sube la dificultad con otros filtros.</p>';
    }

    html += '<div class="acciones">';
    if (sesion.falladas.length) {
      html += '<button class="btn primario" id="btnRepetirFallos">Repetir los fallos</button>';
    }
    html += '<button class="btn secundario" id="btnOtra">Otra ronda</button>';
    html += '<button class="btn secundario" id="btnInicio">Cambiar filtros</button>';
    html += "</div>";

    raiz.innerHTML = html;
    enPractica = false;

    var rf = document.getElementById("btnRepetirFallos");
    if (rf) {
      rf.addEventListener("click", function () {
        cola = barajar(sesion.falladas.slice());
        pos = 0;
        sesion = { bien: 0, hechas: 0, falladas: [] };
        enPractica = true;
        pintar();
      });
    }
    document.getElementById("btnOtra").addEventListener("click", empezar);
    document.getElementById("btnInicio").addEventListener("click", inicio);
  }

  /* ---------------- teclado ---------------- */

  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      if (!enPractica || !actual) return;
      if (e.target && e.target.tagName === "TEXTAREA") return;
      e.preventDefault();

      if (actual.tipo === "produce") {
        var siguienteBtn = document.getElementById("btnSiguiente");
        if (siguienteBtn && !siguienteBtn.classList.contains("oculto")) siguiente();
        else {
          var bm = document.getElementById("btnModelos");
          if (bm) bm.click();
        }
        return;
      }

      if (respondido === null) {
        var bc = document.getElementById("btnComprobar");
        if (bc && !bc.classList.contains("oculto")) bc.click();
      } else {
        siguiente();
      }
      return;
    }

    // 1-4 eligen opción en los ejercicios de opción múltiple
    if (/^[1-9]$/.test(e.key) && enPractica && actual && respondido === null) {
      if (actual.tipo === "opcion" || actual.tipo === "corrige") {
        var boton = raiz.querySelector('.opcion[data-i="' + (Number(e.key) - 1) + '"]');
        if (boton) boton.click();
      }
    }
  });

  /* ---------------- arranque ---------------- */

  cargar();
  inicio();
})();
