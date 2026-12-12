window.BANCO_PRODUCCION = window.BANCO_PRODUCCION || [];
window.BANCO_PRODUCCION.push({
  tema: "prep-art",
  titulo: "Prepositions & articles",
  corto: "prep & art",
  rotuloNiveles: "Tipo de trampa",
  niveles: {
    "pa-prep": "Preposiciones dependientes",
    "pa-tiempo": "Preposiciones de tiempo",
    "pa-art": "Artículos y contables"
  },
  ordenNiveles: ["pa-prep", "pa-tiempo", "pa-art"],
  chuleta: [
    {
      titulo: "Verbos con preposición fija",
      formula: "depend on | consist of | insist on (+ V-ing) | apologise for (+ V-ing)",
      nota: "No traduzcas desde el español: 'depender de' es 'depend on', 'consistir en' es 'consist of' y 'insistir en' exige 'insist on'. Tras cualquier preposición, el verbo siempre va en gerundio ('-ing')."
    },
    {
      titulo: "Adjetivos y vínculos engañosos",
      formula: "good at | interested in | afraid of | married to",
      nota: "Memoriza el par inseparable: dominas algo 'at', te interesas 'in', temes 'of' y te casas 'to' alguien (jamás 'married with' ni 'good in')."
    },
    {
      titulo: "Horarios combinados: in / on / at",
      formula: "at + hora/noon | in + mes/the morning | on + día / on Friday afternoon",
      nota: "'At' fija horas exactas y 'in' engloba meses o momentos aislados del día. Cuando unes día y franja horaria, el día manda y exige 'on' ('on Friday afternoon')."
    },
    {
      titulo: "Límites y duración: for / since / until / by",
      formula: "for + duración | since + inicio | until + estado continuo | by + fecha límite",
      nota: "Usa presente perfecto con 'for' (duración) y 'since' (punto de partida). Para 'hasta', distingue 'until' (algo sigue igual hasta ese momento) de 'by' (una entrega vence a más tardar entonces)."
    },
    {
      titulo: "Incontables, abstractos y 'the' obligatorio",
      formula: "information / advice / furniture (sin a/an ni -s) | Ø + abstracto general | the + piano / rich / sun",
      nota: "Nunca digas 'an information', 'an advice' ni 'a furniture'. Omite 'the' en conceptos universales ('Life is short'), pero mantenlo siempre en instrumentos ('play the piano'), colectivos ('the rich') y astros ('the sun')."
    }
  ],
  items: [
    {
      id: "pa2-01",
      nivel: "pa-prep",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Redactas el resumen ejecutivo de una propuesta para un fondo binacional de transición energética en el Bajío.",
      enunciado: "Escribe una oración de registro formal que use 'consist of' para detallar los componentes del consorcio y 'depend on' para señalar de qué factor externo depende la viabilidad financiera.",
      objetivo: [
        "'consist of' seguido de los integrantes o partes del proyecto (sin usar 'consist in')",
        "'depend on' seguido de sustantivo o cláusula nominal (sin usar 'depend of')"
      ],
      modelos: [
        "Our regional consortium consists of three public universities and two solar startups, though long-term profitability still depends on grid modernization.",
        "The pilot program consists of forty rooftop microgrids whose financial viability depends on timely municipal permits and tariff stability."
      ],
      explicacion: "Evita dos calcos del español que bajan el nivel en textos formales: 'consistir en' no equivale a 'consist in' sino a 'consist of' al enumerar componentes, y 'depender de' exige siempre 'depend on'. Cuida además la concordancia en tercera persona singular si el sujeto es un sustantivo colectivo como 'consortium' o 'program'."
    },
    {
      id: "pa2-02",
      nivel: "pa-prep",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Participas en la evaluación anual de un abogado recién egresado en un despacho corporativo en Guadalajara.",
      enunciado: "Redacta una oración que contraste una fortaleza técnica usando 'good at' (+ sustantivo o '-ing') frente a un obstáculo profesional usando 'afraid of' (+ sustantivo o '-ing').",
      objetivo: [
        "'good at' seguido de habilidad o gerundio '-ing' (sin 'good in')",
        "'afraid of' seguido de sustantivo o gerundio '-ing' (sin 'afraid to' para temor general)"
      ],
      modelos: [
        "Although Diego is exceptionally good at spotting regulatory loopholes in mergers, he remains afraid of challenging senior partners during hearings.",
        "Valeria is remarkably good at drafting airtight compliance memos, yet she still seems afraid of taking on high-stakes client negotiations."
      ],
      explicacion: "El español 'bueno en' empuja a escribir 'good in', pero en inglés las destrezas siempre llevan 'at' seguido de sustantivo o verbo en '-ing'. Del mismo modo, cuando hablas de un temor sostenido ante una situación o actividad, 'afraid of' más gerundio resulta mucho más preciso que 'afraid to'."
    },
    {
      id: "pa2-03",
      nivel: "pa-prep",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Charlas durante una cena académica en Oaxaca con una investigadora extranjera sobre el giro profesional de un familiar.",
      enunciado: "Escribe una oración compleja que mencione con quién está casado ese familiar usando 'married to' y qué campo específico le atrae ahora usando 'interested in' (+ sustantivo o '-ing').",
      objetivo: [
        "'married to' seguido de persona (sin 'married with')",
        "'interested in' seguido de tema o verbo en '-ing' (sin 'on' ni 'about')"
      ],
      modelos: [
        "My brother has been married to a marine biologist for five years, and lately he has grown interested in restoring coastal mangroves.",
        "Although my aunt is married to a traditional potter, she has become deeply interested in digitizing indigenous textile archives."
      ],
      explicacion: "Caza el calco 'casado con' ('married with'), que en inglés suena erróneo porque el vínculo marital exige 'to'. Además, 'interested in' fija el tema o la acción de interés con 'in' y obliga a usar '-ing' si colocas un verbo detrás."
    },
    {
      id: "pa2-04",
      nivel: "pa-prep",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Respondes como líder técnico de una consultora de ciberseguridad tras una caída temporal del servicio durante la migración de un cliente bancario.",
      enunciado: "Transforma en una sola oración formal la disculpa oficial por la falla usando 'apologise for' (+ '-ing' o sustantivo) y la exigencia de auditar los servidores usando 'insist on' (+ '-ing').",
      objetivo: [
        "'apologise for' seguido de causa en sustantivo o '-ing'",
        "'insist on' seguido obligatoriamente de verbo en '-ing' (sin 'in' ni infinitivo con 'to')"
      ],
      modelos: [
        "We sincerely apologise for disrupting overnight transactions, yet our security committee must insist on isolating every backup server immediately.",
        "After apologising for the unexpected outage, our lead engineer insisted on running a full forensic audit before restoring access."
      ],
      explicacion: "Combina dos verbos donde el español induce a usar 'by' o 'in': en inglés te disculpas 'for' algo y exiges una medida con 'insist on'. Como ambas preposiciones anteceden a una acción, el verbo siguiente adopta siempre la forma '-ing' en lugar de infinitivo."
    },
    {
      id: "pa2-05",
      nivel: "pa-tiempo",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Organizas el calendario de exámenes finales y defensas de tesis para un programa de posgrado en arquitectura.",
      enunciado: "Redacta una oración que coordine tres horarios usando 'in' para un mes o parte del día sin día específico, 'at' para una hora exacta y la expresión exacta 'on Friday afternoon'.",
      objetivo: [
        "Uso correcto de 'in' (mes o parte aislada del día) y 'at' (hora precisa o 'noon')",
        "Uso exacto de 'on Friday afternoon' (con 'on', sin 'in' ni 'at')"
      ],
      modelos: [
        "Jury deliberations take place in May, with studio critiques starting at ten thirty and public thesis defenses on Friday afternoon.",
        "External reviewers arrive in the morning, hold closed-door interviews at noon, and announce the fellowship recipients on Friday afternoon."
      ],
      explicacion: "La regla jerárquica de tiempo suele romperse al traducir 'el viernes por la tarde': aunque 'afternoon' aislado pide 'in the afternoon', al unirse a un día manda el día y exige 'on Friday afternoon'. Reserva 'at' para horas exactas o puntos como 'noon' y 'in' para meses o franjas generales."
    },
    {
      id: "pa2-06",
      nivel: "pa-tiempo",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Redactas la carta de motivos de un médico residente en León que aplica a una rotación clínica en cardiología en Toronto.",
      enunciado: "Escribe una oración en presente perfecto o perfecto continuo que contraste la duración total de la experiencia usando 'for' con el punto exacto de inicio de un cargo actual usando 'since'.",
      objetivo: [
        "Verbos en presente perfecto o perfecto continuo (sin presente simple tipo 'I work since...')",
        "'for' + periodo cuantificado y 'since' + fecha o hito puntual de inicio"
      ],
      modelos: [
        "I have trained in emergency medicine for four years, and I have been coordinating the cardiac triage unit since last September.",
        "Dr. Navarro has researched arrhythmia therapies for nearly seven years, though she has led our outpatient clinic only since March 2024."
      ],
      explicacion: "En español dices 'trabajo aquí desde hace cuatro años', lo que provoca el doble fallo de usar presente simple y confundir 'for' con 'since'. En inglés una situación vigente hasta hoy exige presente perfecto, con 'for' para medir la duración y 'since' para fijar el punto de arranque."
    },
    {
      id: "pa2-07",
      nivel: "pa-tiempo",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Envías instrucciones operativas a los coordinadores de logística antes de la apertura de una feria internacional del libro.",
      enunciado: "Transforma dos referencias con 'hasta' en una sola oración que use 'until' para indicar una restricción o estado continuo y 'by' para fijar un plazo límite de entrega.",
      objetivo: [
        "'until' indicando continuidad o espera hasta un momento determinado",
        "'by' indicando una fecha u hora tope para concluir una entrega o trámite"
      ],
      modelos: [
        "Security crews will restrict vehicle access until midnight, so every publisher must clear its shipping crates by eight o'clock sharp.",
        "Exhibition halls remain closed to visitors until Saturday morning, yet international speakers must upload their presentation slides by Thursday noon."
      ],
      explicacion: "Caza la ambigüedad de 'hasta' en español, que suele traducirse siempre como 'until' incluso en fechas límite. Emplea 'until' cuando un estado se prolonga sin cambio hasta ese instante, pero cambia a 'by' cuando una acción debe quedar completada a más tardar en ese plazo."
    },
    {
      id: "pa2-08",
      nivel: "pa-art",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Aconsejas por correo a una colega que está por abrir su propio estudio de diseño industrial en Querétaro.",
      enunciado: "Redacta una sola oración natural que incluya los tres sustantivos incontables 'information', 'advice' y 'furniture' sin usar 'a/an' delante ni plural en '-s', recurriendo a adjetivos o partitivos como 'a piece of' o 'some'.",
      objetivo: [
        "Inclusión exacta de 'information', 'advice' y 'furniture' en singular invariable",
        "Ausencia total de 'a/an' directo ('an information', 'an advice', 'a furniture') y de '-s' plural"
      ],
      modelos: [
        "Before opening your studio, request reliable information on zoning permits, seek a piece of legal advice, and buy durable furniture.",
        "Our operations consultant shared vital information about customs delays along with sound advice for importing custom-built furniture without extra duties."
      ],
      explicacion: "Neutraliza el impulso de decir 'an information', 'an advice' o 'a furniture' por analogía con 'una información', 'un consejo' y 'un mueble'. En inglés los tres son incontables estrictos: no llevan artículo indefinido ni plural, y solo se individualizan con expresiones como 'a piece of' o cuantificadores como 'some'."
    },
    {
      id: "pa2-09",
      nivel: "pa-art",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Escribes el primer párrafo de un artículo de opinión sobre movilidad urbana y gobernanza digital para un suplemento cultural.",
      enunciado: "Escribe una oración que contraponga dos usos de un mismo sustantivo abstracto (como 'trust', 'privacy', 'life' o 'justice'): primero en sentido universal sin 'the' y después restringido a un caso concreto con 'the'.",
      objetivo: [
        "Sustantivo abstracto en sentido general sin artículo definido (nunca 'The life is...')",
        "Segunda aparición del mismo concepto delimitada y acompañada de 'the'"
      ],
      modelos: [
        "Trust underpins every functioning democracy, yet the trust citizens placed in local transit authorities eroded quickly after repeated fare hikes.",
        "Privacy matters deeply in modern cities, although the privacy commuters surrender to automated toll cameras rarely sparks serious public debate."
      ],
      explicacion: "Corrige el error inverso al de los incontables: poner 'the' delante de conceptos universales como en 'The life is short' o 'The trust is fragile'. Cuando un sustantivo abstracto alude a toda la idea en general va sin artículo, y solo toma 'the' al delimitarse con un complemento específico."
    },
    {
      id: "pa2-10",
      nivel: "pa-art",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Escribes la reseña cultural de una película de época ambientada en la sociedad urbana de principios del siglo XX.",
      enunciado: "Redacta una oración de registro cuidado que combine obligatoriamente los tres usos fijos de 'the': un astro único ('the sun', 'the moon'), un colectivo adjetivado sin sustantivo detrás ('the rich', 'the elderly') y un instrumento musical tras 'play' ('play the piano').",
      objetivo: [
        "Uso obligatorio de 'the' en astro único, adjetivo colectivo sin sustantivo y 'play the' + instrumento",
        "Cero omisiones de 'the' en construcciones como 'play piano' o 'rich'"
      ],
      modelos: [
        "As the sun disappeared behind the valley, the rich gathered in private salons to hear young prodigies play the piano.",
        "Even after the sun faded over the estate, the rich stayed in the conservatory to watch a guest artist play the violin."
      ],
      explicacion: "Refuerza tres casos fijos donde omitir 'the' delata una sobrecorrección frecuente: los astros únicos ('the sun'), los colectivos expresados con adjetivo sin sustantivo ('the rich') y los instrumentos tras 'play' ('play the piano'). A diferencia de los abstractos generales, estas tres construcciones exigen siempre el artículo definido."
    }
  ]
});
