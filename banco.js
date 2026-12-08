/* Banco de ejercicios.
   Cada mazo es un tema con sus items. El id es fijo a propósito: el
   historial de aciertos/fallos se guarda en localStorage contra ese id,
   así que si renombro un ejercicio, pierdo su historial.
   Niveles: zero | first | second | third | mixed
   Tipos:   opcion | hueco | corrige | clasifica | empareja | produce  */
window.BANCO = window.BANCO || [];

window.BANCO.push({
  tema: "conditionals",
  titulo: "Conditionals: zero, first, second, third, mixed",
  corto: "Conditionals",
  rotuloNiveles: "Tipo de condicional",
  niveles: { zero: "Zero", first: "First", second: "Second", third: "Third", mixed: "Mixed" },
  ordenNiveles: ["zero", "first", "second", "third", "mixed"],

  /* Resumen consultable. Va aquí y no en el HTML porque es contenido
     del tema: si mañana añado «tenses», cada mazo trae el suyo. */
  chuleta: [
    {
      titulo: "Zero",
      formula: "If + presente simple → presente simple (o imperativo)",
      nota: "Verdades generales, rutinas, reglas e instrucciones. Cambia 'if' por 'when' y sigue teniendo sentido: If you heat ice, it melts. If you see him, tell him."
    },
    {
      titulo: "First",
      formula: "If + presente simple → will / can / may / imperativo",
      nota: "Condición real y futura, todavía puede pasar cualquiera de las dos cosas. If it rains, we'll cancel. Nunca 'if it will rain'."
    },
    {
      titulo: "Second",
      formula: "If + pasado simple → would + infinitivo",
      nota: "Hipótesis irreal en el presente o el futuro. El pasado aquí no es pasado, es distancia: If I had more time, I'd help. Con el verbo to be se usa 'were' para todas las personas (If I were you)."
    },
    {
      titulo: "Third",
      formula: "If + past perfect → would have + participio",
      nota: "Pasado irreal, lo que no ocurrió. Las dos mitades miran al mismo momento pasado: If I had known, I would have called."
    },
    {
      titulo: "Mixed (pasado → presente)",
      formula: "If + past perfect → would + infinitivo (+ now, today)",
      nota: "La causa fue en el pasado, la consecuencia sigue viva: If I had studied medicine, I'd be a doctor now."
    },
    {
      titulo: "Mixed (presente → pasado)",
      formula: "If + pasado simple → would have + participio",
      nota: "Un rasgo de ahora explica algo que ya pasó: If I weren't so shy, I would have talked to her."
    },
    {
      titulo: "Inversiones",
      formula: "Had I known… / Should you need… / Were I to win…",
      nota: "Se quita 'if' y el auxiliar pasa delante del sujeto. Mismo significado, registro formal. Had = third, Should = first, Were = second."
    },
    {
      titulo: "Alternativas al if",
      formula: "unless · as long as / provided (that) · otherwise · but for · in case",
      nota: "unless = if not (ya es negativo). as long as / provided that = solo si. otherwise = if not, pero une dos oraciones completas. but for + sustantivo = if it hadn't been for. in case = por si acaso, precaución, no condición."
    },
    {
      titulo: "Los cuatro errores que más cuestan",
      formula: "will/would dentro del if · would have en la condición · unless + negación · would of",
      nota: "Dentro de la parte del 'if' no entra ni will ni would. En el third la condición lleva past perfect, no 'would have'. 'Unless you don't…' niega dos veces. Y 'would of' no existe: es 'would have'."
    }
  ],

  items: [

    /* ---------------- opción múltiple ---------------- */

    {
      id: "op-01", nivel: "zero", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "If you ___ ice, it melts.",
      opciones: ["will heat", "heat", "heated", "would heat"],
      correcta: 1,
      explicacion: "Hecho general → zero conditional: presente simple en las dos mitades. Cambia 'if' por 'when' y verás que el presente encaja igual. 'Will' nunca entra en la parte del 'if'."
    },
    {
      id: "op-02", nivel: "zero", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "According to the manual, if the light ___ red, you ___ the reset button.",
      opciones: ["turns / press", "will turn / press", "turns / will press", "turned / would press"],
      correcta: 0,
      explicacion: "Instrucciones y rutinas → zero conditional, y la segunda mitad admite imperativo. 'Will press' convertiría la instrucción en una predicción sobre el futuro."
    },
    {
      id: "op-03", nivel: "first", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "If the client ___ the proposal by Friday, we ___ work on Monday.",
      opciones: ["will approve / start", "approves / will start", "approved / would start", "approves / would have started"],
      correcta: 1,
      explicacion: "First conditional: condición real y futura. Presente simple detrás de 'if', 'will' en la principal. El error que hay que cazar es 'if it will…'."
    },
    {
      id: "op-04", nivel: "second", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "If I ___ you, I would apologise before it's too late.",
      opciones: ["were", "am", "would be", "had been"],
      correcta: 0,
      explicacion: "'If I were you' es una fórmula fija (subjuntivo). 'If I would be' no existe en inglés estándar, y 'am' rompe la irrealidad: precisamente no soy tú."
    },
    {
      id: "op-05", nivel: "third", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "If they ___ the small print, they ___ that contract.",
      opciones: ["had read / wouldn't have signed", "read / wouldn't have signed", "had read / wouldn't sign", "have read / wouldn't have signed"],
      correcta: 0,
      explicacion: "Pasado irreal → past perfect + would have + participio. Si mezclas los tiempos ('read / wouldn't have signed') la frase se cae: las dos mitades hablan de lo mismo, de algo que ya no ocurrió."
    },
    {
      id: "op-06", nivel: "mixed", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "If she ___ medicine, she ___ a cardiologist now.",
      opciones: ["had studied / would be", "studied / would be", "had studied / would have been", "studies / will be"],
      correcta: 0,
      pista: "Pregúntate cuándo ocurre el resultado. La palabra 'now' está ahí por algo.",
      explicacion: "Mixed: condición pasada + resultado presente. 'Now' obliga a 'would be'; con 'would have been' estarías diciendo que el resultado también se quedó en el pasado."
    },
    {
      id: "op-07", nivel: "mixed", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "If he ___ so proud, he ___ the job last month.",
      opciones: ["weren't / would have taken", "hadn't been / would take", "wasn't / would take", "isn't / would have taken"],
      correcta: 0,
      pista: "El resultado lleva 'last month'. Y el rasgo ('so proud') sigue siendo cierto hoy.",
      explicacion: "Mixed al revés: rasgo permanente en presente ('weren't') + consecuencia pasada ('would have taken', anclada por 'last month'). Es el mismo mecanismo que en op-06, con las mitades invertidas."
    },
    {
      id: "op-08", nivel: "third", tipo: "opcion",
      consigna: "Completa la inversión.",
      enunciado: "___ I known how deep the water was, I wouldn't have jumped.",
      opciones: ["Had", "If", "Have", "Should"],
      correcta: 0,
      explicacion: "Inversión del third conditional: se quita 'if' y el auxiliar pasa delante del sujeto. 'Had I known' = 'If I had known'. Suena formal, pero por escrito es constantísimo."
    },
    {
      id: "op-09", nivel: "first", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "___ you change your mind, the offer remains open until June.",
      opciones: ["Should", "Would", "Had", "Were"],
      correcta: 0,
      explicacion: "'Should you change your mind' = 'If you should change your mind': first conditional de registro formal y cortés. 'Had' pediría pasado y 'Were' pediría subjuntivo, así que no encajan con un futuro abierto."
    },
    {
      id: "op-10", nivel: "first", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "You won't get a refund ___ you keep the receipt.",
      opciones: ["unless", "if", "in case", "whether"],
      correcta: 0,
      explicacion: "'Unless' ya significa 'if not': no hay reembolso si no conservas el ticket. Con 'if' dirías exactamente lo contrario de lo que quieres decir."
    },
    {
      id: "op-11", nivel: "third", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "___ your support, I would never have finished the thesis.",
      opciones: ["But for", "Except for", "Unless", "Apart"],
      correcta: 0,
      explicacion: "'But for + sustantivo' equivale a 'If it hadn't been for'. Es un third conditional disfrazado: sin tu apoyo, no lo habría terminado. 'Except for' describe, no condiciona."
    },
    {
      id: "op-12", nivel: "first", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "Write the address down, ___ you'll forget it by tomorrow.",
      opciones: ["otherwise", "unless", "in case", "provided"],
      correcta: 0,
      explicacion: "'Otherwise' = 'if not', pero une dos oraciones completas; por eso hay coma antes. 'Unless' necesitaría sujeto y verbo detrás: 'unless you write it down'."
    },
    {
      id: "op-13", nivel: "first", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "You can stay here ___ you keep the noise down after eleven.",
      opciones: ["as long as", "unless", "in case", "even if"],
      correcta: 0,
      explicacion: "'As long as' (igual que 'provided that' y 'on condition that') pone una condición necesaria. 'Even if' sería lo contrario: aunque cumplas la condición, el permiso sigue en pie."
    },
    {
      id: "op-14", nivel: "third", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "If only I ___ my passport; now I'm stuck at the airport.",
      opciones: ["hadn't lost", "didn't lose", "wouldn't lose", "haven't lost"],
      correcta: 0,
      explicacion: "'If only' + past perfect = arrepentimiento por algo que ya no tiene arreglo. Es un third conditional al que le quitamos la segunda mitad."
    },

    /* ---------------- completar ---------------- */

    {
      id: "hu-01", nivel: "zero", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "If you ___ (mix) blue and yellow, you get green.",
      respuestas: [["mix"]],
      explicacion: "Verdad universal → presente simple. Con 'you' no hay -s."
    },
    {
      id: "hu-02", nivel: "zero", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "If a plant ___ (not / get) enough light, it dies.",
      respuestas: [["doesn't get", "does not get"]],
      explicacion: "Sujeto en tercera persona, negativo: doesn't + infinitivo. 'Don't get' sería el error de concordancia típico."
    },
    {
      id: "hu-03", nivel: "first", tipo: "hueco",
      consigna: "Dos huecos, dos tiempos verbales.",
      enunciado: "If you ___ (not / hurry), we ___ (miss) the train.",
      respuestas: [["don't hurry", "do not hurry"], ["will miss"]],
      explicacion: "First conditional: presente simple en la condición, will + infinitivo en el resultado. Los dos huecos NO llevan el mismo tiempo; ahí está el ejercicio."
    },
    {
      id: "hu-04", nivel: "first", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "If the weather ___ (be) good tomorrow, we'll walk to the office.",
      respuestas: [["is"]],
      explicacion: "Aunque hablemos del futuro, detrás de 'if' va presente simple. 'Will be' es el error que se escapa hasta en niveles altos."
    },
    {
      id: "hu-05", nivel: "second", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "If I ___ (know) the answer, I would tell you.",
      respuestas: [["knew"]],
      explicacion: "Presente irreal → past simple en la condición y 'would + infinitivo' en el resultado. El pasado aquí no significa pasado: significa que no lo sé."
    },
    {
      id: "hu-06", nivel: "second", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "If she ___ (not / be) so busy, she would join us for lunch.",
      respuestas: [["weren't", "wasn't"]],
      explicacion: "'Weren't' es la forma culta (subjuntivo) y la que conviene por escrito; 'wasn't' se oye mucho en registro informal. Lo que no vale nunca es 'wouldn't be'."
    },
    {
      id: "hu-07", nivel: "third", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "If they ___ (leave) ten minutes earlier, they wouldn't have missed the flight.",
      respuestas: [["had left"]],
      explicacion: "Third conditional: past perfect en la condición. Sin 'had' la frase se convierte en un second conditional y deja de hablar de algo que realmente ocurrió."
    },
    {
      id: "hu-08", nivel: "third", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "I wouldn't have recognised him if he ___ (not / say) my name.",
      respuestas: [["hadn't said", "had not said"]],
      explicacion: "La condicional puede ir al final sin que cambie nada. Negación en past perfect: hadn't said."
    },
    {
      id: "hu-09", nivel: "mixed", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "If I ___ (not / waste) my twenties, I'd be running my own studio by now.",
      respuestas: [["hadn't wasted", "had not wasted"]],
      pista: "Dos momentos distintos: el despilfarro fue hace años, el estudio propio es de ahora.",
      explicacion: "Pasado irreal (hadn't wasted) → resultado presente (I'd be). 'By now' es la señal de que el resultado sigue vivo; por eso no lleva 'have'."
    },
    {
      id: "hu-10", nivel: "mixed", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "If he ___ (not / be) allergic to cats, he would have adopted that kitten.",
      respuestas: [["weren't", "wasn't", "hadn't been", "had not been"]],
      explicacion: "Rasgo actual (weren't) + resultado pasado (would have adopted). Si lees la alergia como algo ya superado, 'hadn't been' también funciona como third conditional puro. Lo que no funciona es 'wouldn't be'."
    },
    {
      id: "hu-11", nivel: "third", tipo: "hueco",
      consigna: "Reescribe la condición sin 'if', usando inversión.",
      enunciado: "___ (I / know) you were coming, I would have baked something.",
      respuestas: [["had i known"]],
      pista: "El auxiliar del past perfect se va delante del sujeto y 'if' desaparece.",
      explicacion: "Inversión: Had + sujeto + participio. Y participio, no pasado simple: 'known', nunca 'knew'."
    },
    {
      id: "hu-12", nivel: "first", tipo: "hueco",
      consigna: "Usa 'unless' en el hueco (sin añadir otra negación).",
      enunciado: "___ (you / submit) the form by Friday, your application will be rejected.",
      respuestas: [["unless you submit"]],
      explicacion: "'Unless' lleva la negación dentro. Si escribes 'unless you don't submit' estás negando dos veces y dices lo contrario."
    },
    {
      id: "hu-13", nivel: "zero", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "If you ___ (see) Daniel, tell him about the meeting.",
      respuestas: [["see"]],
      explicacion: "Zero conditional con imperativo en la principal: así se dan instrucciones y recados. Nada de 'will see'."
    },
    {
      id: "hu-14", nivel: "third", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "If I ___ (have) more time yesterday, I could have finished the painting.",
      respuestas: [["had"]],
      explicacion: "'Could have' y 'might have' pueden sustituir a 'would have' en el resultado. La condición no cambia: past perfect, porque 'yesterday' cierra la puerta al presente."
    },

    /* ---------------- detectar el error ---------------- */

    {
      id: "cor-01", nivel: "first", tipo: "corrige",
      consigna: "Una de estas cuatro frases está mal. ¿Cuál?",
      enunciado: "Ojo: las tres correctas pertenecen a tipos distintos de condicional.",
      opciones: [
        "If it rains tomorrow, we'll cancel the match.",
        "If it will rain tomorrow, we'll cancel the match.",
        "If it rained tomorrow, we'd cancel the match.",
        "If it had rained, we would have cancelled the match."
      ],
      correcta: 1,
      explicacion: "'Will' no entra jamás en la parte del 'if'. Las otras tres son first, second y third bien construidos: el problema no es el tipo, es el auxiliar."
    },
    {
      id: "cor-02", nivel: "third", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "Tres de las cuatro tienen algún error de forma.",
      opciones: [
        "If I would have known, I would have told you.",
        "If I had known, I would have told you.",
        "If I knew, I would told you.",
        "If I have known, I would have told you."
      ],
      correcta: 1,
      explicacion: "Dos errores clásicos juntos: 'would have' dentro de la condición (no) y 'would told' sin 'have' (tampoco). La única limpia es «If I had known, I would have told you»."
    },
    {
      id: "cor-03", nivel: "second", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Las otras tres son inversiones sin 'if'.",
      opciones: [
        "Had I known you were in town, I would have called.",
        "Should you need anything, don't hesitate to ask.",
        "Were I to lose my job, I'd move back home.",
        "If I would be you, I'd take the offer."
      ],
      correcta: 3,
      explicacion: "'If I were you', nunca 'if I would be you'. Las otras tres son inversiones correctas de third, first y second respectivamente."
    },
    {
      id: "cor-04", nivel: "third", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "Todas hablan del mismo pasado irreal, pero solo una respeta la estructura.",
      opciones: [
        "If you had told me earlier, I would have done something.",
        "If you had told me earlier, I would did something.",
        "If you would tell me earlier, I would have done something.",
        "If you had told me earlier, I had done something."
      ],
      correcta: 0,
      explicacion: "La receta del third: if + past perfect, would have + participio. Las otras tres fallan por motivos distintos: 'would did' (participio donde no toca), 'would tell' (would metido en el if) y 'I had done' (se comió el would)."
    },
    {
      id: "cor-05", nivel: "first", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Todas significan más o menos lo mismo.",
      opciones: [
        "Unless you hurry, you'll miss the bus.",
        "Unless you don't hurry, you'll miss the bus.",
        "If you don't hurry, you'll miss the bus.",
        "Hurry up, otherwise you'll miss the bus."
      ],
      correcta: 1,
      explicacion: "'Unless' ya es negativo. 'Unless you don't hurry' equivale a 'if you don't not hurry': doble negación, sentido absurdo."
    },
    {
      id: "cor-06", nivel: "mixed", tipo: "corrige",
      consigna: "¿Cuál describe un pasado irreal con consecuencia en el presente?",
      enunciado: "Solo una mezcla los dos momentos.",
      opciones: [
        "If I had taken the job, I would have moved to Berlin.",
        "If I had taken the job, I would be living in Berlin now.",
        "If I took the job, I would move to Berlin.",
        "If I take the job, I will move to Berlin."
      ],
      correcta: 1,
      explicacion: "Descarta por partes: 'I would have moved' es third (todo pasado), 'I would move' es second (hipótesis presente o futura) y 'I will move' es first (real). La que mezcla es 'I would be living in Berlin now': condición pasada, resultado presente, y lo delata 'now'."
    },
    {
      id: "cor-07", nivel: "mixed", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Solo una mete 'would' donde no toca.",
      opciones: [
        "If I had more patience, I wouldn't have shouted at him.",
        "If I had had more patience, I wouldn't have shouted at him.",
        "If I would have more patience, I wouldn't shout at him.",
        "If I had more patience, I wouldn't shout at him."
      ],
      correcta: 2,
      explicacion: "'Would' no aparece dentro de la condición. Y ojo: 'If I had more patience, I wouldn't have shouted at him' también es correcta — es un mixed conditional, mi impaciencia de siempre explicando el grito de ayer."
    },
    {
      id: "cor-08", nivel: "first", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "'As long as' funciona igual que 'if'.",
      opciones: [
        "As long as you don't tell anyone, I'll show you the draft.",
        "As long as you won't tell anyone, I'll show you the draft.",
        "As long as you didn't tell anyone, I'll show you the draft.",
        "As long as you don't tell anyone, I would show you the draft."
      ],
      correcta: 0,
      explicacion: "Condición real → presente simple detrás de 'as long as', y 'will' en la principal. 'Won't' y 'would' vuelven a colarse donde no van."
    },

    /* ---------------- clasificar ---------------- */

    {
      id: "cl-01", nivel: "zero", tipo: "clasifica",
      consigna: "¿Qué condicional es?",
      enunciado: "If you press this button twice, the machine resets itself.",
      opciones: ["Zero", "First", "Second", "Third", "Mixed"],
      correcta: 0,
      explicacion: "Rutina técnica con presente en las dos mitades: zero. No predice nada, describe cómo funciona el aparato."
    },
    {
      id: "cl-02", nivel: "first", tipo: "clasifica",
      consigna: "¿Qué condicional es?",
      enunciado: "If the train is late again, I'll ask for a refund.",
      opciones: ["Zero", "First", "Second", "Third", "Mixed"],
      correcta: 1,
      explicacion: "Condición real y futura, con 'will' en el resultado: first. Todavía puede pasar cualquiera de las dos cosas."
    },
    {
      id: "cl-03", nivel: "second", tipo: "clasifica",
      consigna: "¿Qué condicional es?",
      enunciado: "If I spoke Japanese, I'd apply for that job in Osaka.",
      opciones: ["Zero", "First", "Second", "Third", "Mixed"],
      correcta: 2,
      explicacion: "Hipótesis irreal en presente (no hablo japonés): past simple + would. Second."
    },
    {
      id: "cl-04", nivel: "third", tipo: "clasifica",
      consigna: "¿Qué condicional es?",
      enunciado: "If we had booked earlier, we would have paid half the price.",
      opciones: ["Zero", "First", "Second", "Third", "Mixed"],
      correcta: 3,
      explicacion: "Lamento sobre algo que ya ocurrió: past perfect + would have + participio. Third."
    },
    {
      id: "cl-05", nivel: "mixed", tipo: "clasifica",
      consigna: "¿Qué condicional es?",
      enunciado: "If I hadn't dropped out, I'd be a lawyer now.",
      opciones: ["Zero", "First", "Second", "Third", "Mixed"],
      correcta: 4,
      explicacion: "Condición pasada ('hadn't dropped out') + resultado presente ('now', 'I'd be'): mixed. Las dos mitades no comparten momento."
    },
    {
      id: "cl-06", nivel: "mixed", tipo: "clasifica",
      consigna: "¿Qué condicional es?",
      enunciado: "If she were more organised, she wouldn't have lost the file.",
      opciones: ["Zero", "First", "Second", "Third", "Mixed"],
      correcta: 4,
      pista: "'Were more organised' no es pasado: es un rasgo de personalidad.",
      explicacion: "Rasgo presente (were) + consecuencia pasada (wouldn't have lost): mixed en la dirección contraria a cl-05."
    },
    {
      id: "cl-07", nivel: "zero", tipo: "clasifica",
      consigna: "¿Qué condicional es?",
      enunciado: "Water boils if you heat it to 100 °C.",
      opciones: ["Zero", "First", "Second", "Third", "Mixed"],
      correcta: 0,
      explicacion: "Verdad científica, y aquí la condicional va al final. Sigue siendo zero: el orden de las mitades no cambia el tipo."
    },
    {
      id: "cl-08", nivel: "third", tipo: "clasifica",
      consigna: "¿Qué condicional es?",
      enunciado: "Had we left five minutes later, we would have missed the ferry.",
      opciones: ["Zero", "First", "Second", "Third", "Mixed"],
      correcta: 3,
      explicacion: "'Had we left' es la inversión de 'if we had left': third. La inversión no cambia el tipo, solo el registro."
    },
    {
      id: "cl-09", nivel: "first", tipo: "clasifica",
      consigna: "¿Qué condicional es?",
      enunciado: "If you should see Marta, would you give her this?",
      opciones: ["Zero", "First", "Second", "Third", "Mixed"],
      correcta: 1,
      explicacion: "'If you should see' es un first conditional de cortesía: más improbable y más educado que 'if you see', pero real y futuro. No es second porque no hay pasado ni irrealidad."
    },

    /* ---------------- emparejar ---------------- */

    {
      id: "em-01", nivel: "third", tipo: "empareja",
      consigna: "Une cada condición con su consecuencia. Todas son third conditional.",
      pares: [
        ["If you had warned me about the traffic,", "I would have left an hour earlier."],
        ["If she hadn't missed that penalty,", "they would have won the match."],
        ["If we had checked the forecast,", "we wouldn't have booked a table outside."],
        ["If I had known you were coming,", "I would have made something to eat."],
        ["If the alarm had gone off,", "the fire wouldn't have spread so fast."],
        ["If he had listened to his accountant,", "he wouldn't have lost his savings."]
      ],
      explicacion: "Todas las condiciones van en past perfect y todas las consecuencias en 'would have + participio'. Si una consecuencia te sonaba bien con dos condiciones, es porque no estabas leyendo el sentido: 'made something to eat' solo encaja con una visita que no esperabas."
    },
    {
      id: "em-02", nivel: "mixed", tipo: "empareja",
      consigna: "Une cada condición con su consecuencia. Aquí hay mixed por los dos lados.",
      pares: [
        ["If I had studied engineering,", "I would be designing bridges by now."],
        ["If I weren't so shy,", "I would have talked to her at the party."],
        ["If he had taken that job in Madrid,", "he would be living in Spain today."],
        ["If she weren't allergic to pollen,", "she would have come with us to the park yesterday."],
        ["If they hadn't sold the flat,", "they'd be millionaires today."]
      ],
      pista: "Fíjate en las marcas temporales de cada mitad: 'now', 'today', 'yesterday'.",
      explicacion: "En las tres primeras y la última, la condición es pasada y el resultado presente. En la segunda y la cuarta es al revés: un rasgo de ahora explica algo que pasó. Esa es toda la gramática del mixed."
    },

    /* ---------------- producción libre ---------------- */

    {
      id: "pr-01", nivel: "third", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Escribe una frase en third conditional sobre algo que lamentas del año pasado.",
      modelos: [
        "If I had saved a little every month, I would have paid for the trip without asking for a loan.",
        "If I hadn't left everything for the last week, I wouldn't have handed in such a mess."
      ],
      explicacion: "Busca siempre las dos mitades del pasado: if + past perfect … would have + participio. Si te sale un 'would' dentro de la parte del 'if', vuelve a empezar."
    },
    {
      id: "pr-02", nivel: "mixed", tipo: "produce",
      consigna: "Transformación.",
      enunciado: "Convierte esto en un mixed conditional: 'I never learnt to drive, so I still depend on the bus.' Empieza con «If I had learnt to drive…»",
      modelos: [
        "If I had learnt to drive, I wouldn't depend on the bus now.",
        "If I had learnt to drive, I'd be driving to work instead of queueing for the bus."
      ],
      explicacion: "Condición pasada, resultado presente: 'would + infinitivo', nunca 'would have'. La palabra 'now' (o 'today', 'these days') es la que delata el mixed."
    },
    {
      id: "pr-03", nivel: "third", tipo: "produce",
      consigna: "Transformación.",
      enunciado: "Reescribe esta frase sin 'if', usando inversión: «If I had known you were in Mexico City, I would have invited you for coffee.»",
      modelos: [
        "Had I known you were in Mexico City, I would have invited you for coffee."
      ],
      explicacion: "Had + sujeto + participio. La coma entre las dos mitades ayuda a leerlo, aunque no es obligatoria. Y sigue siendo third: la inversión solo cambia el registro."
    },
    {
      id: "pr-04", nivel: "first", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Escribe una frase con 'unless' sobre no aprobar una materia sin estudiar.",
      modelos: [
        "You won't pass the exam unless you start studying this week.",
        "Unless you sit down and study, you're going to fail again."
      ],
      explicacion: "'Unless' ya lleva la negación: no añadas 'don't'. La principal suele ir en futuro, y la condición en presente."
    },
    {
      id: "pr-05", nivel: "mixed", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Describe un rasgo tuyo con second conditional y enlázalo con una consecuencia pasada (mixed). Rasgo de ahora → algo que ya pasó.",
      modelos: [
        "If I weren't so impatient, I wouldn't have sent that message at two in the morning.",
        "If I were better at saying no, I wouldn't have taken on that extra project last term."
      ],
      explicacion: "La trampa aquí es poner el resultado en presente. Si la consecuencia ya ocurrió, tiene que ser 'would have + participio'."
    },
    {
      id: "pr-06", nivel: "first", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Escribe una petición formal usando «Should you…». Piensa en un profesor o un jefe: alguien con quien mantienes distancia.",
      modelos: [
        "Should you have a spare hour tomorrow, could you look over my draft?",
        "Should you need any further information, please let me know."
      ],
      explicacion: "'Should you + verbo' es un first conditional formal y educado; el resultado va con 'could' o 'please'. Nunca 'Should you will…'."
    }
  ]
});


