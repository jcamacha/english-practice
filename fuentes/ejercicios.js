/* Motor del módulo de ejercicios.
   Todo el banco es de creación libre: se escribe una frase y se autoevalúa
   contra modelos. El botón de copiar arma un prompt con la tarea, la
   estructura objetivo y la respuesta, para pegarlo en cualquier IA. */
(function () {
  "use strict";

  var CLAVE = "practica-ingles-v2";
  /* Varios archivos pueden aportar tareas al mismo tema (banco-X.js y
     banco-X-b.js). Se fusionan aquí para que el filtro de tema siga
     mostrando una sola entrada y la chuleta no salga repetida. */
  var MAZOS = (function () {
    var porTema = {}, orden = [];
    (window.BANCO_PRODUCCION || []).forEach(function (m) {
      if (!porTema[m.tema]) {
        porTema[m.tema] = {
          tema: m.tema, titulo: m.titulo, corto: m.corto,
          rotuloNiveles: m.rotuloNiveles,
          niveles: Object.assign({}, m.niveles || {}),
          ordenNiveles: (m.ordenNiveles || []).slice(),
          chuleta: [],
          items: []
        };
        orden.push(m.tema);
      }
      var t = porTema[m.tema];
      t.items = t.items.concat(m.items || []);
      (m.chuleta || []).forEach(function (c) {
        var ya = t.chuleta.some(function (x) { return x.titulo === c.titulo; });
        if (!ya) t.chuleta.push(c);
      });
      Object.keys(m.niveles || {}).forEach(function (k) {
        if (!(k in t.niveles)) t.niveles[k] = m.niveles[k];
      });
      (m.ordenNiveles || []).forEach(function (k) {
        if (t.ordenNiveles.indexOf(k) === -1) t.ordenNiveles.push(k);
      });
    });
    return orden.map(function (k) { return porTema[k]; });
  })();

  var ITEMS = [];
  MAZOS.forEach(function (m) {
    m.items.forEach(function (it) {
      ITEMS.push(Object.assign({}, it, { mazo: m.tema }));
    });
  });

  var estado = { tema: "todos", nivel: "todos", soloPendientes: false };
  var historial = {};
  var cola = [];
  var pos = 0;
  var sesion = null;
  var actual = null;
  var calificado = false;

  var raiz = document.getElementById("ej-cuerpo");

  /* ---------------- utilidades ---------------- */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function barajar(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function guardar() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify({ estado: estado, historial: historial }));
    } catch (e) { /* modo privado: se pierde el historial, pero la app funciona */ }
  }

  function cargar() {
    try {
      var crudo = JSON.parse(localStorage.getItem(CLAVE) || "{}");
      if (crudo.estado) {
        estado.tema = crudo.estado.tema || "todos";
        estado.nivel = crudo.estado.nivel || "todos";
        estado.soloPendientes = !!crudo.estado.soloPendientes;
      }
      if (crudo.historial && typeof crudo.historial === "object") historial = crudo.historial;
    } catch (e) { historial = {}; }
  }

  /* ---------------- filtros ---------------- */

  function mazosVisibles() {
    return MAZOS.filter(function (m) { return estado.tema === "todos" || m.tema === estado.tema; });
  }

  function mapaNiveles() {
    var mapa = {};
    mazosVisibles().forEach(function (m) { Object.assign(mapa, m.niveles || {}); });
    return mapa;
  }

  function etiquetaNivel(nivel) { return mapaNiveles()[nivel] || nivel; }

  function rotuloNivel() {
    var vis = mazosVisibles();
    return vis.length === 1 ? (vis[0].rotuloNiveles || "Nivel") : "Nivel";
  }

  function nivelesDisponibles() {
    var orden = [];
    mazosVisibles().forEach(function (m) {
      (m.ordenNiveles || Object.keys(m.niveles || {})).forEach(function (n) {
        if (orden.indexOf(n) === -1) orden.push(n);
      });
    });
    return orden.filter(function (n) {
      return ITEMS.some(function (it) { return it.nivel === n; });
    });
  }

  function pasaFiltros(it) {
    if (estado.tema !== "todos" && it.mazo !== estado.tema) return false;
    if (estado.nivel !== "todos" && it.nivel !== estado.nivel) return false;
    return true;
  }

  function cuentaPendientes() {
    return ITEMS.filter(function (it) {
      var h = historial[it.id];
      return h && (h.mal || 0) > 0;
    }).length;
  }

  function totales() {
    var escritas = 0, bien = 0;
    Object.keys(historial).forEach(function (k) {
      escritas += historial[k].intentos || 0;
      bien += historial[k].ok || 0;
    });
    return { escritas: escritas, bien: bien };
  }

  /* Cada tema de gramática es un ámbito del medidor de exigencia. */
  function ambitoDe(it) { return "en:" + it.mazo; }

  /* ---------------- prompt para la IA ---------------- */

  /* Este texto es el corazón del método: la app no corrige, arma el encargo
     para que una IA corrija con criterio fijo cada vez. */
  function promptIA(it, respuesta) {
    var L = [];
    L.push("Actúa como mi profesor de inglés. Te paso una tarea de escritura, la estructura que estoy practicando y mi respuesta.");
    L.push("");
    L.push("TAREA: " + it.enunciado);
    if (it.contexto) L.push("SITUACIÓN: " + it.contexto);
    if (it.objetivo && it.objetivo.length) L.push("ESTRUCTURA OBJETIVO: " + it.objetivo.join("; "));
    L.push("");
    L.push("MI RESPUESTA:");
    L.push('"""');
    L.push(String(respuesta || "").trim());
    L.push('"""');
    L.push("");
    L.push("Corrige y evalúa sin rodeos, en español:");
    L.push("1. Errores. Cita el fragmento y pon la corrección al lado. Si no hay errores, dilo.");
    L.push("2. ¿Usé bien la estructura objetivo? ¿La tarea quedó cumplida?");
    L.push("3. Naturalidad del inglés: nota de 1 a 5 y qué cambiarías para que suene más nativo.");
    L.push("4. Una versión mejorada, lo más parecida posible a mi frase.");
    if (window.LIMITE) L.push(window.LIMITE.prompt(ambitoDe(it), "en"));
    return L.join("\n");
  }

  function copiarTexto(texto) {
    return new Promise(function (resolver) {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(texto).then(function () { resolver(true); },
          function () { resolver(respaldo()); });
      } else {
        resolver(respaldo());
      }
      function respaldo() {
        try {
          var ta = document.createElement("textarea");
          ta.value = texto;
          ta.style.position = "fixed";
          ta.style.top = "-1000px";
          document.body.appendChild(ta);
          ta.focus(); ta.select();
          var ok = document.execCommand("copy");
          document.body.removeChild(ta);
          return ok;
        } catch (e) { return false; }
      }
    });
  }

  function modalCopia(texto) {
    var modal = document.getElementById("ej-modal-copia");
    var area = document.getElementById("ej-copia-texto");
    area.value = texto;
    modal.classList.remove("ej-oculto");
    setTimeout(function () { area.focus(); area.select(); }, 40);
  }

  document.getElementById("ej-copia-cerrar").addEventListener("click", function () {
    document.getElementById("ej-modal-copia").classList.add("ej-oculto");
  });

  /* ---------------- pantalla de inicio ---------------- */

  function chips(clave, valores, etiquetas) {
    var html = '<button class="ej-chip" data-filtro="' + clave + '" data-valor="todos" aria-pressed="' +
      (estado[clave] === "todos") + '">Todos</button>';
    valores.forEach(function (v) {
      html += '<button class="ej-chip" data-filtro="' + clave + '" data-valor="' + esc(v) + '" aria-pressed="' +
        (estado[clave] === v) + '">' + esc(etiquetas[v] || v) + "</button>";
    });
    return html;
  }

  function chuletaHtml() {
    var vis = mazosVisibles();
    var fichas = "";
    vis.forEach(function (m) {
      (m.chuleta || []).forEach(function (c) {
        fichas += '<div class="ej-regla"><h3>' + esc(c.titulo) + "</h3>" +
          '<p class="formula">' + esc(c.formula) + "</p>" +
          '<p class="nota">' + esc(c.nota) + "</p></div>";
      });
    });
    if (!fichas) return "";
    return '<details class="ej-chuleta"><summary>Chuleta del tema</summary><div class="ej-reglas">' + fichas + "</div></details>";
  }

  function inicio() {
    var tot = totales();
    var pendientes = cuentaPendientes();
    var vis = mazosVisibles();

    if (vis.length !== 1 && estado.nivel !== "todos") {
      estado.nivel = "todos";
      guardar();
    }

    var html = "";
    html += '<div class="ej-cab"><h1>Práctica de escritura</h1>';
    html += '<p class="ej-sub">' + ITEMS.length + " tareas de creación libre · " +
      (tot.escritas ? tot.escritas + " frases escritas" : "todavía sin historial") + "</p></div>";

    if (MAZOS.length > 1) {
      var etiquetasMazo = {};
      MAZOS.forEach(function (m) { etiquetasMazo[m.tema] = m.corto || m.titulo; });
      html += '<div class="ej-bloque"><p class="ej-rotulo">Tema</p><div class="ej-chips">' +
        chips("tema", MAZOS.map(function (m) { return m.tema; }), etiquetasMazo) + "</div></div>";
    }

    if (vis.length === 1) {
      html += '<div class="ej-bloque"><p class="ej-rotulo">' + esc(rotuloNivel()) + '</p><div class="ej-chips">' +
        chips("nivel", nivelesDisponibles(), mapaNiveles()) + "</div></div>";
    }

    html += '<div class="ej-bloque"><label class="ej-interruptor">' +
      '<input type="checkbox" id="ej-chk-pend"' + (estado.soloPendientes ? " checked" : "") + ">" +
      "Solo lo que se rompió (" + pendientes + ")</label></div>";

    html += chuletaHtml();
    if (window.LIMITE) html += window.LIMITE.panelCurvas("en");

    html += '<div class="ej-acciones"><button class="ej-btn primario" id="ej-empezar">Empezar</button>';
    if (tot.escritas) html += '<button class="ej-btn secundario" id="ej-borrar">Borrar historial</button>';
    html += "</div>";

    if (tot.escritas) html += '<div class="ej-bloque" style="margin-top:30px"><p class="ej-rotulo">Tu progreso</p>' + tablaPorTema() + "</div>";

    raiz.innerHTML = html;

    raiz.querySelectorAll(".ej-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        estado[chip.dataset.filtro] = chip.dataset.valor;
        guardar();
        inicio();
      });
    });

    document.getElementById("ej-chk-pend").addEventListener("change", function (e) {
      estado.soloPendientes = e.target.checked;
      guardar();
    });

    document.getElementById("ej-empezar").addEventListener("click", empezar);

    var btnBorrar = document.getElementById("ej-borrar");
    if (btnBorrar) {
      btnBorrar.addEventListener("click", function () {
        if (!confirm("¿Borrar el historial de todo lo que llevas escrito?")) return;
        historial = {};
        guardar();
        inicio();
      });
    }
  }

  function tablaPorTema() {
    var html = '<table class="ej-tabla"><tr><th>Tema</th><th style="text-align:right">Tareas</th>' +
      '<th style="text-align:right">Escritas</th><th style="text-align:right">Aguantaron</th></tr>';
    MAZOS.forEach(function (m) {
      var total = m.items.length, escritas = 0, ok = 0;
      m.items.forEach(function (it) {
        var h = historial[it.id];
        if (h) { escritas += h.intentos || 0; ok += h.ok || 0; }
      });
      html += "<tr><td>" + esc(m.corto || m.titulo) + "</td>" +
        '<td class="num">' + total + "</td>" +
        '<td class="num">' + escritas + "</td>" +
        '<td class="num">' + ok + "</td></tr>";
    });
    return html + "</table>";
  }

  /* ---------------- ronda ---------------- */

  function empezar() {
    var lista = ITEMS.filter(pasaFiltros);

    if (estado.soloPendientes) {
      lista = lista.filter(function (it) {
        var h = historial[it.id];
        return h && (h.mal || 0) > 0;
      });
      lista.sort(function (a, b) {
        var ha = historial[a.id], hb = historial[b.id];
        return (hb.mal - hb.ok) - (ha.mal - ha.ok);
      });
    } else {
      barajar(lista);
    }

    cola = lista;
    pos = 0;
    sesion = { escritas: 0, ok: 0, pendientes: [] };
    pintar();
  }

  function siguiente() {
    pos += 1;
    pintar();
  }

  /* ---------------- tarjeta del ejercicio ---------------- */

  function pintar() {
    if (!cola.length) {
      raiz.innerHTML = '<div class="ej-cab"><h1>No hay tareas con esos filtros</h1>' +
        '<p class="ej-sub">Quita filtros o desactiva «solo lo que se rompió».</p></div>' +
        '<div class="ej-acciones"><button class="ej-btn primario" id="ej-volver">Volver</button></div>';
      document.getElementById("ej-volver").addEventListener("click", inicio);
      return;
    }

    if (pos >= cola.length) return resumen();

    actual = cola[pos];
    calificado = false;

    var t = actual;
    var pct = Math.round((pos / cola.length) * 100);

    var html = "";
    html += '<div class="ej-barra"><span style="width:' + pct + '%"></span></div>';
    html += '<div class="ej-meta">';
    html += '<span class="ej-et">' + esc(etiquetaNivel(t.nivel)) + "</span>";
    html += '<span class="ej-et">' + esc(t.consigna || "Escritura") + "</span>";
    html += '<span class="der"><b>✓ ' + sesion.ok + "</b> <i>✗ " + sesion.pendientes.length +
      "</i> · " + (pos + 1) + "/" + cola.length + "</span>";
    html += "</div>";

    if (t.contexto) html += '<p class="ej-contexto">' + esc(t.contexto) + "</p>";
    html += '<p class="ej-consigna">Escribe la frase en inglés</p>';
    html += '<p class="ej-enunciado">' + esc(t.enunciado) + "</p>";

    if (t.objetivo && t.objetivo.length) {
      html += '<div class="ej-objetivos">';
      t.objetivo.forEach(function (o) { html += '<span class="ej-obj">' + esc(o) + "</span>"; });
      html += "</div>";
    }

    if (window.LIMITE) html += window.LIMITE.medidor(ambitoDe(t), "en");

    html += '<textarea class="ej-libre" id="ej-texto" rows="3" placeholder="Tu frase en inglés…" spellcheck="false"></textarea>';
    html += '<p class="ej-contador" id="ej-contador">0 palabras</p>';

    html += '<div class="ej-acciones">';
    html += '<button class="ej-btn copiar" id="ej-copiar" disabled>Copiar prompt para la IA</button>';
    html += '<button class="ej-btn secundario" id="ej-modelos-btn">Ver modelos</button>';
    html += '<span class="ej-empuja"></span>';
    html += '<button class="ej-btn secundario" id="ej-salir">Salir</button>';
    html += "</div>";

    html += '<div class="ej-modelos ej-oculto" id="ej-modelos"></div>';

    raiz.innerHTML = html;

    var area = document.getElementById("ej-texto");
    var btnCopiar = document.getElementById("ej-copiar");
    var contador = document.getElementById("ej-contador");
    var btnModelos = document.getElementById("ej-modelos-btn");
    // Al límite (8+) los modelos no se ven hasta haber escrito: primero el intento.
    var exigente = window.LIMITE && window.LIMITE.nivel(ambitoDe(t)) >= 8;
    if (exigente) { btnModelos.disabled = true; btnModelos.title = "Primero escribe tu intento"; }

    area.addEventListener("input", function () {
      var n = area.value.trim() ? area.value.trim().split(/\s+/).length : 0;
      contador.textContent = n + (n === 1 ? " palabra" : " palabras");
      btnCopiar.disabled = n === 0;
      if (exigente) btnModelos.disabled = n === 0;
    });

    btnCopiar.addEventListener("click", function () {
      var texto = promptIA(t, area.value);
      copiarTexto(texto).then(function (ok) {
        if (!ok) return modalCopia(texto);
        var original = btnCopiar.textContent;
        btnCopiar.textContent = "✓ Copiado, pégalo en la IA";
        btnCopiar.classList.add("copiado");
        setTimeout(function () {
          btnCopiar.textContent = original;
          btnCopiar.classList.remove("copiado");
        }, 2400);
      });
    });

    document.getElementById("ej-modelos-btn").addEventListener("click", mostrarModelos);

    document.getElementById("ej-salir").addEventListener("click", function () {
      if (pos > 0 && !confirm("¿Salir? Se pierde la ronda actual (el historial se conserva).")) return;
      inicio();
    });

    area.focus();

    // Ctrl/Cmd + Enter copia el prompt sin soltar el teclado
    area.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (!btnCopiar.disabled) btnCopiar.click();
      }
    });
  }

  function mostrarModelos() {
    var t = actual;
    var caja = document.getElementById("ej-modelos");
    if (!caja) return;
    document.getElementById("ej-modelos-btn").classList.add("ej-oculto");

    var html = '<p class="ej-rotulo">Respuestas modelo</p><ul>' +
      (t.modelos || []).map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") +
      "</ul>" +
      '<p class="ej-explica">' + esc(t.explicacion || "") + "</p>";

    if (!calificado) html += '<div id="ej-veredicto"></div>';
    html += '<div class="ej-acciones"><span class="ej-empuja"></span>' +
      '<button class="ej-btn secundario" id="ej-siguiente">Siguiente →</button></div>';

    caja.innerHTML = html;
    caja.classList.remove("ej-oculto");

    var ver = document.getElementById("ej-veredicto");
    if (ver && window.LIMITE) {
      window.LIMITE.veredicto(ver, ambitoDe(t), "en", function (n, r) {
        calificar(r === "aguanto");
        var m = raiz.querySelector(".lim");
        if (m) m.outerHTML = window.LIMITE.medidor(ambitoDe(t), "en");
      });
    } else if (ver) {
      ver.innerHTML = '<div class="ej-acciones"><button class="ej-btn primario" id="ej-bien">Me salió</button>' +
        '<button class="ej-btn secundario" id="ej-mal">A repasar</button></div>';
      document.getElementById("ej-bien").addEventListener("click", function () { calificar(true); });
      document.getElementById("ej-mal").addEventListener("click", function () { calificar(false); });
    }
    document.getElementById("ej-siguiente").addEventListener("click", siguiente);
    caja.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function calificar(acierto) {
    if (calificado) return;
    calificado = true;

    var h = historial[actual.id] || (historial[actual.id] = { intentos: 0, ok: 0, mal: 0 });
    h.intentos += 1;
    if (acierto) { h.ok += 1; sesion.ok += 1; }
    else { h.mal += 1; sesion.pendientes.push(actual); }
    sesion.escritas += 1;
    guardar();

    var bien = document.getElementById("ej-bien");
    var mal = document.getElementById("ej-mal");
    if (bien) bien.disabled = true;
    if (mal) mal.disabled = true;

    var meta = raiz.querySelector(".ej-meta .der");
    if (meta) {
      meta.innerHTML = "<b>✓ " + sesion.ok + "</b> <i>✗ " + sesion.pendientes.length +
        "</i> · " + (pos + 1) + "/" + cola.length;
    }
  }

  /* ---------------- resumen ---------------- */

  function resumen() {
    var total = sesion.escritas;
    var pct = total ? Math.round((sesion.ok / total) * 100) : 0;

    var html = '<div class="ej-cab"><h1>Ronda terminada</h1></div>';
    html += '<div class="ej-tanteo">' +
      "<div>Aguantaron<strong>" + sesion.ok + "</strong></div>" +
      "<div>Se rompieron<strong>" + sesion.pendientes.length + "</strong></div>" +
      "<div>Frases<strong>" + total + "</strong></div>" +
      "<div>Precisión<strong>" + pct + "%</strong></div>" +
      "</div>";

    if (sesion.pendientes.length) {
      html += '<p class="ej-rotulo">Puntos de rotura de esta ronda</p>';
      sesion.pendientes.forEach(function (t) {
        html += '<div class="ej-revision">';
        html += '<p class="ref">' + esc(etiquetaNivel(t.nivel)) + " · " + esc(t.consigna || "") + "</p>";
        html += '<p class="fr">' + esc(t.enunciado) + "</p>";
        if (t.modelos && t.modelos.length) html += '<p class="ej-pista">' + esc(t.modelos[0]) + "</p>";
        html += '<p class="exp">' + esc(t.explicacion || "") + "</p>";
        html += "</div>";
      });
    } else if (total) {
      html += '<p class="ej-sub">Nada se rompió: el límite está más arriba. Sube la exigencia o cambia de tema.</p>';
    }

    html += '<div class="ej-acciones">';
    if (sesion.pendientes.length) html += '<button class="ej-btn primario" id="ej-repetir">Volver a las roturas</button>';
    html += '<button class="ej-btn secundario" id="ej-otra">Otra ronda</button>';
    html += '<button class="ej-btn secundario" id="ej-inicio">Cambiar filtros</button>';
    html += "</div>";

    raiz.innerHTML = html;

    var rep = document.getElementById("ej-repetir");
    if (rep) {
      rep.addEventListener("click", function () {
        cola = barajar(sesion.pendientes.slice());
        pos = 0;
        sesion = { escritas: 0, ok: 0, pendientes: [] };
        pintar();
      });
    }
    document.getElementById("ej-otra").addEventListener("click", empezar);
    document.getElementById("ej-inicio").addEventListener("click", inicio);
  }

  /* ---------------- arranque ---------------- */

  cargar();
  inicio();

  // expuesto para las pruebas de navegador
  window.PRACTICA = {
    promptIA: promptIA,
    copiarTexto: copiarTexto,
    items: ITEMS,
    mazos: MAZOS,
    historial: function () { return historial; }
  };
})();
