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
      formula: "[Sujeto singular] + of / with / together with + [plural] → verbo singular",
      nota: "Los complementos preposicionales e incisos con together with, as well as o along with no cambian el número del núcleo. The archive of blueprints requires special care. The curator, together with two interns, oversees the vault."
    },
    {
      titulo: "Conjunciones: neither…nor / not only…but also",
      formula: "neither A nor B / not only A but also B → concuerda con B (el más cercano)",
      nota: "En estructuras correlativas con or, nor o but also manda el sujeto pegado al verbo. Si el primero es plural y el segundo singular, el verbo va en singular: Neither the editors nor the director approves the draft."
    },
    {
      titulo: "Cuantificadores trampa",
      formula: "a number of + plural → plural · the number of / each of / many a → singular",
      nota: "A number of equivale a varios (verbo plural); the number of mide una cifra (verbo singular). Each of + plural y many a + sustantivo singular siempre exigen verbo en singular."
    },
    {
      titulo: "Colectivos y falsos plurales",
      formula: "the police → plural · the news / physics / the US / twenty miles → singular",
      nota: "The police lleva verbo plural porque designa a los agentes. En cambio, incontables en -s (the news, physics), países en plural (the United States) y distancias o cantidades vistas como unidad (twenty miles) van en singular."
    },
    {
      titulo: "Relativos e inversión (there)",
      formula: "one of those who + plural · the only one who + singular · there is/are + sujeto real",
      nota: "En one of those surgeons who double-check, el antecedente es surgeons (plural). Con the only one who stays, el antecedente es one (singular). En there is/are, el verbo concuerda con el sujeto real que viene después."
    }
  ],
  items: [
    {
      id: "ps2-01",
      nivel: "intercalado",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Trabajas en el archivo de un museo en la Ciudad de México y redactas un memorando sobre la conservación de piezas delicadas.",
      enunciado: "Escribe una oración en presente simple o presente perfecto donde el núcleo del sujeto sea singular (como 'the archive', 'the shipment' o 'the series'), pero quede separado del verbo por un complemento con 'of' en plural y una frase de lugar.",
      objetivo: [
        "Sujeto singular + 'of' + sustantivo plural + complemento preposicional adicional",
        "Verbo en presente simple o presente perfecto en 3.ª persona del singular ('is', 'has', 'requires')"
      ],
      modelos: [
        "The newly catalogued archive of colonial blueprints in the basement vaults requires stricter humidity controls before summer arrives.",
        "A fragile shipment of restored ceramic vessels from Oaxaca has remained inside the climate-controlled crate since Tuesday afternoon."
      ],
      explicacion: "Al intercalar un sustantivo plural como 'blueprints' o 'vessels' y otro complemento antes del verbo, el oído tiende a conjugar en plural por cercanía. El núcleo sigue siendo 'archive' o 'shipment', así que el verbo conserva la marca de singular."
    },
    {
      id: "ps2-02",
      nivel: "conjuncion",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Colaboras en la mesa editorial de una revista jurídica y aclaras quién autoriza la publicación de una columna polémica.",
      enunciado: "Une estas dos ideas negativas con 'neither…nor' en presente simple o presente perfecto, colocando primero el sujeto plural y dejando el sujeto singular justo antes del verbo: 'The junior editors don't endorse the draft' y 'the editor-in-chief doesn't endorse it'.",
      objetivo: [
        "Estructura 'Neither [sujeto plural] nor [sujeto singular]'",
        "Verbo afirmativo en 3.ª persona del singular (sin 'don't/doesn't', concordando con el sujeto más cercano)"
      ],
      modelos: [
        "Neither the junior editors nor the editor-in-chief endorses publishing the controversial draft without written clearance from external counsel.",
        "Neither the junior editors nor the editor-in-chief has endorsed the revised manuscript for this quarter's special issue."
      ],
      explicacion: "Cuando el primer elemento de 'neither…nor' va en plural, el error habitual es dejar el verbo en plural por inercia. En esta estructura manda el sujeto pegado al verbo ('editor-in-chief'), además de que 'neither…nor' ya aporta la negación."
    },
    {
      id: "ps2-03",
      nivel: "conjuncion",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Coordinas el área de soporte técnico de una fintech y explicas en un correo quiénes monitorean los incidentes de seguridad.",
      enunciado: "Escribe una oración en presente simple usando 'not only…but also' con un sujeto singular en la primera parte y un sujeto plural justo antes del verbo.",
      objetivo: [
        "Estructura 'Not only [sujeto singular] but also [sujeto plural]'",
        "Verbo en presente simple en plural concordando con el segundo sujeto"
      ],
      modelos: [
        "Not only the duty engineer but also the regional compliance officers monitor suspicious login attempts across every corporate account.",
        "Not only our lead architect but also several external auditors review the encryption logs whenever a payment gateway updates."
      ],
      explicacion: "Con 'not only…but also', muchos hablantes dudan entre singular y plural o aplican la regla al revés. La concordancia depende únicamente del segundo sujeto: como 'officers' y 'auditors' están en plural, el verbo va sin '-s'."
    },
    {
      id: "ps2-04",
      nivel: "cuantificador",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Redactas un resumen ejecutivo sobre el mercado de vivienda en Monterrey y el encarecimiento de las rentas céntricas.",
      enunciado: "Escribe una oración con dos cláusulas contrastantes que incluya 'the number of' en la primera y 'a number of' en la segunda, usando el presente simple o continuo con distinta concordancia en cada verbo.",
      objetivo: [
        "'the number of' + sustantivo plural + verbo en singular",
        "'a number of' + sustantivo plural + verbo en plural"
      ],
      modelos: [
        "Although the number of affordable downtown apartments is shrinking steadily, a number of young families still refuse to relocate.",
        "While the number of vacant commercial lots remains unusually high, a number of local developers are converting old warehouses."
      ],
      explicacion: "Aquí conviene distinguir entre cifra e individuos: 'the number of apartments/lots' nombra un total estadístico y pide verbo singular ('is', 'remains'). En cambio, 'a number of' equivale a 'varios' y exige verbo en plural ('refuse', 'are converting')."
    },
    {
      id: "ps2-05",
      nivel: "cuantificador",
      tipo: "produce",
      consigna: "Producción libre",
      contexto: "Escribes una crónica cultural sobre las dificultades que enfrentan los músicos independientes para sostener giras y grabaciones.",
      enunciado: "Escribe una oración en presente simple o presente perfecto usando 'many a' (o 'many an') seguido de un sustantivo singular y un verbo principal también en singular, más una segunda cláusula que amplíe la idea.",
      objetivo: [
        "'many a' / 'many an' + sustantivo contable en singular",
        "Verbo en 3.ª persona del singular concordando con esa expresión"
      ],
      modelos: [
        "Many a promising indie band abandons national touring altogether once rising venue fees wipe out modest ticket revenues.",
        "Many an experienced sound engineer has left commercial studios because streaming royalties barely cover basic equipment maintenance anymore."
      ],
      explicacion: "Aunque 'many a' expresa pluralidad, su gramática funciona siempre en singular por el artículo 'a/an'. Por eso tanto el sustantivo ('band', 'engineer') como el verbo ('abandons', 'has left') rechazan la forma plural."
    },
    {
      id: "ps2-06",
      nivel: "colectivo",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Comentas con un colega de despacho un caso reciente de fraude digital que ya salió en prensa e investigan las autoridades.",
      enunciado: "Escribe una oración en presente o presente perfecto que incluya 'the news' con verbo en singular y 'the police' con verbo en plural, en un contexto de investigación o ciberseguridad.",
      objetivo: [
        "'the news' + verbo en singular ('is', 'has', 'confirms', 'sounds')",
        "'the police' + verbo en plural ('are', 'have')"
      ],
      modelos: [
        "Even though the news about the data breach sounds unsettling, the police are already tracing the compromised servers overseas.",
        "The latest news from the central bank confirms substantial losses, and the police have frozen three suspect corporate accounts."
      ],
      explicacion: "En inglés se invierte la intuición del español: 'news' termina en '-s', pero es incontable y exige singular ('sounds', 'confirms'). En cambio, 'the police' carece de '-s', pero designa a un cuerpo de agentes y siempre lleva verbo plural ('are', 'have')."
    },
    {
      id: "ps2-07",
      nivel: "colectivo",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Analizas un informe de infraestructura sobre los retos del transporte ferroviario y la red eléctrica en Norteamérica.",
      enunciado: "Escribe una sola oración en presente simple o presente perfecto que combine 'the United States' con verbo en singular y una medida como 'twenty miles' también con verbo en singular.",
      objetivo: [
        "'the United States' + verbo en 3.ª persona del singular ('has', 'lacks', 'is')",
        "'twenty miles' (u otra distancia plural vista como unidad) + verbo en singular"
      ],
      modelos: [
        "Because the United States lacks modern coastal rail, twenty miles by regional train often takes nearly an hour during peak service.",
        "Although the United States has upgraded major power grids, twenty miles between mountain towns remains expensive to electrify reliably."
      ],
      explicacion: "Los topónimos con forma plural como 'the United States' representan una sola nación y concuerdan siempre en singular. Igual ocurre con distancias o cantidades globales como 'twenty miles': aunque haya un sustantivo plural en medio ('towns'), se miden como un bloque único."
    },
    {
      id: "ps2-08",
      nivel: "relativo",
      tipo: "produce",
      consigna: "Contraste",
      contexto: "Evalúas el desempeño de dos médicos residentes en el hospital universitario donde haces tus prácticas clínicas.",
      enunciado: "Escribe una oración que contraste 'one of those… who' con verbo en plural frente a 'the only one… who' con verbo en singular, describiendo hábitos profesionales en presente.",
      objetivo: [
        "'one of those [sustantivo plural] who' + verbo en plural",
        "'the only one [of…] who' + verbo en singular"
      ],
      modelos: [
        "Dr. Morales is one of those surgeons who double-check every lab chart, and the only one who stays after midnight.",
        "Sofia is one of those residents who refuse to rush patient intakes, yet the only one who consistently finishes charts early."
      ],
      explicacion: "El antecedente de 'who' cambia el número del verbo: en 'one of those surgeons/residents who…', describes una cualidad compartida por todo el grupo (plural). Al introducir 'the only one', el relativo apunta a un solo individuo y exige verbo singular."
    },
    {
      id: "ps2-09",
      nivel: "relativo",
      tipo: "produce",
      consigna: "Transforma",
      contexto: "Revisas las condiciones de una clínica comunitaria antes de una inspección sanitaria y redactas la lista de pendientes.",
      enunciado: "Reescribe esta idea en dos cláusulas usando inversión con 'there' sin contraer ('there's' prohibido): 'Two broken microscopes and a faulty autoclave are in the lab.' Empieza la primera cláusula con 'There are' y usa 'there is' en la segunda para señalar un elemento singular pendiente.",
      objetivo: [
        "'There are' + sujeto plural al inicio de la oración (sin contracción)",
        "'there is' + sujeto singular en la segunda cláusula"
      ],
      modelos: [
        "There are two broken microscopes in the side lab, and there is still a faulty autoclave awaiting repair downstairs.",
        "There are two broken microscopes awaiting calibration today, while there is only one functioning centrifuge left on this floor."
      ],
      explicacion: "Con 'there is/are', la palabra 'there' ocupa la posición inicial pero no es el sujeto real; el verbo debe mirar hacia adelante. En inglés escrito de nivel C1, usar 'there's' antes de un sustantivo plural como 'two broken microscopes' se considera error de concordancia."
    },
    {
      id: "ps2-10",
      nivel: "trampas",
      tipo: "produce",
      consigna: "Trampa",
      contexto: "Formas parte del comité de becas de ingeniería aeroespacial y explicas en una junta por qué se exigen ciertos requisitos teóricos.",
      enunciado: "Escribe una oración en presente simple que combine 'Each of' + sustantivo plural, un inciso intercalado con 'together with' o 'as well as' en plural, y el sustantivo 'physics' con su verbo en singular.",
      objetivo: [
        "'Each of' + determinante + sustantivo plural + verbo en singular",
        "Inciso con 'together with' o 'as well as' + plural que no altera la concordancia",
        "'physics' + verbo en 3.ª persona del singular"
      ],
      modelos: [
        "Each of the scholarship finalists, together with two faculty advisors, agrees that applied physics remains essential for propulsion design.",
        "Each of these aerospace modules, as well as the optional workshops, proves that theoretical physics underpins every trajectory calculation."
      ],
      explicacion: "Esta oración reúne tres fuentes de error simultáneas: 'each of' pide verbo singular aunque siga un plural ('finalists', 'modules'), los incisos con 'together with' o 'as well as' nunca suman sujetos, y disciplinas acabadas en '-ics' como 'physics' siempre concuerdan en singular."
    }
  ]
});