/* ======================= used to / be used to / get used to =======================
   Tres estructuras que se parecen y no tienen nada que ver: hábito pasado,
   estar acostumbrado y acostumbrarse. La cuarta trampa es la pasiva de "use"
   ("this knife is used to cut"), que se escribe igual que "be used to" y
   significa lo contrario. Todo el mazo gira alrededor de eso. */
window.BANCO.push({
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
      titulo: "used to + infinitivo",
      formula: "I used to smoke → fumaba (y ya no)",
      nota: "Hábito o estado pasado que ya no es cierto. Solo existe en pasado: no hay 'use to' en presente, para eso se usa el presente simple o 'usually'. Negativa y pregunta: didn't use to / did you use to, sin -d, porque el auxiliar ya lleva el pasado."
    },
    {
      titulo: "would + infinitivo",
      formula: "Every summer we would drive to the coast",
      nota: "También hábito pasado, pero solo con acciones. Con estados (have, be, own, know, like, believe) no funciona: 'I would have a motorbike' no vale, ahí va 'I used to have a motorbike'."
    },
    {
      titulo: "be used to + sustantivo / -ing",
      formula: "I'm used to the noise · I'm used to working nights",
      nota: "Estar acostumbrado. Aquí 'to' es preposición, no marca de infinitivo, por eso detrás va -ing o un sustantivo. El verbo be se conjuga en cualquier tiempo: I was used to it, I'll be used to it, she's been used to it for years."
    },
    {
      titulo: "get used to + sustantivo / -ing",
      formula: "I'm getting used to it · I got used to it eventually",
      nota: "Acostumbrarse, el proceso y no el estado. Combinable con tiempos perfectos: he's got used to it, I had got used to it by then. Si dices 'I'm used to it' describes el resultado; 'I'm getting used to it' describes el camino."
    },
    {
      titulo: "be used to + infinitivo (pasiva de use)",
      formula: "This knife is used to cut bread",
      nota: "Se usa para. Es una pasiva y por eso lleva infinitivo, no -ing. Compáralo: 'The knife is used to cut bread' (sirve para cortar) frente a 'The knife is used to cutting bread' (absurdo: la cuchilla está acostumbrada a cortar). También vale 'is used for cutting'."
    },
    {
      titulo: "Los cuatro errores de siempre",
      formula: "I used to getting ✗ · I'm used to get ✗ · didn't used to ✗ · I'm use to ✗",
      nota: "'Used to' pide infinitivo; 'be/get used to' piden -ing o sustantivo; con did no se añade -d; y en 'be used to' el verbo be no desaparece nunca."
    }
  ],

  items: [

    /* ---------------- opción múltiple ---------------- */

    {
      id: "ut-op-01", nivel: "usedto", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "When I was a kid we ___ a dog called Rocky, a horrible little thing.",
      opciones: ["used to have", "were used to have", "used to having", "would have"],
      correcta: 0,
      explicacion: "Estado pasado (tener) → 'used to + infinitivo'. 'Would' sirve para hábitos pasados de acción, pero no para estados. Y 'were used to have' mezcla las dos estructuras: 'be used to' pide -ing."
    },
    {
      id: "ut-op-02", nivel: "beusedto", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "That blade ___ metal, so keep your fingers away from it.",
      opciones: ["is used to cut", "is used to cutting", "used to cut", "gets used to cutting"],
      correcta: 0,
      pista: "Pregúntate quién está acostumbrado. ¿La cuchilla de verdad?",
      explicacion: "Aquí 'is used to' es la pasiva de 'use': sirve para cortar → to + infinitivo. Con -ing ('is used to cutting') estarías diciendo que la cuchilla está acostumbrada a cortar metal."
    },
    {
      id: "ut-op-03", nivel: "getusedto", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "It took me almost a year ___ in a city that never sleeps.",
      opciones: ["to get used to living", "to get used to live", "to be used to live", "to used to living"],
      correcta: 0,
      explicacion: "'Get used to' marca el proceso de acostumbrarse y su 'to' es preposición → -ing. Con infinitivo rompes la estructura; con 'be used to' describirías un estado, y 'took me a year' anuncia justo lo contrario: un proceso que termina."
    },
    {
      id: "ut-op-04", nivel: "usedto", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "I ___ up at six without an alarm, but since the baby arrived that's impossible.",
      opciones: ["used to get", "am used to getting", "was used to get", "used to getting"],
      correcta: 0,
      explicacion: "Hábito pasado que ya no ocurre → 'used to + infinitivo'. 'Am used to getting' diría que ahora estás acostumbrado, que es lo contrario de lo que cuenta la segunda mitad de la frase."
    },
    {
      id: "ut-op-05", nivel: "beusedto", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "Don't worry about Marta, she ___ this kind of pressure.",
      opciones: ["is used to", "used to", "is used", "gets used to"],
      correcta: 0,
      explicacion: "'Be used to + sustantivo' = estar acostumbrada. 'Used to' hablaría de un hábito pasado que ya no tiene, y 'gets used to' es el proceso de adaptación, que aquí no viene a cuento."
    },
    {
      id: "ut-op-06", nivel: "getusedto", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "He's been in Berlin for two years and he still ___ on the right.",
      opciones: ["hasn't got used to driving", "didn't use to drive", "isn't used to drive", "doesn't use to drive"],
      correcta: 0,
      explicacion: "'Still' y 'for two years' hablan de un proceso que no se cierra: hasn't got used to + -ing. 'Isn't used to drive' es el error de infinitivo, y las dos con 'use to' hablan de hábitos pasados que no tienen nada que ver con conducir por la derecha."
    },
    {
      id: "ut-op-07", nivel: "usedto", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "There ___ a bakery on the corner, but they knocked it down in 2019.",
      opciones: ["used to be", "was used to be", "used to being", "would be"],
      correcta: 0,
      explicacion: "'There used to be' = había antes y ya no. 'Would be' sería una hipótesis, no un recuerdo, y 'used to being' deja la frase sin verbo principal."
    },
    {
      id: "ut-op-08", nivel: "beusedto", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "I ___ to bed early, so don't invite me to the cinema at eleven.",
      opciones: ["am used to going", "used to go", "am used to go", "used go"],
      correcta: 0,
      explicacion: "Estás acostumbrado ahora → 'be used to + -ing'. 'Used to go' diría que antes ibas y ya no, que es lo contrario de lo que quieres explicar para no ir al cine a las once."
    },
    {
      id: "ut-op-09", nivel: "usedto", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "___ a uniform at school, or could you wear whatever you liked?",
      opciones: ["Did you use to wear", "Did you used to wear", "Were you used to wear", "Did you use wear"],
      correcta: 0,
      explicacion: "En la pregunta el auxiliar 'did' ya carga con el pasado, así que 'use to' va sin -d. 'Did you used to' es el error más extendido con esta estructura, incluso entre nativos por escrito."
    },
    {
      id: "ut-op-10", nivel: "beusedto", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "'I'm not ___ so much noise.' — 'You will be, once you move to the centre.'",
      opciones: ["used to", "use to", "used", "using"],
      correcta: 0,
      explicacion: "'Be used to + sustantivo': el 'to' es preposición y detrás va 'so much noise'. Con 'use to' hablarías de un hábito pasado y el 'will be' del segundo hablante se quedaría sin sentido."
    },

    /* ---------------- completar ---------------- */

    {
      id: "ut-hu-01", nivel: "usedto", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "I ___ (not / use to) like coffee, but now I drink three cups a day.",
      respuestas: [["didn't use to", "did not use to"]],
      explicacion: "Con 'did' el verbo pierde el pasado: use to, sin -d. Es el detalle que más se falla aunque la estructura se entienda."
    },
    {
      id: "ut-hu-02", nivel: "usedto", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "We ___ (use to) live on the eighth floor of a building with no lift.",
      respuestas: [["used to"]],
      explicacion: "Afirmativa: used to + infinitivo, con -d. Si escribes 'use to' estás copiando la forma que solo vale con did."
    },
    {
      id: "ut-hu-03", nivel: "beusedto", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "She ___ (be used to) long shifts; she did them for years.",
      respuestas: [["was used to"]],
      explicacion: "Estado de acostumbramiento en pasado: 'was used to + sustantivo'. No confundas con 'she used to work long shifts', que describe el hábito, no la costumbre."
    },
    {
      id: "ut-hu-04", nivel: "beusedto", tipo: "hueco",
      consigna: "Un hueco, dos verbos: conjuga los dos.",
      enunciado: "I ___ (be used to / get up) at five, so six feels like a lie-in.",
      respuestas: [["am used to getting up", "i'm used to getting up"]],
      pista: "¿Qué palabra de la estructura obliga a usar gerundio?",
      explicacion: "El 'to' de 'be used to' es preposición, así que el verbo siguiente va en gerundio: getting up. Si escribes 'am used to get up' estás usando el patrón de 'used to' (hábito), que no lleva 'be'."
    },
    {
      id: "ut-hu-05", nivel: "getusedto", tipo: "hueco",
      consigna: "Un hueco, dos verbos: conjuga los dos.",
      enunciado: "It took me months ___ (get used to / write) with my left hand.",
      respuestas: [["to get used to writing"]],
      explicacion: "Dos 'to' con funciones distintas: el primero es la marca del infinitivo de 'took me months to…' y el segundo es la preposición de 'used to', que exige gerundio. De ahí 'to get used to writing'."
    },
    {
      id: "ut-hu-06", nivel: "usedto", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "___ (you / use to) play any sport at school, or were you allergic to PE?",
      respuestas: [["did you use to"]],
      pista: "El auxiliar ya marca el pasado. ¿Hace falta la -d?",
      explicacion: "Pregunta: did + you + use to + infinitivo. La -d de 'used' desaparece en cuanto entra el auxiliar."
    },
    {
      id: "ut-hu-07", nivel: "beusedto", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "He ___ (not / be used to) this kind of attention yet.",
      respuestas: [["isn't used to", "is not used to"]],
      explicacion: "Estado actual en negativo: isn't used to + sustantivo. El 'yet' confirma que hablamos de ahora, no de un hábito pasado."
    },
    {
      id: "ut-hu-08", nivel: "beusedto", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "The remote ___ (be used to) control the lights, not the television.",
      respuestas: [["is used to"]],
      explicacion: "Aquí huele a pasiva: el aparato se usa para controlar → to + infinitivo. Si fuera 'is used to controlling' diría que el mando está acostumbrado a controlar cosas."
    },
    {
      id: "ut-hu-09", nivel: "getusedto", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "After three months in Dublin I ___ (get used to) the rain.",
      respuestas: [["had got used to", "got used to"]],
      explicacion: "Proceso cerrado en el pasado: 'had got used to' (anterior a ese momento) o 'got used to'. Lo que no vale es 'used to' a secas, que hablaría de la lluvia como hábito y no de tu adaptación."
    },
    {
      id: "ut-hu-10", nivel: "usedto", tipo: "hueco",
      consigna: "Dos huecos. Ojo: no admiten las mismas opciones.",
      enunciado: "Every summer we ___ (go) to Veracruz, and my father ___ (own) a small boat there.",
      respuestas: [["used to go", "would go"], ["used to own"]],
      pista: "Uno de los dos verbos es un estado. Ahí 'would' no entra.",
      explicacion: "Con acciones puedes elegir 'would' o 'used to'; con estados (own, have, be, know, like) solo 'used to'. Por eso el segundo hueco no admite 'would own'."
    },
    {
      id: "ut-hu-11", nivel: "usedto", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "There ___ (use to) be a cinema here, right where the car park is now.",
      respuestas: [["used to"]],
      explicacion: "'There used to be' = había antes. La estructura se pega al 'there' y el verbo que la sigue va en infinitivo: be."
    },

    /* ---------------- detectar el error ---------------- */

    {
      id: "ut-cor-01", nivel: "usedto", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Tres de las cuatro respetan la estructura. Una no.",
      opciones: [
        "I used to live in Guadalajara.",
        "I didn't used to like coffee.",
        "Did you use to smoke?",
        "There used to be a market here."
      ],
      correcta: 1,
      explicacion: "Con 'did' el pasado ya está marcado dos veces: en el auxiliar y en 'used'. La forma correcta es 'didn't use to'. Fíjate en que la pregunta de al lado, que también lleva did, sí está bien escrita sin -d."
    },
    {
      id: "ut-cor-02", nivel: "beusedto", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "Todas hablan de madrugar; solo una lo hace con la estructura correcta.",
      opciones: [
        "I'm used to get up early.",
        "I'm used to getting up early.",
        "I use to getting up early.",
        "I used to getting up early."
      ],
      correcta: 1,
      explicacion: "En 'be used to' el 'to' es preposición y pide gerundio. 'I'm used to get up' es el error de infinitivo, y las otras dos se quedan sin el verbo be."
    },
    {
      id: "ut-cor-03", nivel: "beusedto", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Cuidado: una de ellas solo tendría sentido como pasiva de 'use'.",
      opciones: [
        "She's used to working under pressure.",
        "She's getting used to working nights.",
        "She's used to work under pressure.",
        "She used to work nights."
      ],
      correcta: 2,
      explicacion: "'She's used to work' con el sentido de 'está acostumbrada' está mal: falta el gerundio. Solo funcionaría si 'she' fuera una máquina que se usa para trabajar bajo presión."
    },
    {
      id: "ut-cor-04", nivel: "mezcla", tipo: "corrige",
      consigna: "¿Cuál describe un hábito pasado que ya no ocurre?",
      enunciado: "Todas hablan de conducir por la izquierda. Solo una dice que fue un hábito y se acabó.",
      opciones: [
        "I'm used to driving on the left.",
        "I used to drive on the left.",
        "I got used to driving on the left.",
        "I'll get used to driving on the left."
      ],
      correcta: 1,
      explicacion: "La primera es estar acostumbrado ahora; la tercera, haberse acostumbrado; la cuarta, un proceso futuro. Solo 'I used to drive' implica que antes lo hacías y ya no."
    },
    {
      id: "ut-cor-05", nivel: "usedto", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Aquí se trata de la diferencia entre 'used to' y 'would'.",
      opciones: [
        "He would walk to work every morning.",
        "He would have a beard in those days.",
        "He used to have a beard in those days.",
        "He used to walk to work every morning."
      ],
      correcta: 1,
      explicacion: "'Would' vale para hábitos pasados de acción, pero no para estados. Una barba es un estado: ahí solo funciona 'used to have'. Es la razón por la que 'would' nunca sustituye a 'used to' en el cien por cien de los casos."
    },
    {
      id: "ut-cor-06", nivel: "getusedto", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "Las cuatro empiezan igual; solo una termina bien.",
      opciones: [
        "It took me a while to get used to live alone.",
        "It took me a while to get used to living alone.",
        "It took me a while to be used to living alone.",
        "It took me a while to use to live alone."
      ],
      correcta: 1,
      explicacion: "'Get used to + -ing' es el proceso de acostumbrarse, que es lo que encaja con 'took me a while'. 'To be used to' describe el estado final, no el camino, y 'to use to live' no existe."
    },
    {
      id: "ut-cor-07", nivel: "beusedto", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Todas hablan de un cuchillo. Solo una dice algo imposible.",
      opciones: [
        "This knife is used to cut bread.",
        "This knife is used to cutting bread.",
        "This knife is used for cutting bread.",
        "This knife is used to slice bread."
      ],
      correcta: 1,
      explicacion: "La pasiva de 'use' lleva to + infinitivo o for + -ing, nunca 'to + -ing'. 'Is used to cutting' querría decir que el cuchillo está acostumbrado a cortar pan."
    },
    {
      id: "ut-cor-08", nivel: "beusedto", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "Todas quieren decir 'no estoy acostumbrado a conducir con nieve'.",
      opciones: [
        "I'm not used to drive in the snow.",
        "I'm not used to driving in the snow.",
        "I don't used to drive in the snow.",
        "I'm not use to driving in the snow."
      ],
      correcta: 1,
      explicacion: "Tres errores distintos en las otras: el infinitivo donde va el gerundio, un 'did' que sobra (be used to no necesita auxiliar para negar) y la pérdida de la -d de 'used'."
    },

    /* ---------------- clasificar ---------------- */

    {
      id: "ut-cl-01", nivel: "usedto", tipo: "clasifica",
      consigna: "¿Qué estructura es?",
      enunciado: "I used to bite my nails when I was a kid.",
      opciones: ["used to", "be used to", "get used to", "pasiva (para)"],
      correcta: 0,
      explicacion: "Hábito pasado de acción que ya no tiene: 'used to'. Aquí también valdría 'would bite', porque es una acción."
    },
    {
      id: "ut-cl-02", nivel: "beusedto", tipo: "clasifica",
      consigna: "¿Qué estructura es?",
      enunciado: "I'm used to the noise now.",
      opciones: ["used to", "be used to", "get used to", "pasiva (para)"],
      correcta: 1,
      explicacion: "Estar acostumbrado, y detrás un sustantivo: 'be used to'. Es un estado, no un proceso ni un hábito."
    },
    {
      id: "ut-cl-03", nivel: "getusedto", tipo: "clasifica",
      consigna: "¿Qué estructura es?",
      enunciado: "You'll get used to the noise.",
      opciones: ["used to", "be used to", "get used to", "pasiva (para)"],
      correcta: 2,
      explicacion: "'Get used to': el proceso de acostumbrarse. Con 'will' apunta a un futuro en el que la adaptación ya habrá ocurrido."
    },
    {
      id: "ut-cl-04", nivel: "beusedto", tipo: "clasifica",
      consigna: "¿Qué estructura es?",
      enunciado: "This button is used to reset the device.",
      opciones: ["used to", "be used to", "get used to", "pasiva (para)"],
      correcta: 3,
      explicacion: "Pasiva de 'use': el botón se usa para reiniciar. Lo delata el infinitivo 'reset' detrás de 'to', que sería imposible si fuera 'estar acostumbrado'."
    },
    {
      id: "ut-cl-05", nivel: "getusedto", tipo: "clasifica",
      consigna: "¿Qué estructura es?",
      enunciado: "She got used to living alone.",
      opciones: ["used to", "be used to", "get used to", "pasiva (para)"],
      correcta: 2,
      explicacion: "'Get used to' en pasado: se acostumbró. Ojo, 'used to live alone' sería otra cosa: vivía sola y ya no."
    },
    {
      id: "ut-cl-06", nivel: "beusedto", tipo: "clasifica",
      consigna: "¿Qué estructura es?",
      enunciado: "We weren't used to so much sun.",
      opciones: ["used to", "be used to", "get used to", "pasiva (para)"],
      correcta: 1,
      explicacion: "'Be used to' en pasado y en negativo: no estábamos acostumbrados. Con 'didn't use to' la frase hablaría de un hábito que no teníamos, y el 'so much sun' pide un estado."
    },
    {
      id: "ut-cl-07", nivel: "usedto", tipo: "clasifica",
      consigna: "¿Qué estructura es?",
      enunciado: "Did you use to live in Monterrey?",
      opciones: ["used to", "be used to", "get used to", "pasiva (para)"],
      correcta: 0,
      explicacion: "'Used to' en pregunta, con use to sin -d. Pregunta por un hábito o una situación pasada, no por una costumbre actual."
    },

    /* ---------------- emparejar ---------------- */

    {
      id: "ut-em-01", nivel: "mezcla", tipo: "empareja",
      consigna: "Une cada frase con lo que significa de verdad. Todas hablan de Veracruz.",
      pares: [
        ["I used to live in Veracruz.", "Vivía allí, pero hace años que no."],
        ["I'm used to living in Veracruz.", "Vivo allí y ya no me cuesta nada."],
        ["I got used to living in Veracruz.", "Me costó, pero me adapté."],
        ["I'm getting used to living in Veracruz.", "Estoy en pleno proceso de adaptarme."],
        ["I used to have a motorbike.", "La tenía y ya no. Con estados solo funciona 'used to'."],
        ["These scissors are used to cut wire.", "Pasiva de 'use': sirven para cortar. Aquí nadie se acostumbra a nada."]
      ],
      explicacion: "Las cuatro primeras se distinguen solo por la estructura, no por el tema: hábito pasado, estado de costumbre, proceso terminado y proceso en marcha. La quinta recuerda que 'would' no sirve para estados, y la sexta que 'be used to + infinitivo' es una pasiva."
    },
    {
      id: "ut-em-02", nivel: "mezcla", tipo: "empareja",
      consigna: "Une cada situación con la forma que le corresponde.",
      pares: [
        ["Lo hacía de niño y ya no lo hago:", "used to + infinitivo"],
        ["Ya no me cuesta nada hacerlo:", "be used to + -ing"],
        ["Estoy en pleno proceso de adaptarme:", "get used to + -ing"],
        ["En negativa y en pregunta:", "did + use to, sin -d"],
        ["Un objeto que sirve para un fin:", "be used to + infinitivo (pasiva)"],
        ["Estados pasados como tener, ser o conocer:", "used to, nunca would"]
      ],
      pista: "Dos de las seis respuestas son 'be used to', pero con complementos distintos.",
      explicacion: "Este es el mapa completo del tema. Si aciertas esta, las demás son variaciones: el problema nunca es la traducción, es qué lleva detrás el 'to'."
    },

    /* ---------------- producción libre ---------------- */

    {
      id: "ut-pr-01", nivel: "usedto", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Escribe una frase con 'used to' sobre algo que hacías hace años y ya no haces.",
      modelos: [
        "I used to walk to school every morning, even when it was cold.",
        "I used to write everything by hand until I bought my first laptop."
      ],
      explicacion: "Solo pasado y solo 'used to': con eso ya dices que ya no. Añadir 'but now I don't' no es incorrecto, simplemente repite lo que la estructura ya implica."
    },
    {
      id: "ut-pr-02", nivel: "mezcla", tipo: "produce",
      consigna: "Contraste.",
      enunciado: "Escribe dos frases sobre lo mismo, una con 'used to' (antes) y otra con 'be used to' (ahora acostumbrado). Tema libre: madrugar, el café, el frío…",
      modelos: [
        "I used to hate mornings; now I'm used to getting up at half five.",
        "I used to drink tea; now I'm used to strong coffee with no sugar."
      ],
      explicacion: "La primera habla de lo que hacías y dejaste; la segunda, de lo que ya no te cuesta. No son el mismo eje: 'used to' es pasado cerrado, 'be used to' es un estado y puede ir en cualquier tiempo."
    },
    {
      id: "ut-pr-03", nivel: "getusedto", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Escribe una frase sobre algo que te costó acostumbrarte a hacer, con 'get used to'.",
      modelos: [
        "It took me months to get used to writing with my left hand after the accident.",
        "I'm still getting used to working with a second screen."
      ],
      explicacion: "El proceso pide 'get used to + -ing'. Si sabes cuándo terminó, ciérralo en pasado: 'I got used to it eventually' o 'I had got used to it by then'."
    },
    {
      id: "ut-pr-04", nivel: "usedto", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Escribe una pregunta con 'use to' y su respuesta negativa.",
      modelos: [
        "Did you use to play the guitar? — No, I didn't use to play anything.",
        "Did she use to work nights? — No, she didn't use to work at all."
      ],
      explicacion: "Aquí se mide el detalle que casi nadie escribe bien: 'did' ya lleva el pasado, así que 'use to' va sin -d en la pregunta y en la negativa."
    },
    {
      id: "ut-pr-05", nivel: "beusedto", tipo: "produce",
      consigna: "Trampa de significado.",
      enunciado: "Escribe una frase con 'is used to + infinitivo' sobre un objeto que sirve para algo, y comprueba que no se puede leer como 'estar acostumbrado'.",
      modelos: [
        "This key is used to open the storage room.",
        "The small brush is used to clean the print head."
      ],
      explicacion: "Es la pasiva de 'use': se usa para. Si escribes 'is used to opening', la llave pasa a estar acostumbrada a abrir puertas, que es exactamente la confusión que este mazo intenta desmontar."
    }
  ]
});


