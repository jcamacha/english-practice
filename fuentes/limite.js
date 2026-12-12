/* Metodología "al límite": se entrena desde la exigencia máxima hacia atrás.

   - Cada ámbito (un tema de gramática, un phrasal verb, un hanzi…) arranca en
     nivel 10: la tarea más exigente posible. Fallar ahí es el dato que buscamos.
   - "Se rompió" baja un nivel (10 → 9 → 8…) hasta encontrar el umbral real.
   - "Aguantó" vuelve a subir uno: el límite no es fijo, hay que re-medirlo.
   - Cada rotura se etiqueta con su causa ("la curva"). Las curvas que más se
     repiten son donde se concentra el repaso; el resto son rectas.

   Expone window.LIMITE para los motores de ejercicios, chino, phrasal y nubes.
   Sin dependencias: debe cargarse antes que ellos. */
(function () {
  'use strict';

  var CLAVE = 'limite-v1';
  var MAX = 10, MIN = 5;

  /* Lo que exige cada nivel, por idioma. El texto entra en la tarjeta y en el
     prompt para la IA, así que tiene que poder cumplirse y comprobarse. */
  var REGLAS = {
    en: {
      10: 'Sin modelos ni chuleta. Mínimo 3 frases enlazadas, todas las estructuras pedidas y una más que todavía no domines. Escríbelo de un tirón.',
      9: 'Sin modelos. 2–3 frases enlazadas con todas las estructuras pedidas y al menos un conector no básico (whereas, unless, which…).',
      8: 'Sin modelos. Una frase larga con todas las estructuras pedidas; puedes mirar la chuleta.',
      7: 'Una frase con la estructura principal y un detalle concreto (cifra, lugar o tiempo). Chuleta permitida.',
      6: 'Una frase con la estructura principal. Mira la chuleta si la necesitas.',
      5: 'Primero lee un modelo, tápalo y escribe tu propia versión cambiando sujeto y contexto.'
    },
    zh: {
      10: '不看模型。Mínimo 3 frases enlazadas en hanzi, sin pinyin de apoyo, con todo lo pedido y un conector (然后, 因为…所以…, 虽然…但是…).',
      9: 'Sin modelos. 2 frases enlazadas en hanzi con todo lo pedido; pinyin solo para las palabras que no sepas escribir.',
      8: 'Sin modelos. Una frase completa con todo lo pedido; puedes usar el vocabulario sugerido.',
      7: 'Una frase siguiendo el molde, con el vocabulario sugerido a la vista.',
      6: 'Rellena el molde con tus propias palabras; pinyin permitido.',
      5: 'Lee un modelo, tápalo y reescríbelo cambiando una sola pieza (sujeto, lugar o tiempo).'
    }
  };

  var CURVAS = {
    en: [
      ['estructura', 'La estructura'],
      ['tiempo', 'Tiempo verbal'],
      ['orden', 'Orden de palabras'],
      ['lexico', 'Palabra exacta'],
      ['naturalidad', 'Sonó traducido'],
      ['enlace', 'Enlazar ideas']
    ],
    zh: [
      ['estructura', 'El molde'],
      ['orden', 'Orden de la frase'],
      ['clasificador', 'Clasificador'],
      ['tono', 'Tonos / pinyin'],
      ['hanzi', 'Escribir el hanzi'],
      ['lexico', 'Palabra exacta']
    ]
  };

  function cargar() {
    try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { return {}; }
  }
  var datos = cargar();
  if (!datos.ambitos) datos.ambitos = {};
  if (!datos.curvas) datos.curvas = { en: {}, zh: {} };

  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch (e) { /* modo privado */ }
  }

  function ambito(id) {
    return datos.ambitos[id] || { nivel: MAX, intentos: 0, roturas: 0, tope: null };
  }

  function nivel(id) { return ambito(id).nivel; }

  function regla(id, idioma) {
    var n = nivel(id);
    return (REGLAS[idioma] || REGLAS.en)[n];
  }

  /* resultado: 'aguanto' | 'rompio'. Devuelve el nuevo nivel. */
  function registrar(id, resultado, idioma, curva) {
    var a = ambito(id);
    a.intentos += 1;
    if (resultado === 'rompio') {
      a.roturas += 1;
      a.tope = a.nivel;               // donde se rompió por última vez
      a.nivel = Math.max(MIN, a.nivel - 1);
      if (curva) {
        var c = datos.curvas[idioma] || (datos.curvas[idioma] = {});
        c[curva] = (c[curva] || 0) + 1;
      }
    } else {
      // Aguantó: el límite se mueve. Se vuelve a apretar un punto.
      a.nivel = Math.min(MAX, a.nivel + 1);
    }
    datos.ambitos[id] = a;
    guardar();
    return a.nivel;
  }

  function curvas(idioma) {
    var c = datos.curvas[idioma] || {};
    var nombres = {};
    (CURVAS[idioma] || []).forEach(function (p) { nombres[p[0]] = p[1]; });
    return Object.keys(c).map(function (k) { return { clave: k, nombre: nombres[k] || k, n: c[k] }; })
      .sort(function (a, b) { return b.n - a.n; });
  }

  /* Bloque que se añade al prompt de revisión. Pide a la IA lo que la
     metodología necesita: el punto exacto de rotura, su causa raíz y el
     siguiente intento calibrado. */
  function prompt(id, idioma) {
    var n = nivel(id);
    var foco = curvas(idioma).slice(0, 2).map(function (c) { return c.nombre.toLowerCase(); });
    var L = [
      '',
      'EXIGENCIA: nivel ' + n + '/10 — ' + regla(id, idioma),
      'Trabajo con "diseño a la rotura": empiezo al máximo y bajo solo cuando algo se rompe. No suavices la corrección.'
    ];
    if (foco.length) L.push('Mis puntos críticos habituales: ' + foco.join(', ') + '. Vigílalos especialmente.');
    L.push('');
    L.push('Además:');
    L.push('A. PUNTO DE ROTURA: el primer fragmento exacto donde mi texto deja de ser correcto o natural, y su causa raíz (la regla que no domino, no el síntoma).');
    L.push('B. VEREDICTO: ¿cumplí la exigencia del nivel ' + n + '? Responde "AGUANTÓ" o "SE ROMPIÓ" en la primera línea de esta sección.');
    L.push('C. SIGUIENTE INTENTO: una tarea nueva que apunte justo a ese punto de rotura, un poco más difícil que la de hoy.');
    return L.join('\n');
  }

  function esc(t) {
    return String(t == null ? '' : t)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* Medidor: diez segmentos, encendidos hasta el nivel actual; el último
     tope roto queda marcado. Se pinta como HTML para cualquier módulo. */
  function medidor(id, idioma) {
    var a = ambito(id);
    var seg = '';
    for (var i = 1; i <= MAX; i++) {
      var cls = i <= a.nivel ? 'on' : '';
      if (a.tope === i) cls += ' tope';
      seg += '<i class="' + cls + '"></i>';
    }
    var estado = a.intentos
      ? (a.tope ? 'último tope roto: ' + a.tope : 'sin roturas todavía')
      : 'primer intento: al máximo';
    return '<div class="lim" data-lim="' + esc(id) + '">' +
      '<div class="lim-cab"><span class="lim-rot">Exigencia</span>' +
      '<b class="lim-num">' + a.nivel + '<small>/10</small></b>' +
      '<span class="lim-barra" aria-hidden="true">' + seg + '</span>' +
      '<span class="lim-estado">' + esc(estado) + '</span></div>' +
      '<p class="lim-regla">' + esc(regla(id, idioma)) + '</p></div>';
  }

  /* Botonera de veredicto. alTerminar(nuevoNivel, resultado) */
  function veredicto(contenedor, id, idioma, alTerminar) {
    contenedor.innerHTML =
      '<div class="lim-ver" role="group" aria-label="Resultado del intento">' +
      '<p class="lim-rot">¿Qué dijo la revisión?</p>' +
      '<div class="lim-ver-bts">' +
      '<button type="button" class="lim-bt ok" data-r="aguanto">Aguantó · subir</button>' +
      '<button type="button" class="lim-bt mal" data-r="rompio">Se rompió · bajar</button>' +
      '</div><div class="lim-curvas" hidden></div></div>';
    var caja = contenedor.querySelector('.lim-curvas');
    contenedor.querySelectorAll('.lim-bt').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.dataset.r === 'aguanto') {
          var n = registrar(id, 'aguanto', idioma);
          contenedor.innerHTML = '<p class="lim-hecho ok">Aguantó. Próximo intento a nivel ' + n + '/10: el límite se vuelve a medir.</p>';
          if (alTerminar) alTerminar(n, 'aguanto');
          return;
        }
        // Se rompió: antes de bajar, ¿en qué curva?
        contenedor.querySelectorAll('.lim-bt').forEach(function (x) { x.disabled = true; });
        caja.hidden = false;
        caja.innerHTML = '<p class="lim-rot">¿Dónde se rompió?</p><div class="lim-chips">' +
          (CURVAS[idioma] || CURVAS.en).map(function (p) {
            return '<button type="button" class="lim-chip" data-c="' + p[0] + '">' + esc(p[1]) + '</button>';
          }).join('') + '</div>';
        caja.querySelectorAll('.lim-chip').forEach(function (c) {
          c.addEventListener('click', function () {
            var n = registrar(id, 'rompio', idioma, c.dataset.c);
            contenedor.innerHTML = '<p class="lim-hecho mal">Rotura registrada en «' + esc(c.textContent) +
              '». Próximo intento a nivel ' + n + '/10.</p>';
            if (alTerminar) alTerminar(n, 'rompio');
          });
        });
      });
    });
  }

  /* Resumen de curvas para las pantallas de inicio. */
  function panelCurvas(idioma) {
    var c = curvas(idioma);
    if (!c.length) {
      return '<div class="lim-mapa vacio"><p class="lim-rot">Tus curvas</p>' +
        '<p>Aún no hay roturas. Todo empieza en nivel 10: la primera rotura es el primer dato.</p></div>';
    }
    var max = c[0].n;
    return '<div class="lim-mapa"><p class="lim-rot">Tus curvas · donde más se rompe</p><ul>' +
      c.slice(0, 5).map(function (x) {
        return '<li><span>' + esc(x.nombre) + '</span><i style="--w:' + Math.round(x.n / max * 100) + '%"></i><b>' + x.n + '</b></li>';
      }).join('') + '</ul></div>';
  }

  window.LIMITE = {
    nivel: nivel, regla: regla, registrar: registrar, prompt: prompt,
    medidor: medidor, veredicto: veredicto, curvas: curvas, panelCurvas: panelCurvas,
    MAX: MAX, MIN: MIN
  };
})();
