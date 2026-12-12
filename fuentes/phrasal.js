/* Phrasal verbs: el índice de partículas.
   Deliberadamente distinto de las nubes: aquí no hay grafo ni nebulosas, sino
   un índice tipográfico, como el de un diccionario. La idea pedagógica es que
   la partícula carga el significado (up = completar, off = separar…), así que
   cada columna es una partícula con su sentido núcleo, y dentro van los verbos.
   Se puede girar el índice para leerlo por verbo base.

   Arriba, un espectro: una franja con el peso de cada partícula en el repertorio.

   Datos: window.PVERBS (phrasal/datos.js). Borradores compatibles con la nube
   antigua (clave pv-nube-practica-v1, llave id|índice). */
(function () {
  'use strict';

  const V = window.PVERBS || [];
  const RAIZ = document.getElementById('mod-phrasal');
  if (!RAIZ || !V.length) return;

  const CLAVE_PRACTICA = 'pv-nube-practica-v1';
  const CLAVE_ESTADO = 'pv-indice-v1';

  const SENTIDO = {
    up: 'completar · aumentar · aparecer',
    out: 'salir · agotar · descubrir',
    with: 'compañía · lidiar con',
    on: 'seguir · activar · apoyarse',
    off: 'separar · cancelar · apagar',
    down: 'bajar · reducir · fijar',
    over: 'repasar · pasar a otro',
    of: 'origen · parte de',
    in: 'entrar · incluir',
    back: 'volver · devolver',
    into: 'entrar · convertirse',
    for: 'buscar · a favor de',
    away: 'alejarse · desaparecer',
    after: 'ir detrás · cuidar',
    to: 'dirección · hacia',
    through: 'de principio a fin',
    around: 'alrededor · sin rumbo',
    across: 'cruzar · toparse'
  };
  const TIPOS = {
    separable: { nombre: 'Separable', signo: '⟨ ⟩', ayuda: 'El objeto puede ir en medio; con pronombre, siempre en medio: take it off.' },
    inseparable: { nombre: 'Inseparable', signo: '—', ayuda: 'El objeto va siempre detrás de la partícula: look after her.' },
    intransitivo: { nombre: 'Intransitivo', signo: '∅', ayuda: 'No lleva objeto: the car broke down.' },
    tres: { nombre: 'Tres palabras', signo: '+', ayuda: 'Verbo + partícula + preposición, nunca se separa: get along with him.' }
  };
  const NIVELES = { 1: 'A2', 2: 'B1', 3: 'B2' };

  const estado = { eje: 'parte', tipo: 'todos', nivel: 'todos', sentido: 'todos', consulta: '', abierto: null, foco: null };
  try { Object.assign(estado, JSON.parse(localStorage.getItem(CLAVE_ESTADO)) || {}); } catch (e) { /* nada */ }
  estado.consulta = ''; estado.abierto = null; estado.foco = null;
  function guardarEstado() {
    try {
      localStorage.setItem(CLAVE_ESTADO, JSON.stringify({ eje: estado.eje, tipo: estado.tipo, nivel: estado.nivel, sentido: estado.sentido }));
    } catch (e) { /* nada */ }
  }

  let practicas = {};
  try { practicas = JSON.parse(localStorage.getItem(CLAVE_PRACTICA)) || {}; } catch (e) { practicas = {}; }
  function guardarPracticas() { try { localStorage.setItem(CLAVE_PRACTICA, JSON.stringify(practicas)); } catch (e) { /* nada */ } }

  function esc(t) {
    return String(t == null ? '' : t)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function pasa(v) {
    if (estado.tipo !== 'todos' && v.tipo !== estado.tipo) return false;
    if (estado.nivel !== 'todos' && String(v.nivel) !== estado.nivel) return false;
    if (estado.sentido === 'literal' && v.idiomatico) return false;
    if (estado.sentido === 'idiomatico' && !v.idiomatico) return false;
    if (estado.consulta) {
      const q = estado.consulta.toLowerCase();
      if ((v.pv + ' ' + v.es).toLowerCase().indexOf(q) === -1) return false;
    }
    return true;
  }

  /* Parte el pv en verbo base + resto ("get along with" → get · along with). */
  function partes(v) {
    const resto = v.pv.slice(v.base.length).trim();
    return { base: v.base, resto: resto || v.parte };
  }

  function columnas() {
    const clave = estado.eje;  // 'parte' o 'base'
    const mapa = {};
    V.forEach(v => { (mapa[v[clave]] = mapa[v[clave]] || []).push(v); });
    return Object.keys(mapa).map(k => ({ clave: k, items: mapa[k] }))
      .sort((a, b) => b.items.length - a.items.length || a.clave.localeCompare(b.clave));
  }

  function chip(grupo, valor, texto) {
    return `<button type="button" class="pv-chip" data-g="${grupo}" data-v="${valor}" aria-pressed="${estado[grupo] === valor}">${texto}</button>`;
  }

  function pintar() {
    const cols = columnas();
    const visibles = V.filter(pasa).length;
    const porParte = {};
    V.forEach(v => { porParte[v.parte] = (porParte[v.parte] || 0) + 1; });
    const partesOrden = Object.keys(porParte).sort((a, b) => porParte[b] - porParte[a]);

    RAIZ.innerHTML = `
      <div class="pv-marco">
        <header class="pv-cab">
          <div>
            <p class="pv-marca">phrasal verbs · índice de partículas</p>
            <h1>La partícula <em>manda</em></h1>
          </div>
          <p class="pv-sub">El verbo base dice poco; la partícula carga el sentido. Lee cada columna como una familia: si entiendes qué hace <b>up</b>, ya intuyes <i>give up</i>, <i>fill up</i> y <i>show up</i>. Abre cualquiera para ver su trampa, dos ejemplos y escribir con él.</p>
        </header>

        <div class="pv-espectro" role="group" aria-label="Peso de cada partícula">
          ${partesOrden.map(p => `<button type="button" class="pv-banda" data-ir="${esc(p)}" style="flex:${porParte[p]}" title="${esc(p)} · ${porParte[p]}"><span>${esc(p)}</span></button>`).join('')}
        </div>

        <div class="pv-controles">
          <div class="pv-eje" role="group" aria-label="Leer el índice por">
            <span class="pv-rot">Leer por</span>
            <button type="button" data-eje="parte" aria-pressed="${estado.eje === 'parte'}">partícula</button>
            <button type="button" data-eje="base" aria-pressed="${estado.eje === 'base'}">verbo base</button>
          </div>
          <div class="pv-filtros">
            <div role="group" aria-label="Tipo">${chip('tipo', 'todos', 'Todos')}${Object.keys(TIPOS).map(k => chip('tipo', k, `<i>${TIPOS[k].signo}</i> ${TIPOS[k].nombre}`)).join('')}</div>
            <div role="group" aria-label="Nivel">${chip('nivel', 'todos', 'A2–B2')}${Object.keys(NIVELES).map(k => chip('nivel', k, NIVELES[k])).join('')}</div>
            <div role="group" aria-label="Sentido">${chip('sentido', 'todos', 'Todo sentido')}${chip('sentido', 'literal', 'Literal')}${chip('sentido', 'idiomatico', 'Idiomático')}</div>
          </div>
          <div class="pv-der">
            <input type="search" class="pv-buscar" placeholder="Buscar verbo o significado…" aria-label="Buscar phrasal verb" value="${esc(estado.consulta)}" autocomplete="off">
            <button type="button" class="pv-azar">Al azar</button>
          </div>
        </div>

        <p class="pv-cuenta">${visibles} de ${V.length} verbos · ${cols.length} ${estado.eje === 'parte' ? 'partículas' : 'verbos base'}</p>

        <div class="pv-indice${estado.eje === 'base' ? ' por-base' : ''}"></div>
      </div>
      <div class="pv-velo" hidden></div>
      <aside class="pv-ficha" role="dialog" aria-modal="true" aria-label="Ficha del phrasal verb" hidden></aside>`;
    repartir();
    enlazar();
  }

  /* Reparto tipo periódico: N pilas según el ancho, cada sección va a la pila
     más corta. Así no hay huecos (el grid los deja) ni columnas vacías (el
     multicolumna de CSS las deja con secciones que no se pueden partir). */
  let anchoPrevio = 0;
  function repartir() {
    const caja = RAIZ.querySelector('.pv-indice');
    if (!caja) return;
    const ancho = caja.clientWidth || RAIZ.clientWidth || 1000;
    anchoPrevio = ancho;
    const n = Math.max(1, Math.min(5, Math.floor(ancho / 270)));
    const cols = columnas();
    const pilas = Array.from({ length: n }, () => ({ alto: 0, html: '' }));
    cols.forEach(c => {
      const pila = pilas.reduce((m, x) => (x.alto < m.alto ? x : m), pilas[0]);
      pila.alto += 3 + c.items.length;
      pila.html += pintarColumna(c);
    });
    caja.style.setProperty('--pilas', n);
    caja.innerHTML = pilas.map(x => `<div class="pv-pila">${x.html}</div>`).join('');
  }

  function pintarColumna(col) {
    const vivos = col.items.filter(pasa);
    const cab = estado.eje === 'parte'
      ? `<h2 class="pv-col-t">${esc(col.clave)}</h2><p class="pv-col-s">${esc(SENTIDO[col.clave] || '')}</p>`
      : `<h2 class="pv-col-t base">${esc(col.clave)}</h2><p class="pv-col-s">${col.items.map(v => esc(partes(v).resto)).join(' · ')}</p>`;
    const filas = col.items.slice().sort((a, b) => b.peso - a.peso || a.pv.localeCompare(b.pv)).map((v, i) => {
      const p = partes(v);
      const nombre = estado.eje === 'parte'
        ? `<span class="pv-b">${esc(p.base)}</span> <span class="pv-p">${esc(p.resto)}</span>`
        : `<span class="pv-b tenue">${esc(p.base)}</span> <span class="pv-p fuerte">${esc(p.resto)}</span>`;
      const nivelLim = window.LIMITE ? window.LIMITE.nivel('pv:' + v.id) : 10;
      return `<li><button type="button" class="pv-ent${pasa(v) ? '' : ' apagado'}" data-id="${esc(v.id)}" style="--peso:${v.peso}">
        <span class="pv-n">${String(i + 1).padStart(2, '0')}</span>
        <span class="pv-nom">${nombre}</span>
        <span class="pv-sig" title="${esc(TIPOS[v.tipo] ? TIPOS[v.tipo].nombre : v.tipo)}">${TIPOS[v.tipo] ? TIPOS[v.tipo].signo : ''}</span>
        <span class="pv-es">${esc(v.es)}</span>
        <span class="pv-meta">${NIVELES[v.nivel] || ''}${v.idiomatico ? ' · idiom.' : ''}${nivelLim < 10 ? ` · <b>umbral ${nivelLim}</b>` : ''}</span>
      </button></li>`;
    }).join('');
    return `<section class="pv-col${vivos.length ? '' : ' vacia'}" id="pv-col-${esc(col.clave)}" data-col="${esc(col.clave)}">
      <header>${cab}<span class="pv-col-n">${vivos.length}/${col.items.length}</span></header>
      <ol>${filas}</ol></section>`;
  }

  function enlazar() {
    RAIZ.querySelectorAll('[data-eje]').forEach(b => b.addEventListener('click', () => {
      estado.eje = b.dataset.eje; guardarEstado(); pintar();
    }));
    RAIZ.querySelectorAll('.pv-chip').forEach(b => b.addEventListener('click', () => {
      estado[b.dataset.g] = b.dataset.v; guardarEstado(); pintar();
    }));
    const bus = RAIZ.querySelector('.pv-buscar');
    bus.addEventListener('input', () => {
      estado.consulta = bus.value.trim();
      // Repinta solo el índice para no perder el foco del buscador.
      const cols = columnas();
      repartir();
      RAIZ.querySelector('.pv-cuenta').textContent =
        `${V.filter(pasa).length} de ${V.length} verbos · ${cols.length} ${estado.eje === 'parte' ? 'partículas' : 'verbos base'}`;
      enlazarEntradas();
    });
    RAIZ.querySelector('.pv-azar').addEventListener('click', () => {
      const pool = V.filter(pasa);
      const v = pool[Math.floor(Math.random() * pool.length)];
      if (v) abrir(v.id, RAIZ.querySelector(`.pv-ent[data-id="${v.id}"]`));
    });
    RAIZ.querySelectorAll('.pv-banda').forEach(b => b.addEventListener('click', () => {
      if (estado.eje !== 'parte') { estado.eje = 'parte'; guardarEstado(); pintar(); }
      const col = RAIZ.querySelector(`#pv-col-${CSS.escape(b.dataset.ir)}`);
      if (col) {
        col.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        col.classList.remove('destello'); void col.offsetWidth; col.classList.add('destello');
      }
    }));
    RAIZ.querySelector('.pv-velo').addEventListener('click', cerrar);
    enlazarEntradas();
  }

  function enlazarEntradas() {
    RAIZ.querySelectorAll('.pv-ent').forEach(b => b.addEventListener('click', () => abrir(b.dataset.id, b)));
  }

  /* ---------- prompt ---------- */

  function promptDe(v, practica, respuesta) {
    return [
      'Necesito que revises mi respuesta a un ejercicio de creación libre de inglés. No me des la respuesta resuelta: corrige y explica.',
      '',
      `- Phrasal verb: "${v.pv}" (${TIPOS[v.tipo] ? TIPOS[v.tipo].nombre.toLowerCase() : v.tipo}, nivel ${NIVELES[v.nivel]})`,
      `- Ejercicio: ${practica.consigna}`,
      `- Mi respuesta: "${respuesta}"`,
      '',
      'Revisa en este orden:',
      '1. Gramática: ¿el phrasal verb está bien formado? ¿el orden verbo-partícula es el correcto para su tipo? Si hay pronombre, ¿está en el lugar correcto?',
      '2. Tiempo y concordancia: ¿corresponden a lo que quise decir?',
      '3. Léxico: ¿hay una forma más natural de decirlo? Da UNA sola alternativa.',
      '4. Registro: ¿suena a inglés real o a traducción del español?',
      '',
      'Devuelve: (a) los errores con la corrección entre comillas, (b) una versión mejorada de mi frase, (c) una sola cosa concreta que debo recordar de este verbo. Si mi frase ya es correcta, dilo y no inventes errores.',
      window.LIMITE ? window.LIMITE.prompt('pv:' + v.id, 'en') : ''
    ].join('\n');
  }

  function copiar(texto) {
    return new Promise(resolver => {
      const respaldo = () => {
        try {
          const ta = document.createElement('textarea');
          ta.value = texto; ta.style.position = 'fixed'; ta.style.top = '-1000px';
          document.body.appendChild(ta); ta.select();
          const ok = document.execCommand('copy'); ta.remove(); return ok;
        } catch (e) { return false; }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texto).then(() => resolver(true), () => resolver(respaldo()));
      } else resolver(respaldo());
    });
  }
  function modalCopia(texto) {
    const modal = document.getElementById('ej-modal-copia');
    const area = document.getElementById('ej-copia-texto');
    if (!modal || !area) return;
    area.value = texto; modal.classList.remove('ej-oculto');
    setTimeout(() => { area.focus(); area.select(); }, 40);
  }

  /* ---------- ficha ---------- */

  function resaltar(texto, v) {
    // Marca las palabras del pv (en cualquier forma: broke down, gets up…)
    const trozos = v.pv.split(' ').slice(1).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    let html = esc(texto);
    trozos.forEach(t => { html = html.replace(new RegExp(`\\b(${t})\\b`, 'gi'), '<mark>$1</mark>'); });
    return html;
  }

  function abrir(id, origen) {
    const v = V.find(x => x.id === id);
    if (!v) return;
    const ficha = RAIZ.querySelector('.pv-ficha');
    const velo = RAIZ.querySelector('.pv-velo');
    estado.abierto = id;
    estado.foco = origen || document.activeElement;
    const ambito = 'pv:' + v.id;
    const p = partes(v);
    const tipo = TIPOS[v.tipo] || { nombre: v.tipo, signo: '', ayuda: '' };
    const exigente = window.LIMITE && window.LIMITE.nivel(ambito) >= 8;

    ficha.innerHTML = `
      <button type="button" class="pv-cerrar" aria-label="Cerrar ficha">×</button>
      <p class="pv-f-tag">${esc(tipo.nombre)} · ${NIVELES[v.nivel]} · ${v.idiomatico ? 'idiomático' : 'literal'} · ${esc(v.tema)}</p>
      <h2 class="pv-f-t"><span>${esc(p.base)}</span> <em>${esc(p.resto)}</em></h2>
      <p class="pv-f-es">${esc(v.es)}</p>
      <p class="pv-f-part"><b>${esc(v.parte)}</b> = ${esc(SENTIDO[v.parte] || '')}</p>
      <p class="pv-f-tipo"><i>${tipo.signo}</i> ${esc(tipo.ayuda)}</p>
      ${v.trampa ? `<div class="pv-trampa"><p class="pv-rot">La trampa</p><p>${esc(v.trampa)}</p></div>` : ''}
      <p class="pv-rot">En contexto</p>
      ${(v.ejemplos || []).map(e => `<figure class="pv-ej"><p class="en">${resaltar(e.en, v)}</p><p class="es">${esc(e.es)}</p>${e.nota ? `<figcaption>${esc(e.nota)}</figcaption>` : ''}</figure>`).join('')}
      <section class="pv-escribe">
        <p class="pv-rot">Escribe con él</p>
        <div class="pv-med">${window.LIMITE ? window.LIMITE.medidor(ambito, 'en') : ''}</div>
        ${(v.practica || []).map((pr, i) => `
          <div class="pv-tarea" data-i="${i}">
            <p class="pv-consigna"><span>${i + 1}</span>${esc(pr.consigna)}</p>
            <textarea rows="3" placeholder="Your sentence…" aria-label="Tu respuesta ${i + 1}" spellcheck="false">${esc(practicas[v.id + '|' + i] || '')}</textarea>
            <div class="pv-acc">
              <button type="button" class="pv-btn" data-a="copiar">Copiar prompt para revisión</button>
              <button type="button" class="pv-btn sec" data-a="modelo">Ver modelo</button>
              <span class="pv-estado" aria-live="polite"></span>
            </div>
            <div class="pv-modelo" hidden><p>${esc(pr.modelo)}</p>${pr.nota ? `<small>${esc(pr.nota)}</small>` : ''}</div>
            <div class="pv-ver" hidden></div>
          </div>`).join('')}
      </section>`;

    ficha.hidden = false; velo.hidden = false;
    document.body.classList.add('pv-con-ficha');
    ficha.scrollTop = 0;

    ficha.querySelectorAll('.pv-tarea').forEach(t => {
      const i = t.dataset.i;
      const pr = v.practica[i];
      const area = t.querySelector('textarea');
      const est = t.querySelector('.pv-estado');
      const bModelo = t.querySelector('[data-a="modelo"]');
      const modelo = t.querySelector('.pv-modelo');
      const ver = t.querySelector('.pv-ver');
      const bloquear = () => { if (exigente) { bModelo.disabled = !area.value.trim(); bModelo.title = bModelo.disabled ? 'Primero escribe tu intento' : ''; } };
      bloquear();
      let tm = null;
      area.addEventListener('input', () => {
        bloquear();
        clearTimeout(tm);
        tm = setTimeout(() => { practicas[v.id + '|' + i] = area.value; guardarPracticas(); est.textContent = area.value.trim() ? 'guardado' : ''; }, 350);
      });
      area.addEventListener('keydown', e => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); t.querySelector('[data-a="copiar"]').click(); }
      });
      const abrirVeredicto = () => {
        if (!ver.hidden || !window.LIMITE) return;
        ver.hidden = false;
        window.LIMITE.veredicto(ver, ambito, 'en', () => {
          ficha.querySelector('.pv-med').innerHTML = window.LIMITE.medidor(ambito, 'en');
          const ent = RAIZ.querySelector(`.pv-ent[data-id="${v.id}"] .pv-meta`);
          if (ent) {
            const n = window.LIMITE.nivel(ambito);
            ent.innerHTML = `${NIVELES[v.nivel] || ''}${v.idiomatico ? ' · idiom.' : ''}${n < 10 ? ` · <b>umbral ${n}</b>` : ''}`;
          }
        });
      };
      t.querySelector('[data-a="copiar"]').addEventListener('click', () => {
        if (!area.value.trim()) { est.textContent = 'Escribe primero tu frase.'; area.focus(); return; }
        const texto = promptDe(v, pr, area.value.trim());
        copiar(texto).then(ok => {
          if (!ok) modalCopia(texto); else est.textContent = 'copiado · pégalo en la IA';
          abrirVeredicto();
        });
      });
      bModelo.addEventListener('click', () => {
        modelo.hidden = !modelo.hidden;
        bModelo.textContent = modelo.hidden ? 'Ver modelo' : 'Ocultar modelo';
        if (!modelo.hidden && area.value.trim()) abrirVeredicto();
      });
    });

    ficha.querySelector('.pv-cerrar').addEventListener('click', cerrar);
    RAIZ.querySelectorAll('.pv-ent').forEach(b => b.classList.toggle('activo', b.dataset.id === id));
    ficha.querySelector('.pv-cerrar').focus();
  }

  function cerrar() {
    const ficha = RAIZ.querySelector('.pv-ficha');
    if (!ficha || ficha.hidden) return;
    ficha.hidden = true;
    RAIZ.querySelector('.pv-velo').hidden = true;
    document.body.classList.remove('pv-con-ficha');
    RAIZ.querySelectorAll('.pv-ent.activo').forEach(b => b.classList.remove('activo'));
    estado.abierto = null;
    if (estado.foco && estado.foco.isConnected) estado.foco.focus();
  }

  document.addEventListener('keydown', e => {
    if (!RAIZ.getClientRects().length) return;
    if (e.key === 'Escape') cerrar();
    const a = document.activeElement;
    const editando = a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA');
    if (e.key === '/' && !editando && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault(); RAIZ.querySelector('.pv-buscar').focus();
    }
  });

  if (window.ResizeObserver) {
    let tm = null;
    new ResizeObserver(() => {
      const caja = RAIZ.querySelector('.pv-indice');
      if (!caja || !caja.clientWidth || Math.abs(caja.clientWidth - anchoPrevio) < 40) return;
      clearTimeout(tm);
      tm = setTimeout(() => { repartir(); enlazarEntradas(); }, 120);
    }).observe(RAIZ);
  }

  pintar();
  window.PHRASAL = { pintar: pintar, cerrar: cerrar, abrir: abrir, repartir: function () { repartir(); enlazarEntradas(); }, total: V.length };
})();
