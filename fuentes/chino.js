/* Motor del módulo de chino: vocabulario (caracteres y chunks) y gramática desde
   HSK2 con tareas de creación libre. Cada tarea muestra molde, vocabulario útil
   con pinyin y modelos; la corrección la hace la IA con el prompt copiado.
   Sin frameworks y sin fetch: la app tiene que abrirse desde file://. */
(function () {
  'use strict';

  const GRAM = window.ZH_GRAMATICA || [];
  const RAIZ = document.getElementById('mod-chino');
  if (!RAIZ) return;

  const CLAVE_PRACTICA = 'zh-practica-v1';

  const estado = {
    tema: GRAM.length ? GRAM[0].tema : ''
  };

  /* ---------- utilidades ---------- */

  /* Todo lo que entra en innerHTML es dato local (nunca red) y pasa por esc();
     el texto que escribe el usuario solo se reinyecta también escapado. */
  function esc(t) {
    return String(t == null ? '' : t)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function cargar() {
    try { return JSON.parse(localStorage.getItem(CLAVE_PRACTICA)) || {}; }
    catch (e) { return {}; }
  }
  function guardar(mapa) {
    try { localStorage.setItem(CLAVE_PRACTICA, JSON.stringify(mapa)); } catch (e) { /* modo privado */ }
  }
  const practicas = cargar();

  function contarPalabras(texto) {
    const limpio = texto.replace(/[，。！？、；：“”‘’（）《》,.!?;:"'()]/g, ' ');
    const trozos = limpio.split(/\s+/).filter(Boolean);
    // El hanzi no separa palabras con espacios: se cuenta por caracteres.
    const hanzi = (texto.match(/[\u4e00-\u9fff]/g) || []).length;
    return hanzi > trozos.length ? hanzi : trozos.length;
  }


  /* ---------- prompt para la IA ---------- */

  function promptIA(item, tema, respuesta) {
    const vocab = item.vocabulario.map(v => `${v.zh} (${v.py}) = ${v.es}`).join('; ');
    return [
      'Actúa como mi profesor de chino mandarín. Te paso una tarea de escritura, el molde que debo usar y mi respuesta.',
      '',
      `TAREA: ${item.consigna}`,
      `SITUACIÓN: ${item.contexto}`,
      `ESTRUCTURA QUE PRACTICO: ${tema.titulo} — ${tema.chuleta}`,
      `MOLDE: ${item.molde}`,
      `DEBO USAR: ${item.objetivo.join('; ')}`,
      `VOCABULARIO SUGERIDO: ${vocab}`,
      '',
      'MI RESPUESTA:',
      '"""',
      respuesta,
      '"""',
      '',
      'Corrige y evalúa sin rodeos, en español:',
      '1. Errores de gramática, orden de la frase, clasificadores y elección de palabra. Cita el fragmento y pon la corrección al lado. Si no hay errores, dilo.',
      '2. Escribe mi respuesta en pinyin con las marcas de tono y revisa si los tonos son los correctos.',
      '3. ¿Respeté el molde y las estructuras pedidas? ¿La tarea quedó cumplida?',
      '4. Una versión mejorada, lo más parecida posible a mi frase, en hanzi, con pinyin y traducción al español.',
      window.LIMITE ? window.LIMITE.prompt('zh:' + tema.tema, 'zh') : ''
    ].join('\n');
  }

  function copiar(texto, alTerminar) {
    const listo = (ok, manual) => alTerminar(ok, manual);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(() => listo(true), () => respaldo(texto, listo));
    } else {
      respaldo(texto, listo);
    }
  }

  function respaldo(texto, listo) {
    const aux = document.createElement('textarea');
    aux.value = texto;
    aux.setAttribute('readonly', '');
    aux.style.position = 'fixed';
    aux.style.top = '-1000px';
    document.body.appendChild(aux);
    aux.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(aux);
    listo(ok, texto);
  }

  /* ---------- gramática ---------- */

  function temaActual() {
    return GRAM.find(t => t.tema === estado.tema) || GRAM[0];
  }

  function itemsDelTema(tema) {
    return (tema.items || []).map(it => Object.assign({}, it, { tema }));
  }

  function tablaVocab(item) {
    return `<table class="zh-vocab">
      <caption>Vocabulario útil para esta tarea</caption>
      <thead><tr><th>Hanzi</th><th>Pinyin</th><th>Español</th></tr></thead>
      <tbody>${item.vocabulario.map(v =>
        `<tr><td lang="zh">${esc(v.zh)}</td><td>${esc(v.py)}</td><td>${esc(v.es)}</td></tr>`).join('')}
      </tbody></table>`;
  }

  function modelosHTML(item) {
    return item.modelos.map((m, i) => `
      <figure class="zh-modelo">
        <p class="zh-modelo-zh" lang="zh">${esc(m.zh)}</p>
        <p class="zh-modelo-py">${esc(m.py)}</p>
        <p class="zh-modelo-es">${esc(m.es)}</p>
        <figcaption>Modelo ${i + 1}</figcaption>
      </figure>`).join('');
  }

  function tarjetaTarea(item) {
    const guardado = practicas[item.id] || '';
    return `
      <article class="zh-tarea" data-id="${esc(item.id)}">
        <header class="zh-tarea-cab">
          <p class="zh-consigna">${esc(item.consigna)}</p>
          <p class="zh-contexto">${esc(item.contexto)}</p>
        </header>

        <div class="zh-molde-caja">
          <p class="zh-rotulo">Molde</p>
          <p class="zh-molde" lang="zh">${esc(item.molde)}</p>
        </div>

        <div class="zh-objetivo">
          <p class="zh-rotulo">Tiene que aparecer</p>
          <ul>${item.objetivo.map(o => `<li>${esc(o)}</li>`).join('')}</ul>
        </div>

        ${tablaVocab(item)}

        <label class="zh-campo">
          <span class="zh-rotulo">Tu respuesta</span>
          <textarea rows="4" placeholder="Escribe tu frase en chino…" aria-label="Tu respuesta en chino">${esc(guardado)}</textarea>
        </label>

        <div class="zh-acciones">
          <button class="zh-btn" type="button" data-accion="copiar">Copiar prompt para la IA</button>
          <button class="zh-btn secundario" type="button" data-accion="modelos">Ver modelos</button>
          <span class="zh-guardado" aria-live="polite"></span>
          <span class="zh-contador">${contarPalabras(guardado)} caracteres</span>
        </div>

        <p class="zh-aviso" hidden></p>
        <div class="zh-manual" hidden>
          <p>El navegador no dejó copiar. Selecciona el texto y pulsa Ctrl + C:</p>
          <textarea class="zh-manual-texto" rows="7" readonly aria-label="Prompt para copiar a mano"></textarea>
        </div>

        <div class="zh-modelos" hidden>${modelosHTML(item)}</div>
        <div class="zh-veredicto" hidden></div>
        <p class="zh-explicacion"><span>Por qué funciona</span> ${esc(item.explicacion)}</p>
      </article>`;
  }

  function pintarGramatica() {
    const tema = temaActual();
    if (!tema) return '<p class="zh-vacio">Todavía no hay temas de gramática cargados.</p>';
    const items = itemsDelTema(tema);
    return `
      <div class="zh-temas" role="tablist" aria-label="Temas de gramática">
        ${GRAM.map(t => `<button type="button" role="tab" class="zh-tema" data-tema="${esc(t.tema)}" aria-selected="${t.tema === tema.tema}">
          <b>${esc(t.titulo)}</b><span>${esc(t.corto)} · ${esc(t.nivel)}</span>
        </button>`).join('')}
      </div>
      <section class="zh-chuleta">
        <p class="zh-rotulo">La regla</p>
        <p>${esc(tema.chuleta)}</p>
      </section>
      ${window.LIMITE ? window.LIMITE.medidor('zh:' + tema.tema, 'zh') : ''}
      <div class="zh-tareas">${items.map(tarjetaTarea).join('')}</div>`;
  }

  /* ---------- pintado general ---------- */

  function pintar() {
    RAIZ.innerHTML = `
      <div class="zh-marco">
        <header class="zh-cabecera">
          <p class="zh-marca">语法 · gramática desde hsk2</p>
          <h1>Frases que <em>aguantan</em></h1>
          <p class="zh-sub">Cada tema empieza al nivel 10 de exigencia. Escribe sin mirar, copia el prompt para la revisión y registra si tu frase aguantó o dónde se rompió: el medidor baja hasta tu umbral real y vuelve a subir cuando lo superas.</p>
        </header>
        ${window.LIMITE ? window.LIMITE.panelCurvas('zh') : ''}
        <div class="zh-cuerpo">${pintarGramatica()}</div>
      </div>`;
    enlazar();
  }

  /* ---------- eventos ---------- */

  function enlazar() {
    RAIZ.querySelectorAll('[data-tema]').forEach(b => {
      b.addEventListener('click', () => {
        estado.tema = b.dataset.tema;
        pintar();
        const activo = RAIZ.querySelector('[data-tema][aria-selected="true"]');
        if (activo && activo.scrollIntoView) activo.scrollIntoView({ block: 'nearest', inline: 'center' });
      });
    });

    RAIZ.querySelectorAll('.zh-tarea').forEach(tarjeta => {
      const id = tarjeta.dataset.id;
      const area = tarjeta.querySelector('textarea');
      const aviso = tarjeta.querySelector('.zh-aviso');
      const manual = tarjeta.querySelector('.zh-manual');
      const manualTexto = tarjeta.querySelector('.zh-manual-texto');
      const guardado = tarjeta.querySelector('.zh-guardado');
      const contador = tarjeta.querySelector('.zh-contador');
      const modelos = tarjeta.querySelector('.zh-modelos');
      const veredicto = tarjeta.querySelector('.zh-veredicto');
      const botonModelos = tarjeta.querySelector('[data-accion="modelos"]');
      const ambito = 'zh:' + estado.tema;
      const exigente = window.LIMITE && window.LIMITE.nivel(ambito) >= 8;
      if (exigente && !area.value.trim()) { botonModelos.disabled = true; botonModelos.title = 'Primero escribe tu intento'; }
      const item = Object.assign({}, buscarItem(id), { tema: temaActual() });
      let temporizador = null;

      area.addEventListener('input', () => {
        contador.textContent = `${contarPalabras(area.value)} caracteres`;
        if (exigente) botonModelos.disabled = !area.value.trim();
        guardado.textContent = 'guardando…';
        clearTimeout(temporizador);
        temporizador = setTimeout(() => {
          practicas[id] = area.value;
          guardar(practicas);
          guardado.textContent = area.value.trim() ? 'guardado' : '';
        }, 400);
      });

      tarjeta.querySelector('[data-accion="modelos"]').addEventListener('click', (e) => {
        modelos.hidden = !modelos.hidden;
        e.currentTarget.textContent = modelos.hidden ? 'Ver modelos' : 'Ocultar modelos';
        if (!modelos.hidden && veredicto.hidden && window.LIMITE) {
          veredicto.hidden = false;
          window.LIMITE.veredicto(veredicto, ambito, 'zh', () => {
            const m = RAIZ.querySelector('.lim[data-lim="' + ambito + '"]');
            if (m) m.outerHTML = window.LIMITE.medidor(ambito, 'zh');
          });
        }
      });

      tarjeta.querySelector('[data-accion="copiar"]').addEventListener('click', () => {
        if (!area.value.trim()) {
          aviso.hidden = false;
          aviso.textContent = 'Escribe primero tu respuesta: el prompt se la pasa a la IA para que la corrija.';
          area.focus();
          return;
        }
        aviso.hidden = true;
        copiar(promptIA(item, item.tema, area.value.trim()), (ok, texto) => {
          if (ok) {
            guardado.textContent = 'prompt copiado';
            setTimeout(() => { guardado.textContent = 'guardado'; }, 2200);
          } else {
            manual.hidden = false;
            manualTexto.value = texto;
            manualTexto.focus();
            manualTexto.select();
          }
        });
      });
    });
  }

  function buscarItem(id) {
    for (const tema of GRAM) {
      const it = (tema.items || []).find(x => x.id === id);
      if (it) return it;
    }
    return null;
  }

  /* ---------- arranque ---------- */

  pintar();

  /* La app muestra este módulo en una pestaña: el cromo avisa cuando se abre,
     por si en el futuro hay que recalcular algo con el ancho ya resuelto. */
  window.CHINO = { pintar: pintar,  temas: GRAM.length };
})();