/* ======================= subject-verb agreement =======================
   Concordancia sujeto-verbo en los casos donde el oído engaña: el sujeto
   real casi nunca está pegado al verbo. Regla de oro del mazo: identificar
   el NÚCLEO del sujeto antes de mirar el verbo. Evito a propósito los casos
   donde el inglés acepta las dos formas (none of the students is/are,
   a variety of X is/are, colectivos con BrE/AmE), salvo que las liste como
   alternativas válidas en un hueco. */
window.BANCO.push({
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
  ordenNiveles: ["intercalado", "conjuncion", "cuantificador", "colectivo", "relativo", "trampas"],

  chuleta: [
    {
      titulo: "Primero busca el núcleo",
      formula: "The box of chocolates IS on the table",
      nota: "Todo lo que se mete entre el sujeto y el verbo no cuenta: 'of + plural', 'that + frase', 'together with', 'as well as', 'along with', 'including'. Quita ese trozo y lee la frase corta: si suena raro con plural, va singular."
    },
    {
      titulo: "A number of vs the number of",
      formula: "A number of people ARE waiting · The number of people IS growing",
      nota: "'A number of' equivale a 'varios': verbo plural. 'The number' es la cifra, un solo dato: verbo singular. Solo cambia el artículo y cambia el verbo; es la trampa más rentable del tema."
    },
    {
      titulo: "and · or · nor",
      formula: "Bread and butter IS · Neither the boss nor the workers WERE told",
      nota: "'And' suma sujetos → plural, salvo que las dos cosas formen una sola idea (bread and butter, fish and chips, bacon and eggs). Con 'or', 'nor', 'either…or' y 'not only…but also' manda el sujeto MÁS CERCANO al verbo, no el primero."
    },
    {
      titulo: "Cuantificadores",
      formula: "Each of the + plural → verbo singular · Many a politician HAS",
      nota: "Each, every, either, neither, everyone, somebody: singular, aunque el complemento sea plural. 'Many a + sustantivo singular' significa 'muchos' pero lleva verbo singular. 'Half of the cake is' frente a 'half of the students are': depende de lo que haya detrás, no de 'half'."
    },
    {
      titulo: "Colectivos y falsos plurales",
      formula: "The police ARE · The news IS · Twenty miles IS",
      nota: "'Police' es siempre plural. 'News', 'physics', 'mathematics', 'economics' acaban en -s y son singulares. Países en plural ('the United States', 'the Netherlands') son singulares. Distancias, dinero y tiempo se leen como una unidad: 'ten dollars is', 'three hours is'."
    },
    {
      titulo: "Relativos e inversión",
      formula: "There ARE three reasons · one of those who REFUSE · the only one who REFUSES",
      nota: "En 'there is/are' el verbo concuerda con lo que viene después. Con 'one of those who' el relativo apunta al grupo (plural), pero con 'the only one of those who' apunta solo a esa persona (singular). Ese 'only' lo cambia todo."
    },
    {
      titulo: "Los cuatro errores que más cuestan",
      formula: "The box of chocolates are ✗ · The police is ✗ · The news were ✗ · Each of the students have ✗",
      nota: "Casi siempre falla lo mismo: se coge el número del sustantivo más cercano en vez del núcleo del sujeto. Antes de decidir el verbo, subraya mentalmente el sujeto y tapa el resto de la frase."
    }
  ],

  items: [

    /* ---------------- opción múltiple ---------------- */

    {
      id: "sva-op-01", nivel: "intercalado", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "The box of chocolates that my sister sent me ___ still on the kitchen table.",
      opciones: ["is", "are", "were", "have been"],
      correcta: 0,
      pista: "Tapa todo lo que hay entre 'box' y el hueco. ¿Qué queda?",
      explicacion: "El sujeto es 'the box', no 'chocolates'. Todo el bloque 'of chocolates that my sister sent me' es complemento del sustantivo y no cuenta para la concordancia. Lee 'The box … is on the table' y el plural desaparece."
    },
    {
      id: "sva-op-02", nivel: "intercalado", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "One of my closest friends ___ a pilot for Aeroméxico.",
      opciones: ["is", "are", "were", "have been"],
      correcta: 0,
      explicacion: "Con 'one of + plural' el núcleo es 'one': singular. El plural ('friends') vive dentro del complemento, igual que 'chocolates' en el ejercicio anterior. Es el mismo mecanismo con otra ropa."
    },
    {
      id: "sva-op-03", nivel: "cuantificador", tipo: "opcion",
      consigna: "Elige la combinación correcta.",
      enunciado: "___ of the complaints ___ been resolved since the update.",
      opciones: ["A number / have", "The number / has", "A number / has", "The number / have"],
      correcta: 0,
      explicacion: "'A number of' = varios → verbo plural: a number of complaints have been resolved. 'The number of' sería la cifra, y una cifra no se resuelve, así que además del verbo falla el sentido."
    },
    {
      id: "sva-op-04", nivel: "cuantificador", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "The number of complaints about the new app ___ doubled since January.",
      opciones: ["has", "have", "were", "are"],
      correcta: 0,
      explicacion: "'The number' es un solo dato: la cifra. Verbo singular. Si escribes 'have' estás contagiándote de 'complaints', que es el complemento, no el sujeto."
    },
    {
      id: "sva-op-05", nivel: "conjuncion", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "Bread and butter ___ all I had for dinner, and I'm still hungry.",
      opciones: ["was", "were", "have been", "are"],
      correcta: 0,
      explicacion: "Dos sustantivos que forman una sola idea (una sola cosa que se come) → verbo singular. Con 'were' estarías diciendo que había dos platos distintos. Lo mismo pasa con 'fish and chips is' o 'bacon and eggs is'."
    },
    {
      id: "sva-op-06", nivel: "conjuncion", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "Neither the manager nor the employees ___ informed about the change.",
      opciones: ["were", "was", "is", "has been"],
      correcta: 0,
      explicacion: "Con 'neither…nor' el verbo concuerda con el sujeto MÁS CERCANO, que aquí es 'the employees' (plural) → were. Si el orden fuera 'Neither the employees nor the manager', tocaría 'was'. El orden no es un detalle."
    },
    {
      id: "sva-op-07", nivel: "conjuncion", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "Not only the students but also the teacher ___ surprised by the result.",
      opciones: ["was", "were", "have been", "are"],
      correcta: 0,
      explicacion: "Misma mecánica que 'neither…nor': manda el sujeto más próximo al verbo, aquí 'the teacher' → was. Lo intuitivo sería plural por 'the students', y justo por eso se falla."
    },
    {
      id: "sva-op-08", nivel: "colectivo", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "The police ___ looking for a man in his forties.",
      opciones: ["are", "is", "was", "has been"],
      correcta: 0,
      explicacion: "'Police' es plural siempre en inglés, aunque en español digamos 'la policía' en singular. De ahí el error típico de hispanohablantes: 'the police is'. Nunca lleva artículo en singular para referirse al cuerpo."
    },
    {
      id: "sva-op-09", nivel: "colectivo", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "The news about the merger ___ worse than we expected.",
      opciones: ["was", "were", "have been", "are"],
      correcta: 0,
      explicacion: "'News' termina en -s pero es incontable y singular: the news is/was. Igual que 'physics', 'mathematics' y 'economics', que son nombres de disciplina y no plurales."
    },
    {
      id: "sva-op-10", nivel: "colectivo", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "Twenty miles ___ a long way to walk in this heat.",
      opciones: ["is", "are", "were", "have been"],
      correcta: 0,
      explicacion: "Distancias, cantidades de dinero y periodos de tiempo se leen como una sola unidad → singular: twenty miles is, ten dollars is, three hours is. El número no manda; manda la magnitud."
    },
    {
      id: "sva-op-11", nivel: "relativo", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "There ___ three reasons why I don't trust that report.",
      opciones: ["are", "is", "was", "has been"],
      correcta: 0,
      explicacion: "En 'there is/are' el verbo concuerda con lo que viene DESPUÉS, porque el sujeto real está ahí: 'three reasons' → are. Es la única estructura del inglés donde el sujeto va detrás del verbo y por eso se atropella tanto."
    },
    {
      id: "sva-op-12", nivel: "relativo", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "She is the only one of the finalists who ___ ever won a national title.",
      opciones: ["has", "have", "were", "are"],
      correcta: 0,
      explicacion: "El 'only' lo decide todo. Con 'the only one of the finalists who has won', el relativo apunta solo a ella. Sin 'only' ('one of the finalists who have won') hablaría de varios finalistas ganadores. Compara con el ejercicio de hueco sobre 'those people who refuse'."
    },
    {
      id: "sva-op-13", nivel: "cuantificador", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "Each of the applicants ___ to submit two references.",
      opciones: ["has", "have", "are", "were"],
      correcta: 0,
      explicacion: "'Each of + plural' → verbo singular. El plural del complemento no contagia: cada uno, individualmente, tiene que entregar dos referencias."
    },
    {
      id: "sva-op-14", nivel: "cuantificador", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "Many a politician ___ promised to fix the roads and then forgotten about it.",
      opciones: ["has", "have", "were", "are"],
      correcta: 0,
      explicacion: "'Many a + sustantivo singular' significa 'muchos', pero es una estructura formal con verbo SINGULAR: many a politician has. Aquí no manda el sentido, manda la forma."
    },

    /* ---------------- completar ---------------- */

    {
      id: "sva-hu-01", nivel: "intercalado", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "One of the reasons we moved ___ (be) the noise.",
      respuestas: [["was"]],
      explicacion: "El sujeto es 'one'. 'Of the reasons we moved' es complemento. Singular."
    },
    {
      id: "sva-hu-02", nivel: "intercalado", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "The collection of letters that she donated to the archive ___ (contain) some surprises.",
      respuestas: [["contains"]],
      pista: "Quita 'of letters that she donated to the archive' y vuelve a leer.",
      explicacion: "Sujeto: 'the collection' (singular) → contains, con -s. El 'letters' está dentro del complemento y una relativa de por medio no cambia nada."
    },
    {
      id: "sva-hu-03", nivel: "cuantificador", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "None of the information you sent me ___ (be) accurate.",
      respuestas: [["is", "was"]],
      explicacion: "'Information' es incontable → singular. Con 'none of + incontable' el verbo va en singular. Con contables en plural, en cambio, 'none of the students are' se acepta y se oye mucho."
    },
    {
      id: "sva-hu-04", nivel: "cuantificador", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "Half of the cake ___ (be) gone, and it's only eleven.",
      respuestas: [["is"]],
      explicacion: "Después de 'half of' el verbo depende de lo que venga detrás: 'half of the cake is' (incontable) frente a 'half of the students are' (plural). La palabra 'half' no decide nada."
    },
    {
      id: "sva-hu-05", nivel: "cuantificador", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "Each of the three candidates ___ (have) to give a five-minute pitch.",
      respuestas: [["has"]],
      explicacion: "'Each of + plural' → singular, y la -s del verbo es la que delata la concordancia: each … has."
    },
    {
      id: "sva-hu-06", nivel: "conjuncion", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "Neither the tenants nor the landlord ___ (know) about the leak yet.",
      respuestas: [["knows"]],
      pista: "Olvida el primer sujeto y mira el que está pegado al verbo.",
      explicacion: "Con 'neither…nor' manda el sujeto más cercano: 'the landlord' → knows. Si el orden fuera 'Neither the landlord nor the tenants', sería 'know'."
    },
    {
      id: "sva-hu-07", nivel: "conjuncion", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "Fish and chips ___ (be) the most expensive thing on that menu.",
      respuestas: [["is"]],
      explicacion: "Un solo plato → singular. Con 'and' lo normal es plural, pero estas parejas fijas (fish and chips, bread and butter, bacon and eggs) funcionan como una unidad."
    },
    {
      id: "sva-hu-08", nivel: "colectivo", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "Physics ___ (be) the subject I failed last term.",
      respuestas: [["was"]],
      explicacion: "Los nombres de disciplina acaban en -s y son singulares: physics was. Y el verbo va en pasado porque 'last term' cierra el tiempo."
    },
    {
      id: "sva-hu-09", nivel: "colectivo", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "The United States ___ (have) a population of about 340 million.",
      respuestas: [["has"]],
      explicacion: "Un país es un solo país aunque su nombre esté en plural: the United States has. Lo mismo con the Netherlands o the Philippines."
    },
    {
      id: "sva-hu-10", nivel: "relativo", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "There ___ (be) a few things I'd like to clarify before we sign.",
      respuestas: [["are"]],
      explicacion: "En 'there is/are' manda el sustantivo que sigue: 'a few things' → are. Con 'there is' la frase se cae justo después del hueco."
    },
    {
      id: "sva-hu-11", nivel: "relativo", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "He is one of those people who ___ (refuse) to admit they're wrong.",
      respuestas: [["refuse"]],
      pista: "¿Quién se niega: él o esas personas?",
      explicacion: "'Who' apunta a 'those people' (plural) → refuse. El contraste está en sva-op-12: con 'the only one of those people who refuses' sería singular, porque el 'only' aísla a una sola persona."
    },
    {
      id: "sva-hu-12", nivel: "intercalado", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "The quality of the recordings, together with the price of the tickets, ___ (make) me doubt the whole project.",
      respuestas: [["makes"]],
      explicacion: "'Together with' no suma sujetos como hace 'and': el sujeto sigue siendo 'the quality' (singular) → makes. Con 'and' ('the quality and the price make') sí sería plural y la frase diría otra cosa."
    },
    {
      id: "sva-hu-13", nivel: "colectivo", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "Ten minutes ___ (be) all I need to explain it.",
      respuestas: [["is"]],
      explicacion: "Periodo de tiempo leído como bloque → singular. Como en 'twenty miles is' o 'ten dollars is'."
    },

    /* ---------------- detectar el error ---------------- */

    {
      id: "sva-cor-01", nivel: "intercalado", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Tres concuerdan bien. Una se deja contagiar por el plural.",
      opciones: [
        "The box of chocolates is on the table.",
        "The boxes of chocolates are on the table.",
        "The box of chocolates are on the table.",
        "A box of chocolates was on the table."
      ],
      correcta: 2,
      explicacion: "El sujeto es 'the box'. Que el complemento sea plural no cambia nada. En la segunda opción el sujeto sí es plural ('the boxes') y por eso lleva 'are': eso está bien."
    },
    {
      id: "sva-cor-02", nivel: "colectivo", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "Todas hablan del mismo cuerpo policial.",
      opciones: [
        "The police is investigating the robbery.",
        "The police are investigating the robbery.",
        "The police was investigating the robbery.",
        "The polices are investigating the robbery."
      ],
      correcta: 1,
      explicacion: "'Police' es plural siempre: the police are. Y 'polices' no existe como sustantivo; el plural de 'policy' (política, póliza) sí es 'policies', que es otra palabra."
    },
    {
      id: "sva-cor-03", nivel: "cuantificador", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Tres respetan la regla de 'a number of' / 'the number of'.",
      opciones: [
        "A number of problems have appeared.",
        "The number of problems has increased.",
        "A number of problems has appeared.",
        "The number of problems is worrying."
      ],
      correcta: 2,
      explicacion: "'A number of + plural' va con verbo plural: han aparecido varios problemas, no 'ha aparecido'. El singular solo entra cuando el sujeto es 'the number'."
    },
    {
      id: "sva-cor-04", nivel: "conjuncion", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "Fíjate en el orden de los sujetos y en la pareja de conjunciones.",
      opciones: [
        "Neither the driver nor the passengers was hurt.",
        "Neither the driver nor the passengers were hurt.",
        "Neither the driver or the passengers were hurt.",
        "Neither the driver nor the passengers is hurt."
      ],
      correcta: 1,
      explicacion: "Sujeto más cercano: 'the passengers' (plural) → were. Además la correlación correcta es 'neither…nor', nunca 'neither…or' (error de cruce con 'either…or')."
    },
    {
      id: "sva-cor-05", nivel: "colectivo", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Las cuatro acaban en -s. Solo una concuerda mal.",
      opciones: [
        "The news were worse than expected.",
        "The news was worse than expected.",
        "Mathematics is my weakest subject.",
        "The Netherlands has a new prime minister."
      ],
      correcta: 0,
      explicacion: "'News' es singular: the news was. Las otras tres siguen la misma lógica: disciplinas y países con nombre en plural funcionan como singular."
    },
    {
      id: "sva-cor-06", nivel: "relativo", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "El verbo tiene que mirar hacia delante, no hacia 'there'.",
      opciones: [
        "There are three reasons for the delay.",
        "There is three reasons for the delay.",
        "There were three reasons for the delay.",
        "There are several reasons for the delay."
      ],
      correcta: 1,
      explicacion: "En 'there is/are' el sujeto real va después del verbo: 'three reasons' → are. 'There' no es el sujeto, es un hueco gramatical."
    },
    {
      id: "sva-cor-07", nivel: "cuantificador", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "'Each' es el sujeto de las cuatro. Solo una lo trata como singular.",
      opciones: [
        "Each of the students have a badge.",
        "Each of the students has a badge.",
        "Each of the student has a badge.",
        "Each of the students having a badge."
      ],
      correcta: 1,
      explicacion: "'Each of + plural' → verbo singular. La tercera falla por otro motivo: después de 'of' el sustantivo va en plural ('the students'), aunque el verbo sea singular."
    },
    {
      id: "sva-cor-08", nivel: "conjuncion", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Los cuatro son pares que forman una sola cosa.",
      opciones: [
        "Bacon and eggs is my favourite breakfast.",
        "Bread and butter were all we had.",
        "Fish and chips is on the menu.",
        "Two and two is four."
      ],
      correcta: 1,
      explicacion: "Cuando el par es una sola unidad (un plato, una operación) el verbo va en singular: 'bread and butter was'. La segunda se escapa de la regla que cumplen las otras tres."
    },
    {
      id: "sva-cor-09", nivel: "relativo", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "Aquí no hay ningún 'only': piensa a qué se refiere 'who'.",
      opciones: [
        "She is one of the few students who has read the whole book.",
        "She is one of the few students who have read the whole book.",
        "She is one of the few students who has been read the whole book.",
        "She is one of the few students who have readed the whole book."
      ],
      correcta: 1,
      explicacion: "'Who' apunta a 'the few students' (plural) → have read. Solo pasaría a singular si dijeras 'the only one of the few students who has read'. Y 'readed' no existe: read-read-read."
    },

    /* ---------------- clasificar ---------------- */

    {
      id: "sva-cl-01", nivel: "intercalado", tipo: "clasifica",
      consigna: "¿Qué tipo de trampa es?",
      enunciado: "The box of chocolates is on the table.",
      opciones: ["Frase intercalada", "Cuantificador", "Colectivo o unidad", "Relativo o inversión"],
      correcta: 0,
      explicacion: "El plural aparece en un complemento entre el sujeto y el verbo. Es la trampa de intercalado, la madre de todas."
    },
    {
      id: "sva-cl-02", nivel: "colectivo", tipo: "clasifica",
      consigna: "¿Qué tipo de trampa es?",
      enunciado: "The police are outside.",
      opciones: ["Frase intercalada", "Cuantificador", "Colectivo o unidad", "Relativo o inversión"],
      correcta: 2,
      explicacion: "'Police' es una palabra de forma singular y significado plural: colectivo. Entra en el mismo saco que 'the news is' o 'the United States has', aunque cada una vaya por un motivo distinto."
    },
    {
      id: "sva-cl-03", nivel: "cuantificador", tipo: "clasifica",
      consigna: "¿Qué tipo de trampa es?",
      enunciado: "Each of the players has a locker.",
      opciones: ["Frase intercalada", "Cuantificador", "Colectivo o unidad", "Relativo o inversión"],
      correcta: 1,
      explicacion: "'Each of + plural' → singular. La trampa no es el complemento, es el cuantificador que obliga a mirar el verbo en singular aunque haya veinte jugadores."
    },
    {
      id: "sva-cl-04", nivel: "relativo", tipo: "clasifica",
      consigna: "¿Qué tipo de trampa es?",
      enunciado: "There are three ways to do this.",
      opciones: ["Frase intercalada", "Cuantificador", "Colectivo o unidad", "Relativo o inversión"],
      correcta: 3,
      explicacion: "El sujeto va detrás del verbo. Es la misma mecánica que en las relativas, donde el verbo depende de a qué se refiere el pronombre: hay que mirar fuera del sitio donde uno espera el sujeto."
    },
    {
      id: "sva-cl-05", nivel: "colectivo", tipo: "clasifica",
      consigna: "¿Qué tipo de trampa es?",
      enunciado: "Twenty miles is a long walk.",
      opciones: ["Frase intercalada", "Cuantificador", "Colectivo o unidad", "Relativo o inversión"],
      correcta: 2,
      explicacion: "Cantidad leída como una unidad. Junto con 'the news is' y 'the police are' forma el grupo de las palabras cuyo número no coincide con su forma."
    },
    {
      id: "sva-cl-06", nivel: "intercalado", tipo: "clasifica",
      consigna: "¿Qué tipo de trampa es?",
      enunciado: "The manager, together with his team, was late.",
      opciones: ["Frase intercalada", "Cuantificador", "Colectivo o unidad", "Relativo o inversión"],
      correcta: 0,
      explicacion: "'Together with' no suma: el sujeto es 'the manager'. Es intercalado con otra fórmula, como 'as well as' o 'along with'. Con 'and' la frase sería plural."
    },
    {
      id: "sva-cl-07", nivel: "relativo", tipo: "clasifica",
      consigna: "¿Qué tipo de trampa es?",
      enunciado: "She is the only one of them who has finished.",
      opciones: ["Frase intercalada", "Cuantificador", "Colectivo o unidad", "Relativo o inversión"],
      correcta: 3,
      explicacion: "El verbo depende de a qué apunta 'who', y el 'only' lo restringe a una sola persona. Es la trampa de relativos en su versión más fina."
    },
    {
      id: "sva-cl-08", nivel: "cuantificador", tipo: "clasifica",
      consigna: "¿Qué tipo de trampa es?",
      enunciado: "Many a student has failed this exam.",
      opciones: ["Frase intercalada", "Cuantificador", "Colectivo o unidad", "Relativo o inversión"],
      correcta: 1,
      explicacion: "'Many a + singular' es un cuantificador formal con verbo singular. Significa 'muchos', pero la forma manda: has."
    },

    /* ---------------- emparejar ---------------- */

    {
      id: "sva-em-01", nivel: "trampas", tipo: "empareja",
      consigna: "Une cada frase con la razón por la que el verbo va así.",
      pares: [
        ["The box of chocolates IS on the table", "El núcleo es 'box'; el complemento en plural no manda."],
        ["A number of people ARE waiting", "'A number of' equivale a 'varios' → plural."],
        ["The number of people IS growing", "'The number' es la cifra, un solo dato → singular."],
        ["The police ARE looking for him", "Palabra siempre plural, aunque en español no lleve -s."],
        ["The news IS bad", "Termina en -s pero es singular, como 'physics'."],
        ["Ten dollars IS too much", "Cantidad de dinero leída como una unidad."],
        ["Neither the boss nor the workers WERE told", "Manda el sujeto más cercano: 'the workers'."],
        ["One of my friends IS a pilot", "'One of + plural' → el núcleo es 'one'."]
      ],
      explicacion: "Ocho frases, seis reglas distintas. Si tienes clara la diferencia entre 'a number of' y 'the number of', ya tienes media asignatura: es la única pareja del mazo donde el verbo cambia solo por un artículo."
    },
    {
      id: "sva-em-02", nivel: "trampas", tipo: "empareja",
      consigna: "Une cada sujeto con el verbo que le corresponde.",
      pares: [
        ["The number of complaints", "has grown since the update."],
        ["A number of complaints", "have grown since the update."],
        ["Neither the manager nor the employees", "were told about the change."],
        ["Each of the applicants", "has been interviewed twice."],
        ["The police", "are still investigating the robbery."],
        ["Physics", "is the subject I failed."],
        ["Three hours", "is too long for a single session."]
      ],
      pista: "Dos empiezan casi igual. La diferencia está en el artículo.",
      explicacion: "Los dos primeros pares son el mismo sustantivo con dos artículos distintos y dos verbos distintos. Los demás son coletillas del tema: 'nearest subject', 'each of', colectivo plural, disciplina en -s y unidad de tiempo."
    },

    /* ---------------- producción libre ---------------- */

    {
      id: "sva-pr-01", nivel: "intercalado", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Escribe una frase con sujeto singular y un complemento en plural entre el sujeto y el verbo (algo como 'the list of…', 'the film about…').",
      modelos: [
        "The list of people invited to the wedding is longer than we thought.",
        "The documentary about the two brothers is worth watching."
      ],
      explicacion: "Lo que se prueba aquí es que el complemento no arrastre al verbo. Si te sale un plural en el verbo, busca el núcleo del sujeto y vuelve a empezar."
    },
    {
      id: "sva-pr-02", nivel: "cuantificador", tipo: "produce",
      consigna: "Contraste.",
      enunciado: "Escribe dos frases: una con 'a number of' y otra con 'the number of', cada una con su verbo bien concordado.",
      modelos: [
        "A number of students have complained about the schedule.",
        "The number of students complaining about the schedule has doubled."
      ],
      explicacion: "Si las dos te salen con el mismo verbo, aún no tienes la regla: 'a number of' = varios (plural), 'the number of' = la cifra (singular)."
    },
    {
      id: "sva-pr-03", nivel: "conjuncion", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Escribe una frase con 'neither…nor' en la que el sujeto más cercano al verbo sea PLURAL.",
      modelos: [
        "Neither the director nor the actors were available for the interview.",
        "Neither the recipe nor the ingredients were any good."
      ],
      explicacion: "Cuidado con el orden: si el sujeto cercano es singular, el verbo también. La prueba de fuego es cambiar el orden y ver si el verbo cambia contigo."
    },
    {
      id: "sva-pr-04", nivel: "relativo", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Escribe una frase con 'there is' y otra con 'there are', y explica en voz alta por qué cada una lleva ese verbo.",
      modelos: [
        "There is a problem with the invoice.",
        "There are two problems with the invoice."
      ],
      explicacion: "En 'there is/are' el verbo concuerda con lo que viene después. Si dudas, di la frase al revés: 'two problems are there' suena mal, pero te dice cuál es el sujeto."
    },
    {
      id: "sva-pr-05", nivel: "colectivo", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Escribe una frase con uno de estos sujetos: 'the police', 'the news', 'physics' o una cantidad de dinero o tiempo.",
      modelos: [
        "The police have arrested two suspects.",
        "The news about the strike is not good.",
        "Twenty euros is too much for a sandwich."
      ],
      explicacion: "Aquí lo que se practica es no fiarse de la forma de la palabra. 'Police' no lleva -s y es plural; 'news' lleva -s y es singular; 'twenty euros' es plural en apariencia y singular en la práctica."
    }
  ]
});


