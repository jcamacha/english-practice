/* Motor de la nube de phrasal verbs.
   Depende de window.PVERBS (datos.js). Sin frameworks, sin build. */
(function () {
  'use strict';

  const V = window.PVERBS || [];
  const escenario = document.getElementById('escenario');
  const nube = document.getElementById('nube');
  const panel = document.getElementById('panel');
  const velo = document.getElementById('velo');
  const resumen = document.getElementById('resumen');
  const buscador = document.getElementById('buscar');
  const botonAzar = document.getElementById('azar');
  const anunciador = document.getElementById('anunciador');
  const tabs = Array.from(document.querySelectorAll('.criterio'));

  const CLAVE_PRACTICA = 'pv-nube-practica-v1';
  const CLAVE_SRS = 'pv-srs-v1';
  const practicas = cargarPracticas();
  const srs = cargarSrs();

  const TIPO_PROMPT = {
    intransitivo: 'intransitivo',
    separable: 'separable',
    inseparable: 'inseparable',
    tres: 'tres palabras'
  };
  const TEXTO_COPIAR_PROMPT = 'Copiar prompt para revisión';

  const PALETA = [
    '#8fb8ff', '#f2b880', '#9ee6b8', '#e9a0c8', '#c3a8ff',
    '#ffd479', '#7fd8d8', '#ff9f8f', '#b8d96a', '#a9b6c9',
    '#e0b3ff', '#8fd3c0', '#f5c6a5'
  ];

  const TIPOS = {
    intransitivo: {
      nombre: 'Intransitivos', color: '#8fb8ff',
      regla: 'No llevan objeto: la acción termina en el verbo y la partícula. Si necesitas decir sobre quién recae, cambias de verbo o añades una preposición (break down → break down on the road).',
      patron: v => `[sujeto] + ${v.pv}`,
      prueba: `Si no puedes meter un objeto entre el verbo y la partícula, es intransitivo.`
    },
    separable: {
      nombre: 'Transitivos separables', color: '#f2b880',
      regla: 'Llevan objeto y puedes colocarlo en dos posiciones: turn off the TV o turn the TV off. Con pronombre (it, them, him, her) solo hay una opción: en medio.',
      patron: v => `${v.base} + [objeto] + ${v.parte}   /   ${v.base} + ${v.parte} + [objeto]`,
      prueba: `Prueba con it: si “verbo + it + partícula” suena bien (turn it off), es separable.`
    },
    inseparable: {
      nombre: 'Transitivos inseparables', color: '#9ee6b8',
      regla: 'Llevan objeto, pero la partícula no se mueve: el objeto va siempre después. La pareja verbo + partícula funciona como una sola palabra.',
      patron: v => `${v.base} + ${v.parte} + [objeto]`,
      prueba: `Si “verbo + it + partícula” suena mal (look it for), es inseparable.`
    },
    tres: {
      nombre: 'De tres palabras', color: '#c3a8ff',
      regla: 'Verbo + adverbio + preposición. El bloque de tres es rígido, el objeto va al final y nunca se separa. El error típico es olvidar la segunda partícula.',
      patron: v => `${v.pv} + [objeto]`,
      prueba: `Si el verbo necesita dos partículas para significar lo que significa, no hay nada que separar.`
    }
  };

  const TEMAS = {
    casa: { nombre: 'Casa y rutina', color: '#f2b880' },
    trabajo: { nombre: 'Trabajo y estudio', color: '#8fb8ff' },
    viajes: { nombre: 'Viajes y transporte', color: '#7fd8d8' },
    tele: { nombre: 'Teléfono y tecnología', color: '#c3a8ff' },
    relaciones: { nombre: 'Relaciones y emociones', color: '#e9a0c8' },
    salud: { nombre: 'Cuerpo y salud', color: '#9ee6b8' }
  };

  const NIVELES = { 1: { nombre: 'A2', color: '#9ee6b8' }, 2: { nombre: 'B1', color: '#8fb8ff' }, 3: { nombre: 'B2', color: '#c3a8ff' } };
  const SENTIDOS = { literal: { nombre: 'Literal', color: '#9ee6b8' }, idiomatico: { nombre: 'Idiomático', color: '#f2b880' } };
  const GRUPOS_REPASO = {
    vencido: { nombre: 'Vencidos', color: '#ff7b72' },
    hoy: { nombre: 'Para hoy', color: '#ffd479' },
    proximo: { nombre: 'Próximos 7 días', color: '#7fb0e8' },
    'mas-adelante': { nombre: 'Más adelante', color: '#9ee6b8' },
    'sin-empezar': { nombre: 'Sin empezar', color: '#8d97a3' }
  };

  const CRITERIOS = {
    gramatica: {
      etiqueta: 'Gramática',
      grupos: () => Object.keys(TIPOS).map(k => ({ clave: k, nombre: TIPOS[k].nombre, color: TIPOS[k].color, items: V.filter(v => v.tipo === k) }))
    },
    particula: {
      etiqueta: 'Partícula',
      grupos: () => agruparPor(v => v.parte, 'otras', 'Otras partículas')
    },
    verbo: {
      etiqueta: 'Verbo base',
      grupos: () => agruparPor(v => v.base, 'otros', 'Otros verbos')
    },
    tema: {
      etiqueta: 'Contexto',
      grupos: () => Object.keys(TEMAS).map(k => ({ clave: k, nombre: TEMAS[k].nombre, color: TEMAS[k].color, items: V.filter(v => v.tema === k) })).filter(g => g.items.length)
    },
    sentido: {
      etiqueta: 'Literal / idiomático',
      grupos: () => ['literal', 'idiomatico'].map(k => ({ clave: k, nombre: SENTIDOS[k].nombre, color: SENTIDOS[k].color, items: V.filter(v => (v.idiomatico ? 'idiomatico' : 'literal') === k) })).filter(g => g.items.length)
    },
    nivel: {
      etiqueta: 'Nivel',
      grupos: () => [1, 2, 3].map(k => ({ clave: String(k), nombre: NIVELES[k].nombre, color: NIVELES[k].color, items: V.filter(v => v.nivel === k) })).filter(g => g.items.length)
    },
    repaso: {
      etiqueta: 'Repaso',
      grupos: () => {
        const hoy = hoyLocal();
        const limite7 = sumarDias(hoy, 7);
        const cubetas = { vencido: [], hoy: [], proximo: [], 'mas-adelante': [], 'sin-empezar': [] };
        V.forEach(v => { cubetas[clasificarSrs(v.id, hoy, limite7)].push(v); });
        return Object.keys(GRUPOS_REPASO)
          .map(k => ({ clave: k, nombre: GRUPOS_REPASO[k].nombre, color: GRUPOS_REPASO[k].color, items: cubetas[k] }))
          .filter(g => g.items.length);
      }
    }
  };

  function agruparPor(clave, claveOtros, nombreOtros) {
    const mapa = new Map();
    V.forEach(v => {
      const k = clave(v);
      if (!mapa.has(k)) mapa.set(k, []);
      mapa.get(k).push(v);
    });
    let grupos = Array.from(mapa, ([clave, items]) => ({ clave, nombre: clave.toUpperCase(), items }));
    const solos = grupos.filter(g => g.items.length < 2);
    grupos = grupos.filter(g => g.items.length >= 2);
    if (solos.length) {
      grupos.push({ clave: claveOtros, nombre: nombreOtros, items: solos.flatMap(g => g.items) });
    }
    grupos.sort((a, b) => b.items.length - a.items.length || a.nombre.localeCompare(b.nombre));
    grupos.forEach((g, i) => { g.color = PALETA[i % PALETA.length]; });
    return grupos;
  }

  const estado = { criterio: 'gramatica', consulta: '', abierto: null, ultimoFoco: null, enRepaso: false, timerAvance: null, resumenBase: '' };

  /* ---------- medida y colocación ---------- */

  const lienzo = document.createElement('canvas').getContext('2d');
  const TAM = { 1: 14, 2: 18, 3: 22 };

  function medirTexto(texto, fs) {
    lienzo.font = `600 ${fs}px Manrope, "Segoe UI", system-ui, sans-serif`;
    return lienzo.measureText(texto).width;
  }

  function centrosDe(grupos, W, H) {
    const k = grupos.length;
    const cx = W / 2, cy = H / 2;
    if (k === 1) return [[cx, cy]];
    if (k === 2) return [[cx - W * 0.25, cy], [cx + W * 0.25, cy]];
    if (k === 3) return [[cx, cy - H * 0.23], [cx - W * 0.27, cy + H * 0.2], [cx + W * 0.27, cy + H * 0.2]];
    if (k === 4) return [[cx - W * 0.25, cy - H * 0.23], [cx + W * 0.25, cy - H * 0.23], [cx - W * 0.25, cy + H * 0.23], [cx + W * 0.25, cy + H * 0.23]];

    // Anillo con sectores proporcionales al tamaño: los grupos grandes necesitan
    // más arco, y su región se extiende hacia fuera del anillo.
    const rx = W * 0.33, ry = H * 0.3;
    const pesos = grupos.map(g => Math.pow(g.items.length, 0.62));
    const total = pesos.reduce((a, b) => a + b, 0) || 1;
    let acumulado = -Math.PI / 2;
    return pesos.map(p => {
      const arco = (p / total) * Math.PI * 2;
      const angulo = acumulado + arco / 2;
      acumulado += arco;
      return [cx + Math.cos(angulo) * rx, cy + Math.sin(angulo) * ry];
    });
  }

  function esDelGrupo(x, y, gi, centros, margen) {
    const propio = (x - centros[gi][0]) ** 2 + (y - centros[gi][1]) ** 2;
    for (let i = 0; i < centros.length; i++) {
      if (i === gi) continue;
      const otro = (x - centros[i][0]) ** 2 + (y - centros[i][1]) ** 2;
      if (otro < propio + 2 * margen * Math.sqrt(propio) + margen * margen) return false;
    }
    return true;
  }

  function intentarColocar(v, fs, gi, semilla, centros, ocupados, W, H, estricto, margen) {
    const w = medirTexto(v.pv, fs) + 29;
    const h = fs * 1.15 + 17;
    const [cx0, cy0] = centros[gi];
    for (let i = 0; i < 3600; i++) {
      const t = i + semilla * 17 + gi * 5;
      const ang = t * 0.46;
      const rad = 8 * Math.sqrt(t);
      const x = cx0 + Math.cos(ang) * rad * 1.3 + Math.sin(t * 12.9898) * 5;
      const y = cy0 + Math.sin(ang) * rad + Math.cos(t * 78.233) * 4;
      if (x - w / 2 < 12 || x + w / 2 > W - 12 || y - h / 2 < 12 || y + h / 2 > H - 12) continue;
      let choca = false;
      for (const o of ocupados) {
        if (Math.abs(o.x - x) < (o.w + w) / 2 + 14 && Math.abs(o.y - y) < (o.h + h) / 2 + 15) { choca = true; break; }
      }
      if (choca) continue;
      if (estricto && !esDelGrupo(x, y, gi, centros, margen)) continue;
      return { x, y, w, h };
    }
    return null;
  }

  function empaquetar(grupos, W, H, escalaFuente, margen) {
    const centros = centrosDe(grupos, W, H);
    const ocupados = [];
    const colocados = [];
    const cajas = grupos.map(() => ({ x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity }));
    let fallos = 0;

    grupos.forEach((grupo, gi) => {
      const items = grupo.items.slice().sort((a, b) => (b.peso - a.peso) || (a.pv.length - b.pv.length));
      items.forEach((v, vi) => {
        let fs = Math.round(TAM[v.peso] * escalaFuente);
        let caja = intentarColocar(v, fs, gi, vi, centros, ocupados, W, H, true, margen);
        if (!caja) { fs = Math.round(fs * 0.86); caja = intentarColocar(v, fs, gi, vi, centros, ocupados, W, H, true, margen); }
        if (!caja) caja = intentarColocar(v, fs, gi, vi, centros, ocupados, W, H, false, 0);
        if (!caja) {
          caja = { x: centros[gi][0], y: centros[gi][1], w: medirTexto(v.pv, fs) + 29, h: fs * 1.15 + 17 };
          fallos++;
        }
        caja.fs = fs; caja.v = v; caja.gi = gi;
        ocupados.push(caja);
        colocados.push(caja);
        const c = cajas[gi];
        c.x1 = Math.min(c.x1, caja.x - caja.w / 2); c.x2 = Math.max(c.x2, caja.x + caja.w / 2);
        c.y1 = Math.min(c.y1, caja.y - caja.h / 2); c.y2 = Math.max(c.y2, caja.y + caja.h / 2);
      });
    });

    return { centros, ocupados, colocados, cajas, fallos };
  }

  function crearNodo(v) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'nodo';
    el.dataset.id = v.id;
    el.innerHTML = `<span>${v.pv}</span>`;
    el.setAttribute('aria-label', `${v.pv}: ${v.es}`);
    el.addEventListener('click', () => abrir(v.id));
    return el;
  }

  function renderizarBarraRepaso(leyenda) {
    if (!leyenda) return;
    const n = obtenerPendientes().length;
    const barra = document.createElement('div');
    barra.className = 'leyenda-repaso';
    barra.innerHTML = `
      <span class="contador-pendientes${n ? ' con-pendientes' : ''}">${n} ${n === 1 ? 'pendiente' : 'pendientes'} hoy</span>
      <button type="button" id="empezar-repaso" class="empezar-repaso"${n ? '' : ' disabled'}>${n ? 'Empezar repaso' : 'Nada pendiente'}</button>`;
    leyenda.appendChild(barra);
    const btn = barra.querySelector('#empezar-repaso');
    btn.addEventListener('click', () => {
      const cola = obtenerPendientes();
      if (!cola.length) return;
      abrir(cola[0].id, { desdeRepaso: true });
    });
  }

  function actualizarResumenBase(grupos) {
    if (estado.criterio === 'repaso') {
      const nPend = obtenerPendientes().length;
      estado.resumenBase = `${nPend} ${nPend === 1 ? 'pendiente' : 'pendientes'} hoy · ${V.length} verbos`;
    } else {
      estado.resumenBase = `${grupos.length} ${grupos.length === 1 ? 'grupo' : 'grupos'} · ${V.length} verbos`;
    }
    resumen.textContent = estado.resumenBase;
  }

  function disponerLista(grupos) {
    nube.classList.add('lista');
    nube.style.transform = 'none';
    nube.querySelectorAll('.halo, .etiqueta-grupo, .grupo-fila').forEach(el => el.remove());
    const leyenda = document.getElementById('leyenda');
    if (leyenda) {
      leyenda.innerHTML = '';
      if (estado.criterio === 'repaso') renderizarBarraRepaso(leyenda);
    }

    const usados = new Set();
    grupos.forEach((g, gi) => {
      const fila = document.createElement('div');
      fila.className = 'grupo-fila';
      fila.style.setProperty('--c', g.color);
      fila.innerHTML = `<h4><i></i>${g.nombre}<b>${g.items.length}</b></h4><div class="chips"></div>`;
      fila.querySelector('i').style.background = g.color;
      const cont = fila.querySelector('.chips');
      g.items.slice().sort((a, b) => a.pv.localeCompare(b.pv)).forEach(v => {
        const el = nube.querySelector(`.nodo[data-id="${v.id}"]`) || crearNodo(v);
        el.style.setProperty('--c', g.color);
        el.dataset.grupo = String(gi);
        el.dataset.peso = String(v.peso);
        el.style.fontSize = '';
        el.style.opacity = '';
        el.classList.remove('apagado', 'foco');
        cont.appendChild(el);
        usados.add(v.id);
      });
      nube.appendChild(fila);
    });

    nube.querySelectorAll('.nodo').forEach(el => {
      if (!usados.has(el.dataset.id)) el.remove();
    });

    window.__pvFallos = 0;
    actualizarResumenBase(grupos);
    aplicarFiltro();
  }

  function disponer() {
    const W = escenario.clientWidth;
    const H = escenario.clientHeight;
    if (!W || !H) return;

    const criterio = CRITERIOS[estado.criterio];
    const grupos = criterio.grupos().filter(g => g.items.length);

    // En pantallas estrechas una nube de 52 etiquetas no se lee: se agrupa en lista.
    if (W < 640) { disponerLista(grupos); return; }
    nube.classList.remove('lista');
    nube.querySelectorAll('.grupo-fila').forEach(el => el.remove());

    const escalaFuente = W < 720 ? 0.86 : 1;
    const margen = grupos.length <= 4 ? 14 : grupos.length > 8 ? 10 : 18;

    // Si el área no da para todos los verbos sin encimarse, se empaqueta en un
    // lienzo virtual más grande y luego se encoge: nunca se superponen las píldoras.
    let pack = null;
    for (const factor of [1, 1.34, 1.8, 2.35]) {
      const intento = empaquetar(grupos, Math.round(W * factor), Math.round(H * factor), escalaFuente, margen);
      if (!pack || intento.fallos < pack.fallos) pack = intento;
      if (intento.fallos === 0) break;
    }
    const { colocados, cajas } = pack;
    window.__pvFallos = pack.fallos;


    // halos y etiquetas de grupo: hacen legible cada racimo por separado
    nube.querySelectorAll('.halo, .etiqueta-grupo').forEach(el => el.remove());
    grupos.forEach((grupo, gi) => {
      const c = cajas[gi];
      if (c.x1 === Infinity) return;
      const halo = document.createElement('div');
      halo.className = 'halo';
      halo.style.background = `radial-gradient(closest-side, ${grupo.color}30, ${grupo.color}0a 62%, transparent 100%)`;
      halo.style.left = ((c.x1 + c.x2) / 2) + 'px';
      halo.style.top = ((c.y1 + c.y2) / 2) + 'px';
      halo.style.width = (c.x2 - c.x1 + 90) + 'px';
      halo.style.height = (c.y2 - c.y1 + 90) + 'px';
      nube.appendChild(halo);

      const etiqueta = document.createElement('div');
      etiqueta.className = 'etiqueta-grupo';
      etiqueta.dataset.grupo = String(gi);
      etiqueta.style.setProperty('--c', grupo.color);
      etiqueta.style.left = ((c.x1 + c.x2) / 2) + 'px';
      etiqueta.style.top = (c.y1 - 12) + 'px';
      etiqueta.textContent = grupo.nombre;
      nube.appendChild(etiqueta);
    });

    const ids = new Set(colocados.map(c => c.v.id));
    Array.from(nube.querySelectorAll('.nodo')).forEach(el => {
      if (!ids.has(el.dataset.id)) {
        el.classList.add('fuera');
        setTimeout(() => el.remove(), 320);
      }
    });

    colocados.forEach((caja, i) => {
      const v = caja.v;
      let el = nube.querySelector(`.nodo[data-id="${v.id}"]`);
      const nuevo = !el;
      if (!el) {
        el = crearNodo(v);
        el.style.opacity = '0';
      }
      nube.appendChild(el);
      const color = grupos[caja.gi].color;
      el.dataset.grupo = String(caja.gi);
      el.dataset.peso = String(v.peso);
      el.style.setProperty('--c', color);
      el.style.fontSize = caja.fs + 'px';
      el.style.transform = `translate3d(${caja.x}px, ${caja.y}px, 0) translate(-50%, -50%)`;
      if (nuevo) {
        setTimeout(() => { el.style.opacity = ''; el.classList.add('dentro'); }, 30 + i * 8);
      }
    });

    // leyenda de grupos (fuera del lienzo, para no tapar ningún verbo)
    const leyenda = document.getElementById('leyenda');
    leyenda.innerHTML = grupos.map((g, gi) => `
      <button type="button" class="leyenda-chip" data-grupo="${gi}" title="Abrir un verbo de este grupo">
        <i style="background:${g.color};color:${g.color}"></i>${g.nombre}<b>${g.items.length}</b>
      </button>`).join('');

    leyenda.querySelectorAll('.leyenda-chip').forEach(chip => {
      chip.addEventListener('mouseenter', () => enfocarGrupo(Number(chip.dataset.grupo)));
      chip.addEventListener('mouseleave', () => enfocarGrupo(null));
      chip.addEventListener('focus', () => enfocarGrupo(Number(chip.dataset.grupo)));
      chip.addEventListener('blur', () => enfocarGrupo(null));
      chip.addEventListener('click', () => {
        const g = grupos[Number(chip.dataset.grupo)];
        if (!g || !g.items.length) return;
        abrir(g.items[Math.floor(Math.random() * g.items.length)].id);
      });
    });

    if (estado.criterio === 'repaso') renderizarBarraRepaso(leyenda);

    // encajar todo en el escenario (nodos y etiquetas de grupo)
    if (colocados.length) {
      let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
      colocados.forEach(c => {
        x1 = Math.min(x1, c.x - c.w / 2); x2 = Math.max(x2, c.x + c.w / 2);
        y1 = Math.min(y1, c.y - c.h / 2); y2 = Math.max(y2, c.y + c.h / 2);
      });
      grupos.forEach((grupo, gi) => {
        const c = cajas[gi];
        if (c.x1 === Infinity) return;
        const cx = (c.x1 + c.x2) / 2;
        const lw = medirTexto(grupo.nombre, 10) + 28;
        x1 = Math.min(x1, cx - lw / 2);
        x2 = Math.max(x2, cx + lw / 2);
        y1 = Math.min(y1, c.y1 - 24);
      });
      const ancho = Math.max(1, x2 - x1), alto = Math.max(1, y2 - y1);
      const s = Math.min(1, (W - 26) / ancho, (H - 26) / alto);
      const ox = W / 2 - s * (x1 + ancho / 2);
      const oy = H / 2 - s * (y1 + alto / 2);
      nube.style.transform = `translate(${ox}px, ${oy}px) scale(${s})`;
    } else {
      nube.style.transform = 'none';
    }

    actualizarResumenBase(grupos);
    aplicarFiltro();
  }

  /* ---------- filtro de búsqueda ---------- */

  function aplicarFiltro() {
    const q = estado.consulta.trim().toLowerCase();
    let visibles = 0;
    nube.querySelectorAll('.nodo').forEach(el => {
      const v = V.find(x => x.id === el.dataset.id);
      const coincide = !q || v.pv.includes(q) || v.es.toLowerCase().includes(q) || v.parte.includes(q);
      el.classList.toggle('apagado', !coincide);
      if (coincide) visibles++;
    });
    if (q) resumen.textContent = `${visibles} de ${V.length} verbos · “${estado.consulta.trim()}”`;
    else resumen.textContent = estado.resumenBase;
    nube.classList.toggle('apagando', Boolean(q));
  }

  function enfocarGrupo(gi) {
    const nodos = nube.querySelectorAll('.nodo');
    const etiquetas = nube.querySelectorAll('.etiqueta-grupo');
    if (gi === null) {
      nodos.forEach(el => el.classList.remove('foco'));
      etiquetas.forEach(el => el.classList.remove('foco', 'apagado'));
      aplicarFiltro();
      return;
    }
    nodos.forEach(el => {
      const propio = Number(el.dataset.grupo) === gi;
      el.classList.toggle('foco', propio);
      el.classList.toggle('apagado', !propio);
    });
    etiquetas.forEach(el => {
      const propio = Number(el.dataset.grupo) === gi;
      el.classList.toggle('foco', propio);
      el.classList.toggle('apagado', !propio);
    });
  }

  /* ---------- helpers de práctica y portapapeles ---------- */

  function anunciar(mensaje) {
    if (!anunciador) return;
    anunciador.textContent = '';
    setTimeout(() => { anunciador.textContent = mensaje; }, 20);
  }

  function contarPalabras(texto) {
    const limpio = texto.trim();
    return limpio ? limpio.split(/\s+/).length : 0;
  }

  function formatearPalabras(n) {
    return `${n} ${n === 1 ? 'palabra' : 'palabras'}`;
  }

  function construirPromptRevision(v, practica, respuesta) {
    const tipoTexto = TIPO_PROMPT[v.tipo] || v.tipo;
    const nivelTexto = NIVELES[v.nivel].nombre;
    return [
      'Necesito que revises mi respuesta a un ejercicio de creación libre de inglés. No me des la respuesta resuelta: corrige y explica.',
      '',
      `- Phrasal verb: "${v.pv}" (${tipoTexto}, nivel ${nivelTexto})`,
      `- Ejercicio: ${practica.consigna}`,
      `- Modelo de referencia: ${practica.modelo}`,
      `- Mi respuesta: "${respuesta}"`,
      '',
      'Revisa en este orden:',
      '1. Gramática: ¿el phrasal verb está bien formado? ¿el orden verbo-partícula es el correcto para su tipo (separable / inseparable / tres palabras)? Si hay pronombre, ¿está en el lugar correcto?',
      '2. Tiempo y concordancia: ¿el tiempo verbal y la concordancia corresponden a lo que quise decir?',
      '3. Léxico: ¿hay una forma más natural de decirlo? Da UNA sola alternativa.',
      '4. Registro: ¿suena a inglés real o a traducción del español?',
      '',
      'Devuelve: (a) los errores con la corrección entre comillas, (b) una versión mejorada de mi frase, (c) una sola cosa concreta que debo recordar de este verbo. Si mi frase ya es correcta, dilo y no inventes errores.'
    ].join('\n');
  }

  async function copiarAlPortapapeles(texto) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(texto);
        return true;
      } catch (e) {
        // continúa al fallback con execCommand
      }
    }
    const aux = document.createElement('textarea');
    aux.value = texto;
    aux.setAttribute('readonly', '');
    aux.style.position = 'fixed';
    aux.style.top = '-9999px';
    aux.style.left = '-9999px';
    aux.style.opacity = '0';
    document.body.appendChild(aux);
    try {
      aux.focus();
      aux.select();
      aux.setSelectionRange(0, texto.length);
      return Boolean(document.execCommand && document.execCommand('copy'));
    } catch (e) {
      return false;
    } finally {
      aux.remove();
    }
  }

  /* ---------- ficha ---------- */

  function abrir(id, opciones) {
    clearTimeout(estado.timerAvance);
    estado.timerAvance = null;
    const v = V.find(x => x.id === id);
    if (!v) return;
    const desdeRepaso = Boolean(opciones && opciones.desdeRepaso);
    if (!estado.abierto) estado.ultimoFoco = document.activeElement;
    estado.abierto = id;
    estado.enRepaso = desdeRepaso;

    const tipo = TIPOS[v.tipo];
    const tema = TEMAS[v.tema];
    const nivel = NIVELES[v.nivel];
    const hoy = hoyLocal();
    const estadoClave = clasificarSrs(v.id, hoy, sumarDias(hoy, 7));
    const pendientesCola = estado.enRepaso ? obtenerPendientes(hoy).length : 0;

    const relacionados = V
      .filter(x => x.id !== v.id && (x.base === v.base || x.parte === v.parte))
      .sort((a, b) => ((b.base === v.base) + (b.parte === v.parte)) - ((a.base === v.base) + (a.parte === v.parte)))
      .slice(0, 5);

    panel.style.setProperty('--c', tipo.color);
    panel.innerHTML = `
      <div class="ficha-cabecera">
        <button class="cerrar" id="cerrar" aria-label="Cerrar ficha">×</button>
        <div class="ficha-meta-superior">
          <span class="badge-tipo">${tipo.nombre}</span>
          <span class="etiqueta-particula">partícula <b>${v.parte}</b></span>
        </div>
        <h2 id="pv-titulo">${v.pv}</h2>
        <p class="sentido">${v.es}</p>
        <div class="pastillas">
          <span class="pastilla nivel-${v.nivel}">${nivel.nombre}</span>
          <span class="pastilla">${v.idiomatico ? 'Sentido idiomático' : 'Sentido literal'}</span>
          <span class="pastilla">${tema.nombre}</span>
        </div>
        <p class="estado-srs" id="estado-srs" data-estado="${estadoClave}">${formatearEstadoSrs(srs[v.id])}</p>
      </div>
      <div class="ficha-cuerpo">
        <section class="bloque bloque-regla">
          <h3>La regla</h3>
          <p class="patron">${tipo.patron(v)}</p>
          <p class="texto">${tipo.regla}</p>
          <p class="prueba">${tipo.prueba}</p>
        </section>

        <section class="bloque bloque-trampa">
          <h3>Trampa frecuente</h3>
          <div class="trampa"><span>Ojo</span><p>${v.trampa}</p></div>
        </section>

        <section class="bloque bloque-ejemplos">
          <h3>Ejemplos complejos</h3>
          ${v.ejemplos.map(e => `
            <figure class="ejemplo">
              <p class="en">${resaltar(e.en, v.pv)}</p>
              <p class="es">${e.es}</p>
              <p class="nota"><span>→</span> ${e.nota}</p>
            </figure>`).join('')}
        </section>

        <section class="bloque bloque-practica">
          <h3>Escribe tú</h3>
          <p class="indicacion">Creación libre: no hay opciones que elegir. Escribe tu frase, guarda y compara con un modelo cuando termines.</p>
          ${v.practica.map((p, i) => `
            <div class="ejercicio" data-idx="${i}">
              <p class="consigna"><b>${String(i + 1).padStart(2, '0')}</b>${p.consigna}</p>
              <textarea rows="4" placeholder="Escribe aquí tu frase en inglés…" aria-label="Tu respuesta al ejercicio ${i + 1}"></textarea>
              <div class="pie-ejercicio">
                <div class="acciones-ejercicio">
                  <button class="copiar-prompt" type="button" title="Copia un prompt listo para pegar en un asistente de IA y revisar tu respuesta">${TEXTO_COPIAR_PROMPT}</button>
                  <span class="contador-palabras" aria-hidden="true">0 palabras</span>
                </div>
                <div class="meta-ejercicio">
                  <button class="ver-modelo" type="button">Ver un modelo posible</button>
                  <span class="estado-guardado"></span>
                </div>
              </div>
              <p class="aviso-copia" hidden></p>
              <div class="copia-manual" hidden>
                <p class="copia-manual-texto">No se pudo copiar automáticamente al portapapeles. Copia este prompt manualmente:</p>
                <textarea class="prompt-manual" rows="6" readonly aria-label="Prompt de revisión para copiar manualmente"></textarea>
                <button class="cerrar-manual" type="button">Ocultar prompt</button>
              </div>
              <div class="modelo" hidden>
                <p class="modelo-en">${resaltar(p.modelo, v.pv)}</p>
                ${p.nota ? `<p class="modelo-nota">${p.nota}</p>` : ''}
              </div>
            </div>`).join('')}
        </section>

        <section class="bloque bloque-srs">
          <h3>¿Cómo te salió?</h3>
          <p class="indicacion">Marca qué tan bien recordaste este verbo para programar su próximo repaso.${pendientesCola > 0 ? ` <span class="cola-repaso">(${pendientesCola} ${pendientesCola === 1 ? 'pendiente' : 'pendientes'} hoy)</span>` : ''}</p>
          <div class="botones-srs" role="group" aria-label="Calificar recuerdo del verbo">
            <button type="button" class="btn-srs btn-srs-5" data-grade="5">Dominado</button>
            <button type="button" class="btn-srs btn-srs-3" data-grade="3">Repasar</button>
            <button type="button" class="btn-srs btn-srs-1" data-grade="1">No lo sabía</button>
          </div>
          <p class="confirmacion-srs" aria-live="polite" hidden></p>
        </section>

        ${relacionados.length ? `
        <section class="bloque bloque-relacionados">
          <h3>Ver también</h3>
          <div class="relacionados">
            ${relacionados.map(r => `<button type="button" class="rel" data-id="${r.id}">${r.pv}</button>`).join('')}
          </div>
        </section>` : ''}

        <div class="ficha-pie">
          <button type="button" class="azar-ficha">Otro verbo al azar</button>
          <span>Esc cierra la ficha</span>
        </div>
      </div>
      <div class="ficha-barra-movil">
        <button type="button" class="azar-ficha azar-movil">Otro al azar</button>
        <button type="button" class="cerrar-movil">Cerrar ficha</button>
      </div>`;

    panel.classList.add('abierta');
    velo.classList.add('visible');
    document.body.classList.add('con-ficha');
    panel.scrollTop = 0;
    const cuerpo = panel.querySelector('.ficha-cuerpo');
    if (cuerpo) cuerpo.scrollTop = 0;

    document.getElementById('cerrar').addEventListener('click', cerrar);
    const cerrarMovil = panel.querySelector('.cerrar-movil');
    if (cerrarMovil) cerrarMovil.addEventListener('click', cerrar);
    panel.querySelectorAll('.rel').forEach(b => b.addEventListener('click', () => abrir(b.dataset.id)));
    panel.querySelectorAll('.azar-ficha').forEach(b => b.addEventListener('click', aleatorio));

    panel.querySelectorAll('.ejercicio').forEach(ej => {
      const idx = Number(ej.dataset.idx);
      const llave = `${v.id}|${idx}`;
      const area = ej.querySelector('textarea');
      const guardado = ej.querySelector('.estado-guardado');
      const contador = ej.querySelector('.contador-palabras');
      const modelo = ej.querySelector('.modelo');
      const boton = ej.querySelector('.ver-modelo');
      const botonCopiar = ej.querySelector('.copiar-prompt');
      const avisoCopia = ej.querySelector('.aviso-copia');
      const copiaManual = ej.querySelector('.copia-manual');
      const promptManual = ej.querySelector('.prompt-manual');
      const cerrarManual = ej.querySelector('.cerrar-manual');

      if (practicas[llave]) area.value = practicas[llave];
      contador.textContent = formatearPalabras(contarPalabras(area.value));

      let timer = null;
      let timerCopia = null;
      let timerAviso = null;

      area.addEventListener('input', () => {
        contador.textContent = formatearPalabras(contarPalabras(area.value));
        if (area.value.trim() && !avisoCopia.hidden) {
          avisoCopia.hidden = true;
          avisoCopia.textContent = '';
        }
        clearTimeout(timer);
        timer = setTimeout(() => {
          practicas[llave] = area.value;
          guardarPracticas();
          guardado.textContent = area.value.trim() ? 'guardado' : '';
          setTimeout(() => { guardado.textContent = ''; }, 1400);
        }, 350);
      });

      botonCopiar.addEventListener('click', async () => {
        const respuesta = area.value.trim();
        if (!respuesta) {
          clearTimeout(timerAviso);
          avisoCopia.textContent = 'Escribe tu respuesta primero';
          avisoCopia.hidden = false;
          anunciar('Escribe tu respuesta primero');
          timerAviso = setTimeout(() => {
            avisoCopia.hidden = true;
            avisoCopia.textContent = '';
          }, 2400);
          return;
        }

        avisoCopia.hidden = true;
        avisoCopia.textContent = '';
        const promptTexto = construirPromptRevision(v, v.practica[idx], respuesta);
        const ok = await copiarAlPortapapeles(promptTexto);
        if (document.activeElement !== botonCopiar && ok) botonCopiar.focus();

        if (ok) {
          copiaManual.hidden = true;
          clearTimeout(timerCopia);
          botonCopiar.textContent = 'Copiado ✓';
          botonCopiar.classList.add('copiado');
          anunciar('Prompt de revisión copiado al portapapeles.');
          timerCopia = setTimeout(() => {
            botonCopiar.textContent = TEXTO_COPIAR_PROMPT;
            botonCopiar.classList.remove('copiado');
          }, 2000);
        } else {
          promptManual.value = promptTexto;
          copiaManual.hidden = false;
          promptManual.focus();
          promptManual.select();
          anunciar('No se pudo copiar automáticamente. Se abrió el cuadro con el prompt para copiarlo manualmente.');
        }
      });

      cerrarManual.addEventListener('click', () => {
        copiaManual.hidden = true;
        botonCopiar.focus();
      });

      boton.addEventListener('click', () => {
        const visible = !modelo.hidden;
        modelo.hidden = visible;
        boton.textContent = visible ? 'Ver un modelo posible' : 'Ocultar el modelo';
      });
    });

    const estadoSrsEl = panel.querySelector('#estado-srs');
    const confirmacionSrs = panel.querySelector('.confirmacion-srs');
    const botonesSrs = Array.from(panel.querySelectorAll('.btn-srs'));
    let timerConfirmacionSrs = null;

    botonesSrs.forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        const grade = Number(btn.dataset.grade);
        const nueva = calificarSrs(v.id, grade);
        if (!nueva) return;

        const hoyActual = hoyLocal();
        const claveActual = clasificarSrs(v.id, hoyActual, sumarDias(hoyActual, 7));
        if (estadoSrsEl) {
          estadoSrsEl.textContent = formatearEstadoSrs(nueva);
          estadoSrsEl.dataset.estado = claveActual;
        }

        const textoDias = `Repaso en ${nueva.interval} ${nueva.interval === 1 ? 'día' : 'días'}`;
        if (estado.criterio === 'repaso') disponer();

        clearTimeout(timerConfirmacionSrs);
        if (estado.enRepaso) {
          const siguientes = obtenerPendientes();
          if (siguientes.length > 0) {
            botonesSrs.forEach(b => { b.disabled = true; });
            if (confirmacionSrs) {
              confirmacionSrs.textContent = `${textoDias} · Siguiente pendiente…`;
              confirmacionSrs.hidden = false;
            }
            anunciar(`${textoDias}. Abriendo siguiente verbo pendiente.`);
            estado.timerAvance = setTimeout(() => {
              estado.timerAvance = null;
              if (estado.abierto === v.id && estado.enRepaso) {
                abrir(siguientes[0].id, { desdeRepaso: true });
              }
            }, 650);
          } else {
            estado.enRepaso = false;
            const colaEl = panel.querySelector('.cola-repaso');
            if (colaEl) colaEl.remove();
            if (confirmacionSrs) {
              confirmacionSrs.textContent = `${textoDias} · ¡Repaso de hoy completado!`;
              confirmacionSrs.hidden = false;
            }
            anunciar(`${textoDias}. Repaso de hoy completado.`);
            timerConfirmacionSrs = setTimeout(() => {
              if (confirmacionSrs) confirmacionSrs.hidden = true;
            }, 3200);
          }
        } else {
          if (confirmacionSrs) {
            confirmacionSrs.textContent = textoDias;
            confirmacionSrs.hidden = false;
          }
          anunciar(textoDias);
          timerConfirmacionSrs = setTimeout(() => {
            if (confirmacionSrs) confirmacionSrs.hidden = true;
          }, 2600);
        }
      });
    });

    setTimeout(() => panel.querySelector('.cerrar').focus(), 60);
  }

  function cerrar() {
    clearTimeout(estado.timerAvance);
    estado.timerAvance = null;
    estado.enRepaso = false;
    if (!estado.abierto) return;
    estado.abierto = null;
    panel.classList.remove('abierta');
    velo.classList.remove('visible');
    document.body.classList.remove('con-ficha');
    setTimeout(() => { if (!estado.abierto) panel.innerHTML = ''; }, 320);
    if (estado.ultimoFoco && document.contains(estado.ultimoFoco) && estado.ultimoFoco.focus) estado.ultimoFoco.focus();
    estado.ultimoFoco = null;
  }

  function resaltar(texto, pv) {
    const base = pv.split(' ')[0];
    // marcamos el bloque completo y, si no aparece tal cual, las dos primeras palabras
    if (texto.includes(pv)) return texto.replace(pv, `<mark>${pv}</mark>`);
    const dos = pv.split(' ').slice(0, 2).join(' ');
    if (texto.includes(dos)) return texto.replace(dos, `<mark>${dos}</mark>`);
    return texto.replace(base, `<mark>${base}</mark>`);
  }

  function aleatorio() {
    const v = V[Math.floor(Math.random() * V.length)];
    abrir(v.id);
  }

  /* ---------- práctica guardada ---------- */

  function cargarPracticas() {
    try { return JSON.parse(localStorage.getItem(CLAVE_PRACTICA)) || {}; }
    catch (e) { return {}; }
  }
  function guardarPracticas() {
    try { localStorage.setItem(CLAVE_PRACTICA, JSON.stringify(practicas)); } catch (e) { /* modo privado */ }
  }

  /* ---------- repaso espaciado (SRS) ---------- */

  function cargarSrs() {
    try {
      const datos = JSON.parse(localStorage.getItem(CLAVE_SRS));
      return datos && typeof datos === 'object' && !Array.isArray(datos) ? datos : {};
    } catch (e) {
      return {};
    }
  }
  function guardarSrs() {
    try { localStorage.setItem(CLAVE_SRS, JSON.stringify(srs)); } catch (e) { /* modo privado */ }
  }

  function formatearFechaLocal(fecha) {
    const y = fecha.getFullYear();
    const m = String(fecha.getMonth() + 1).padStart(2, '0');
    const d = String(fecha.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function hoyLocal() {
    return formatearFechaLocal(new Date());
  }

  function sumarDias(fechaStr, dias) {
    const partes = String(fechaStr).split('-').map(Number);
    const dt = new Date(partes[0], partes[1] - 1, partes[2] + dias, 12, 0, 0);
    return formatearFechaLocal(dt);
  }

  function diasEntre(desdeStr, hastaStr) {
    const a = String(desdeStr).split('-').map(Number);
    const b = String(hastaStr).split('-').map(Number);
    const utcA = Date.UTC(a[0], a[1] - 1, a[2]);
    const utcB = Date.UTC(b[0], b[1] - 1, b[2]);
    return Math.round((utcB - utcA) / 86400000);
  }

  function clasificarSrs(id, hoy, limite7) {
    const entrada = srs[id];
    if (!entrada || typeof entrada.due !== 'string') return 'sin-empezar';
    if (entrada.due < hoy) return 'vencido';
    if (entrada.due === hoy) return 'hoy';
    if (entrada.due <= limite7) return 'proximo';
    return 'mas-adelante';
  }

  function obtenerPendientes(fecha) {
    const hoy = fecha || hoyLocal();
    return V
      .filter(v => {
        const entrada = srs[v.id];
        return entrada && typeof entrada.due === 'string' && entrada.due <= hoy;
      })
      .sort((a, b) => {
        const da = srs[a.id].due;
        const db = srs[b.id].due;
        if (da !== db) return da < db ? -1 : 1;
        return a.pv.localeCompare(b.pv);
      });
  }

  function calificarSrs(id, grade) {
    if (grade !== 1 && grade !== 3 && grade !== 5) return null;
    const prev = srs[id] && typeof srs[id] === 'object' ? srs[id] : {};
    let ease = typeof prev.ease === 'number' && Number.isFinite(prev.ease) ? prev.ease : 2.5;
    let interval = typeof prev.interval === 'number' && Number.isFinite(prev.interval) && prev.interval >= 1 ? prev.interval : 1;
    let reps = typeof prev.reps === 'number' && Number.isFinite(prev.reps) && prev.reps >= 0 ? prev.reps : 0;
    let lapses = typeof prev.lapses === 'number' && Number.isFinite(prev.lapses) && prev.lapses >= 0 ? prev.lapses : 0;

    if (grade === 1) {
      interval = 1;
      ease = Math.max(1.3, ease - 0.2);
      lapses++;
    } else if (grade === 3) {
      interval = Math.max(1, Math.round(interval * 1.2));
      ease = Math.max(1.3, ease - 0.05);
    } else {
      interval = Math.max(2, Math.round(interval * ease));
      ease = Math.min(3.0, ease + 0.1);
      reps++;
    }

    ease = Math.round(ease * 100) / 100;
    interval = Math.min(interval, 120);
    const due = sumarDias(hoyLocal(), interval);
    const nueva = { ease, interval, due, reps, lapses, last: Date.now() };
    srs[id] = nueva;
    guardarSrs();
    return nueva;
  }

  function formatearEstadoSrs(entrada) {
    if (!entrada || typeof entrada.due !== 'string') return 'Sin practicar todavía';
    const diff = diasEntre(hoyLocal(), entrada.due);
    let cuando;
    if (diff < 0) {
      const dias = Math.abs(diff);
      cuando = `vencido hace ${dias} ${dias === 1 ? 'día' : 'días'}`;
    } else if (diff === 0) {
      cuando = 'vence hoy';
    } else if (diff === 1) {
      cuando = 'vence mañana';
    } else {
      cuando = `vence en ${diff} días`;
    }
    const reps = typeof entrada.reps === 'number' && Number.isFinite(entrada.reps) && entrada.reps >= 0 ? entrada.reps : 0;
    const repTexto = `${reps} ${reps === 1 ? 'repaso' : 'repasos'}`;
    return `Repaso: ${cuando} · ${repTexto}`;
  }

  /* ---------- controles ---------- */

  tabs.forEach(t => {
    t.addEventListener('click', () => {
      if (t.dataset.criterio === estado.criterio) return;
      estado.criterio = t.dataset.criterio;
      tabs.forEach(x => x.setAttribute('aria-pressed', String(x === t)));
      disponer();
    });
  });

  buscador.addEventListener('input', () => {
    estado.consulta = buscador.value;
    aplicarFiltro();
  });

  botonAzar.addEventListener('click', aleatorio);

  velo.addEventListener('click', cerrar);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && estado.abierto) cerrar();
    const activo = document.activeElement;
    const editando = activo && (activo.tagName === 'INPUT' || activo.tagName === 'TEXTAREA' || activo.isContentEditable);
    if (e.key === '/' && !editando) {
      e.preventDefault();
      buscador.focus();
    }
  });

  let temporizador = null;
  let ultimoAncho = 0;
  let ultimoAlto = 0;
  if (window.ResizeObserver) {
    new ResizeObserver(() => {
      const w = escenario.clientWidth;
      const h = escenario.clientHeight;
      if (w === ultimoAncho && (w < 640 || h === ultimoAlto)) return;
      ultimoAncho = w;
      ultimoAlto = h;
      clearTimeout(temporizador);
      temporizador = setTimeout(disponer, 140);
    }).observe(escenario);
  } else {
    window.addEventListener('resize', () => {
      clearTimeout(temporizador);
      temporizador = setTimeout(disponer, 200);
    });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => disponer());
  }
  disponer();
})();
