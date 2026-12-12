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
      titulo: "Adjetivo vs. adverbio (-ly)",
      formula: "Adjetivo + sustantivo | Verbo / Adjetivo / Adverbio ← Adverbio (-ly)",
      nota: "El adjetivo califica cosas o personas ('a clear answer'); el adverbio modifica acciones, adjetivos u otros adverbios ('extremely well', nunca 'extreme well')."
    },
    {
      titulo: "Verbos de los sentidos",
      formula: "look / smell / taste / sound / feel + ADJETIVO (sin -ly)",
      nota: "Cuando expresan cómo se percibe algo, funcionan como 'be' y piden adjetivo ('tastes bad', 'smells wonderful'). Solo llevan adverbio si describen una acción física ('he smelled it carefully')."
    },
    {
      titulo: "Participios en -ing y -ed",
      formula: "Causa o rasgo: -ing (boring) | Emoción que sientes: -ed (bored)",
      nota: "Si algo provoca el efecto, termina en '-ing' ('a confusing rule'); si una persona experimenta ese estado, termina en '-ed' ('I felt confused')."
    },
    {
      titulo: "Familias léxicas frecuentes",
      formula: "success / successful / succeed | decide / decision | rely on / reliable | contradict / contradictory",
      nota: "Verifica qué hueco sintáctico llenas antes de elegir la forma. Cuida las preposiciones ('rely on', pero 'contradict' directo sin 'to' ni 'with') y colocaciones fijas ('make a decision')."
    },
    {
      titulo: "Trampas engañosas en -ly",
      formula: "hard ≠ hardly | late ≠ lately | near ≠ nearly | high ≠ highly | friendly → in a friendly way",
      nota: "En los cuatro primeros pares, añadir '-ly' cambia el significado por completo ('hardly' = casi no; 'nearly' = casi). Con adjetivos acabados en '-ly' ('friendly', 'lovely'), usa 'in a ... way/manner' en vez de '-lily'."
    }
  ],
  items: [
    {
      id: "pw-01",
      nivel: "wf-adv",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Evalúas en una junta trimestral la presentación que dio un practicante frente a clientes exigentes en Monterrey.",
      enunciado: "Escribe una oración describiendo su desempeño usando un adverbio terminado en '-ly' para intensificar otro adverbio (por ejemplo, 'extremely well' o 'remarkably well') y un adjetivo modificando a un sustantivo.",
      objetivo: [
        "Adverbio en '-ly' + adverbio ('extremely well' / 'remarkably well')",
        "Adjetivo + sustantivo (sin confundir 'good' con 'well')"
      ],
      modelos: [
        "The intern handled the client's tough objections extremely well and delivered a clear financial breakdown at the end.",
        "Even under heavy pressure, Sofia explained our new pricing policy remarkably well during a surprisingly tense quarterly review."
      ],
      explicacion: "Caza dos errores habituales del español: pegar un adjetivo crudo antes de un adverbio ('extreme well') y usar 'good' para calificar una acción en vez de 'well'. Si modificas un verbo, un adjetivo o un adverbio, necesitas la forma adverbial; el adjetivo solo describe sustantivos."
    },
    {
      id: "pw-02",
      nivel: "wf-adv",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Preparas la cena en casa y revisas los ingredientes que quedaron guardados en el refrigerador desde el martes.",
      enunciado: "Escribe una oración con dos verbos de percepción sensorial ('taste', 'smell', 'look', 'sound' o 'feel'), ambos seguidos directamente de un adjetivo sin '-ly' para describir qué percibes.",
      objetivo: [
        "Dos verbos sensoriales ('look', 'smell', 'taste', 'sound' o 'feel')",
        "Adjetivo directo tras cada verbo sensorial (sin '-ly')"
      ],
      modelos: [
        "This leftover salsa still looks bright, but it smells strange and tastes awful after three days in the fridge.",
        "The fresh coffee smells wonderful from the kitchen, even though this old oat milk tastes sour in my mug."
      ],
      explicacion: "Atrapa el impulso de traducir 'huele maravillosamente' o 'sabe mal' poniendo un adverbio en '-ly' ('smells wonderfully', 'tastes badly'). En inglés, los verbos de los sentidos enlazan el sujeto con una cualidad percibida igual que 'be', así que exigen adjetivo."
    },
    {
      id: "pw-03",
      nivel: "wf-adv",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Saliste de un curso en línea de tres horas sobre facturación que resultó pesado y mal organizado.",
      enunciado: "Escribe una oración que contraste la causa y la reacción usando un adjetivo en '-ing' para describir el material o la sesión, y su par en '-ed' para describir cómo se sintió la gente.",
      objetivo: [
        "Adjetivo en '-ing' describiendo la causa ('boring', 'confusing', etc.)",
        "Adjetivo en '-ed' describiendo el estado de alguien ('bored', 'confused', etc.)"
      ],
      modelos: [
        "The three-hour tax seminar was so boring and disorganized that half of my team felt completely bored before the break.",
        "Our new onboarding manual turned out to be deeply confusing, so even experienced analysts felt confused about the reimbursement rules."
      ],
      explicacion: "Evita la confusión clásica de decir 'I am boring' cuando quieres expresar aburrimiento o 'the class was bored'. La terminación '-ing' señala qué provoca la sensación, mientras '-ed' describe a quien la experimenta por dentro."
    },
    {
      id: "pw-04",
      nivel: "wf-noun",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Celebras con tu socio que lograron abrir por fin su estudio de diseño independiente en Guadalajara.",
      enunciado: "Escribe una oración sobre un logro profesional o académico donde aparezcan el sustantivo 'success' (tras artículo o adjetivo) y el adjetivo 'successful' modificando a otro sustantivo.",
      objetivo: [
        "Sustantivo 'success' en posición nominal ('a major success')",
        "Adjetivo 'successful' delante de un sustantivo ('a successful agency')"
      ],
      modelos: [
        "Launching our Guadalajara studio was a major success, though turning it into a successful agency takes patience.",
        "After months of testing, the campaign achieved genuine success and gave our small team a successful quarterly close."
      ],
      explicacion: "Caza el cruce frecuente entre decir 'it was very success' (usando el sustantivo como si fuera adjetivo) o dejar 'successful' sin sustantivo al cual apoyar. 'Success' nombra el resultado logrado, mientras 'successful' funciona siempre como adjetivo calificativo."
    },
    {
      id: "pw-05",
      nivel: "wf-noun",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Platicas con tu familia sobre mudarte a otra ciudad por una oferta laboral y el peso de elegir a tiempo.",
      enunciado: "Escribe una oración que combine el verbo 'decide' (conjugado o en infinitivo) con el sustantivo 'decision' en una colocación natural como 'make a decision'.",
      objetivo: [
        "Verbo 'decide' funcionando como acción principal o infinitivo",
        "Sustantivo 'decision' tras determinante o adjetivo"
      ],
      modelos: [
        "Before I decide whether to accept the Monterrey offer, I need to talk through this decision with my family.",
        "We still have to decide on our moving date, because making a rushed decision could cost us the apartment deposit."
      ],
      explicacion: "Aunque en español suenan casi igual, cambiar el final altera la categoría gramatical y el verbo con el que combinan. 'Decide' pide sujeto y complemento verbal o preposición ('decide on'), mientras 'decision' es un sustantivo contable que se toma con 'make', nunca con 'do'."
    },
    {
      id: "pw-06",
      nivel: "wf-noun",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Recomiendas cambiar de proveedor de envíos en tu oficina porque el anterior falló en tres entregas seguidas.",
      enunciado: "Escribe una oración donde uses el adjetivo 'reliable' delante de un sustantivo y el verbo 'rely on' con su preposición obligatoria en la otra cláusula.",
      objetivo: [
        "Adjetivo 'reliable' + sustantivo",
        "Verbo 'rely on' + objeto (sin omitir 'on')"
      ],
      modelos: [
        "We desperately need a reliable courier service in Querétaro because we can no longer rely on late morning pickups.",
        "Hiring a reliable customs broker matters now, since our factory cannot rely on guesswork for urgent cross-border shipments."
      ],
      explicacion: "Evita usar 'rely' como si fuera adjetivo ('is very rely') u olvidar la preposición 'on' tras el verbo por influencia de 'confiar' o 'depender'. Si describes una cualidad constante va 'reliable'; si expresas la acción de depender de alguien o algo, siempre va 'rely on'."
    },
    {
      id: "pw-07",
      nivel: "wf-noun",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Revisas las bases de una beca o un contrato de renta y detectas que dos párrafos dicen cosas opuestas.",
      enunciado: "Escribe una oración denunciando esa incoherencia: usa el verbo 'contradict' seguido directo de su objeto (sin 'with' ni 'to') y el adjetivo 'contradictory' delante de un sustantivo.",
      objetivo: [
        "Verbo 'contradict' transitivo directo (sin 'with' ni 'to')",
        "Adjetivo 'contradictory' + sustantivo"
      ],
      modelos: [
        "The new scholarship guidelines directly contradict last year's handbook, leaving applicants with contradictory instructions about the minimum grade.",
        "Two clauses in the lease contradict each other, so the landlord handed us contradictory rules on pet deposits."
      ],
      explicacion: "Por calco de 'contradecirse con', muchos hablantes meten 'with' o 'to' después de 'contradict', cuando en inglés toma el objeto directo sin preposición ('A contradicts B'). También distingue el adjetivo 'contradictory' del sustantivo 'contradiction'."
    },
    {
      id: "pw-08",
      nivel: "wf-ly",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Le explicas a tu tutor de tesis por qué avanzaste poco esta semana a pesar de haber pasado horas frente a la computadora.",
      enunciado: "Escribe una oración que incluya 'hard' (con sentido de esfuerzo) o 'late' (retraso) junto con 'hardly' (= casi no) y 'lately' (= últimamente) usados con su sentido exacto.",
      objetivo: [
        "Uso preciso de 'hard' o 'late' sin '-ly'",
        "Uso preciso de 'hardly' (= casi no) y 'lately' (= últimamente)"
      ],
      modelos: [
        "Even though I have been working hard lately, the software keeps crashing, so I can hardly finish my draft.",
        "My commute has been exhausting lately; I arrive home late every night and hardly have energy to study English."
      ],
      explicacion: "En estos pares, quitar o añadir '-ly' cambia por completo el significado y no solo la función. 'Work hard' expresa esfuerzo y 'late' marca retraso en la hora; en cambio, 'hardly' significa 'casi no' antes del verbo principal y 'lately' equivale a 'últimamente'."
    },
    {
      id: "pw-09",
      nivel: "wf-ly",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Comentas con una amiga sobre un empleo bien posicionado cerca de Paseo de la Reforma cuyo salario casi se duplica.",
      enunciado: "Escribe una oración que contraste 'near' o 'high' (ubicación o nivel) con 'nearly' (= casi) o 'highly' (= muy / en gran estima).",
      objetivo: [
        "'near' (cercanía física) o 'high' (nivel/rango)",
        "'nearly' (= casi) o 'highly' (grado o valoración, ej. 'highly regarded')"
      ],
      modelos: [
        "My cousin works near Paseo de la Reforma at a highly regarded firm where salaries have nearly doubled recently.",
        "After a nearly endless interview round, she landed a high position at a studio that clients rate highly."
      ],
      explicacion: "Confundir estos pares produce errores obvios, como decir que alguien vive 'nearly the metro' o que una cifra es 'highly'. 'Near' señala proximidad física y 'nearly' significa 'casi'; mientras tanto, 'high' indica altura o rango y 'highly' mide grado de prestigio o recomendación."
    },
    {
      id: "pw-10",
      nivel: "wf-ly",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Cuentas cómo te recibió la nueva vecina o el encargado del edificio el día de tu mudanza bajo la lluvia.",
      enunciado: "Escribe una oración usando el adjetivo 'friendly' o 'lovely' junto a un sustantivo, y expresa cómo actuó esa persona con la perífrasis adverbial correcta ('in a ... way/manner'), sin inventar adverbios en '-lily'.",
      objetivo: [
        "Adjetivo 'friendly' o 'lovely' + sustantivo",
        "Perífrasis 'in a friendly way' / 'in a lovely ... manner'"
      ],
      modelos: [
        "Our new neighbor has a lovely smile, and she greeted me in a friendly way while holding the elevator.",
        "The receptionist gave us a friendly welcome and answered every housing question in a lovely, patient manner before handing over the keys."
      ],
      explicacion: "No toda palabra acabada en '-ly' es adverbio: 'friendly', 'lovely', 'lively' y 'silly' son adjetivos y formas como 'friendlily' o 'lovelily' no se usan en inglés natural. Para describir cómo ocurrió la acción con esos adjetivos, rodéalos con 'in a ... way' o 'in a ... manner'."
    }
  ]
});