/* ======================= word form =======================
   El error típico de examen: la palabra existe en la familia correcta pero
   en la categoría equivocada. Los ítems difíciles no son los de sufijo obvio
   (-tion, -ly) sino los que engañan por forma: hard/hardly, late/lately,
   friendly (adjetivo con -ly), y los verbos de los sentidos + adjetivo. */
window.BANCO.push({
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
      titulo: "Qué modifica a qué",
      formula: "adjetivo → sustantivo · adverbio → verbo, adjetivo u otro adverbio",
      nota: "Antes de elegir, mira a qué palabra acompaña el hueco. 'a ___ lawyer' pide adjetivo; 'he speaks ___' pide adverbio; '___ well' pide otro adverbio (extremely well, no extreme well)."
    },
    {
      titulo: "Verbos de los sentidos",
      formula: "The soup tastes BAD · She looks TIRED · It smells GOOD",
      nota: "Taste, smell, look, feel, sound y seem son verbos de estado: piden ADJETIVO, porque describen al sujeto, no cómo se hace la acción. 'The soup tastes badly' significa que la sopa tiene mal gusto táctil, y no es lo que quieres decir."
    },
    {
      titulo: "Los adverbios que no llevan -ly",
      formula: "hard · fast · late · near · high · well",
      nota: "Cada uno tiene un doble en -ly con OTRO significado: hardly = apenas, lately = últimamente, nearly = casi, highly = muy/sumamente, well ≠ good. Este es el grupo que más se falla."
    },
    {
      titulo: "Adjetivos que acaban en -ly",
      formula: "friendly · lovely · lonely · silly · likely · daily",
      nota: "Acaban en -ly pero son adjetivos, y no existe 'friendlily' ni 'lovelily'. Van con sustantivo o detrás de un verbo de estado: a friendly smile, she seems friendly."
    },
    {
      titulo: "-ing o -ed",
      formula: "The film is BORING · I am BORED",
      nota: "-ing describe la causa (lo que aburre); -ed describe el efecto en la persona (quien se aburre). Si dudas, prueba con 'by': 'I am bored by the film' funciona; 'the film is bored by me' no."
    },
    {
      titulo: "Familias que se confunden",
      formula: "success / successful / successfully · advice (no contable) / advise (verbo)",
      nota: "De un mismo lexema salen cuatro palabras y solo una encaja en cada hueco. Y ojo con los pares que cambian de significado: economic (económico, de la economía) ≠ economical (que ahorra); sensible (sensato) ≠ sensitive (sensible)."
    }
  ],

  items: [
    {
      id: "wf-op-01", nivel: "wf-adv", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "He's been working ___ on that report since Monday, so don't disturb him.",
      opciones: ["hard", "hardly", "hardness", "hardy"],
      correcta: 0,
      explicacion: "'Hard' es adverbio y adjetivo a la vez, sin -ly. 'Hardly' significa 'apenas': si escribes 'working hardly' dices que casi no trabaja, justo lo contrario de lo que quieres avisar."
    },
    {
      id: "wf-op-02", nivel: "wf-adv", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "I haven't seen him ___, so I don't know how he's doing.",
      opciones: ["lately", "late", "later", "latest"],
      correcta: 0,
      explicacion: "'Lately' = últimamente. 'Late' es tarde, 'later' es después y 'latest' es lo más reciente. Cuatro palabras que salen del mismo adjetivo y no significan lo mismo."
    },
    {
      id: "wf-op-03", nivel: "wf-adv", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "That coffee tastes ___, did you forget the sugar?",
      opciones: ["bitter", "bitterly", "bitterness", "bitterly enough"],
      correcta: 0,
      explicacion: "Verbo de los sentidos + adjetivo: el adjetivo describe al sujeto (el café), no la manera de realizar la acción. 'Tastes bitterly' describiría cómo saborea alguien, y no tiene sentido aquí."
    },
    {
      id: "wf-op-04", nivel: "wf-noun", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "The ___ between the two versions is in the final paragraph.",
      opciones: ["difference", "different", "differ", "differently"],
      correcta: 0,
      explicacion: "Detrás de 'the' y como sujeto de la frase hace falta un sustantivo: difference. Las otras tres son la misma familia en adjetivo, verbo y adverbio."
    },
    {
      id: "wf-op-05", nivel: "wf-noun", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "His ___ to the proposal was completely unexpected.",
      opciones: ["objection", "object", "objective", "objectively"],
      correcta: 0,
      explicacion: "'His' + sustantivo + 'to': objection (la objeción). 'Object' significa objeto o el verbo objetar; 'objective' es objetivo en el sentido de meta; 'objectively' es adverbio."
    },
    {
      id: "wf-op-06", nivel: "wf-adv", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "The instructions were ___ clear, so nobody had to ask anything.",
      opciones: ["perfectly", "perfect", "perfection", "perfectness"],
      correcta: 0,
      explicacion: "Para modificar un adjetivo ('clear') hace falta un adverbio: perfectly clear. Con 'perfect' tendrías un adjetivo intentando modificar a otro adjetivo, que es lo mismo que falla en 'extreme well'."
    },
    {
      id: "wf-op-07", nivel: "wf-ly", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "She gave me a ___ smile and walked away without a word.",
      opciones: ["friendly", "friendlily", "friend", "friendliness"],
      correcta: 0,
      pista: "Antes de un sustantivo ('smile') no puede ir un adverbio. Pero cuidado con la terminación.",
      explicacion: "'Friendly' acaba en -ly y aun así es adjetivo, así que encaja antes de un sustantivo. 'Friendlily' no existe; 'friend' es sustantivo y 'friendliness' también."
    },
    {
      id: "wf-op-08", nivel: "wf-noun", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "There was a heated ___ about the budget that lasted two hours.",
      opciones: ["discussion", "discuss", "discussed", "discussing"],
      correcta: 0,
      explicacion: "'A heated' pide sustantivo: discussion. Y atención al detalle: el verbo 'discuss' no lleva 'about' (you discuss something), pero el sustantivo sí lo admite."
    },
    {
      id: "wf-op-09", nivel: "wf-adv", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "He speaks English ___ but writes it beautifully.",
      opciones: ["badly", "bad", "badness", "worse"],
      correcta: 0,
      explicacion: "'Bad' es adjetivo y no puede modificar al verbo. 'Worse' es comparativo y exigiría un término de comparación ('worse than me'), que aquí no existe."
    },
    {
      id: "wf-op-10", nivel: "wf-noun", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "The company has had a ___ year, with record sales in every quarter.",
      opciones: ["phenomenal", "phenomenon", "phenomenally", "phenomena"],
      correcta: 0,
      explicacion: "Antes de un sustantivo ('year') va adjetivo: phenomenal. 'Phenomenon' y 'phenomena' son sustantivos (singular y plural) y 'phenomenally' es adverbio, que modificaría al verbo, no al año."
    },

    {
      id: "wf-hu-01", nivel: "wf-adv", tipo: "hueco",
      consigna: "Completa con la forma correcta de la palabra entre paréntesis.",
      enunciado: "She drives much ___ (careful) than she used to.",
      respuestas: [["more carefully"]],
      explicacion: "El hueco modifica al verbo 'drives' → adverbio, y como hay comparación, 'more carefully'. 'Careful' no puede modificar a un verbo."
    },
    {
      id: "wf-hu-02", nivel: "wf-adv", tipo: "hueco",
      consigna: "Completa con la forma correcta de la palabra entre paréntesis.",
      enunciado: "The report was ___ (surprise) accurate.",
      respuestas: [["surprisingly"]],
      explicacion: "El adverbio modifica al adjetivo 'accurate'. 'Surprising' describiría al informe, no a su precisión."
    },
    {
      id: "wf-hu-03", nivel: "wf-adv", tipo: "hueco",
      consigna: "Completa con la forma correcta de la palabra entre paréntesis.",
      enunciado: "He explained the process ___ (clear).",
      respuestas: [["clearly"]],
      explicacion: "Modifica al verbo 'explained' → adverbio. 'Clear' existe como adverbio en algunos usos ('stand clear'), pero no con un verbo de comunicación."
    },
    {
      id: "wf-hu-04", nivel: "wf-noun", tipo: "hueco",
      consigna: "Completa con la forma correcta de la palabra entre paréntesis.",
      enunciado: "Her ___ (decide) to leave surprised nobody.",
      respuestas: [["decision"]],
      explicacion: "Tras 'her' hace falta sustantivo, y el sufijo cambia la palabra entera: decide → decision. Escribir 'her decide' es el error que este ejercicio caza."
    },
    {
      id: "wf-hu-05", nivel: "wf-noun", tipo: "hueco",
      consigna: "Completa con la forma correcta de la palabra entre paréntesis.",
      enunciado: "The team's ___ (perform) in the final was disappointing.",
      respuestas: [["performance"]],
      explicacion: "El posesivo pide sustantivo: performance. Y el deletreo importa: perform → performance, con -ance."
    },
    {
      id: "wf-hu-06", nivel: "wf-noun", tipo: "hueco",
      consigna: "Completa con la forma correcta de la palabra entre paréntesis.",
      enunciado: "He is a very ___ (success) lawyer.",
      respuestas: [["successful"]],
      explicacion: "Entre 'very' y un sustantivo hace falta adjetivo: successful. 'Success' es el sustantivo y 'succeed' el verbo; ninguno de los dos encaja delante de 'lawyer'."
    },
    {
      id: "wf-hu-07", nivel: "wf-adv", tipo: "hueco",
      consigna: "Completa con la forma correcta de la palabra entre paréntesis.",
      enunciado: "The instructions were ___ (confuse), so we called support.",
      respuestas: [["confusing"]],
      explicacion: "-ing describe la causa: las instrucciones confunden. Con '-ed' (confused) hablarías de cómo se siente alguien."
    },
    {
      id: "wf-hu-08", nivel: "wf-adv", tipo: "hueco",
      consigna: "Completa con la forma correcta de la palabra entre paréntesis.",
      enunciado: "I felt ___ (embarrass) when I forgot her name.",
      respuestas: [["embarrassed"]],
      explicacion: "Aquí el sujeto es la persona que siente, así que va -ed. Si fuera 'the situation was ___', sería 'embarrassing'."
    },
    {
      id: "wf-hu-09", nivel: "wf-noun", tipo: "hueco",
      consigna: "Completa con la forma correcta de la palabra entre paréntesis.",
      enunciado: "The company reported a ___ (drama) rise in profits.",
      respuestas: [["dramatic"]],
      explicacion: "Antes del sustantivo 'rise' va adjetivo: dramatic. 'Dramatically' modificaría a un verbo ('profits rose dramatically'), no al sustantivo."
    },
    {
      id: "wf-hu-10", nivel: "wf-ly", tipo: "hueco",
      consigna: "Completa con la forma correcta de la palabra entre paréntesis.",
      enunciado: "She passed the exam ___ (easy).",
      respuestas: [["easily"]],
      explicacion: "El adverbio de 'easy' es 'easily', con cambio de terminación. 'Easy' como adverbio existe solo en frases fijas del tipo 'take it easy'."
    },

    {
      id: "wf-cor-01", nivel: "wf-adv", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Tres modifican correctamente; una usa un adjetivo donde va un adverbio.",
      opciones: [
        "She spoke extremely well.",
        "She spoke extreme well.",
        "She spoke very well.",
        "She spoke incredibly well."
      ],
      correcta: 1,
      explicacion: "Para modificar un adverbio ('well') hace falta otro adverbio: extremely, very, incredibly. 'Extreme' es adjetivo y no puede cumplir esa función."
    },
    {
      id: "wf-cor-02", nivel: "wf-ly", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "La diferencia entre estas dos palabras es de significado, no de forma.",
      opciones: [
        "He works hard every day.",
        "He works hardly every day.",
        "He hardly works at all.",
        "He has been working hard all week."
      ],
      correcta: 1,
      explicacion: "'Hardly' significa 'apenas', así que la segunda frase dice que casi no trabaja. El adverbio de 'hard' (con esfuerzo) es 'hard', sin -ly."
    },
    {
      id: "wf-cor-03", nivel: "wf-adv", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "El verbo es 'taste'. Piensa qué describe el adjetivo o adverbio.",
      opciones: [
        "The soup tastes badly.",
        "The soup tastes bad.",
        "The soup tastes badness.",
        "The soup tastes badly bad."
      ],
      correcta: 1,
      explicacion: "Verbo de los sentidos → adjetivo: tastes bad. 'Tastes badly' describiría la manera en que alguien saborea la sopa, que no es lo que quiere decir la frase."
    },
    {
      id: "wf-cor-04", nivel: "wf-noun", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Las cuatro son de la familia de 'success', pero una está en la categoría equivocada.",
      opciones: [
        "She is a successful businesswoman.",
        "She has succeeded in business.",
        "She runs her business very success.",
        "She is successful at what she does."
      ],
      correcta: 2,
      explicacion: "Después de 'very' hace falta adjetivo: 'very successful'. 'Success' es sustantivo y no puede recibir el grado de 'very' en esa posición."
    },
    {
      id: "wf-cor-05", nivel: "wf-adv", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "El sujeto es 'I': la emoción la siente la persona.",
      opciones: [
        "I'm boring with this book.",
        "I'm bored with this book.",
        "I'm bore with this book.",
        "I'm boredom with this book."
      ],
      correcta: 1,
      explicacion: "Quien se aburre es la persona → -ed: bored. 'I'm boring' significa que yo aburro a los demás, un cambio de sentido bastante incómodo."
    },
    {
      id: "wf-cor-06", nivel: "wf-ly", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Todas salen de 'friend'. Una de las formas no existe.",
      opciones: [
        "He is very friendly with the neighbours.",
        "He greeted us friendlily.",
        "He is a friendly guy.",
        "Her friendliness is genuine."
      ],
      correcta: 1,
      explicacion: "'Friendly' es adjetivo aunque acabe en -ly, así que no tiene adverbio en -lily: 'friendlily' no existe. Para esa idea se dice 'in a friendly way'."
    },

    {
      id: "wf-cl-01", nivel: "wf-adv", tipo: "clasifica",
      consigna: "¿Qué categoría de palabra pide el hueco?",
      enunciado: "She spoke ___ well.",
      opciones: ["Adjetivo", "Adverbio", "Sustantivo", "Verbo"],
      correcta: 1,
      explicacion: "'Well' es adverbio, así que lo que lo modifica tiene que ser otro adverbio: extremely, really, perfectly."
    },
    {
      id: "wf-cl-02", nivel: "wf-adv", tipo: "clasifica",
      consigna: "¿Qué categoría de palabra pide el hueco?",
      enunciado: "The soup tastes ___.",
      opciones: ["Adjetivo", "Adverbio", "Sustantivo", "Verbo"],
      correcta: 0,
      explicacion: "Verbo de los sentidos + adjetivo que describe al sujeto: tastes bitter, smells good, looks tired."
    },
    {
      id: "wf-cl-03", nivel: "wf-noun", tipo: "clasifica",
      consigna: "¿Qué categoría de palabra pide el hueco?",
      enunciado: "Her ___ to leave surprised us.",
      opciones: ["Adjetivo", "Adverbio", "Sustantivo", "Verbo"],
      correcta: 2,
      explicacion: "Un posesivo ('her') solo puede ir seguido de sustantivo: her decision, her reaction, her refusal."
    },
    {
      id: "wf-cl-04", nivel: "wf-noun", tipo: "clasifica",
      consigna: "¿Qué categoría de palabra pide el hueco?",
      enunciado: "They ___ the problem in ten minutes.",
      opciones: ["Adjetivo", "Adverbio", "Sustantivo", "Verbo"],
      correcta: 3,
      explicacion: "Entre el sujeto y el objeto hace falta el verbo de la frase: they solved / discussed / fixed the problem."
    },
    {
      id: "wf-cl-05", nivel: "wf-adv", tipo: "clasifica",
      consigna: "¿Qué categoría de palabra pide el hueco?",
      enunciado: "He is a ___ lawyer.",
      opciones: ["Adjetivo", "Adverbio", "Sustantivo", "Verbo"],
      correcta: 0,
      explicacion: "Entre el artículo y el sustantivo va el adjetivo: a brilliant lawyer, a successful lawyer. Un adverbio ahí no cabe."
    },
    {
      id: "wf-cl-06", nivel: "wf-ly", tipo: "clasifica",
      consigna: "¿Qué categoría de palabra pide el hueco?",
      enunciado: "He greeted us ___.",
      opciones: ["Adjetivo", "Adverbio", "Sustantivo", "Verbo"],
      correcta: 1,
      explicacion: "Modifica al verbo 'greeted' → adverbio. Y aquí está la trampa: no puede ser 'friendly', porque 'friendly' es adjetivo pese a la terminación."
    },

    {
      id: "wf-em-01", nivel: "wf-ly", tipo: "empareja",
      consigna: "Une cada contexto con la forma que le corresponde. Ojo con los -ly que no son adverbios.",
      pares: [
        ["The film was ___ (la causa del aburrimiento)", "boring"],
        ["I was ___ during the film", "bored"],
        ["He works ___ (con esfuerzo)", "hard"],
        ["He ___ works at weekends (casi nunca)", "hardly"],
        ["I haven't seen him ___ (últimamente)", "lately"],
        ["He arrived ___ (tarde)", "late"],
        ["She is a ___ person (amable)", "friendly"]
      ],
      pista: "Los tres últimos son los que se fallan: mismo lexema, significados y categorías distintas.",
      explicacion: "Cada par muestra un cambio de categoría, no de tema: -ing frente a -ed, 'hard' frente a 'hardly', 'late' frente a 'lately', y un adjetivo disfrazado de adverbio. Es el mapa del mazo en siete líneas."
    },

    {
      id: "wf-pr-01", nivel: "wf-adv", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Escribe dos frases con verbos de los sentidos (taste, smell, look, feel, sound) y un adjetivo. Nada de adverbios.",
      modelos: [
        "The bread smells wonderful, but it tastes stale.",
        "You look exhausted; did you sleep at all?"
      ],
      explicacion: "Si te sale un adverbio, pregúntate si estás describiendo al sujeto o la manera de hacer algo. En 'it tastes stale' el adjetivo describe el pan."
    },
    {
      id: "wf-pr-02", nivel: "wf-ly", tipo: "produce",
      consigna: "Contraste.",
      enunciado: "Escribe una frase con 'hard' y otra con 'hardly', y comprueba que significan cosas distintas.",
      modelos: [
        "She trained hard for six months and won the race.",
        "She hardly trained, so losing wasn't a surprise."
      ],
      explicacion: "'Hard' = con esfuerzo; 'hardly' = apenas. Si las dos frases te dicen lo mismo, has puesto el adverbio donde no toca."
    }
  ]
});


