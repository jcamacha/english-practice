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
      titulo: "Regla -er vs more (cero doble marca)",
      formula: "Cortos / -y: -er, -est (faster, easier) | Largos: more / most + adj. | Nunca: more faster",
      nota: "Usa -er/-est en adjetivos de 1 sílaba y de 2 acabados en -y (cambiando y → i). Con 2 o más sílabas sin -y usa more/most, pero jamás juntes ambos ni pongas most + -est."
    },
    {
      titulo: "Dos cosas vs tres o más",
      formula: "2 elementos: the + comparativo + of the two | 3+ elementos: the + superlativo + in/of",
      nota: "Cuando comparas exactamente dos opciones, el inglés cuidado exige comparativo con 'the' ('the stronger of the two'), no superlativo. Reserva el superlativo para tres o más y usa 'in' con lugares o equipos."
    },
    {
      titulo: "Igualdad y proporción (as ... as)",
      formula: "as + adj./adv. + as | twice / half as + adj. + as | not as / so + adj. + as",
      nota: "Entre 'as ... as' va siempre la forma base del adjetivo o adverbio, nunca comparativo ni 'than'. En negativas puedes usar 'not as ... as' o 'not so ... as' con el mismo sentido."
    },
    {
      titulo: "Irregulares clave y less vs fewer",
      formula: "good→better→best | bad→worse→worst | far→farther/further | little→less→least | fewer + plural",
      nota: "Usa 'farther' para distancia física y 'further' para sentido figurado o 'adicional'. Con sustantivos contables en plural escribe 'fewer' ('fewer errors'), no 'less', que se usa con incontables ('less time')."
    },
    {
      titulo: "Estructuras paralelas y progresivas",
      formula: "The + comparativo..., the + comparativo... | comparativo + and + comparativo (worse and worse)",
      nota: "El doble comparativo proporcional lleva 'the' en ambas partes ('the earlier..., the better...'). Para indicar aumento o deterioro gradual repite el comparativo con 'and' ('worse and worse', 'more and more complex')."
    }
  ],
  items: [
    {
      id: "pn-01",
      nivel: "cmp-form",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Evalúas con tu jefe de sistemas dos herramientas de despliegue continuo para decidir cuál adoptar este trimestre.",
      enunciado: "Escribe una oración comparando ambas herramientas usando un adjetivo corto (o acabado en '-y') con terminación '-er' y un adjetivo de tres sílabas con 'more', cuidando no duplicar marcas.",
      objetivo: [
        "Adjetivo corto o en '-y' con '-er' (sin 'more' delante)",
        "Adjetivo largo con 'more' + forma base (sin '-er')",
        "Preposición 'than' para introducir el segundo término"
      ],
      modelos: [
        "The new deployment pipeline is much faster to configure and far more reliable under heavy traffic than our legacy setup.",
        "Our cloud-based build runner feels noticeably easier to maintain and more scalable for regional teams than the local server."
      ],
      explicacion: "Caza el error de doble marca ('more faster', 'more easier') y la tentación de pegar '-er' a adjetivos largos ('reliabler'). En inglés, '-er' y 'more' son mutuamente excluyentes: o modificas la terminación en palabras cortas y en '-y', o antepones 'more' en palabras largas."
    },
    {
      id: "pn-02",
      nivel: "cmp-form",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Revisas el presupuesto de renta en dos colonias de la ciudad antes de firmar contrato con tu pareja.",
      enunciado: "Redacta una oración comparando ambos departamentos usando una estructura de igualdad ('as ... as') y otra de proporción exacta ('twice as ... as') con adjetivos en grado base.",
      objetivo: [
        "Estructura 'as + adjetivo base + as'",
        "Estructura 'twice as + adjetivo base + as' (sin '-er' ni 'than')"
      ],
      modelos: [
        "This apartment is as quiet as our current place, even though the living room is twice as large as the old one.",
        "Our commute from Coyoacán is as predictable as yours, while parking fees downtown are twice as steep as they were."
      ],
      explicacion: "Atrapa la costumbre hispanohablante de colar un comparativo o 'than' tras 'twice' ('twice larger than' o 'twice as larger as'). Con multiplicadores como 'twice' o 'half', el inglés natural usa 'as + adjetivo base + as' sin modificar la forma del adjetivo."
    },
    {
      id: "pn-03",
      nivel: "cmp-form",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Conversas con una compañera de maestría sobre qué tan exigente resultó el seminario de estadística frente al semestre pasado.",
      enunciado: "Escribe una oración en negativo con 'not as ... as' o 'not so ... as' para expresar que algo quedó por debajo de lo esperado, usando un adjetivo o adverbio sin marca comparativa.",
      objetivo: [
        "Negación con 'not as + adj./adv. base + as' o 'not so ... as'",
        "Sin terminación '-er', sin 'more' y sin 'than'"
      ],
      modelos: [
        "This semester's econometrics seminar isn't nearly as intimidating as our senior classmates had led us to believe.",
        "The new lab coordinator doesn't grade our weekly reports so strictly as the professor who taught the course last fall."
      ],
      explicacion: "Evita el calco de mezclar 'not as' con 'than' ('not as intimidating than') o usar un comparativo en medio ('not so stricter as'). Tras 'not as/so', tanto el adjetivo como el adverbio permanecen en su forma base y se cierran siempre con 'as'."
    },
    {
      id: "pn-04",
      nivel: "cmp-sup",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Tienes sobre tu escritorio dos currículums finalistas para cubrir una vacante de analista financiero en tu área.",
      enunciado: "Escribe una oración comparando exactamente a esos dos candidatos con la estructura formal 'the + comparativo + of the two', evitando por completo el superlativo.",
      objetivo: [
        "Artículo 'the' + comparativo ('-er' o 'more ...')",
        "Cierre explícito con 'of the two'",
        "Cero superlativos ('-est', 'most')"
      ],
      modelos: [
        "Although both applicants impressed the panel, Sofia is clearly the stronger of the two when it comes to risk modeling.",
        "Between these two finalists, the candidate from Monterrey seems the more adaptable of the two for our cross-border clients."
      ],
      explicacion: "Caza el error de aplicar el superlativo al hablar de dos personas u objetos ('the strongest of the two'), muy común por influencia del español ('el más fuerte de los dos'). Cuando el grupo es exactamente de dos, el estándar cuidado exige 'the' seguido del grado comparativo."
    },
    {
      id: "pn-05",
      nivel: "cmp-sup",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Redactas un correo para recomendar un nuevo proveedor de mensajería tras comparar cuatro empresas distintas durante seis meses.",
      enunciado: "Escribe una oración con un superlativo referido a un grupo de tres o más opciones, incluyendo 'the' obligatorio y cerrando el ámbito con 'in' (lugar o sector) u 'of' (conjunto o periodo).",
      objetivo: [
        "'the' + superlativo ('-est' o 'most ...', sin mezclarlos)",
        "Preposición 'in' para ámbito u organización, u 'of' para plural o periodo"
      ],
      modelos: [
        "Among all four couriers we piloted, Estafeta's express tier proved the most dependable service in the entire central region.",
        "This regional carrier consistently delivered the fastest turnaround of all the logistics partners we audited over the past six months."
      ],
      explicacion: "Atrapa dos fallos típicos: omitir 'the' antes del superlativo y traducir 'el más rápido de la empresa' con 'of' en lugar de 'in' ('the fastest of the company'). Usa 'in' ante lugares, grupos u organizaciones en singular, y reserva 'of' para conjuntos en plural o periodos."
    },
    {
      id: "pn-06",
      nivel: "cmp-sup",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Debates en la cena familiar qué ruta tomar para viajar por carretera en puente largo y evitar casetas saturadas.",
      enunciado: "Escribe una sola oración donde contrapongas dos opciones con un comparativo irregular ('better' o 'worse') y cierres señalando el mejor o peor escenario posible con 'the best' o 'the worst'.",
      objetivo: [
        "Comparativo irregular 'better' o 'worse' (sin 'more' ni '-er')",
        "Superlativo irregular 'the best' o 'the worst'"
      ],
      modelos: [
        "Taking the federal highway is worse for fuel economy, yet driving at dawn remains the best option of the whole weekend.",
        "Leaving on Friday evening sounds better on paper, though getting stuck on the toll road would be the worst possible start."
      ],
      explicacion: "Caza el cruce entre comparativo y superlativo irregulares, como confundir 'worse' con 'worst' al escribir o inventar 'more better'. Recuerda que 'better/worse' sirven para contrastar opciones en grado comparativo, mientras 'best/worst' requieren 'the' para el extremo absoluto."
    },
    {
      id: "pn-07",
      nivel: "cmp-trampa",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Respondes a un cliente extranjero que pide detalles técnicos sobre un envío demorado entre dos bodegas.",
      enunciado: "Redacta una oración que combine correctamente 'farther' (distancia física) y 'further' (adicional o figurado) junto con 'less' o 'the least' para referirte a un gasto o trámite.",
      objetivo: [
        "'farther' para distancia física y 'further' para sentido adicional",
        "'less' o 'the least' con incontable o adjetivo"
      ],
      modelos: [
        "Since the Querétaro warehouse is farther from the port, we need further confirmation before choosing the least expensive air route.",
        "If we avoid further delays at customs, the farther distribution hub will actually generate less paperwork for your compliance team."
      ],
      explicacion: "Evita intercambiar 'farther' y 'further' sin criterio o inventar 'littler/littlest' para hablar de cantidad. 'Farther' mide distancia física comprobable, mientras 'further' significa 'adicional' o 'más profundo'; para 'little' en sentido de cantidad o grado, las formas obligatorias son 'less' y 'the least'."
    },
    {
      id: "pn-08",
      nivel: "cmp-trampa",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Aconsejas a un compañero de trabajo que suele dejar las presentaciones importantes para la noche anterior a la junta.",
      enunciado: "Escribe una oración usando el doble comparativo correlativo ('the more ..., the better' o 'the + comparativo ..., the + comparativo ...') para mostrar una relación directa de causa y efecto.",
      objetivo: [
        "'the' + primer comparativo (como 'the earlier' o 'the more ...')",
        "Coma + 'the' + segundo comparativo (como 'the better' o 'the less ...')"
      ],
      modelos: [
        "The earlier you share your draft slides with the finance team, the better our final pitch will land with the board.",
        "The more thoroughly you rehearse the Q&A beforehand, the less stressed you'll feel when stakeholders challenge your quarterly projections."
      ],
      explicacion: "Caza el calco del español 'entre más..., mejor...' que lleva a omitir el segundo 'the' ('the more you practice, better it gets') o a meter 'more' junto a 'better'. En esta estructura proporcional, ambos miembros arrancan con 'the' seguido directamente del comparativo."
    },
    {
      id: "pn-09",
      nivel: "cmp-trampa",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Presentas ante dirección el balance del primer semestre después de automatizar la atención de tickets internos.",
      enunciado: "Redacta una oración que contraste correctamente 'fewer' frente a 'less', combinando un sustantivo contable en plural con un sustantivo incontable.",
      objetivo: [
        "'fewer' + sustantivo contable en plural",
        "'less' + sustantivo incontable en singular"
      ],
      modelos: [
        "After automating password resets, our support desk logged fewer manual tickets and spent far less time on repetitive triage.",
        "Because the revised onboarding guide answers common doubts upfront, new hires make fewer errors and require less supervision."
      ],
      explicacion: "Atrapa el hábito muy extendido de usar 'less' con todo por equivalencia con 'menos' ('less tickets', 'less errors'). Aunque en habla informal se escucha, en inglés cuidado y exámenes C1 'fewer' es obligatorio ante plurales contables y 'less' se reserva para incontables."
    },
    {
      id: "pn-10",
      nivel: "cmp-trampa",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Comentas con tus vecinos cómo ha cambiado la movilidad en tu avenida principal desde que empezaron las obras del tren ligero.",
      enunciado: "Escribe una oración describiendo un empeoramiento continuo con 'worse and worse', evitando mezclar 'more' con el comparativo irregular o usar 'every time worse'.",
      objetivo: [
        "Construcción repetida 'worse and worse' (sin 'more' ni 'worst')",
        "Verbo de cambio en tiempo adecuado (como 'get' o 'become')"
      ],
      modelos: [
        "Morning congestion along Avenida Universidad has been getting worse and worse since the construction crews closed two central lanes.",
        "Parking around the station is becoming worse and worse every week, pushing more commuters onto overcrowded feeder buses."
      ],
      explicacion: "Caza el error de traducir 'cada vez peor' como 'every time worse' o de decir 'more and more worse'. Para expresar progresión continua en inglés se repite el comparativo unido por 'and' ('worse and worse', 'harder and harder'), y solo con adjetivos largos se repite 'more' ('more and more expensive')."
    }
  ]
});
