/* Nubes de chino: chunks (词块) y hanzi más útiles (汉字).
   Misma familia visual que la nube de chunks en inglés: grupos como nebulosas,
   cada pieza es un nodo con su halo y radios finos hacia el centro del grupo.
   Clic en un nodo → ficha lateral con nota, palabras que construye y una tarea
   de creación libre con el medidor de exigencia (window.LIMITE).

   Datos: window.ZH_VOCAB (fuentes/chino-vocab.js). La función de cada pieza se
   asigna aquí por id para no tocar el dataset. */
(function () {
  'use strict';

  const VOCAB = window.ZH_VOCAB || [];
  const CLAVE = 'zh-vocab-practica-v1';

  const FUNCIONES = {
    caracter: {
      personas: { nombre: 'Personas', color: '#ef9f96', ids: ['zi-wo', 'zi-ni', 'zi-ta-el', 'zi-ta-ella', 'zi-ren', 'zi-lao', 'zi-sheng'] },
      accion: { nombre: 'Verbos núcleo', color: '#d9b26a', ids: ['zi-shi', 'zi-you', 'zi-zai', 'zi-xue', 'zi-chi', 'zi-he', 'zi-shuo', 'zi-kan', 'zi-ting', 'zi-zou', 'zi-lai', 'zi-qu', 'zi-mai', 'zi-zuo'] },
      modal: { nombre: 'Querer y poder', color: '#c3a8ff', ids: ['zi-xiang', 'zi-hui', 'zi-neng', 'zi-qing', 'zi-xie'] },
      tiempo: { nombre: 'Tiempo y lugar', color: '#8fb4dc', ids: ['zi-tian', 'zi-nian', 'zi-yue', 'zi-ri', 'zi-shi-tiempo', 'zi-fen', 'zi-qian-antes', 'zi-hou', 'zi-li'] },
      cualidad: { nombre: 'Cualidad y grado', color: '#9ee6b8', ids: ['zi-da', 'zi-xiao', 'zi-hao', 'zi-duo', 'zi-hen', 'zi-tai', 'zi-mang'] },
      bisagra: { nombre: 'Bisagras', color: '#f2b880', ids: ['zi-bu', 'zi-ye', 'zi-dou'] },
      cosas: { nombre: 'Cosas', color: '#94d2d6', ids: ['zi-jia', 'zi-dian', 'zi-hua', 'zi-che', 'zi-qian-dinero'] }
    },
    chunk: {
      cortesia: { nombre: 'Cortesía', color: '#ef9f96', ids: ['ch-nihao', 'ch-xiexie', 'ch-bukeqi', 'ch-duibuqi', 'ch-meiguanxi', 'ch-qingwen', 'ch-buhaoyisi', 'ch-taihaole'] },
      opinar: { nombre: 'Opinar y matizar', color: '#d9b26a', ids: ['ch-wo-juede', 'ch-qishi', 'ch-dangran', 'ch-keneng', 'ch-chabuduo', 'ch-yidianr'] },
      enlazar: { nombre: 'Conectores', color: '#c3a8ff', ids: ['ch-yinwei-suoyi', 'ch-suiran-danshi', 'ch-budan-erqie', 'ch-yibian', 'ch-yuelaiyue'] },
      tiempo: { nombre: 'Tiempo', color: '#8fb4dc', ids: ['ch-mashang', 'ch-zuijin', 'ch-yiqian', 'ch-yihou', 'ch-yijing', 'ch-hai-meiyou'] },
      planes: { nombre: 'Deber y planes', color: '#9ee6b8', ids: ['ch-yinggai', 'ch-bixu', 'ch-dasuan'] }
    }
  };
  const NIVELES = { HSK1: { nombre: 'HSK 1', color: '#9ee6b8' }, HSK2: { nombre: 'HSK 2', color: '#8fb4dc' }, HSK3: { nombre: 'HSK 3', color: '#c3a8ff' } };

  function esc(t) {
    return String(t == null ? '' : t)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function normalizar(t) {
    return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  let practicas = {};
  try { practicas = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { practicas = {}; }
  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(practicas)); } catch (e) { /* privado */ } }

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
    area.value = texto;
    modal.classList.remove('ej-oculto');
    setTimeout(() => { area.focus(); area.select(); }, 40);
  }

  function consignaDe(v) {
    if (v.tipo === 'caracter') {
      const pal = (v.palabras || []).map(p => p.zh).join('、');
      return `Escribe sobre tu semana usando ${v.hanzi} en al menos dos papeles distintos` +
        (pal ? ` (por ejemplo, solo y dentro de ${pal}).` : '.');
    }
    return `Escribe una situación real de tu día en la que necesitarías decir ${v.hanzi}: quién habla, dónde y qué pasa justo antes.`;
  }

  function promptDe(v, respuesta, ambito) {
    const pal = (v.palabras || []).map(p => `${p.zh} (${p.py}) = ${p.es}`).join('; ');
    return [
      'Actúa como mi profesor de chino mandarín (estoy en nivel HSK2). Practico una pieza de vocabulario con una tarea de creación libre.',
      '',
      `PIEZA: ${v.hanzi} (${v.pinyin}) = ${v.es} · ${v.tipo === 'caracter' ? 'carácter' : 'chunk'} ${v.nivel}`,
      `NOTA DE USO: ${v.nota}`,
      pal ? `PALABRAS QUE FORMA: ${pal}` : '',
      `TAREA: ${consignaDe(v)}`,
      '',
      'MI RESPUESTA:',
      '"""',
      respuesta,
      '"""',
      '',
      'Corrige sin rodeos, en español:',
      `1. ¿Usé ${v.hanzi} con el sentido y en la posición correcta? Cita el fragmento y corrige al lado.`,
      '2. Otros errores de gramática, orden, clasificadores o palabra.',
      '3. Mi texto en pinyin con tonos, marcando los tonos que suelo fallar.',
      '4. Una versión mejorada lo más parecida posible a la mía: hanzi, pinyin y español.',
      window.LIMITE ? window.LIMITE.prompt(ambito, 'zh') : ''
    ].filter((l, i, a) => l !== '' || (a[i - 1] !== '')).join('\n');
  }

  function crear(raizId, tipo, opciones) {
    const RAIZ = document.getElementById(raizId);
    if (!RAIZ) return null;
    const items = VOCAB.filter(v => v.tipo === tipo);
    const funciones = FUNCIONES[tipo];
    const funcionDe = {};
    Object.keys(funciones).forEach(k => funciones[k].ids.forEach(id => { funcionDe[id] = k; }));

    const estado = { criterio: 'funcion', consulta: '', abierto: null, foco: null };

    RAIZ.innerHTML = `
      <div class="cz-marco">
        <header class="cz-cab">
          <p class="cz-marca"><i></i>${esc(opciones.marca)}</p>
          <h1>${opciones.titulo}</h1>
          <p class="cz-sub">${esc(opciones.sub)}</p>
        </header>
        <div class="cz-controles">
          <div class="cz-criterios" role="group" aria-label="Agrupar por">
            <button type="button" class="cz-criterio" data-c="funcion" aria-pressed="true">Función</button>
            <button type="button" class="cz-criterio" data-c="nivel" aria-pressed="false">Nivel HSK</button>
          </div>
          <div class="cz-der">
            <input type="search" class="cz-buscar" placeholder="Hanzi, pinyin o significado…" aria-label="Buscar" autocomplete="off">
            <button type="button" class="cz-azar">Al azar</button>
          </div>
        </div>
        <div class="cz-leyenda" aria-label="Grupos"></div>
        <section class="cz-escenario" aria-label="${esc(opciones.aria)}">
          <svg class="cz-radios" aria-hidden="true"></svg>
          <div class="cz-nebulas" aria-hidden="true"></div>
          <div class="cz-nodos"></div>
        </section>
        <p class="cz-pie"><b class="cz-cuenta"></b> · clic en una pieza para abrir su ficha y crear con ella · el tamaño es su versatilidad</p>
      </div>
      <div class="cz-velo" hidden></div>
      <aside class="cz-ficha" role="dialog" aria-modal="true" aria-label="Ficha" hidden></aside>`;

    const esc_ = RAIZ.querySelector('.cz-escenario');
    const capaNodos = RAIZ.querySelector('.cz-nodos');
    const capaNeb = RAIZ.querySelector('.cz-nebulas');
    const svg = RAIZ.querySelector('.cz-radios');
    const leyenda = RAIZ.querySelector('.cz-leyenda');
    const buscador = RAIZ.querySelector('.cz-buscar');
    const ficha = RAIZ.querySelector('.cz-ficha');
    const velo = RAIZ.querySelector('.cz-velo');
    const cuenta = RAIZ.querySelector('.cz-cuenta');

    function grupos() {
      if (estado.criterio === 'nivel') {
        return Object.keys(NIVELES).map(k => ({ clave: k, nombre: NIVELES[k].nombre, color: NIVELES[k].color, items: items.filter(v => v.nivel === k) }))
          .filter(g => g.items.length);
      }
      const gs = Object.keys(funciones).map(k => ({ clave: k, nombre: funciones[k].nombre, color: funciones[k].color, items: items.filter(v => funcionDe[v.id] === k) }));
      const sueltos = items.filter(v => !funcionDe[v.id]);
      if (sueltos.length) gs.push({ clave: 'otros', nombre: 'Otros', color: '#8d97a3', items: sueltos });
      return gs.filter(g => g.items.length);
    }

    /* Versatilidad: cuántas palabras construye + frecuencia (HSK1 pesa más). */
    function peso(v) {
      return 1 + (v.palabras ? v.palabras.length : 0) * 0.35 + (v.nivel === 'HSK1' ? 0.5 : 0) +
        (v.tipo === 'chunk' ? Math.min(0.6, v.hanzi.length * 0.08) : 0);
    }

    function coincide(v) {
      const q = normalizar(estado.consulta);
      if (!q) return true;
      return normalizar([v.hanzi, v.pinyin, v.es, v.nota].join(' ')).indexOf(q) !== -1;
    }

    function disponer() {
      const W = esc_.clientWidth;
      let H = esc_.clientHeight;
      if (!W || !H) return;
      const gs = grupos();
      const n = gs.length;
      // En pantallas estrechas el escenario crece hacia abajo (2 grupos por
      // fila) en lugar de apretar: la vista hace scroll.
      const estrecho = W < 640;
      const cols = estrecho ? Math.min(n, 2) : Math.max(1, Math.min(n, Math.round(Math.sqrt(n * W / H))));
      const filas = Math.ceil(n / cols);
      if (estrecho) {
        const alto = filas * (tipo === 'caracter' ? 290 : 250);
        if (Math.abs(alto - H) > 2) { esc_.style.height = alto + 'px'; H = alto; }
      } else if (esc_.style.height) { esc_.style.height = ''; H = esc_.clientHeight; }
      const cw = W / cols, ch = H / filas;
      const escala = Math.min(1.15, Math.max(.72, Math.min(cw, ch) / 260));
      let nodos = '', nebs = '', lineas = '', ley = '';
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const px = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const todos = [];

      gs.forEach((g, gi) => {
        const fila = Math.floor(gi / cols);
        const enFila = Math.min(cols, n - fila * cols);
        const offset = (W - enFila * cw) / 2;
        const cx = offset + (gi % cols) * cw + cw / 2;
        const cy = fila * ch + ch / 2 + 10;
        const ordenados = g.items.slice().sort((a, b) => peso(b) - peso(a));
        const radioMax = Math.min(cw, ch) * 0.4;
        const paso = radioMax / Math.sqrt(ordenados.length + 0.6);
        g.cx = cx; g.cy = cy; g.radioMax = radioMax;
        ordenados.forEach((v, i) => {
          // filotaxis: anillos áureos, los más versátiles al centro
          const r = i === 0 ? 0 : paso * Math.sqrt(i + 0.35);
          const a = i * 2.39996 + gi;
          const p = peso(v);
          const fs = (tipo === 'caracter' ? 1.2 + p * 0.38 : 0.9 + p * 0.2) * escala;
          const ancho = (tipo === 'caracter' ? fs * px * 1.1 : Math.max(fs * px * v.hanzi.length * 1.02, v.pinyin.length * 6.4)) + 12;
          const alto = fs * px * 1.05 + 22;
          todos.push({ v, g, gi, i, fs, ancho, alto, x: cx + r * Math.cos(a) * 1.25, y: cy + r * Math.sin(a) * 0.9 });
        });
      });

      // Relajación: separa nodos que se pisan, con un muelle suave hacia su
      // grupo para que las nebulosas no se mezclen.
      for (let it = 0; it < 90; it++) {
        for (let a = 0; a < todos.length; a++) {
          const A = todos[a];
          for (let b = a + 1; b < todos.length; b++) {
            const B = todos[b];
            const dx = B.x - A.x, dy = B.y - A.y;
            const ox = (A.ancho + B.ancho) / 2 + 4 - Math.abs(dx);
            const oy = (A.alto + B.alto) / 2 + 2 - Math.abs(dy);
            if (ox > 0 && oy > 0) {
              if (ox / A.ancho < oy / A.alto) { const m = ox / 2 * (dx < 0 ? -1 : 1); A.x -= m; B.x += m; }
              else { const m = oy / 2 * (dy < 0 ? -1 : 1); A.y -= m; B.y += m; }
            }
          }
          A.x += (A.g.cx - A.x) * 0.012;
          A.y += (A.g.cy - A.y) * 0.012;
          A.x = Math.max(A.ancho / 2 + 6, Math.min(W - A.ancho / 2 - 6, A.x));
          A.y = Math.max(A.alto / 2 + 28, Math.min(H - A.alto / 2 - 6, A.y));
        }
      }

      gs.forEach(g => {
        const mios = todos.filter(t => t.g === g);
        const arriba = Math.min.apply(null, mios.map(t => t.y - t.alto / 2));
        nebs += `<span class="cz-neb" style="left:${g.cx}px;top:${g.cy}px;--c:${g.color};--r:${Math.min(cw, ch) * 0.95}px"></span>` +
          `<span class="cz-grupo" style="left:${g.cx}px;top:${Math.max(8, arriba - 20)}px;--c:${g.color}">${esc(g.nombre)}</span>`;
        ley += `<span class="cz-ley" style="--c:${g.color}"><i></i>${esc(g.nombre)} <b>${g.items.length}</b></span>`;
      });
      todos.forEach(t => {
        const { v, g, gi, i, fs } = t;
        const fuera = !coincide(v);
        const centro = todos.find(o => o.g === g && o.i === 0);
        if (i > 0) lineas += `<line x1="${centro.x}" y1="${centro.y}" x2="${t.x}" y2="${t.y}" stroke="${g.color}" class="${fuera ? 'apagado' : ''}"/>`;
        nodos += `<button type="button" class="cz-nodo${fuera ? ' apagado' : ''}${tipo === 'chunk' ? ' largo' : ''}" data-id="${esc(v.id)}"
          style="left:${t.x.toFixed(1)}px;top:${t.y.toFixed(1)}px;--c:${g.color};--fs:${fs.toFixed(2)}rem;--d:${(i * 18 + gi * 40)}ms"
          aria-label="${esc(v.hanzi)}, ${esc(v.pinyin)}: ${esc(v.es)}">
          <span class="cz-h" lang="zh">${esc(v.hanzi)}</span><span class="cz-p">${esc(v.pinyin)}</span></button>`;
      });
      capaNeb.innerHTML = nebs;
      svg.innerHTML = lineas;
      capaNodos.innerHTML = nodos;
      leyenda.innerHTML = ley;
      const visibles = items.filter(coincide).length;
      cuenta.textContent = estado.consulta ? `${visibles} de ${items.length}` : `${items.length} piezas · ${gs.length} grupos`;
      capaNodos.querySelectorAll('.cz-nodo').forEach(b => b.addEventListener('click', () => abrir(b.dataset.id, b)));
    }

    function abrir(id, origen) {
      const v = items.find(x => x.id === id);
      if (!v) return;
      estado.abierto = id;
      estado.foco = origen || document.activeElement;
      const ambito = 'zh-v:' + v.id;
      const grupo = estado.criterio === 'nivel' ? NIVELES[v.nivel] : (funciones[funcionDe[v.id]] || { nombre: 'Otros', color: '#8d97a3' });
      const pal = (v.palabras || []).map(p =>
        `<li><b lang="zh">${esc(p.zh)}</b><span>${esc(p.py)}</span><em>${esc(p.es)}</em></li>`).join('');
      ficha.style.setProperty('--c', grupo.color);
      ficha.innerHTML = `
        <button type="button" class="cz-cerrar" aria-label="Cerrar ficha">×</button>
        <p class="cz-f-tag">${esc(grupo.nombre)} · ${esc(v.nivel)} · ${v.tipo === 'caracter' ? 'carácter' : 'chunk'}</p>
        <p class="cz-f-h" lang="zh">${esc(v.hanzi)}</p>
        <p class="cz-f-p">${esc(v.pinyin)}</p>
        <p class="cz-f-es">${esc(v.es)}</p>
        <p class="cz-f-nota">${esc(v.nota)}</p>
        ${pal ? `<p class="cz-rot">Construye</p><ul class="cz-f-pal">${pal}</ul>` : ''}
        <section class="cz-crea">
          <p class="cz-rot">Crea con ${esc(v.hanzi)}</p>
          <div class="cz-med">${window.LIMITE ? window.LIMITE.medidor(ambito, 'zh') : ''}</div>
          <p class="cz-consigna">${esc(consignaDe(v))}</p>
          <textarea rows="4" placeholder="Escribe en hanzi…" aria-label="Tu respuesta">${esc(practicas[v.id] || '')}</textarea>
          <div class="cz-acc">
            <button type="button" class="cz-btn" data-a="copiar">Copiar prompt para revisión</button>
            <span class="cz-estado" aria-live="polite"></span>
          </div>
          <div class="cz-ver" hidden></div>
        </section>`;
      velo.hidden = false;
      ficha.hidden = false;
      document.body.classList.add('cz-con-ficha');
      const area = ficha.querySelector('textarea');
      const estadoTxt = ficha.querySelector('.cz-estado');
      const ver = ficha.querySelector('.cz-ver');
      let t = null;
      area.addEventListener('input', () => {
        clearTimeout(t);
        t = setTimeout(() => { practicas[v.id] = area.value; guardar(); estadoTxt.textContent = area.value.trim() ? 'guardado' : ''; }, 350);
      });
      ficha.querySelector('[data-a="copiar"]').addEventListener('click', () => {
        if (!area.value.trim()) { estadoTxt.textContent = 'Escribe primero tu intento.'; area.focus(); return; }
        const texto = promptDe(v, area.value.trim(), ambito);
        copiar(texto).then(ok => {
          if (!ok) modalCopia(texto); else estadoTxt.textContent = 'prompt copiado · pégalo en la IA';
          if (ver.hidden && window.LIMITE) {
            ver.hidden = false;
            window.LIMITE.veredicto(ver, ambito, 'zh', () => {
              ficha.querySelector('.cz-med').innerHTML = window.LIMITE.medidor(ambito, 'zh');
            });
          }
        });
      });
      ficha.querySelector('.cz-cerrar').addEventListener('click', cerrar);
      capaNodos.querySelectorAll('.cz-nodo').forEach(b => b.classList.toggle('activo', b.dataset.id === id));
      ficha.querySelector('.cz-cerrar').focus();
    }

    function cerrar() {
      if (ficha.hidden) return;
      ficha.hidden = true;
      velo.hidden = true;
      estado.abierto = null;
      document.body.classList.remove('cz-con-ficha');
      capaNodos.querySelectorAll('.cz-nodo.activo').forEach(b => b.classList.remove('activo'));
      if (estado.foco && estado.foco.isConnected) estado.foco.focus();
    }

    RAIZ.querySelectorAll('.cz-criterio').forEach(b => b.addEventListener('click', () => {
      estado.criterio = b.dataset.c;
      RAIZ.querySelectorAll('.cz-criterio').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      disponer();
    }));
    buscador.addEventListener('input', () => { estado.consulta = buscador.value; disponer(); });
    RAIZ.querySelector('.cz-azar').addEventListener('click', () => {
      const pool = items.filter(coincide);
      const v = pool[Math.floor(Math.random() * pool.length)];
      if (v) abrir(v.id, capaNodos.querySelector(`[data-id="${v.id}"]`));
    });
    velo.addEventListener('click', cerrar);
    document.addEventListener('keydown', e => {
      if (!RAIZ.getClientRects().length) return;
      if (e.key === 'Escape') cerrar();
      const a = document.activeElement;
      const editando = a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA');
      if (e.key === '/' && !editando && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); buscador.focus(); }
    });

    if (window.ResizeObserver) {
      let w0 = 0, h0 = 0, tm = null;
      new ResizeObserver(() => {
        const w = esc_.clientWidth, h = esc_.clientHeight;
        if (w === w0 && h === h0) return;
        w0 = w; h0 = h;
        clearTimeout(tm); tm = setTimeout(disponer, 80);
      }).observe(esc_);
    }
    disponer();
    return { disponer: disponer, cerrar: cerrar, abrir: abrir };
  }

  const chunks = crear('mod-zh-chunks', 'chunk', {
    marca: '词块 · chunks de chino',
    titulo: 'Bloques que se dicen <em>enteros</em>',
    sub: 'Frases hechas que suenan nativas desde el primer día. Agrupadas por lo que hacen en una conversación: elige una y créale una situación propia.',
    aria: 'Nube de chunks de chino'
  });
  const hanzi = crear('mod-zh-hanzi', 'caracter', {
    marca: '汉字 · los más útiles',
    titulo: 'Los caracteres que <em>más rinden</em>',
    sub: 'Los hanzi que aparecen en casi todo. Cuanto más grande, más palabras construye: domina el centro de cada grupo y el resto cae solo.',
    aria: 'Nube de caracteres chinos'
  });

  window.CONSTELACION = {
    chunks: chunks, hanzi: hanzi,
    disponer: function () { if (chunks) chunks.disponer(); if (hanzi) hanzi.disponer(); }
  };
})();
