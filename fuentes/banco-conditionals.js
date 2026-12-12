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
      titulo: "Zero y First (reales)",
      formula: "Zero: If + present, present / imperative | First: If + present, will/can + inf.",
      nota: "Zero expresa reglas generales o instrucciones directas. First habla de futuro probable: nunca pongas 'will' justo después de 'if' ni de 'unless'."
    },
    {
      titulo: "Second (irreal presente)",
      formula: "If + past simple (were), would / could / might + infinitive",
      nota: "Describe situaciones imaginarias o contrarias a tu presente. Con 'I/he/she/it' usa 'were' en registro cuidado ('If I were you'), no 'was', y evita 'would' en la cláusula con 'if'."
    },
    {
      titulo: "Third (irreal pasado)",
      formula: "If + past perfect, would/could have + p.p. | Inversión: Had + sujeto + p.p.",
      nota: "Sirve para lamentar o imaginar otro desenlace en un pasado ya cerrado. En estilo formal quita 'if' e invierte: 'Had I known..., I would have...'."
    },
    {
      titulo: "Mixed (tiempos cruzados)",
      formula: "Pasado→Presente: If + past perfect, would + inf. | Presente→Pasado: If + past simple, would have + p.p.",
      nota: "Cruzas dos momentos: algo que hiciste (o no) antes afecta tu presente, o un rasgo actual explica por qué actuaste distinto en el pasado."
    },
    {
      titulo: "Alternativas a 'if'",
      formula: "unless (= if not) | as long as | in case | otherwise | but for + sustantivo",
      nota: "'Unless' ya es negativo (no agregues 'don't'); 'in case' expresa precaución ('por si'), no condición; 'otherwise' va tras punto y coma; 'but for' pide un grupo nominal, nunca un verbo conjugado."
    }
  ],
  items: [
    {
      id: "pc-01",
      nivel: "zero",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Le explicas a una colega recién llegada cómo funciona el sistema automático de reembolsos de gastos en tu empresa.",
      enunciado: "Escribe una oración en condicional cero sobre una regla general que siempre se cumple (usa presente simple en ambas cláusulas, sin 'will').",
      objetivo: [
        "If / When + present simple",
        "Present simple en la cláusula principal (sin 'will')"
      ],
      modelos: [
        "If you upload an expense receipt after Friday noon, the accounting system rolls the reimbursement over to the next payroll cycle.",
        "When employees submit incomplete travel invoices, the finance portal automatically flags them and pauses payment until someone fixes the tax ID."
      ],
      explicacion: "Caza el hábito de meter 'will' en reglas generales por influencia del futuro en español ('si lo mandas tarde, se pasará'). En condicional cero ambos verbos van en presente simple porque describes un mecanismo habitual, no una predicción puntual."
    },
    {
      id: "pc-02",
      nivel: "zero",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Dejas instrucciones por escrito a un compañero que cubrirá tu turno de soporte técnico mientras sales a comer.",
      enunciado: "Escribe una instrucción en condicional cero usando 'if' + presente simple y un imperativo directo en la cláusula principal, más una precaución con 'in case'.",
      objetivo: [
        "If + present simple",
        "Imperativo en la cláusula principal (sin 'you' ni 'will')",
        "in case + present simple"
      ],
      modelos: [
        "If the staging server freezes during deployment, restart the main container immediately and export the error log in case engineering needs it.",
        "If a client calls about a locked account, verify their identity first and leave a ticket note in case the issue escalates."
      ],
      explicacion: "Evita suavizar la orden con 'you will' o confundir 'in case' con 'if'. En inglés, 'in case' significa 'por si acaso' y acompaña una acción preventiva que haces antes, no una condición que dispara la acción."
    },
    {
      id: "pc-03",
      nivel: "first",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Coordinas con tu equipo el envío de una propuesta comercial que vence hoy por la tarde.",
      enunciado: "Escribe una frase de primer condicional con 'if' para una situación futura real (sin 'will' tras 'if') y cierra con la alternativa usando 'otherwise'.",
      objetivo: [
        "If + present simple (sin 'will')",
        "will / won't + infinitive en la principal",
        "otherwise + cláusula futura"
      ],
      modelos: [
        "If we send the revised budget before four, the client will approve it today; otherwise, we'll lose the whole week.",
        "If the print shop delivers the brochures by noon, I'll take them to the expo; otherwise, we'll share a QR code instead."
      ],
      explicacion: "Atrapa el error clásico de traducir el futuro del español poniendo 'will' dentro de la cláusula con 'if' ('If we will send...'). Además, practica 'otherwise' después de punto y coma para expresar 'de lo contrario' sin repetir toda la condición negativa."
    },
    {
      id: "pc-04",
      nivel: "first",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Le explicas a un amigo los requisitos para mantener su beca de maestría durante el próximo semestre.",
      enunciado: "Escribe una frase de futuro real sin usar 'if': introduce la condición indispensable con 'as long as' y añade una excepción con 'unless'.",
      objetivo: [
        "as long as + present simple",
        "unless + verbo en afirmativo",
        "will / won't en la cláusula principal"
      ],
      modelos: [
        "As long as you submit your progress report on time, the university will keep your grant, unless you miss two seminars.",
        "The program will cover your housing next semester as long as you pass every module, unless you withdraw before final exams."
      ],
      explicacion: "Caza dos trampas juntas: meter 'will' tras 'as long as' y negar el verbo después de 'unless' ('unless you don't withdraw'). Como 'unless' equivale a 'if not', el verbo que le sigue debe ir siempre en afirmativo."
    },
    {
      id: "pc-05",
      nivel: "second",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Un amigo te cuenta que le ofrecieron un puesto en otra ciudad con buen sueldo, pero sin prestaciones ni contrato por escrito.",
      enunciado: "Dale un consejo firme usando la fórmula 'If I were you' seguida de 'would' o 'wouldn't' para explicar qué harías en su lugar.",
      objetivo: [
        "If I were you",
        "I'd / I wouldn't + infinitive"
      ],
      modelos: [
        "If I were you, I wouldn't hand in my resignation until the new company sends over a signed contract with clear benefits.",
        "If I were you, I'd ask for the compensation package in writing before turning down a stable job here in town."
      ],
      explicacion: "Refuerza el subjuntivo inglés 'If I were you' en lugar de 'If I was you', que suena descuidado en nivel C1, y evita el calco 'If I would be you'. Después de 'If I were you' la coma separa el consejo directo con 'I'd' o 'I wouldn't'."
    },
    {
      id: "pc-06",
      nivel: "second",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Platicas con un compañero de posgrado sobre tu rutina actual, el tráfico de la ciudad y lo poco que te rinde el día.",
      enunciado: "Imagina un presente distinto usando un verbo de estado en pasado simple tras 'if' (como 'lived', 'had' o 'weren't') y su consecuencia hipotética con 'would' o 'could'.",
      objetivo: [
        "If + past simple (verbo de estado)",
        "would / could + infinitive"
      ],
      modelos: [
        "If I lived closer to the university campus, I could cycle to class every morning instead of wasting two hours in traffic.",
        "If my current schedule weren't so unpredictable, I would sign up for evening German classes near my office this semester."
      ],
      explicacion: "Caza la confusión de usar tiempo presente porque la situación ocurre ahora ('If I live closer, I would...'). Para estados presentes contrarios a tu realidad actual, el inglés exige pasado simple tras 'if' ('lived', 'weren't') y 'would' o 'could' en la principal."
    },
    {
      id: "pc-07",
      nivel: "third",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Estuviste a punto de perder una visa o un vuelo internacional por un error administrativo o un descuido de último minuto.",
      enunciado: "Escribe una frase de tercer condicional usando 'But for' seguido de un grupo nominal (sin verbo conjugado ni 'if') y el resultado pasado con 'would have' o 'wouldn't have'.",
      objetivo: [
        "But for + sustantivo / grupo nominal",
        "would / wouldn't have + past participle"
      ],
      modelos: [
        "But for a tiny typo on my tax form, the embassy would have approved my work visa three weeks earlier.",
        "But for my sister's reminder right before boarding, I would have left my passport on the kitchen counter at home."
      ],
      explicacion: "Evita el error de poner una oración completa con verbo tras 'but for' ('But for my sister reminded me...'). 'But for' equivale a 'If it hadn't been for' y funciona como preposición, así que solo admite un sustantivo o grupo nominal."
    },
    {
      id: "pc-08",
      nivel: "third",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Firmaste un contrato de renta o internet sin revisar las letras chiquitas y ahora te cobran penalizaciones altísimas.",
      enunciado: "Expresa tu lamento en tercer condicional usando la inversión formal 'Had I known...' (sin 'if') y cierra con 'would never have' o 'wouldn't have'.",
      objetivo: [
        "Had I known... (sin 'if')",
        "would (never) have / wouldn't have + past participle"
      ],
      modelos: [
        "Had I known about the steep cancellation fee, I would never have signed that internet contract with the local provider.",
        "Had I known how loud the avenue gets after midnight, I wouldn't have paid the deposit for that apartment."
      ],
      explicacion: "Caza dos fallos frecuentes al invertir el tercer condicional: dejar 'if' junto al auxiliar ('If had I known...') o usar pasado simple en lugar del participio ('Had I knew...'). Al suprimir 'if', 'Had' pasa al inicio y mantiene el valor de lamento sobre un hecho ya cerrado."
    },
    {
      id: "pc-09",
      nivel: "mixed",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Hablas con un primo sobre una decisión académica o laboral que tomaste hace años y cómo repercute en tu trabajo actual.",
      enunciado: "Construye un condicional mixto de pasado a presente: plantea la decisión pasada con 'If + past perfect' y su consecuencia actual con 'would' o 'wouldn't' + infinitivo (sin 'have').",
      objetivo: [
        "If + past perfect (pasado)",
        "would / wouldn't + infinitive (presente, sin 'have')"
      ],
      modelos: [
        "If I had accepted that engineering fellowship in Monterrey ten years ago, I wouldn't be looking for freelance clients today.",
        "If I had kept practicing Portuguese after college, I would manage our Brazilian accounts directly without relying on a translator now."
      ],
      explicacion: "Caza la inercia de cerrar todo con 'would have' por venir de un 'If + past perfect'. Cuando el resultado sigue vigente hoy ('today', 'now'), debes cortar el 'have' y usar 'would + infinitive' o 'would be + -ing'."
    },
    {
      id: "pc-10",
      nivel: "mixed",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Sales de una reunión de trabajo o cena familiar y reflexionas sobre cómo un rasgo permanente de tu carácter afectó lo que hiciste ayer.",
      enunciado: "Construye un condicional mixto de presente a pasado: describe un rasgo o condición actual con 'If + past simple' y lo que habrías hecho ayer con 'would/wouldn't have' + participio.",
      objetivo: [
        "If + past simple (rasgo/estado permanente)",
        "would / wouldn't have + past participle (pasado)"
      ],
      modelos: [
        "If I weren't so afraid of speaking in public, I would have volunteered to present our team's findings yesterday afternoon.",
        "If my brother weren't so stubborn about asking for directions, we wouldn't have wasted forty minutes circling the stadium last night."
      ],
      explicacion: "Evita poner 'past perfect' tras 'if' ('If I hadn't been so afraid...') si hablas de un rasgo que sigues teniendo hoy. Esta dirección cruzada mezcla un estado presente permanente en pasado simple con una acción puntual ya cerrada en 'would have + participio'."
    }
  ]
});