/* ======================= parallel structure =======================
   La regla es simple de enunciar y difícil de aplicar: todo lo que une
   and/or/but/nor debe pertenecer a la misma categoría gramatical. Los ítems
   se reparten entre forma verbal (gerundio vs infinitivo), categoría de
   palabra y correlativos (not only… but also, neither… nor, rather than). */
window.BANCO.push({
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
      titulo: "La regla en una línea",
      formula: "todo lo unido por and / or / but / nor tiene la misma forma",
      nota: "Si el primer elemento es un gerundio, los demás también; si es un sustantivo, todos sustantivos; si es un adjetivo, todos adjetivos. Basta con mirar la forma del primero y copiarla."
    },
    {
      titulo: "Dónde se rompe más",
      formula: "typing, filing and TO ANSWER ✗ → typing, filing and answering ✓",
      nota: "Casi siempre el tercer elemento, el que queda más lejos de la conjunción y se pierde de vista. Antes de escribir, vuelve al principio de la serie y comprueba la forma del primero."
    },
    {
      titulo: "Correlativos: la pareja es fija",
      formula: "not only… but also · neither… nor · either… or · both… and",
      nota: "No se mezclan: 'neither… or', 'both… or' y 'not only… and' son cruces. Y lo que va después de cada mitad debe ser la misma categoría: not only [sustantivo] but also [sustantivo]."
    },
    {
      titulo: "Rather than y would rather",
      formula: "I'd rather walk than DRIVE · they chose to renovate rather than PULL it down",
      nota: "'Would rather + infinitivo sin to … than + infinitivo sin to'. Con 'rather than' se copia la forma del primer verbo: si es 'to renovate', sigue '(to) pull'; si es gerundio, sigue gerundio."
    },
    {
      titulo: "Comparaciones en serie",
      formula: "faster, cheaper and EASIER than · as tall as and as strong as",
      nota: "Si comparas tres cualidades, las tres van en comparativo y la misma estructura. Mezclar 'faster, cheaper and easy' deja la serie coja justo antes del 'than'."
    },
    {
      titulo: "La prueba de la reescritura",
      formula: "escribe cada elemento como frase suelta",
      nota: "Si un elemento funciona solo y otro no, la serie está rota. 'The job requires to answer phones' falla; 'The job requires answering phones' funciona. Eso te dice cuál sobra."
    }
  ],

  items: [
    {
      id: "pl-op-01", nivel: "pl-verbo", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "Her responsibilities include drafting contracts, attending meetings ___ with clients.",
      opciones: ["and liaising", "and to liaise", "and liaise", "and the liaison"],
      correcta: 0,
      explicacion: "Tres gerundios en serie: drafting, attending, liaising. Al cambiar la forma del último, la lista deja de ser una lista y pasa a ser dos cosas distintas unidas con and."
    },
    {
      id: "pl-op-02", nivel: "pl-cat", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "The report was clear, concise and ___.",
      opciones: ["well argued", "well arguing", "argued well by", "with good arguments"],
      correcta: 0,
      explicacion: "La serie es de adjetivos: clear, concise, well argued. 'With good arguments' es una frase preposicional y rompe la categoría, aunque el significado sea parecido."
    },
    {
      id: "pl-op-03", nivel: "pl-corr", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "She is not only a talented violinist ___ a gifted composer.",
      opciones: ["but also", "but too", "and also", "as well as"],
      correcta: 0,
      explicacion: "'Not only… but also' es la pareja fija. Con 'and also' la correlación queda coja y, además, se pierde el énfasis que la estructura estaba buscando."
    },
    {
      id: "pl-op-04", nivel: "pl-verbo", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "I'd rather stay at home tonight than ___ to that party.",
      opciones: ["go", "going", "to go", "went"],
      correcta: 0,
      explicacion: "'Would rather + infinitivo sin to … than + infinitivo sin to': stay / go. 'Than to go' y 'than going' rompen la serie; lo natural en inglés es repetir el infinitivo desnudo."
    },
    {
      id: "pl-op-05", nivel: "pl-cat", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "The hotel was clean, central and ___.",
      opciones: ["reasonably priced", "reasonably price", "a reasonable price", "at a reasonable price"],
      correcta: 0,
      explicacion: "Serie de tres adjetivos: clean, central, reasonably priced (adjetivo compuesto). 'A reasonable price' es un sustantivo con artículo, y un sustantivo no puede coordinarse con dos adjetivos."
    },
    {
      id: "pl-op-06", nivel: "pl-verbo", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "The course covers how to write a CV, how to prepare for an interview and how ___ a salary.",
      opciones: ["to negotiate", "negotiating", "negotiate", "you negotiate"],
      correcta: 0,
      explicacion: "Tres bloques 'how to + infinitivo'. La estructura se repite entera, incluido el 'how': si el primero la lleva, los demás también."
    },
    {
      id: "pl-op-07", nivel: "pl-corr", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "The film was neither exciting ___ original.",
      opciones: ["nor", "or", "and", "but"],
      correcta: 0,
      explicacion: "La pareja es 'neither… nor'. 'Neither… or' es un cruce con 'either… or' y aparece mucho por escrito, pero es incorrecto."
    },
    {
      id: "pl-op-08", nivel: "pl-corr", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "She is both intelligent ___ hard-working.",
      opciones: ["and", "but", "or", "as well as"],
      correcta: 0,
      explicacion: "'Both… and' es fijo. 'Both… as well as' duplica la idea de suma y no es una correlación válida en inglés estándar."
    },
    {
      id: "pl-op-09", nivel: "pl-verbo", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "They chose to renovate the building rather than ___ it down.",
      opciones: ["pull", "pulling", "to pull", "pulled"],
      correcta: 0,
      explicacion: "'Rather than' copia la forma del primer verbo. Como el primero es 'to renovate' (infinitivo), el segundo va en infinitivo sin 'to': (to) pull. Con gerundio solo funcionaría si el primero fuera gerundio."
    },
    {
      id: "pl-op-10", nivel: "pl-corr", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "The new system is faster, cheaper and ___ than the one we had.",
      opciones: ["easier to use", "easy to use", "more easy to use", "the easiest to use"],
      correcta: 0,
      explicacion: "Tres comparativos en serie antes del 'than': faster, cheaper, easier. 'Easy' a secas rompe la comparación, y 'more easy' duplica el comparativo."
    },

    {
      id: "pl-hu-01", nivel: "pl-verbo", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "She is responsible for hiring, training and ___ (supervise) the new staff.",
      respuestas: [["supervising"]],
      explicacion: "Dos gerundios delante ('hiring, training'), así que el tercero también: supervising. Después de una preposición ('for') el verbo va en gerundio de todos modos."
    },
    {
      id: "pl-hu-02", nivel: "pl-verbo", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "The role involves answering calls and ___ (book) meeting rooms.",
      respuestas: [["booking"]],
      explicacion: "El primer elemento es gerundio ('answering'), y 'involve' rige gerundio. Las dos razones apuntan al mismo sitio: booking."
    },
    {
      id: "pl-hu-03", nivel: "pl-cat", tipo: "hueco",
      consigna: "Completa con la forma correcta de la palabra entre paréntesis.",
      enunciado: "He is kind, patient and completely ___ (rely).",
      respuestas: [["reliable"]],
      pista: "Los dos primeros son adjetivos. El tercero tiene que serlo también.",
      explicacion: "Serie de adjetivos: kind, patient, reliable. 'Rely' es verbo; hay que derivar el adjetivo, y el sufijo correcto es -able: reliable."
    },
    {
      id: "pl-hu-04", nivel: "pl-verbo", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "I'd rather ___ (walk) than take the bus at this hour.",
      respuestas: [["walk"]],
      explicacion: "'Would rather + infinitivo sin to', y el segundo término de la comparación repite la misma forma: walk … than take."
    },
    {
      id: "pl-hu-05", nivel: "pl-verbo", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "She spends her free time painting and ___ (read) old detective novels.",
      respuestas: [["reading"]],
      explicacion: "El primer elemento es gerundio ('painting') y 'spend time + -ing' también lo exige. Las dos pistas apuntan a reading."
    },
    {
      id: "pl-hu-06", nivel: "pl-cat", tipo: "hueco",
      consigna: "Completa con la forma correcta de la palabra entre paréntesis.",
      enunciado: "The instructions were vague, ___ (contradict) and incomplete.",
      respuestas: [["contradictory"]],
      explicacion: "Tres adjetivos en serie: vague, contradictory, incomplete. 'Contradict' es el verbo y 'contradiction' el sustantivo; hace falta el adjetivo."
    },
    {
      id: "pl-hu-07", nivel: "pl-verbo", tipo: "hueco",
      consigna: "Completa con la forma correcta del verbo entre paréntesis.",
      enunciado: "They decided to sell the house ___ (rather than / rent) it out.",
      respuestas: [["rather than rent"]],
      explicacion: "'Rather than' + infinitivo sin to, copiando la forma del primero: decided TO SELL … rather than RENT. Escribir 'rather than renting' rompería la serie."
    },
    {
      id: "pl-hu-08", nivel: "pl-corr", tipo: "hueco",
      consigna: "Completa con la palabra que falta.",
      enunciado: "The flat is neither big ___ particularly cheap, but the location is unbeatable.",
      respuestas: [["nor"]],
      explicacion: "'Neither… nor'. Y ojo: con 'neither' ya está la negación, así que no hace falta otro 'not' en la frase."
    },

    {
      id: "pl-cor-01", nivel: "pl-verbo", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Tres respetan la serie; una cambia de forma a mitad de camino.",
      opciones: [
        "The job requires typing, filing and answering phones.",
        "The job requires typing, filing and to answer phones.",
        "The job requires typing, filing and phone work.",
        "Typing, filing and answering phones are part of the job."
      ],
      correcta: 1,
      explicacion: "El tercer elemento se escapa a infinitivo. 'Typing, filing and answering' son tres gerundios; con 'to answer' la serie se rompe justo al final, que es donde siempre se rompe."
    },
    {
      id: "pl-cor-02", nivel: "pl-cat", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "Todas dicen cosas parecidas sobre la misma persona.",
      opciones: [
        "She is smart, funny and she is kind.",
        "She is smart, funny and kind.",
        "She is smart, funny and kindness.",
        "She is smart, funny and a kind person."
      ],
      correcta: 1,
      explicacion: "La serie debe ser de tres adjetivos: smart, funny, kind. La primera mete una oración entera, la tercera un sustantivo abstracto y la cuarta un sintagma con artículo."
    },
    {
      id: "pl-cor-03", nivel: "pl-verbo", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "El verbo 'like' admite las dos formas, pero no en la misma frase.",
      opciones: [
        "He likes swimming and to run.",
        "He likes swimming and running.",
        "He likes to swim and to run.",
        "He likes swimming, running and cycling."
      ],
      correcta: 0,
      explicacion: "'Like' acepta gerundio o infinitivo, pero hay que elegir uno: swimming and running, o to swim and to run. Mezclarlos es el error clásico de paralelismo."
    },
    {
      id: "pl-cor-04", nivel: "pl-corr", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "Solo una usa la pareja correlativa correcta.",
      opciones: [
        "The film was neither exciting or original.",
        "The film was neither exciting nor original.",
        "The film was neither exciting and original.",
        "The film was neither exciting but original."
      ],
      correcta: 1,
      explicacion: "La pareja es 'neither… nor'. El cruce con 'either… or' ('neither… or') es uno de los errores más frecuentes incluso entre nativos."
    },
    {
      id: "pl-cor-05", nivel: "pl-verbo", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Aquí se comparan dos acciones con estructuras distintas.",
      opciones: [
        "I'd rather walk than drive.",
        "I'd rather walk than driving.",
        "I'd prefer to walk rather than drive.",
        "I'd rather stay in than go out."
      ],
      correcta: 1,
      explicacion: "Después de 'than' se repite la forma del primer verbo: walk → drive. 'Than driving' mezcla infinitivo con gerundio."
    },
    {
      id: "pl-cor-06", nivel: "pl-verbo", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "Tres bloques que deberían empezar igual.",
      opciones: [
        "The course teaches you how to listen, how to ask and how to wait.",
        "The course teaches you how to listen, how to ask and waiting.",
        "The course teaches you how to listen, asking and how to wait.",
        "The course teaches you listening, how to ask and to wait."
      ],
      correcta: 0,
      explicacion: "La serie es de tres 'how to + infinitivo' completos. Cada una de las otras tres rompe un elemento distinto de la misma serie."
    },

    {
      id: "pl-cl-01", nivel: "pl-verbo", tipo: "clasifica",
      consigna: "¿Qué forma necesita el hueco para mantener la serie?",
      enunciado: "She enjoys reading, writing and ___ reviewing books.",
      opciones: ["Gerundio (-ing)", "Infinitivo (to + verbo)", "Sustantivo", "Adjetivo"],
      correcta: 0,
      explicacion: "Los dos primeros son gerundios y 'enjoy' rige gerundio: reading, writing, reviewing."
    },
    {
      id: "pl-cl-02", nivel: "pl-cat", tipo: "clasifica",
      consigna: "¿Qué forma necesita el hueco para mantener la serie?",
      enunciado: "The explanation was long, detailed and ___.",
      opciones: ["Gerundio (-ing)", "Infinitivo (to + verbo)", "Sustantivo", "Adjetivo"],
      correcta: 3,
      explicacion: "Dos adjetivos delante: long, detailed. El tercero tiene que ser adjetivo, aunque la idea se pueda expresar con un sustantivo."
    },
    {
      id: "pl-cl-03", nivel: "pl-cat", tipo: "clasifica",
      consigna: "¿Qué forma necesita el hueco para mantener la serie?",
      enunciado: "We need patience, experience and ___.",
      opciones: ["Gerundio (-ing)", "Infinitivo (to + verbo)", "Sustantivo", "Adjetivo"],
      correcta: 2,
      explicacion: "Serie de sustantivos: patience, experience, y algo más del mismo tipo. Un adjetivo ahí dejaría la coordinación sin cabeza."
    },
    {
      id: "pl-cl-04", nivel: "pl-verbo", tipo: "clasifica",
      consigna: "¿Qué forma necesita el hueco para mantener la serie?",
      enunciado: "He offered to help and to ___ the costs.",
      opciones: ["Gerundio (-ing)", "Infinitivo (to + verbo)", "Sustantivo", "Adjetivo"],
      correcta: 1,
      explicacion: "'Offer' rige infinitivo y el primer elemento ya lo es ('to help'), así que el segundo repite: to cover."
    },

    {
      id: "pl-em-01", nivel: "pl-verbo", tipo: "empareja",
      consigna: "Une cada inicio con la terminación que respeta el paralelismo.",
      pares: [
        ["The job requires typing, filing and", "answering the phone."],
        ["I'd rather stay in tonight than", "go to that party."],
        ["The flat is small, dark and", "surprisingly expensive."],
        ["She is neither patient", "nor organised."],
        ["He offered to drive us and", "to wait outside."],
        ["The course teaches you how to listen and", "how to take notes."]
      ],
      explicacion: "Cada pareja repite la forma del primer elemento: gerundio con gerundio, infinitivo con infinitivo, adjetivo con adjetivo y correlativo con su pareja. Si una terminación te encaja en dos inicios, es que no estabas mirando la forma."
    },

    {
      id: "pl-pr-01", nivel: "pl-verbo", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Escribe una frase con una serie de tres gerundios sobre un trabajo que conozcas (lo que implica ese trabajo).",
      modelos: [
        "The job involves answering emails, chasing invoices and dealing with suppliers.",
        "Teaching means planning lessons, marking homework and talking to parents."
      ],
      explicacion: "Fíjate en que el tercer elemento es donde se rompe la serie. Vuelve al primero antes de escribir el último."
    },
    {
      id: "pl-pr-02", nivel: "pl-corr", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Escribe una frase con 'not only… but also' y otra con 'neither… nor', con la misma categoría en las dos mitades.",
      modelos: [
        "She is not only an excellent teacher but also a patient listener.",
        "The hotel was neither clean nor quiet."
      ],
      explicacion: "Comprueba las dos mitades por separado: si una es un sustantivo y la otra un adjetivo, la correlación está rota aunque las palabras estén bien elegidas."
    }
  ]
});


