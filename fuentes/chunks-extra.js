/* 40 chunks nuevos. Mismo esquema que chunks-datos.js. */
window.CHUNKS = (window.CHUNKS || []).concat([
  /* ==================== APERTURA (10) ==================== */
  {
    id: `between-you-and-me`,
    chunk: `between you and me`,
    es: `aquí entre nos; entre tú y yo`,
    tipo: `apertura`,
    funcion: `opinion`,
    registro: `informal`,
    tema: `social`,
    nivel: 1,
    peso: 2,
    trampa: `En español usamos pronombres de sujeto (“entre tú y yo”), por lo que casi todos calcan “between you and I”. En inglés toda preposición exige pronombre objeto: siempre es “between you and me”, sin excepción.`,
    ejemplos: [
      {
        en: `Between you and me, I think Rodrigo only invited us because nobody else confirmed for Saturday.`,
        es: `Aquí entre nos, creo que Rodrigo solo nos invitó porque nadie más le confirmó para el sábado.`,
        nota: `Abre en registro confidencial seguido de coma para marcar que el juicio personal no debe salir de esa charla.`
      },
      {
        en: `Everyone praised the caterer, though between you and me, the mole tasted straight out of a jar.`,
        es: `Todos alabaron el banquete, aunque entre tú y yo, el mole sabía directo de frasco del súper.`,
        nota: `Insertado tras “though” entre comas, baja el volumen social y crea complicidad frente a la opinión pública.`
      }
    ],
    practica: [
      {
        consigna: `Confiésale en voz baja a una amiga de confianza que el departamento nuevo de tu primo te pareció carísimo para lo chico que está. Abre con between you and me.`,
        modelo: `Between you and me, my cousin is paying way too much rent for such a tiny apartment.`,
        nota: `El pronombre objeto “me” tras “between” mantiene la gramática natural mientras suavizas un comentario indiscreto.`
      },
      {
        consigna: `En una comida familiar todos elogian el pastel comprado, pero tú le comentas en privado a tu hermana que estaba bastante seco. Integra between you and me a mitad de la frase.`,
        modelo: `Everyone asked for a second slice, although between you and me, that cake was pretty dry today.`,
        nota: `Después de “although” funciona como inciso de confianza que separa la cortesía pública de tu impresión real.`
      }
    ]
  },
  {
    id: `from-day-one`,
    chunk: `from day one`,
    es: `desde el primer día; desde el arranque`,
    tipo: `apertura`,
    funcion: `tiempo`,
    registro: `neutro`,
    tema: `trabajo`,
    nivel: 1,
    peso: 3,
    trampa: `En español usamos artículo y ordinal (“desde el primer día”), pero este chunk fijo usa sustantivo sin artículo más número cardinal: “from day one”. Decir “from the day one” delata traducción literal.`,
    ejemplos: [
      {
        en: `From day one, Laura asked sharp questions in meetings and documented every change she made to the code.`,
        es: `Desde el primer día, Laura hizo preguntas agudas en las juntas y documentó cada cambio que metió al código.`,
        nota: `Al inicio con pasado simple subraya constancia ininterrumpida desde el momento exacto en que empezó una etapa.`
      },
      {
        en: `We warned the vendor about warehouse humidity from day one, yet they still shipped cardboard boxes without plastic.`,
        es: `Le advertimos al proveedor sobre la humedad de la bodega desde el primer día, y aun así mandó cajas sin plástico.`,
        nota: `Al final de la primera cláusula refuerza la legitimidad de un reclamo laboral porque el aviso no fue tardío.`
      }
    ],
    practica: [
      {
        consigna: `Reconoce en una evaluación anual que el nuevo analista se adaptó al ritmo del equipo desde su llegada sin necesitar supervisión constante. Abre con from day one.`,
        modelo: `From day one, the new analyst matched our team's pace without needing constant supervision by senior managers.`,
        nota: `Posicionado al frente con coma, da fuerza narrativa a un elogio profesional en registro neutro.`
      },
      {
        consigna: `Explica a un cliente que las reglas de reembolso quedaron claras en el contrato desde que arrancó el proyecto. Incluye from day one en tu oración.`,
        modelo: `The refund terms have been clear in our service agreement from day one, before any work started.`,
        nota: `Combina de maravilla con pretérito perfecto (“have been”) cuando la condición original sigue vigente hoy.`
      }
    ]
  },
  {
    id: `looking-back`,
    chunk: `looking back`,
    es: `viendo hacia atrás; en retrospectiva`,
    tipo: `apertura`,
    funcion: `tiempo`,
    registro: `neutro`,
    tema: `diario`,
    nivel: 1,
    peso: 2,
    trampa: `Evita meter preposiciones sobrantes como “looking to back” o calcar “seeing back”. Además, cuida la gramática del participio: el sujeto que viene después de la coma debe ser la persona que recuerda, no un objeto.`,
    ejemplos: [
      {
        en: `Looking back, I should have bought a good desk chair the week I started working from home.`,
        es: `Viendo hacia atrás, debí haber comprado una buena silla de escritorio la semana que empecé a trabajar desde casa.`,
        nota: `Se empareja de forma natural con modales perfectos (“should have bought”) para evaluar decisiones pasadas con perspectiva.`
      },
      {
        en: `Moving to Guadalajara felt terrifying in January, though looking back, it was the smartest change we ever made.`,
        es: `Mudarnos a Guadalajara daba pánico en enero, aunque en retrospectiva fue el cambio más inteligente que hemos hecho.`,
        nota: `Aquí actúa como inciso parentético que contrasta la emoción del momento pasado con el juicio sereno actual.`
      }
    ],
    practica: [
      {
        consigna: `Reflexiona sobre cómo vender aquel coche viejo que se descomponía cada quincena te ahorró muchísimo dinero y dolores de cabeza. Abre con looking back.`,
        modelo: `Looking back, I saved a ton of money by selling that old car before the transmission failed.`,
        nota: `Fíjate que “I” va justo tras la coma para que el participio “looking back” tenga sujeto humano válido.`
      },
      {
        consigna: `Comenta con un amigo que en su momento te dio coraje perder aquel tren, pero hoy agradeces la noche extra en Puebla. Usa looking back a mitad de la oración.`,
        modelo: `Missing the bus frustrated me that night, yet looking back, I loved spending an extra morning in Puebla.`,
        nota: `Colocado entre “yet” y la cláusula principal, marca el cambio temporal del enojo pasado a la valoración presente.`
      }
    ]
  },
  {
    id: `at-first-glance`,
    chunk: `at first glance`,
    es: `a simple vista; de entrada`,
    tipo: `apertura`,
    funcion: `contraste`,
    registro: `neutro`,
    tema: `estudio`,
    nivel: 2,
    peso: 3,
    trampa: `El calco mexicano número uno aquí es “at simple sight” o “at first view”, que no son idiomáticos para revisar datos o textos. Lleva siempre “at” y va sin artículo indefinido (“at a first glance” sobra).`,
    ejemplos: [
      {
        en: `At first glance, the two formulas look identical, until you notice the minus sign inside the bracket.`,
        es: `A simple vista, las dos ecuaciones parecen idénticas, hasta que notas el signo negativo dentro del paréntesis.`,
        nota: `Prepara gramaticalmente un contraste con verbos de apariencia (“look”, “seem”) seguidos de una corrección posterior.`
      },
      {
        en: `The survey results seem encouraging at first glance, although half the respondents came from a single faculty.`,
        es: `Los resultados de la encuesta parecen alentadores de entrada, aunque la mitad de los encuestados vino de una sola facultad.`,
        nota: `Al cerrar la primera cláusula, advierte en tono académico que la primera lectura superficial engaña.`
      }
    ],
    practica: [
      {
        consigna: `Explica en clase que un artículo parece bien fundamentado de entrada, pero sus gráficas mezclan dos escalas distintas. Abre con at first glance.`,
        modelo: `At first glance, the article seems solid, yet its main charts mix two completely different measurement scales.`,
        nota: `Combinar este marcador de apertura con “seems” más “yet” arma una crítica analítica limpia de nivel B1-B2.`
      },
      {
        consigna: `Comenta a tu compañera de laboratorio que el problema de física se veía dificilísimo al principio, aunque salía en tres pasos. Integra at first glance.`,
        modelo: `That physics problem looked impossible at first glance, though we solved it cleanly in just three steps.`,
        nota: `Después del predicado adjetival acota que la dificultad era solo visual antes de leer con calma los datos.`
      }
    ]
  },
  {
    id: `as-it-turns-out`,
    chunk: `as it turns out`,
    es: `resulta que; al final resultó que`,
    tipo: `apertura`,
    funcion: `aclaracion`,
    registro: `neutro`,
    tema: `viajes`,
    nivel: 2,
    peso: 3,
    trampa: `Como en español abrimos sin sujeto (“resulta que cerraron”), muchos dicen “results that” o “it results that”, que en inglés suena a tabla estadística. Necesitas el sujeto vacío “it” y el phrasal verb “turns out”.`,
    ejemplos: [
      {
        en: `As it turns out, our hostel ticket already included ferry transfers, so we didn't pay an extra peso.`,
        es: `Resulta que nuestro boleto del hostal ya incluía el traslado en ferry, así que no pagamos ni un peso extra.`,
        nota: `Va en presente simple (“turns out”) incluso al contar anécdotas pasadas, lo que da viveza inmediata al relato.`
      },
      {
        en: `We rushed to the terminal in a panic, and as it turns out, the flight had been delayed anyway.`,
        es: `Corrimos a la terminal muertos de nervios y, al final resultó que el vuelo estaba demorado de todos modos.`,
        nota: `Después de “and” introduce la ironía del desenlace real que vuelve innecesario todo el apuro anterior.`
      }
    ],
    practica: [
      {
        consigna: `Cuenta que pensabas necesitar visa para hacer escala en Toronto, pero descubriste en la embajada que bastaba una autorización electrónica rápida. Abre con as it turns out.`,
        modelo: `As it turns out, Mexican travelers only need a quick electronic authorization for a layover in Toronto.`,
        nota: `Presenta el dato verificado como hallazgo grato que corrige una preocupación previa muy común al viajar.`
      },
      {
        consigna: `Narra que temían quedarse sin mesa en el restaurante del puerto, pero al llegar descubrieron que los martes estaba casi vacío. Usa as it turns out.`,
        modelo: `We worried about waiting outside for hours, yet as it turns out, the harbor restaurant stays quiet Tuesdays.`,
        nota: `El presente habitual tras la coma contrasta de forma natural con el temor en pasado de la primera cláusula.`
      }
    ]
  },
  {
    id: `all-kidding-aside`,
    chunk: `all kidding aside`,
    es: `fuera de broma; ya hablando en serio`,
    tipo: `apertura`,
    funcion: `enfasis`,
    registro: `informal`,
    tema: `social`,
    nivel: 2,
    peso: 2,
    trampa: `Nunca calques “out of joke” ni “without joking” para cambiar de tono tras una risa. En inglés el adverbio “aside” se coloca después de “all kidding” para apartar el cotorreo y pasar a algo sincero.`,
    ejemplos: [
      {
        en: `All kidding aside, thank you for driving me to the clinic last night when my fever spiked.`,
        es: `Fuera de broma, gracias por llevarme a la clínica anoche cuando me subió tanto la fiebre.`,
        nota: `Corta el tono ligero de una plática entre amigos para que un agradecimiento genuino no se tome a juego.`
      },
      {
        en: `We tease Diego about his spreadsheets, though all kidding aside, our trip would fall apart without him.`,
        es: `Carrilleamos a Diego por sus hojas de cálculo, aunque fuera de broma, nuestro viaje se caería a pedazos sin él.`,
        nota: `Funciona como bisagra afectiva: reconoce la broma previa y subraya enseguida el reconocimiento real.`
      }
    ],
    practica: [
      {
        consigna: `Después de bromear sobre cuánto café toma tu amiga antes de exponer, dile ya en serio que su conferencia de hoy estuvo brillante. Abre con all kidding aside.`,
        modelo: `All kidding aside, your talk this afternoon kept the entire room hooked from the first slide onward.`,
        nota: `Marca un cambio nítido de registro afectivo que le da peso real al cumplido frente a las bromas previas.`
      },
      {
        consigna: `Se estaban riendo de lo viejo que está el edificio donde rentas, pero advierte ya en serio que revisen la presión del gas. Integra all kidding aside.`,
        modelo: `The squeaky stairs are hilarious, but all kidding aside, we really should get that gas heater inspected.`,
        nota: `Precedido de “but”, frena la risa grupal a tiempo para que una advertencia doméstica se tome con seriedad.`
      }
    ]
  },
  {
    id: `lets-face-it`,
    chunk: `let's face it`,
    es: `aceptémoslo; seamos realistas`,
    tipo: `apertura`,
    funcion: `acuerdo`,
    registro: `informal`,
    tema: `opinion`,
    nivel: 2,
    peso: 3,
    trampa: `No olvides el pronombre “it” (“let's face” a secas es incorrecto) ni uses “let's confront it”. Como el imperativo “let's” mete al oyente en el mismo saco, resérvalo para verdades compartidas en confianza, nunca para regañar a un cliente.`,
    ejemplos: [
      {
        en: `Let's face it, nobody reads forty-page instruction manuals when they buy a coffee maker for the kitchen.`,
        es: `Seamos realistas, nadie lee manuales de cuarenta páginas cuando compra una cafetera para la cocina.`,
        nota: `Invoca complicidad inmediata apelando a una costumbre cotidiana que nadie en la mesa puede negar.`
      },
      {
        en: `We keep promising to jog at six, though let's face it, neither of us wakes up early.`,
        es: `Seguimos prometiendo salir a correr a las seis, aunque aceptémoslo, ninguno de los dos madruga.`,
        nota: `Intercalado tras “though”, desinfla con humor autocrítico un plan poco realista donde ambos están incluidos.`
      }
    ],
    practica: [
      {
        consigna: `Opina con tus compañeros que comprar caminadoras para la sala casi siempre termina sirviendo solo para colgar chamarras y ropa. Abre con let's face it.`,
        modelo: `Let's face it, most home treadmills end up holding jackets and laundry after the second month.`,
        nota: `Suena cercano y persuasivo en charlas de opinión porque te incluye en la misma debilidad humana que describes.`
      },
      {
        consigna: `Reconoce con tu grupo de amigos que nadie va a cocinar el domingo después de la boda y mejor dejen comida preparada. Usa let's face it a mitad de la frase.`,
        modelo: `We should freeze soup today because, let's face it, nobody will feel like cooking Sunday after the wedding.`,
        nota: `Entre comas tras “because” rompe la rigidez causal y convierte el argumento práctico en sentido común compartido.`
      }
    ]
  },
  {
    id: `for-the-record`,
    chunk: `for the record`,
    es: `que conste que; para que quede claro`,
    tipo: `apertura`,
    funcion: `aclaracion`,
    registro: `formal`,
    tema: `trabajo`,
    nivel: 2,
    peso: 2,
    trampa: `Evita calcar “that it consts” o cambiar la preposición a “in the record”. Viene del lenguaje de actas y juicios: úsalo para dejar asentada tu postura oficial cuando temes que luego te atribuyan una decisión ajena.`,
    ejemplos: [
      {
        en: `For the record, our engineering team recommended postponing the launch until all payment tests passed cleanly.`,
        es: `Para que quede claro, nuestro equipo de ingeniería recomendó posponer el lanzamiento hasta pasar todas las pruebas de pago.`,
        nota: `Establece constancia formal en una junta para deslindar responsabilidades sin alzar la voz ni sonar agresivo.`
      },
      {
        en: `I will support the final vote, though for the record, I still believe the timeline is unrealistic.`,
        es: `Apoyaré la votación final, aunque que conste que sigo creyendo que el calendario es poco realista.`,
        nota: `Permite sumarte a un acuerdo institucional dejando registrada con elegancia tu reserva técnica.`
      }
    ],
    practica: [
      {
        consigna: `En una reunión de seguimiento aclara con firmeza cortés que tú enviaste las cifras corregidas el martes antes del cierre contable. Abre con for the record.`,
        modelo: `For the record, I sent the corrected budget figures on Tuesday afternoon two hours ahead of closing.`,
        nota: `Corrige una imprecisión frente a jefes o colegas con tono objetivo de acta, evitando sonar defensivo o emocional.`
      },
      {
        consigna: `Acepta probar el nuevo proveedor de mensajería, pero deja asentado que tú preferías renovar con la empresa local actual. Integra for the record.`,
        modelo: `We can test the new courier service, although for the record, I still prefer our current local vendor.`,
        nota: `Después de “although” equilibra cooperación práctica en equipo con transparencia sobre cuál fue tu recomendación inicial.`
      }
    ]
  },
  {
    id: `all-things-considered`,
    chunk: `all things considered`,
    es: `tomando todo en cuenta; haciendo balance`,
    tipo: `apertura`,
    funcion: `cierre`,
    registro: `neutro`,
    tema: `viajes`,
    nivel: 3,
    peso: 3,
    trampa: `No digas “taking all in count” ni pongas “thing” en singular: es una construcción absoluta fija en plural. A diferencia de “long story short” (que salta anécdotas), esta sopesa pros y contras antes de dar un veredicto global.`,
    ejemplos: [
      {
        en: `All things considered, driving through Chiapas took longer than flying, yet the mountain views made every hour worthwhile.`,
        es: `Haciendo balance, manejar por Chiapas tomó más tiempo que volar, pero las vistas de montaña valieron cada hora.`,
        nota: `Como cláusula participial absoluta, sintetiza inconvenientes y recompensas para entregar una evaluación final madura.`
      },
      {
        en: `It rained twice and one museum closed early, but all things considered, our week in Montreal went smoothly.`,
        es: `Llovió dos veces y un museo cerró temprano, pero tomando todo en cuenta, nuestra semana en Montreal salió muy bien.`,
        nota: `Tras “but”, recoge los contratiempos recién listados y declara que el saldo general sigue siendo positivo.`
      }
    ],
    practica: [
      {
        consigna: `Haz el balance final de unas vacaciones donde el hotel era modesto, pero comieron increíble y gastaron menos de lo previsto. Abre con all things considered.`,
        modelo: `All things considered, our modest hotel mattered very little because the food was incredible and we stayed under budget.`,
        nota: `Demuestra fluidez B2-C1 al cerrar una reseña oral integrando múltiples variables en un solo juicio ponderado.`
      },
      {
        consigna: `Evalúa cómo salió un congreso fuera de tu ciudad: hubo retrasos en el registro, pero hiciste contactos valiosísimos. Usa all things considered tras una conjunción.`,
        modelo: `Registration ran late on Monday morning, yet all things considered, the conference gave us three great industry contacts.`,
        nota: `En posición medial entre comas evita que un detalle negativo inicial opaque la conclusión global favorable.`
      }
    ]
  },
  {
    id: `contrary-to-popular-belief`,
    chunk: `contrary to popular belief`,
    es: `contrario a la creencia popular; aunque muchos creen lo contrario`,
    tipo: `apertura`,
    funcion: `contraste`,
    registro: `formal`,
    tema: `estudio`,
    nivel: 3,
    peso: 1,
    trampa: `Dos errores típicos del hispanohablante: meter el artículo “the” (“contrary to the popular belief”) y usar la preposición “against” en vez de “to”. En inglés “belief” va aquí como sustantivo incontable sin artículo.`,
    ejemplos: [
      {
        en: `Contrary to popular belief, desert nights drop near freezing because dry air holds very little daytime heat.`,
        es: `Contrario a la creencia popular, las noches del desierto bajan casi a cero porque el aire seco retiene poco calor.`,
        nota: `Abre exposiciones académicas desmontando un mito extendido antes de explicar el mecanismo físico que lo desmiente.`
      },
      {
        en: `Adults actually learn syntax faster than toddlers, contrary to popular belief, when both receive equal study hours.`,
        es: `De hecho, los adultos aprenden sintaxis más rápido que los niños pequeños, aunque muchos creen lo contrario, con horas iguales.`,
        nota: `Intercalado entre comas destaca el carácter sorprendente del hallazgo científico sin perder sobriedad formal.`
      }
    ],
    practica: [
      {
        consigna: `Desmiente en una presentación universitaria el mito de que los murciélagos son ciegos explicando que muchas especies ven bastante bien de noche. Abre con contrary to popular belief.`,
        modelo: `Contrary to popular belief, bats are not blind at all and many species actually see quite well at night.`,
        nota: `Fíjate en la ausencia total de artículo antes de “popular belief”, marca inmediata de precisión en registro formal.`
      },
      {
        consigna: `Aclara en un ensayo oral sobre nutrición que congelar verduras frescas conserva casi todas sus vitaminas. Integra contrary to popular belief.`,
        modelo: `Freezing fresh vegetables right after harvest preserves almost every vitamin, contrary to popular belief among supermarket shoppers.`,
        nota: `Colocado al cierre permite lanzar primero el dato verificable y rematar contrastándolo con el prejuicio común.`
      }
    ]
  },
  /* ==================== CONECTOR (10) ==================== */
  {
    id: `as-a-result`,
    chunk: `as a result`,
    es: `como resultado; a raíz de eso`,
    tipo: `conector`,
    funcion: `causa`,
    registro: `neutro`,
    tema: `trabajo`,
    nivel: 1,
    peso: 3,
    trampa: `Muchos hispanohablantes se comen el artículo y dicen “as result”, o le pegan “of” delante de una oración completa (“as a result of we changed”). Antes de sujeto y verbo va solo “as a result,” seguido de coma.`,
    ejemplos: [
      {
        en: `We automated invoice reminders in March, and as a result, late client payments dropped by forty percent.`,
        es: `Automatizamos los recordatorios de facturas en marzo y, como resultado, los pagos atrasados cayeron cuarenta por ciento.`,
        nota: `Enlaza una acción operativa concreta con su efecto medible sin sonar tan rígido como “consequently”.`
      },
      {
        en: `Two key suppliers missed their delivery window; as a result, the assembly line paused for six hours.`,
        es: `Dos proveedores clave fallaron en su ventana de entrega; a raíz de eso, la línea de ensamblaje paró seis horas.`,
        nota: `Después de punto y coma y seguido de coma, ordena con claridad ejecutiva la cadena causa-efecto.`
      }
    ],
    practica: [
      {
        consigna: `Explica en tu reporte semanal que acortaron el formulario de registro y gracias a eso subieron las suscripciones diarias. Conecta ambas ideas con as a result.`,
        modelo: `Our team shortened the signup form last week, and as a result, daily subscriptions rose right away.`,
        nota: `Recuerda mantener el artículo indefinido “a” intacto y cerrar el conector con coma antes del nuevo sujeto.`
      },
      {
        consigna: `Informa que el servidor principal se cayó veinte minutos al mediodía y por eso varios pedidos se procesaron duplicados. Usa as a result.`,
        modelo: `The main server crashed for twenty minutes at noon; as a result, several orders went through twice.`,
        nota: `Une el incidente técnico con su síntoma práctico de manera directa y comprensible para cualquier área.`
      }
    ]
  },
  {
    id: `such-as`,
    chunk: `such as`,
    es: `tales como; como por ejemplo`,
    tipo: `conector`,
    funcion: `ejemplo`,
    registro: `neutro`,
    tema: `estudio`,
    nivel: 1,
    peso: 3,
    trampa: `Jamás mezcles “such like” ni agregues “for example” o puntos suspensivos/“etc.” al final de una lista con “such as” (ya indica por sí solo que la lista es parcial). Tampoco pongas coma justo después de “as”.`,
    ejemplos: [
      {
        en: `Fermented foods such as yogurt, kimchi, and kefir help restore healthy gut bacteria after taking strong antibiotics.`,
        es: `Los alimentos fermentados, como el yogur, el kimchi y el kéfir, ayudan a restaurar la flora intestinal tras tomar antibióticos.`,
        nota: `Se incrusta directo detrás del sustantivo plural sin comas cuando restringe qué subgrupo exacto estás ilustrando.`
      },
      {
        en: `Several Mexican cities offer great bike networks, such as Guadalajara and Mexico City on Sunday mornings.`,
        es: `Varias ciudades mexicanas ofrecen buenas redes ciclistas, tales como Guadalajara y la Ciudad de México los domingos.`,
        nota: `A diferencia de “for instance”, introduce sintagmas nominales directos sin requerir una oración nueva.`
      }
    ],
    practica: [
      {
        consigna: `Explica que ciertos metales conductores, como el cobre y la plata, permiten transmitir corriente eléctrica con mínima pérdida de calor. Usa such as sin coma después.`,
        modelo: `Conductive metals such as copper and silver carry electrical current efficiently with minimal heat loss.`,
        nota: `Fluye limpio dentro del sujeto sin pausas innecesarias y evita repetir “like”, que en textos académicos suena informal.`
      },
      {
        consigna: `Recomienda usar fuentes primarias para la tesis, poniendo como muestra cartas antiguas y censos municipales. Conecta los ejemplos con such as.`,
        modelo: `Your thesis should rely on primary sources, such as old family letters and municipal census records.`,
        nota: `Precede sustantivos concretos al cierre de la oración sin añadir un redundante “and etcetera” al final.`
      }
    ]
  },
  {
    id: `or-else`,
    chunk: `or else`,
    es: `si no; de lo contrario`,
    tipo: `conector`,
    funcion: `causa`,
    registro: `informal`,
    tema: `diario`,
    nivel: 1,
    peso: 2,
    trampa: `En México decimos “apúrate, si no no llegamos” y muchos calcan “hurry up, if no we don't arrive”, que en inglés es imposible. Para enlazar una acción urgente con lo malo que pasará si fallas, usa “or else”.`,
    ejemplos: [
      {
        en: `Put sunscreen on your shoulders right now, or else you'll look like a boiled lobster by tonight.`,
        es: `Ponte bloqueador en los hombros ahorita mismo, si no vas a parecer camarón cocido para hoy en la noche.`,
        nota: `Conecta un imperativo cotidiano con su consecuencia futura con “will”, patrón oral rapidísimo y natural.`
      },
      {
        en: `I have to set two alarms before early flights, or else I sleep straight through the first ring.`,
        es: `Tengo que poner dos alarmas antes de vuelos tempraneros; de lo contrario me sigo de largo con la primera.`,
        nota: `Con presente simple en ambas cláusulas explica por qué mantienes una rutina preventiva en tu día a día.`
      }
    ],
    practica: [
      {
        consigna: `Adviértele a tu hermano que baje la leche al refri enseguida porque con este calor se va a cortar antes de la cena. Usa or else.`,
        modelo: `Put that milk carton back in the fridge now, or else it will spoil before dinner tonight.`,
        nota: `Sustituye toda una condicional larga (“if you don't put it back...”) por dos palabras ágiles de casa.`
      },
      {
        consigna: `Cuenta que necesitan salir del departamento antes de las siete para no quedarse atorados una hora en el tráfico escolar. Conecta con or else.`,
        modelo: `We need to leave the apartment before seven, or else school traffic will trap us for an hour.`,
        nota: `Expresa urgencia práctica entre familiares o amigos sin el tono solemne que tendría “otherwise” en un reglamento.`
      }
    ]
  },
  {
    id: `from-time-to-time`,
    chunk: `from time to time`,
    es: `de vez en cuando; cada tanto`,
    tipo: `conector`,
    funcion: `tiempo`,
    registro: `neutro`,
    tema: `social`,
    nivel: 2,
    peso: 2,
    trampa: `Jamás pluralices diciendo “from times to times” ni mezcles el calco “from time in when” por pensar en “de vez en cuando”. Es una estructura simétrica e invariable en singular.`,
    ejemplos: [
      {
        en: `Most weekends we cook dinner together at home, though from time to time we splurge on seafood.`,
        es: `Casi todos los fines cocinamos juntos en casa, aunque de vez en cuando nos damos un gusto con mariscos.`,
        nota: `Después de “though” introduce la excepción agradable que rompe la rutina descrita en la primera mitad.`
      },
      {
        en: `Even after moving to different cities, our college group still meets in Queretaro from time to time.`,
        es: `Incluso después de mudarnos a distintas ciudades, nuestro grupo de la carrera sigue viéndose en Querétaro cada tanto.`,
        nota: `Al cierre de la oración matiza la frecuencia con más naturalidad conversacional que un seco “occasionally”.`
      }
    ],
    practica: [
      {
        consigna: `Cuenta que ya casi no ves televisión abierta, pero cada tanto te juntas con tus primos cuando juega la selección. Enlaza con from time to time.`,
        modelo: `I rarely watch broadcast television anymore, although from time to time I join my cousins for soccer matches.`,
        nota: `Contrasta un hábito general negativo (“rarely”) con las reuniones puntuales que sí disfrutas mantener.`
      },
      {
        consigna: `Explica que tu excompañera ahora vive en Monterrey y aun así se mandan notas de voz largas de vez en cuando para ponerse al día. Usa from time to time.`,
        modelo: `Clara lives in Monterrey now, yet we still trade long voice notes from time to time to catch up.`,
        nota: `En posición final mantiene ligero el ritmo de la cláusula principal sin recargar de adverbios el verbo.`
      }
    ]
  },
  {
    id: `in-the-long-run`,
    chunk: `in the long run`,
    es: `a la larga; a largo plazo`,
    tipo: `conector`,
    funcion: `tiempo`,
    registro: `neutro`,
    tema: `opinion`,
    nivel: 2,
    peso: 3,
    trampa: `Evita calcar “at the long” o cambiar la preposición a “on the long run”. Siempre va con “in” y artículo “the”, y sirve específicamente cuando el efecto futuro contradice la comodidad o el gasto inmediato.`,
    ejemplos: [
      {
        en: `Buying cheap shoes feels smart at checkout, yet in the long run, you spend twice as much replacing them.`,
        es: `Comprar zapatos baratos se siente listo en la caja, pero a la larga gastas el doble reponiéndolos.`,
        nota: `Articula el contraste clásico entre ahorro aparente hoy y costo acumulado real con el paso de los meses.`
      },
      {
        en: `Fixing your posture takes daily effort now, though your lower back will thank you in the long run.`,
        es: `Corregir la postura exige esfuerzo diario hoy, aunque tu espalda baja te lo agradecerá a la larga.`,
        nota: `Colocado al cierre equilibra el sacrificio en presente (“now”) con la recompensa futura con “will”.`
      }
    ],
    practica: [
      {
        consigna: `Defiende que aislar bien las ventanas del departamento cuesta caro al inicio, pero a la larga reduce muchísimo el recibo de luz. Usa in the long run.`,
        modelo: `Insulating apartment windows costs plenty upfront, yet in the long run, it cuts your electricity bill dramatically.`,
        nota: `Emparejar “upfront” en la primera cláusula con “in the long run” en la segunda suena a inglés nativo impecable.`
      },
      {
        consigna: `Opina que evitar conversaciones incómodas da paz hoy, pero a largo plazo daña la confianza en cualquier amistad. Integra in the long run.`,
        modelo: `Avoiding awkward conversations feels peaceful today, although it damages trust in any close friendship in the long run.`,
        nota: `Cierra la reflexión subrayando el horizonte temporal amplio donde realmente se mide una relación.`
      }
    ]
  },
  {
    id: `rather-than`,
    chunk: `rather than`,
    es: `en vez de; más que`,
    tipo: `conector`,
    funcion: `contraste`,
    registro: `neutro`,
    tema: `estudio`,
    nivel: 2,
    peso: 3,
    trampa: `No uses “more than” cuando sustituyes una acción por otra (“decidí caminar más que esperar” con “more than” confunde). Además, tras un infinitivo con “to”, el verbo que sigue a “rather than” va limpio sin repetir “to”.`,
    ejemplos: [
      {
        en: `Good language teachers push students to build full sentences rather than memorize isolated vocabulary lists before exams.`,
        es: `Los buenos profes de idiomas impulsan a armar frases completas en vez de memorizar listas sueltas antes del examen.`,
        nota: `Fíjate en el paralelismo verbal: tras “to build”, sigue el verbo base “memorize” sin repetir la partícula “to”.`
      },
      {
        en: `We chose to interview local shopkeepers directly, rather than relying only on outdated municipal statistics.`,
        es: `Elegimos entrevistar directo a comerciantes del barrio, en vez de apoyarnos solo en estadísticas municipales viejas.`,
        nota: `También admite gerundio (“relying”) tras coma cuando descartas un método entero de investigación.`
      }
    ],
    practica: [
      {
        consigna: `Recomienda a un estudiante resumir cada capítulo con sus propias palabras en vez de subrayar páginas enteras con marcatextos amarillo. Usa rather than.`,
        modelo: `Try summarizing each chapter in your own words rather than highlighting whole pages with a yellow marker.`,
        nota: `Mantiene paralelismo exacto con dos gerundios (“summarizing... rather than highlighting”), regla clave de estilo limpio.`
      },
      {
        consigna: `Explica que el taller evalúa cómo resuelves problemas nuevos en equipo más que repetir fórmulas de memoria. Conecta ambas ideas con rather than.`,
        modelo: `The workshop grades how you solve new problems together rather than repeating formulas from memory.`,
        nota: `Pone el foco en la opción preferida al inicio y descarta con elegancia la práctica mecánica al final.`
      }
    ]
  },
  {
    id: `as-long-as`,
    chunk: `as long as`,
    es: `siempre y cuando; mientras`,
    tipo: `conector`,
    funcion: `acuerdo`,
    registro: `neutro`,
    tema: `social`,
    nivel: 2,
    peso: 3,
    trampa: `Olvídate del calco “always and when” (no existe en inglés). Y recuerda la regla de oro de las condicionales: aunque pongas una condición para mañana o el sábado, después de “as long as” va presente simple, nunca “will”.`,
    ejemplos: [
      {
        en: `You can borrow my camping stove this weekend, as long as you bring it back clean on Monday.`,
        es: `Te puedo prestar mi estufa de campamento este fin, siempre y cuando me la regreses limpia el lunes.`,
        nota: `Introduce la condición indispensable de un préstamo amistoso usando presente simple (“bring”) con valor futuro.`
      },
      {
        en: `As long as everyone chips in for gas and tolls, I'm happy to drive my van to Valle.`,
        es: `Siempre y cuando todos cooperen para gasolina y casetas, yo encantado llevo mi camioneta a Valle.`,
        nota: `Al abrir la oración fija las reglas claras desde el principio para que el acuerdo grupal sea justo.`
      }
    ],
    practica: [
      {
        consigna: `Acepta adoptar un perro en el departamento compartido siempre y cuando tus dos roomies también se turnen para sacarlo en las mañanas. Usa as long as.`,
        modelo: `We can adopt a rescue dog together, as long as everyone takes turns walking him on weekday mornings.`,
        nota: `Observa “takes” en presente simple tras “as long as”, jamás “will take”, aunque hablen de una rutina futura.`
      },
      {
        consigna: `Dile a tu prima que no te importa qué restaurante elijan para su cumpleaños mientras tenga opciones vegetarianas ricas. Abre con as long as.`,
        modelo: `As long as the restaurant offers decent vegetarian dishes, I am happy with whatever place you pick.`,
        nota: `Muestra flexibilidad social dejando clara la única condición práctica que necesitas cuidar.`
      }
    ]
  },
  {
    id: `either-way`,
    chunk: `either way`,
    es: `de cualquier forma; pase una cosa u otra`,
    tipo: `conector`,
    funcion: `cierre`,
    registro: `neutro`,
    tema: `viajes`,
    nivel: 2,
    peso: 3,
    trampa: `No digas “of any way” ni pluralices “either ways” (“either” exige sustantivo singular). Tampoco lo sueltes de la nada: primero deben haberse mencionado dos posibilidades concretas (A o B) para concluir que ambas llevan a lo mismo.`,
    ejemplos: [
      {
        en: `We might take the toll highway or the scenic coast road; either way, pack snacks for four hours.`,
        es: `Igual nos vamos por la autopista de cuota o por la costera libre; de cualquier forma, empaca botana para cuatro horas.`,
        nota: `Recoge exactamente las dos rutas recién planteadas y aterriza una indicación práctica válida en ambos escenarios.`
      },
      {
        en: `The rain could stop by noon or last all day, and either way, the indoor market stays open.`,
        es: `La lluvia podría parar al mediodía o durar todo el día y, pase una cosa u otra, el mercado techado abre.`,
        nota: `Cierra la incertidumbre del clima garantizando que el plan principal del viaje no corre peligro.`
      }
    ],
    practica: [
      {
        consigna: `Explica a tu compañero de viaje que tal vez les toque asiento de pasillo o de ventanilla, pero de cualquier forma aterrizan antes de las nueve. Conecta con either way.`,
        modelo: `They might assign us an aisle or a window seat; either way, our flight lands before nine tonight.`,
        nota: `Desactiva una discusión menor de mostrador enfocando la atención en el resultado final idéntico.`
      },
      {
        consigna: `Comenta que no sabes si el tren nocturno tendrá vagón cafetería abierto o cerrado, así que de cualquier modo llevarás sándwiches en la mochila. Usa either way.`,
        modelo: `The night train cafe could be open or closed, so either way, I am packing sandwiches in my backpack.`,
        nota: `Combinado con “so” traduce dos incógnitas posibles en una sola decisión preventiva.`
      }
    ]
  },
  {
    id: `let-alone`,
    chunk: `let alone`,
    es: `y mucho menos; ni hablar de`,
    tipo: `conector`,
    funcion: `enfasis`,
    registro: `neutro`,
    tema: `diario`,
    nivel: 3,
    peso: 3,
    trampa: `No significa “dejar solo” (“leave me alone”). Solo funciona después de una oración negativa o restrictiva (“can't”, “barely”, “rarely”): primero mencionas algo básico que ya es imposible y tras “let alone” rematas con algo mucho mayor.`,
    ejemplos: [
      {
        en: `I barely had five minutes to drink coffee this morning, let alone iron a dress shirt properly.`,
        es: `Apenas tuve cinco minutos para tomar café esta mañana, y mucho menos para planchar bien una camisa.`,
        nota: `Respeta el paralelismo tras “to drink”: el segundo verbo (“iron”) entra en forma base directa para escalar la falta de tiempo.`
      },
      {
        en: `My tiny balcony can't fit two folding chairs comfortably, let alone a full charcoal grill for guests.`,
        es: `En mi balconcito no caben cómodas ni dos sillas plegables, ni hablar de un asador de carbón para invitados.`,
        nota: `Aquí enlaza dos objetos directos nominales del más pequeño al más grande para subrayar lo absurdo de la idea.`
      }
    ],
    practica: [
      {
        consigna: `Cuenta que después de la mudanza no tenías energía ni para desempacar tu cepillo de dientes, y mucho menos para armar libreros. Usa let alone.`,
        modelo: `After moving boxes all Saturday, I couldn't unpack my toothbrush, let alone assemble two wooden bookshelves.`,
        nota: `Observa el orden obligatorio de escala: primero la tarea mínima imposible y después la tarea pesada.`
      },
      {
        consigna: `Di que tu sobrino todavía no sabe nadar en la parte baja de la alberca, y mucho menos meterse al mar abierto. Conecta con let alone.`,
        modelo: `My nephew still cannot swim across the shallow pool, let alone jump into open ocean waves alone.`,
        nota: `Apoyado en “cannot”, construye un énfasis conversacional de nivel C1 mucho más natural que “and much less”.`
      }
    ]
  },
  {
    id: `by-the-same-token`,
    chunk: `by the same token`,
    es: `por esa misma lógica; bajo ese mismo criterio`,
    tipo: `conector`,
    funcion: `causa`,
    registro: `formal`,
    tema: `opinion`,
    nivel: 3,
    peso: 1,
    trampa: `No traduzcas “token” como “ficha” ni digas “by the same coin” (pensando en “pagar con la misma moneda”). Úsalo en debates cultos para demostrar que el mismo principio que justifica A obliga también a aceptar su reverso B.`,
    ejemplos: [
      {
        en: `Workers deserve praise when sales surge, and by the same token, leadership must share blame when launches fail.`,
        es: `Los empleados merecen crédito cuando suben las ventas y, bajo ese mismo criterio, los jefes deben asumir fallos.`,
        nota: `Exige coherencia ética aplicando exactamente la misma regla de responsabilidad a las dos caras de una situación.`
      },
      {
        en: `If flexible hours require trust from managers, by the same token, remote staff owe clear daily communication.`,
        es: `Si el horario flexible exige confianza de los gerentes, por esa misma lógica el equipo remoto debe comunicación clara.`,
        nota: `Eleva cualquier argumento de opinión a nivel C1 mostrando reciprocidad lógica sin sonar agresivo.`
      }
    ],
    practica: [
      {
        consigna: `Argumenta que si exigimos puntualidad estricta a los alumnos en exámenes, bajo ese mismo criterio la facultad debe entregar calificaciones a tiempo. Usa by the same token.`,
        modelo: `We demand strict punctuality from students during exams; by the same token, faculty should return grades on schedule.`,
        nota: `Después de punto y coma articula simetría moral entre derechos y obligaciones institucionales.`
      },
      {
        consigna: `Sostén que la crítica libre fortalece al periodismo y, por esa misma lógica, los columnistas deben aceptar que los lectores verifiquen sus datos. Integra by the same token.`,
        modelo: `Free criticism strengthens journalism, and by the same token, columnists must welcome readers checking their sources.`,
        nota: `Demuestra que la segunda idea no es un añadido suelto (“also”), sino consecuencia directa del mismo principio.`
      }
    ]
  },
  /* ==================== ATENUADOR (10) ==================== */
  {
    id: `at-least`,
    chunk: `at least`,
    es: `por lo menos; cuando menos`,
    tipo: `atenuador`,
    funcion: `contraste`,
    registro: `neutro`,
    tema: `diario`,
    nivel: 1,
    peso: 3,
    trampa: `Cuidado con confundir “less” y “least”: decir “at less” es un error frecuentísimo al hablar rápido. Tampoco le metas artículo (“at the least” solo vive dentro de frases largas como “to say the least”).`,
    ejemplos: [
      {
        en: `The plumber arrived two hours late, though at least he fixed the leaking pipe in twenty minutes.`,
        es: `El plomero llegó dos horas tarde, aunque por lo menos arregló la tubería con fuga en veinte minutos.`,
        nota: `Suaviza una queja cotidiana rescatando el piso mínimo positivo para no sonar puramente negativo.`
      },
      {
        en: `I didn't win the raffle at work, but at least they gave everyone free tamales and coffee.`,
        es: `No gané la rifa de la oficina, pero cuando menos nos dieron tamales y café gratis a todos.`,
        nota: `Tras “but”, rebaja la decepción con humor práctico enfocándose en el consuelo concreto.`
      }
    ],
    practica: [
      {
        consigna: `Cuenta que se te cayó el celular en la banqueta y se rayó la funda, pero por lo menos la pantalla quedó intacta. Usa at least.`,
        modelo: `I dropped my phone on the sidewalk today, though at least the glass screen survived without a scratch.`,
        nota: `Colocado justo antes del sujeto rescatado (“the glass screen”), dirige el acento prosódico hacia el alivio.`
      },
      {
        consigna: `Pídele a tu hermano menor que si no va a lavar hoy las ollas grandes, cuando menos deje sus platos remojando en el fregadero. Integra at least.`,
        modelo: `If you won't wash the big pots tonight, at least leave your dirty plates soaking in the sink.`,
        nota: `Atenúa una exigencia doméstica rebajando el favor al esfuerzo mínimo aceptable para convivir en paz.`
      }
    ]
  },
  {
    id: `i-guess`,
    chunk: `I guess`,
    es: `supongo; pues creo que sí`,
    tipo: `atenuador`,
    funcion: `duda`,
    registro: `informal`,
    tema: `diario`,
    nivel: 1,
    peso: 3,
    trampa: `Aquí “guess” no significa “adivinar a ciegas”: atenúa afirmaciones o acepta planes sin demasiado entusiasmo. Nunca calques “I guess that yes”; para responder en corto se dice “I guess so” o se abre directo sin “that”.`,
    ejemplos: [
      {
        en: `I guess we could walk to the grocery store now before the afternoon rain gets any heavier.`,
        es: `Supongo que podríamos ir caminando al súper ahorita antes de que arrecie el aguacero de la tarde.`,
        nota: `Sumado al modal “could”, propone una acción cotidiana sin imponerla como orden al otro.`
      },
      {
        en: `The battery still drains pretty fast, so I needed a replacement cable after all, I guess.`,
        es: `La pila se sigue bajando bastante rápido, así que sí ocupaba un cable nuevo después de todo, supongo.`,
        nota: `Como coletilla final tras coma suaviza el momento en que admites que tu cálculo inicial falló.`
      }
    ],
    practica: [
      {
        consigna: `Nadie contestó el timbre en casa de tus tíos y deduces sin total certeza que habrán salido temprano a comer. Abre tu suposición con I guess.`,
        modelo: `Nobody answered the front doorbell, so I guess my aunt and uncle went out for lunch early.`,
        nota: `Omite “that” después de “I guess” para sonar fluido y conversacional en inglés cotidiano.`
      },
      {
        consigna: `Acepta sin mucha emoción cambiar la película de acción por un documental porque ya es tarde para discutir. Usa I guess para suavizar que cedes.`,
        modelo: `I guess we can watch that nature documentary tonight since it is already too late to keep scrolling.`,
        nota: `Transmite concesión relajada de sala de estar; en una entrevista formal de trabajo conviene evitarlo porque resta firmeza.`
      }
    ]
  },
  {
    id: `if-you-dont-mind`,
    chunk: `if you don't mind`,
    es: `si no te molesta; si no tienes inconveniente`,
    tipo: `atenuador`,
    funcion: `cortesia`,
    registro: `neutro`,
    tema: `viajes`,
    nivel: 1,
    peso: 3,
    trampa: `Jamás calques “if it doesn't import you” ni “if you don't care” (que suena brusco y desinteresado: “si te vale”). Además, recuerda que “mind” va seguido de gerundio si agregas verbo, y al contestar se dice “not at all”.`,
    ejemplos: [
      {
        en: `If you don't mind, I'd love to switch seats so my daughter can sit next to me.`,
        es: `Si no tienes inconveniente, me encantaría cambiar de asiento para que mi hija vaya sentada junto a mí.`,
        nota: `Amortigua una petición a un desconocido en avión o autobús antes siquiera de mencionar el favor.`
      },
      {
        en: `I'll leave my suitcase behind the reception desk until two, if you don't mind, while we grab lunch.`,
        es: `Dejaré mi maleta detrás de recepción hasta las dos, si no le molesta, mientras vamos a comer algo.`,
        nota: `Intercalado entre comas transforma una afirmación con “I'll” en una solicitud cortés que respeta al personal.`
      }
    ],
    practica: [
      {
        consigna: `En un vagón de tren con aire helado, avísale con educación al pasajero de al lado que vas a cerrar un poco la ventanilla. Cierra o abre con if you don't mind.`,
        modelo: `If you don't mind, I am going to close this window slightly because the draft feels freezing.`,
        nota: `Acompañarlo de una razón física breve hace que pedir permiso en espacios compartidos resulte súper amable.`
      },
      {
        consigna: `Pídele a tu compañera de habitación en un viaje de estudio apagar la lámpara del techo para leer solo con la luz chica. Incluye if you don't mind.`,
        modelo: `Could we turn off the ceiling light now and use desk lamps instead, if you don't mind?`,
        nota: `Sumado a “Could we...?” al final de la pregunta duplica el tacto cuando compartes cuarto con alguien.`
      }
    ]
  },
  {
    id: `no-offense`,
    chunk: `no offense`,
    es: `sin afán de ofender; no te lo tomes a mal`,
    tipo: `atenuador`,
    funcion: `cortesia`,
    registro: `informal`,
    tema: `social`,
    nivel: 2,
    peso: 2,
    trampa: `Evita los calcos con verbo “without offending” o “don't offend yourself”. Y ojo pragmático: si dices “no offense” antes de atacar la personalidad de alguien, suena pasivo-agresivo; úsalo solo con gustos, equipos o detalles prácticos.`,
    ejemplos: [
      {
        en: `No offense, but your handwriting on this shopping list looks like a doctor's prescription written in traffic.`,
        es: `Sin afán de ofender, pero tu letra en esta lista del súper parece receta médica escrita en el tráfico.`,
        nota: `Va casi siempre seguido de coma y “but” para enmarcar una broma honesta entre gente que ya se tiene confianza.`
      },
      {
        en: `I love your living room, though no offense, that bright neon clock clashes with the wooden shelves.`,
        es: `Me encanta tu sala, aunque no te lo tomes a mal, ese reloj neón choca con las repisas de madera.`,
        nota: `Rodeado de un elogio previo sobre el resto del espacio, suaviza una opinión estética sincera que te pidieron.`
      }
    ],
    practica: [
      {
        consigna: `Dile con confianza a tu primo que su salsa casera quedó buenísima de sabor, pero sin afán de ofender pica demasiado para los niños. Usa no offense.`,
        modelo: `Your homemade salsa tastes great, although no offense, it is way too spicy for the kids tonight.`,
        nota: `Reconocer primero el buen sabor evita que “no offense” se sienta como ataque gratuito al anfitrión.`
      },
      {
        consigna: `Tu amigo quiere cantar otra balada dificilísima en el karaoke; dile con humor cariñoso que mejor elijan una canción grupal más fácil. Abre con no offense.`,
        modelo: `No offense, but we would all butcher that high chorus, so let's pick an easier group song.`,
        nota: `Incluirte en “we would all” junto con “no offense” amortigua la franqueza para que nadie pierda el buen humor.`
      }
    ]
  },
  {
    id: `dont-get-me-wrong`,
    chunk: `don't get me wrong`,
    es: `no me malinterpretes; ojo, no digo que esté mal`,
    tipo: `atenuador`,
    funcion: `aclaracion`,
    registro: `informal`,
    tema: `opinion`,
    nivel: 2,
    peso: 3,
    trampa: `No calques “don't take me bad” ni abuses de “don't misunderstand me” en pláticas casuales (suena tenso y formal). Su estructura clásica exige afirmar primero qué sí valoras antes de introducir tu reserva con “but” o “though”.`,
    ejemplos: [
      {
        en: `Don't get me wrong, I love live music festivals, though standing in mud for six hours drains me.`,
        es: `No me malinterpretes, me encantan los festivales de música, aunque estar parado seis horas en el lodo me agota.`,
        nota: `Frena de antemano una conclusión extrema del oyente (“entonces odias los conciertos”) separando gusto general e incomodidad puntual.`
      },
      {
        en: `The internship taught me plenty; well, don't get me wrong, the pay was terrible, yet the mentors cared.`,
        es: `La pasantía me enseñó muchísimo; bueno, no me malinterpretes, pagaban pésimo, pero a los mentores sí les importabas.`,
        nota: `Como autocorrección en vivo permite matizar un elogio para que no parezca que idealizas las malas condiciones.`
      }
    ],
    practica: [
      {
        consigna: `Aclara en una charla que disfrutas mucho visitar la Ciudad de México por sus museos, aunque no te mudarías allá por las distancias. Abre con don't get me wrong.`,
        modelo: `Don't get me wrong, I adore Mexico City's museums, yet daily two-hour commutes would wear me out fast.`,
        nota: `Observa la secuencia natural de tres pasos: atenuador preventivo, validación entusiasta y objeción concreta.`
      },
      {
        consigna: `Comenta que agradeces la ayuda de la inteligencia artificial para detectar errores de dedo, pero no dejarías que redactara tus correos personales. Usa don't get me wrong.`,
        modelo: `Don't get me wrong, spellcheck tools save plenty of time, although I still write personal emails myself.`,
        nota: `Mantiene tu postura equilibrada y evita sonar tecnófobo cuando marcas un límite personal en un debate.`
      }
    ]
  },
  {
    id: `in-theory`,
    chunk: `in theory`,
    es: `en teoría; sobre el papel`,
    tipo: `atenuador`,
    funcion: `duda`,
    registro: `neutro`,
    tema: `trabajo`,
    nivel: 2,
    peso: 3,
    trampa: `Nunca metas artículo definido diciendo “in the theory” cuando contrastas planes ideales contra la realidad práctica (“in the theory of relativity” es otra cosa). Es el escudo perfecto para no prometer fechas que dependen de terceros.`,
    ejemplos: [
      {
        en: `In theory, the new barcode scanner updates stock totals automatically, though I still verify expensive orders manually.`,
        es: `En teoría, el escáner nuevo se sincroniza solo con inventario, aunque sigo revisando a mano los envíos caros.`,
        nota: `Rebaja una promesa técnica del manual a hipótesis prudente y prepara al oyente para la precaución real.`
      },
      {
        en: `Everyone finishes early on Fridays, at least in theory, unless an urgent ticket lands at four.`,
        es: `Todos salen temprano los viernes, al menos en teoría, salvo que caiga un reporte urgente a las cuatro.`,
        nota: `Acompañado de “at least” entre comas inyecta realismo irónico suave sin quejarse abiertamente de la empresa.`
      }
    ],
    practica: [
      {
        consigna: `Advierte a un colega nuevo que según el calendario la actualización dura quince minutos, pero conviene respaldar sus archivos antes por si se traba. Abre con in theory.`,
        modelo: `In theory, the system upgrade completes under half an hour, so back up your active spreadsheets first.`,
        nota: `Sin necesidad siquiera de decir “it might fail”, el atenuador inicial comunica que el tiempo oficial no es garantía.`
      },
      {
        consigna: `Explica a un cliente que el trámite aduanal debería liberarse mañana sobre el papel, aunque en temporada navideña suele tardar un día extra. Integra in theory.`,
        modelo: `Customs clearance finishes tomorrow in theory, although holiday cargo volume often adds one extra business day.`,
        nota: `Gestiona expectativas profesionales con honestidad diplomática antes de que un retraso externo cause molestia.`
      }
    ]
  },
  {
    id: `so-to-speak`,
    chunk: `so to speak`,
    es: `por así decirlo; digámoslo así`,
    tipo: `atenuador`,
    funcion: `ejemplo`,
    registro: `formal`,
    tema: `estudio`,
    nivel: 3,
    peso: 1,
    trampa: `Por influencia del pronombre en “por así decirlo”, muchos hispanohablantes dicen “so to say it” o “for so speak it”. En inglés va siempre con “speak”, sin objeto “it”, y se coloca justo detrás de la metáfora que suaviza.`,
    ejemplos: [
      {
        en: `Central banks walked a tightrope, so to speak, trying to cool inflation without triggering mass layoffs.`,
        es: `Los bancos centrales caminaron por la cuerda floja, por así decirlo, intentando enfriar la inflación sin provocar despidos.`,
        nota: `Disculpa cortésmente el uso de una imagen coloquial (“walked a tightrope”) dentro de una exposición económica formal.`
      },
      {
        en: `Mitochondria act as the power plants of the cell, so to speak, converting nutrients into usable energy.`,
        es: `Las mitocondrias actúan como las plantas eléctricas de la célula, digámoslo así, convirtiendo nutrientes en energía útil.`,
        nota: `Señala en clase o seminario que la analogía didáctica es aproximada y no debe tomarse al pie de la letra.`
      }
    ],
    practica: [
      {
        consigna: `En una exposición de historia explica que aquel puerto funcionaba como la puerta trasera del comercio colonial, suavizando la metáfora con so to speak.`,
        modelo: `Veracruz served as the main doorway, while smaller ports acted as back doors, so to speak, for smugglers.`,
        nota: `Encerrado entre comas tras la figura literaria mantiene el rigor académico mientras haces visual la explicación.`
      },
      {
        consigna: `Comenta en un coloquio que los primeros borradores son apenas el andamio del ensayo final antes de pulir el estilo. Integra so to speak.`,
        modelo: `First drafts provide the scaffolding of an academic essay, so to speak, before you polish the prose.`,
        nota: `Evita las comillas en el aire con los dedos al hablar: este chunk cumple esa función con mucha más elegancia.`
      }
    ]
  },
  {
    id: `for-what-its-worth`,
    chunk: `for what it's worth`,
    es: `por si sirve de algo; por si te sirve el dato`,
    tipo: `atenuador`,
    funcion: `opinion`,
    registro: `neutro`,
    tema: `opinion`,
    nivel: 3,
    peso: 2,
    trampa: `Nunca traduzcas “for if it serves of something” ni omitas el sujeto contraído “it's” (“for what worth” es agramatical). Baja la autoridad de un consejo o consuelo para que el otro decida libremente si lo toma o lo deja.`,
    ejemplos: [
      {
        en: `For what it's worth, I thought your answer about supply chains was the clearest one on the panel.`,
        es: `Por si sirve de algo, a mí me pareció que tu respuesta sobre cadenas de suministro fue la más clara.`,
        nota: `Ofrece apoyo moral genuino a alguien que salió dudando de su desempeño, sin sonar condescendiente ni exagerado.`
      },
      {
        en: `You know your budget best, though for what it's worth, refurbished business laptops outlast cheap plastic ones.`,
        es: `Tú conoces mejor tu presupuesto, aunque por si te sirve el dato, las laptops empresariales reacondicionadas duran más.`,
        nota: `Aporta experiencia práctica sobre compras respetando de entrada la autonomía del interlocutor.`
      }
    ],
    practica: [
      {
        consigna: `Un colega está desanimado porque rechazaron su propuesta de proyecto; dile con humildad que a ti su prototipo te pareció súper sólido. Abre con for what it's worth.`,
        modelo: `For what it's worth, everyone at our table found your prototype clear and genuinely useful today.`,
        nota: `Quita cualquier tono de lástima y entrega un elogio discreto que sí reconforta tras un revés profesional.`
      },
      {
        consigna: `Comparte tu experiencia eligiendo escuela de idiomas sin querer imponer tu decisión a una amiga que está comparando opciones. Usa for what it's worth.`,
        modelo: `Choose whichever schedule fits you, although for what it's worth, smaller conversation groups helped my pronunciation fastest.`,
        nota: `Combinarlo con un imperativo abierto al inicio deja clarísimo que ofreces un dato útil, no una orden.`
      }
    ]
  },
  {
    id: `to-say-the-least`,
    chunk: `to say the least`,
    es: `por decir lo menos; y eso es quedarme corto`,
    tipo: `atenuador`,
    funcion: `enfasis`,
    registro: `formal`,
    tema: `trabajo`,
    nivel: 3,
    peso: 1,
    trampa: `No digas “for saying the least”, y jamás lo pegues a un adjetivo extremo como “furious” o “horrible”: su elegancia consiste en elegir un adjetivo moderado (“tense”, “unusual”) para insinuar con diplomacia que fue mucho más grave.`,
    ejemplos: [
      {
        en: `Rebuilding the database two days before the audit was stressful, to say the least, for everyone involved.`,
        es: `Reconstruir la base de datos dos días antes de la auditoría fue estresante, por decir lo menos, para todos.`,
        nota: `Permite describir una crisis laboral severa en una entrevista o junta manteniendo compostura ejecutiva impecable.`
      },
      {
        en: `To say the least, the board seemed unconvinced by a forecast that ignored rising shipping costs completely.`,
        es: `Por decir lo menos, el consejo lució poco convencido con un pronóstico que ignoraba el alza en fletes.`,
        nota: `También puede abrir la oración para anticipar una atenuación diplomática de lo que en realidad fue un rechazo duro.`
      }
    ],
    practica: [
      {
        consigna: `Describe con tacto profesional en un informe oral que la transición tras cambiar de director financiero fue bastante movida. Cierra o matiza con to say the least.`,
        modelo: `The transition after changing financial directors midyear proved challenging, to say the least, for regional branches.`,
        nota: `El adjetivo medido “challenging” más “to say the least” comunica la magnitud real sin sonar quejumbroso.`
      },
      {
        consigna: `Comenta en una evaluación de proveedores que su respuesta ante la fuga de datos fue decepcionante, usando to say the least con registro formal.`,
        modelo: `Their forty-eight-hour silence during the data outage was disappointing, to say the least, given our contract.`,
        nota: `Mantiene un tono frío, preciso y demoledor, muy superior a usar insultos o hipérboles emocionales en negocios.`
      }
    ]
  },
  {
    id: `if-anything`,
    chunk: `if anything`,
    es: `en todo caso; más bien al contrario`,
    tipo: `atenuador`,
    funcion: `contraste`,
    registro: `formal`,
    tema: `estudio`,
    nivel: 3,
    peso: 2,
    trampa: `Evita el calco “in all case” cuando quieras desmentir una tendencia e inclinarla suavemente hacia el lado opuesto. Exige negar primero la suposición previa (“didn't decrease”) antes de introducir el giro (“if anything, it grew”).`,
    ejemplos: [
      {
        en: `Remote study didn't reduce library demand; if anything, digital journal downloads jumped thirty percent this semester.`,
        es: `El estudio remoto no redujo la demanda bibliotecaria; en todo caso, las descargas de revistas subieron treinta por ciento.`,
        nota: `Desmonta con finura una hipótesis equivocada mostrando que la evidencia apunta moderadamente en dirección contraria.`
      },
      {
        en: `Her second novel isn't lighter than her debut; well, if anything, its historical chapters read even denser.`,
        es: `Su segunda novela no es más ligera que su debut; bueno, más bien sus capítulos históricos se leen más densos.`,
        nota: `Corrige una reseña superficial sin atacar de frente a quien la dijo, matizando con precisión comparativa.`
      }
    ],
    practica: [
      {
        consigna: `En un debate universitario rebate la idea de que el café de la tarde te dio sueño, aclarando que en todo caso la sala sin ventilación cansó a todos. Usa if anything.`,
        modelo: `The afternoon break did not slow discussion down; if anything, that windowless seminar room made everyone drowsy.`,
        nota: `Reorienta la causa de un fenómeno con tacto analítico tras descartar la primera explicación con auxiliar negativo.`
      },
      {
        consigna: `Explica que repetir el experimento con otra muestra no debilitó la tesis, sino que más bien confirmó la tendencia original. Conecta con if anything.`,
        modelo: `Repeating the trial with older participants did not weaken our thesis; if anything, it confirmed the trend.`,
        nota: `Estructura favorita en inglés académico oral (negación + punto y coma + if anything) que proyecta dominio C1.`
      }
    ]
  },
  /* ==================== FORMULA (10) ==================== */
  {
    id: `count-me-in`,
    chunk: `count me in`,
    es: `apúntame; cuenta conmigo para el plan`,
    tipo: `formula`,
    funcion: `acuerdo`,
    registro: `informal`,
    tema: `social`,
    nivel: 1,
    peso: 3,
    trampa: `Trampa clásica con “cuenta conmigo”: en inglés “count me in” sirve SOLO para apuntarte a un plan, viaje o cooperación grupal (y su opuesto es “count me out”). Para ofrecer apoyo moral o lealtad personal se dice “count on me”.`,
    ejemplos: [
      {
        en: `You guys are renting a cabin in Mazamitla next month? Count me in, I'll transfer my share today.`,
        es: `¿Van a rentar una cabaña en Mazamitla el mes que entra? Apúntame, hoy mismo transfiero mi parte.`,
        nota: `Confirma participación entusiasta en un plan colectivo sin tener que armar cláusulas formales como “I would like to participate”.`
      },
      {
        en: `If everyone is pitching in to buy Elena an espresso machine, count me in for five hundred pesos.`,
        es: `Si todos van a cooperar para comprarle una cafetera exprés a Elena, apúntenme con quinientos pesos.`,
        nota: `Combina de maravilla con la preposición “for” cuando especificas con cuánto o para qué parte te sumas.`
      }
    ],
    practica: [
      {
        consigna: `En el chat de la oficina organizan unos tacos el viernes saliendo para despedir a un becario. Apúntate con entusiasmo usando count me in.`,
        modelo: `If we are heading out for farewell tacos on Friday evening, count me in right away.`,
        nota: `Úsalo siempre que exista una actividad o lista abierta a la que decides integrarte.`
      },
      {
        consigna: `Tus amigos planean armar un equipo de futbol rápido los miércoles en la noche. Confirma que entras al equipo con count me in y ofrece llevar balones.`,
        modelo: `Count me in for Wednesday night soccer games, and I can bring two extra balls from home.`,
        nota: `Con “for + sustantivo” dejas claro a qué actividad exacta te comprometes desde la primera palabra.`
      }
    ]
  },
  {
    id: `that-makes-sense`,
    chunk: `that makes sense`,
    es: `tiene sentido; ah, con razón`,
    tipo: `formula`,
    funcion: `aclaracion`,
    registro: `neutro`,
    tema: `estudio`,
    nivel: 1,
    peso: 3,
    trampa: `En español el sentido “se tiene” (“tiene sentido”), así que millones de hispanohablantes dicen “that has sense” o “it has sense”. En inglés el sentido “se fabrica”: siempre con el verbo “make”, jamás con “have”.`,
    ejemplos: [
      {
        en: `Oh, the sensor measures Celsius instead of Fahrenheit? That makes sense, no wonder our graph looked flat.`,
        es: `¿Ah, el sensor mide grados Celsius en vez de Fahrenheit? Con razón, ya decía yo por qué la gráfica salía plana.`,
        nota: `Marca el instante exacto en que una explicación destraba tu duda y encaja las piezas que antes no cuadraban.`
      },
      {
        en: `Splitting the reading list by century first? Yeah, that makes sense, because the terminology shifts after 1900.`,
        es: `Dividir primero las lecturas por siglo... sí, tiene sentido, porque la terminología cambia después de 1900.`,
        nota: `Valida la lógica metodológica de un compañero demostrando comprensión activa antes de aportar un motivo adicional.`
      }
    ],
    practica: [
      {
        consigna: `Tu asesora te explica que el código fallaba porque faltaba cerrar una llave en la primera función. Reacciona mostrando que ya te cayó el veinte con that makes sense.`,
        modelo: `Oh, that makes sense now, because the compiler kept flagging an error ten lines below that function.`,
        nota: `Agregar “now” refuerza el contraste entre tu confusión de hace un minuto y la claridad recién ganada.`
      },
      {
        consigna: `Un compañero propone ensayar la exposición en el aula vacía para medir el proyector real. Aprueba la lógica de su idea usando that makes sense.`,
        modelo: `Practicing inside the actual classroom tomorrow morning? Yeah, that makes sense so we test the projector cables early.`,
        nota: `Recuerda conjugar “makes” en tercera persona singular con “that” y evitar para siempre el calco “has sense”.`
      }
    ]
  },
  {
    id: `its-up-to-you`,
    chunk: `it's up to you`,
    es: `como tú quieras; tú decides`,
    tipo: `formula`,
    funcion: `cortesia`,
    registro: `neutro`,
    tema: `viajes`,
    nivel: 1,
    peso: 3,
    trampa: `Cuidado: calcar “as you want” como respuesta suelta suena seco o molesto en inglés (como nuestro “haz lo que quieras” enojado). Para ceder la decisión con genuina amabilidad usa “it's up to you”, sin comerte el “to”.`,
    ejemplos: [
      {
        en: `We can visit the anthropology museum today or save it for Sunday morning; honestly, it's up to you.`,
        es: `Podemos visitar el museo de antropología hoy o guardarlo para el domingo temprano; la verdad, como tú prefieras.`,
        nota: `Tras ofrecer dos opciones claras, cede el voto final con calidez para que el acompañante elija sin presión.`
      },
      {
        en: `It's up to you whether we rent a compact car at the airport or rely on local buses.`,
        es: `Tú decides si rentamos un coche compacto en el aeropuerto o nos movemos en camiones locales.`,
        nota: `Seguido de “whether” permite integrar dentro de la misma oración las dos alternativas que pones en sus manos.`
      }
    ],
    practica: [
      {
        consigna: `Tu pareja de viaje duda entre cenar mariscos frente al malecón o probar las tlayudas del centro. Dile con buen ánimo que ambas te laten y ella decide con it's up to you.`,
        modelo: `Both places look delicious to me, so it's up to you where we eat dinner tonight.`,
        nota: `Aclarar primero que las dos opciones te gustan garantiza que “it's up to you” suene generoso y no indiferente.`
      },
      {
        consigna: `Un huésped pregunta si debe dejar las llaves en la caja de seguridad o entregarlas en mano al salir mañana. Dale a elegir libremente con it's up to you.`,
        modelo: `It's up to you tomorrow morning, since either leaving the keys inside or handing them over works fine.`,
        nota: `Funciona perfecto en atención al cliente o trato diario porque transmite flexibilidad total sin perder cortesía.`
      }
    ]
  },
  {
    id: `im-all-ears`,
    chunk: `I'm all ears`,
    es: `soy todo oídos; cuéntame, te escucho`,
    tipo: `formula`,
    funcion: `cortesia`,
    registro: `informal`,
    tema: `social`,
    nivel: 2,
    peso: 2,
    trampa: `Siempre lleva plural “ears” con “all”: decir “I'm all ear” rompe la expresión fija. Es una invitación entusiasta y cercana para amigos o colegas del mismo nivel; en una junta solemne con directivos di mejor “I'd love to hear your thoughts”.`,
    ejemplos: [
      {
        en: `You figured out a way to cut our rent in half without moving? Sit down, I'm all ears!`,
        es: `¿Encontraste una forma de bajar nuestra renta a la mitad sin mudarnos? ¡Siéntate, soy todo oídos!`,
        nota: `Reacciona con curiosidad viva y buen humor cuando alguien anuncia una idea o chisme que capta tu atención total.`
      },
      {
        en: `Let me close my laptop so notifications don't distract me; okay, go ahead, I'm all ears now.`,
        es: `Déjame cerrar la compu para que no me distraigan los avisos; listo, dale, ya te escucho con calma.`,
        nota: `Marca disponibilidad plena cuando un amigo necesita desahogarse y quieres demostrarle que tiene tu foco entero.`
      }
    ],
    practica: [
      {
        consigna: `Una amiga te manda mensaje diciendo que tiene un chisme increíble sobre la cena de graduación de anoche. Invítala a contarte todo usando I'm all ears.`,
        modelo: `I just poured a cup of coffee and sat down, so tell me everything; I'm all ears.`,
        nota: `Transmite calidez inmediata y ganas genuinas de escuchar, mucho más expresivo que un simple “tell me”.`
      },
      {
        consigna: `Un compañero de confianza dice tener un atajo para evitar periférico los viernes por la tarde. Pídele que te explique la ruta con I'm all ears.`,
        modelo: `If you really know a legal shortcut around Friday evening traffic, I'm all ears right now.`,
        nota: `En condicionales ligeras expresa apertura entusiasta ante una sugerencia práctica que te urge conocer.`
      }
    ]
  },
  {
    id: `tell-me-about-it`,
    chunk: `tell me about it`,
    es: `¡ni me digas!; ¡a quién se lo dices!`,
    tipo: `formula`,
    funcion: `acuerdo`,
    registro: `informal`,
    tema: `diario`,
    nivel: 2,
    peso: 3,
    trampa: `Falso sentido clásico: NO estás pidiendo información (“cuéntame de eso” sería “tell me more about it”). Con entonación descendente significa exactamente “¡ni me lo cuentes, yo también lo padezco!” para empatizar con una queja.`,
    ejemplos: [
      {
        en: `“Groceries got ridiculously expensive this month.” “Tell me about it, avocados alone cost double at my corner market.”`,
        es: `—El súper se puso carísimo este mes. —¡Ni me digas! Tan solo el aguacate cuesta el doble en mi mercado.`,
        nota: `Crea camaradería instantánea ante una frustración cotidiana compartida y da pie a sumar tu propia prueba.`
      },
      {
        en: `Renewing a driver's license took all morning? Oh, tell me about it, I waited three hours there Tuesday.`,
        es: `¿Renovar la licencia te tomó toda la mañana? ¡A quién se lo dices!, yo esperé tres horas allá el martes.`,
        nota: `Valida el fastidio del otro confirmando por experiencia propia que no está exagerando ni un poco.`
      }
    ],
    practica: [
      {
        consigna: `Tu vecino se queja en el elevador del calor insoportable que ha hecho toda esta semana sin lluvia. Empatiza con él usando tell me about it y menciona tu ventilador.`,
        modelo: `Tell me about it, my bedroom fan has been running nonstop all week and barely cools anything.`,
        nota: `Fíjate que nunca se usa para felicitar buenas noticias; funciona exclusivamente para compartir pesares o molestias reales.`
      },
      {
        consigna: `Una colega comenta lo agotador que es contestar correos después de seis horas seguidas de videollamadas. Dale la razón con tell me about it.`,
        modelo: `Six straight hours on video calls? Oh, tell me about it, my eyes feel completely fried by five.`,
        nota: `Sustituye con mucha más chispa idiomática a un “I agree, that happens to me too” demasiado escolar.`
      }
    ]
  },
  {
    id: `ill-look-into-it`,
    chunk: `I'll look into it`,
    es: `lo voy a revisar a fondo; déjame investigarlo`,
    tipo: `formula`,
    funcion: `cierre`,
    registro: `formal`,
    tema: `trabajo`,
    nivel: 2,
    peso: 3,
    trampa: `No confundas “look at” (echar un vistazo rápido), “look for” (buscar algo perdido) y “look into” (investigar la causa de un problema). Tampoco digas “I'll investigate it” en juntas normales si no quieres sonar a detective policiaco.`,
    ejemplos: [
      {
        en: `I'm not sure why your account was billed twice, but I'll look into it and call before three.`,
        es: `No estoy seguro de por qué se cobró doble su cuenta, pero lo voy a revisar y le llamo antes de las tres.`,
        nota: `Cierra con profesionalismo una duda que no puedes resolver en vivo prometiendo investigación y hora de seguimiento.`
      },
      {
        en: `Thanks for flagging that broken link on our checkout page; I'll look into it right after this meeting.`,
        es: `Gracias por avisar de ese enlace roto en nuestra página de pago; lo reviso a fondo saliendo de esta junta.`,
        nota: `Transmite responsabilidad ejecutiva inmediata sin inventar excusas improvisadas frente al equipo o cliente.`
      }
    ],
    practica: [
      {
        consigna: `Un cliente reporta que su código de descuento corporativo marcó error esta mañana. Agradece el aviso y comprométete a revisarlo con sistemas usando I'll look into it.`,
        modelo: `Thank you for letting us know about the discount code error; I'll look into it with support immediately.`,
        nota: `Combina gratitud cortés más compromiso concreto de acción, fórmula indispensable en atención profesional en inglés.`
      },
      {
        consigna: `En una junta te preguntan por una diferencia pequeña en el inventario de marzo que no traes a la mano. Responde con aplomo usando I'll look into it.`,
        modelo: `I don't have March warehouse logs open right now, though I'll look into it and email everyone today.`,
        nota: `Admitir qué dato falta seguido de “I'll look into it” protege tu credibilidad mucho mejor que adivinar cifras.`
      }
    ]
  },
  {
    id: `i-have-no-clue`,
    chunk: `I have no clue`,
    es: `no tengo ni la menor idea; sabrá Dios`,
    tipo: `formula`,
    funcion: `duda`,
    registro: `informal`,
    tema: `diario`,
    nivel: 2,
    peso: 2,
    trampa: `En español usamos doble negación (“no tengo ni idea”), por lo que es facilísimo resbalar con “I don't have no clue”. Elige una sola vía: “I have no clue” o “I don't have a clue”, siempre con “clue” en singular.`,
    ejemplos: [
      {
        en: `Where did Mateo park the car? Honestly, I have no clue, because I walked here from the pharmacy.`,
        es: `¿Dónde estacionó el coche Mateo? La verdad no tengo ni idea, porque yo llegué caminando desde la farmacia.`,
        nota: `Suena franco y relajado en situaciones cotidianas donde simplemente no posees el dato que te piden.`
      },
      {
        en: `I have no clue how my cat opens the pantry door every night, yet the treats keep disappearing.`,
        es: `No tengo ni la menor idea de cómo abre la alacena mi gato cada noche, pero los premios desaparecen.`,
        nota: `También enlaza de maravilla con pronombres interrogativos (“how”, “why”, “where”) sin invertir el verbo que sigue.`
      }
    ],
    practica: [
      {
        consigna: `Tu roomie te pregunta cuál es la contraseña nueva del módem que instaló el técnico ayer mientras tú no estabas. Contesta con naturalidad usando I have no clue.`,
        modelo: `I have no clue what the new router password is, so check the sticker underneath the box.`,
        nota: `Observa el orden afirmativo indirecto al final (“what the new router password is”), nunca “what is the password”.`
      },
      {
        consigna: `Te preguntan cuánto cuesta reparar un compresor de refrigerador antiguo y admites que no sabes nada del tema. Usa I have no clue y sugiere llamar al taller.`,
        modelo: `Honestly, I have no clue how much compressor repairs cost, so let's call the neighborhood shop first.`,
        nota: `Resérvalo para charlas informales; con un jefe o cliente cambia a “I'm afraid I don't have those figures yet”.`
      }
    ]
  },
  {
    id: `take-my-word-for-it`,
    chunk: `take my word for it`,
    es: `créeme, te lo aseguro; hazme caso`,
    tipo: `formula`,
    funcion: `enfasis`,
    registro: `neutro`,
    tema: `viajes`,
    nivel: 2,
    peso: 2,
    trampa: `Evita el calco mexicano “make me case” (por “hazme caso”), nunca pongas “words” en plural y no cortes el cierre “for it”. Se usa para respaldar un consejo práctico con tu experiencia vivida sin tener que demostrarlo con pruebas técnicas.`,
    ejemplos: [
      {
        en: `Take my word for it, book the Alhambra tickets two months early or you'll end up outside looking at walls.`,
        es: `Hazme caso, reserva los boletos de la Alhambra dos meses antes o acabarás afuera viendo puras bardas.`,
        nota: `Refuerza una advertencia viajera urgente apelando a lo que tú ya aprendiste por experiencia directa.`
      },
      {
        en: `That shortcut looks faster on the map, though take my word for it, the potholes will wreck your tires.`,
        es: `Ese atajo se ve más rápido en el mapa, aunque créeme, los baches te van a destrozar las llantas.`,
        nota: `Intercalado tras “though” contrapone la teoría engañosa del GPS contra el conocimiento real del terreno.`
      }
    ],
    practica: [
      {
        consigna: `Aconséjale a un amigo que viaja en invierno a Chicago empacar botas impermeables de verdad porque la nieve derretida traspasa cualquier tenis. Usa take my word for it.`,
        modelo: `Take my word for it, pack waterproof winter boots because icy slush soaks regular sneakers in five minutes.`,
        nota: `Abre el consejo con autoridad amistosa y enseguida da el detalle sensorial que respalda tu recomendación.`
      },
      {
        consigna: `Advierte a unos turistas que no cambien dólares en la primera ventanilla saliendo de equipaje porque dos pasillos adelante pagan mucho mejor. Integra take my word for it.`,
        modelo: `Skip the first currency booth outside baggage claim and, take my word for it, walk toward terminal exit B.`,
        nota: `Como inciso entre comas subraya que el tip vale oro aunque a primera vista dé flojera caminar más.`
      }
    ]
  },
  {
    id: `by-all-means`,
    chunk: `by all means`,
    es: `adelante, con toda confianza; por supuesto que sí`,
    tipo: `formula`,
    funcion: `cortesia`,
    registro: `formal`,
    tema: `trabajo`,
    nivel: 3,
    peso: 1,
    trampa: `Falso sentido frecuente: NO significa “a como dé lugar / por todos los medios posibles” (eso en inglés es “by any means necessary”). “By all means” es una fórmula de alta cortesía para conceder permiso amplio y entusiasta.`,
    ejemplos: [
      {
        en: `“May I record this training session for colleagues on leave?” “By all means, I'll share the slides afterward too.”`,
        es: `—¿Puedo grabar esta capacitación para quienes están de permiso? —Por supuesto, adelante; también compartiré las diapositivas al final.`,
        nota: `Suena mucho más hospitalario y distinguido en entornos profesionales que un escueto “yes, you can”.`
      },
      {
        en: `If taking Friday off helps you finish moving apartments calmly, by all means, put the request in today.`,
        es: `Si tomarte el viernes libre te ayuda a terminar la mudanza con calma, adelante, mete la solicitud hoy mismo.`,
        nota: `Enlaza una condicional empática con un permiso explícito que le quita cualquier culpa a quien pide el favor.`
      }
    ],
    practica: [
      {
        consigna: `En un panel profesional, una asistente pregunta si puede pasar al micrófono a plantear una objeción metodológica. Concédele la palabra con calidez formal usando by all means.`,
        modelo: `By all means, step up to the microphone because methodological questions make this session sharper for everyone.`,
        nota: `Proyecta seguridad y apertura intelectual ante el público en lugar de sonar a simple trámite tolerado.`
      },
      {
        consigna: `Un proveedor nuevo pregunta si puede incluir a su ingeniera líder en la llamada técnica del jueves. Responde dándole luz verde total con by all means.`,
        modelo: `If bringing your lead engineer clarifies technical specs faster, by all means, add her to Thursday's invite.`,
        nota: `Colocado entre la cláusula condicional y el imperativo cortés, convierte el permiso en una bienvenida activa.`
      }
    ]
  },
  {
    id: `easier-said-than-done`,
    chunk: `easier said than done`,
    es: `decirlo es fácil; del dicho al hecho hay mucho trecho`,
    tipo: `formula`,
    funcion: `opinion`,
    registro: `neutro`,
    tema: `opinion`,
    nivel: 3,
    peso: 2,
    trampa: `No la conviertas en infinitivos diciendo “easier to say than to do”: la fórmula idiomática fija usa participios pasados (“said” y “done”). Sirve para bajar a tierra consejos bienintencionados pero ingenuos sin pelear con quien los da.`,
    ejemplos: [
      {
        en: `Everyone tells new parents to sleep whenever the baby sleeps, which is much easier said than done.`,
        es: `Todo el mundo les dice a los papás primerizos que duerman cuando duerme el bebé, pero decirlo es fácil.`,
        nota: `Precedido de “which is (much)”, remata una cláusula relativa con ironía amable frente a recetas simplistas.`
      },
      {
        en: `“Just disconnect from work emails after six!” “Yeah, easier said than done when your clients sit in Tokyo.”`,
        es: `—¡Nomás desconéctate del correo después de las seis! —Sí, del dicho al hecho, cuando tus clientes están en Tokio.`,
        nota: `Como réplica elíptica sin sujeto ni verbo “to be”, acelera el diálogo y aterriza enseguida el obstáculo real.`
      }
    ],
    practica: [
      {
        consigna: `Un artículo recomienda ahorrar la mitad del sueldo a los veinticinco años; comenta que suena muy bonito, pero con las rentas actuales del dicho al hecho hay mucho trecho. Usa easier said than done.`,
        modelo: `Saving half your paycheck at twenty-five sounds smart, though that is easier said than done with current rents.`,
        nota: `Funciona como predicado adjetival completo detrás de “that is”, estructura limpiecísima para ensayos y debates orales.`
      },
      {
        consigna: `Alguien te aconseja simplemente no ponerte nervioso antes del examen oral de certificación. Responde con humor realista usando easier said than done.`,
        modelo: `Staying completely calm before an oral proficiency exam is easier said than done when timing feels tight.`,
        nota: `Reconoce que el consejo tiene buena intención mientras señalas con naturalidad la dificultad humana de aplicarlo.`
      }
    ]
  }
]);
