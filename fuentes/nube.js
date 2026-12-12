/* Motor de la nube de chunks.
   Depende de window.CHUNKS (chunks-datos.js). Sin frameworks, sin build.
   El layout es el mismo que el de la nube de phrasal verbs, que ya estaba
   probado (empaquetado determinista, cero solapes): aquí solo cambian los
   datos y las etiquetas. */
(function () {
  'use strict';

  /* Adaptador. El empaquetador no sabe de chunks: necesita una etiqueta, un
     grupo primario y uno secundario. El chunk ocupa el sitio del verbo, el
     tipo el del grupo y la función el de la partícula. */
  const REGISTRO_CHUNK = { informal: 'informal', neutro: 'neutro', formal: 'formal' };
  const V = (window.CHUNKS || []).map(function (c) {
    return {
      id: c.id, pv: c.chunk, es: c.es, tipo: c.tipo,
      base: c.registro, parte: c.funcion,
      tema: c.tema, idiomatico: c.registro === 'informal',
      registro: c.registro, nivel: c.nivel, peso: c.peso,
      trampa: c.trampa, ejemplos: c.ejemplos, practica: c.practica
    };
  });
  /* El motor se monta en dos sitios: solo (index.html) y como pestaña dentro de
     la app de phrasal verbs, donde convive con otra nube en el mismo documento.
     Por eso todo se busca dentro de su raíz y la segunda copia lleva los ids
     prefijados (ch-). Sin esto, dos nubes en una página se pisan los getElementById. */
  const RAIZ = document.getElementById('mod-chunks') || document.getElementById('mod-nube') || document.body;
  const PFX = RAIZ.dataset.prefijo || '';
  const porId = (nombre) => document.getElementById(PFX + nombre);
  const visible = () => RAIZ.getClientRects().length > 0;

  const escenario = porId('escenario');
  const nube = porId('nube');
  const panel = porId('panel');
  const velo = porId('velo');
  const resumen = porId('resumen');
  const buscador = porId('buscar');
  const botonAzar = porId('azar');
  const anunciador = porId('anunciador');
  const tooltipArista = porId('tooltip-arista');
  const avisoArista = porId('aviso-arista');
  const btnZoomIn = porId('zoom-in');
  const btnZoomOut = porId('zoom-out');
  const btnZoomReset = porId('zoom-reset');
  const zoomLectura = porId('zoom-lectura');
  const estadoZoom = porId('estado-zoom');
  const tabs = Array.from(RAIZ.querySelectorAll('.criterio'));

  const ESCALA_RESERVA = 1.08;
  const SOMA_GAP = 5;
  const ZOOM_MIN = 0.7;
  // Excepción solo en modo ficha: si reducir el pan no basta para que los 72 nodos
  // quepan a ZOOM_MIN en el espacio libre junto al panel, se permite bajar hasta 0.55.
  const ZOOM_MIN_FICHA = 0.55;
  const ZOOM_MAX = 2.6;
  const MAX_ARISTAS_NODO = 4;
  const MAX_ARISTAS_TOTAL = 140;
  const OPOSICIONES = [['on', 'off'], ['up', 'down'], ['in', 'out']];
  const reduceMotionMQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const principal = RAIZ.querySelector('.principal') || document.querySelector('.principal');

  /* Borradores y repaso se guardan por módulo: verbos y chunks comparten
     documento pero no progreso. */
  const ESPACIO = RAIZ.dataset.claves || 'pv';
  const CLAVE_PRACTICA = ESPACIO + '-nube-practica-v1';
  const CLAVE_SRS = ESPACIO + '-srs-v1';
  const practicas = cargarPracticas();
  const srs = cargarSrs();

  const TIPO_PROMPT = {
    apertura: 'apertura',
    conector: 'conector',
    atenuador: 'atenuador',
    formula: 'fórmula fija'
  };
  const TEXTO_COPIAR_PROMPT = 'Copiar prompt para revisión';

  const PALETA = [
    '#8fb8ff', '#f2b880', '#9ee6b8', '#e9a0c8', '#c3a8ff',
    '#ffd479', '#7fd8d8', '#ff9f8f', '#b8d96a', '#a9b6c9',
    '#e0b3ff', '#8fd3c0', '#f5c6a5'
  ];

  const TIPOS = {
    apertura: {
      nombre: 'Aperturas', color: '#8fb8ff',
      regla: 'Abren un tema, una opinión o una historia. Van al principio y avisan de lo que viene: si las quitas, la frase sigue siendo correcta pero suena seca y de examen.',
      patron: v => `${v.pv} + [lo que abres]`,
      prueba: `Si la frase pierde naturalidad al quitarlo pero no cambia de significado, es una apertura.`
    },
    conector: {
      nombre: 'Conectores', color: '#f2b880',
      regla: 'Unen dos ideas y dicen qué relación hay entre ellas: contraste, causa, tiempo, ejemplo. El error típico es usarlos como comodín sin que la relación exista.',
      patron: v => `[idea 1] + ${v.pv} + [idea 2]`,
      prueba: `Pregúntate qué relación añade: si es solo "y además", sobra.`
    },
    atenuador: {
      nombre: 'Atenuadores', color: '#9ee6b8',
      regla: 'Bajan la intensidad de lo que dices: suavizan una negativa, una crítica o una duda. Sin ellos el inglés suena cortante aunque la gramática sea perfecta.',
      patron: v => `${v.pv} + [lo que suavizas]`,
      prueba: `Si al quitarlo la frase suena más agresiva, estaba haciendo su trabajo.`
    },
    formula: {
      nombre: 'Fórmulas', color: '#c3a8ff',
      regla: 'Bloques cerrados que se dicen enteros: no se conjugan ni se traducen palabra por palabra. Aprender el bloque completo es más rápido que entenderlo por partes.',
      patron: v => `${v.pv}`,
      prueba: `Si puedes cambiar una palabra y sigue significando lo mismo, no es fórmula: es colocación libre.`
    }
  };

  const TEMAS = {
    trabajo: { nombre: 'Trabajo', color: '#8fb8ff' },
    social: { nombre: 'Social', color: '#e9a0c8' },
    viajes: { nombre: 'Viajes', color: '#7fd8d8' },
    estudio: { nombre: 'Estudio', color: '#9ee6b8' },
    opinion: { nombre: 'Opinión', color: '#f2b880' },
    diario: { nombre: 'Día a día', color: '#c3a8ff' }
  };

  const NIVELES = { 1: { nombre: 'A2', color: '#9ee6b8' }, 2: { nombre: 'B1', color: '#8fb8ff' }, 3: { nombre: 'B2', color: '#c3a8ff' } };
  const REGISTRO = { informal: { nombre: 'Informal', color: '#f2b880' }, neutro: { nombre: 'Neutro', color: '#8fb8ff' }, formal: { nombre: 'Formal', color: '#c3a8ff' } };
  const GRUPOS_REPASO = {
    vencido: { nombre: 'Vencidos', color: '#ff7b72' },
    hoy: { nombre: 'Para hoy', color: '#ffd479' },
    proximo: { nombre: 'Próximos 7 días', color: '#7fb0e8' },
    'mas-adelante': { nombre: 'Más adelante', color: '#9ee6b8' },
    'sin-empezar-a2': { nombre: 'Sin empezar · A2', color: '#8ec9b0' },
    'sin-empezar-b1': { nombre: 'Sin empezar · B1', color: '#8da7c7' },
    'sin-empezar-b2': { nombre: 'Sin empezar · B2', color: '#a89ac7' }
  };

  const CRITERIOS = {
    gramatica: {
      etiqueta: 'Gramática',
      grupos: () => Object.keys(TIPOS).map(k => ({ clave: k, nombre: TIPOS[k].nombre, color: TIPOS[k].color, items: V.filter(v => v.tipo === k) }))
    },
    funcion: {
      etiqueta: 'Función',
      grupos: () => agruparPor(v => v.parte, 'otras', 'Otras funciones')
    },
    registro: {
      etiqueta: 'Registro',
      grupos: () => Object.keys(REGISTRO).map(k => ({ clave: k, nombre: REGISTRO[k].nombre, color: REGISTRO[k].color, items: V.filter(v => v.registro === k) })).filter(g => g.items.length)
    },
    tema: {
      etiqueta: 'Contexto',
      grupos: () => Object.keys(TEMAS).map(k => ({ clave: k, nombre: TEMAS[k].nombre, color: TEMAS[k].color, items: V.filter(v => v.tema === k) })).filter(g => g.items.length)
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
        const cubetas = {
          vencido: [], hoy: [], proximo: [], 'mas-adelante': [],
          'sin-empezar-a2': [], 'sin-empezar-b1': [], 'sin-empezar-b2': []
        };
        V.forEach(v => {
          let clave = clasificarSrs(v.id, hoy, limite7);
          if (clave === 'sin-empezar') {
            clave = v.nivel === 1 ? 'sin-empezar-a2' : v.nivel === 2 ? 'sin-empezar-b1' : 'sin-empezar-b2';
          }
          cubetas[clave].push(v);
        });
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
  const vista = {
    zoom: 1,
    panX: 0,
    panY: 0,
    fitLeft: 0,
    fitRight: 0,
    fitTop: 0,
    fitBottom: 0,
    nodosLeft: 0,
    nodosRight: 0,
    nodosTop: 0,
    nodosBottom: 0,
    posNodos: new Map(),
    W: 0,
    H: 0,
    esLista: false,
    enModoFicha: false,
    previaFicha: null,
    arrastrando: false,
    ignorarClickHasta: 0,
    timerAnuncioZoom: null,
    timerAnimVista: null,
    timerAvisoArista: null,
    aristaSeleccionada: null
  };

  function reduceMovimiento() {
    return Boolean(reduceMotionMQ && reduceMotionMQ.matches);
  }

  function hashId(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function profundidadDe(id) {
    return (hashId(id) % 10001) / 10000;
  }

  /* ---------- medida y colocación ---------- */

  const lienzo = document.createElement('canvas').getContext('2d');
  const TAM = { 1: 11.5, 2: 12, 3: 12.5 };

  function medirTexto(texto, fs, peso) {
    lienzo.font = `${peso || 600} ${fs}px Manrope, "Segoe UI", system-ui, sans-serif`;
    return lienzo.measureText(texto).width;
  }

  function diametroSoma(peso, z) {
    const base = peso === 1 ? 16 : peso === 3 ? 21 : 18;
    const span = peso === 1 ? 6 : peso === 3 ? 9 : 8;
    return Math.round(base + span * z);
  }

  /* Medir el texto con canvas no es gratis y se repetía por cada nodo en cada
     repintado (dos veces por nodo al estimar el área). El tamaño solo depende de
     la etiqueta y del cuerpo de letra, así que se cachea. */
  const memoMedidas = new Map();
  function tamanoMaximoNodo(v, fs) {
    const clave = v.id + '|' + fs;
    const guardado = memoMedidas.get(clave);
    if (guardado) return guardado;
    const dim = medirTamanoNodo(v, fs);
    memoMedidas.set(clave, dim);
    return dim;
  }
  function medirTamanoNodo(v, fs) {
    const peso = v.peso === 3 ? 700 : v.peso === 1 ? 500 : 600;
    const z = profundidadDe(v.id);
    const somaDia = diametroSoma(v.peso, z);
    const etiquetaW = Math.ceil(medirTexto(v.pv, fs, peso) * 1.08 + v.pv.length * fs * 0.01 + 8);
    const etiquetaH = fs >= 12.5 ? 16 : 15;
    const w0 = Math.max(somaDia, etiquetaW);
    const h0 = somaDia + SOMA_GAP + etiquetaH;
    return {
      w0,
      h0,
      somaDia,
      etiquetaH,
      z,
      w: Math.ceil(w0 * ESCALA_RESERVA),
      h: Math.ceil(h0 * ESCALA_RESERVA)
    };
  }

  /* Índice espacial para el empaquetado. Antes cada candidato se comparaba con
     todos los nodos ya colocados; con 120 etiquetas eso son cientos de miles de
     comparaciones por repintado y el clic se iba a casi un segundo. La rejilla
     deja la comprobación en O(1) sin cambiar el resultado del empaquetado. */
  const CELDA = 96;
  function crearRejilla() {
    const celdas = new Map();
    const clave = (cx, cy) => cx + ',' + cy;
    const recorrer = (x, y, w, h, fn) => {
      const cx1 = Math.floor((x - w / 2 - 8) / CELDA);
      const cx2 = Math.floor((x + w / 2 + 8) / CELDA);
      const cy1 = Math.floor((y - h / 2 - 8) / CELDA);
      const cy2 = Math.floor((y + h / 2 + 8) / CELDA);
      for (let cx = cx1; cx <= cx2; cx++) {
        for (let cy = cy1; cy <= cy2; cy++) fn(clave(cx, cy));
      }
    };
    return {
      choca(x, y, w, h) {
        let choca = false;
        recorrer(x, y, w, h, k => {
          if (choca) return;
          const lista = celdas.get(k);
          if (!lista) return;
          for (const o of lista) {
            if (Math.abs(o.x - x) < (o.w + w) / 2 + 8 && Math.abs(o.y - y) < (o.h + h) / 2 + 8) { choca = true; return; }
          }
        });
        return choca;
      },
      insertar(c) {
        recorrer(c.x, c.y, c.w, c.h, k => {
          let lista = celdas.get(k);
          if (!lista) { lista = []; celdas.set(k, lista); }
          lista.push(c);
        });
      }
    };
  }

  function centrosDe(grupos, W, H) {
    const k = grupos.length;
    const cx = W / 2, cy = H / 2;
    if (k === 1) return [[cx, cy]];
    if (k === 2) return [[cx - W * 0.25, cy], [cx + W * 0.25, cy]];
    if (k === 3) return [[cx, cy - H * 0.22], [cx - W * 0.27, cy + H * 0.2], [cx + W * 0.27, cy + H * 0.2]];
    const minLen = Math.min(...grupos.map(g => g.items.length));
    const maxLen = Math.max(...grupos.map(g => g.items.length));
    if (k === 4 && maxLen <= minLen * 4) {
      return [[cx - W * 0.25, cy - H * 0.22], [cx + W * 0.25, cy - H * 0.22], [cx - W * 0.25, cy + H * 0.22], [cx + W * 0.25, cy + H * 0.22]];
    }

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

  function intentarColocar(v, fs, gi, semilla, centros, rejilla, W, H, estricto, margen) {
    const dim = tamanoMaximoNodo(v, fs);
    const { w, h } = dim;
    const [cx0, cy0] = centros[gi];
    for (let i = 0; i < 3600; i++) {
      const t = i + semilla * 17 + gi * 5;
      const ang = t * 0.46;
      const rad = 7 * Math.sqrt(t);
      const x = cx0 + Math.cos(ang) * rad * 1.35 + Math.sin(t * 12.9898) * 4;
      const y = cy0 + Math.sin(ang) * rad + Math.cos(t * 78.233) * 3;
      if (x - w / 2 < 14 || x + w / 2 > W - 14 || y - h / 2 < 44 || y + h / 2 > H - 14) continue;
      if (rejilla.choca(x, y, w, h)) continue;
      if (estricto && !esDelGrupo(x, y, gi, centros, margen)) continue;
      return { x, y, ...dim };
    }
    if (!estricto) {
      let mejor = null;
      let mejorD = Infinity;
      for (let y = Math.ceil(44 + h / 2); y <= H - 14 - h / 2; y += 10) {
        for (let x = Math.ceil(14 + w / 2); x <= W - 14 - w / 2; x += 14) {
          const d = (x - cx0) ** 2 + (y - cy0) ** 2;
          if (d >= mejorD) continue;
          if (!rejilla.choca(x, y, w, h)) {
            mejor = { x, y, ...dim };
            mejorD = d;
          }
        }
      }
      if (mejor) return mejor;
    }
    return null;
  }

  function empaquetar(grupos, W, H, escalaFuente, margen) {
    const centros = centrosDe(grupos, W, H);
    const rejilla = crearRejilla();
    const ocupados = [];
    const colocados = [];
    const cajas = grupos.map(() => ({ x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity }));
    let fallos = 0;

    grupos.forEach((grupo, gi) => {
      const items = grupo.items.slice().sort((a, b) => (b.peso - a.peso) || (a.pv.length - b.pv.length) || a.id.localeCompare(b.id));
      items.forEach((v, vi) => {
        let fs = Math.max(11.5, Math.min(12.5, +(TAM[v.peso] * escalaFuente).toFixed(2)));
        let caja = intentarColocar(v, fs, gi, vi, centros, rejilla, W, H, true, margen);
        if (!caja) {
          fs = Math.max(11.5, +(fs * 0.96).toFixed(2));
          caja = intentarColocar(v, fs, gi, vi, centros, rejilla, W, H, true, margen);
        }
        if (!caja) caja = intentarColocar(v, fs, gi, vi, centros, rejilla, W, H, false, 0);
        if (!caja) {
          const dim = tamanoMaximoNodo(v, fs);
          caja = { x: centros[gi][0], y: centros[gi][1], ...dim };
          fallos++;
        }
        caja.fs = fs;
        caja.v = v;
        caja.gi = gi;
        caja.somaX = caja.x;
        caja.somaY = caja.y - (SOMA_GAP + caja.etiquetaH) / 2;
        ocupados.push(caja);
        rejilla.insertar(caja);
        colocados.push(caja);
        const c = cajas[gi];
        c.x1 = Math.min(c.x1, caja.x - caja.w / 2); c.x2 = Math.max(c.x2, caja.x + caja.w / 2);
        c.y1 = Math.min(c.y1, caja.y - caja.h / 2); c.y2 = Math.max(c.y2, caja.y + caja.h / 2);
      });
    });

    return { centros, ocupados, colocados, cajas, fallos, packW: W, packH: H };
  }

  function crearNodo(v) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'nodo';
    el.dataset.id = v.id;
    el.innerHTML = `<span class="soma" aria-hidden="true"></span><span class="etiqueta">${v.pv}</span>`;
    el.setAttribute('aria-label', `${v.pv}: ${v.es}`);
    el.addEventListener('click', () => {
      if (Date.now() < vista.ignorarClickHasta) return;
      abrir(v.id);
    });
    el.addEventListener('mouseenter', () => resaltarAristasDeNodo(v.id));
    el.addEventListener('mouseleave', () => resaltarAristasDeNodo(estado.abierto || null));
    el.addEventListener('focus', () => resaltarAristasDeNodo(v.id));
    el.addEventListener('blur', () => resaltarAristasDeNodo(estado.abierto || null));
    return el;
  }

  /* ---------- aristas didácticas ---------- */

  function construirAristas(colocados, grupos, packW, packH) {
    const candidatos = [];
    for (let i = 0; i < colocados.length; i++) {
      for (let j = i + 1; j < colocados.length; j++) {
        const a = colocados[i];
        const b = colocados[j];
        let tipo = null;
        let tooltip = '';
        if (a.v.base === b.v.base) {
          for (const par of OPOSICIONES) {
            if ((a.v.parte === par[0] && b.v.parte === par[1]) || (a.v.parte === par[1] && b.v.parte === par[0])) {
              tipo = 'oposicion';
              tooltip = `partículas opuestas: ${par[0]} / ${par[1]}`;
              break;
            }
          }
          if (!tipo) {
            tipo = 'base';
            tooltip = `mismo registro: ${a.v.base}`;
          }
        } else if (a.v.parte === b.v.parte) {
          tipo = 'particula';
          tooltip = `misma función: ${a.v.parte}`;
        }
        if (!tipo) continue;

        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        const clave = a.v.id < b.v.id ? `${a.v.id}|${b.v.id}` : `${b.v.id}|${a.v.id}`;
        candidatos.push({
          a,
          b,
          tipo,
          tooltip,
          dist,
          clave,
          color: grupos[a.gi] ? grupos[a.gi].color : '#8fb8ff'
        });
      }
    }

    const prioridad = { oposicion: 0, base: 1, particula: 2 };
    candidatos.sort((x, y) => (prioridad[x.tipo] - prioridad[y.tipo]) || (x.dist - y.dist) || x.clave.localeCompare(y.clave));

    const grado = new Map();
    const vistos = new Set();
    const tieneParticula = new Set();
    let seleccionadas = [];

    function agregar(c) {
      vistos.add(c.clave);
      grado.set(c.a.v.id, (grado.get(c.a.v.id) || 0) + 1);
      grado.set(c.b.v.id, (grado.get(c.b.v.id) || 0) + 1);
      if (c.tipo === 'particula') {
        tieneParticula.add(c.a.v.id);
        tieneParticula.add(c.b.v.id);
      }
      seleccionadas.push(c);
    }

    // Pasada 1: oposiciones (siempre) y mismo verbo base (hasta MAX_ARISTAS_NODO)
    for (const c of candidatos) {
      if (c.tipo === 'particula' || vistos.has(c.clave)) continue;
      const da = grado.get(c.a.v.id) || 0;
      const db = grado.get(c.b.v.id) || 0;
      if (c.tipo !== 'oposicion' && (da >= MAX_ARISTAS_NODO || db >= MAX_ARISTAS_NODO)) continue;
      agregar(c);
    }

    // Pasada 2: garantizar al menos una arista de misma partícula para todo nodo
    // que comparta partícula con otro (ej. turn up con up), sin que base/oposición
    // saturen antes su grado.
    const candParticula = candidatos.filter(c => c.tipo === 'particula');
    for (const c of candParticula) {
      if (vistos.has(c.clave)) continue;
      const fa = !tieneParticula.has(c.a.v.id);
      const fb = !tieneParticula.has(c.b.v.id);
      if (!fa || !fb) continue;
      const da = grado.get(c.a.v.id) || 0;
      const db = grado.get(c.b.v.id) || 0;
      if (da <= MAX_ARISTAS_NODO && db <= MAX_ARISTAS_NODO) agregar(c);
    }
    for (const c of candParticula) {
      if (vistos.has(c.clave)) continue;
      const fa = !tieneParticula.has(c.a.v.id);
      const fb = !tieneParticula.has(c.b.v.id);
      if (!fa && !fb) continue;
      const da = grado.get(c.a.v.id) || 0;
      const db = grado.get(c.b.v.id) || 0;
      if (da <= MAX_ARISTAS_NODO && db <= MAX_ARISTAS_NODO) agregar(c);
    }
    for (const c of candParticula) {
      if (vistos.has(c.clave)) continue;
      if (!tieneParticula.has(c.a.v.id) || !tieneParticula.has(c.b.v.id)) agregar(c);
    }

    // Pasada 3: completar conexiones adicionales de partícula en nodos con grado bajo
    for (const c of candParticula) {
      if (vistos.has(c.clave)) continue;
      const da = grado.get(c.a.v.id) || 0;
      const db = grado.get(c.b.v.id) || 0;
      if ((da >= 2 && db >= 2) || da >= MAX_ARISTAS_NODO || db >= MAX_ARISTAS_NODO) continue;
      agregar(c);
    }

    if (seleccionadas.length > MAX_ARISTAS_TOTAL) {
      const particulasPorNodo = new Map();
      seleccionadas.forEach(e => {
        if (e.tipo === 'particula') {
          particulasPorNodo.set(e.a.v.id, (particulasPorNodo.get(e.a.v.id) || 0) + 1);
          particulasPorNodo.set(e.b.v.id, (particulasPorNodo.get(e.b.v.id) || 0) + 1);
        }
      });
      const diag = Math.hypot(packW || 1, packH || 1);
      const largas = seleccionadas
        .filter(e => e.tipo !== 'oposicion' && e.dist > diag * 0.78)
        .sort((x, y) => y.dist - x.dist);
      const descartar = new Set();
      for (const e of largas) {
        if (seleccionadas.length - descartar.size <= MAX_ARISTAS_TOTAL) break;
        if (e.tipo === 'particula') {
          const pa = particulasPorNodo.get(e.a.v.id) || 0;
          const pb = particulasPorNodo.get(e.b.v.id) || 0;
          if (pa <= 1 || pb <= 1) continue;
          particulasPorNodo.set(e.a.v.id, pa - 1);
          particulasPorNodo.set(e.b.v.id, pb - 1);
        }
        descartar.add(e.clave);
      }
      seleccionadas = seleccionadas.filter(e => !descartar.has(e.clave));

      if (seleccionadas.length > MAX_ARISTAS_TOTAL) {
        seleccionadas.sort((x, y) => (prioridad[x.tipo] - prioridad[y.tipo]) || (x.dist - y.dist) || x.clave.localeCompare(y.clave));
        seleccionadas = seleccionadas.slice(0, MAX_ARISTAS_TOTAL);
      }
    }

    window.__pvAristas = seleccionadas.length;
    return seleccionadas;
  }

  function ocultarTooltipArista() {
    if (!tooltipArista) return;
    tooltipArista.hidden = true;
    tooltipArista.textContent = '';
  }

  function mostrarTooltipArista(texto, clienteX, clienteY) {
    if (!tooltipArista || vista.esLista) return;
    const rect = escenario.getBoundingClientRect();
    const left = Math.max(70, Math.min(rect.width - 70, clienteX - rect.left));
    const top = Math.max(40, Math.min(rect.height - 16, clienteY - rect.top));
    tooltipArista.textContent = texto;
    tooltipArista.style.left = `${left}px`;
    tooltipArista.style.top = `${top}px`;
    tooltipArista.hidden = false;
  }

  function limpiarSeleccionArista() {
    clearTimeout(vista.timerAvisoArista);
    vista.timerAvisoArista = null;
    vista.aristaSeleccionada = null;
    nube.querySelectorAll('.nodo.extremo-arista').forEach(n => n.classList.remove('extremo-arista'));
    nube.querySelectorAll('.arista.seleccionada').forEach(a => a.classList.remove('seleccionada'));
    if (avisoArista) {
      avisoArista.hidden = true;
      avisoArista.textContent = '';
    }
  }

  function seleccionarArista(arista, gEl) {
    limpiarSeleccionArista();
    vista.aristaSeleccionada = arista.clave;
    if (gEl) gEl.classList.add('seleccionada');
    const nodoA = nube.querySelector(`.nodo[data-id="${arista.a.v.id}"]`);
    const nodoB = nube.querySelector(`.nodo[data-id="${arista.b.v.id}"]`);
    if (nodoA) nodoA.classList.add('extremo-arista');
    if (nodoB) nodoB.classList.add('extremo-arista');

    const mensaje = `${arista.a.v.pv} ↔ ${arista.b.v.pv} · ${arista.tooltip}`;
    if (avisoArista) {
      avisoArista.textContent = mensaje;
      avisoArista.hidden = false;
    }
    anunciar(mensaje);
    vista.timerAvisoArista = setTimeout(() => {
      limpiarSeleccionArista();
    }, 3200);
  }

  function resaltarAristasDeNodo(id) {
    const capa = nube.querySelector('.capa-aristas');
    if (!capa) return;
    const aristas = capa.querySelectorAll('.arista');
    if (!id) {
      capa.classList.remove('con-foco');
      aristas.forEach(a => a.classList.remove('activa'));
      return;
    }
    capa.classList.add('con-foco');
    const activas = [];
    aristas.forEach(a => {
      const conectado = a.dataset.a === id || a.dataset.b === id;
      a.classList.toggle('activa', conectado);
      if (conectado) activas.push(a);
    });
    // Pintar las aristas activas de los tres tipos encima de las atenuadas
    activas.forEach(a => capa.appendChild(a));
  }

  function puntoBordeSoma(caja, ux, uy) {
    const r = caja.somaDia / 2 + 2;
    const len = Math.hypot(ux, uy);
    if (!len) return [caja.somaX, caja.somaY];
    return [caja.somaX + (ux / len) * r, caja.somaY + (uy / len) * r];
  }

  function crearBlobNebula(grupo, gi, c) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const cx = (c.x1 + c.x2) / 2;
    const cy = (c.y1 + c.y2) / 2;
    const rx = Math.max(48, (c.x2 - c.x1) / 2 + 28);
    const ry = Math.max(44, (c.y2 - c.y1) / 2 + 28);
    const pad = Math.max(rx, ry) * 0.35 + 24;
    const svgW = Math.ceil(rx * 2 + pad * 2);
    const svgH = Math.ceil(ry * 2 + pad * 2);
    const ocx = svgW / 2;
    const ocy = svgH / 2;

    const h = hashId(grupo.nombre);
    const phi1 = ((h & 255) / 255) * Math.PI * 2;
    const phi2 = (((h >>> 8) & 255) / 255) * Math.PI * 2;
    const phi3 = (((h >>> 16) & 255) / 255) * Math.PI * 2;

    const N = 36;
    const pts = [];
    for (let i = 0; i < N; i++) {
      const ang = (i / N) * Math.PI * 2;
      const mod = 1 + 0.12 * Math.sin(2 * ang + phi1) + 0.08 * Math.sin(3 * ang + phi2) + 0.05 * Math.sin(5 * ang + phi3);
      pts.push([ocx + Math.cos(ang) * rx * mod, ocy + Math.sin(ang) * ry * mod]);
    }

    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < N; i++) {
      const p0 = pts[(i - 1 + N) % N];
      const p1 = pts[i];
      const p2 = pts[(i + 1) % N];
      const p3 = pts[(i + 2) % N];
      const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
      const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
      const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
      const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    d += ' Z';

    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'nebula');
    svg.dataset.grupo = String(gi);
    svg.setAttribute('width', String(svgW));
    svg.setAttribute('height', String(svgH));
    svg.setAttribute('viewBox', `0 0 ${svgW} ${svgH}`);
    svg.setAttribute('aria-hidden', 'true');
    svg.style.left = `${(cx - ocx).toFixed(1)}px`;
    svg.style.top = `${(cy - ocy).toFixed(1)}px`;

    const gradId = `neb-grad-${gi}`;
    const defs = document.createElementNS(svgNS, 'defs');
    const grad = document.createElementNS(svgNS, 'radialGradient');
    grad.setAttribute('id', gradId);
    grad.setAttribute('cx', '50%');
    grad.setAttribute('cy', '50%');
    grad.setAttribute('r', '50%');

    const stops = [
      ['0%', '0.14'],
      ['62%', '0.10'],
      ['100%', '0']
    ];
    for (const [offset, op] of stops) {
      const s = document.createElementNS(svgNS, 'stop');
      s.setAttribute('offset', offset);
      s.setAttribute('stop-color', grupo.color);
      s.setAttribute('stop-opacity', op);
      grad.appendChild(s);
    }
    defs.appendChild(grad);
    svg.appendChild(defs);

    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', d);
    path.setAttribute('fill', `url(#${gradId})`);
    path.setAttribute('stroke', grupo.color);
    path.setAttribute('stroke-opacity', '0.22');
    path.setAttribute('stroke-width', '1');
    svg.appendChild(path);

    return svg;
  }

  function renderizarAristas(aristas, svgW, svgH, contenedor) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'capa-aristas');
    svg.setAttribute('width', String(svgW));
    svg.setAttribute('height', String(svgH));
    svg.setAttribute('viewBox', `0 0 ${svgW} ${svgH}`);
    svg.setAttribute('aria-hidden', 'false');

    aristas.forEach(arista => {
      const x1 = arista.a.somaX;
      const y1 = arista.a.somaY;
      const x2 = arista.b.somaX;
      const y2 = arista.b.somaY;
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const signo = (hashId(arista.clave) & 1) ? 1 : -1;
      const curv = Math.min(48, Math.max(14, len * 0.16)) * signo;
      const cx = (x1 + x2) / 2 + nx * curv;
      const cy = (y1 + y2) / 2 + ny * curv;

      const [px1, py1] = puntoBordeSoma(arista.a, cx - x1, cy - y1);
      const [px2, py2] = puntoBordeSoma(arista.b, cx - x2, cy - y2);

      const g = document.createElementNS(svgNS, 'g');
      g.setAttribute('class', `arista arista-${arista.tipo}`);
      g.dataset.tipo = arista.tipo;
      g.dataset.a = arista.a.v.id;
      g.dataset.b = arista.b.v.id;
      g.dataset.clave = arista.clave;
      g.dataset.tooltip = arista.tooltip;
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', `${arista.tooltip}: ${arista.a.v.pv} y ${arista.b.v.pv}`);
      g.style.setProperty('--c', arista.color);

      const title = document.createElementNS(svgNS, 'title');
      title.textContent = arista.tooltip;
      g.appendChild(title);

      if (arista.tipo === 'oposicion') {
        const off = 2.2;
        for (const s of [-off, off]) {
          const path = document.createElementNS(svgNS, 'path');
          path.setAttribute('class', 'arista-trazo');
          path.setAttribute('d', `M ${(px1 + nx * s).toFixed(1)} ${(py1 + ny * s).toFixed(1)} Q ${(cx + nx * s).toFixed(1)} ${(cy + ny * s).toFixed(1)} ${(px2 + nx * s).toFixed(1)} ${(py2 + ny * s).toFixed(1)}`);
          g.appendChild(path);
        }
      } else {
        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('class', 'arista-trazo');
        path.setAttribute('d', `M ${px1.toFixed(1)} ${py1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${px2.toFixed(1)} ${py2.toFixed(1)}`);
        g.appendChild(path);
      }

      for (const [ax, ay] of [[px1, py1], [px2, py2]]) {
        const ancla = document.createElementNS(svgNS, 'circle');
        ancla.setAttribute('class', 'arista-ancla');
        ancla.setAttribute('cx', ax.toFixed(1));
        ancla.setAttribute('cy', ay.toFixed(1));
        ancla.setAttribute('r', '1.8');
        g.appendChild(ancla);
      }

      g.addEventListener('mouseenter', e => mostrarTooltipArista(arista.tooltip, e.clientX, e.clientY));
      g.addEventListener('mousemove', e => mostrarTooltipArista(arista.tooltip, e.clientX, e.clientY));
      g.addEventListener('mouseleave', ocultarTooltipArista);
      g.addEventListener('focus', () => {
        const rect = g.getBoundingClientRect();
        mostrarTooltipArista(arista.tooltip, rect.left + rect.width / 2, rect.top + rect.height / 2);
      });
      g.addEventListener('blur', ocultarTooltipArista);
      g.addEventListener('click', e => {
        if (Date.now() < vista.ignorarClickHasta) return;
        e.stopPropagation();
        seleccionarArista(arista, g);
      });
      g.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          seleccionarArista(arista, g);
        }
      });

      svg.appendChild(g);
    });

    (contenedor || nube).appendChild(svg);
  }

  /* ---------- zoom y paneo ---------- */

  function actualizarControlesZoom() {
    const pct = Math.round(vista.zoom * 100);
    const zoomMinActual = vista.enModoFicha ? ZOOM_MIN_FICHA : ZOOM_MIN;
    if (zoomLectura) zoomLectura.textContent = `${pct}%`;
    if (btnZoomIn) btnZoomIn.disabled = vista.zoom >= ZOOM_MAX - 0.01;
    if (btnZoomOut) btnZoomOut.disabled = vista.zoom <= zoomMinActual + 0.01;
    escenario.classList.toggle('con-zoom', !vista.esLista && vista.zoom > 1.001);
  }

  function anunciarZoom(texto, inmediato) {
    if (!estadoZoom) return;
    clearTimeout(vista.timerAnuncioZoom);
    const lanzar = () => {
      estadoZoom.textContent = '';
      setTimeout(() => { estadoZoom.textContent = texto; }, 16);
    };
    if (inmediato) lanzar();
    else vista.timerAnuncioZoom = setTimeout(lanzar, 220);
  }

  function limitarVista() {
    if (!vista.W || !vista.H) return;
    const gw = (vista.fitRight - vista.fitLeft) * vista.zoom;
    const gh = (vista.fitBottom - vista.fitTop) * vista.zoom;

    let minPanX, maxPanX;
    if (gw <= vista.W - 24) {
      minPanX = 12 - vista.fitLeft * vista.zoom;
      maxPanX = (vista.W - 12) - vista.fitRight * vista.zoom;
    } else {
      minPanX = (vista.W - 48) - vista.fitRight * vista.zoom;
      maxPanX = 48 - vista.fitLeft * vista.zoom;
    }

    let minPanY, maxPanY;
    if (gh <= vista.H - 24) {
      minPanY = 12 - vista.fitTop * vista.zoom;
      maxPanY = (vista.H - 12) - vista.fitBottom * vista.zoom;
    } else {
      minPanY = (vista.H - 48) - vista.fitBottom * vista.zoom;
      maxPanY = 48 - vista.fitTop * vista.zoom;
    }

    vista.panX = Math.max(minPanX, Math.min(maxPanX, vista.panX));
    vista.panY = Math.max(minPanY, Math.min(maxPanY, vista.panY));
  }

  function aplicarTransformNube(opciones) {
    if (vista.esLista) {
      nube.classList.remove('animando-vista');
      nube.style.transform = 'none';
      return;
    }
    clearTimeout(vista.timerAnimVista);
    if (opciones && opciones.animar && !reduceMovimiento()) {
      nube.classList.add('animando-vista');
      vista.timerAnimVista = setTimeout(() => {
        vista.timerAnimVista = null;
        nube.classList.remove('animando-vista');
      }, 380);
    } else {
      nube.classList.remove('animando-vista');
    }
    if (vista.zoom === 1 && Math.abs(vista.panX) < 0.01 && Math.abs(vista.panY) < 0.01) {
      nube.style.transform = 'translate(0, 0) scale(1)';
    } else {
      nube.style.transform = `translate(${vista.panX.toFixed(2)}px, ${vista.panY.toFixed(2)}px) scale(${vista.zoom.toFixed(4)})`;
    }
    actualizarControlesZoom();
  }

  function ajustarVistaParaFicha(opciones) {
    if (vista.esLista || !vista.W || !vista.H) return;
    const escRect = escenario.getBoundingClientRect();
    const panelW = panel.getBoundingClientRect().width || panel.offsetWidth || Math.min(560, window.innerWidth);
    const limiteDerecho = Math.min(window.innerWidth - panelW, escRect.right);
    const anchoLibre = limiteDerecho - escRect.left;
    const altoLibre = escRect.height;
    if (anchoLibre < 120 || altoLibre < 120) return;

    const pad = 14;
    const dispW = Math.max(1, anchoLibre - pad * 2);
    const dispH = Math.max(1, altoLibre - pad * 2);
    const nodosW = Math.max(1, vista.nodosRight - vista.nodosLeft);
    const nodosH = Math.max(1, vista.nodosBottom - vista.nodosTop);
    const escalaMaxCabe = Math.min(1, dispW / nodosW, dispH / nodosH);
    const zPrev = vista.previaFicha ? vista.previaFicha.zoom : vista.zoom;

    // Primero intentamos encajar reduciendo solo el pan dentro de [ZOOM_MIN, zPrev].
    // Si aun así los 72 nodos no caben en el espacio libre, aplicamos la excepción
    // exclusiva de modo ficha hasta ZOOM_MIN_FICHA (0.55).
    const zObjetivo = escalaMaxCabe >= ZOOM_MIN
      ? Math.max(ZOOM_MIN, Math.min(zPrev, escalaMaxCabe))
      : Math.max(ZOOM_MIN_FICHA, escalaMaxCabe);

    let panX = anchoLibre / 2 - ((vista.nodosLeft + vista.nodosRight) / 2) * zObjetivo;
    let panY = altoLibre / 2 - ((vista.nodosTop + vista.nodosBottom) / 2) * zObjetivo;

    // Garantizar que el nodo activo quede siempre visible y nunca tapado por el panel.
    const pos = estado.abierto ? vista.posNodos.get(estado.abierto) : null;
    if (pos) {
      const izq = panX + (pos.x - pos.w / 2) * zObjetivo;
      const der = panX + (pos.x + pos.w / 2) * zObjetivo;
      const arr = panY + (pos.y - pos.h / 2) * zObjetivo;
      const abj = panY + (pos.y + pos.h / 2) * zObjetivo;
      if (der > anchoLibre - pad) panX -= der - (anchoLibre - pad);
      if (izq < pad) panX += pad - izq;
      if (abj > altoLibre - pad) panY -= abj - (altoLibre - pad);
      if (arr < pad) panY += pad - arr;
    }

    vista.zoom = zObjetivo;
    vista.panX = panX;
    vista.panY = panY;
    aplicarTransformNube(opciones);
  }

  function hacerZoomEn(nuevoZoom, cx, cy, opciones) {
    if (vista.esLista) return;
    const z2 = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, nuevoZoom));
    if (Math.abs(z2 - vista.zoom) < 0.0005) return;
    const ratio = z2 / vista.zoom;
    vista.panX = cx * (1 - ratio) + ratio * vista.panX;
    vista.panY = cy * (1 - ratio) + ratio * vista.panY;
    vista.zoom = z2;
    limitarVista();
    aplicarTransformNube();
    anunciarZoom(`Zoom al ${Math.round(vista.zoom * 100)}%`, Boolean(opciones && opciones.anunciarAhora));
  }

  function restablecerZoom() {
    if (vista.esLista) return;
    vista.zoom = 1;
    vista.panX = 0;
    vista.panY = 0;
    aplicarTransformNube();
    anunciarZoom('Zoom restablecido al 100%', true);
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
      estado.resumenBase = `${nPend} ${nPend === 1 ? 'pendiente' : 'pendientes'} hoy · ${V.length} chunks`;
    } else {
      estado.resumenBase = `${grupos.length} ${grupos.length === 1 ? 'grupo' : 'grupos'} · ${V.length} chunks`;
    }
    resumen.textContent = estado.resumenBase;
  }

  function disponerLista(grupos) {
    vista.esLista = true;
    vista.zoom = 1;
    vista.panX = 0;
    vista.panY = 0;
    if (principal) principal.classList.add('modo-lista');
    escenario.classList.add('modo-lista');
    escenario.classList.remove('con-zoom', 'arrastrando');
    nube.classList.add('lista');
    nube.style.transform = 'none';
    nube.style.removeProperty('--mx');
    nube.style.removeProperty('--my');
    ocultarTooltipArista();
    limpiarSeleccionArista();
    const nodosPrevios = Array.from(nube.querySelectorAll('.nodo'));
    nube.querySelectorAll('.escena-grafo, .nebula, .capa-aristas, .etiqueta-grupo, .grupo-fila').forEach(el => el.remove());
    const nodosPorId = new Map(nodosPrevios.map(el => [el.dataset.id, el]));
    const leyenda = porId('leyenda');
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
        const el = nodosPorId.get(v.id) || crearNodo(v);
        el.style.setProperty('--c', g.color);
        el.dataset.grupo = String(gi);
        el.dataset.peso = String(v.peso);
        el.style.fontSize = '';
        el.style.opacity = '';
        el.style.removeProperty('--x');
        el.style.removeProperty('--y');
        el.style.removeProperty('--z');
        el.style.removeProperty('--zi');
        el.style.removeProperty('--soma-d');
        el.style.removeProperty('--fs');
        el.style.removeProperty('--lh');
        el.style.removeProperty('--opacidad-z');
        el.style.removeProperty('--bg-a');
        el.style.removeProperty('--bd-a');
        el.style.removeProperty('--glow-z');
        el.classList.remove('apagado', 'foco', 'extremo-arista');
        el.classList.toggle('activo', estado.abierto === v.id);
        cont.appendChild(el);
        usados.add(v.id);
      });
      nube.appendChild(fila);
    });

    nodosPorId.forEach((el, id) => {
      if (!usados.has(id)) el.remove();
    });

    window.__pvFallos = 0;
    window.__pvAristas = 0;
    actualizarResumenBase(grupos);
    aplicarFiltro();
  }

  function disponer() {
    const W = escenario.clientWidth;
    const H = escenario.clientHeight;
    if (!W || !H) return;

    const criterio = CRITERIOS[estado.criterio];
    const grupos = criterio.grupos().filter(g => g.items.length);

    // En pantallas estrechas una nube de 72 etiquetas no se lee: se agrupa en lista.
    if (W < 640) { disponerLista(grupos); return; }
    vista.esLista = false;
    vista.zoom = 1;
    vista.panX = 0;
    vista.panY = 0;
    if (principal) principal.classList.remove('modo-lista');
    escenario.classList.remove('modo-lista');
    nube.classList.remove('lista');
    nube.querySelectorAll('.grupo-fila').forEach(el => el.remove());
    ocultarTooltipArista();
    limpiarSeleccionArista();

    let escenaGrafo = nube.querySelector('.escena-grafo');
    if (!escenaGrafo) {
      escenaGrafo = document.createElement('div');
      escenaGrafo.className = 'escena-grafo';
      nube.appendChild(escenaGrafo);
    }

    const escalaFuente = W < 720 ? 0.88 : 1;
    const margen = grupos.length <= 4 ? 10 : grupos.length > 8 ? 6 : 12;

    // Si el área no da para todos los verbos sin encimarse, se empaqueta en un
    // lienzo virtual más grande y luego se encoge: nunca se superponen las píldoras.
    // El área que piden las etiquetas se estima una vez y se empaqueta en un
    // lienzo del tamaño justo. Antes se probaban seis factores completos y con
    // 120 chunks el repintado pasaba de un segundo.
    let areaEtiquetas = 0;
    grupos.forEach(g => g.items.forEach(v => {
      const d = tamanoMaximoNodo(v, 12);
      areaEtiquetas += d.w * d.h;
    }));
    const ocupacionUtil = 0.52;
    const factorBase = Math.min(3, Math.max(1, Math.sqrt(areaEtiquetas / (W * H * ocupacionUtil))));
    const factores = factorBase > 1.02 ? [factorBase, factorBase * 1.12] : [1, 1.12];
    let pack = null;
    for (const factor of factores) {
      const intento = empaquetar(grupos, Math.round(W * factor), Math.round(H * factor), escalaFuente, margen);
      if (!pack || intento.fallos < pack.fallos) pack = intento;
      if (intento.fallos === 0) break;
    }
    const { colocados, cajas, packW, packH } = pack;
    window.__pvFallos = pack.fallos;

    // Encajar escena interna si fue necesario un factor > 1; en escritorio estándar queda en 1.
    let fitScale = 1;
    let fitOx = 0;
    let fitOy = 0;
    vista.posNodos = new Map();
    if (colocados.length) {
      let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
      let nx1 = Infinity, ny1 = Infinity, nx2 = -Infinity, ny2 = -Infinity;
      colocados.forEach(c => {
        const cx1 = c.x - c.w / 2, cx2 = c.x + c.w / 2;
        const cy1 = c.y - c.h / 2, cy2 = c.y + c.h / 2;
        nx1 = Math.min(nx1, cx1); nx2 = Math.max(nx2, cx2);
        ny1 = Math.min(ny1, cy1); ny2 = Math.max(ny2, cy2);
        x1 = Math.min(x1, cx1); x2 = Math.max(x2, cx2);
        y1 = Math.min(y1, cy1); y2 = Math.max(y2, cy2);
      });
      grupos.forEach((grupo, gi) => {
        const c = cajas[gi];
        if (c.x1 === Infinity) return;
        const cx = (c.x1 + c.x2) / 2;
        const lw = medirTexto(grupo.nombre, 11) + 16;
        x1 = Math.min(x1, c.x1 - 24, cx - lw / 2);
        x2 = Math.max(x2, c.x2 + 24, cx + lw / 2);
        y1 = Math.min(y1, c.y1 - 42);
        y2 = Math.max(y2, c.y2 + 24);
      });
      const ancho = Math.max(1, x2 - x1), alto = Math.max(1, y2 - y1);
      fitScale = Math.min(1, (W - 28) / ancho, (H - 28) / alto);
      fitOx = fitScale < 1 ? (W / 2 - fitScale * (x1 + ancho / 2)) : 0;
      fitOy = fitScale < 1 ? (H / 2 - fitScale * (y1 + alto / 2)) : 0;
      escenaGrafo.style.transform = fitScale < 1
        ? `translate(${fitOx.toFixed(2)}px, ${fitOy.toFixed(2)}px) scale(${fitScale.toFixed(4)})`
        : 'none';
      vista.fitLeft = fitOx + x1 * fitScale;
      vista.fitRight = fitOx + x2 * fitScale;
      vista.fitTop = fitOy + y1 * fitScale;
      vista.fitBottom = fitOy + y2 * fitScale;
      vista.nodosLeft = fitOx + nx1 * fitScale;
      vista.nodosRight = fitOx + nx2 * fitScale;
      vista.nodosTop = fitOy + ny1 * fitScale;
      vista.nodosBottom = fitOy + ny2 * fitScale;
      colocados.forEach(c => {
        vista.posNodos.set(c.v.id, {
          x: fitOx + c.x * fitScale,
          y: fitOy + c.y * fitScale,
          w: c.w * fitScale,
          h: c.h * fitScale
        });
      });
    } else {
      escenaGrafo.style.transform = 'none';
      vista.fitLeft = 0;
      vista.fitRight = W;
      vista.fitTop = 0;
      vista.fitBottom = H;
      vista.nodosLeft = 0;
      vista.nodosRight = W;
      vista.nodosTop = 0;
      vista.nodosBottom = H;
    }
    vista.W = W;
    vista.H = H;

    // regiones de color orgánicas (nebulas), capa SVG de aristas y etiquetas sin caja
    escenaGrafo.querySelectorAll('.nebula, .capa-aristas, .etiqueta-grupo').forEach(el => el.remove());
    /* Las nebulosas son decorativas y caras: cada una es un SVG con degradado y
       filtro. Con muchos grupos pequeños no aportan nada y el repintado se
       dispara (23 grupos en "verbo base" costaban 400 ms por clic). */
    if (grupos.length <= 14) {
      grupos.forEach((grupo, gi) => {
        const c = cajas[gi];
        if (c.x1 === Infinity) return;
        escenaGrafo.appendChild(crearBlobNebula(grupo, gi, c));
      });
    }

    const aristas = construirAristas(colocados, grupos, packW, packH);
    renderizarAristas(aristas, Math.max(W, packW), Math.max(H, packH), escenaGrafo);

    // Separar la etiqueta al menos 12 px visuales respecto al nodo más cercano de su grupo
    const gapEtiqueta = Math.min(26, Math.max(18, Math.ceil(14 / Math.max(0.55, fitScale))));
    grupos.forEach((grupo, gi) => {
      const c = cajas[gi];
      if (c.x1 === Infinity) return;
      const etiqueta = document.createElement('div');
      etiqueta.className = 'etiqueta-grupo';
      etiqueta.dataset.grupo = String(gi);
      etiqueta.style.setProperty('--c', grupo.color);
      etiqueta.style.left = `${((c.x1 + c.x2) / 2).toFixed(1)}px`;
      etiqueta.style.top = `${(c.y1 - gapEtiqueta).toFixed(1)}px`;
      etiqueta.textContent = grupo.nombre;
      escenaGrafo.appendChild(etiqueta);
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
      escenaGrafo.appendChild(el);

      const z = caja.z;
      const opacidadZ = 0.85 + 0.15 * z;
      const bgPct = Math.round(24 + z * 34);
      const bdPct = Math.round(48 + z * 44);
      const shadowY = (2 + z * 10).toFixed(1);
      const shadowBlur = (5 + z * 16).toFixed(1);
      const shadowAlpha = (0.35 + z * 0.35).toFixed(2);
      const glowBlur = (4 + z * 18).toFixed(1);
      const glowAlpha = Math.round(14 + z * 44);
      const color = grupos[caja.gi].color;

      el.dataset.grupo = String(caja.gi);
      el.dataset.peso = String(v.peso);
      el.dataset.z = z.toFixed(3);
      el.style.setProperty('--c', color);
      el.style.setProperty('--x', `${caja.x.toFixed(2)}px`);
      el.style.setProperty('--y', `${caja.y.toFixed(2)}px`);
      el.style.setProperty('--z', z.toFixed(4));
      el.style.setProperty('--zi', String(2 + Math.round(z * 3)));
      el.style.setProperty('--soma-d', `${caja.somaDia}px`);
      el.style.setProperty('--fs', `${caja.fs}px`);
      el.style.setProperty('--lh', `${caja.etiquetaH}px`);
      el.style.setProperty('--opacidad-z', opacidadZ.toFixed(3));
      el.style.setProperty('--bg-a', `${bgPct}%`);
      el.style.setProperty('--bd-a', `${bdPct}%`);
      el.style.setProperty('--glow-z', `0 ${shadowY}px ${shadowBlur}px -2px rgba(0, 0, 0, ${shadowAlpha}), 0 0 ${glowBlur}px 0px color-mix(in srgb, var(--c) ${glowAlpha}%, transparent)`);
      el.style.fontSize = '';
      el.style.transform = '';
      el.classList.toggle('activo', estado.abierto === v.id);

      if (nuevo) {
        setTimeout(() => { el.style.opacity = ''; el.classList.add('dentro'); }, 24 + Math.min(i * 3, 240));
      } else {
        el.style.opacity = '';
      }
    });

    if (estado.abierto) resaltarAristasDeNodo(estado.abierto);

    // leyenda de grupos (fuera del lienzo, para no tapar ningún verbo)
    const leyenda = porId('leyenda');
    leyenda.innerHTML = grupos.map((g, gi) => `
      <button type="button" class="leyenda-chip" data-grupo="${gi}" title="Abrir un chunk de este grupo">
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

    if (estado.abierto) {
      vista.enModoFicha = true;
      ajustarVistaParaFicha({ animar: false });
    } else {
      aplicarTransformNube();
    }

    actualizarResumenBase(grupos);
    aplicarFiltro();
  }

  /* ---------- filtro de búsqueda ---------- */

  const indicePorId = new Map(V.map(v => [v.id, v]));

  function aplicarFiltro() {
    const q = estado.consulta.trim().toLowerCase();
    let visibles = 0;
    const visiblesSet = new Set();
    nube.querySelectorAll('.nodo').forEach(el => {
      const v = indicePorId.get(el.dataset.id);
      if (!v) return;
      const coincide = !q || v.pv.includes(q) || v.es.toLowerCase().includes(q) || v.parte.includes(q);
      el.classList.toggle('apagado', !coincide);
      if (coincide) {
        visibles++;
        visiblesSet.add(v.id);
      }
    });
    nube.querySelectorAll('.arista').forEach(a => {
      const visible = !q || (visiblesSet.has(a.dataset.a) && visiblesSet.has(a.dataset.b));
      a.classList.toggle('apagada', !visible);
    });
    if (q) resumen.textContent = `${visibles} de ${V.length} chunks · “${estado.consulta.trim()}”`;
    else resumen.textContent = estado.resumenBase;
    nube.classList.toggle('apagando', Boolean(q));
  }

  function enfocarGrupo(gi) {
    const nodos = nube.querySelectorAll('.nodo');
    const etiquetas = nube.querySelectorAll('.etiqueta-grupo');
    const nebulas = nube.querySelectorAll('.nebula');
    const aristas = nube.querySelectorAll('.arista');
    if (gi === null) {
      nodos.forEach(el => el.classList.remove('foco'));
      etiquetas.forEach(el => el.classList.remove('foco', 'apagado'));
      nebulas.forEach(el => el.classList.remove('foco', 'apagado'));
      aristas.forEach(el => el.classList.remove('apagada'));
      aplicarFiltro();
      return;
    }
    const delGrupo = new Set();
    nodos.forEach(el => {
      const propio = Number(el.dataset.grupo) === gi;
      el.classList.toggle('foco', propio);
      el.classList.toggle('apagado', !propio);
      if (propio) delGrupo.add(el.dataset.id);
    });
    etiquetas.forEach(el => {
      const propio = Number(el.dataset.grupo) === gi;
      el.classList.toggle('foco', propio);
      el.classList.toggle('apagado', !propio);
    });
    nebulas.forEach(el => {
      const propio = Number(el.dataset.grupo) === gi;
      el.classList.toggle('foco', propio);
      el.classList.toggle('apagado', !propio);
    });
    aristas.forEach(el => {
      const toca = delGrupo.has(el.dataset.a) || delGrupo.has(el.dataset.b);
      el.classList.toggle('apagada', !toca);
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
      `- Chunk: "${v.pv}" (${tipoTexto}, nivel ${nivelTexto})`,
      `- Ejercicio: ${practica.consigna}`,
      `- Modelo de referencia: ${practica.modelo}`,
      `- Mi respuesta: "${respuesta}"`,
      '',
      'Revisa en este orden:',
      '1. Uso del chunk: ¿está bien colocado y significa lo que quiero decir? ¿Suena natural ahí o es un calco del español?',
      '2. Tiempo y concordancia: ¿el tiempo verbal y la concordancia corresponden a lo que quise decir?',
      '3. Léxico: ¿hay una forma más natural de decirlo? Da UNA sola alternativa.',
      '4. Registro: ¿suena a inglés real o a traducción del español?',
      '',
      'Devuelve: (a) los errores con la corrección entre comillas, (b) una versión mejorada de mi frase, (c) una sola cosa concreta que debo recordar de este chunk. Si mi frase ya es correcta, dilo y no inventes errores.'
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
        <button class="cerrar" id="${PFX}cerrar" aria-label="Cerrar ficha">×</button>
        <div class="ficha-meta-superior">
          <span class="badge-tipo">${tipo.nombre}</span>
          <span class="etiqueta-particula">función <b>${v.parte}</b></span>
        </div>
        <h2 id="${PFX}pv-titulo">${v.pv}</h2>
        <p class="sentido">${v.es}</p>
        <div class="pastillas">
          <span class="pastilla nivel-${v.nivel}">${nivel.nombre}</span>
          <span class="pastilla">${v.registro === 'informal' ? 'Registro informal' : v.registro === 'formal' ? 'Registro formal' : 'Registro neutro'}</span>
          <span class="pastilla">${tema.nombre}</span>
        </div>
        <p class="estado-srs" id="${PFX}estado-srs" data-estado="${estadoClave}">${formatearEstadoSrs(srs[v.id])}</p>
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
          <p class="indicacion">Marca qué tan bien recordaste este chunk para programar su próximo repaso.${pendientesCola > 0 ? ` <span class="cola-repaso">(${pendientesCola} ${pendientesCola === 1 ? 'pendiente' : 'pendientes'} hoy)</span>` : ''}</p>
          <div class="botones-srs" role="group" aria-label="Calificar recuerdo del chunk">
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
          <button type="button" class="azar-ficha">Otro chunk al azar</button>
          <span>Esc cierra la ficha</span>
        </div>
      </div>
      <div class="ficha-sombra-scroll" aria-hidden="true"></div>
      <div class="ficha-barra-movil">
        <button type="button" class="azar-ficha azar-movil">Otro al azar</button>
        <button type="button" class="cerrar-movil">Cerrar ficha</button>
      </div>`;

    if (!vista.enModoFicha && !vista.esLista) {
      vista.previaFicha = { zoom: vista.zoom, panX: vista.panX, panY: vista.panY };
      vista.enModoFicha = true;
    }
    if (parallaxRaf) {
      cancelAnimationFrame(parallaxRaf);
      parallaxRaf = null;
    }
    nube.style.setProperty('--mx', '0px');
    nube.style.setProperty('--my', '0px');

    panel.classList.add('abierta');
    velo.classList.add('visible');
    document.body.classList.add('con-ficha');
    panel.scrollTop = 0;
    const cuerpo = panel.querySelector('.ficha-cuerpo');
    if (cuerpo) cuerpo.scrollTop = 0;

    nube.querySelectorAll('.nodo.activo').forEach(n => n.classList.remove('activo'));
    const nodoActivo = nube.querySelector(`.nodo[data-id="${id}"]`);
    if (nodoActivo) nodoActivo.classList.add('activo');
    resaltarAristasDeNodo(id);
    ajustarVistaParaFicha({ animar: true });

    actualizarSombraScroll();
    requestAnimationFrame(actualizarSombraScroll);

    panel.querySelector('.cerrar').addEventListener('click', cerrar);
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
            anunciar(`${textoDias}. Abriendo el siguiente chunk pendiente.`);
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

  function actualizarSombraScroll() {
    const sombra = panel.querySelector('.ficha-sombra-scroll');
    if (!sombra) return;
    const sinDesbordar = panel.scrollHeight <= panel.clientHeight + 6;
    const alFinal = panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 8;
    sombra.classList.toggle('oculta', sinDesbordar || alFinal);
  }

  function cerrar() {
    clearTimeout(estado.timerAvance);
    estado.timerAvance = null;
    estado.enRepaso = false;
    if (!estado.abierto) return;
    estado.abierto = null;
    nube.querySelectorAll('.nodo.activo').forEach(n => n.classList.remove('activo'));
    resaltarAristasDeNodo(null);
    panel.classList.remove('abierta');
    velo.classList.remove('visible');
    document.body.classList.remove('con-ficha');
    if (vista.enModoFicha) {
      vista.enModoFicha = false;
      if (vista.previaFicha) {
        vista.zoom = vista.previaFicha.zoom;
        vista.panX = vista.previaFicha.panX;
        vista.panY = vista.previaFicha.panY;
        vista.previaFicha = null;
      }
      limitarVista();
      aplicarTransformNube({ animar: true });
    }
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
  panel.addEventListener('scroll', actualizarSombraScroll, { passive: true });

  /* ---------- zoom, paneo y parallax en escenario ---------- */

  let parallaxRaf = null;
  let parallaxX = 0;
  let parallaxY = 0;

  function manejarWheel(e) {
    if (vista.esLista || estado.abierto) return;
    e.preventDefault();
    const rect = escenario.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    // deltaY < 0 (rueda hacia arriba) acerca (> 1); deltaY > 0 (abajo) aleja (< 1)
    const factor = Math.exp(-e.deltaY * 0.0016);
    hacerZoomEn(vista.zoom * factor, cx, cy, { interactivo: true, anunciarAhora: false });
  }

  function manejarDblClick(e) {
    if (vista.esLista || estado.abierto) return;
    if (e.target && e.target.closest && e.target.closest('.controles-zoom')) return;
    restablecerZoom();
  }

  escenario.addEventListener('wheel', manejarWheel, { passive: false });
  nube.addEventListener('wheel', e => { if (!e.bubbles) manejarWheel(e); }, { passive: false });

  escenario.addEventListener('dblclick', manejarDblClick);
  nube.addEventListener('dblclick', e => { if (!e.bubbles) manejarDblClick(e); });

  escenario.addEventListener('click', e => {
    if (!e.target.closest('.arista')) limpiarSeleccionArista();
  });

  escenario.addEventListener('pointerdown', e => {
    if (vista.esLista || estado.abierto) return;
    if (e.button !== 0 || vista.zoom <= 1.001) return;
    if (e.target.closest('.controles-zoom')) return;

    const inicioX = e.clientX;
    const inicioY = e.clientY;
    const panInicioX = vista.panX;
    const panInicioY = vista.panY;
    let movido = false;

    const alMover = ev => {
      const dx = ev.clientX - inicioX;
      const dy = ev.clientY - inicioY;
      if (!movido && Math.hypot(dx, dy) < 5) return;
      if (!movido) {
        movido = true;
        vista.arrastrando = true;
        escenario.classList.add('arrastrando');
        ocultarTooltipArista();
      }
      vista.panX = panInicioX + dx;
      vista.panY = panInicioY + dy;
      limitarVista();
      aplicarTransformNube();
    };

    const alSoltar = () => {
      window.removeEventListener('pointermove', alMover);
      window.removeEventListener('pointerup', alSoltar);
      window.removeEventListener('pointercancel', alSoltar);
      if (movido) {
        vista.arrastrando = false;
        vista.ignorarClickHasta = Date.now() + 180;
        escenario.classList.remove('arrastrando');
      }
    };

    window.addEventListener('pointermove', alMover);
    window.addEventListener('pointerup', alSoltar);
    window.addEventListener('pointercancel', alSoltar);
  });

  escenario.addEventListener('pointermove', e => {
    if (vista.esLista || vista.arrastrando || estado.abierto || reduceMovimiento()) return;
    const rect = escenario.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    parallaxX = Math.max(-6, Math.min(6, -nx * 6));
    parallaxY = Math.max(-6, Math.min(6, -ny * 6));
    if (parallaxRaf) return;
    parallaxRaf = requestAnimationFrame(() => {
      parallaxRaf = null;
      nube.style.setProperty('--mx', `${parallaxX.toFixed(2)}px`);
      nube.style.setProperty('--my', `${parallaxY.toFixed(2)}px`);
    });
  });

  escenario.addEventListener('pointerleave', () => {
    if (parallaxRaf) {
      cancelAnimationFrame(parallaxRaf);
      parallaxRaf = null;
    }
    nube.style.setProperty('--mx', '0px');
    nube.style.setProperty('--my', '0px');
  });

  if (btnZoomIn) {
    btnZoomIn.addEventListener('click', () => {
      if (vista.esLista || estado.abierto) return;
      hacerZoomEn(vista.zoom * 1.25, vista.W / 2, vista.H / 2, { interactivo: false, anunciarAhora: true });
    });
  }
  if (btnZoomOut) {
    btnZoomOut.addEventListener('click', () => {
      if (vista.esLista || estado.abierto) return;
      hacerZoomEn(vista.zoom / 1.25, vista.W / 2, vista.H / 2, { interactivo: false, anunciarAhora: true });
    });
  }
  if (btnZoomReset) {
    btnZoomReset.addEventListener('click', () => {
      if (vista.esLista || estado.abierto) return;
      restablecerZoom();
    });
  }

  document.addEventListener('keydown', e => {
    // Con dos módulos montados, el oculto no debe robar el atajo ni el foco.
    if (!visible()) return;
    if (e.key === 'Escape') {
      if (estado.abierto) cerrar();
      else if (vista.aristaSeleccionada) limpiarSeleccionArista();
    }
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

  /* La app muestra este módulo dentro de una pestaña: al principio el contenedor
     mide 0×0 y no basta con confiar en el observer. Se expone el repintado para
     que el cromo lo pida al enseñar la sección. */
  window.NUBE = { disponer: disponer, cerrar: cerrar, total: V.length };
})();
