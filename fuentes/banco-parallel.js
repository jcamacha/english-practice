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
      titulo: "Series de tres elementos (A, B, and/or C)",
      formula: "V-ing, V-ing, and V-ing | adj., adj., and adj. | prep. + N, prep. + N, and prep. + N",
      nota: "El tropiezo más frecuente rompe el tercer elemento ('typing, filing, and to answer'). Toda la serie debe conservar exactamente la misma forma gramatical y categoría."
    },
    {
      titulo: "Gerundio e infinitivo tras like, enjoy, prefer",
      formula: "enjoy + V-ing | like / prefer + V-ing ... and V-ing | prefer + to V ... and V",
      nota: "Tras 'enjoy' solo cabe gerundio. Con 'like' o 'prefer' elige gerundio o infinitivo desde el inicio y mantén esa misma forma en todos los verbos de la serie sin mezclar."
    },
    {
      titulo: "Correlativos en espejo",
      formula: "not only X but also Y | both X and Y | either X or Y | neither X nor Y",
      nota: "La estructura que aparece justo después de la primera palabra del par debe repetirse con exactitud después de la segunda: verbo con verbo, sustantivo con sustantivo o frase preposicional con frase preposicional."
    },
    {
      titulo: "would rather ... than y rather than",
      formula: "would rather + V base + than + V base | V-ing + rather than + V-ing",
      nota: "'Would rather ... than' exige infinitivo sin 'to' en ambos lados ('train ... than hire'). Con 'rather than' comparando acciones, alinea la forma verbal a ambos lados del conector."
    },
    {
      titulo: "Comparaciones en serie y categorías puras",
      formula: "faster, cheaper, and easier | more reliable, less rigid, and simpler to learn",
      nota: "En enumeraciones comparativas, todos los términos llevan marca de comparación ('-er', 'more' o 'less'). Tampoco mezcles sustantivos, adjetivos o frases preposicionales con cláusulas verbales."
    }
  ],
  items: [
    {
      id: "pp-01",
      nivel: "pl-verbo",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Actualizas el perfil de LinkedIn de un coordinador administrativo que trabajó en una clínica en Guadalajara.",
      enunciado: "Escribe una oración describiendo sus responsabilidades diarias mediante una serie de tres verbos en gerundio ('-ing') unidos con 'and' u 'or', cuidando no cambiar el tercer elemento a infinitivo (como en el error 'typing, filing, and to answer').",
      objetivo: [
        "Tres verbos en '-ing' en serie con 'and' u 'or'",
        "Cero infinitivos ni verbos conjugados rompiendo el tercer elemento"
      ],
      modelos: [
        "His daily duties at the clinic included scheduling appointments, updating patient records, and answering urgent insurance inquiries.",
        "On busy Monday mornings, Sofia stays focused by prioritizing invoices, verifying supplier deliveries, or calling overdue clients."
      ],
      explicacion: "Caza el error clásico de arrancar una enumeración con gerundios y resbalar en el último verbo hacia un infinitivo ('scheduling, updating, and to answer'). Cuando una preposición o el verbo principal abre la serie en '-ing', cada elemento coordinado con 'and' u 'or' debe conservar esa misma terminación."
    },
    {
      id: "pp-02",
      nivel: "pl-verbo",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Platicas con un compañero de posgrado sobre cómo prefieren aprovechar las tardes libres después de clase.",
      enunciado: "Escribe una oración con 'enjoy', 'like' o 'prefer' seguido de una serie de tres actividades en la misma forma verbal: todas en gerundio ('-ing') o todas en infinitivo tras 'like'/'prefer' (recuerda que 'enjoy' solo admite '-ing').",
      objetivo: [
        "Verbo 'enjoy', 'like' o 'prefer' seguido de tres acciones paralelas",
        "Consistencia total: todas en '-ing' o todas en infinitivo, sin mezclarlas"
      ],
      modelos: [
        "After long lab sessions, I genuinely enjoy cooking dinner from scratch, listening to podcasts, and sketching architectural ideas.",
        "On quiet Sunday afternoons, my sister prefers to review her lecture notes, organize her desk, and plan the week ahead."
      ],
      explicacion: "Atrapa el hábito de alternar gerundio e infinitivo dentro de la misma lista ('I like cooking, listening, and to sketch'). Aunque 'like' y 'prefer' aceptan ambas formas por separado, combinarlas en una sola serie rompe el paralelismo; además, 'enjoy' rechaza el infinitivo por completo."
    },
    {
      id: "pp-03",
      nivel: "pl-verbo",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Redactas un mensaje urgente para tu equipo tras una caída del servidor en la oficina y defines los pasos previos al cierre.",
      enunciado: "Escribe una oración donde un verbo modal o principal introduzca una serie de tres acciones en infinitivo (infinitivo base tras modal, o 'to' compartido al inicio) unidas con 'and' u 'or', manteniendo exactamente la misma forma verbal en las tres.",
      objetivo: [
        "Serie de tres verbos en forma base tras modal o tras un 'to' compartido",
        "Mismo tiempo y voz en los tres verbos, sin colar '-ing' ni cambiar a pasiva"
      ],
      modelos: [
        "Before five o'clock, every analyst should back up local spreadsheets, notify their project lead, or log any missing data.",
        "Our engineering team promised to audit the database, patch the authentication bug, and publish a clear incident report tomorrow."
      ],
      explicacion: "Evita que el tercer verbo de una serie se desconecte del auxiliar o del 'to' inicial ('should back up, notify, or logging' o 'promised to audit, patch, and publishing'). Al compartir un solo modal o un solo 'to', los tres verbos deben quedarse en forma base pura."
    },
    {
      id: "pp-04",
      nivel: "pl-cat",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Comentas con la directora de tu carrera qué cualidades distinguen a los egresados que lideran equipos en la industria.",
      enunciado: "Escribe una oración que incluya una serie de tres sustantivos (o frases nominales) unidos con 'and', asegurándote de no colar un adjetivo suelto ni una frase verbal en el tercer puesto.",
      objetivo: [
        "Serie de tres sustantivos o frases nominales paralelas",
        "Cero adjetivos sueltos o verbos rompiendo la categoría nominal"
      ],
      modelos: [
        "Strong leadership in a regional startup requires technical curiosity, clear communication, and genuine accountability from every department head.",
        "Graduates who thrive in consulting usually combine analytical rigor, steady patience, and a willingness to question early assumptions."
      ],
      explicacion: "Caza la mezcla de categorías donde empiezas listando sustantivos y cierras con un adjetivo o un gerundio verbal ('curiosity, communication, and being accountable'). Si el verbo principal pide objetos directos nominales, los tres elementos de la serie deben funcionar como sustantivos."
    },
    {
      id: "pp-05",
      nivel: "pl-cat",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Le cuentas a un familiar de visita cómo mejoró el transporte público de tu ciudad tras las remodelaciones recientes.",
      enunciado: "Escribe una oración con una serie de tres adjetivos puros coordinados con 'and' u 'or' para describir una cosa o lugar, evitando rematar la lista con un adverbio o una cláusula verbal.",
      objetivo: [
        "Serie de tres adjetivos paralelos coordinados con 'and' u 'or'",
        "Sin cláusulas verbales ni adverbios sueltos en el tercer lugar"
      ],
      modelos: [
        "After the recent renovations, the new commuter train feels remarkably quiet, punctual, and comfortable during morning rush hour.",
        "Our neighborhood hardware store remains affordable, well-stocked, and genuinely welcoming despite tough competition from larger retail chains."
      ],
      explicacion: "Atrapa el desvío frecuente hacia una cláusula con verbo en el tercer elemento ('quiet, punctual, and it arrives on time'). Cuando un verbo copulativo como 'be', 'feel' o 'remain' introduce cualidades, todos los términos coordinados deben mantenerse como adjetivos."
    },
    {
      id: "pp-06",
      nivel: "pl-cat",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Orientas a unos amigos que viajan a la Ciudad de México sobre dónde suelen encontrar librerías tranquilas y cafés de especialidad.",
      enunciado: "Escribe una oración que encadene tres frases preposicionales paralelas ('preposición + frase nominal') unidas con 'and' u 'or' para situar acciones o lugares.",
      objetivo: [
        "Tres frases preposicionales completas coordinadas con 'and' u 'or'",
        "Cada rama inicia con preposición y mantiene la misma función circunstancial"
      ],
      modelos: [
        "You can find independent bookstores along tree-lined avenues, inside converted old houses, and around quiet neighborhood plazas.",
        "Good project ideas rarely surface during rushed status calls, over crowded lunch tables, or right before Friday deadlines."
      ],
      explicacion: "Evita omitir la preposición en una de las ramas cuando cambia el sentido o insertar un adverbio suelto en lugar de un sintagma preposicional ('along avenues, inside houses, and quietly there'). Repetir el patrón preposición más sustantivo sostiene el ritmo y la precisión de la serie."
    },
    {
      id: "pp-07",
      nivel: "pl-corr",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Presentas ante el comité de compras el impacto de migrar la contabilidad de la empresa a una plataforma en la nube.",
      enunciado: "Escribe una oración con 'not only ... but also' o 'both ... and', colocando exactamente la misma categoría gramatical inmediatamente después de cada parte del par correlativo.",
      objetivo: [
        "Uso completo de 'not only ... but also' o 'both ... and'",
        "Simetría exacta inmediatamente después de cada mitad del correlativo"
      ],
      modelos: [
        "Migrating our accounting system not only cuts monthly reconciliation time by half but also eliminates manual invoice errors.",
        "The new cloud platform improved both our quarterly forecasting accuracy and our coordination with external auditors in Puebla."
      ],
      explicacion: "Caza el desajuste de posición con 'not only' y 'both': poner un verbo tras la primera marca y un sujeto más verbo o un sustantivo tras la segunda ('not only cuts ... but also it eliminates'). Lo que sigue justo después de la primera parte fija el molde obligatorio de la segunda."
    },
    {
      id: "pp-08",
      nivel: "pl-corr",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Organizas con tu familia la cena de cumpleaños de tu papá y evalúan las opciones disponibles para doce personas.",
      enunciado: "Escribe una oración con 'either ... or' o 'neither ... nor' conectando dos opciones con la misma estructura exacta (dos frases preposicionales, dos sustantivos o dos verbos).",
      objetivo: [
        "Uso completo de 'either ... or' o 'neither ... nor'",
        "Estructuras idénticas justo después de cada conector correlativo"
      ],
      modelos: [
        "For my dad's birthday dinner, we can book a table either on the terrace or inside the quieter back room.",
        "Unfortunately, neither the downtown bistro nor the family restaurant near the park had enough space for twelve guests."
      ],
      explicacion: "Atrapa el desequilibrio típico de dejar una preposición o un verbo antes de 'either'/'neither' y olvidarlo en la segunda mitad, o de meterlo solo en una rama ('either on the terrace or the back room'). Si el elemento va dentro del par, debe aparecer en ambos lados."
    },
    {
      id: "pp-09",
      nivel: "pl-corr",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Discutes con tu equipo si conviene capacitar analistas internos o contratar una consultora externa este semestre.",
      enunciado: "Escribe una oración de preferencia con 'would rather ... than' (usando verbos en forma base sin 'to' en ambos lados) o con 'rather than' manteniendo exactamente la misma forma verbal a cada lado.",
      objetivo: [
        "Estructura 'would rather + V base + than + V base' o 'rather than' simétrico",
        "Sin 'to' tras 'would rather ... than' y con formas paralelas rodeando 'rather than'"
      ],
      modelos: [
        "Most managers here would rather train junior analysts internally than hire an expensive outside consultancy for routine audits.",
        "Our director favors building internal workshops rather than paying an external agency for generic slide decks."
      ],
      explicacion: "Caza dos fallas muy comunes: colar 'to' en el segundo término de 'would rather' ('would rather train ... than to hire') y enfrentar formas verbales distintas alrededor de 'rather than' ('favors building ... rather than to pay'). Ambos lados de la preferencia deben reflejarse como un espejo."
    },
    {
      id: "pp-10",
      nivel: "pl-corr",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Convences a tus colegas de adoptar una nueva herramienta digital para coordinar entregas semanales de trabajo o tesis.",
      enunciado: "Escribe una oración que compare la nueva opción frente a la anterior usando una serie de tres adjetivos todos en grado comparativo (como 'faster, cheaper, and easier' o 'more accurate, less intrusive, and simpler').",
      objetivo: [
        "Serie de tres adjetivos todos en grado comparativo ('-er', 'more' o 'less')",
        "Cero adjetivos en grado base o verbos colados en el tercer término"
      ],
      modelos: [
        "Compared with our old spreadsheets, this shared tracker is noticeably faster, cheaper, and easier for part-time students to navigate.",
        "The redesigned scheduling app turned out to be more accurate, less intrusive, and far simpler to configure than expected."
      ],
      explicacion: "Atrapa el descuido de empezar una serie comparativa y soltar la marca en el tercer adjetivo ('faster, cheaper, and easy to use') o saltar a una cláusula verbal ('and saves time'). En comparaciones múltiples, cada elemento coordinado debe conservar el grado comparativo."
    }
  ]
});
