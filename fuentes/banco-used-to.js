window.BANCO_PRODUCCION = window.BANCO_PRODUCCION || [];
window.BANCO_PRODUCCION.push({
  tema: "used-to",
  titulo: "used to · be used to · get used to",
  corto: "used to",
  rotuloNiveles: "Estructura",
  niveles: {
    usedto: "used to",
    beusedto: "be used to",
    getusedto: "get used to",
    mezcla: "Los tres juntos"
  },
  ordenNiveles: ["usedto", "beusedto", "getusedto", "mezcla"],
  chuleta: [
    {
      titulo: "used to (hábitos y estados pasados)",
      formula: "Sujeto + used to + infinitivo",
      nota: "Sirve tanto para acciones repetidas como para estados (have, own, be, live) que ya terminaron. En presente no existe 'I use to' para hábitos actuales."
    },
    {
      titulo: "Negativa y pregunta con used to",
      formula: "didn't use to + inf. · Did + sujeto + use to + inf.?",
      nota: "Como 'did' ya marca el pasado, 'use to' pierde la -d final. Nunca escribas 'didn't used to' ni 'Did you used to?'."
    },
    {
      titulo: "would frente a used to",
      formula: "Sujeto + would + infinitivo (solo acciones)",
      nota: "Equivale a 'used to' con rutinas dinámicas del pasado (gather, cook, walk), pero falla con verbos de estado como be, have, own o know."
    },
    {
      titulo: "be used to (estar acostumbrado)",
      formula: "Sujeto + be (en cualquier tiempo) + used to + -ing / sustantivo",
      nota: "Aquí 'to' es preposición: exige gerundio (-ing) o sustantivo, nunca infinitivo. Cambia 'be' según el tiempo (am, was, won't be)."
    },
    {
      titulo: "get used to vs. pasiva con be used to",
      formula: "get used to + -ing (proceso) · be used to + inf. (propósito)",
      nota: "'I'm getting used to waking up early' expresa adaptación. 'This knife is used to cut bread' es voz pasiva ('se usa para'), no costumbre."
    }
  ],
  items: [
    {
      id: "pu-01",
      nivel: "usedto",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Platicas con un colega sobre la casa de tus abuelos en Puebla y sus costumbres de fin de semana.",
      enunciado: "Escribe dos oraciones seguidas sobre la casa de un familiar: la primera con \"used to\" y un verbo de estado (have, own o be); la segunda con \"would\" sobre una rutina de los domingos.",
      objetivo: [
        "used to + verbo de estado (have / own / be)",
        "would + verbo de acción repetida"
      ],
      modelos: [
        "My grandparents used to have a sprawling courtyard in Puebla. Every Sunday afternoon, we would gather under the fig tree for hours.",
        "The street used to be completely unpaved back then. Whenever it rained heavily, my cousins and I would wade through the puddles."
      ],
      explicacion: "Esta tarea caza el error clásico de usar 'would' con verbos de estado como 'have', 'own' o 'be' (*'would own a house'* es agramatical). 'Used to' cubre tanto estados como acciones, mientras que 'would' solo admite hábitos dinámicos en un marco temporal pasado claro."
    },
    {
      id: "pu-02",
      nivel: "usedto",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Entrevistas a una compañera nueva de la oficina sobre su etapa universitaria antes de mudarse a la ciudad.",
      enunciado: "Escribe una pregunta en pasado con \"Did ... use to ...?\" sobre un hábito universitario, seguida de una respuesta negativa con \"didn't use to\" que corrija esa suposición.",
      objetivo: [
        "Did + sujeto + use to (sin -d)",
        "didn't use to + infinitivo (sin -d)"
      ],
      modelos: [
        "Did you use to pull all-nighters before finals? Actually, I didn't use to study late because my mornings were much more productive.",
        "Did your department use to hold weekly seminars? No, they didn't use to schedule anything formal until our coordinator took over."
      ],
      explicacion: "Al entrar el auxiliar 'did' o 'didn't', el verbo principal vuelve a su forma base: 'use to', sin la '-d' final. Escribir *'Did you used to'* o *'didn't used to'* duplica la marca de pasado y sigue siendo uno de los fallos más frecuentes en nivel intermedio-alto."
    },
    {
      id: "pu-03",
      nivel: "usedto",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Revisas el borrador de tu perfil profesional en inglés y notas un verbo de estado usado erróneamente con \"would\".",
      enunciado: "Reescribe esta idea corrigiendo el error: usa \"used to\" para el estado pasado y \"would\" solo para la acción repetida: \"In my first job, I would be terrified of client calls, so I rehearsed every script twice.\"",
      objetivo: [
        "used to + be/have (estado pasado)",
        "would + verbo de acción repetida"
      ],
      modelos: [
        "In my first job, I used to be terrified of client calls, so I would rehearse every single script twice beforehand.",
        "When I started out, I used to have constant stage fright on calls, so I would script every answer in advance."
      ],
      explicacion: "Un estado emocional o continuo como 'be terrified' o 'have stage fright' no describe una acción que se repite por episodios, así que 'would' falla ahí. Reservar 'used to' para el estado y 'would' para el hábito de ensayar vuelve natural toda la oración."
    },
    {
      id: "pu-04",
      nivel: "beusedto",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Le cuentas a un amigo por qué el horario exigente de la maestría no te tomó por sorpresa.",
      enunciado: "Escribe una oración sobre algo a lo que ya estabas acostumbrado en el pasado usando \"was/were used to\" seguido de un verbo en \"-ing\", e incluye la ventaja que te dio.",
      objetivo: [
        "was/were used to + -ing",
        "verbo en gerundio tras 'to'"
      ],
      modelos: [
        "I was already used to commuting two hours through Mexico City traffic, so the early seminar never bothered me.",
        "Because we were used to juggling tight lab deadlines, the workload during the first semester felt completely manageable."
      ],
      explicacion: "El tropiezo habitual es poner un infinitivo tras 'to' (*'was used to commute'*), por inercia del 'used to' pasado. Aquí 'used' actúa como adjetivo y 'to' es preposición, por lo que exige gerundio (-ing) y permite conjugar 'be' en pasado."
    },
    {
      id: "pu-05",
      nivel: "beusedto",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Un compañero de trabajo de Guadalajara se mudará seis meses a Monterrey por un proyecto.",
      enunciado: "Escribe una oración con \"be used to + sustantivo\" (sin verbo en \"-ing\") en presente negativo o futuro sobre un aspecto del entorno al que todavía no se acostumbra.",
      objetivo: [
        "isn't/aren't used to o won't be used to",
        "sustantivo o grupo nominal tras 'to'"
      ],
      modelos: [
        "He isn't used to Monterrey's dry summer heat yet, so those afternoon site visits are going to drain him.",
        "Even after a few weeks, she won't be used to the sudden shift in office hierarchy at headquarters."
      ],
      explicacion: "Muchos hablantes asocian 'be used to' únicamente con verbos en '-ing', cuando también funciona directo con sustantivos o frases nominales. Además, conjugar 'be' en negativo presente ('isn't used to') o futuro ('won't be used to') te deja expresar falta de costumbre sin cambiar la estructura."
    },
    {
      id: "pu-06",
      nivel: "getusedto",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Llevas tres semanas trabajando en un esquema remoto con un equipo en otro huso horario.",
      enunciado: "Describe una rutina laboral a la que todavía te estás adaptando usando \"get used to\" en presente continuo (\"am/is/are getting used to\") seguido de un verbo en \"-ing\".",
      objetivo: [
        "am/is/are (still) getting used to",
        "verbo en -ing tras 'to'"
      ],
      modelos: [
        "I'm still getting used to wrapping up my daily stand-up before seven in the morning without enough coffee.",
        "Our team is gradually getting used to documenting every design decision asynchronously instead of jumping on quick calls."
      ],
      explicacion: "Para mostrar que el proceso de adaptación sigue abierto en este momento se usa el progresivo 'be getting used to + -ing'. Si sueltas el gerundio y dices *'getting used to document'*, rompes la preposición 'to' por calco del infinitivo en español."
    },
    {
      id: "pu-07",
      nivel: "getusedto",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Después de un año estudiando fuera de tu ciudad, reflexionas sobre un reto inicial que ya superaste.",
      enunciado: "Escribe una oración que muestre que la adaptación ya terminó usando \"got used to\" o \"have gotten/got used to\" más \"-ing\", en contraste con lo difícil que fue al inicio.",
      objetivo: [
        "got used to / have got(ten) used to",
        "verbo en -ing (proceso ya cerrado)"
      ],
      modelos: [
        "It felt isolating at first, yet I eventually got used to dining alone after evening lectures without feeling awkward.",
        "Although the rainy winters shocked me initially, I've finally gotten used to cycling to campus in waterproof gear."
      ],
      explicacion: "'Got used to' o 'have gotten used to' marcan una transición ya completada: hubo esfuerzo previo y ahora la costumbre quedó instalada. Si pones 'was used to' en su lugar, pierdes la idea de proceso superado y das a entender que ya venías acostumbrado desde antes."
    },
    {
      id: "pu-08",
      nivel: "mezcla",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "En una cocina profesional o taller técnico, explicas la función de una herramienta y la destreza de quien la opera.",
      enunciado: "Escribe una oración con dos cláusulas: la primera en voz pasiva indicando para qué sirve un objeto (\"is used to + infinitivo\") y la segunda sobre la costumbre del operador (\"is used to + -ing\").",
      objetivo: [
        "is used to + infinitivo (pasiva de propósito)",
        "is used to + -ing (estar acostumbrado)"
      ],
      modelos: [
        "This ceramic knife is used to slice thin sashimi, and the head chef is used to sharpening it daily.",
        "That laser gauge is used to measure microscopic gaps, though our junior technician is already used to calibrating it manually."
      ],
      explicacion: "La misma secuencia 'is used to' cambia por completo según la palabra siguiente: con infinitivo ('is used to slice') es el pasivo del verbo 'use' ('se usa para'), mientras que con '-ing' ('is used to sharpening') significa 'estar acostumbrado'. Mezclarlas con sujeto humano implica decir que la persona es utilizada como herramienta."
    },
    {
      id: "pu-09",
      nivel: "mezcla",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Platicas con tu hermana sobre cómo cambió tu rutina al pasar de estudiante a un puesto de tiempo completo.",
      enunciado: "Construye una oración que contraste un hábito que ya dejaste (\"used to + infinitivo\") con tu adaptación presente (\"am getting used to + -ing\" o \"am used to + -ing\").",
      objetivo: [
        "used to + infinitivo (hábito pasado)",
        "am (getting) used to + -ing (presente)"
      ],
      modelos: [
        "I used to sleep past noon on Saturdays, so I'm still getting used to waking up early for family errands.",
        "We used to rely on last-minute cramming at university, whereas now I'm used to planning every quarterly deliverable ahead."
      ],
      explicacion: "Al combinar ambas formas en una misma frase suele contagiarse el '-ing' a la primera mitad (*'used to sleeping'*) o perderse en la segunda (*'getting used to wake'*). Mantén la frontera clara: verbo base tras 'used to' (pasado) y '-ing' tras 'be/get used to' (costumbre)."
    },
    {
      id: "pu-10",
      nivel: "mezcla",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Le escribes a un amigo para contarle cómo cambió la actitud de tu papá frente al trabajo remoto.",
      enunciado: "Redacta una o dos oraciones que combinen las tres estructuras: algo que tu papá no hacía antes (\"didn't use to\"), cómo se adaptó (\"got used to + -ing\") y a qué ya está acostumbrado hoy (\"is used to + sustantivo o -ing\").",
      objetivo: [
        "didn't use to + infinitivo (sin -d)",
        "got used to + -ing",
        "is used to + sustantivo o -ing"
      ],
      modelos: [
        "My dad didn't use to trust remote meetings, but he gradually got used to sharing screens and is now used to hybrid work.",
        "He didn't use to own a decent webcam. Eventually he got used to presenting online, so he's completely used to virtual briefings now."
      ],
      explicacion: "Esta secuencia pone a prueba las tres trampas juntas: quitar la '-d' tras 'didn't', usar '-ing' tras 'got used to' para el proceso cerrado y sostener el sustantivo o gerundio tras 'is used to'. Si cualquiera de las tres cambia a infinitivo o arrastra '-d' con 'did', la frase delata interferencia del español."
    }
  ]
});
