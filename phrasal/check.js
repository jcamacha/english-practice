/* Validador del dataset de phrasal verbs.
   Uso: node check.js   (desde phrasal/)
   Falla con exit 1 y lista de errores si algo rompe el contrato de datos. */
'use strict';

global.window = {};
require('./datos.js');
const V = global.window.PVERBS;

const TIPOS = new Set(['intransitivo', 'separable', 'inseparable', 'tres']);
const TEMAS = new Set(['casa', 'trabajo', 'viajes', 'tele', 'relaciones', 'salud']);
const errores = [];
const ids = new Set();
const frases = new Map();

const empiezaMal = /[\u3000-\u9fff\uff00-\uffef]/; // CJK colado por accidente

function revisar(i, cond, msg) {
  if (!cond) errores.push(`#${i} ${msg}`);
}

V.forEach((v, i) => {
  revisar(i, typeof v.id === 'string' && v.id.length > 2, 'id ausente');
  revisar(i, !ids.has(v.id), `id duplicado: ${v.id}`);
  ids.add(v.id);

  revisar(i, /^[a-z-]+$/.test(v.id), `id no es slug: ${v.id}`);
  revisar(i, v.pv === v.id.replace(/-/g, ' '), `pv "${v.pv}" no corresponde al id "${v.id}"`);
  revisar(i, v.pv.startsWith(v.base + ' '), `pv "${v.pv}" no empieza con base "${v.base}"`);
  revisar(i, v.pv.endsWith(' ' + v.parte), `pv "${v.pv}" no termina en parte "${v.parte}"`);
  revisar(i, TIPOS.has(v.tipo), `tipo invalido: ${v.tipo}`);
  revisar(i, TEMAS.has(v.tema), `tema invalido: ${v.tema}`);
  revisar(i, [1, 2, 3].includes(v.nivel), `nivel invalido: ${v.nivel}`);
  revisar(i, [1, 2, 3].includes(v.peso), `peso invalido: ${v.peso}`);
  revisar(i, typeof v.idiomatico === 'boolean', 'idiomatico debe ser booleano');
  revisar(i, typeof v.es === 'string' && v.es.trim().length > 3, 'falta el sentido en espanol');
  revisar(i, typeof v.trampa === 'string' && v.trampa.trim().length > 20,
    'trampa vacia o demasiado corta');

  const tresPalabras = v.pv.split(' ').length === 3;
  revisar(i, tresPalabras === (v.tipo === 'tres'),
    `tipo "${v.tipo}" no concuerda con ${v.pv.split(' ').length} palabras`);

  revisar(i, Array.isArray(v.ejemplos) && v.ejemplos.length === 2,
    `se esperan 2 ejemplos, hay ${(v.ejemplos || []).length}`);
  (v.ejemplos || []).forEach((e, k) => {
    revisar(i, typeof e.en === 'string' && e.en.length > 20, `ejemplo ${k} sin frase`);
    revisar(i, typeof e.es === 'string' && e.es.length > 15, `ejemplo ${k} sin traduccion`);
    revisar(i, typeof e.nota === 'string' && e.nota.length > 30,
      `ejemplo ${k} sin nota que explique por que funciona`);
    const clave = (e.en || '').toLowerCase().replace(/\s+/g, ' ').trim();
    if (frases.has(clave)) errores.push(`#${i} frase repetida con #${frases.get(clave)}: ${clave.slice(0, 40)}`);
    else frases.set(clave, i);
    revisar(i, !empiezaMal.test(e.en + e.es + e.nota), `ejemplo ${k} tiene caracteres CJK`);
    revisar(i, !/\s{2,}/.test(e.nota || ''), `ejemplo ${k} tiene doble espacio en la nota`);
  });

  revisar(i, Array.isArray(v.practica) && v.practica.length === 2,
    `se esperan 2 practicas, hay ${(v.practica || []).length}`);
  (v.practica || []).forEach((p, k) => {
    revisar(i, typeof p.consigna === 'string' && p.consigna.length > 30,
      `practica ${k} sin consigna util`);
    revisar(i, typeof p.modelo === 'string' && p.modelo.length > 20,
      `practica ${k} sin modelo`);
    revisar(i, !p.opciones, `practica ${k} tiene opciones: la practica es de creacion libre`);
  });
});

const resumen = {
  verbos: V.length,
  porTipo: Object.fromEntries([...TIPOS].map(t => [t, V.filter(v => v.tipo === t).length])),
  porTema: Object.fromEntries([...TEMAS].map(t => [t, V.filter(v => v.tema === t).length])),
  porNivel: { 1: V.filter(v => v.nivel === 1).length, 2: V.filter(v => v.nivel === 2).length, 3: V.filter(v => v.nivel === 3).length },
  idiomaticos: V.filter(v => v.idiomatico).length,
  frases: frases.size,
};

if (errores.length) {
  console.error(`FALLAN ${errores.length} comprobaciones:`);
  errores.slice(0, 40).forEach(e => console.error('  ' + e));
  if (errores.length > 40) console.error(`  ... y ${errores.length - 40} mas`);
  process.exit(1);
}
console.log('OK — dataset valido');
console.log(JSON.stringify(resumen, null, 2));
