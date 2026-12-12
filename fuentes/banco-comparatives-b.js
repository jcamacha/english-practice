window.BANCO_PRODUCCION = window.BANCO_PRODUCCION || [];
window.BANCO_PRODUCCION.push({
  tema: "comparatives",
  titulo: "Comparatives & superlatives",
  corto: "comparatives",
  rotuloNiveles: "Tipo de trampa",
  niveles: {
    "cmp-form": "Forma del comparativo",
    "cmp-sup": "Superlativos y dos vs tres",
    "cmp-trampa": "Irregulares y construcciones"
  },
  ordenNiveles: ["cmp-form", "cmp-sup", "cmp-trampa"],
  chuleta: [
    {
      titulo: "Sufijo -er vs more (sin doble marca)",
      formula: "1 sílaba o -y: -er / -est (simpler, faster) | Adverbios en -ly y largos: more / most + base",
      nota: "Nunca combines ambos ('more simpler' o 'most fastest'). Los adverbios terminados en -ly (como 'accurately' o 'reliably') siempre toman 'more', nunca '-er'."
    },
    {
      titulo: "Comparar dos frente a tres o más",
      formula: "2 opciones: the + comparativo + of the two | 3+ opciones: the + superlativo + in / of",
      nota: "Ante exactamente dos elementos, el inglés formal exige comparativo con 'the' ('the sounder of the two'), jamás superlativo. Para tres o más usa 'in' con lugares o áreas y 'of' con plurales o periodos."
    },
    {
      titulo: "Equivalencia y multiplicadores (as ... as)",
      formula: "as + adj./adv. + as | twice / three times as + base + as | not (nearly / quite) as/so + base + as",
      nota: "Dentro de 'as ... as' o 'so ... as' solo cabe el grado base, incluso después de 'twice'. Evita colar comparativos o cerrar la frase con 'than'."
    },
    {
      titulo: "Irregulares y contables vs incontables",
      formula: "better / best | worse / worst | farther (físico) vs further (adicional) | less / the least | fewer + plural",
      nota: "Reserva 'farther' para distancia medible y 'further' para información, pasos o grado adicional. Usa 'fewer' ante plurales contables y 'less' únicamente ante incontables."
    },
    {
      titulo: "Correlativos y progresión continua",
      formula: "The + comparativo..., the + comparativo... | comparativo + and + comparativo (worse and worse)",
      nota: "Las dos cláusulas de proporción deben abrir con 'the' seguido directo del comparativo. Para deterioro gradual repite 'worse and worse' sin 'more' ni 'every time'."
    }
  ],
  items: [
    {
      id: "pn2-01",
      nivel: "cmp-form",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Redactas un dictamen técnico para el comité editorial comparando dos motores de búsqueda documental para el archivo histórico universitario.",
      enunciado: "Escribe una oración comparando ambos sistemas con un adjetivo o adverbio corto en '-er' (o terminado en '-y'/'-le') y una forma larga o adverbio en '-ly' con 'more', cerrando con 'than' y sin duplicar marcas.",
      objetivo: [
        "Comparativo corto con '-er' sin 'more' delante",
        "Adjetivo largo o adverbio en '-ly' con 'more' sin '-er'",
        "Cierre con 'than' para el segundo término"
      ],
      modelos: [
        "The open-source indexer runs noticeably faster on archived manuscripts and parses bilingual metadata far more accurately than the proprietary vendor platform.",
        "Indexing local theses proved simpler on the revised engine, while cross-referencing legal citations runs far more reliably than before."
      ],
      explicacion: "Caza la doble marca ('more faster', 'more simpler') y la tendencia a olvidar que los adverbios en '-ly' como 'accurately' exigen 'more', nunca '-er'. En inglés estándar, la terminación sintética y 'more' no pueden convivir en un mismo modificador."
    },
    {
      id: "pn2-02",
      nivel: "cmp-form",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Negocias la renovación del seguro de gastos médicos mayores para tu despacho contable frente a la póliza del año anterior.",
      enunciado: "Redacta una oración que combine una igualdad exacta ('as ... as') sobre la cobertura y una proporción multiplicada ('twice as ... as' o 'three times as ... as') sobre el costo, usando solo adjetivos en grado base.",
      objetivo: [
        "Estructura 'as + adjetivo base + as'",
        "Multiplicador con 'twice as + adjetivo base + as' (sin '-er' ni 'than')"
      ],
      modelos: [
        "Hospital coverage remains just as comprehensive as last year's policy, whereas the surgical deductible has become twice as costly as before.",
        "Our dental reimbursement looks as generous as the previous plan, though out-of-network specialist fees now run twice as high as expected."
      ],
      explicacion: "Atrapa el calco frecuente de mezclar multiplicadores con grado comparativo ('twice costlier than' o 'twice as higher as'). Con 'twice' o 'three times', la construcción cuidada mantiene el adjetivo intacto entre ambos 'as'."
    },
    {
      id: "pn2-03",
      nivel: "cmp-form",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Analizas con tu tutora de tesis los resultados preliminares de una encuesta aplicada en hospitales públicos de Guadalajara.",
      enunciado: "Escribe una oración negativa con 'not nearly as ... as' o 'not quite so ... as' y un adjetivo o adverbio en forma base para matizar que el desempeño quedó por debajo de lo esperado.",
      objetivo: [
        "Negación con 'not ... as/so + forma base + as'",
        "Cero comparativos ('-er', 'more') y cero 'than' al final"
      ],
      modelos: [
        "Rural clinic response times aren't nearly as uniform as our preliminary municipal sample had originally suggested to the research team.",
        "The pharmacy staff didn't adopt the digital triage protocol quite so smoothly as the regional hospital directors had confidently predicted."
      ],
      explicacion: "Evita el cruce sintáctico entre 'not as/so' y 'than' ('not nearly as uniform than') o la inserción de un adverbio comparativo en medio ('not so more smoothly as'). Después de 'not as' o 'not so', la palabra comparada conserva su forma base y cierra con 'as'."
    },
    {
      id: "pn2-04",
      nivel: "cmp-sup",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Participas en una junta de patrimonio para decidir cuál de dos inmuebles coloniales del centro se restaurará primero como sede cultural.",
      enunciado: "Redacta una oración comparando exactamente esos dos edificios con la fórmula formal 'the + comparativo + of the two', evitando por completo cualquier superlativo.",
      objetivo: [
        "Artículo 'the' + comparativo ('-er' o 'more ...')",
        "Complemento explícito 'of the two'",
        "Sin superlativos ('-est', 'most')"
      ],
      modelos: [
        "Although both mansions require structural reinforcement, the courtyard annex is unquestionably the sounder of the two for immediate public exhibitions.",
        "Between the two eighteenth-century townhouses, the corner property represents the more feasible of the two given our tight conservation budget."
      ],
      explicacion: "Caza el traslado directo del español ('el más viable de los dos') que produce 'the most feasible of the two' o 'the soundest of the two'. Cuando el universo se limita exactamente a dos referentes, el registro formal exige artículo definido más comparativo."
    },
    {
      id: "pn2-05",
      nivel: "cmp-sup",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Elaboras el cierre del informe anual de sustentabilidad tras auditar cinco plantas manufactureras en el Bajío durante todo el ejercicio.",
      enunciado: "Escribe una oración con un superlativo referido a tres o más opciones, precedido por 'the' (puedes reforzarlo con 'by far') y delimitado correctamente con 'in' u 'of'.",
      objetivo: [
        "'the' + superlativo ('-est' o 'most ...', sin mezclarlos)",
        "Preposición 'in' para lugar o división, u 'of' para plural o periodo"
      ],
      modelos: [
        "Across all five assembly plants we audited, the Celaya facility achieved by far the lowest water footprint in the entire division.",
        "This solar microgrid marks the most ambitious capital upgrade of the past decade, slashing peak emissions across our three northern factories."
      ],
      explicacion: "Corrige dos fallos habituales en nivel intermedio-alto: soltar el artículo 'the' antes del superlativo y usar 'of' delante de organizaciones o lugares en singular ('the lowest of the division'). Usa 'in' ante espacios o instituciones y 'of' ante conjuntos plurales o lapsos."
    },
    {
      id: "pn2-06",
      nivel: "cmp-sup",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Discutes con tus socios qué estrategia seguir ante una caída temporal en las exportaciones de café orgánico hacia Europa.",
      enunciado: "Redacta una sola oración que contraponga dos salidas mediante el comparativo irregular 'better' o 'worse' y remate señalando la mejor o peor alternativa con 'the best' o 'the worst'.",
      objetivo: [
        "Comparativo irregular 'better' o 'worse' (sin 'more' ni '-er')",
        "Superlativo irregular 'the best' o 'the worst'"
      ],
      modelos: [
        "Discounting premium lots hurts our margins worse than holding inventory, whereas diversifying into specialty roasters remains the best safeguard available.",
        "Delaying harvest payments would be far worse for grower trust, yet renegotiating freight contracts offers the best cushion this quarter."
      ],
      explicacion: "Caza la confusión ortográfica y funcional entre 'worse' y 'worst', además de invenciones como 'more worse'. 'Better' y 'worse' evalúan una alternativa frente a otra en grado comparativo, mientras que 'the best' y 'the worst' fijan el extremo dentro de un conjunto."
    },
    {
      id: "pn2-07",
      nivel: "cmp-trampa",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Coordinas la logística de una gira de conferencias académicas entre tres campus universitarios y ajustas el presupuesto de viáticos.",
      enunciado: "Escribe una oración que distinga con precisión 'farther' (distancia física) y 'further' (información o paso adicional) e incluya 'less' o 'the least' para referirse a costo o trámite.",
      objetivo: [
        "'farther' para distancia geográfica y 'further' para sentido adicional",
        "Forma irregular 'less' o 'the least' (nunca 'littler/littlest')"
      ],
      modelos: [
        "Because the Ensenada campus lies farther from the airport, the committee requested further details to pick the least disruptive travel itinerary.",
        "Until we receive further confirmation from the dean, booking the farther hotel still involves far less administrative hassle than splitting groups."
      ],
      explicacion: "Evita intercambiar 'farther' y 'further' sin criterio o regularizar 'little' como 'littlest' al hablar de grado o cantidad. En prosa cuidada, 'farther' mide kilómetros reales y 'further' añade alcance o detalle; para disminuir grado o cantidad incontable se usan 'less' y 'the least'."
    },
    {
      id: "pn2-08",
      nivel: "cmp-trampa",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Preparas a un equipo de residentes médicos antes de presentar casos clínicos complejos frente al jurado del hospital.",
      enunciado: "Escribe una oración usando el doble comparativo correlativo ('the + comparativo ..., the + comparativo ...') con 'the more' o un comparativo en '-er' al inicio y 'the better' o 'the less' tras la coma.",
      objetivo: [
        "Primera cláusula con 'the' + comparativo ('the more ...' o 'the ...-er')",
        "Segunda cláusula tras coma con 'the' + comparativo ('the better' o 'the less')"
      ],
      modelos: [
        "The more rigorously you document differential diagnoses during rounds, the better your clinical reasoning holds up under intense attending scrutiny.",
        "The sooner the surgical residents flag subtle postoperative complications, the less likely patients are to suffer prolonged hospital stays."
      ],
      explicacion: "Atrapa el calco del español 'entre más..., mejor...' que lleva a suprimir el segundo 'the' ('the sooner you act, better it is') o a duplicar 'more better'. Ambos miembros son simétricos y arrancan obligatoriamente con 'the' seguido directo del comparativo."
    },
    {
      id: "pn2-09",
      nivel: "cmp-trampa",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Presentas ante el consejo ciudadano los efectos de rediseñar los cruces peatonales y ciclovías en una zona escolar de Mérida.",
      enunciado: "Redacta una oración que contraste correctamente 'fewer' ante un sustantivo contable en plural y 'less' ante un sustantivo incontable en singular para reportar dos mejoras.",
      objetivo: [
        "'fewer' + sustantivo contable en plural",
        "'less' + sustantivo incontable en singular"
      ],
      modelos: [
        "Since the raised crosswalks opened, the school corridor has recorded fewer minor collisions and noticeably less morning congestion near the gates.",
        "Protected bike lanes led to fewer reckless lane changes by delivery vans and generated far less noise along the residential block."
      ],
      explicacion: "Caza la costumbre de usar 'less' como comodín para todo ('less collisions', 'less lane changes') por analogía con el español 'menos'. En registro formal y exámenes C1, 'fewer' es obligatorio con plurales contables y 'less' queda restringido a sustantivos incontables."
    },
    {
      id: "pn2-10",
      nivel: "cmp-trampa",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Conversas con colegas del sector editorial sobre cómo la caída en el financiamiento público ha afectado a las librerías independientes.",
      enunciado: "Escribe una oración que describa un deterioro progresivo usando exactamente 'worse and worse' tras un verbo de cambio ('get', 'become' o 'grow'), sin 'more' ni 'every time'.",
      objetivo: [
        "Construcción progresiva 'worse and worse' (sin 'more' ni 'worst')",
        "Verbo de cambio conjugado ('get', 'become' o 'grow')"
      ],
      modelos: [
        "Distribution margins for independent bookshops have been growing worse and worse over recent quarters as postal rates keep climbing steadily.",
        "Cash flow across small cultural presses is getting worse and worse this year, forcing several editors to postpone translated titles."
      ],
      explicacion: "Atrapa el error de traducir 'cada vez peor' literalmente como 'every time worse' o de anteponer 'more' ('more and more worse'). El inglés expresa progresión continua repitiendo el comparativo unido por 'and', por lo que 'worse' se duplica directamente."
    }
  ]
});
