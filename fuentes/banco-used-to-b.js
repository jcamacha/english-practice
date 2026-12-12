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
      titulo: "used to: estados y rutinas terminadas",
      formula: "Sujeto + used to + infinitivo",
      nota: "Expresa hábitos o estados del pasado (have, own, be, know, live) que ya no existen. No tiene equivalente en presente para hábitos actuales."
    },
    {
      titulo: "did + use to (sin -d final)",
      formula: "Did + sujeto + use to + inf.? · didn't use to + inf.",
      nota: "El auxiliar 'did' absorbe la marca de pasado, así que el verbo regresa a 'use'. Evita calcos como 'didn't used to' o 'Did you used to?'."
    },
    {
      titulo: "would frente a verbos de estado",
      formula: "Sujeto + would + infinitivo (solo acciones dinámicas)",
      nota: "Sirve para evocar rutinas pasadas dentro de un marco temporal ya situado, pero es agramatical con estados continuos como own, know, have o be."
    },
    {
      titulo: "be used to en distintos tiempos",
      formula: "Sujeto + be (was / has been / will be) + used to + -ing / sustantivo",
      nota: "Indica familiaridad ya adquirida. Como 'to' es preposición, exige gerundio (-ing) o frase nominal, y permite conjugar 'be' en cualquier tiempo o con modales."
    },
    {
      titulo: "get used to vs. pasiva homónima",
      formula: "get used to + -ing (adaptación) · be used to + inf. (uso pasivo)",
      nota: "'Is getting used to' muestra un cambio en curso y 'got used to' un proceso cerrado. En cambio, 'is used to cut' significa 'se utiliza para cortar'."
    }
  ],
  items: [
    {
      id: "pu2-01",
      nivel: "usedto",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Conversas con un conocido sobre un negocio tradicional de tu colonia que cerró hace años.",
      enunciado: "Redacta dos oraciones seguidas sobre un lugar de tu ciudad que ya desapareció: usa \"used to\" con un verbo de estado (be, have u own) para describir cómo era, y \"would\" para relatar una rutina habitual que ocurría ahí.",
      objetivo: [
        "used to + verbo de estado (be / have / own)",
        "would + verbo de acción repetida"
      ],
      modelos: [
        "That corner bookstore used to own rare architecture editions, and every Friday evening local poets would debate recent essays inside.",
        "The old municipal market used to be dimly lit at dawn, yet vendors would always greet regulars with fresh tamales."
      ],
      explicacion: "Esta tarea separa los estados pasados de las acciones repetidas: 'would' no puede reemplazar a 'used to' con verbos como 'own' o 'be'. En cambio, una vez fijado el escenario pasado, 'would' funciona con naturalidad para describir escenas recurrentes."
    },
    {
      id: "pu2-02",
      nivel: "usedto",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Hablas con una auditora veterana sobre cómo trabajaba su área antes de que digitalizaran los archivos.",
      enunciado: "Formula una pregunta en pasado con \"Did ... use to ...?\" sobre un procedimiento antiguo y respóndela enseguida en negativo con \"didn't use to\", cuidando la ortografía de \"use\".",
      objetivo: [
        "Did + sujeto + use to (sin -d)",
        "didn't use to + infinitivo (sin -d)"
      ],
      modelos: [
        "Did auditors use to verify every invoice by hand? Actually, they didn't use to cross-check international receipts until the software upgrade.",
        "Did your faculty use to require printed theses? No, they didn't use to enforce binding rules before the archive mandate."
      ],
      explicacion: "Al introducir 'did' o 'didn't', la marca de pasado recae en el auxiliar y obliga a escribir 'use to' sin la '-d' final. Duplicarla en *'Did auditors used to'* o *'didn't used to'* es un error ortográfico y morfológico frecuente al escribir rápido."
    },
    {
      id: "pu2-03",
      nivel: "usedto",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Editas las memorias de tu residencia hospitalaria en Mérida y detectas un verbo de estado mal combinado con \"would\".",
      enunciado: "Reescribe esta oración corrigiendo el verbo de estado con \"used to\" y expresando la rutina nocturna con \"would\": \"During my residency in Mérida, I would know every night-shift nurse by name, and I checked the ward charts before midnight.\"",
      objetivo: [
        "used to + know / be familiar with (estado pasado)",
        "would + verbo de acción repetida"
      ],
      modelos: [
        "During my residency in Mérida, I used to know every night-shift nurse by name, and I would review ward charts before midnight.",
        "During my Mérida residency, I used to be familiar with every night nurse, and I would inspect the ward charts nightly."
      ],
      explicacion: "Saber o conocer a alguien ('know', 'be familiar with') es un estado continuo, no un episodio que se repite por turnos, por lo que 'would' falla ahí. Reservar 'used to' para ese vínculo estable y pasar la revisión nocturna a 'would' devuelve precisión al relato."
    },
    {
      id: "pu2-04",
      nivel: "beusedto",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Evalúas con tu jefe por qué a un equipo joven le costó trabajo enfrentar una junta exigente con el consejo.",
      enunciado: "Redacta una oración sobre un hábito laboral usando \"be used to\" en pasado negativo (\"wasn't/weren't used to\") o con verbo modal (\"must be used to\" / \"won't be used to\"), seguido de un verbo en \"-ing\".",
      objetivo: [
        "be used to conjugado en otro tiempo o con modal",
        "verbo en -ing tras 'to'"
      ],
      modelos: [
        "Our analysts weren't used to defending quarterly forecasts under strict questioning, so the board rehearsal felt quite tense.",
        "After three intense quarters in Tokyo, the new director must be used to fielding blunt questions during budget reviews."
      ],
      explicacion: "Aquí 'be' se conjuga libremente ('weren't', 'must be') mientras el bloque 'used to' permanece fijo y exige gerundio. El tropiezo clásico es volver al infinitivo (*'weren't used to defend'*) por confundir esta preposición con el marcador 'to'."
    },
    {
      id: "pu2-05",
      nivel: "beusedto",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Describes la templanza de alguien que lleva años ejerciendo un oficio de alta presión.",
      enunciado: "Escribe una oración con \"be used to\" en presente simple o presente perfecto (\"is/are used to\" o \"has/have been used to\") seguido únicamente de un grupo nominal, sin verbo en \"-ing\".",
      objetivo: [
        "is/are used to o has/have been used to",
        "sustantivo o grupo nominal tras 'to'"
      ],
      modelos: [
        "Having covered border politics for a decade, the correspondent is used to sudden schedule changes and terse press briefings.",
        "Emergency physicians have long been used to unpredictable overnight shifts, which helps them stay composed during major crises."
      ],
      explicacion: "Muchos estudiantes creen que 'be used to' siempre pide gerundio, cuando acepta directamente cualquier sustantivo o frase nominal compleja. Conjugarlo en presente perfecto ('have long been used to') subraya además una experiencia acumulada hasta hoy."
    },
    {
      id: "pu2-06",
      nivel: "getusedto",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Apenas llevas un mes en un nuevo departamento donde el ritmo de revisión y redacción es distinto al anterior.",
      enunciado: "Escribe una oración sobre una práctica reciente a la que tú o tu equipo están en pleno proceso de adaptarse, usando \"getting used to\" seguido de un verbo en \"-ing\" y una señal de proceso en curso.",
      objetivo: [
        "getting used to (proceso todavía abierto)",
        "verbo en -ing tras 'to'"
      ],
      modelos: [
        "The editorial interns are slowly getting used to fact-checking complex legal footnotes before any article goes to press.",
        "I'm having trouble getting used to drafting concise executive memos in English without sounding overly formal."
      ],
      explicacion: "Las formas progresivas ('are slowly getting used to', 'having trouble getting used to') muestran que la transición sigue abierta en el presente. Si omites el gerundio y escribes *'getting used to draft'*, rompes la regla preposicional de 'to'."
    },
    {
      id: "pu2-07",
      nivel: "getusedto",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Recuerdas un proyecto técnico exigente en otra ciudad o turno laboral cuya adaptación ya quedó en el pasado.",
      enunciado: "Redacta una oración sobre una condición difícil que ya superaste o no lograste asimilar, combinando \"got used to\" (o \"managed to get used to\" / \"never got used to\") más un verbo en \"-ing\".",
      objetivo: [
        "got used to / managed to get used to / never got used to",
        "verbo en -ing (proceso cerrado en pasado)"
      ],
      modelos: [
        "During the offshore audit, our engineers eventually got used to wearing heavy thermal gear despite the cramped cabins.",
        "She managed to get used to rotating night shifts at the plant, though she never got used to skipping family dinners."
      ],
      explicacion: "'Got used to' presenta el proceso de adaptación como algo concluido en el pasado, ya sea con éxito o sin él. Usar en su lugar 'was used to' borraría la idea de transición y daría a entender que el hábito existía desde el principio."
    },
    {
      id: "pu2-08",
      nivel: "mezcla",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Explicas a un visitante en un laboratorio de restauración o análisis de datos cómo opera una herramienta y qué domina su responsable.",
      enunciado: "Escribe una oración con dos cláusulas y sujetos distintos: la primera con un objeto o sistema en voz pasiva (\"is used to + infinitivo\") para indicar su función, y la segunda con una persona acostumbrada a su labor (\"is used to + -ing\").",
      objetivo: [
        "is used to + infinitivo (pasiva de propósito)",
        "is used to + -ing (costumbre de la persona)"
      ],
      modelos: [
        "This infrared scanner is used to detect hidden brushstrokes, and the lead conservator is used to interpreting faint pigment layers.",
        "An automated script is used to flag suspicious transfers, yet our compliance officer is used to auditing edge cases manually."
      ],
      explicacion: "Con un objeto inanimado y un infinitivo ('is used to detect'), 'used' es el participio pasivo del verbo 'use' y expresa finalidad. Con una persona y '-ing' ('is used to interpreting'), significa estar acostumbrado; intercambiarlos sugiere que alguien usa al especialista como instrumento."
    },
    {
      id: "pu2-09",
      nivel: "mezcla",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Revisas un correo donde alguien se queja del ruido tras mudarse al centro y mezcló las tres estructuras por interferencia del español.",
      enunciado: "Corrige los tres errores de esta frase manteniendo su sentido original: \"Before relocating downtown, I used to living on a quiet street, so I still didn't use to sirens and haven't gotten used to sleep lightly.\"",
      objetivo: [
        "used to + infinitivo (estado pasado)",
        "am/is not used to + sustantivo",
        "haven't gotten used to + -ing"
      ],
      modelos: [
        "Before relocating downtown, I used to live on a quiet street, so I'm still not used to sirens or sleeping lightly.",
        "I used to have a peaceful suburban flat, so I'm not used to constant sirens and haven't gotten used to sleeping lightly."
      ],
      explicacion: "Esta corrección caza tres fallos en cadena: el gerundio indebido tras el 'used to' pasado (*'used to living'*), el uso de *'didn't use to'* en lugar de 'am not used to' para una falta de costumbre actual, y el infinitivo tras 'gotten used to'."
    },
    {
      id: "pu2-10",
      nivel: "mezcla",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Le explicas a tu tutor de posgrado en el extranjero cómo contrasta tu adaptación a los seminarios con la soltura de tus compañeros locales.",
      enunciado: "Redacta una o dos oraciones que integren tres elementos: algo que antes no hacías (\"didn't use to + infinitivo\"), algo a lo que te estás adaptando ahora (\"am getting used to + -ing\") y algo a lo que otros ya están acostumbrados (\"are used to + sustantivo o -ing\").",
      objetivo: [
        "didn't use to + infinitivo (sin -d)",
        "am getting used to + -ing",
        "are used to + sustantivo o -ing"
      ],
      modelos: [
        "We didn't use to debate readings openly, so I'm still getting used to interrupting politely while local peers are used to sharp exchanges.",
        "Back home, I didn't use to challenge professors; now I'm getting used to defending bold theses, whereas classmates are used to constant pushback."
      ],
      explicacion: "Reunir las tres estructuras en una sola idea obliga a vigilar la morfología de cada 'to' sin contaminar las cláusulas vecinas. Mantén el infinitivo limpio tras 'didn't use to' y reserva el gerundio o el sustantivo para 'getting used to' y 'are used to'."
    }
  ]
});