/* ======================= comparatives & superlatives =======================
   Tres fallos dominan: duplicar el comparativo (more faster), usar el
   superlativo con dos cosas, y perder el "the" en el doble comparativo.
   Añado los irregulares y el par farther/further, que es donde se nota el
   nivel. */
window.BANCO.push({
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
      titulo: "Una sola marca por adjetivo",
      formula: "faster ✓ · more fast ✗ · more faster ✗",
      nota: "O la terminación -er, o 'more', nunca las dos. Cortos (una sílaba) → -er; largos (tres o más) → more; los de dos sílabas bailan y hay que saberlos: happy → happier, pero modern → more modern."
    },
    {
      titulo: "Dos cosas vs tres o más",
      formula: "of the two → comparativo (the taller) · of the three → superlativo (the tallest)",
      nota: "Con dos elementos el superlativo es incorrecto. Y con 'of the two' el comparativo lleva artículo: 'she is the taller of the two'."
    },
    {
      titulo: "Irregulares",
      formula: "good/better/best · bad/worse/worst · far/farther-further/farthest-furthest · little/less/least · many-much/more/most",
      nota: "'Further' es adicional o de progreso (further information, further ahead); 'farther' solo distancia física. 'Less' es de incontables y 'fewer' de contables."
    },
    {
      titulo: "Igualdad: as… as",
      formula: "as tall as · twice as expensive as · not as/so tall as",
      nota: "El adjetivo va en forma base, sin comparativo: 'as taller as' no existe. En afirmativa solo 'as… as'; 'so… as' aparece en negativa o interrogativa."
    },
    {
      titulo: "Doble comparativo",
      formula: "The more you practise, the better you get",
      nota: "La estructura exige 'the' en las dos mitades. Sin el artículo ('more you practise, better you get') es uno de los errores más visibles por escrito."
    },
    {
      titulo: "Cada vez más",
      formula: "worse and worse · more and more expensive",
      nota: "Se repite el comparativo unido con 'and'. Con 'bad' → worse and worse; con adjetivos largos → more and more + adjetivo."
    }
  ],

  items: [
    {
      id: "cmp-op-01", nivel: "cmp-form", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "The new version is ___ than the old one.",
      opciones: ["considerably faster", "considerably more fast", "more considerably fast", "the most fast"],
      correcta: 0,
      explicacion: "'Fast' es monosílabo, así que el comparativo es 'faster'. 'More fast' duplica la marca. El adverbio de grado (considerably, much, far, slightly) va delante del comparativo."
    },
    {
      id: "cmp-op-02", nivel: "cmp-sup", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "This flat is ___ of the two we looked at.",
      opciones: ["the cheaper", "the cheapest", "cheaper than", "cheapest"],
      correcta: 0,
      explicacion: "Solo hay dos, así que comparativo, no superlativo. Y con 'of the two' el comparativo lleva artículo: the cheaper of the two."
    },
    {
      id: "cmp-op-03", nivel: "cmp-sup", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "This is ___ book I've ever read.",
      opciones: ["the most boring", "the boringest", "the more boring", "most boring"],
      correcta: 0,
      explicacion: "'Boring' es de dos sílabas y no admite -est de forma natural: the most boring. El superlativo siempre lleva 'the' delante cuando va seguido de sustantivo."
    },
    {
      id: "cmp-op-04", nivel: "cmp-sup", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "Of the three routes, this one is by far ___.",
      opciones: ["the longest", "the longer", "longest", "more long"],
      correcta: 0,
      explicacion: "Tres rutas → superlativo con artículo: the longest. 'By far' refuerza el superlativo, no lo convierte en comparativo."
    },
    {
      id: "cmp-op-05", nivel: "cmp-trampa", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "___ we practise, the better we get.",
      opciones: ["The more", "More", "The most", "Much more"],
      correcta: 0,
      explicacion: "Doble comparativo: the more… the better. Las dos mitades llevan 'the', y eso incluye la primera, que es la que se olvida."
    },
    {
      id: "cmp-op-06", nivel: "cmp-trampa", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "Her flat is twice ___ mine.",
      opciones: ["as big as", "bigger as", "as big than", "so big as"],
      correcta: 0,
      explicacion: "Con 'twice', 'three times', 'half'… la estructura es 'as + adjetivo en forma base + as'. 'Bigger as' mezcla comparativo con 'as', y 'as big than' mezcla igualdad con 'than'."
    },
    {
      id: "cmp-op-07", nivel: "cmp-trampa", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "There are ___ jobs available this year than last.",
      opciones: ["fewer", "less", "lesser", "few"],
      correcta: 0,
      explicacion: "'Jobs' es contable y plural → fewer. 'Less' es para incontables (less money, less time). 'Lesser' existe, pero significa 'de menor importancia' y no se usa así."
    },
    {
      id: "cmp-op-08", nivel: "cmp-trampa", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "That was ___ film of the trilogy, without a doubt.",
      opciones: ["the worst", "the most bad", "the worse", "worse"],
      correcta: 0,
      explicacion: "'Bad' es irregular: bad → worse → worst. 'Worse' es comparativo y aquí hay tres películas, o sea superlativo; y 'most bad' no existe."
    },
    {
      id: "cmp-op-09", nivel: "cmp-trampa", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "The traffic gets ___ the closer we get to the centre.",
      opciones: ["worse and worse", "more and more bad", "worst and worst", "worse and worst"],
      correcta: 0,
      explicacion: "'Cada vez más' se hace repitiendo el comparativo con 'and': worse and worse. 'More and more bad' duplica la marca y 'worst and worst' usa el superlativo donde va el comparativo."
    },
    {
      id: "cmp-op-10", nivel: "cmp-sup", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "This is ___ useful of the two tools you showed me.",
      opciones: ["the more", "the most", "more", "most"],
      correcta: 0,
      explicacion: "Dos herramientas → comparativo, y con 'of the two' lleva artículo: the more useful of the two."
    },
    {
      id: "cmp-op-11", nivel: "cmp-trampa", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "For ___ information, contact the office.",
      opciones: ["further", "farther", "more far", "furthest"],
      correcta: 0,
      explicacion: "'Further' = adicional (información adicional, más detalles). 'Farther' se reserva para distancia física, y 'more far' no existe porque 'far' ya tiene comparativo propio."
    },

    {
      id: "cmp-hu-01", nivel: "cmp-sup", tipo: "hueco",
      consigna: "Completa con la forma correcta del adjetivo entre paréntesis.",
      enunciado: "That was ___ (bad) film I've seen all year.",
      respuestas: [["the worst"]],
      explicacion: "Superlativo irregular de 'bad': the worst. Con 'I've seen all year' el superlativo es obligatorio."
    },
    {
      id: "cmp-hu-02", nivel: "cmp-form", tipo: "hueco",
      consigna: "Completa con la forma correcta del adjetivo entre paréntesis.",
      enunciado: "My brother is two years ___ (old) than me.",
      respuestas: [["older"]],
      explicacion: "Comparativo de 'old' con -er, y sin 'more' delante. Ojo: 'elder' existe, pero solo para hermanos y sin 'than'."
    },
    {
      id: "cmp-hu-03", nivel: "cmp-form", tipo: "hueco",
      consigna: "Completa con la forma correcta del adjetivo entre paréntesis.",
      enunciado: "The exam was ___ (easy) than we expected.",
      respuestas: [["easier"]],
      explicacion: "'Easy' termina en consonante + y, así que cambia a -ier: easier. 'More easy' es el error de duplicación."
    },
    {
      id: "cmp-hu-04", nivel: "cmp-trampa", tipo: "hueco",
      consigna: "Completa con la forma correcta del adjetivo entre paréntesis.",
      enunciado: "This is the ___ (little) expensive option available.",
      respuestas: [["least"]],
      explicacion: "Superlativo irregular de 'little': least. 'The least expensive' equivale a 'lo menos caro' y es más elegante que 'the cheapest' cuando quieres marcar el extremo inferior."
    },
    {
      id: "cmp-hu-05", nivel: "cmp-trampa", tipo: "hueco",
      consigna: "Completa con la forma correcta del adjetivo entre paréntesis.",
      enunciado: "She is much ___ (far) along in her studies than I am.",
      respuestas: [["further"]],
      pista: "No es distancia física: es progreso.",
      explicacion: "'Further' para progreso y para lo adicional; 'farther' solo para kilómetros. Aquí hablamos de avance en los estudios, así que further."
    },
    {
      id: "cmp-hu-06", nivel: "cmp-trampa", tipo: "hueco",
      consigna: "Completa con la forma correcta del adjetivo entre paréntesis.",
      enunciado: "The more you eat, ___ (bad) you feel.",
      respuestas: [["the worse"]],
      explicacion: "Doble comparativo con el irregular de 'bad': the more… the worse. Sin el 'the' la estructura no funciona."
    },
    {
      id: "cmp-hu-07", nivel: "cmp-trampa", tipo: "hueco",
      consigna: "Completa con la forma correcta del adjetivo entre paréntesis.",
      enunciado: "His second novel is nowhere near as ___ (good) as the first.",
      respuestas: [["good"]],
      explicacion: "Entre 'as… as' el adjetivo va en forma base, nunca en comparativo: as good as. Escribir 'as better as' es el fallo clásico."
    },
    {
      id: "cmp-hu-08", nivel: "cmp-sup", tipo: "hueco",
      consigna: "Completa con la forma correcta del adjetivo entre paréntesis.",
      enunciado: "This is by far ___ (good) pizza in town.",
      respuestas: [["the best"]],
      explicacion: "Superlativo irregular de 'good': the best. 'By far' lo intensifica, pero no cambia la forma ni quita el artículo."
    },

    {
      id: "cmp-cor-01", nivel: "cmp-form", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Tres comparan bien. Una duplica la marca.",
      opciones: [
        "She is taller than her brother.",
        "She is more taller than her brother.",
        "She is much taller than her brother.",
        "She is a little taller than her brother."
      ],
      correcta: 1,
      explicacion: "'Tall' es monosílabo: taller. Añadir 'more' encima de -er es el error de doble comparativo, el más típico del tema."
    },
    {
      id: "cmp-cor-02", nivel: "cmp-sup", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "Hay tres libros.",
      opciones: [
        "This is the most interesting book of the three.",
        "This is the more interesting book of the three.",
        "This is the most interesting book of the two.",
        "This is the interestingest book of the three."
      ],
      correcta: 0,
      explicacion: "Tres elementos → superlativo ('the most interesting'). La segunda usa comparativo con tres cosas, la tercera hace lo contrario (superlativo con dos) y la cuarta inventa una terminación."
    },
    {
      id: "cmp-cor-03", nivel: "cmp-trampa", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Todas comparan dos personas de altura parecida.",
      opciones: [
        "He is as tall as me.",
        "He is so tall as me.",
        "He isn't as tall as me.",
        "He is twice as tall as me."
      ],
      correcta: 1,
      explicacion: "'So… as' solo se usa en negativa o interrogativa ('he isn't so tall as me'). En afirmativa la estructura es siempre 'as… as'."
    },
    {
      id: "cmp-cor-04", nivel: "cmp-trampa", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "El sustantivo es 'traffic': piensa si es contable.",
      opciones: [
        "There is less traffic today than yesterday.",
        "There is fewer traffic today than yesterday.",
        "There is lesser traffic today than yesterday.",
        "There are less traffic today than yesterday."
      ],
      correcta: 0,
      explicacion: "'Traffic' es incontable → less, y el verbo en singular (there is). 'Fewer' es para contables en plural, y 'lesser' significa 'de menor rango'."
    },
    {
      id: "cmp-cor-05", nivel: "cmp-trampa", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Tres respetan el doble comparativo. Una se come los artículos.",
      opciones: [
        "The more you eat, the more you want.",
        "More you eat, more you want.",
        "The less you sleep, the worse you feel.",
        "The sooner we leave, the better."
      ],
      correcta: 1,
      explicacion: "El doble comparativo exige 'the' en las dos mitades: the more… the more. Sin artículo, la frase pierde la estructura entera aunque se entienda."
    },
    {
      id: "cmp-cor-06", nivel: "cmp-trampa", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Todas hablan de la misma decisión. Solo una usa mal el irregular.",
      opciones: [
        "It's the worst decision I've ever made.",
        "It's the most bad decision I've ever made.",
        "It's the best decision I've ever made.",
        "It's the least bad option we have."
      ],
      correcta: 1,
      explicacion: "'Bad' no admite 'most': su superlativo es 'worst'. La última es correcta y curiosa: 'the least bad' = la menos mala."
    },

    {
      id: "cmp-cl-01", nivel: "cmp-sup", tipo: "clasifica",
      consigna: "¿Qué estructura es?",
      enunciado: "She is the fastest runner in the team.",
      opciones: ["Comparativo", "Superlativo", "Igualdad (as… as)", "Doble comparativo"],
      correcta: 1,
      explicacion: "'The fastest' + 'in the team': superlativo, porque la compara con todo el grupo, no con una persona concreta."
    },
    {
      id: "cmp-cl-02", nivel: "cmp-form", tipo: "clasifica",
      consigna: "¿Qué estructura es?",
      enunciado: "This one is cheaper than that one.",
      opciones: ["Comparativo", "Superlativo", "Igualdad (as… as)", "Doble comparativo"],
      correcta: 0,
      explicacion: "'-er than' es la marca del comparativo entre dos elementos."
    },
    {
      id: "cmp-cl-03", nivel: "cmp-trampa", tipo: "clasifica",
      consigna: "¿Qué estructura es?",
      enunciado: "He is as stubborn as his father.",
      opciones: ["Comparativo", "Superlativo", "Igualdad (as… as)", "Doble comparativo"],
      correcta: 2,
      explicacion: "'As… as' con el adjetivo en forma base: igualdad, no comparación de superioridad."
    },
    {
      id: "cmp-cl-04", nivel: "cmp-trampa", tipo: "clasifica",
      consigna: "¿Qué estructura es?",
      enunciado: "The more I look at it, the less I like it.",
      opciones: ["Comparativo", "Superlativo", "Igualdad (as… as)", "Doble comparativo"],
      correcta: 3,
      explicacion: "Dos comparativos correlacionados con 'the' en cada mitad: cuanto más… menos."
    },
    {
      id: "cmp-cl-05", nivel: "cmp-sup", tipo: "clasifica",
      consigna: "¿Qué estructura es?",
      enunciado: "It's the least expensive option.",
      opciones: ["Comparativo", "Superlativo", "Igualdad (as… as)", "Doble comparativo"],
      correcta: 1,
      explicacion: "Superlativo en su versión negativa: 'the least expensive' = el menos caro. Sigue siendo un superlativo."
    },
    {
      id: "cmp-cl-06", nivel: "cmp-form", tipo: "clasifica",
      consigna: "¿Qué estructura es?",
      enunciado: "My brother is older than me.",
      opciones: ["Comparativo", "Superlativo", "Igualdad (as… as)", "Doble comparativo"],
      correcta: 0,
      explicacion: "Comparativo con -er y 'than'. Compara a dos personas, no a una con un grupo."
    },

    {
      id: "cmp-em-01", nivel: "cmp-trampa", tipo: "empareja",
      consigna: "Une cada adjetivo con su superlativo. Todos son irregulares o tienen doble forma.",
      pares: [
        ["bad", "worst"],
        ["good", "best"],
        ["far (distancia física)", "farthest"],
        ["far (adicional o progreso)", "furthest"],
        ["little (cantidad)", "least"],
        ["many / much", "most"]
      ],
      pista: "Los dos 'far' son la clave: uno mide kilómetros, el otro mide información.",
      explicacion: "'Good' y 'bad' cambian de palabra, no de terminación. 'Far' tiene dos series según el significado y 'little' también: less/least para cantidad, littler/littlest para tamaño."
    },

    {
      id: "cmp-pr-01", nivel: "cmp-form", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Compara dos cosas que tengas (dos objetos, dos ciudades, dos asignaturas) usando 'than', sin duplicar el comparativo.",
      modelos: [
        "My old laptop is heavier than this one, but the battery lasted longer.",
        "Guadalajara is more humid than Mexico City, although the traffic is just as bad."
      ],
      explicacion: "Revisa que no haya 'more' y '-er' a la vez, y que el segundo término de la comparación esté completo: 'than this one', no 'than this'."
    },
    {
      id: "cmp-pr-02", nivel: "cmp-trampa", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Escribe una frase con 'the more… the more' (o 'the less… the worse') sobre estudiar o trabajar.",
      modelos: [
        "The more I revise, the less nervous I feel before the exam.",
        "The later I go to bed, the worse I work the next morning."
      ],
      explicacion: "Las dos mitades con 'the' y en comparativo. Si te falta un 'the', la frase sigue siendo comprensible, pero deja de ser la estructura."
    }
  ]
});


