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
  const tabs = Array.from(document.querySelectorAll('.criterio'));

  const CLAVE_PRACTICA = 'pv-nube-practica-v1';
  const practicas = cargarPracticas();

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

  const estado = { criterio: 'gramatica', consulta: '', abierto: null, ultimoFoco: null };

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
    for (let i = 0; i < 2400; i++) {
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

  function disponerLista(grupos) {
    nube.classList.add('lista');
    nube.style.transform = 'none';
    nube.querySelectorAll('.halo, .grupo-fila').forEach(el => el.remove());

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
    resumen.textContent = `${grupos.length} ${grupos.length === 1 ? 'grupo' : 'grupos'} · ${V.length} verbos`;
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
    for (const factor of [1, 1.34, 1.8]) {
      const intento = empaquetar(grupos, Math.round(W * factor), Math.round(H * factor), escalaFuente, margen);
      if (!pack || intento.fallos < pack.fallos) pack = intento;
      if (intento.fallos === 0) break;
    }
    const { colocados, cajas } = pack;
    window.__pvFallos = pack.fallos;


    // halos: manchas de color difusas que hacen legible cada racimo por separado
    nube.querySelectorAll('.halo').forEach(el => el.remove());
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

    // encajar todo en el escenario
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    colocados.forEach(c => {
      x1 = Math.min(x1, c.x - c.w / 2); x2 = Math.max(x2, c.x + c.w / 2);
      y1 = Math.min(y1, c.y - c.h / 2); y2 = Math.max(y2, c.y + c.h / 2);
    });
    const ancho = Math.max(1, x2 - x1), alto = Math.max(1, y2 - y1);
    const s = Math.min(1, (W - 26) / ancho, (H - 26) / alto);
    const ox = W / 2 - s * (x1 + ancho / 2);
    const oy = H / 2 - s * (y1 + alto / 2);
    nube.style.transform = `translate(${ox}px, ${oy}px) scale(${s})`;

    resumen.textContent = `${grupos.length} ${grupos.length === 1 ? 'grupo' : 'grupos'} · ${V.length} verbos`;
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
    nube.classList.toggle('apagando', Boolean(q));
  }

  function enfocarGrupo(gi) {
    const nodos = nube.querySelectorAll('.nodo');
    if (gi === null) {
      nodos.forEach(el => el.classList.remove('foco'));
      aplicarFiltro();
      return;
    }
    nodos.forEach(el => {
      const propio = Number(el.dataset.grupo) === gi;
      el.classList.toggle('foco', propio);
      el.classList.toggle('apagado', !propio);
    });
  }

  /* ---------- ficha ---------- */

  function abrir(id) {
    const v = V.find(x => x.id === id);
    if (!v) return;
    estado.abierto = id;
    estado.ultimoFoco = document.activeElement;

    const tipo = TIPOS[v.tipo];
    const tema = TEMAS[v.tema];
    const nivel = NIVELES[v.nivel];

    const relacionados = V
      .filter(x => x.id !== v.id && (x.base === v.base || x.parte === v.parte))
      .sort((a, b) => ((b.base === v.base) + (b.parte === v.parte)) - ((a.base === v.base) + (a.parte === v.parte)))
      .slice(0, 5);

    panel.style.setProperty('--c', tipo.color);
    panel.innerHTML = `
      <div class="ficha-cabecera">
        <button class="cerrar" id="cerrar" aria-label="Cerrar ficha">×</button>
        <p class="etiqueta-superior">${tipo.nombre} · partícula <b>${v.parte}</b></p>
        <h2 id="pv-titulo">${v.pv}</h2>
        <p class="sentido">${v.es}</p>
        <div class="pastillas">
          <span class="pastilla nivel-${v.nivel}">${nivel.nombre}</span>
          <span class="pastilla">${v.idiomatico ? 'Sentido idiomático' : 'Sentido literal'}</span>
          <span class="pastilla">${tema.nombre}</span>
        </div>
      </div>
      <div class="ficha-cuerpo">
        <section class="bloque">
          <h3>La regla</h3>
          <p class="patron">${tipo.patron(v)}</p>
          <p class="texto">${tipo.regla}</p>
          <div class="trampa"><span>Ojo</span><p>${v.trampa}</p></div>
          <p class="prueba">${tipo.prueba}</p>
        </section>

        <section class="bloque">
          <h3>Ejemplos complejos</h3>
          ${v.ejemplos.map(e => `
            <figure class="ejemplo">
              <p class="en">${resaltar(e.en, v.pv)}</p>
              <p class="es">${e.es}</p>
              <p class="nota"><span>→</span> ${e.nota}</p>
            </figure>`).join('')}
        </section>

        <section class="bloque">
          <h3>Escribe tú</h3>
          <p class="indicacion">Creación libre: no hay opciones que elegir. Escribe tu frase, guarda y compara con un modelo cuando termines.</p>
          ${v.practica.map((p, i) => `
            <div class="ejercicio" data-idx="${i}">
              <p class="consigna"><b>${String(i + 1).padStart(2, '0')}</b>${p.consigna}</p>
              <textarea rows="3" placeholder="Escribe aquí tu frase en inglés…" aria-label="Tu respuesta al ejercicio ${i + 1}"></textarea>
              <div class="pie-ejercicio">
                <button class="ver-modelo" type="button">Ver un modelo posible</button>
                <span class="estado-guardado"></span>
              </div>
              <div class="modelo" hidden>
                <p class="modelo-en">${resaltar(p.modelo, v.pv)}</p>
                ${p.nota ? `<p class="modelo-nota">${p.nota}</p>` : ''}
              </div>
            </div>`).join('')}
        </section>

        ${relacionados.length ? `
        <section class="bloque">
          <h3>Ver también</h3>
          <div class="relacionados">
            ${relacionados.map(r => `<button type="button" class="rel" data-id="${r.id}">${r.pv}</button>`).join('')}
          </div>
        </section>` : ''}

        <div class="ficha-pie">
          <button type="button" class="azar-ficha">Otro verbo al azar</button>
          <span>Esc cierra la ficha</span>
        </div>
      </div>`;

    panel.classList.add('abierta');
    velo.classList.add('visible');
    document.body.classList.add('con-ficha');
    const cuerpo = panel.querySelector('.ficha-cuerpo');
    if (cuerpo) cuerpo.scrollTop = 0;

    document.getElementById('cerrar').addEventListener('click', cerrar);
    panel.querySelectorAll('.rel').forEach(b => b.addEventListener('click', () => abrir(b.dataset.id)));
    panel.querySelector('.azar-ficha').addEventListener('click', aleatorio);

    panel.querySelectorAll('.ejercicio').forEach(ej => {
      const idx = ej.dataset.idx;
      const llave = `${v.id}|${idx}`;
      const area = ej.querySelector('textarea');
      const guardado = ej.querySelector('.estado-guardado');
      const modelo = ej.querySelector('.modelo');
      const boton = ej.querySelector('.ver-modelo');
      if (practicas[llave]) area.value = practicas[llave];
      let timer = null;
      area.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          practicas[llave] = area.value;
          guardarPracticas();
          guardado.textContent = area.value.trim() ? 'guardado' : '';
          setTimeout(() => { guardado.textContent = ''; }, 1400);
        }, 350);
      });
      boton.addEventListener('click', () => {
        const visible = !modelo.hidden;
        modelo.hidden = visible;
        boton.textContent = visible ? 'Ver un modelo posible' : 'Ocultar el modelo';
      });
    });

    setTimeout(() => panel.querySelector('.cerrar').focus(), 60);
  }

  function cerrar() {
    if (!estado.abierto) return;
    estado.abierto = null;
    panel.classList.remove('abierta');
    velo.classList.remove('visible');
    document.body.classList.remove('con-ficha');
    setTimeout(() => { if (!estado.abierto) panel.innerHTML = ''; }, 320);
    if (estado.ultimoFoco && estado.ultimoFoco.focus) estado.ultimoFoco.focus();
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
    if (e.key === '/' && document.activeElement !== buscador) {
      e.preventDefault();
      buscador.focus();
    }
  });

  let temporizador = null;
  if (window.ResizeObserver) {
    new ResizeObserver(() => {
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
