window.BANCO_PRODUCCION = window.BANCO_PRODUCCION || [];

window.BANCO_PRODUCCION.push({
  tema: "subject-verb",
  titulo: "Subject-verb agreement: concordancia",
  corto: "subject-verb",
  rotuloNiveles: "Tipo de trampa",
  niveles: {
    intercalado: "Intercaladas",
    conjuncion: "and / or / nor",
    cuantificador: "Cuantificadores",
    colectivo: "Colectivos y falsos plurales",
    relativo: "Relativos e inversión",
    trampas: "Todo junto"
  },
  ordenNiveles: [
    "intercalado",
    "conjuncion",
    "cuantificador",
    "colectivo",
    "relativo",
    "trampas"
  ],
  chuleta: [
    {
      titulo: "Sujetos intercalados",
      formula: "[Sujeto singular] + of / with / as well as + [plural] → verbo singular",
      nota: "El verbo concuerda con el núcleo del sujeto, nunca con el sustantivo plural que viene en medio. Incisos con as well as, along with o together with no suman sujetos: The box of chocolates is empty. The director, along with her assistants, arrives at nine."
    },
    {
      titulo: "Conjunciones: and, or, nor",
      formula: "A and B → plural · neither A nor B / not only A but also B → manda B (el más cercano)",
      nota: "Con and casi siempre va plural (salvo unidades fijas como bread and butter). Con or, nor, either…or, neither…nor y not only…but also, el verbo concuerda con el sujeto más cercano al verbo: Neither the report nor the slides are ready."
    },
    {
      titulo: "Cuantificadores trampa",
      formula: "a number of + plural → plural · the number of / each of / many a → singular",
      nota: "A number of equivale a 'varios' (verbo plural); the number of habla de 'la cifra' (verbo singular). Each of + plural y every + singular siempre llevan verbo singular. Many a + sustantivo singular también exige verbo singular."
    },
    {
      titulo: "Colectivos y falsos plurales",
      formula: "the police → plural · the news / physics / the US / 20 miles → singular",
      nota: "The police y people siempre van en plural (The police are investigating). En cambio, incontables en -s (the news, physics, economics), países en plural (the United States) y cantidades vistas como bloque (twenty miles, ten dollars) van en singular."
    },
    {
      titulo: "Relativos e inversión (there)",
      formula: "one of those who + plural · the only one who + singular · there is/are + sujeto real",
      nota: "En one of those people who refuse, el relativo refiere a people (plural). En the only one of those people who has, refiere a the only one (singular). Con there is/are, busca el sujeto después del verbo o el primero si hay una lista mixta."
    }
  ],
  items: [
    {
      id: "sv-01",
      nivel: "intercalado",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Estás revisando una entrega en tu oficina y notas que falta información o que un paquete pertenece a alguien específico.",
      enunciado: "Escribe una oración en presente simple cuyo sujeto principal sea singular, pero vaya separado del verbo por un complemento con 'of' y un sustantivo en plural (como 'the box of chocolates' o 'the folder of contracts').",
      objetivo: [
        "Sujeto singular + 'of' + sustantivo plural",
        "Verbo en presente simple en 3.ª persona del singular (-s / is / has)"
      ],
      modelos: [
        "The box of handmade chocolates on the reception desk belongs to the new client from Guadalajara.",
        "A complete folder of signed contracts from last quarter is still sitting inside the director's locked cabinet."
      ],
      explicacion: "Esta tarea caza el error de concordar el verbo con el sustantivo plural más cercano ('chocolates' o 'contracts') en lugar del núcleo del sujeto ('box' o 'folder'). En inglés, lo que va después de 'of' modifica al sujeto pero no cambia su número."
    },
    {
      id: "sv-02",
      nivel: "conjuncion",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Organizas una reunión familiar o laboral y todavía no queda claro quién recibió o confirmó los detalles.",
      enunciado: "Escribe una oración usando 'neither…nor' donde el primer sujeto sea singular y el segundo sea plural, conjugando el verbo según el sujeto más cercano.",
      objetivo: [
        "Estructura 'neither [singular] nor [plural]'",
        "Verbo en plural concordando con el segundo sujeto"
      ],
      modelos: [
        "Neither my older brother nor my cousins know which restaurant near Reforma takes group reservations on Fridays.",
        "Neither the project manager nor the external consultants have received the updated budget for next semester."
      ],
      explicacion: "Con 'neither…nor', mucha gente pone el verbo siempre en singular por la idea de 'ninguno', o siempre en plural porque hay dos elementos. La regla real es de proximidad: manda el sujeto que queda pegado al verbo ('cousins' o 'consultants')."
    },
    {
      id: "sv-03",
      nivel: "conjuncion",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Redactas un aviso formal en la universidad para indicar quiénes deben revisar y firmar el control del laboratorio.",
      enunciado: "Une estas dos ideas con 'not only…but also' en una sola oración en presente: 'The lab assistants sign the logbook' y 'the coordinator signs it too', dejando el sujeto singular junto al verbo.",
      objetivo: [
        "Estructura 'not only [plural] but also [singular]'",
        "Verbo en 3.ª persona del singular concordando con el sujeto más cercano"
      ],
      modelos: [
        "Not only the lab assistants but also the coordinator signs the safety logbook before unlocking the equipment.",
        "Not only the graduate students but also the lead professor reviews every chemical request before Friday."
      ],
      explicacion: "Al ver dos sujetos unidos por 'not only…but also', es fácil caer en la tentación de sumarlos y usar verbo en plural. Igual que con 'neither…nor', el verbo concuerda únicamente con el elemento más próximo, que aquí es singular."
    },
    {
      id: "sv-04",
      nivel: "cuantificador",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Analizas datos de movilidad en tu ciudad para un informe sobre transporte público y uso de bicicleta.",
      enunciado: "Escribe una oración con dos cláusulas contrastantes usando 'a number of' en una y 'the number of' en la otra, cuidando el contraste plural frente a singular en el verbo.",
      objetivo: [
        "'a number of' + sustantivo plural + verbo en plural",
        "'the number of' + sustantivo plural + verbo en singular"
      ],
      modelos: [
        "A number of commuters cycle to work now, even though the number of bike lanes remains insufficient.",
        "While the number of daily metro delays is rising, a number of residents still prefer avoiding traffic."
      ],
      explicacion: "El truco está en el artículo inicial: 'a number of' significa 'varios' y pide verbo en plural, mientras que 'the number of' se refiere a una cifra exacta y exige singular. Si traduces palabra por palabra, confundes ambos casos."
    },
    {
      id: "sv-05",
      nivel: "cuantificador",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Explicas los requisitos de titulación o evaluación en un seminario de posgrado donde cada estudiante entrega su propio proyecto.",
      enunciado: "Escribe una oración en presente que empiece con 'Each of' seguido de un sustantivo en plural, asegurando que el verbo principal vaya en singular.",
      objetivo: [
        "'Each of' + determinante + sustantivo plural",
        "Verbo principal en 3.ª persona del singular (is / has / -s)"
      ],
      modelos: [
        "Each of the enrolled participants has to submit an annotated bibliography before the final seminar begins.",
        "Each of those research proposals requires formal approval from the ethics committee prior to data collection."
      ],
      explicacion: "En español decimos 'cada uno de los participantes tiene', pero al pasar al inglés el plural 'participants' o 'proposals' suele arrastrar el verbo a 'have' o 'require'. Recuerda que el núcleo real de 'each of…' sigue siendo 'each', siempre singular."
    },
    {
      id: "sv-06",
      nivel: "colectivo",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Comentas con un compañero de trabajo lo que escuchaste en el noticiero de la mañana sobre un cierre vial en la ciudad.",
      enunciado: "Escribe una oración que incluya 'the news' con verbo en singular y 'the police' con verbo en plural, ambos en presente o presente perfecto.",
      objetivo: [
        "'the news' + verbo en singular (is / sounds / has)",
        "'the police' + verbo en plural (are / have)"
      ],
      modelos: [
        "Although the news is discouraging this morning, the police are already redirecting traffic around the flooded avenue.",
        "The news about the downtown closure sounds alarming, yet the police have reopened two main lanes already."
      ],
      explicacion: "Aquí chocan dos falsos amigos del número: 'the news' parece plural por la '-s', pero es incontable y siempre va en singular. En cambio, 'the police' no lleva '-s' y en español suena singular ('la policía'), pero en inglés es siempre plural."
    },
    {
      id: "sv-07",
      nivel: "colectivo",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Platicas con tu familia sobre cómo cambian los traslados y la infraestructura cuando alguien se muda a Estados Unidos.",
      enunciado: "Escribe una sola oración que combine 'the United States' con verbo en singular y una medida de distancia como 'twenty miles' también con verbo en singular.",
      objetivo: [
        "'the United States' + verbo en singular (has / is / -s)",
        "Distancia o medida plural como bloque (ej. 'twenty miles') + verbo en singular"
      ],
      modelos: [
        "Even though the United States has vast highway networks, twenty miles still feels long during rush hour.",
        "Because the United States relies heavily on private cars, twenty miles is considered a routine daily commute."
      ],
      explicacion: "Los nombres de países en plural como 'the United States' o 'the Philippines' funcionan como una entidad única y llevan verbo singular. Lo mismo pasa con distancias, sumas de dinero o periodos de tiempo cuando se entienden como un bloque."
    },
    {
      id: "sv-08",
      nivel: "relativo",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Hablas con una amiga sobre cómo distintos compañeros de oficina reaccionan cuando hay imprevistos en un proyecto.",
      enunciado: "Escribe una oración que contraste la estructura 'one of those… who' con verbo en plural frente a 'the only one… who' con verbo en singular.",
      objetivo: [
        "'one of those [plural] who' + verbo en plural",
        "'the only one [of…] who' + verbo en singular"
      ],
      modelos: [
        "Elena is one of those managers who refuse to panic, and the only one who has backup plans.",
        "Daniel is one of those analysts who question every assumption, yet the only one who spots silent errors."
      ],
      explicacion: "En 'one of those managers who refuse', la cláusula relativa describe a todo el grupo ('those managers'), por eso el verbo va en plural. Al añadir 'the only', el foco cambia a una sola persona ('the only one'), y el verbo pasa a singular."
    },
    {
      id: "sv-09",
      nivel: "relativo",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Preparas un inventario rápido antes de una auditoría y necesitas detallar qué documentos hay en la sala de juntas.",
      enunciado: "Transforma esta idea usando inversión con 'there' en dos cláusulas: 'A sealed envelope and three signed invoices are on the table.' Empieza una cláusula con 'There is' (poniendo el sobre primero) y usa 'there are' en la otra para un sustantivo plural.",
      objetivo: [
        "'There is' seguido de sujeto singular (+ 'and' + plural)",
        "'there are' seguido de sujeto plural (sin contraer en 'there's')"
      ],
      modelos: [
        "There is a sealed envelope and three signed invoices on the table, though there are no receipts yet.",
        "There are three signed invoices on the table, while there is a sealed envelope inside the top drawer."
      ],
      explicacion: "Con 'there is/are', el verbo mira hacia adelante para concordar con el sujeto real, nunca con 'there'. Si hay una lista mixta, en inglés cuidado concuerda con el primer elemento ('There is a sealed envelope and…'), y en registro C1 evita 'there's' ante plurales."
    },
    {
      id: "sv-10",
      nivel: "trampas",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Conversas con un profesor de preparatoria sobre los prejuicios que tienen muchos alumnos de nuevo ingreso frente a materias científicas.",
      enunciado: "Escribe una oración en presente que combine 'many a' (seguido de sustantivo singular), un inciso con 'along with' o 'as well as' en plural, y el falso plural 'physics' con su verbo en singular.",
      objetivo: [
        "'Many a' + sustantivo singular + verbo en singular",
        "Inciso con 'along with' o 'as well as' + plural que no altera el verbo",
        "'physics' + verbo en singular"
      ],
      modelos: [
        "Many a first-year student, along with anxious parents, assumes physics is just about memorizing abstract formulas.",
        "Many an incoming freshman, as well as several tutors, thinks physics requires far more calculus than expected."
      ],
      explicacion: "Aquí se juntan tres trampas clásicas. 'Many a' exige sustantivo y verbo en singular aunque signifique 'muchos', y el inciso con 'along with' o 'as well as' tampoco vuelve plural al sujeto. Además, disciplinas terminadas en '-ics' como 'physics' o 'economics' siempre llevan verbo en singular."
    }
  ]
});
