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
      titulo: "Preposiciones dependientes (verbos)",
      formula: "depend on | insist on (+ V-ing) | consist of | apologise for (+ V-ing)",
      nota: "El español engaña en todas: no se dice 'depend of', 'insist in' ni 'consist in'. Tras preposición, cualquier verbo va en '-ing' ('apologise for arriving late')."
    },
    {
      titulo: "Preposiciones dependientes (adjetivos y participios)",
      formula: "good at | interested in | afraid of | married to",
      nota: "Memoriza el bloque completo: eres 'good at' una habilidad (no 'in'), te casas 'to' alguien (no 'with'), sientes miedo 'of' algo y te interesas 'in' un tema."
    },
    {
      titulo: "Tiempo: in / on / at y día + momento",
      formula: "at + hora/noon | on + día / on Friday afternoon | in + mes/año/the morning",
      nota: "'At' marca puntos exactos; 'in' abarca periodos largos o partes aisladas del día. Si combinas día y parte del día, manda el día: 'on Friday afternoon', nunca 'in'."
    },
    {
      titulo: "Duración y límites: for / since / until / by",
      formula: "for + duración | since + punto inicial | until + continuidad | by + fecha límite",
      nota: "'Since' jamás lleva cantidad de tiempo ('for six years', no 'since'). El 'hasta' español se parte en dos: 'until' si la acción sigue hasta ese momento; 'by' si debe quedar lista a más tardar entonces."
    },
    {
      titulo: "Artículos, incontables y el 'the' obligatorio",
      formula: "Ø + abstracto general (Life is...) | a piece of advice/information/furniture | the + piano / rich / sun",
      nota: "Nunca cuentes 'information', 'advice' ni 'furniture' con 'a/an' ni plural en '-s'. Omite 'the' en conceptos generales ('Life is short'), pero úsalo con instrumentos ('play the piano'), colectivos ('the rich') y astros únicos ('the sun')."
    }
  ],
  items: [
    {
      id: "pa-01",
      nivel: "pa-prep",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Escribes un correo de seguimiento al gerente de logística en Monterrey después de que un proveedor retrasara un envío clave.",
      enunciado: "Redacta una oración compleja que combine 'depend on' e 'insist on' (+ verbo en '-ing') para explicar que el lanzamiento depende del proveedor, pero el cliente exige revisar la mercancía antes.",
      objetivo: [
        "Uso exacto de 'depend on' seguido de sustantivo o cláusula",
        "Uso exacto de 'insist on' seguido de verbo en '-ing' (sin 'in' ni 'to')"
      ],
      modelos: [
        "Our launch date still depends on the supplier's customs clearance, yet the client insists on inspecting every pallet before signing.",
        "Whether we meet Friday's target depends on overnight freight, though our regional director insists on running full quality checks first."
      ],
      explicacion: "Caza el calco directo del español 'depender de' ('depend of') e 'insistir en' ('insist in' o 'insist to'). En inglés ambos verbos exigen 'on', y cualquier verbo que siga a 'insist on' debe ir en gerundio ('-ing')."
    },
    {
      id: "pa-02",
      nivel: "pa-prep",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Recomiendas a dos compañeros de la maestría para integrarse a un equipo de análisis de datos en Ciudad de México.",
      enunciado: "Escribe una oración que contraste lo que uno domina usando 'good at' frente a lo que al otro le atrae usando 'interested in', evitando 'in' tras 'good' y 'on' tras 'interested'.",
      objetivo: [
        "'good at' seguido de sustantivo o verbo en '-ing'",
        "'interested in' seguido de sustantivo o verbo en '-ing'"
      ],
      modelos: [
        "While Daniela is remarkably good at cleaning messy datasets, Carlos is more interested in building predictive models for urban transit.",
        "Lucia is already good at negotiating vendor contracts, whereas Mateo seems genuinely interested in automating our weekly financial reports."
      ],
      explicacion: "Detecta dos confusiones clásicas del español: traducir 'bueno en' como 'good in' en lugar de 'good at', e 'interesado en' o 'sobre' como 'interested on'. Si añades una acción después de cualquiera de estas dos preposiciones, usa siempre '-ing'."
    },
    {
      id: "pa-03",
      nivel: "pa-prep",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Conversas con una amiga sobre cómo cambió la vida de tu primo desde que se mudó a Querétaro por trabajo.",
      enunciado: "Redacta una oración sobre su relación de pareja y sus planes usando 'married to' y 'afraid of', sin usar 'with' ni 'to' como falsos equivalentes del español.",
      objetivo: [
        "'married to' seguido de persona (nunca 'married with')",
        "'afraid of' seguido de sustantivo o verbo en '-ing'"
      ],
      modelos: [
        "My cousin has been married to an architect for three years, yet he is still afraid of driving across steep mountain highways.",
        "Even though Elena is happily married to a local chef, she remains afraid of launching her own bakery during an economic slowdown."
      ],
      explicacion: "El español 'casado con' empuja a escribir 'married with', pero en inglés el vínculo matrimonial siempre lleva 'to'. Asimismo, el miedo hacia una situación o acción se expresa con 'afraid of' más sustantivo o '-ing', evitando 'afraid to' cuando hablas de un temor general."
    },
    {
      id: "pa-04",
      nivel: "pa-prep",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "El comité académico de tu facultad en Puebla revisa una queja formal por un curso mal estructurado.",
      enunciado: "Transforma la idea de disculparse por un error y detallar las partes de un programa en una sola oración que incluya 'apologise for' y 'consist of'.",
      objetivo: [
        "'apologise for' seguido de sustantivo o verbo en '-ing'",
        "'consist of' seguido de los componentes (sin usar 'consist in')"
      ],
      modelos: [
        "The coordinator decided to apologise for sending the wrong syllabus, explaining that the seminar actually consists of four practical workshops.",
        "After apologising for the scheduling confusion, the dean clarified that the final evaluation consists of an oral defense and two essays."
      ],
      explicacion: "Ataca dos falsos amigos frecuentes: 'consistir en' no se traduce como 'consist in' sino como 'consist of' cuando enumeras partes o elementos. Además, la causa de una disculpa siempre va introducida por 'apologise for' más sustantivo o gerundio."
    },
    {
      id: "pa-05",
      nivel: "pa-tiempo",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Coordinas con un cliente estadounidense la agenda de una auditoría presencial que tendrá lugar en Guadalajara.",
      enunciado: "Escribe una oración que fije tres momentos usando 'at' para una hora exacta, 'in' para un mes o parte aislada del día y la combinación exacta 'on Friday afternoon'.",
      objetivo: [
        "Uso correcto de 'at' con hora exacta y de 'in' con mes, año o parte del día sin día de la semana",
        "Inclusión exacta de 'on Friday afternoon' (con 'on', nunca 'in')"
      ],
      modelos: [
        "Our annual audit begins in October, with daily briefings at nine sharp and the closing review on Friday afternoon.",
        "The design team usually meets in the morning, but we scheduled a special session at four and final sign-off on Friday afternoon."
      ],
      explicacion: "Cuando una parte del día ('morning', 'afternoon', 'evening') aparece sola, lleva 'in'; pero en cuanto se une a un día de la semana, el día manda y exige 'on' ('on Friday afternoon'). De paso evita el error de poner 'on' o 'to' delante de las horas exactas, que siempre piden 'at'."
    },
    {
      id: "pa-06",
      nivel: "pa-tiempo",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Actualizas tu semblanza profesional para postularte a una beca de posgrado en desarrollo urbano.",
      enunciado: "Redacta una oración en presente perfecto (o perfecto continuo) que contraste un periodo de duración usando 'for' con un punto de partida exacto usando 'since'.",
      objetivo: [
        "Verbo en presente perfecto o perfecto continuo (evitando presente simple)",
        "'for' + cantidad de tiempo y 'since' + fecha o evento de inicio"
      ],
      modelos: [
        "I have worked on affordable housing projects for six years, and I have led our municipal research lab since January 2023.",
        "Sofia has lived in Merida for nearly a decade, although she has been teaching urban economics at the state university since 2021."
      ],
      explicacion: "Impide el cruce clásico entre 'for' (duración: 'for six years') y 'since' (origen: 'since 2021'), que en español se agrava al usar presente simple ('llevo seis años'). En inglés, toda acción que empezó en el pasado y sigue vigente exige presente perfecto con 'for' o 'since'."
    },
    {
      id: "pa-07",
      nivel: "pa-tiempo",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Negocias los plazos de entrega de un prototipo con tu equipo de ingeniería en Toluca antes de una feria industrial.",
      enunciado: "Transforma dos plazos en español con 'hasta' en una sola oración que distinga 'until' para una acción continua hasta un límite y 'by' para una entrega que debe quedar lista a más tardar en una fecha.",
      objetivo: [
        "'until' marcando continuidad o espera hasta cierto momento",
        "'by' marcando una fecha u hora límite de entrega o finalización"
      ],
      modelos: [
        "The testing lab will stay open until nine tonight, so every engineer must submit the calibration report by five o'clock.",
        "We cannot ship the prototype until the legal team clears the patent, yet the packaging mockups must arrive by Thursday."
      ],
      explicacion: "El español usa 'hasta' para todo y provoca errores graves al pedir entregas en inglés. Usa 'until' cuando algo continúa o permanece igual hasta ese momento, pero cambia a 'by' cuando una acción puntual debe completarse antes o a más tardar en el plazo indicado."
    },
    {
      id: "pa-08",
      nivel: "pa-art",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Redactas una respuesta formal de recursos humanos para orientar a un candidato extranjero que se muda a Ciudad de México.",
      enunciado: "Escribe una oración que incluya al menos dos de los sustantivos incontables 'information', 'furniture' o 'advice' usados de forma gramaticalmente correcta (sin 'a/an' ni '-s' plural), empleando cuantificadores o partitivos como 'some' o 'a piece of'.",
      objetivo: [
        "Uso de al menos dos entre 'information', 'furniture' y 'advice' en singular invariable",
        "Cero artículos 'a/an' y cero terminación '-s' delante o detrás de esos sustantivos"
      ],
      modelos: [
        "Before signing your lease, ask our relocation coordinator for some reliable information about furnished apartments and a piece of legal advice.",
        "The welcome guide offers practical information on local neighborhoods along with helpful advice on buying affordable furniture for a small studio."
      ],
      explicacion: "Caza la trampa directa del español 'una información', 'un consejo' o 'unos muebles', que lleva a decir 'an information', 'an advice' o 'furnitures'. En inglés son incontables estrictos: nunca admiten 'a/an' ni plural en '-s', y se individualizan con 'a piece of' o se miden con 'some' o 'a lot of'."
    },
    {
      id: "pa-09",
      nivel: "pa-art",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Escribes la introducción de un ensayo breve sobre equilibrio laboral para una revista universitaria.",
      enunciado: "Redacta una oración que contraste un sustantivo abstracto en sentido general sin artículo (por ejemplo 'life', 'time', 'patience' o 'freedom') frente a una referencia específica con 'the'.",
      objetivo: [
        "Sustantivo abstracto general sin 'the' (nunca 'The life is...')",
        "Segunda referencia específica o acotada introducida correctamente con 'the'"
      ],
      modelos: [
        "Life rarely follows a predictable script, yet the life my parents built after relocating to Guadalajara taught me true resilience.",
        "Patience is essential in public health research, especially when the patience of rural communities wears thin during prolonged hospital shortages."
      ],
      explicacion: "En español es obligatorio decir 'La vida es corta' o 'La paciencia es clave', por eso tantos hablantes producen 'The life is short'. En inglés los conceptos abstractos y generalizaciones van sin artículo, y solo recuperan 'the' cuando los restringes a un caso o grupo concreto."
    },
    {
      id: "pa-10",
      nivel: "pa-art",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Describes una escena cotidiana de fin de semana en tu colonia o en un parque público para un taller de escritura creativa.",
      enunciado: "Escribe una oración natural que use obligatoriamente 'the' en al menos dos de estas tres categorías: un instrumento musical ('play the piano'), un grupo social adjetivado ('the rich', 'the elderly') o un elemento único ('the sun', 'the moon').",
      objetivo: [
        "Uso obligatorio de 'the' en al menos dos categorías: instrumento con 'play', colectivo adjetivado o astro único",
        "Cero omisiones de 'the' en esas expresiones fijas"
      ],
      modelos: [
        "As the sun set behind the plaza, an elderly volunteer began to play the piano for neighbors gathered around the fountain.",
        "While the rich rarely visit that neighborhood café, local students gather there whenever the sun shines to hear my sister play the piano."
      ],
      explicacion: "Refuerza los casos donde el inglés sí exige 'the' aunque parezca ilógico frente a las reglas generales. Los instrumentos tras 'play' ('play the piano'), los adjetivos sustantivados para referirse a todo un colectivo ('the rich', 'the elderly') y los astros únicos ('the sun') siempre llevan artículo definido."
    }
  ]
});