/* ======================= prepositions & articles =======================
   Dos familias de error que en los exámenes van juntas porque se detectan
   igual: leer la palabra subrayada y preguntarse si encaja. Aquí se separan
   en preposiciones dependientes (las que no se deducen del español),
   preposiciones de tiempo y artículos con contables/incontables. */
window.BANCO.push({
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
      titulo: "No se traducen: se memorizan",
      formula: "depend ON · good AT · interested IN · afraid OF · married TO · apologise FOR · consist OF · insist ON",
      nota: "La preposición va pegada al verbo o al adjetivo y no se deduce del español: 'depende de' arrastra 'of', 'bueno en' arrastra 'in'. Lo único que funciona es aprender el bloque entero."
    },
    {
      titulo: "in / on / at para tiempo",
      formula: "at 5 o'clock · on Monday · in January · in 2019",
      nota: "De lo más concreto a lo más amplio: at (hora), on (día y fecha), in (mes, año, estación). Con partes del día: in the morning, pero ON Friday morning, porque manda el día."
    },
    {
      titulo: "for / since / until / by",
      formula: "for two weeks (duración) · since 2019 (punto de inicio) · until Friday (hasta) · by Friday (no más tarde de)",
      nota: "'For' mide, 'since' marca el arranque. 'Until' es un límite que se alcanza; 'by' es una fecha límite que no se debe superar. En español los dos son 'hasta' y por eso se mezclan."
    },
    {
      titulo: "El artículo con los incontables",
      formula: "an information ✗ · a furniture ✗ · an advice ✗ · a news ✗",
      nota: "Information, furniture, advice, news, luggage, homework, equipment, research y money no llevan 'a/an' ni plural. Para contarlos se usa 'a piece of', 'an item of', 'a bit of'."
    },
    {
      titulo: "Cuándo no va artículo",
      formula: "Life is short · Cats are independent · I go to work · She plays tennis",
      nota: "Generalizaciones en plural, abstractos, comidas, idiomas, deportes, medios de transporte ('by car') y la mayoría de países van sin artículo. Meter 'the' delante de un abstracto general es el error opuesto al de los incontables."
    },
    {
      titulo: "El 'the' que sí es obligatorio",
      formula: "the sun · the piano · the rich · the best · the United States",
      nota: "Cosas únicas, instrumentos musicales ('play the piano'), adjetivos sustantivados ('the rich'), superlativos y nombres de países en plural. Aquí quitar el 'the' es el error."
    }
  ],

  items: [
    {
      id: "pa-op-01", nivel: "pa-prep", tipo: "opcion",
      consigna: "Elige la preposición correcta.",
      enunciado: "The success of the project depends ___ how well we communicate.",
      opciones: ["on", "of", "in", "from"],
      correcta: 0,
      explicacion: "'Depend ON'. El español 'depende de' arrastra 'of' y es el fallo más extendido entre hispanohablantes. También vale 'it depends on whether…'."
    },
    {
      id: "pa-op-02", nivel: "pa-prep", tipo: "opcion",
      consigna: "Elige la combinación correcta.",
      enunciado: "She's very good ___ languages but hopeless ___ maths.",
      opciones: ["at / at", "in / at", "at / in", "with / in"],
      correcta: 0,
      explicacion: "good AT y hopeless AT: la preposición no cambia al cambiar el adjetivo. Lo mismo con bad at, brilliant at, terrible at."
    },
    {
      id: "pa-op-03", nivel: "pa-prep", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "I'm looking forward ___ you next week.",
      opciones: ["to seeing", "to see", "for seeing", "seeing"],
      correcta: 0,
      explicacion: "'Look forward TO' + gerundio: aquí 'to' es preposición, no marca de infinitivo. 'I'm looking forward to see you' es el error más frecuente con esta expresión."
    },
    {
      id: "pa-op-04", nivel: "pa-prep", tipo: "opcion",
      consigna: "Elige la preposición correcta.",
      enunciado: "The report consists ___ four sections.",
      opciones: ["of", "in", "on", "from"],
      correcta: 0,
      explicacion: "'Consist OF'. El verbo no admite otra preposición, y en pasiva sería 'is composed of' o 'is made up of', también con 'of'."
    },
    {
      id: "pa-op-05", nivel: "pa-prep", tipo: "opcion",
      consigna: "Elige la preposición correcta.",
      enunciado: "She insisted ___ paying for dinner.",
      opciones: ["on", "in", "to", "for"],
      correcta: 0,
      explicacion: "'Insist ON' + gerundio. Igual que 'depend on' y 'keen on': el 'on' es parte del verbo, no una elección libre."
    },
    {
      id: "pa-op-06", nivel: "pa-tiempo", tipo: "opcion",
      consigna: "Elige la preposición correcta.",
      enunciado: "She has been working here ___ 2019.",
      opciones: ["since", "for", "from", "during"],
      correcta: 0,
      explicacion: "2019 es un punto de inicio concreto → since. 'For' pediría una duración (for six years). Y ambas van con presente perfecto, no con presente simple."
    },
    {
      id: "pa-op-07", nivel: "pa-tiempo", tipo: "opcion",
      consigna: "Elige la preposición correcta.",
      enunciado: "He has been off work ___ two weeks.",
      opciones: ["for", "since", "during", "from"],
      correcta: 0,
      explicacion: "'Two weeks' es una duración → for. Compáralo con el ejercicio anterior: mismo tiempo verbal, distinta preposición según si lo que sigue es duración o punto de inicio."
    },
    {
      id: "pa-op-08", nivel: "pa-tiempo", tipo: "opcion",
      consigna: "Elige la preposición correcta.",
      enunciado: "Nobody was allowed to leave ___ the meeting had finished.",
      opciones: ["until", "by", "since", "for"],
      correcta: 0,
      explicacion: "'Until' marca el momento en que algo deja de no ocurrir: no se podía salir hasta que terminó. 'By' sería una fecha límite ('by five o'clock'), que no encaja con una acción durativa."
    },
    {
      id: "pa-op-09", nivel: "pa-tiempo", tipo: "opcion",
      consigna: "Elige la preposición correcta.",
      enunciado: "We usually meet ___ Friday afternoon.",
      opciones: ["on", "in", "at", "by"],
      correcta: 0,
      explicacion: "Con partes del día se dice 'in the morning/afternoon', pero en cuanto aparece un día concreto manda el día: ON Friday afternoon. La regla del día gana a la de la parte del día."
    },
    {
      id: "pa-op-10", nivel: "pa-art", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "She gave me ___ that turned out to be completely wrong.",
      opciones: ["some information", "an information", "informations", "a information"],
      correcta: 0,
      explicacion: "'Information' es incontable: ni 'a' ni plural. Y no basta con 'some': también valdría 'a piece of information'. Lo que nunca funciona es contarla con 'a'."
    },
    {
      id: "pa-op-11", nivel: "pa-art", tipo: "opcion",
      consigna: "Elige la forma correcta.",
      enunciado: "We need to buy ___ for the living room.",
      opciones: ["some furniture", "a furniture", "furnitures", "a piece of furnitures"],
      correcta: 0,
      explicacion: "'Furniture' es incontable. Para contar se dice 'a piece of furniture' o 'two items of furniture', nunca 'furnitures' ni 'a furniture'."
    },

    {
      id: "pa-hu-01", nivel: "pa-prep", tipo: "hueco",
      consigna: "Completa con la preposición que falta.",
      enunciado: "I'm not interested ___ football at all.",
      respuestas: [["in"]],
      explicacion: "'Interested IN'. Y el verbo que sigue, si lo hay, va en gerundio: interested in learning, not interested in learn."
    },
    {
      id: "pa-hu-02", nivel: "pa-prep", tipo: "hueco",
      consigna: "Completa con la preposición que falta.",
      enunciado: "He apologised ___ being late without giving a reason.",
      respuestas: [["for"]],
      explicacion: "'Apologise FOR' el motivo, y 'apologise TO' la persona: 'he apologised to me for being late'. Aquí el complemento es el motivo."
    },
    {
      id: "pa-hu-03", nivel: "pa-prep", tipo: "hueco",
      consigna: "Completa con la preposición que falta.",
      enunciado: "This book belongs ___ my sister; I'm just borrowing it.",
      respuestas: [["to"]],
      explicacion: "'Belong TO'. No existe 'belong of' ni 'belong at'. Y ojo: en inglés no se dice 'is belonging', porque es un verbo de estado."
    },
    {
      id: "pa-hu-04", nivel: "pa-tiempo", tipo: "hueco",
      consigna: "Completa con la preposición que falta.",
      enunciado: "We arrived ___ the airport two hours early.",
      respuestas: [["at"]],
      explicacion: "'Arrive AT' un lugar concreto (el aeropuerto, la estación, la fiesta) y 'arrive IN' una ciudad o un país. 'Arrive to' no existe, aunque el español diga 'llegar a'."
    },
    {
      id: "pa-hu-05", nivel: "pa-tiempo", tipo: "hueco",
      consigna: "Completa con la preposición que falta.",
      enunciado: "She'll be back ___ ten minutes, so wait for her.",
      respuestas: [["in"]],
      explicacion: "'In + periodo' cuenta desde ahora hacia delante (dentro de diez minutos). 'Within' sería 'como máximo en' y 'after' sería a partir de ese momento."
    },
    {
      id: "pa-hu-06", nivel: "pa-tiempo", tipo: "hueco",
      consigna: "Completa con la preposición que falta.",
      enunciado: "The shop is open ___ Monday to Friday.",
      respuestas: [["from"]],
      explicacion: "'From… to…' para un intervalo: from Monday to Friday. Con 'since' hablarías de un punto de inicio abierto hasta hoy, que no es el caso."
    },
    {
      id: "pa-hu-07", nivel: "pa-art", tipo: "hueco",
      consigna: "Completa con el artículo que falta (o con '—' si no va ninguno).",
      enunciado: "___ rich should pay more tax, not less.",
      respuestas: [["the"]],
      explicacion: "Los adjetivos sustantivados llevan 'the': the rich, the poor, the young, the unemployed. Aquí no es un adjetivo describiendo a nadie, es el grupo entero."
    },
    {
      id: "pa-hu-08", nivel: "pa-art", tipo: "hueco",
      consigna: "Completa con el artículo que falta.",
      enunciado: "He plays ___ piano beautifully, but he can't read music.",
      respuestas: [["the"]],
      explicacion: "Con instrumentos musicales y el verbo 'play' va 'the': play the piano, play the guitar. Con deportes, en cambio, no: play tennis, play football."
    },
    {
      id: "pa-hu-09", nivel: "pa-prep", tipo: "hueco",
      consigna: "Completa con la preposición que falta.",
      enunciado: "I'm afraid ___ spiders, especially the big ones.",
      respuestas: [["of"]],
      explicacion: "'Afraid OF'. Lo mismo con scared of, terrified of y frightened of: el miedo siempre lleva 'of', no 'from'."
    },

    {
      id: "pa-cor-01", nivel: "pa-art", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Las cuatro son de la familia de 'advice'.",
      opciones: [
        "She gave me some advice.",
        "She gave me an advice.",
        "She gave me a piece of advice.",
        "She never takes my advice."
      ],
      correcta: 1,
      explicacion: "'Advice' es incontable: no lleva 'a'. Para contarla: a piece of advice, two pieces of advice. Y cuidado con el verbo, 'advise', que sí es contable en el sentido de que se conjuga."
    },
    {
      id: "pa-cor-02", nivel: "pa-tiempo", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Todas hablan de mudarse a Ciudad de México.",
      opciones: [
        "I arrived to Mexico City yesterday.",
        "I arrived in Mexico City yesterday.",
        "I arrived at the airport yesterday.",
        "I got to Mexico City yesterday."
      ],
      correcta: 0,
      explicacion: "'Arrive' no lleva 'to' en inglés: arrive IN una ciudad o país, arrive AT un lugar concreto. Si quieres usar 'to', el verbo es 'get': I got to Mexico City."
    },
    {
      id: "pa-cor-03", nivel: "pa-tiempo", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Las cuatro hablan de tiempo vivido en el mismo sitio.",
      opciones: [
        "I've lived here for five years.",
        "I've lived here since five years.",
        "I've lived here since 2019.",
        "I've lived here for a long time."
      ],
      correcta: 1,
      explicacion: "'Since' pide un punto de inicio (2019, Monday, I was born), no una duración. Con 'five years' hace falta 'for'. El tiempo verbal es el mismo en las cuatro, así que lo único que falla es la preposición."
    },
    {
      id: "pa-cor-04", nivel: "pa-prep", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Todas hablan de la misma asignatura.",
      opciones: [
        "She's good at maths.",
        "She's good in maths.",
        "She's brilliant at maths.",
        "She's hopeless at maths."
      ],
      correcta: 1,
      explicacion: "'Good AT' una materia o una actividad. El 'in' viene del español 'bueno en' y no se traduce tal cual."
    },
    {
      id: "pa-cor-05", nivel: "pa-prep", tipo: "corrige",
      consigna: "¿Cuál es la incorrecta?",
      enunciado: "Ojo: una de las frases correctas usa 'with', pero con otro sentido.",
      opciones: [
        "He's married to a doctor.",
        "He's married with a doctor.",
        "He's married with two children.",
        "She got married to her university boyfriend."
      ],
      correcta: 1,
      explicacion: "La persona con la que te casas va con 'to': married TO someone. 'Married with children' es correcto, pero significa 'casado y con hijos', no 'casado con los hijos'."
    },
    {
      id: "pa-cor-06", nivel: "pa-art", tipo: "corrige",
      consigna: "¿Cuál está bien escrita?",
      enunciado: "Se habla de la vida en general, no de una vida concreta.",
      opciones: [
        "Life is short.",
        "The life is short.",
        "A life is short.",
        "Lifes are short."
      ],
      correcta: 0,
      explicacion: "Los abstractos en sentido general van sin artículo: life, love, happiness, time. 'The life' señalaría una vida concreta y 'lifes' no existe: el plural es 'lives'."
    },

    {
      id: "pa-cl-01", nivel: "pa-art", tipo: "clasifica",
      consigna: "¿Qué necesita el hueco?",
      enunciado: "I need ___ new laptop before the course starts.",
      opciones: ["a / an", "the", "sin artículo", "incontable (no admite a/an)"],
      correcta: 0,
      explicacion: "Primera mención de un sustantivo contable en singular: 'a laptop'. 'The' aparecería en la segunda mención, cuando ya sabemos de cuál hablamos."
    },
    {
      id: "pa-cl-02", nivel: "pa-art", tipo: "clasifica",
      consigna: "¿Qué necesita el hueco?",
      enunciado: "___ information you gave me was wrong.",
      opciones: ["a / an", "the", "sin artículo", "incontable (no admite a/an)"],
      correcta: 1,
      explicacion: "Hay una relativa detrás ('you gave me') que identifica la información concreta: por eso lleva 'the'. El sustantivo es incontable, pero eso no impide el artículo determinado."
    },
    {
      id: "pa-cl-03", nivel: "pa-art", tipo: "clasifica",
      consigna: "¿Qué necesita el hueco?",
      enunciado: "___ happiness can't be bought.",
      opciones: ["a / an", "the", "sin artículo", "incontable (no admite a/an)"],
      correcta: 2,
      explicacion: "Generalización con un abstracto: sin artículo. Con 'the' estarías hablando de una felicidad concreta, y con 'a' de una cantidad contable, que no existe."
    },
    {
      id: "pa-cl-04", nivel: "pa-art", tipo: "clasifica",
      consigna: "¿Qué necesita el hueco?",
      enunciado: "She gave me ___ advice about the contract.",
      opciones: ["a / an", "the", "sin artículo", "incontable (no admite a/an)"],
      correcta: 3,
      explicacion: "'Advice' es incontable: aquí no puede ir 'an', y 'the' tampoco porque es la primera mención. Queda 'some advice' o 'a piece of advice'."
    },
    {
      id: "pa-cl-05", nivel: "pa-art", tipo: "clasifica",
      consigna: "¿Qué necesita el hueco?",
      enunciado: "___ sun rises in the east.",
      opciones: ["a / an", "the", "sin artículo", "incontable (no admite a/an)"],
      correcta: 1,
      explicacion: "Objeto único en su clase → 'the': the sun, the moon, the sky, the sea. No es un sol cualquiera."
    },
    {
      id: "pa-cl-06", nivel: "pa-art", tipo: "clasifica",
      consigna: "¿Qué necesita el hueco?",
      enunciado: "He's ___ engineer at a German company.",
      opciones: ["a / an", "the", "sin artículo", "incontable (no admite a/an)"],
      correcta: 0,
      explicacion: "Profesiones en singular y primera mención: 'an engineer'. La elección entre a y an depende del SONIDO de la palabra siguiente, y 'engineer' empieza por vocal."
    },

    {
      id: "pa-em-01", nivel: "pa-prep", tipo: "empareja",
      consigna: "Une cada verbo con la preposición que lo acompaña siempre.",
      pares: [
        ["depend", "on"],
        ["apologise", "for"],
        ["belong", "to"],
        ["suffer", "from"],
        ["consist", "of"],
        ["succeed", "in"],
        ["worry", "about"]
      ],
      pista: "Ninguna se deduce del español. 'Depende de', 'sufre de', 'consiste en'… todas cambian.",
      explicacion: "Siete bloques que hay que aprender completos. Y dos trampas de propina: 'succeed IN' (no 'to') y 'worry ABOUT' (no 'with'). Ninguna coincide con la preposición española."
    },

    {
      id: "pa-pr-01", nivel: "pa-prep", tipo: "produce",
      consigna: "Producción libre.",
      enunciado: "Escribe tres frases con tres preposiciones dependientes distintas (depend on, good at, interested in…).",
      modelos: [
        "It depends on how much time we have.",
        "She's really good at explaining complicated things.",
        "I'm not interested in watching the match tonight."
      ],
      explicacion: "Si dudas de una, no la traduzcas del español: busca la frase hecha en tu memoria como bloque ('good at', 'afraid of') y no palabra por palabra."
    },
    {
      id: "pa-pr-02", nivel: "pa-tiempo", tipo: "produce",
      consigna: "Contraste.",
      enunciado: "Escribe dos frases: una con 'for' + duración y otra con 'since' + punto de inicio, ambas en presente perfecto.",
      modelos: [
        "I've been learning German for two years.",
        "I've been learning German since I moved to Berlin."
      ],
      explicacion: "La prueba: si lo que sigue responde a 'cuánto tiempo', es 'for'; si responde a 'desde cuándo', es 'since'. Y el presente perfecto no cambia en ninguno de los dos casos."
    }
  ]
});
