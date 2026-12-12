/* 48 phrasal verbs nuevos. Mismo esquema que datos.js. */
window.PVERBS = (window.PVERBS || []).concat([
  /* ---------- transitivos separables (14) ---------- */
  {
    id: `put-away`, pv: `put away`, es: `guardar en su lugar (ropa, trastes, herramientas)`,
    tipo: `separable`, parte: `away`, base: `put`, tema: `casa`, idiomatico: false,
    nivel: 1, peso: 3,
    trampa: `En español usamos "guardar" tanto para objetos como para archivos o dinero, pero "put away" es guardar cosas físicas en su sitio: no digas "put away the file" en la computadora (eso es "save") ni "put away them"; el pronombre va siempre en medio: "put them away".`,
    ejemplos: [
      { en: `Please put the clean dishes away before you start cooking dinner in that tiny kitchen.`,
        es: `Por favor guarda los trastes limpios en su lugar antes de empezar a cocinar la cena en esa cocina tan chica.`,
        nota: `El objeto "the clean dishes" va entre "put" y "away"; también sería válido "put away the clean dishes", pero separarlo resalta qué quieres despejar primero.` },
      { en: `I folded the dry laundry on Sunday night, yet I only put it away on Wednesday.`,
        es: `Doblé la ropa seca el domingo en la noche, pero apenas la guardé en el clóset el miércoles.`,
        nota: `Como "it" sustituye al sustantivo incontable "laundry" (nunca "them"), es obligatorio colocarlo en medio: "put it away". "yet" introduce el contraste con humor cotidiano.` }
    ],
    practica: [
      { consigna: `Pídele a alguien en casa que guarde las compras del supermercado antes de que se calienten. Usa put away con un pronombre en medio.`,
        modelo: `The groceries are still sitting on the counter, so please put them away before the milk gets warm.`,
        nota: `Como "groceries" es plural en inglés, el pronombre correspondiente es "them" y va fijo entre "put" y "away".` },
      { consigna: `Cuenta qué objetos tardas más en guardar después de usarlos en tu cuarto o sala. Usa put away en presente simple para describir la costumbre.`,
        modelo: `I always leave my winter jackets on a chair for days before I finally put them away.`,
        nota: `El presente simple con "always" marca el hábito doméstico, cerrando la frase con la partícula "away" tras el pronombre.` }
    ]
  },
  {
    id: `clean-up`, pv: `clean up`, es: `limpiar a fondo, recoger (un desastre o un espacio)`,
    tipo: `separable`, parte: `up`, base: `clean`, tema: `casa`, idiomatico: false,
    nivel: 1, peso: 3,
    trampa: `Con pronombre nunca dejes el objeto al final: "clean up it" es incorrecto; di "clean it up". La partícula "up" añade la idea de dejar el lugar completamente despejado, no solo pasar un trapo por encima.`,
    ejemplos: [
      { en: `We spent two hours cleaning up the patio after the wind knocked over three plant pots.`,
        es: `Pasamos dos horas limpiando a fondo el patio después de que el viento tiró tres macetas.`,
        nota: `La estructura "spend + tiempo + verbo en -ing" exige "cleaning up". Con sustantivo corto como "the patio", colocarlo después de "up" suena muy fluido.` },
      { en: `He spilled coffee all over the dining table and left without cleaning it up.`,
        es: `Derramó café por toda la mesa del comedor y se fue sin limpiarlo.`,
        nota: `Después de la preposición "without" el verbo va en gerundio ("cleaning"), y el pronombre "it" se inserta obligatoriamente antes de "up".` }
    ],
    practica: [
      { consigna: `Describe el desorden que quedó en tu cocina después de preparar una comida grande y cómo lo recogiste. Usa clean up en pasado simple.`,
        modelo: `After making tamales with my aunts, we cleaned the whole kitchen up before sitting down to eat.`,
        nota: `Colocar "the whole kitchen" entre "cleaned" y "up" subraya la magnitud del espacio que dejaron impecable.` },
      { consigna: `Reclámale con cortesía a un compañero de departamento por un derrame o desorden que dejó en la sala. Usa clean up con un pronombre en medio.`,
        modelo: `Someone dropped chip crumbs all over the rug last night and did not bother to clean them up.`,
        nota: `"crumbs" es contable plural, así que el pronombre "them" va entre "clean" y "up" detrás de "bother to".` }
    ]
  },
  {
    id: `put-on`, pv: `put on`, es: `ponerse (ropa, calzado o crema); poner (música o algo al fuego)`,
    tipo: `separable`, parte: `on`, base: `put`, tema: `casa`, idiomatico: false,
    nivel: 1, peso: 3,
    trampa: `Describe la acción de vestirse, no el estado de llevar algo puesto: para "traigo puesta una chamarra" usa "I am wearing a jacket", no "I am putting on a jacket". Con pronombre siempre separa: "put it on".`,
    ejemplos: [
      { en: `Put some sunscreen on before walking the dog because the afternoon sun hits hard today.`,
        es: `Ponte bloqueador solar antes de sacar a pasear al perro porque el sol de la tarde pega fuerte hoy.`,
        nota: `Funciona igual con ropa que con productos sobre la piel ("sunscreen", "makeup"). En inglés no lleva pronombre reflexivo ("yourself"), a diferencia de "ponte".` },
      { en: `She put on a quiet jazz playlist while she answered her morning messages at the table.`,
        es: `Puso una lista tranquila de jazz mientras contestaba sus mensajes de la mañana en la mesa.`,
        nota: `Segundo uso muy común en casa: activar música o poner agua a calentar. Como "a quiet jazz playlist" es largo, va después de "on".` }
    ],
    practica: [
      { consigna: `Aconséjale a alguien que se abrigue antes de salir temprano en invierno. Usa put on con un objeto y luego retómalo o sepáralo.`,
        modelo: `Grab your wool sweater from the closet and put it on before you step out onto the balcony.`,
        nota: `El primer verbo presenta el objeto ("your wool sweater") y el segundo demuestra la separación obligatoria con "it".` },
      { consigna: `Cuenta qué música o programa sueles poner en casa mientras cocinas o descansas. Usa put on en presente simple.`,
        modelo: `Whenever I cook pasta on Friday nights, I put an old rock album on to unwind.`,
        nota: `"put an old rock album on" coloca el sustantivo en medio sin problema porque no tiene cláusulas relativas largas detrás.` }
    ]
  },
  {
    id: `plug-in`, pv: `plug in`, es: `enchufar, conectar a la corriente o a un puerto`,
    tipo: `separable`, parte: `in`, base: `plug`, tema: `tele`, idiomatico: false,
    nivel: 1, peso: 3,
    trampa: `No confundas el verbo de dos palabras con el sustantivo técnico "plugin" (complemento de software). Como verbo se separa con pronombre: "plug it in", nunca "plug in it", y si mencionas el contacto eléctrico usa "into": "plug it into the wall".`,
    ejemplos: [
      { en: `My phone is down to four percent, so I need to plug it in right now.`,
        es: `Mi celular ya está en cuatro por ciento de batería, así que necesito enchufarlo ahorita mismo.`,
        nota: `"it" remite a "my phone" y va fijo entre "plug" y "in". La expresión "down to four percent" da el motivo real y coloquial.` },
      { en: `Check whether someone forgot to plug in the projector before you call technical support.`,
        es: `Revisa si alguien olvidó enchufar el proyector antes de llamar a soporte técnico.`,
        nota: `"whether" introduce la duda indirecta con más naturalidad que "if" tras "check", y el objeto sustantivo puede quedarse detrás de "in".` }
    ],
    practica: [
      { consigna: `Explica un descuido clásico en el que creíste que un aparato estaba cargando toda la noche y no era así. Usa plug in en pasado simple.`,
        modelo: `I left my laptop on the desk overnight, but I forgot to plug the charger in properly.`,
        nota: `Con "the charger" en medio y el adverbio "properly" al final, la causa del fallo queda clara y natural.` },
      { consigna: `Pídele prestado un contacto libre a alguien en una cafetería o sala de espera. Usa plug in con un pronombre personal o neutro en medio.`,
        modelo: `My tablet is about to die, so could I plug it in near your table for twenty minutes?`,
        nota: `"is about to die" es la forma idiomática de decir que se va a apagar la batería, seguida de la petición cortés con "could I".` }
    ]
  },
  {
    id: `cut-off`, pv: `cut off`, es: `cortar (una llamada o un servicio); interrumpir a alguien al hablar`,
    tipo: `separable`, parte: `off`, base: `cut`, tema: `tele`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `Cuando se pierde una llamada, el inglés suele usar la voz pasiva: "we got cut off" o "we were cut off", no el activo "we cut off". En cambio, si alguien te interrumpe o corta un servicio, el pronombre va en medio: "he cut me off".`,
    ejemplos: [
      { en: `The automated system cut me off after I spent twenty minutes waiting for an agent.`,
        es: `El conmutador automático me cortó la llamada después de que pasé veinte minutos esperando a un asesor.`,
        nota: `Pasado simple irregular "cut" (idéntico al presente) con el pronombre "me" en medio: la persona afectada es el objeto directo del corte.` },
      { en: `The internet provider will cut our service off tomorrow if we do not pay the overdue bill.`,
        es: `El proveedor de internet nos cortará el servicio mañana si no pagamos el recibo vencido.`,
        nota: `Condicional real con "will" en la cláusula principal y presente simple tras "if". El objeto "our service" separa el verbo sin ambigüedad.` }
    ],
    practica: [
      { consigna: `Discúlpate al volver a marcarle a alguien después de que se perdió la llamada en un túnel o elevador. Usa cut off en pasiva con get o be.`,
        modelo: `Sorry about that, we got cut off as soon as the subway train entered the underground tunnel.`,
        nota: `"got cut off" es la fórmula hablada más frecuente para explicar que la línea se cortó sin culpa de ninguno.` },
      { consigna: `Cuenta una junta virtual donde alguien interrumpía constantemente a los demás sin dejarlos terminar su idea. Usa cut off con pronombre en medio.`,
        modelo: `Every time Sofia tried to explain the server bug, the project manager cut her off mid-sentence.`,
        nota: `"cut her off" coloca el pronombre obligatorio en medio, mientras "mid-sentence" precisa el tipo de interrupción.` }
    ]
  },
  {
    id: `drop-off`, pv: `drop off`, es: `dejar a alguien o algo en un lugar (de paso en un trayecto)`,
    tipo: `separable`, parte: `off`, base: `drop`, tema: `viajes`, idiomatico: true,
    nivel: 1, peso: 3,
    trampa: `Es la pareja opuesta de "pick up", y con pronombre siempre va separado: "drop me off at the corner", nunca "drop off me". No uses solo "let me" ni "leave me" para pedirle al chofer que te baje en una esquina.`,
    ejemplos: [
      { en: `Could you drop me off near the metro entrance so you do not have to fight downtown traffic?`,
        es: `¿Podrías dejarme cerca de la entrada del metro para que no tengas que lidiar con el tráfico del centro?`,
        nota: `"me" va fijo entre "drop" y "off". La cláusula final con "so you do not have to" justifica el favor pensando en quien maneja.` },
      { en: `I need to drop these return boxes off at the courier office on my way to the airport.`,
        es: `Necesito pasar a dejar estas cajas de devolución en la paquetería de camino al aeropuerto.`,
        nota: `Funciona igual con pasajeros que con encargos o equipaje. "on my way to" refuerza el matiz de entrega rápida durante otro recorrido.` }
    ],
    practica: [
      { consigna: `Indícale a un taxista o conductor exactamente dónde puede dejarte sin dar toda la vuelta. Usa drop off con el pronombre me en medio.`,
        modelo: `You can drop me off right by the pharmacy on the corner instead of turning onto the avenue.`,
        nota: `"right by" precisa el punto exacto de parada, manteniendo el orden obligatorio "drop + pronombre + off".` },
      { consigna: `Cuenta tu rutina matutina cuando llevas a un familiar a la escuela o estación antes de seguir tu camino. Usa drop off.`,
        modelo: `My brother drops his twins off at school at seven thirty before driving out to the industrial park.`,
        nota: `Presente simple de rutina con "his twins" en medio y enlace temporal mediante "before + verbo en -ing".` }
    ]
  },
  {
    id: `fill-up`, pv: `fill up`, es: `llenar por completo (el tanque de gasolina, una botella o un recipiente)`,
    tipo: `separable`, parte: `up`, base: `fill`, tema: `viajes`, idiomatico: false,
    nivel: 2, peso: 2,
    trampa: `Úsalo para recipientes y tanques de combustible ("fill the tank up" / "fill it up"), nunca para documentos ni encuestas: llenar un formulario es "fill out", no "fill up the form".`,
    ejemplos: [
      { en: `Let us fill the rental car up near the highway before we return it to the airport counter.`,
        es: `Llenemos el tanque del coche rentado cerca de la autopista antes de entregarlo en el mostrador del aeropuerto.`,
        nota: `En contexto de carretera, "fill the car up" se entiende automáticamente como llenar el tanque de gasolina, sin necesidad de añadir "with gas".` },
      { en: `I brought an empty thermos through airport security and filled it up at the water fountain inside.`,
        es: `Pasé un termo vacío por el filtro de seguridad del aeropuerto y lo llené en el bebedero de adentro.`,
        nota: `El pronombre "it" va obligatoriamente entre "filled" y "up", y la partícula "up" indica que quedó lleno hasta el tope.` }
    ],
    practica: [
      { consigna: `Pide en una gasolinera o acuerda con tu copiloto llenar el tanque antes de cruzar un tramo largo sin estaciones. Usa fill up con pronombre en medio.`,
        modelo: `There are no gas stations for ninety kilometers, so we should stop here and fill it up.`,
        nota: `"it" se refiere al tanque o al vehículo implícito, reproduciendo exactamente la frase más natural en una gasolinera.` },
      { consigna: `Recomienda qué hacer con las botellas de agua antes de salir a caminar en un viaje caluroso. Usa fill up con sustantivo.`,
        modelo: `Make sure everyone fills up their water bottles at the hostel kitchen before we hike to the ruins.`,
        nota: `"everyone" concuerda en singular ("fills up"), aunque en inglés moderno se retome con el posesivo inclusivo "their".` }
    ]
  },
  {
    id: `hand-out`, pv: `hand out`, es: `repartir, entregar en mano (copias, gafetes o muestras)`,
    tipo: `separable`, parte: `out`, base: `hand`, tema: `trabajo`, idiomatico: false,
    nivel: 2, peso: 2,
    trampa: `No lo confundas con "hand in" (entregar tu tarea o renuncia a un superior): el profesor o coordinador "hands out" las hojas al grupo, y cada asistente "hands in" la suya al terminar. Con pronombre: "hand them out".`,
    ejemplos: [
      { en: `Could you hand these printed agendas out while I connect my laptop to the meeting room screen?`,
        es: `¿Podrías repartir estas órdenes del día impresas mientras conecto mi laptop a la pantalla de la sala de juntas?`,
        nota: `"these printed agendas" va en medio; como "agenda" en inglés de oficina significa orden del día (no libreta personal, que es "planner"), el registro es cien por ciento laboral.` },
      { en: `The organizers printed two hundred visitor badges on Friday and handed them out at the main entrance.`,
        es: `Los organizadores imprimieron doscientos gafetes de visitante el viernes y los repartieron en la entrada principal.`,
        nota: `El pronombre plural "them" debe ir entre "handed" y "out". Como sustantivo junto ("a handout") significa folleto o material impreso.` }
    ],
    practica: [
      { consigna: `Explica cómo se dividieron las tareas al inicio de un taller o capacitación en tu trabajo. Usa hand out en pasado simple.`,
        modelo: `My colleague welcomed the new interns at nine while I handed out the safety manuals and access cards.`,
        nota: `Como el objeto compuesto ("the safety manuals and access cards") es largo, dejarlo después de "out" evita partir la frase de forma pesada.` },
      { consigna: `Pide ayuda para distribuir unos cuestionarios al final de una presentación. Usa hand out con el pronombre them en medio.`,
        modelo: `The feedback forms are on that side table, so please hand them out before people leave the room.`,
        nota: `Imperativo cortés con "please" y separación obligatoria del pronombre "them" entre el verbo y la partícula.` }
    ]
  },
  {
    id: `take-over`, pv: `take over`, es: `asumir el control de (un puesto, proyecto o empresa); relevar a alguien`,
    tipo: `separable`, parte: `over`, base: `take`, tema: `trabajo`, idiomatico: true,
    nivel: 2, peso: 3,
    trampa: `No equivale simplemente a "aceptar una tarea nueva" (eso es "take on"): "take over" implica que otra persona o empresa lo llevaba antes y ahora tú pasas a dirigirlo. Con pronombre: "take it over", nunca "take over it".`,
    ejemplos: [
      { en: `Elena will take the regional account over next month when the current director retires in May.`,
        es: `Elena asumirá la cuenta regional el próximo mes cuando el director actual se jubile en mayo.`,
        nota: `"the regional account" aparece entre "take" y "over". En la subordinada temporal con "when" se usa presente simple ("retires") aunque hable del futuro.` },
      { en: `A larger logistics firm bought the local courier company and took it over within six weeks.`,
        es: `Una firma grande de logística compró la empresa local de mensajería y tomó su control en seis semanas.`,
        nota: `El pronombre "it" va fijo en medio ("took it over"). En noticias de negocios, el sustantivo derivado se escribe en una palabra: "a takeover".` }
    ],
    practica: [
      { consigna: `Cuenta qué pasó en tu equipo cuando alguien salió de permiso o renunció y otra persona tuvo que quedarse a cargo de su proyecto. Usa take over con un pronombre en medio.`,
        modelo: `Our lead designer left the dashboard unfinished in June, so Marco took it over and shipped everything on time.`,
        nota: `El pronombre "it" sustituye a "the dashboard" y se coloca obligatoriamente entre "took" y "over".` },
      { consigna: `Ofrécele a un compañero cansado relevarlo en una guardia o presentación. Usa take over con un objeto claro o pronombre en medio.`,
        modelo: `You have been answering support tickets since seven, so let me take the queue over for the afternoon.`,
        nota: `"let me + infinitivo sin to" ofrece el relevo con tono colaborativo, separando "the queue" antes de "over".` }
    ]
  },
  {
    id: `lay-off`, pv: `lay off`, es: `despedir personal (por recorte presupuestal o falta de trabajo)`,
    tipo: `separable`, parte: `off`, base: `lay`, tema: `trabajo`, idiomatico: true,
    nivel: 3, peso: 2,
    trampa: `Dos trampas juntas: su pasado ortográfico es "laid off" (nunca "layed off"), y no significa lo mismo que "fire". Si dices "I was fired", das a entender que cometiste una falta; por recorte de empresa se dice "I was laid off".`,
    ejemplos: [
      { en: `The factory lost its main export contract and laid forty technicians off before the end of November.`,
        es: `La fábrica perdió su principal contrato de exportación y recortó a cuarenta técnicos antes de finales de noviembre.`,
        nota: `"laid" es el pasado irregular de "lay", con el objeto "forty technicians" en medio. Expresa un despido económico ajeno al desempeño individual.` },
      { en: `Management promised not to lay anyone off this year, even though quarterly sales dropped by fifteen percent.`,
        es: `La dirección prometió no despedir a nadie por recorte este año, aunque las ventas trimestrales cayeron quince por ciento.`,
        nota: `El pronombre indefinido "anyone" se comporta como los pronombres personales y suena mucho más natural entre "lay" y "off" que al final.` }
    ],
    practica: [
      { consigna: `Explica en una entrevista laboral por qué saliste de tu empleo anterior cuando cerraron tu área, sin que suene a despido por mal desempeño. Usa lay off en voz pasiva.`,
        modelo: `I enjoyed working there for three years until our entire research division was laid off during the merger.`,
        nota: `En voz pasiva ("was laid off") el verbo y la partícula nunca se separan porque el antiguo objeto pasó a ser el sujeto.` },
      { consigna: `Comenta una noticia sobre una empresa tecnológica que recortó personal recientemente. Usa lay off en pasado activo con pronombre o cifra.`,
        modelo: `The streaming company hired hundreds of engineers during the boom and then laid half of them off last winter.`,
        nota: `Con un sintagma cuantitativo corto como "half of them", colocarlo entre "laid" y "off" mantiene el ritmo natural del inglés hablado.` }
    ]
  },
  {
    id: `rule-out`, pv: `rule out`, es: `descartar, excluir (una causa, un diagnóstico o una posibilidad)`,
    tipo: `separable`, parte: `out`, base: `rule`, tema: `salud`, idiomatico: true,
    nivel: 3, peso: 2,
    trampa: `No traduzcas "descartar" con el falso amigo "discard" cuando hablas de diagnósticos médicos o hipótesis: "discard" es tirar algo inservible a la basura, mientras que excluir una posibilidad tras analizarla es "rule it out".`,
    ejemplos: [
      { en: `The emergency doctor ordered an X-ray of my wrist just to rule a hairline fracture out.`,
        es: `La médica de urgencias pidió una radiografía de mi muñeca solo para descartar una fisura.`,
        nota: `"a hairline fracture" se coloca entre "rule" y "out"; también es muy común "rule out a hairline fracture". El registro encaja perfecto en consultas clínicas.` },
      { en: `It looks like a seasonal allergy, though the specialist has not ruled out an infection yet.`,
        es: `Parece una alergia estacional, aunque el especialista todavía no ha descartado una infección.`,
        nota: `Presente perfecto negativo con "yet" al final porque los análisis siguen abiertos. El contraste con "though" modera el diagnóstico preliminar.` }
    ],
    practica: [
      { consigna: `Cuenta por qué un médico te mandó a hacer estudios de laboratorio aunque tus síntomas parecían leves. Usa rule out.`,
        modelo: `My doctor ran a full blood panel on Tuesday morning to rule out anemia and thyroid problems.`,
        nota: `Con dos sustantivos coordinados ("anemia and thyroid problems"), dejar el objeto después de "out" hace la lectura más limpia.` },
      { consigna: `Responde a alguien que sospecha que su dolor de estómago fue por cierto alimento, diciendo que no pueden descartarlo todavía. Usa rule out con it en medio.`,
        modelo: `The tap water at the cabin tasted fine, but we cannot rule it out until the results arrive.`,
        nota: `El pronombre "it" debe ir obligatoriamente entre "rule" y "out", nunca después de la partícula.` }
    ]
  },
  {
    id: `fight-off`, pv: `fight off`, es: `combatir, frenar a tiempo (un resfriado, una infección o el sueño)`,
    tipo: `separable`, parte: `off`, base: `fight`, tema: `salud`, idiomatico: true,
    nivel: 3, peso: 1,
    trampa: `Su pasado es irregular ("fought off", nunca "fighted off") y el pronombre siempre divide al verbo: "fight it off". La partícula "off" es indispensable porque aporta la idea de repeler la amenaza y mantenerla lejos.`,
    ejemplos: [
      { en: `Drinking ginger tea will not cure a virus, though resting early helps your body fight it off.`,
        es: `Tomar té de jengibre no curará un virus, aunque descansar temprano ayuda a tu cuerpo a combatirlo.`,
        nota: `"helps your body fight" usa infinitivo sin "to" tras "help", y el pronombre "it" (el virus) se coloca fijo entre "fight" y "off".` },
      { en: `She fought off a terrible migraine during the flight and somehow managed to drive home safely.`,
        es: `Logró contener una migraña terrible durante el vuelo y de algún modo alcanzó a manejar segura a casa.`,
        nota: `El pasado simple "fought off" implica que resistió el malestar con éxito, a diferencia de simplemente padecerlo.` }
    ],
    practica: [
      { consigna: `Cuenta qué haces apenas sientes el primer cosquilleo en la garganta para evitar enfermarte de verdad. Usa fight off con pronombre en medio.`,
        modelo: `Whenever I feel a sore throat starting, I go to bed at nine so I can fight it off.`,
        nota: `"Whenever" con presente simple expresa una estrategia recurrente, cerrando con la separación obligatoria "fight it off".` },
      { consigna: `Describe una tarde pesada en la que te costó muchísimo trabajo mantenerte despierto después de comer. Usa fight off en pasado simple.`,
        modelo: `After sleeping only four hours, I barely fought off drowsiness during the long afternoon lecture on nutrition.`,
        nota: `Funciona de manera muy idiomática con sensaciones físicas como "sleepiness" o "drowsiness" que intentas rechazar.` }
    ]
  },
  {
    id: `let-down`, pv: `let down`, es: `decepcionar, fallarle a alguien que confiaba en ti`,
    tipo: `separable`, parte: `down`, base: `let`, tema: `relaciones`, idiomatico: true,
    nivel: 2, peso: 3,
    trampa: `En español decimos "fallarle a alguien" con preposición, por lo que muchos escriben "let down to my friend": en inglés la persona es objeto directo sin "to", y si es pronombre va siempre en medio: "let her down".`,
    ejemplos: [
      { en: `He promised to help me move the heavy wardrobe on Saturday, and he did not let me down.`,
        es: `Prometió ayudarme a cargar el ropero pesado el sábado, y no me falló.`,
        nota: `El pronombre "me" divide obligatoriamente "let" y "down". Es mucho más cercano y emocional en conversación que el verbo formal "disappoint".` },
      { en: `She hated canceling dinner at the last minute because she felt she was letting her old friends down.`,
        es: `Odió cancelar la cena de último minuto porque sentía que les estaba quedando mal a sus viejos amigos.`,
        nota: `Con un objeto sustantivo de tres palabras ("her old friends"), colocarlo antes de "down" es completamente natural y enfatiza el resultado emocional.` }
    ],
    practica: [
      { consigna: `Asegúrale a un amigo o familiar que cumplirás un compromiso importante y que puede confiar en ti. Usa let down con pronombre en medio.`,
        modelo: `Count on me to bring the birthday cake on time tomorrow; I promise I will not let you down.`,
        nota: `Combina la promesa directa en futuro negativo ("will not let you down") con el pronombre "you" en la única posición válida.` },
      { consigna: `Cuenta una ocasión en que alguien cercano te quedó mal en un momento clave. Usa let down en pasado simple.`,
        modelo: `My cousin agreed to share the apartment rent for a year, yet he moved out early and let me down.`,
        nota: `El pasado de "let" es invariable ("let", nunca "letted"), algo fácil de pasar por alto al narrar en pasado.` }
    ]
  },
  {
    id: `cheer-up`, pv: `cheer up`, es: `animar a alguien, levantarle el ánimo`,
    tipo: `separable`, parte: `up`, base: `cheer`, tema: `relaciones`, idiomatico: false,
    nivel: 2, peso: 2,
    trampa: `Cuando animas a otra persona, nunca pongas el pronombre al final ni agregues "to": "cheer up her" y "cheer up to my sister" son errores claros. El pronombre va siempre en medio: "cheer her up".`,
    ejemplos: [
      { en: `We brought homemade soup and bad comedy movies over to her apartment to cheer her up.`,
        es: `Llevamos sopa casera y películas malas de comedia a su departamento para animarla.`,
        nota: `"to cheer her up" expresa finalidad con el pronombre femenino fijo entre el verbo y la partícula. Sin objeto ("Cheer up!") también existe como imperativo intransitivo.` },
      { en: `Nothing cheers my grandfather up faster than a phone call from his youngest grandchildren on Sunday.`,
        es: `Nada le levanta el ánimo a mi abuelo más rápido que una llamada de sus nietos menores el domingo.`,
        nota: `Sujeto negativo "Nothing" con verbo en tercera persona singular ("cheers") y el objeto "my grandfather" en medio antes de "up".` }
    ],
    practica: [
      { consigna: `Cuenta qué detalle tuviste con un amigo que había tenido una mala semana para subirle el ánimo. Usa cheer up con un pronombre en medio.`,
        modelo: `My best friend failed his driving test twice, so I took him out for tacos to cheer him up.`,
        nota: `El pronombre "him" aparece tanto en "took him out" como en "cheer him up", ambos phrasal verbs separables.` },
      { consigna: `Describe qué actividad sencilla suele levantarte el ánimo a ti cuando estás desanimado. Usa cheer up con me en medio.`,
        modelo: `Walking through the neighborhood park with headphones on always cheers me up after a tense family argument.`,
        nota: `El sujeto en gerundio ("Walking through...") concuerda en singular ("cheers") y coloca "me" antes de "up".` }
    ]
  },

  /* ---------- transitivos inseparables (10) ---------- */
  {
    id: `apply-for`, pv: `apply for`, es: `solicitar, postularse a (un puesto, una beca o una visa)`,
    tipo: `inseparable`, parte: `for`, base: `apply`, tema: `trabajo`, idiomatico: false,
    nivel: 1, peso: 3,
    trampa: `Distingue la preposición según el objeto: usas "apply for" con lo que quieres obtener (un puesto, un préstamo, una beca), pero "apply to" con la institución o empresa. Y jamás se separa: "apply for it", nunca "apply it for".`,
    ejemplos: [
      { en: `She decided to apply for the senior analyst position even though she lacked one requirement.`,
        es: `Decidió postularse al puesto de analista sénior aunque le faltaba uno de los requisitos.`,
        nota: `El objeto "the senior analyst position" va íntegro detrás de "for". "even though" introduce una concesión real que muestra iniciativa laboral.` },
      { en: `If you want the research grant in autumn, you must apply for it before April fifteenth.`,
        es: `Si quieres la beca de investigación en otoño, debes solicitarla antes del quince de abril.`,
        nota: `Con pronombre, un verbo inseparable mantiene el orden bloque + pronombre: "apply for it". Separarlo rompería por completo la estructura.` }
    ],
    practica: [
      { consigna: `Cuéntale a un amigo sobre una vacante o beca interesante que acabas de solicitar esta semana. Usa apply for en pasado simple.`,
        modelo: `I polished my resume on Sunday night and applied for a remote translation job the next morning.`,
        nota: `Observa el cambio ortográfico de "y" a "ied" en pasado simple ("applied for"), seguido directamente por el puesto solicitado.` },
      { consigna: `Anima a una colega talentosa a postularse a un ascenso interno aunque tenga dudas. Usa apply for con el pronombre it al final.`,
        modelo: `That coordinator role fits your experience perfectly, so you should definitely apply for it before Friday.`,
        nota: `El consejo con "should definitely" cierra en "apply for it", conservando pegados el verbo y la preposición.` }
    ]
  },
  {
    id: `rely-on`, pv: `rely on`, es: `depender de, confiar plenamente en alguien o algo`,
    tipo: `inseparable`, parte: `on`, base: `rely`, tema: `trabajo`, idiomatico: false,
    nivel: 2, peso: 3,
    trampa: `Por influencia de "confiar en" y "depender de", es muy común oír "rely in" o "rely of": ambas son incorrectas; la única preposición válida aquí es "on" (o el formal "upon"), y el objeto va siempre detrás: "rely on her".`,
    ejemplos: [
      { en: `Small online shops cannot rely on a single courier service during the busy December season.`,
        es: `Las tiendas pequeñas en línea no pueden depender de una sola paquetería durante la temporada alta de diciembre.`,
        nota: `Inseparable: todo el grupo nominal va tras "on". Tiene un registro un poco más serio y analítico que "count on".` },
      { en: `Our finance team relies on her to spot spreadsheet errors before the auditors see the report.`,
        es: `Nuestro equipo de finanzas confía en ella para detectar errores en las hojas de cálculo antes de que los auditores vean el reporte.`,
        nota: `Tercera persona singular "relies" (cambia "y" por "ies") seguida de "on + persona + to + infinitivo" para indicar qué responsabilidad cumple.` }
    ],
    practica: [
      { consigna: `Explica qué herramienta o compañero resulta indispensable para que tu trabajo diario salga a tiempo. Usa rely on en presente simple.`,
        modelo: `I rely on calendar reminders for everything at work because my afternoons fill up with unexpected calls.`,
        nota: `El objeto "calendar reminders" sigue inmediatamente a "on", mientras "for everything" acota el alcance de esa dependencia.` },
      { consigna: `Advierte en una junta por qué es riesgoso depender de un proveedor o sistema poco estable. Usa rely on con un pronombre después de on.`,
        modelo: `That free translation tool makes critical legal mistakes, so we cannot rely on it for client contracts.`,
        nota: `El pronombre "it" queda detrás de "on" ("rely on it"), confirmando que es un verbo transitivo inseparable.` }
    ]
  },
  {
    id: `get-off`, pv: `get off`, es: `bajarse de (un autobús, tren, avión o bicicleta)`,
    tipo: `inseparable`, parte: `off`, base: `get`, tema: `viajes`, idiomatico: false,
    nivel: 1, peso: 3,
    trampa: `Aplica a transporte donde viajas de pie o montado (autobús, metro, avión, caballo, bici), nunca a un automóvil o taxi: del coche te bajas con "get out of the car", no "get off the car". Y jamás digas "get the bus off".`,
    ejemplos: [
      { en: `We got off the bus one stop too early and ended up walking twenty minutes in the rain.`,
        es: `Nos bajamos del camión una parada antes y terminamos caminando veinte minutos bajo la lluvia.`,
        nota: `Es el opuesto exacto de "get on". El vehículo ("the bus") va siempre detrás de "off", y "one stop too early" precisa el error de cálculo.` },
      { en: `Wait until the train comes to a complete stop before you try to get off it.`,
        es: `Espera hasta que el tren se detenga por completo antes de intentar bajarte de él.`,
        nota: `Incluso con pronombre ("it"), el objeto permanece después de "off". Si el vehículo ya se sobreentiende, también puede omitirse ("before you get off").` }
    ],
    practica: [
      { consigna: `Dale indicaciones claras a un visitante sobre en qué estación del metro debe bajarse para llegar a tu casa. Usa get off.`,
        modelo: `Take the blue line southbound and get off the subway at the third station right after the stadium.`,
        nota: `Imperativo de orientación urbana donde "the subway" sigue directamente a "off" sin admitir separación.` },
      { consigna: `Cuenta una distracción por ir viendo el celular que te hizo bajarte en la parada incorrecta. Usa get off en pasado simple.`,
        modelo: `I was reading messages with headphones on, so I missed my station and got off the train downtown.`,
        nota: `"got off the train" mantiene unido el verbo inseparable y cierra con el adverbio de lugar "downtown" (sin "to" ni "in").` }
    ]
  },
  {
    id: `head-for`, pv: `head for`, es: `dirigirse hacia, ir rumbo a un destino`,
    tipo: `inseparable`, parte: `for`, base: `head`, tema: `viajes`, idiomatico: true,
    nivel: 2, peso: 1,
    trampa: `Aquí "head" es verbo ("encaminarse"), no el sustantivo "cabeza", y ya incluye la dirección en "for": no agregues "to" después ("head for to the coast" está mal), ni separes el destino.`,
    ejemplos: [
      { en: `As soon as we cleared customs, we grabbed our backpacks and headed for the express train platform.`,
        es: `En cuanto pasamos aduana, tomamos nuestras mochilas y nos dirigimos al andén del tren expreso.`,
        nota: `Pasado regular "headed for" seguido del destino. Suena mucho más ágil y conversacional en relatos de viaje que "proceeded toward".` },
      { en: `Dark storm clouds were gathering over the bay, so all the small fishing boats headed for shore.`,
        es: `Nubes negras de tormenta se estaban juntando sobre la bahía, así que todas las lanchas pesqueras pusieron rumbo a la costa.`,
        nota: `"shore" sin artículo tras preposición de movimiento es idiomático en inglés marítimo y de viajes, siempre detrás de "for".` }
    ],
    practica: [
      { consigna: `Cuenta hacia dónde se dirigieron tú y tus acompañantes apenas salieron de la carretera o llegaron a una ciudad. Usa head for en pasado simple.`,
        modelo: `We arrived in Oaxaca hungry at noon, so we parked near the square and headed for the central market.`,
        nota: `"headed for the central market" fija el rumbo inmediato sin necesidad de verbos más planos como "went to".` },
      { consigna: `Sugiere ir avanzando hacia la puerta de abordaje en un aeropuerto grande para no correr al final. Usa head for en presente continuo o con should.`,
        modelo: `Boarding starts in twenty-five minutes, so we should pay for the coffee and head for our gate now.`,
        nota: `Después del modal "should", "pay" y "head for" se coordinan en infinitivo simple manteniendo el destino tras "for".` }
    ]
  },
  {
    id: `check-on`, pv: `check on`, es: `echar un vistazo a alguien o algo (para asegurarse de que esté bien)`,
    tipo: `inseparable`, parte: `on`, base: `check`, tema: `casa`, idiomatico: false,
    nivel: 1, peso: 2,
    trampa: `En español decimos "revisar la comida" o "ir a ver al bebé" sin preposición, así que muchos omiten "on": ojo, "check the baby" suena a inspección técnica; para ver cómo sigue alguien o algo en proceso se dice "check on the baby".`,
    ejemplos: [
      { en: `Could you check on the lasagna in the oven while I finish setting the dining table?`,
        es: `¿Podrías echarle un ojo a la lasaña en el horno mientras termino de poner la mesa del comedor?`,
        nota: `Inseparable: "the lasagna" va detrás de "on". Expresa una supervisión breve para confirmar que no se esté quemando, no una revisión exhaustiva.` },
      { en: `Our neighbor stopped by every afternoon to check on my grandmother during the three-day power outage.`,
        es: `Nuestra vecina pasaba todas las tardes a ver cómo estaba mi abuela durante el apagón de tres días.`,
        nota: `Con personas, "check on someone" transmite cuidado atento y cercano. Jamás podría separarse como "check my grandmother on".` }
    ],
    practica: [
      { consigna: `Explica por qué te levantaste a mitad de la noche al oír un ruido extraño en la casa. Usa check on en pasado o infinitivo de finalidad.`,
        modelo: `I got out of bed at two in the morning to check on the dog after hearing thunder.`,
        nota: `"to check on the dog" expresa el propósito exacto de levantarse, manteniendo inseparable el bloque "check on".` },
      { consigna: `Pídele a un familiar que vigile algo que dejaste calentando en la estufa mientras contestas a la puerta. Usa check on con pronombre después de on.`,
        modelo: `The rice has been simmering for fifteen minutes, so please check on it while I answer the door.`,
        nota: `Con pronombre neutro, el orden único es "check on it", nunca "check it on".` }
    ]
  },
  {
    id: `log-into`, pv: `log into`, es: `iniciar sesión en (una cuenta, plataforma o servidor específico)`,
    tipo: `inseparable`, parte: `into`, base: `log`, tema: `tele`, idiomatico: false,
    nivel: 1, peso: 2,
    trampa: `Si mencionas la cuenta o el sistema como objeto directo, necesitas "into" (o "in to"): decir "log in my bank account" es un error típico por traducir "entrar a" sin preposición de destino. Y nunca lo separes.`,
    ejemplos: [
      { en: `I could not log into the company portal this morning because my password had expired overnight.`,
        es: `No pude iniciar sesión en el portal de la empresa esta mañana porque mi contraseña había vencido durante la noche.`,
        nota: `"the company portal" va justo detrás de "into". El pasado perfecto "had expired" aclara que el bloqueo ocurrió antes del intento.` },
      { en: `Never log into your online banking over free public wifi at airports or busy coffee shops.`,
        es: `Nunca inicies sesión en tu banca en línea usando el wifi público gratuito de aeropuertos o cafeterías llenas.`,
        nota: `Imperativo negativo con "Never" para reglas de seguridad digital. "over free public wifi" es la preposición idiomática del canal de conexión.` }
    ],
    practica: [
      { consigna: `Explica un problema técnico que tuviste al intentar entrar a tu correo desde un celular nuevo. Usa log into y menciona la verificación.`,
        modelo: `When I tried to log into my email on the new phone, it asked for a six-digit code.`,
        nota: `El destino digital ("my email") sigue directamente a "into", mientras "on the new phone" indica el dispositivo físico.` },
      { consigna: `Cuenta por qué le pediste prestada una cuenta de streaming o biblioteca digital a alguien y si pudiste entrar. Usa log into con it al final.`,
        modelo: `My sister shared her streaming account yesterday, and I logged into it on our living room television.`,
        nota: `Fíjate en la doble consonante del pasado regular ("logged into") y en la posición final obligatoria del pronombre "it".` }
    ]
  },
  {
    id: `stick-to`, pv: `stick to`, es: `apegarse a, mantener sin romper (una dieta, rutina o tratamiento)`,
    tipo: `inseparable`, parte: `to`, base: `stick`, tema: `salud`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `Su pasado es irregular ("stuck to", nunca "sticked to"), y aquí "to" es preposición, no marca de infinitivo: después va un sustantivo o verbo en -ing ("stick to walking daily"), jamás "stick to walk".`,
    ejemplos: [
      { en: `It is easy to design a strict meal plan on Sunday, yet hard to stick to it all month.`,
        es: `Es fácil diseñar un plan estricto de comidas el domingo, pero difícil apegarse a él todo el mes.`,
        nota: `El pronombre "it" (el plan alimenticio) va siempre después de "to". Captura la constancia real mucho mejor que un simple "follow".` },
      { en: `My physical therapist said my knee would recover faster if I stuck to the daily stretching routine.`,
        es: `Mi fisioterapeuta dijo que mi rodilla se recuperaría más rápido si me apegaba a la rutina diaria de estiramientos.`,
        nota: `Segundo condicional / estilo indirecto con el pasado irregular "stuck to" más el objeto completo detrás de la preposición.` }
    ],
    practica: [
      { consigna: `Cuenta qué hábito de sueño o alimentación te cuesta más mantener durante los fines de semana o vacaciones. Usa stick to.`,
        modelo: `I eat healthy lunches from Monday to Thursday, but I struggle to stick to my diet on weekends.`,
        nota: `"struggle to stick to" encadena primero un infinitivo ("to stick") y luego la preposición inseparable ("to my diet").` },
      { consigna: `Aconséjale a un paciente o familiar que no suspenda su tratamiento médico antes de tiempo aunque ya se sienta mejor. Usa stick to con it.`,
        modelo: `Even if the fever disappears tomorrow, your doctor prescribed a seven-day treatment and you must stick to it.`,
        nota: `"must stick to it" refuerza la indicación médica dejando el pronombre fijo al final del bloque inseparable.` }
    ]
  },
  {
    id: `care-for`, pv: `care for`, es: `cuidar a (un enfermo o adulto mayor); apetecer algo (en preguntas o negativas)`,
    tipo: `inseparable`, parte: `for`, base: `care`, tema: `salud`, idiomatico: false,
    nivel: 3, peso: 1,
    trampa: `No confundas "care for" con "care about": "I care about him" significa que te importa emocionalmente, mientras que "she cares for him" significa que lo atiende físicamente en su salud o que, en frases negativas ("I don't care for tea"), algo no te agrada.`,
    ejemplos: [
      { en: `Home nurses care for recovering patients who still need daily assistance with medication and wound dressings.`,
        es: `Los enfermeros a domicilio cuidan a pacientes en recuperación que aún necesitan ayuda diaria con medicamentos y curaciones.`,
        nota: `Pertenece a un registro un poco más formal y clínico que "look after". Toda la cláusula relativa cuelga del objeto tras "for".` },
      { en: `He took six months of unpaid leave so he could care for his father after hip surgery.`,
        es: `Pidió seis meses de permiso sin goce de sueldo para poder cuidar a su papá después de la cirugía de cadera.`,
        nota: `"so he could" introduce la finalidad en pasado, y "his father" permanece detrás de "for" sin posibilidad de separación.` }
    ],
    practica: [
      { consigna: `Reconoce el esfuerzo de alguien que atiende a un familiar convaleciente en casa mientras trabaja. Usa care for.`,
        modelo: `It takes enormous patience to work full time and care for an elderly relative with limited mobility.`,
        nota: `"work" y "care for" comparten el mismo "to" inicial, manteniendo un registro respetuoso y preciso.` },
      { consigna: `Rechaza con elegancia una bebida o postre muy dulce por motivos de salud usando la segunda acepción en negativo. Usa care for.`,
        modelo: `Thank you for offering, but I do not really care for sugary drinks late in the evening.`,
        nota: `En oraciones negativas con "really", "do not care for" es una forma muy cortés de nivel B2 para decir que algo no te apetece.` }
    ]
  },
  {
    id: `fall-for`, pv: `fall for`, es: `enamorarse perdidamente de alguien; caer en (un engaño o estafa)`,
    tipo: `inseparable`, parte: `for`, base: `fall`, tema: `relaciones`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `En español decimos "caer en una trampa" y "enamorarse de alguien", así que la tentación es usar "fall in a scam" o "fall of him": ambos están mal; en los dos sentidos la preposición fija es "for", con pasado irregular "fell for".`,
    ejemplos: [
      { en: `She swore she did not want a serious relationship, and then she fell for her salsa instructor.`,
        es: `Juró que no quería una relación seria, y luego se enamoró perdidamente de su maestro de salsa.`,
        nota: `El pasado irregular "fell for" transmite un flechazo espontáneo e intenso, mucho más coloquial que "fell in love with".` },
      { en: `My uncle almost fell for a text message claiming his bank card had won a free vacation.`,
        es: `Mi tío casi cae en un mensaje de texto que aseguraba que su tarjeta bancaria había ganado unas vacaciones gratis.`,
        nota: `Con engaños, bromas o fraudes ("a scam", "a trick"), el mismo verbo inseparable subraya haber creído algo falso de buena fe.` }
    ],
    practica: [
      { consigna: `Cuenta cómo empezó el romance inesperado entre dos amigos o conocidos que al principio no se soportaban. Usa fall for en pasado simple.`,
        modelo: `They argued about movies all semester, yet somehow he fell for her during the final group project.`,
        nota: `El pronombre objeto "her" va obligatoriamente después de "for", jamás entre el verbo y la preposición.` },
      { consigna: `Advierte sobre una excusa poco creíble o una estafa común para que nadie se la crea. Usa fall for con don't y un pronombre al final.`,
        modelo: `He always promises to pay you back on payday, so please do not fall for it again.`,
        nota: `"do not fall for it" cierra la advertencia con el pronombre neutro detrás de "for", refiriéndose a la promesa falsa.` }
    ]
  },
  {
    id: `go-through`, pv: `go through`, es: `atravesar (una etapa difícil o ruptura); revisar (cajas, bolsillos o archivos)`,
    tipo: `inseparable`, parte: `through`, base: `go`, tema: `relaciones`, idiomatico: true,
    nivel: 3, peso: 3,
    trampa: `Nunca lo separes ("go it through" no existe; di "go through it") y cuida la pronunciación y ortografía de "through", que suele confundirse al escribir con "threw" (pasado de throw) o "thorough" (minucioso).`,
    ejemplos: [
      { en: `Nobody knew she was going through a painful divorce because she kept joking at every team lunch.`,
        es: `Nadie sabía que estaba pasando por un divorcio doloroso porque seguía bromeando en cada comida del equipo.`,
        nota: `Pasado continuo "was going through" para enmarcar un proceso emocional largo detrás de escenas puntuales en pasado.` },
      { en: `He went through a box of old family letters and found his parents' handwritten wedding vows inside.`,
        es: `Revisó una caja de cartas familiares viejas y encontró adentro los votos matrimoniales escritos a mano de sus papás.`,
        nota: `Segunda acepción muy común: examinar el contenido de algo pieza por pieza. El pasado irregular "went" va unido a "through".` }
    ],
    practica: [
      { consigna: `Explica cómo apoyaste a un amigo cercano cuando estaba pasando por un duelo o una ruptura complicada. Usa go through.`,
        modelo: `When my roommate was going through a rough breakup last autumn, we cooked dinner together every Tuesday.`,
        nota: `"going through a rough breakup" suena natural y empático, evitando calcos rígidos como "passing a bad moment".` },
      { consigna: `Cuenta una vez que revisaste tus bolsillos o cajones buscando un recuerdo o documento importante. Usa go through en pasado simple.`,
        modelo: `I went through every coat pocket in the closet before finding the concert tickets from five years ago.`,
        nota: `Con "every coat pocket" detrás de "through", el verbo transmite una búsqueda ordenada dentro de varios espacios.` }
    ]
  },

  /* ---------- intransitivos (14) ---------- */
  {
    id: `burn-out`, pv: `burn out`, es: `agotarse por exceso de trabajo, sufrir desgaste laboral; consumirse`,
    tipo: `intransitivo`, parte: `out`, base: `burn`, tema: `trabajo`, idiomatico: true,
    nivel: 3, peso: 2,
    trampa: `Muchos hispanohablantes usan el sustantivo prestado como si fuera adjetivo y dicen "I am burnout": eso es incorrecto. Como verbo intransitivo se conjuga ("I burned out" / "you will burn out") y como adjetivo requiere participio: "burned out".`,
    ejemplos: [
      { en: `Half of the junior consultants burned out within eighteen months because seventy-hour weeks were considered normal there.`,
        es: `La mitad de los consultores júnior sufrieron desgaste laboral en dieciocho meses porque ahí se veían normales las semanas de setenta horas.`,
        nota: `Uso intransitivo puro: el sujeto son las personas que llegan al límite y no hay objeto directo. En inglés británico también se escribe "burnt out".` },
      { en: `If you keep answering work messages at midnight on Sundays, you are going to burn out fast.`,
        es: `Si sigues contestando mensajes del trabajo a medianoche los domingos, te vas a quemar rapidísimo.`,
        nota: `En español decimos "quemarse" como reflexivo, pero en inglés "burn out" no lleva "yourself" para expresar desgaste profesional.` }
    ],
    practica: [
      { consigna: `Cuenta qué cambio de horario o límite pusiste en tu empleo para no terminar agotado antes de fin de año. Usa burn out.`,
        modelo: `I stopped checking company email on weekends last spring because I could feel myself starting to burn out.`,
        nota: `Cerrar la oración en "to burn out" sin complemento directo demuestra su comportamiento intransitivo.` },
      { consigna: `Describe el caso de un colega muy dedicado que renunció tras meses de horas extra continuas. Usa burn out en pasado simple.`,
        modelo: `Our best project coordinator worked through two vacations in a row, burned out completely, and quit in October.`,
        nota: `La serie de tres verbos en pasado simple ("worked", "burned out", "quit") narra la progresión causa-efecto con mucha fuerza.` }
    ]
  },
  {
    id: `pull-over`, pv: `pull over`, es: `orillarse y detener el auto a un lado del camino`,
    tipo: `intransitivo`, parte: `over`, base: `pull`, tema: `viajes`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `Cuando el conductor decide orillarse, en inglés es intransitivo y no lleva pronombre reflexivo ni "the car": di "let's pull over", no "let's pull over ourselves". Ojo: si la policía te detiene, ahí sí pasa a separable ("a patrol car pulled me over").`,
    ejemplos: [
      { en: `The rain got so heavy on the highway that we pulled over and waited with hazard lights on.`,
        es: `La lluvia se puso tan fuerte en la autopista que nos orillamos y esperamos con las intermitentes encendidas.`,
        nota: `El sujeto "we" incluye al conductor y al vehículo de forma implícita; "pulled over" basta por sí solo sin ningún objeto.` },
      { en: `Please pull over at the next safe rest area so I can check why that tire sounds strange.`,
        es: `Por favor oríllate en la siguiente área de descanso segura para que pueda revisar por qué suena raro esa llanta.`,
        nota: `Imperativo directo de copiloto a conductor. "at the next safe rest area" es complemento de lugar, nunca objeto directo.` }
    ],
    practica: [
      { consigna: `Explica por qué tuviste que orillarte a mitad de un viaje en carretera para contestar algo urgente o revisar la ruta. Usa pull over en pasado simple.`,
        modelo: `I never text while driving, so I pulled over near a gas station to send our arrival time.`,
        nota: `Pasado simple "pulled over" seguido de lugar ("near a gas station") y finalidad ("to send"), sin objeto tras "over".` },
      { consigna: `Pídele a quien va manejando que se detenga un momento porque alguien en el coche se mareó. Usa pull over después de can o could.`,
        modelo: `Could you pull over right past that bridge for a minute because my little brother feels car sick?`,
        nota: `"right past that bridge" ubica dónde detenerse con precisión vial natural, manteniendo intacto el verbo intransitivo.` }
    ]
  },
  {
    id: `get-around`, pv: `get around`, es: `desplazarse, moverse por una ciudad o zona`,
    tipo: `intransitivo`, parte: `around`, base: `get`, tema: `viajes`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `Para hablar de cómo te mueves dentro de un lugar es intransitivo y requiere preposición ("get around in Tokyo", "get around by subway"): si pones objeto directo ("get around the rules"), cambia de sentido a "evadir o darle la vuelta a algo".`,
    ejemplos: [
      { en: `You do not need to rent a car in Amsterdam because it is easy to get around by bike.`,
        es: `No necesitas rentar coche en Ámsterdam porque es muy fácil moverse en bicicleta.`,
        nota: `"by bike" (sin artículo entre "by" y el medio de transporte) es la combinación clásica que acompaña a "get around".` },
      { en: `My grandmother still gets around on her own every morning, taking the neighborhood bus to the fresh market.`,
        es: `Mi abuela todavía se desplaza sola todas las mañanas, tomando el camión del barrio para ir al mercado.`,
        nota: `Con personas mayores o lesionadas, "get around" también expresa conservar autonomía para moverse de un sitio a otro.` }
    ],
    practica: [
      { consigna: `Recomiéndale a un turista la forma más práctica y barata de moverse por tu ciudad sin usar taxi todo el día. Usa get around.`,
        modelo: `Buy a rechargeable transit card at the airport so you can get around cheaply on the metrobus lines.`,
        nota: `El adverbio "cheaply" modifica directamente a "get around", y "on the metrobus lines" añade el medio con preposición.` },
      { consigna: `Cuenta qué tan difícil fue desplazarte en un destino turístico cuando llegaste en día festivo o de noche. Usa get around en pasado o con was hard to.`,
        modelo: `Buses stopped running at ten in that coastal town, so it was tricky to get around at night.`,
        nota: `La estructura evaluativa "it was tricky to get around" cierra con complemento temporal sin admitir objeto directo.` }
    ]
  },
  {
    id: `sit-down`, pv: `sit down`, es: `sentarse, tomar asiento (pasando de estar de pie a sentado)`,
    tipo: `intransitivo`, parte: `down`, base: `sit`, tema: `casa`, idiomatico: false,
    nivel: 1, peso: 3,
    trampa: `Dos errores clásicos del español: agregar pronombre reflexivo ("sit down yourself" está mal; di solo "sit down") y confundir la vocal corta de "sit" con el verbo transitivo o sustantivo largo "seat" ("take a seat" o "seat the guests").`,
    ejemplos: [
      { en: `Come into the kitchen and sit down while I heat up the leftover mole from yesterday's lunch.`,
        es: `Pasa a la cocina y siéntate mientras recaliento el mole que sobró de la comida de ayer.`,
        nota: `Imperativo hospitalario cotidiano. "sit down" marca el movimiento de tomar asiento; una vez sentado, el estado continuo es solo "be sitting".` },
      { en: `I finally sat down on the sofa at nine, and the doorbell rang thirty seconds later.`,
        es: `Por fin me senté en el sillón a las nueve, y el timbre sonó treinta segundos después.`,
        nota: `Pasado irregular "sat down" seguido de la preposición de superficie "on". El contraste temporal crea la escena doméstica.` }
    ],
    practica: [
      { consigna: `Invita a unas visitas que acaban de llegar a tu casa a ponerse cómodas en la sala. Usa sit down en imperativo amable.`,
        modelo: `Leave your wet umbrellas by the entrance, sit down anywhere you like, and I will bring hot coffee.`,
        nota: `"anywhere you like" suaviza el imperativo sin convertirlo en objeto directo: indica dónde sentarse.` },
      { consigna: `Cuenta un día tan ajetreado en casa que no pudiste sentarte a descansar hasta la noche. Usa sit down en pasado simple.`,
        modelo: `Between cooking, mopping, and fixing the sink, I did not sit down once until eight in the evening.`,
        nota: `En negativo de pasado ("did not sit down"), el verbo vuelve a su forma base "sit" acompañado de "once" para dar énfasis.` }
    ]
  },
  {
    id: `move-in`, pv: `move in`, es: `mudarse a una vivienda nueva; irse a vivir con alguien`,
    tipo: `intransitivo`, parte: `in`, base: `move`, tema: `casa`, idiomatico: false,
    nivel: 1, peso: 2,
    trampa: `Es intransitivo: nunca digas "we moved in the new apartment", porque "in" aquí es adverbio y no acepta objeto. Déjalo solo ("we moved in on Saturday") o cambia a "move into the new apartment" si nombras la vivienda.`,
    ejemplos: [
      { en: `We signed the lease on Friday morning and moved in the next day with just a mattress.`,
        es: `Firmamos el contrato de renta el viernes en la mañana y nos mudamos al día siguiente solo con un colchón.`,
        nota: `"the next day" es una expresión de tiempo, no el objeto del verbo. El contexto de "signed the lease" basta para entender a dónde entraron.` },
      { en: `Our new upstairs neighbors moved in last week, and they have been drilling shelves into walls ever since.`,
        es: `Nuestros nuevos vecinos de arriba se mudaron la semana pasada, y desde entonces han estado taladrando repisas en las paredes.`,
        nota: `Contraste clásico entre un evento puntual terminado en pasado simple ("moved in") y sus efectos continuos ("have been drilling").` }
    ],
    practica: [
      { consigna: `Cuenta qué faltaba todavía en tu casa o departamento el primer día que te mudaste ahí. Usa move in en pasado simple.`,
        modelo: `When I first moved in two years ago, the apartment had no curtains and only one working lamp.`,
        nota: `"moved in" cierra la cláusula temporal con "When" sin requerir mencionar el lugar, que aparece como sujeto de la principal.` },
      { consigna: `Pregunta o comenta cuándo se irá a vivir alguien a su departamento nuevo o con su pareja. Usa move in con with o una fecha.`,
        modelo: `They found a bright two-bedroom place near the park and plan to move in together next month.`,
        nota: `"move in together" es la colocación fija en inglés para decir que dos personas empiezan a compartir casa.` }
    ]
  },
  {
    id: `stay-up`, pv: `stay up`, es: `quedarse despierto hasta tarde, desvelarse`,
    tipo: `intransitivo`, parte: `up`, base: `stay`, tema: `casa`, idiomatico: true,
    nivel: 1, peso: 2,
    trampa: `El inglés no tiene un verbo de una sola palabra equivalente al mexicano "desvelarse": para la acción voluntaria de no irse a dormir usa "stay up" (sin objeto), y si dices qué hiciste despierto pon el siguiente verbo en -ing: "stay up reading".`,
    ejemplos: [
      { en: `We stayed up past two in the morning talking at the kitchen table after everyone else went to bed.`,
        es: `Nos desvelamos hasta pasadas las dos de la mañana platicando en la mesa de la cocina después de que todos se acostaron.`,
        nota: `"stayed up" se complementa con hora límite ("past two") y un participio en -ing ("talking") que describe en qué se fue la noche.` },
      { en: `Do not stay up watching another episode tonight if you have an early class across town tomorrow.`,
        es: `No te desveles viendo otro capítulo esta noche si mañana tienes clase temprano al otro lado de la ciudad.`,
        nota: `Imperativo negativo seguido directamente de gerundio ("watching"), nunca de infinitivo ("to watch" sonaría a propósito forzado).` }
    ],
    practica: [
      { consigna: `Confiesa qué serie, libro o pendiente te hizo desvelarte entre semana recientemente y cómo amaneciste. Usa stay up en pasado simple.`,
        modelo: `I stayed up until midnight finishing a mystery novel, and I paid for it during my morning commute.`,
        nota: `"until midnight" fija hasta qué hora permaneciste despierto, seguido del gerundio "finishing" sin preposición intermedia.` },
      { consigna: `Cuenta una tradición familiar, como Año Nuevo o una final deportiva, en la que incluso los niños se quedan despiertos tarde. Usa stay up.`,
        modelo: `On New Year's Eve my nieces are allowed to stay up late and toast with sparkling apple cider.`,
        nota: `"stay up late" es la combinación más frecuente del verbo; "late" funciona aquí como adverbio, sin ninguna preposición antes.` }
    ]
  },
  {
    id: `break-up`, pv: `break up`, es: `terminar una relación de pareja, separarse; entrecortarse la voz`,
    tipo: `intransitivo`, parte: `up`, base: `break`, tema: `relaciones`, idiomatico: true,
    nivel: 1, peso: 3,
    trampa: `Nunca pongas a la expareja como objeto directo: "she broke up him" es un error muy frecuente por calcar "lo cortó" o "lo terminó". Es intransitivo: di "they broke up" o añade "with": "she broke up with him".`,
    ejemplos: [
      { en: `Everyone thought they would get married, so we were shocked when they broke up after six years.`,
        es: `Todos pensaban que se iban a casar, así que nos sorprendió mucho cuando terminaron después de seis años.`,
        nota: `Con sujeto plural ("they"), "broke up" expresa una ruptura mutua o general sin necesitar ningún complemento adicional.` },
      { en: `He broke up with his girlfriend over a text message, which even his own brother found cowardly.`,
        es: `Terminó con su novia por mensaje de texto, lo cual hasta a su propio hermano le pareció cobarde.`,
        nota: `Cuando el sujeto es uno solo de los miembros de la pareja, "with" introduce a la otra persona de manera obligatoria.` }
    ],
    practica: [
      { consigna: `Cuenta de forma respetuosa por qué una pareja que conoces decidió separarse al cambiar sus planes de vida. Usa break up en pasado simple.`,
        modelo: `Carla and David broke up amicably last summer because she accepted a fellowship in Montreal for three years.`,
        nota: `El adverbio "amicably" modifica directamente al verbo intransitivo "broke up", dejando claro que terminaron en buenos términos.` },
      { consigna: `Aconséjale a un amigo que no termine una relación importante por teléfono sino en persona. Usa break up with.`,
        modelo: `If you have already made your decision, talk to him face to face before you break up with him.`,
        nota: `"break up with him" muestra la única manera gramatical de incluir un pronombre de persona tras este verbo.` }
    ]
  },
  {
    id: `fall-out`, pv: `fall out`, es: `pelearse y distanciarse de alguien; caerse (el pelo o un diente)`,
    tipo: `intransitivo`, parte: `out`, base: `fall`, tema: `relaciones`, idiomatico: true,
    nivel: 3, peso: 1,
    trampa: `Es cien por ciento intransitivo: para decir con quién te peleaste usa "with" y para el motivo del pleito usa "over", no "for" ni objeto directo ("fell out with his partner over money", nunca "fell out his partner").`,
    ejemplos: [
      { en: `The two cousins fell out over their grandfather's house and did not speak at family dinners for years.`,
        es: `Los dos primos se pelearon por la casa de su abuelo y dejaron de hablarse en las cenas familiares durante años.`,
        nota: `"over" introduce el tema de disputa mucho mejor que "about" cuando hay intereses o dinero de por medio. Como sustantivo existe "a falling-out".` },
      { en: `I refuse to fall out with a lifelong friend just because we voted differently in the local election.`,
        es: `Me niego a distanciarme de un amigo de toda la vida solo porque votamos distinto en la elección local.`,
        nota: `"fall out with someone" implica no solo discutir un rato, sino quedar resentidos o romper la cercanía que tenían.` }
    ],
    practica: [
      { consigna: `Cuenta cómo dos socios o amigos cercanos terminaron distanciados por culpa de un negocio o préstamo mal manejado. Usa fall out en pasado simple.`,
        modelo: `They started a small bakery together after college, but they fell out over unpaid debts within a year.`,
        nota: `El pasado irregular "fell out" seguido de "over unpaid debts" sintetiza tanto el pleito como la ruptura del vínculo.` },
      { consigna: `Explica por qué prefieres aclarar rápido los malentendidos con tus hermanos o roomies antes de que escalen. Usa fall out with.`,
        modelo: `We talk about household expenses every Sunday night so we never fall out with each other over bills.`,
        nota: `"with each other" expresa reciprocidad detrás del verbo intransitivo y "over bills" señala la causa potencial.` }
    ]
  },
  {
    id: `warm-up`, pv: `warm up`, es: `calentar (antes de hacer ejercicio o tocar); entrar en calor`,
    tipo: `intransitivo`, parte: `up`, base: `warm`, tema: `salud`, idiomatico: false,
    nivel: 1, peso: 2,
    trampa: `Como verbo para estirar y preparar el cuerpo se escribe en dos palabras sin guion y sin "yourself": "always warm up first", no "warm-up yourself". El guion ("a ten-minute warm-up") se reserva exclusivamente para el sustantivo o adjetivo.`,
    ejemplos: [
      { en: `If you skip ten minutes to warm up in cold weather, you risk pulling a hamstring immediately.`,
        es: `Si te saltas diez minutos para calentar cuando hace frío, corres el riesgo de desgarrarte el muslo de inmediato.`,
        nota: `Infinitivo intransitivo "to warm up": el deportista es el sujeto y no hace falta mencionar músculos como objeto directo.` },
      { en: `The runners warmed up beside the track with light jogging and ankle rotations before the starting whistle.`,
        es: `Los corredores calentaron a un lado de la pista con trote ligero y giros de tobillo antes del silbatazo de salida.`,
        nota: `Pasado regular "warmed up" acompañado de complementos de lugar ("beside") y de modo ("with light jogging").` }
    ],
    practica: [
      { consigna: `Cuenta una ocasión en que te lastimaste jugando o entrenando por empezar frío sin preparar las articulaciones. Usa warm up en pasado negativo.`,
        modelo: `I strained my shoulder at the swimming pool on Tuesday because I did not warm up properly beforehand.`,
        nota: `"did not warm up" va seguido únicamente de adverbios ("properly", "beforehand"), confirmando su uso intransitivo.` },
      { consigna: `Explica cómo empiezas tu rutina de ejercicio o entrenamiento para subir el ritmo poco a poco. Usa warm up en presente simple.`,
        modelo: `Before lifting any weights at the gym, I always warm up on the stationary bike for eight minutes.`,
        nota: `Presente simple habitual donde "on the stationary bike" y "for eight minutes" sitúan aparato y duración sin objeto.` }
    ]
  },
  {
    id: `pass-away`, pv: `pass away`, es: `fallecer, morir (expresión respetuosa y suave)`,
    tipo: `intransitivo`, parte: `away`, base: `pass`, tema: `salud`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `Jamás lo confundas con "pass out" (desmayarse): decir "I passed away at the gym from the heat" significa literalmente que falleciste en el gimnasio. Además, nunca se usa en voz pasiva ("was passed away" no existe).`,
    ejemplos: [
      { en: `Her retired literature professor passed away peacefully in his sleep at the age of ninety-two last winter.`,
        es: `Su profesor jubilado de literatura falleció tranquilamente mientras dormía a los noventa y dos años el invierno pasado.`,
        nota: `Intransitivo en voz activa: suaviza el verbo crudo "die" en noticias familiares, esquelas o conversaciones delicadas, igual que "fallecer".` },
      { en: `When our neighbor's old golden retriever passed away, the whole street signed a card for the kids.`,
        es: `Cuando falleció el viejo golden retriever de nuestros vecinos, toda la calle firmó una tarjeta para los niños.`,
        nota: `También se emplea con mascotas muy queridas cuando se quiere mostrar empatía con la familia.` }
    ],
    practica: [
      { consigna: `Escribe un mensaje breve y respetuoso avisando a tu equipo que faltarás un día por el fallecimiento de un familiar lejano. Usa pass away.`,
        modelo: `My great-uncle passed away last night in Puebla, so I will take tomorrow off to attend the funeral.`,
        nota: `"passed away" mantiene el tono sobrio y apropiado para un correo laboral sin caer en frialdad clínica.` },
      { consigna: `Cuenta un recuerdo bonito sobre una persona mayor de tu familia o comunidad que falleció hace años. Usa pass away en pasado simple.`,
        modelo: `Although my grandmother passed away ten years ago, we still cook her cinnamon rice recipe every December.`,
        nota: `La cláusula concesiva con "Although" cierra limpiamente tras la expresión temporal "ten years ago", sin objeto alguno.` }
    ]
  },
  {
    id: `flare-up`, pv: `flare up`, es: `rebrotar, empeorar de golpe (un dolor crónico, alergia o lesión)`,
    tipo: `intransitivo`, parte: `up`, base: `flare`, tema: `salud`, idiomatico: true,
    nivel: 3, peso: 1,
    trampa: `El sujeto gramatical tiene que ser el padecimiento o la parte afectada, nunca la persona: no digas "I flared up with gastritis" ni "stress flared up my back"; lo natural es "my gastritis flared up".`,
    ejemplos: [
      { en: `My lower back pain flares up whenever I spend eight hours sitting on a folding chair.`,
        es: `Mi dolor de espalda baja rebrota cada vez que paso ocho horas sentado en una silla plegable.`,
        nota: `Presente simple con "whenever" para describir un desencadenante médico recurrente. El síntoma ("My lower back pain") actúa como sujeto.` },
      { en: `His childhood asthma had stayed quiet for years, yet it flared up badly during the dusty dry season.`,
        es: `Su asma de la infancia había estado tranquila durante años, pero se agravó mucho durante la temporada seca y polvosa.`,
        nota: `El contraste entre "had stayed quiet" y "flared up" ilustra el significado exacto del verbo: un brote repentino tras estar controlado.` }
    ],
    practica: [
      { consigna: `Explícale a un médico en qué épocas o situaciones vuelve a aparecerte una alergia, dermatitis o molestia antigua. Usa flare up en presente simple.`,
        modelo: `The skin rash on my wrists flares up every spring as soon as the jacaranda trees start blooming.`,
        nota: `"The skin rash on my wrists" es el sujeto intransitivo completo, seguido de cuándo ocurre el brote.` },
      { consigna: `Cuenta cómo una lesión vieja o gastritis volvió a darte lata justo en una semana de mucho estrés. Usa flare up en pasado simple.`,
        modelo: `My gastritis flared up during final exam week because I drank four cups of black coffee daily.`,
        nota: `Pasado regular "flared up" sin objeto directo, enlazando el factor detonante mediante "because".` }
    ]
  },
  {
    id: `log-in`, pv: `log in`, es: `iniciar sesión, ingresar con usuario y contraseña`,
    tipo: `intransitivo`, parte: `in`, base: `log`, tema: `tele`, idiomatico: false,
    nivel: 1, peso: 3,
    trampa: `No confundas el verbo de dos palabras con el sustantivo o adjetivo junto "login" ("enter your login details", pero "please log in first"). Como es intransitivo, jamás lleva objeto directo detrás: "log in the app" es incorrecto.`,
    ejemplos: [
      { en: `Once you verify your email address, click the top button and log in with your temporary password.`,
        es: `Una vez que verifiques tu dirección de correo, haz clic en el botón superior e inicia sesión con tu contraseña temporal.`,
        nota: `Imperativo técnico limpio: después de "log in" aparece un complemento instrumental con "with", no el nombre de la plataforma.` },
      { en: `I tried to log in three times from my tablet, and the system locked my account for an hour.`,
        es: `Intenté iniciar sesión tres veces desde mi tableta, y el sistema bloqueó mi cuenta durante una hora.`,
        nota: `Cuando el contexto ya deja claro de qué servicio hablas, el intransitivo "log in" es mucho más natural que repetir el sitio.` }
    ],
    practica: [
      { consigna: `Dale una instrucción rápida a un compañero nuevo sobre qué debe hacer la primera vez que entra a su computadora del trabajo. Usa log in.`,
        modelo: `Turn on the workstation, log in using your employee number, and change the default password right away.`,
        nota: `El gerundio "using your employee number" explica el método de acceso sin añadir ningún objeto directo a "log in".` },
      { consigna: `Reporta al área de soporte que la página te regresa a la pantalla inicial cada vez que intentas entrar. Usa log in en presente simple.`,
        modelo: `Every time I log in from Firefox, the screen flashes white and sends me back to the homepage.`,
        nota: `En reportes de errores técnicos, el presente simple ("Every time I log in...") describe un fallo reproducible paso a paso.` }
    ]
  },
  {
    id: `cut-out`, pv: `cut out`, es: `entrecortarse o irse de golpe (el audio, la señal o un motor)`,
    tipo: `intransitivo`, parte: `out`, base: `cut`, tema: `tele`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `Para decir "se te está cortando la voz" en una videollamada, el sujeto es la voz o el audio en voz activa, nunca en pasiva ni con "cut" solo: di "your audio is cutting out", no "your audio is being cut".`,
    ejemplos: [
      { en: `Your microphone keeps cutting out whenever you lean back, so could you repeat the last budget number?`,
        es: `Tu micrófono se sigue entrecortando cada vez que te haces para atrás, ¿podrías repetir la última cifra del presupuesto?`,
        nota: `"keeps + verbo en -ing" ("keeps cutting out") expresa una falla repetitiva y molesta que ocurre durante la llamada.` },
      { en: `The radio signal cut out completely as we drove into the canyon, leaving us in total silence.`,
        es: `La señal del radio se fue por completo cuando entramos manejando al cañón, dejándonos en silencio total.`,
        nota: `Pasado irregular invariable "cut out" (no "cutted out"). El sujeto es la señal que desaparece de forma abrupta.` }
    ],
    practica: [
      { consigna: `Avísale a un colega en una reunión por Zoom o Teams que no se escuchó el final de su frase por fallas de red. Usa cut out.`,
        modelo: `Sorry to interrupt, but your voice cut out for five seconds right when you mentioned the deadline.`,
        nota: `"your voice cut out" suena cortés y neutro porque atribuye el fallo a la conexión y no a la persona.` },
      { consigna: `Cuenta qué problema tenían unos audífonos inalámbricos viejos que te obligó por fin a cambiarlos. Usa cut out en pasado o con kept.`,
        modelo: `My left wireless earbud kept cutting out during phone calls, so I switched back to wired headphones.`,
        nota: `Con "kept cutting out" en pasado retratas un fallo intermitente crónico que justifica la decisión tras "so".` }
    ]
  },
  {
    id: `act-up`, pv: `act up`, es: `fallar a ratos, ponerse rebelde (un aparato, programa o lesión); portarse mal`,
    tipo: `intransitivo`, parte: `up`, base: `act`, tema: `tele`, idiomatico: true,
    nivel: 3, peso: 1,
    trampa: `No tiene nada que ver con "actuar en teatro": significa que una máquina o aplicación funciona de forma caprichosa sin haberse descompuesto del todo (a diferencia de "break down"). Es intransitivo: "my phone is acting up", sin objeto.`,
    ejemplos: [
      { en: `My laptop trackpad has been acting up all week, clicking random menus whenever the room gets warm.`,
        es: `El panel táctil de mi laptop ha estado fallando a ratos toda la semana, abriendo menús al azar cuando sube el calor.`,
        nota: `El presente perfecto continuo ("has been acting up") es el tiempo estrella de este verbo porque describe fallos intermitentes recientes.` },
      { en: `The office printer always acts up five minutes before an urgent meeting, almost as if it smelled panic.`,
        es: `La impresora de la oficina siempre se pone rebelde cinco minutos antes de una junta urgente, casi como si oliera el pánico.`,
        nota: `Personifica ligeramente al aparato: no está roto del todo, sino comportándose de manera errática en el peor momento.` }
    ],
    practica: [
      { consigna: `Explícale a un técnico de celulares qué falla rara e intermitente empezó a hacer tu teléfono después de una actualización. Usa act up.`,
        modelo: `My phone camera started acting up right after the last software update, freezing every third or fourth photo.`,
        nota: `"started acting up" marca el origen del comportamiento irregular, y el participio "freezing" detalla el síntoma concreto.` },
      { consigna: `Justifica por qué te conectaste dos minutos tarde a una llamada diciendo que tu módem estuvo dando lata esta mañana. Usa act up en presente continuo o pasado continuo.`,
        modelo: `Apologies for joining two minutes late; our home router was acting up again and needed a full restart.`,
        nota: `Pasado continuo "was acting up" para explicar el contratiempo técnico previo que retrasó tu conexión.` }
    ]
  },

  /* ---------- de tres palabras (10) ---------- */
  {
    id: `get-away-with`, pv: `get away with`, es: `salirse con la suya en algo, librarse del castigo por`,
    tipo: `tres`, parte: `with`, base: `get`, tema: `trabajo`, idiomatico: true,
    nivel: 3, peso: 3,
    trampa: `No olvides ninguna de las dos partículas ni uses infinitivo después de "with": decir "he got away without paying" cambia el verbo, y "got away with arrive late" es incorrecto; tras "with" va sustantivo, pronombre o verbo en -ing ("arriving late").`,
    ejemplos: [
      { en: `He thought he could get away with copying half the market report until the client recognized a paragraph.`,
        es: `Creyó que podía salirse con la suya copiando la mitad del reporte de mercado hasta que el cliente reconoció un párrafo.`,
        nota: `Después de la preposición final "with" va el gerundio "copying". El bloque de tres palabras jamás admite separación intermedia.` },
      { en: `Some contractors pad their invoices for years, and lax accounting departments let them get away with it.`,
        es: `Algunos contratistas inflan sus facturas durante años, y los departamentos contables descuidados dejan que se salgan con la suya.`,
        nota: `Con pronombre, "it" se coloca siempre al final de toda la secuencia ("get away with it") remitiendo a la falta mencionada antes.` }
    ],
    practica: [
      { consigna: `Comenta en tono crítico cómo alguien en una oficina siempre evita las tareas pesadas sin que nadie le llame la atención. Usa get away with + -ing.`,
        modelo: `Somehow Martin always gets away with skipping the Monday status meeting while everyone else has to attend.`,
        nota: `"gets away with skipping" une la tercera persona singular con el gerundio obligatorio detrás de "with".` },
      { consigna: `Explica por qué una auditoría o regla nueva impedirá que se repita un abuso laboral o financiero. Usa get away with it.`,
        modelo: `Now that expense receipts require digital verification, nobody can submit fake taxi charges and get away with it.`,
        nota: `Cerrar la oración con "get away with it" evita repetir el sustantivo "fake taxi charges" y suena cien por ciento idiomático.` }
    ]
  },
  {
    id: `follow-up-on`, pv: `follow up on`, es: `dar seguimiento a (un correo, un pendiente o una solicitud)`,
    tipo: `tres`, parte: `on`, base: `follow`, tema: `trabajo`, idiomatico: true,
    nivel: 2, peso: 3,
    trampa: `En México decimos "dar seguimiento a un correo", lo que provoca dos calcos muy comunes: "give follow-up to an email" o "follow up the email" sin preposición. En inglés natural usa el verbo directo con "on": "follow up on the email".`,
    ejemplos: [
      { en: `I am writing to follow up on the software proposal we sent your team last Tuesday afternoon.`,
        es: `Le escribo para dar seguimiento a la propuesta de software que enviamos a su equipo el martes pasado por la tarde.`,
        nota: `Es una de las aperturas de correo profesional más útiles del inglés. Todo el objeto ("the software proposal...") va detrás de "on".` },
      { en: `She takes notes during every client call, and she actually follows up on every single promise afterward.`,
        es: `Toma notas durante cada llamada con clientes, y de verdad le da seguimiento después a cada promesa que hace.`,
        nota: `"actually" resalta que no se queda en apuntes: ejecuta el seguimiento. Como sustantivo con guion sí existe "a quick follow-up".` }
    ],
    practica: [
      { consigna: `Redacta la primera frase de un correo cortés para preguntar si ya revisaron una cotización o documento que mandaste la semana pasada. Usa follow up on.`,
        modelo: `Just wanted to follow up on my reimbursement request from last Thursday in case you need extra receipts.`,
        nota: `Omitir "I" al inicio ("Just wanted to follow up on...") es un registro cordial y muy habitual en mensajes internos de oficina.` },
      { consigna: `Pídele a alguien de tu equipo que revise qué pasó con un reclamo pendiente de un proveedor. Usa follow up on con it al final.`,
        modelo: `We have not heard from the printing vendor since Monday, so could you follow up on it today?`,
        nota: `"it" cierra el verbo de tres palabras sin poderse meter en ningún hueco intermedio.` }
    ]
  },
  {
    id: `check-out-of`, pv: `check out of`, es: `entregar la habitación y registrar la salida de (un hotel o clínica)`,
    tipo: `tres`, parte: `of`, base: `check`, tema: `viajes`, idiomatico: false,
    nivel: 2, peso: 1,
    trampa: `Nunca omitas "of" si mencionas el hotel: "we checked out the hotel" significa que fuiste a mirar o inspeccionar qué tal estaba el hotel, mientras que entregar la llave y salir es obligatoriamente "we checked out of the hotel".`,
    ejemplos: [
      { en: `We had to check out of the cabin before eleven, or the host would charge an extra night.`,
        es: `Tuvimos que entregar la cabaña antes de las once, o el anfitrión nos cobraría una noche adicional.`,
        nota: `La preposición final "of" enlaza el alojamiento que abandonas. Si no mencionas el lugar, basta con el intransitivo de dos palabras "check out".` },
      { en: `After checking out of the downtown hotel, they stored their suitcases at reception and visited two museums.`,
        es: `Después de hacer el check-out del hotel del centro, guardaron sus maletas en recepción y visitaron dos museos.`,
        nota: `"After + gerundio" ("checking out of") compacta la secuencia temporal cuando las dos acciones comparten el mismo sujeto.` }
    ],
    practica: [
      { consigna: `Cuenta una mañana de viaje apurada en la que casi no logras empacar a tiempo para entregar el cuarto del hotel. Usa check out of en pasado simple.`,
        modelo: `We overslept after the wedding and barely checked out of the hotel five minutes before the noon deadline.`,
        nota: `"barely checked out of the hotel" mantiene intacto el bloque de tres palabras antes del lugar y la marca horaria.` },
      { consigna: `Pregunta en recepción si es posible salir un par de horas más tarde sin cargo adicional. Usa check out of con it o el nombre del cuarto.`,
        modelo: `Our flight was delayed until tonight, so could we check out of our room at two instead of eleven?`,
        nota: `"check out of our room" evita cualquier ambigüedad con el sentido coloquial de "revisar un cuarto".` }
    ]
  },
  {
    id: `watch-out-for`, pv: `watch out for`, es: `tener cuidado con, estar muy atento a (un peligro o imprevisto)`,
    tipo: `tres`, parte: `for`, base: `watch`, tema: `viajes`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `En español decimos "cuidado con los topes", por lo que muchos traducen literalmente "watch out with the speed bumps": eso es incorrecto. Sola, la alerta es "Watch out!", pero en cuanto nombras el peligro la tercera palabra fija es "for".`,
    ejemplos: [
      { en: `Watch out for unmarked speed bumps when you enter small highway towns after dark in rental cars.`,
        es: `Ten mucho cuidado con los topes sin pintar cuando entres de noche a pueblos pequeños de carretera en coche rentado.`,
        nota: `Imperativo de advertencia práctica muy común al dar consejos de ruta. Todo el riesgo concreto va detrás de "for".` },
      { en: `Tourists taking photos near the cathedral steps should watch out for pickpockets working in crowded tram stops.`,
        es: `Los turistas que toman fotos cerca de las escaleras de la catedral deberían cuidarse de los carteristas en paradas llenas.`,
        nota: `Con "should", deja de ser un grito de emergencia inmediata y pasa a ser una recomendación preventiva de viaje.` }
    ],
    practica: [
      { consigna: `Adviértele a un amigo que va a manejar o andar en bici por tu rumbo sobre un peligro específico de la calle. Usa watch out for en imperativo.`,
        modelo: `If you ride your bicycle down Reforma during the rain, watch out for slippery metal drainage grates.`,
        nota: `El condicional con "If" sitúa el trayecto y el imperativo "watch out for" introduce directamente el obstáculo vial.` },
      { consigna: `Da un consejo útil sobre cargos ocultos al comprar boletos de avión baratos en internet. Usa watch out for.`,
        modelo: `Budget airlines advertise cheap fares, but you have to watch out for extra carry-on fees at checkout.`,
        nota: `También funciona para trampas o letras chiquitas ("extra fees"), no únicamente para peligros físicos.` }
    ]
  },
  {
    id: `stock-up-on`, pv: `stock up on`, es: `abastecerse de, comprar reservas de algo para tener en casa`,
    tipo: `tres`, parte: `on`, base: `stock`, tema: `casa`, idiomatico: true,
    nivel: 2, peso: 1,
    trampa: `Por pensar en "abastecerse de agua" es tentador decir "stock up of water" o "stock up with": en inglés estándar la preposición que introduce lo comprado en cantidad es "on" ("stock up on water"), y nunca se separa.`,
    ejemplos: [
      { en: `Coastal families always stock up on drinking water, canned beans, and batteries before hurricane season peaks in September.`,
        es: `Las familias de la costa siempre se abastecen de agua potable, frijoles enlatados y pilas antes de que arrecie la temporada de huracanes en septiembre.`,
        nota: `Lista de tres elementos detrás de "on". Expresa comprar más de lo habitual por previsión o para aprovechar una oferta.` },
      { en: `Olive oil was thirty percent off at the supermarket, so I stocked up on it for winter.`,
        es: `El aceite de oliva tenía treinta por ciento de descuento en el súper, así que compré reservas para el invierno.`,
        nota: `El pronombre incontable "it" (el aceite) va al final del bloque de tres palabras: "stocked up on it".` }
    ],
    practica: [
      { consigna: `Cuenta qué productos compras en cantidad cuando los encuentras en oferta para no quedarte sin ellos en la despensa. Usa stock up on.`,
        modelo: `Whenever my favorite ground coffee goes on sale, I stock up on four bags for the pantry.`,
        nota: `"stock up on four bags" muestra que detrás de "on" puede ir tanto el producto general como los envases comprados.` },
      { consigna: `Describe cómo se preparó tu casa antes de un puente largo, una tormenta o una visita familiar numerosa. Usa stock up on en pasado simple.`,
        modelo: `Before my cousins visited for the holidays, we went wholesale shopping and stocked up on paper towels and fruit.`,
        nota: `Pasado regular "stocked up on" coordinado con "went", manteniendo unidas las dos partículas "up on".` }
    ]
  },
  {
    id: `look-up-to`, pv: `look up to`, es: `admirar a alguien, respetar como modelo a seguir`,
    tipo: `tres`, parte: `to`, base: `look`, tema: `relaciones`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `No lo confundas con "look up" de dos palabras (buscar un dato en el diccionario o mirar hacia el techo): en cuanto añades "to", el objeto tiene que ser una persona o figura a quien admiras ("look up to her", nunca "look her up to").`,
    ejemplos: [
      { en: `Growing up, I always looked up to my older cousin because she paid her own way through architecture school.`,
        es: `De chico siempre admiré a mi prima mayor porque ella misma se pagó toda la carrera de arquitectura.`,
        nota: `La imagen espacial de mirar hacia arriba ("up") con dirección hacia alguien ("to") construye el sentido figurado de admiración.` },
      { en: `Young players on the neighborhood team really look up to their coach, so he chooses his words carefully.`,
        es: `Los jugadores jóvenes del equipo del barrio admiran muchísimo a su entrenador, así que él cuida muy bien sus palabras.`,
        nota: `En conversación cotidiana suena mucho más cálido y personal que el verbo latino "admire", que a veces se siente distante.` }
    ],
    practica: [
      { consigna: `Escribe sobre un maestro, familiar o jefe a quien admirabas cuando empezabas a estudiar o trabajar, y di por qué. Usa look up to en pasado o presente.`,
        modelo: `I still look up to my first editor because she corrected my drafts strictly without ever humiliating anyone.`,
        nota: `Con "still" en presente simple expresas que esa admiración se mantiene vigente años después.` },
      { consigna: `Explica cómo cambia la conducta de un hermano mayor cuando nota que los más chicos imitan todo lo que hace. Usa look up to con pronombre al final.`,
        modelo: `Once Daniel realized his younger brothers looked up to him, he stopped complaining about homework at dinner.`,
        nota: `El pronombre objeto "him" cierra el bloque fijo de tres palabras ("looked up to him").` }
    ]
  },
  {
    id: `look-down-on`, pv: `look down on`, es: `menospreciar, mirar por encima del hombro a alguien o algo`,
    tipo: `tres`, parte: `on`, base: `look`, tema: `relaciones`, idiomatico: true,
    nivel: 3, peso: 2,
    trampa: `Fíjate en la asimetría con su opuesto: "look up to" termina en "to", pero "look down on" termina en "on" (o el formal "upon"), jamás en "to": decir "look down to people" es incorrecto.`,
    ejemplos: [
      { en: `She never looked down on beginners at the studio because she remembered how clumsy her first ceramics looked.`,
        es: `Nunca menospreció a los principiantes del taller porque recordaba qué tan torpes se veían sus primeras piezas de cerámica.`,
        nota: `La metáfora espacial opuesta a "look up to": mirar hacia abajo sobre alguien ("down on") expresa superioridad o desdén.` },
      { en: `Some academics look down on popular science books, even though writing clearly for everyone is extraordinarily difficult.`,
        es: `Algunos académicos miran con desdén los libros de divulgación científica, aunque escribir claro para todo público es dificilísimo.`,
        nota: `Acepta tanto personas como oficios, gustos o géneros culturales detrás de "on", sin separarse jamás.` }
    ],
    practica: [
      { consigna: `Critica la actitud de alguien que trata con aires de superioridad a meseros o personal de servicio. Usa look down on.`,
        modelo: `I lose respect immediately for anyone who looks down on restaurant staff or speaks rudely to cashiers.`,
        nota: `"anyone who looks down on" concuerda en tercera persona singular y enlaza directamente al grupo menospreciado.` },
      { consigna: `Cuenta algo que antes desdeñabas por prejuicio (un género musical, un pasatiempo) y que ahora disfrutas. Usa look down on en pasado o con used to.`,
        modelo: `I used to look down on audiobooks during college, yet now they save my sanity in city traffic.`,
        nota: `"used to look down on" sitúa el prejuicio superado en el pasado, contrastándolo con "yet now".` }
    ]
  },
  {
    id: `feel-up-to`, pv: `feel up to`, es: `sentirse con fuerzas o ánimo suficiente para hacer algo`,
    tipo: `tres`, parte: `to`, base: `feel`, tema: `salud`, idiomatico: true,
    nivel: 3, peso: 1,
    trampa: `La trampa de examen más clásica de nivel B2: aquí "to" es preposición, no infinitivo, así que el verbo siguiente va obligatoriamente en -ing: "I don't feel up to driving", jamás "feel up to drive". Casi siempre aparece en negativas o preguntas.`,
    ejemplos: [
      { en: `She is recovering well from the flu, though she still does not feel up to cooking a big dinner.`,
        es: `Se está recuperando bien de la gripe, aunque todavía no se siente con fuerzas para cocinar una cena grande.`,
        nota: `Observa "feel up to cooking" con gerundio. Expresa falta de energía física o emocional, no falta de ganas por capricho.` },
      { en: `Do you feel up to a short walk around the block, or would you rather rest until evening?`,
        es: `¿Te sientes con ánimo para dar una caminata corta a la manzana, o prefieres descansar hasta la tarde?`,
        nota: `También acepta un sustantivo directo detrás de "to" ("a short walk"), ideal para preguntarle con tacto a un convaleciente.` }
    ],
    practica: [
      { consigna: `Declina amablemente una invitación a cenar diciendo que apenas saliste de un resfriado o migraña y aún no tienes energía para salir. Usa feel up to + -ing.`,
        modelo: `Thanks for inviting me tonight, but my headache just faded and I do not feel up to going out.`,
        nota: `El gerundio compuesto "going out" funciona como objeto de la preposición "to" dentro de "feel up to".` },
      { consigna: `Pregúntale a un familiar que tuvo una semana agotadora en el hospital o trabajo si tiene ánimos de recibir visitas mañana. Usa feel up to.`,
        modelo: `Let me know tomorrow morning whether you feel up to having company or prefer a quiet Sunday alone.`,
        nota: `"having company" tras "feel up to" mantiene la regla del gerundio y da salida cortés con "or prefer".` }
    ]
  },
  {
    id: `sign-up-for`, pv: `sign up for`, es: `inscribirse en, registrarse en (un curso, servicio digital o boletín)`,
    tipo: `tres`, parte: `for`, base: `sign`, tema: `tele`, idiomatico: true,
    nivel: 1, peso: 3,
    trampa: `En español decimos "inscribirse a un curso" o "registrarse en una página", por lo que muchos escriben "sign up in a course" o "sign up to the trial": cuando nombras el servicio o taller al que te apuntas, usa "sign up for".`,
    ejemplos: [
      { en: `I signed up for a seven-day free trial in March and forgot to cancel before the automatic charge.`,
        es: `Me registré en una prueba gratuita de siete días en marzo y olvidé cancelar antes del cobro automático.`,
        nota: `Escena universal de suscripciones digitales: "signed up for" introduce el plan o servicio contratado sin admitir separación.` },
      { en: `Over forty employees have already signed up for the online cybersecurity workshop scheduled for next Wednesday morning.`,
        es: `Más de cuarenta empleados ya se inscribieron en el taller en línea de ciberseguridad programado para el próximo miércoles por la mañana.`,
        nota: `Presente perfecto con "already" para destacar el conteo acumulado de inscritos antes de que ocurra el evento.` }
    ],
    practica: [
      { consigna: `Explica por qué tu bandeja de correo está llena de publicidad después de pedir un cupón de descuento en una tienda en línea. Usa sign up for en pasado simple.`,
        modelo: `I accidentally signed up for their daily promotional newsletter just to get ten percent off one pair of shoes.`,
        nota: `Todo el sintagma largo ("their daily promotional newsletter") va detrás de "for", sin mover ninguna partícula.` },
      { consigna: `Recomiéndale a un amigo registrarse en una plataforma o curso gratuito en internet antes de que cierren lugares. Usa sign up for con it al final.`,
        modelo: `The university opened a free Python course online, and you should sign up for it before registration closes.`,
        nota: `El pronombre "it" remite al curso y queda fijo después de "for" ("sign up for it").` }
    ]
  },
  {
    id: `log-out-of`, pv: `log out of`, es: `cerrar sesión en (una cuenta, aplicación o computadora compartida)`,
    tipo: `tres`, parte: `of`, base: `log`, tema: `tele`, idiomatico: false,
    nivel: 2, peso: 2,
    trampa: `Si no mencionas la cuenta, usa dos palabras ("remember to log out"); pero en cuanto nombras de dónde cierras sesión, necesitas "of": decir "log out your email" o "log out from your email" suena a traducción directa; lo idiomático es "log out of your email".`,
    ejemplos: [
      { en: `Always log out of your cloud drive after printing documents at a copy shop or university computer lab.`,
        es: `Cierra siempre sesión en tu almacenamiento en la nube después de imprimir documentos en una papelería o laboratorio universitario.`,
        nota: `Es la pareja exacta de salida de "log into". La preposición "of" marca la separación respecto a la cuenta activa.` },
      { en: `He forgot to log out of his streaming profile at the Airbnb, and strangers changed all his recommendations.`,
        es: `Olvidó cerrar sesión en su perfil de streaming en el Airbnb, y unos desconocidos cambiaron todas sus recomendaciones.`,
        nota: `Después de "forgot to" va el bloque de tres palabras seguido de la cuenta ("his streaming profile") y el lugar con "at".` }
    ],
    practica: [
      { consigna: `Cuenta un pequeño susto o descuido cuando dejaste abierta tu sesión de correo o redes en una computadora ajena. Usa log out of.`,
        modelo: `I borrowed my cousin's tablet to check a ticket and completely forgot to log out of my account.`,
        nota: `"forgot to log out of my account" ilustra el contraste con "forgot logging out" (aquí olvidaste realizar la acción pendiente).` },
      { consigna: `Dale una instrucción de seguridad a alguien cuando la aplicación falla y necesita reiniciar su acceso desde cero. Usa log out of con it al final.`,
        modelo: `If the messaging app stops syncing your chats, log out of it completely and enter your credentials again.`,
        nota: `Imperativo técnico donde el pronombre "it" va obligatoriamente detrás de "of" antes del adverbio "completely".` }
    ]
  }
]);
