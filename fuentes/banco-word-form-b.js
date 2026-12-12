window.BANCO_PRODUCCION = window.BANCO_PRODUCCION || [];
window.BANCO_PRODUCCION.push({
  tema: "word-form",
  titulo: "Word form: forma de la palabra",
  corto: "word form",
  rotuloNiveles: "Tipo de trampa",
  niveles: {
    "wf-adv": "Adjetivo o adverbio",
    "wf-noun": "Sustantivo o verbo",
    "wf-ly": "Trampas en -ly"
  },
  ordenNiveles: ["wf-adv", "wf-noun", "wf-ly"],
  chuleta: [
    {
      titulo: "Adjetivos frente a adverbios",
      formula: "Sustantivo ← Adjetivo | Verbo / Adjetivo / Adverbio ← Adverbio (-ly)",
      nota: "Nunca pegues un adjetivo sin '-ly' antes de otro adverbio o participio ('remarkably well', no 'remarkable well'). Si calificas un sustantivo, usa adjetivo ('a thorough summary')."
    },
    {
      titulo: "Verbos de percepción sensorial",
      formula: "look / smell / taste / sound / feel + ADJETIVO (sin -ly)",
      nota: "Al describir cómo percibimos un objeto o ambiente ('smells damp', 'sounds loud'), estos verbos funcionan como cópula y piden adjetivo. El adverbio solo entra si describen una acción física intencional."
    },
    {
      titulo: "Participios causativos y de estado",
      formula: "Estímulo o proceso: -ing (overwhelming) | Estado de quien siente: -ed (overwhelmed)",
      nota: "Los adjetivos en '-ing' describen aquello que provoca la reacción ('frustrating rules'); los terminados en '-ed' describen únicamente a quien experimenta esa sensación."
    },
    {
      titulo: "Familias léxicas clave",
      formula: "succeed in / success / successful | decide / decision | rely on / reliable | contradict / contradictory",
      nota: "Revisa la categoría del hueco y el régimen del verbo: 'succeed in + -ing', 'make/reach a decision' (nunca 'do'), 'rely on' con preposición y 'contradict' directo sin 'with'."
    },
    {
      titulo: "Pares tramposos y falsos adverbios en -ly",
      formula: "hard ≠ hardly | late ≠ lately | near ≠ nearly | high ≠ highly | friendly/timely → in a ... way/manner",
      nota: "Añadir '-ly' a 'hard', 'late', 'near' o 'high' cambia por completo su significado. Por otro lado, 'friendly', 'lovely', 'lively' y 'timely' son adjetivos: expresa el modo con 'in a ... way/manner'."
    }
  ],
  items: [
    {
      id: "pw2-01",
      nivel: "wf-adv",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Redactas la evaluación anual de una analista de datos tras superar una auditoría externa en la Ciudad de México.",
      enunciado: "Escribe una oración de registro profesional donde un adverbio terminado en '-ly' intensifique a otro adverbio (por ejemplo, 'remarkably well' o 'surprisingly well') y un adjetivo califique a un sustantivo.",
      objetivo: [
        "Adverbio en '-ly' modificando a otro adverbio ('remarkably well', 'surprisingly well', etc.)",
        "Adjetivo calificativo delante de un sustantivo (sin confundir adjetivo con adverbio)"
      ],
      modelos: [
        "Despite tight deadlines, Daniela coordinated the external audit remarkably well and presented a thorough summary to the board.",
        "Our junior researcher handled the statistical critique surprisingly well, offering a concise defense of her sampling method."
      ],
      explicacion: "En español es común usar un adjetivo suelto para calificar acciones ('lo manejó increíble'), pero el inglés prohíbe poner un adjetivo antes de otro adverbio ('remarkable well'). Necesitas la forma en '-ly' para modificar la manera y reservar el adjetivo para el sustantivo."
    },
    {
      id: "pw2-02",
      nivel: "wf-adv",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Recorres con un arquitecto un departamento antiguo en la colonia Roma para revisar acabados, humedad y aislamiento acústico.",
      enunciado: "Escribe una oración usando al menos dos verbos sensoriales ('look', 'smell', 'taste', 'sound' o 'feel') seguidos directamente de un adjetivo sin '-ly' para describir lo que percibes.",
      objetivo: [
        "Al menos dos verbos de percepción ('look', 'smell', 'taste', 'sound' o 'feel')",
        "Adjetivo directo después de cada verbo sensorial (sin terminación '-ly')"
      ],
      modelos: [
        "The hardwood floors look authentic, yet the hallway smells damp and traffic from the avenue still sounds loud.",
        "Although the renovated studio looks spacious in photos, the ventilation feels stuffy and the plumbing sounds suspicious."
      ],
      explicacion: "Cuando 'look', 'smell', 'sound' o 'feel' expresan la impresión que produce algo, enlazan sujeto y cualidad igual que 'be' y exigen adjetivo ('smells damp', 'sounds loud'). Solo llevan adverbio cuando narran una acción voluntaria del sujeto, como 'he looked suspiciously at the pipes'."
    },
    {
      id: "pw2-03",
      nivel: "wf-adv",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Comentas con tu familia lo agotador que resultó comparar créditos hipotecarios con condiciones bancarias cambiantes.",
      enunciado: "Escribe una oración que contraste la causa y la reacción usando un par en '-ing' / '-ed' de nivel intermedio-alto (como 'overwhelming'/'overwhelmed' o 'frustrating'/'frustrated', sin usar 'boring/bored').",
      objetivo: [
        "Adjetivo en '-ing' describiendo el trámite o situación ('overwhelming', 'frustrating', etc.)",
        "Adjetivo en '-ed' de la misma raíz describiendo el estado de las personas ('overwhelmed', 'frustrated')"
      ],
      modelos: [
        "Comparing three fixed-rate mortgages proved so overwhelming that my parents felt completely overwhelmed before reaching the notary's office.",
        "The bank's shifting requirements were deeply frustrating, leaving first-time buyers visibly frustrated throughout the entire approval process."
      ],
      explicacion: "Decir 'my parents were overwhelming' o 'the requirements were frustrated' invierte quién provoca la sensación y quién la padece. La terminación '-ing' señala la fuente del efecto, mientras '-ed' describe únicamente a quien experimenta esa emoción."
    },
    {
      id: "pw2-04",
      nivel: "wf-noun",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Analizas en un seminario universitario por qué fallaron dos proyectos piloto de transporte público en León antes de diseñar el tercero.",
      enunciado: "Escribe una oración que combine dos formas distintas de la familia 'succeed' / 'success' / 'successful' respetando sus preposiciones y su posición en la frase.",
      objetivo: [
        "Dos categorías distintas de la familia 'succeed' / 'success' / 'successful'",
        "Construcción gramatical exacta ('succeed in + -ing', 'achieve success' o 'successful + sustantivo')"
      ],
      modelos: [
        "Unless city planners succeed in connecting feeder routes, the new bus corridor will never become a lasting success.",
        "Expanding bike lanes achieved modest success downtown, yet a truly successful transit overhaul requires reliable suburban transfers."
      ],
      explicacion: "Un tropiezo habitual es usar 'success' como adjetivo ('was very success') o conjugar el sustantivo como si fuera verbo ('successed'). Recuerda que el verbo es 'succeed' (con 'in + -ing'), el sustantivo es 'success' y el adjetivo calificativo es 'successful'."
    },
    {
      id: "pw2-05",
      nivel: "wf-noun",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Participas en una junta de posgrado donde se evalúa congelar temporalmente una línea de investigación por recortes de presupuesto.",
      enunciado: "Escribe una oración formal donde uses el verbo 'decide' (con 'whether', 'to' o 'against') junto con el sustantivo 'decision' acompañado de un verbo apropiado como 'reach', 'make' o 'weigh'.",
      objetivo: [
        "Verbo 'decide' correctamente construido ('decide whether to', 'decide against', etc.)",
        "Sustantivo 'decision' con colocación natural ('make/reach/weigh a decision')"
      ],
      modelos: [
        "Before the board decides whether to freeze lab funding, members must weigh the long-term impact of that decision.",
        "Even if department heads decide against cutting fellowships, reaching a unanimous decision before Friday looks increasingly unlikely."
      ],
      explicacion: "Aunque comparten raíz, 'decide' solo funciona como verbo y exige complemento verbal o preposición ('decide against'), mientras que 'decision' es un sustantivo contable. Además, en inglés se dice 'make' o 'reach a decision', nunca 'do a decision'."
    },
    {
      id: "pw2-06",
      nivel: "wf-noun",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Redactas la metodología de tu tesis sobre calidad del aire y explicas por qué descartaste sensores ciudadanos sin calibrar.",
      enunciado: "Escribe una oración académica que incluya el verbo 'rely on' seguido de su complemento y el adjetivo 'reliable' (o el sustantivo 'reliability') en la función correcta.",
      objetivo: [
        "Verbo 'rely on' sin omitir la preposición 'on'",
        "Adjetivo 'reliable' (+ sustantivo) o sustantivo 'reliability' bien ubicado"
      ],
      modelos: [
        "Because roadside sensors often drift in heavy rain, our study cannot rely on raw readings without reliable calibration.",
        "Environmental researchers rarely rely on unverified citizen apps when the long-term reliability of air-quality records is at stake."
      ],
      explicacion: "Por interferencia del español, muchos hablantes olvidan la preposición tras 'rely' o intentan usarlo como adjetivo en lugar de 'reliable'. Distingue siempre la acción de depender o fiarse ('rely on'), la cualidad ('reliable') y el sustantivo abstracto ('reliability')."
    },
    {
      id: "pw2-07",
      nivel: "wf-noun",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Cotejas el informe ambiental de una constructora con las mediciones hídricas oficiales de un municipio en Oaxaca.",
      enunciado: "Escribe una oración denunciando esa discrepancia donde uses el verbo 'contradict' en forma transitiva directa (sin 'with' ni 'to') y el adjetivo 'contradictory' delante de un sustantivo.",
      objetivo: [
        "Verbo 'contradict' seguido directamente de su objeto (sin 'with' ni 'to')",
        "Adjetivo 'contradictory' modificando a un sustantivo"
      ],
      modelos: [
        "Municipal well measurements squarely contradict the developer's report, exposing contradictory claims about groundwater recovery across the valley.",
        "Recent satellite maps contradict the company's timeline, leaving residents to navigate contradictory statements from two local agencies."
      ],
      explicacion: "Calcar 'contradecirse con' lleva a escribir 'contradict with', un error claro porque en voz activa 'contradict' rige objeto directo sin preposición ('A contradicts B'). Asimismo, 'contradictory' funciona como adjetivo ante sustantivos, distinto del sustantivo 'contradiction'."
    },
    {
      id: "pw2-08",
      nivel: "wf-ly",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Le explicas a la editora de una revista académica por qué el dictamen de varios artículos acumulados se ha demorado.",
      enunciado: "Escribe una oración que contraponga 'hard' (esfuerzo) y 'late' (hora tardía) frente a 'hardly' (= casi no) y 'lately' (= últimamente), respetando su significado exacto.",
      objetivo: [
        "Uso preciso de 'hard' (esfuerzo) y 'late' (hasta tarde o con retraso)",
        "Uso preciso de 'hardly' (= casi no) y 'lately' (= últimamente)"
      ],
      modelos: [
        "Although our reviewers have worked hard until late every evening lately, we can hardly clear the autumn backlog.",
        "Even though we stayed late and pushed hard to meet deadlines lately, peer reviewers hardly had time to respond."
      ],
      explicacion: "En estos dos pares, la terminación '-ly' no convierte un adjetivo en su adverbio equivalente, sino que crea otra palabra distinta. 'Hard' indica esfuerzo y 'late' marca horario tardío; en cambio, 'hardly' equivale a 'casi no' y 'lately' significa 'últimamente'."
    },
    {
      id: "pw2-09",
      nivel: "wf-ly",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Conversas con un colega sobre el costo y el prestigio de una clínica de rehabilitación abierta junto a un hospital público.",
      enunciado: "Escribe una oración donde aparezcan 'near' (cercanía física) y 'high' (nivel o costo elevado) junto con 'nearly' (= casi) y 'highly' (= muy / de gran prestigio).",
      objetivo: [
        "Uso preciso de 'near' (proximidad física) y 'high' (magnitud o nivel)",
        "Uso preciso de 'nearly' (= casi) y 'highly' (grado o estima)"
      ],
      modelos: [
        "The rehabilitation clinic near the general hospital charges high fees, yet its nearly painless therapies remain highly recommended.",
        "Opening a diagnostic lab near the university carried high overhead, though demand has nearly doubled among highly trained specialists."
      ],
      explicacion: "Confundir 'near' con 'nearly' o 'high' con 'highly' cambia por completo el sentido de la frase. 'Near' señala cercanía física y 'nearly' equivale a 'casi'; por su parte, 'high' mide altura o precio y 'highly' expresa grado de calificación o prestigio."
    },
    {
      id: "pw2-10",
      nivel: "wf-ly",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Relatas cómo una funcionaria del registro civil ayudó a tu abuelo a corregir un error en su acta durante un trámite complejo.",
      enunciado: "Escribe una oración usando un adjetivo acabado en '-ly' ('friendly', 'timely', 'lively' o 'lovely') delante de un sustantivo, y expresa cómo actuó esa persona con la perífrasis 'in a ... way' o 'in a ... manner' (sin usar '-lily').",
      objetivo: [
        "Adjetivo terminado en '-ly' ('friendly', 'timely', 'lively', 'lovely') + sustantivo",
        "Perífrasis adverbial 'in a ... way' o 'in a ... manner' en lugar de '-lily'"
      ],
      modelos: [
        "The civil registrar offered a timely solution to our paperwork error and walked my grandfather through every form in a friendly way.",
        "Even during a tense probate hearing, the mediator kept a lively tone and addressed both relatives in a calm, friendly manner."
      ],
      explicacion: "Aunque terminan en '-ly', palabras como 'friendly', 'timely', 'lively' y 'lovely' son adjetivos y carecen de adverbio natural en '-lily'. Para describir cómo se realizó una acción con ellos, debes construir la expresión 'in a ... way' o 'in a ... manner'."
    }
  ]
});
