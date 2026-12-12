window.BANCO_PRODUCCION = window.BANCO_PRODUCCION || [];
window.BANCO_PRODUCCION.push({
  tema: "conditionals",
  titulo: "Conditionals: zero, first, second, third, mixed",
  corto: "conditionals",
  rotuloNiveles: "Tipo de condicional",
  niveles: {
    zero: "Zero",
    first: "First",
    second: "Second",
    third: "Third",
    mixed: "Mixed"
  },
  ordenNiveles: ["zero", "first", "second", "third", "mixed"],
  chuleta: [
    {
      titulo: "Zero: verdades e instrucciones",
      formula: "If / Whenever + present, present | If + present, imperative",
      nota: "Úsalo para principios fijos o protocolos operativos. Nunca metas 'will' en reglas generales ni suavices la orden del imperativo poniendo 'you'."
    },
    {
      titulo: "First: futuro real y conectores",
      formula: "If / As long as / Unless + present, will / modal + inf.",
      nota: "Jamás pongas 'will' tras 'if', 'as long as' ni 'unless'. Emplea 'in case' para prevención ('por si') y '; otherwise,' para advertir la alternativa opuesta."
    },
    {
      titulo: "Second: irreal y consejo formal",
      formula: "If + past simple (were), would / could / might + inf.",
      nota: "En registro C1 usa 'were' con 'I/he/she/it' ('If I were you', 'If it weren't...'). Evita meter 'would' dentro de la cláusula con 'if'."
    },
    {
      titulo: "Third: lamento, inversión y 'but for'",
      formula: "Had + sujeto + p.p., would/could have + p.p. | But for + grupo nominal",
      nota: "Al invertir ('Had I known...'), elimina 'if' y usa participio. Con 'But for' solo cabe un sustantivo o grupo nominal, nunca un verbo conjugado."
    },
    {
      titulo: "Mixed: pasado↔presente",
      formula: "Pasado→Presente: If + past perfect, would + inf. | Presente→Pasado: If + past simple, would have + p.p.",
      nota: "Revisa cuándo ocurre el resultado: si sigue vigente hoy, corta el 'have'; si la causa es un rasgo o estado actual y la ocasión ya pasó, combina pasado simple con 'would have'."
    }
  ],
  items: [
    {
      id: "pc2-01",
      nivel: "zero",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Redactas las normas técnicas del laboratorio de química o de la cabina acústica de tu facultad para alumnos de nuevo ingreso.",
      enunciado: "Escribe una regla general de funcionamiento en condicional cero usando 'if' o 'whenever' y presente simple en ambas cláusulas (sin 'will').",
      objetivo: [
        "If / Whenever + present simple",
        "Present simple en la cláusula principal (sin 'will')"
      ],
      modelos: [
        "Whenever the humidity inside the acoustic booth exceeds sixty percent, the dehumidifier triggers automatically before recordings lose clarity.",
        "If researchers leave volatile solvents uncapped overnight, the ventilation sensors set off an alarm across the entire wing."
      ],
      explicacion: "Caza el calco del futuro español ('si alguien deja esto, sonará la alarma') que lleva a meter 'will' en verdades técnicas o protocolos fijos. En condicional cero, el presente simple en ambas partes marca causalidad invariable y registro académico preciso."
    },
    {
      id: "pc2-02",
      nivel: "zero",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Preparas la guía de respuesta rápida de una clínica dental para el personal de recepción que atiende a pacientes de primera vez.",
      enunciado: "Redacta una instrucción en condicional cero con 'if' + presente simple e imperativo directo (sin sujeto ni 'will'), e incluye una medida preventiva con 'in case'.",
      objetivo: [
        "If + present simple",
        "Imperativo en la cláusula principal (sin 'you' ni 'will')",
        "in case + present simple"
      ],
      modelos: [
        "If a patient reports a sudden allergic reaction in the waiting room, alert the senior dentist immediately in case epinephrine is required.",
        "If the billing terminal rejects a foreign card twice, request an alternative payment method and keep the slip in case the bank disputes it."
      ],
      explicacion: "Atrapa dos fallos comunes: añadir 'you will' antes de la orden y usar 'in case' como sinónimo de 'if'. En inglés, 'in case' introduce una precaución tomada de antemano por si algo llegara a ocurrir, y lleva presente simple."
    },
    {
      id: "pc2-03",
      nivel: "first",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Negocias por correo con una editorial o equipo de traducción la entrega de un manuscrito cuya fecha de lanzamiento está muy justa.",
      enunciado: "Escribe una advertencia real de futuro en primer condicional con 'if' + presente simple (sin 'will' en esa cláusula) y remata con la consecuencia opuesta usando '; otherwise,'.",
      objetivo: [
        "If + present simple (sin 'will')",
        "will / won't + infinitive en la principal",
        "; otherwise, + cláusula futura"
      ],
      modelos: [
        "If the legal team clears the revised licensing terms by Thursday, we'll release the anthology next month; otherwise, the launch will slip.",
        "If the translator delivers the annotated chapters before Monday morning, the editors will typeset them immediately; otherwise, printing will fall behind schedule."
      ],
      explicacion: "Caza el reflejo de traducir literalmente el futuro español poniendo 'will' justo después de 'if' ('If the team will clear...'). Al combinarlo con '; otherwise,', practicas puntuar y enlazar la alternativa negativa sin repetir 'if they don't'."
    },
    {
      id: "pc2-04",
      nivel: "first",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Le aclaras a tu pareja o socio las condiciones reales para cerrar la compra de un departamento mediante un crédito hipotecario.",
      enunciado: "Formula una condición futura real sin usar 'if': enlaza el requisito indispensable con 'as long as' (sin 'will') y agrega una salvedad con 'unless' y verbo en afirmativo.",
      objetivo: [
        "as long as + present simple (sin 'will')",
        "unless + verbo en afirmativo",
        "will / won't + infinitive"
      ],
      modelos: [
        "The bank will lock in that preferential interest rate as long as we sign the deed this month, unless the appraisal drops.",
        "As long as the seller clears all overdue property taxes beforehand, the notary will finalize the transfer, unless an heir objects."
      ],
      explicacion: "Evita la doble negación tras 'unless' ('unless the appraisal doesn't drop') y el error de meter 'will' después de 'as long as'. En ambos nexos condicionales el verbo va en presente simple, igual que con 'if'."
    },
    {
      id: "pc2-05",
      nivel: "second",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Un colega cercano considera renunciar sin tener otra oferta asegurada solo porque tuvo un desacuerdo tenso con su nuevo gerente.",
      enunciado: "Aconséjale con firmeza usando 'If I were you,' seguido de 'would' o 'wouldn't' para contrastar qué harías tú antes de tomar una decisión precipitada.",
      objetivo: [
        "If I were you,",
        "I'd / I would / I wouldn't + infinitive"
      ],
      modelos: [
        "If I were you, I wouldn't tender my resignation in the heat of the moment before documenting every incident with HR.",
        "If I were you, I'd request a formal mediation meeting with regional management rather than walking away from your severance rights."
      ],
      explicacion: "Caza dos errores típicos de nivel intermedio: usar 'was' ('If I was you') en lugar del subjuntivo 'were' propio del registro cuidado, y el calco 'If I would be you'. Pon coma tras 'If I were you' y pasa directo a 'I'd' o 'I wouldn't'."
    },
    {
      id: "pc2-06",
      nivel: "second",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Comentas con un amigo arquitecto por qué hoy resulta inviable adaptar una casona antigua del centro para convertirla en centro cultural.",
      enunciado: "Describe una hipótesis contraria al estado actual del inmueble usando 'if' + pasado simple de estado (por ejemplo 'weren't' o 'had') y su efecto presente con 'would' o 'could'.",
      objetivo: [
        "If + past simple (estado presente irreal)",
        "would / could / might + infinitive"
      ],
      modelos: [
        "If the historic facade weren't protected by strict heritage zoning, the collective could install solar panels along the upper courtyard.",
        "If the foundation had stronger structural beams underneath the main hall, we would host weekend concerts without worrying about vibrations."
      ],
      explicacion: "Corrige la tendencia a usar presente simple tras 'if' solo porque hablas de cómo está el edificio hoy ('If the facade isn't protected, we could...'). Para estados actuales irreales en segundo condicional, necesitas pasado simple en la condición y 'would' o 'could' en el resultado."
    },
    {
      id: "pc2-07",
      nivel: "third",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Casi pierdes una demanda laboral o una licitación pública por un contratiempo externo en la entrega de documentos.",
      enunciado: "Construye un tercer condicional usando 'But for' seguido únicamente de un grupo nominal (sin verbo conjugado ni 'if') y cierra con el desenlace pasado en 'would have' o 'wouldn't have'.",
      objetivo: [
        "But for + sustantivo / grupo nominal (sin verbo conjugado)",
        "would / wouldn't / could have + past participle"
      ],
      modelos: [
        "But for an unexpected courier strike in Guadalajara, our sealed bid would have reached the procurement committee well ahead of noon.",
        "But for the paralegal's sharp eye during the final audit, we wouldn't have spotted the missing notary stamp until after the hearing."
      ],
      explicacion: "Caza el error de tratar 'but for' como conjunción y meter una oración con verbo ('But for the courier went on strike...'). Como 'but for' equivale a 'if it hadn't been for', funciona como preposición y exige un sustantivo o frase nominal detrás."
    },
    {
      id: "pc2-08",
      nivel: "third",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Invertiste tus ahorros en una preventa inmobiliaria o franquicia que tenía deudas ocultas y ahora ya no puedes recuperar el capital.",
      enunciado: "Expresa tu lamento sobre ese pasado cerrado empleando la inversión formal 'Had I known...' (sin 'if') y remata con 'would never have' o 'wouldn't have' + participio.",
      objetivo: [
        "Had I known... (sin 'if', con participio)",
        "would (never) have / wouldn't have + past participle"
      ],
      modelos: [
        "Had I known about the developer's pending environmental lawsuits, I would never have wired a single peso toward that pre-sale.",
        "Had I known how steeply commercial rent would rise after renovations, I wouldn't have backed the franchise with my savings."
      ],
      explicacion: "Caza dos fallos recurrentes en la inversión formal: conservar 'if' delante ('If had I known...') o conjugar en pasado simple ('Had I knew...'). Al anteponer 'Had' al sujeto, eliminas 'if' y elevas el registro para expresar arrepentimiento por un hecho irreversible."
    },
    {
      id: "pc2-09",
      nivel: "mixed",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Platicas con una excompañera de preparatoria sobre la carrera que elegiste hace años y cómo define tu rutina profesional hoy.",
      enunciado: "Escribe un condicional mixto de pasado a presente: sitúa la decisión pasada en 'If + past perfect' (por ejemplo, haber estudiado otra carrera) y su consecuencia vigente hoy con 'I'd' o 'would' + infinitivo (sin 'have').",
      objetivo: [
        "If + past perfect (decisión pasada)",
        "would / 'd + infinitive / be + -ing (presente, sin 'have')"
      ],
      modelos: [
        "If I had studied medicine instead of corporate law, I'd be doing hospital rounds right now rather than reviewing merger clauses.",
        "If we had invested in automated inventory software five years ago, we wouldn't be reconciling spreadsheets by hand every Friday evening."
      ],
      explicacion: "Rompe la inercia de cerrar automáticamente con 'would have + participio' tras un 'If + past perfect'. Cuando el efecto sigue vivo en este instante ('right now', 'every Friday'), debes usar 'would + infinitivo' o 'would be + -ing' para anclar el resultado en el presente."
    },
    {
      id: "pc2-10",
      nivel: "mixed",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Analizas con un amigo por qué ayer dejaste pasar una oportunidad valiosa en una cena de networking debido a un rasgo de personalidad.",
      enunciado: "Escribe un condicional mixto de presente a pasado: describe un rasgo permanente tuyo o de alguien más con 'If + past simple' ('weren't', 'had') y lo que habría pasado ayer con 'would/wouldn't have' + participio.",
      objetivo: [
        "If + past simple (rasgo actual permanente)",
        "would / wouldn't have + past participle (acción pasada cerrada)"
      ],
      modelos: [
        "If I weren't so shy around industry executives, I would have pitched my documentary concept directly to the producer last night.",
        "If my partner weren't so skeptical of cold introductions, we would have talked to the gallery curator before she left the reception."
      ],
      explicacion: "Caza el error de poner 'past perfect' en la condición ('If I hadn't been so shy...') cuando el rasgo sigue siendo cierto hoy. Al mezclar presente y pasado en esta dirección, la condición permanente va en pasado simple ('weren't') y la ocasión perdida de ayer en 'would have + participio'."
    }
  ]
});
