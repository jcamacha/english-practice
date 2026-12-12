window.BANCO_PRODUCCION = window.BANCO_PRODUCCION || [];
window.BANCO_PRODUCCION.push({
  tema: "parallel",
  titulo: "Parallel structure: paralelismo",
  corto: "parallel",
  rotuloNiveles: "Tipo de serie",
  niveles: {
    "pl-verbo": "Forma verbal",
    "pl-cat": "Categoría de palabra",
    "pl-corr": "Correlativos y comparaciones"
  },
  ordenNiveles: ["pl-verbo", "pl-cat", "pl-corr"],
  chuleta: [
    {
      titulo: "Gerundios, infinitivos y voz compartida",
      formula: "by V-ing, V-ing, and V-ing | designed to V, V, and V | must be V-pp, V-pp, and V-pp",
      nota: "Cuando una preposición o un verbo rector abre una serie de tres acciones con 'and' u 'or', el tercer elemento debe conservar exactamente la misma terminación, infinitivo y voz que los dos primeros."
    },
    {
      titulo: "Patrón fijo tras like, enjoy y prefer",
      formula: "enjoy + V-ing, V-ing, and V-ing | prefer + to V, V, and V",
      nota: "'Enjoy' exige gerundio en toda la serie. Con 'like' o 'prefer' elige '-ing' o infinitivo desde el primer verbo y mantén esa misma forma hasta el cierre de la enumeración."
    },
    {
      titulo: "Categorías limpias: sustantivos, adjetivos y preposiciones",
      formula: "NP, NP, and NP | adj., adj., and adj. | prep. + NP, prep. + NP, and prep. + NP",
      nota: "Nunca remates una serie de sustantivos o adjetivos con una cláusula verbal o un adverbio suelto. En frases preposicionales con distinto sentido, repite la preposición al inicio de cada rama."
    },
    {
      titulo: "Correlativos en posición idéntica",
      formula: "not only X but also Y | both X and Y | either X or Y | neither X nor Y",
      nota: "La pieza gramatical que aparece justo después del primer conector fija el molde exacto de lo que sigue tras el segundo. Con 'neither ... nor', el verbo principal permanece en afirmativo."
    },
    {
      titulo: "Preferencias y series comparativas",
      formula: "would rather V base than V base | V-ing rather than V-ing | faster, cheaper, and easier",
      nota: "'Would rather ... than' prohíbe 'to' en ambos verbos; con 'rather than' iguala la forma verbal a izquierda y derecha. En listas comparativas, conserva '-er', 'more' o 'less' en todos los adjetivos."
    }
  ],
  items: [
    {
      id: "pp2-01",
      nivel: "pl-verbo",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Redactas el informe anual de una planta manufacturera en Querétaro para explicar cómo lograron reducir el consumo industrial de agua.",
      enunciado: "Escribe una oración que arranque con una preposición (como 'by', 'through' o 'without') o con un verbo como 'involve', seguida de tres acciones en gerundio ('-ing') unidas con 'and' u 'or', sin deslizar un infinitivo ('to + verbo') ni un verbo conjugado en el tercer lugar.",
      objetivo: [
        "Preposición o verbo rector seguido de tres verbos en '-ing' con 'and' u 'or'",
        "Cero infinitivos ('to + verbo') ni verbos conjugados rompiendo el tercer elemento"
      ],
      modelos: [
        "Our manufacturing plant cut annual water consumption by installing closed-loop filters, repairing underground distribution leaks, and reusing treated cooling water.",
        "Meeting stricter environmental regulations involved redesigning the chemical wash cycle, calibrating automated pressure sensors, and training night-shift maintenance operators."
      ],
      explicacion: "Caza el tropiezo clásico de abrir una serie con dos gerundios y cambiar el tercero a infinitivo o a una cláusula conjugada ('by installing filters, repairing leaks, and to reuse water'). Cuando una preposición o verbos como 'involve' fijan el gerundio al principio, los tres elementos coordinados con 'and' u 'or' deben mantener la terminación '-ing'."
    },
    {
      id: "pp2-02",
      nivel: "pl-verbo",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Entrevistas a una profesora visitante de Monterrey sobre sus rutinas de lectura y descanso durante un año sabático.",
      enunciado: "Escribe una oración con 'enjoy', 'like' o 'prefer' seguido de tres actividades coordinadas con 'and' u 'or' en exactamente la misma forma: todas en gerundio ('-ing') o todas en infinitivo tras 'like' o 'prefer' (sin combinar ambos patrones ni usar infinitivo con 'enjoy').",
      objetivo: [
        "Verbo 'enjoy', 'like' o 'prefer' introduciendo tres actividades paralelas",
        "Forma uniforme en las tres acciones: solo '-ing' o solo infinitivo, sin mezclas"
      ],
      modelos: [
        "During her sabbatical year in Mérida, she genuinely enjoyed visiting municipal archives, interviewing retired artisans, and reading nineteenth-century regional chronicles.",
        "When preparing graduate research seminars, most visiting scholars prefer to annotate primary sources, draft detailed outlines, and test complex arguments early."
      ],
      explicacion: "Atrapa la mezcla de gerundio e infinitivo en una misma enumeración ('prefer to annotate sources, drafting outlines, and testing arguments'). Aunque 'like' y 'prefer' admiten ambas construcciones por separado, mezclarlas rompe la simetría de la oración; además, 'enjoy' solo acepta gerundio."
    },
    {
      id: "pp2-03",
      nivel: "pl-verbo",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Revisas un comunicado oficial sobre la actualización del sistema de citas médicas de un hospital público antes de publicarlo.",
      enunciado: "Escribe una oración en registro formal donde un único auxiliar o introductor ('has been', 'must', 'aims to' o 'is designed to') rija una serie de tres verbos unidos con 'and' u 'or', manteniendo exactamente la misma forma verbal y voz (activa o pasiva) en los tres.",
      objetivo: [
        "Un solo auxiliar o introductor compartiendo tres verbos paralelos con 'and' u 'or'",
        "Misma forma verbal y misma voz en los tres verbos, sin colar '-ing' ni cambiar a pasiva"
      ],
      modelos: [
        "The upgraded public hospital portal is designed to shorten waiting times, prevent duplicate specialty bookings, and protect sensitive patient records.",
        "Before launching nationwide next quarter, the electronic prescription platform must be audited independently, stress-tested under heavy traffic, and approved by regulators."
      ],
      explicacion: "Evita que el tercer verbo abandone la estructura fijada por el introductor ('designed to shorten times, prevent bookings, and protecting records') o cambie de voz pasiva a activa ('must be audited, stress-tested, and regulators approve it'). Todos los verbos bajo un mismo auxiliar deben compartir tiempo, forma y voz."
    },
    {
      id: "pp2-04",
      nivel: "pl-cat",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Redactas una carta de recomendación académica para una egresada que solicita una beca de maestría en urbanismo sostenible.",
      enunciado: "Escribe una oración que incluya una serie de tres sustantivos o frases nominales paralelas coordinadas con 'and', asegurándote de que el tercer elemento también sea un sustantivo y no un adjetivo suelto ni una cláusula con 'that' o 'how'.",
      objetivo: [
        "Serie de tres sustantivos o frases nominales completas unidas con 'and'",
        "Cero adjetivos sueltos, gerundios verbales ni cláusulas en el tercer puesto"
      ],
      modelos: [
        "Her transit corridor proposal stood out for its technical precision, realistic municipal budget estimates, and deep respect for pedestrian safety.",
        "Effective urban planners usually combine rigorous spatial data analysis, transparent community outreach, and an ability to negotiate competing municipal priorities."
      ],
      explicacion: "Caza el deslizamiento de categoría al cerrar una lista nominal con un adjetivo o una cláusula verbal ('technical precision, realistic estimates, and how she respects pedestrians'). Si el verbo o la preposición piden objetos nominales, los tres núcleos de la serie deben ser sustantivos."
    },
    {
      id: "pp2-05",
      nivel: "pl-cat",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Escribes una breve reseña cultural sobre una exposición de fotografía documental recién inaugurada en un museo de Puebla.",
      enunciado: "Escribe una oración que evalúe la muestra mediante una serie de tres adjetivos paralelos unidos con 'and' u 'or' (pueden llevar adverbios modificadores como 'deeply' o 'quietly'), evitando cerrar la serie con un sustantivo o una oración verbal.",
      objetivo: [
        "Serie de tres adjetivos paralelos coordinados con 'and' u 'or'",
        "Sin cláusulas verbales ni sustantivos rompiendo la categoría adjetiva en el tercer lugar"
      ],
      modelos: [
        "Although the main gallery space is modest, the photographic retrospective feels visually restrained, deeply humane, and remarkably unsentimental throughout every room.",
        "Independent film critics praised the historical documentary as politically sharp, structurally inventive, and emotionally honest without ever feeling overly manipulative."
      ],
      explicacion: "Atrapa el error de iniciar una descripción con adjetivos y rematarla con un verbo o sustantivo ('restrained, humane, and avoids clichés'). Después de 'be', 'feel' o 'as' describiendo cualidades, cada término coordinado debe conservar la categoría de adjetivo."
    },
    {
      id: "pp2-06",
      nivel: "pl-cat",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Redacta un correo de bienvenida con indicaciones logísticas para los ponentes de un coloquio académico en Oaxaca.",
      enunciado: "Escribe una oración que encadene tres frases preposicionales paralelas ('preposición + frase nominal') unidas con 'and' u 'or' para precisar lugares, horarios o etapas del evento, cuidando no omitir la preposición cuando cambia el sentido ni colar un adverbio aislado.",
      objetivo: [
        "Tres frases preposicionales completas coordinadas con 'and' u 'or'",
        "Cada rama inicia con preposición y cumple la misma función circunstancial"
      ],
      modelos: [
        "Conference volunteers will distribute printed speaker badges at the main courtyard, near the auditorium entrance, and beside the central registration desk.",
        "Invited panelists should upload their final slide decks before the opening keynote, during the morning coffee break, or between afternoon sessions."
      ],
      explicacion: "Evita romper la simetría dejando una rama sin preposición cuando no comparte la primera ('at the courtyard, near the entrance, and the desk') o metiendo un adverbio suelto ('and upstairs'). Repetir 'preposición + frase nominal' en los tres eslabones asegura claridad y equilibrio."
    },
    {
      id: "pp2-07",
      nivel: "pl-corr",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Presentas un análisis ante la dirección de una editorial independiente sobre las ventajas de producir audiolibros de su catálogo.",
      enunciado: "Escribe una oración con 'not only ... but also' o 'both ... and', verificando que la categoría gramatical justo después de cada mitad del par sea idéntica (por ejemplo, dos frases preposicionales, dos frases verbales completas o dos cláusulas con 'that').",
      objetivo: [
        "Par correlativo completo: 'not only ... but also' o 'both ... and'",
        "Categoría idéntica inmediatamente después de cada parte del conector"
      ],
      modelos: [
        "Producing unabridged Spanish audiobooks not only expands our reach among daily commuters but also strengthens long-term loyalty with existing print subscribers.",
        "Our editorial board realized that professional audio narration mattered both for younger listeners in transit and for visually impaired lifelong readers."
      ],
      explicacion: "Caza el fallo de colocar mal la primera marca del par correlativo, como meter un verbo después de 'not only' y sujeto más verbo después de 'but also', o dejar una preposición fuera de 'both' y repetirla tras 'and' ('mattered for both listeners and for readers'). Lo que sigue justo tras la primera palabra manda sobre la segunda."
    },
    {
      id: "pp2-08",
      nivel: "pl-corr",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Redactas una nota aclaratoria en tu departamento universitario sobre los requisitos y vías válidas para tramitar una prórroga de tesis.",
      enunciado: "Escribe una oración con 'either ... or' o 'neither ... nor' uniendo dos opciones con exactamente la misma estructura detrás de cada conector (dos frases con 'by + -ing', dos infinitivos o dos frases nominales).",
      objetivo: [
        "Uso completo y sin doble negación de 'either ... or' o 'neither ... nor'",
        "Estructuras gramaticales idénticas inmediatamente después de cada mitad del par"
      ],
      modelos: [
        "Graduate candidates may request a formal thesis extension either by submitting a signed advisor letter or by presenting verified medical documentation.",
        "Under the revised graduate program bylaws, neither late registration forms nor informal email requests qualify for an automatic thesis deadline waiver."
      ],
      explicacion: "Atrapa dos errores frecuentes: dejar una preposición dentro de la primera rama y olvidarla en la segunda ('either by submitting a letter or presenting documentation') y duplicar la negación con 'neither ... nor'. Si una preposición va justo después de 'either' o 'neither', debe reaparecer tras 'or' o 'nor', y con 'neither ... nor' el verbo va en afirmativo."
    },
    {
      id: "pp2-09",
      nivel: "pl-corr",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Debates en una junta vecinal sobre cómo invertir el presupuesto participativo de la colonia frente al deterioro de las banquetas.",
      enunciado: "Escribe una oración de preferencia con 'would rather ... than' (usando verbo en forma base sin 'to' a ambos lados) o con 'rather than' comparando dos verbos en exactamente la misma forma gramatical (ambos '-ing' o ambos infinitivos con 'to').",
      objetivo: [
        "Uso de 'would rather + V base + than + V base' o 'rather than' simétrico",
        "Cero 'to' tras 'would rather ... than' y formas verbales idénticas a cada lado de 'rather than'"
      ],
      modelos: [
        "Longtime residents would rather repair cracked residential sidewalks this autumn than fund decorative street lighting along a single commercial avenue.",
        "Our local committee formally proposed upgrading aging storm drainage pipes rather than repaving the main avenue right before the rainy season."
      ],
      explicacion: "Caza el error de colar 'to' en la segunda mitad de 'would rather' ('would rather repair ... than to fund') o de romper el espejo en 'rather than' mezclando gerundio con infinitivo ('proposed upgrading ... rather than to repave'). La estructura de preferencia exige la misma forma verbal exacta a cada lado."
    },
    {
      id: "pp2-10",
      nivel: "pl-corr",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Evalúas ante tus colegas de laboratorio un nuevo protocolo de pruebas rápidas frente al método tradicional que tardaba varios días.",
      enunciado: "Escribe una oración que compare la nueva alternativa con la anterior usando una serie de tres adjetivos todos en grado comparativo ('-er', 'more' o 'less'), asegurándote de no dejar el tercer adjetivo en grado normal ni sustituirlo por un verbo.",
      objetivo: [
        "Serie de tres adjetivos en grado comparativo ('-er', 'more' o 'less') con 'and'",
        "Sin adjetivos en forma base ni cláusulas verbales rompiendo el tercer término"
      ],
      modelos: [
        "During extended field trials, the portable diagnostic assay proved markedly faster, cheaper, and easier for rural community clinics to interpret reliably.",
        "Compared with traditional paper permitting, the redesigned municipal portal is noticeably more transparent, less bureaucratic, and fairer to independent local workshops."
      ],
      explicacion: "Atrapa la pérdida del grado comparativo al final de la enumeración ('faster, cheaper, and easy to interpret') o el salto repentino hacia una cláusula verbal ('more transparent, less bureaucratic, and helps workshops'). Cada adjetivo de la serie comparativa debe conservar su marca '-er', 'more' o 'less'."
    }
  ]
});
