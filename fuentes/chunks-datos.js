/* chunks conversacionales — dataset para la nube de fluidez oral (B2-C1).
   60 entradas: 15 apertura, 15 conector, 15 atenuador, 15 formula. */

window.CHUNKS = (window.CHUNKS || []).concat([
  /* ==================== APERTURA (15) ==================== */
  {
    id: `to-be-honest`,
    chunk: `to be honest`,
    es: `para ser sincero; la verdad es que`,
    tipo: `apertura`,
    funcion: `opinion`,
    registro: `neutro`,
    tema: `social`,
    nivel: 2,
    peso: 3,
    trampa: `Nunca digas “for to be honest” ni “being honest” al abrir una frase: suena a traducción literal del español. Tampoco abuses de él en cada oración o parecerá que el resto del tiempo mientes.`,
    ejemplos: [
      {
        en: `To be honest, I didn't expect the party to be that fun, and I ended up staying until two.`,
        es: `La verdad es que no esperaba que la fiesta estuviera tan buena, y acabé quedándome hasta las dos.`,
        nota: `Abre la frase para suavizar una confesión personal que contradice lo que cualquiera habría supuesto antes de ir.`
      },
      {
        en: `Everyone raves about that new taco place, but to be honest, I still prefer the stand on the corner.`,
        es: `Todo el mundo habla maravillas de esa taquería nueva, pero para ser sincero, sigo prefiriendo el puesto de la esquina.`,
        nota: `Colocado tras “but”, amortigua el golpe de llevarle la contraria al gusto general sin sonar arrogante.`
      }
    ],
    practica: [
      {
        consigna: `Un amigo te pregunta qué te pareció una actualización de software o una película muy famosa que a ti no te convenció. Dale tu opinión sincera con to be honest.`,
        modelo: `To be honest, I liked the old version of the app much better because everything loaded faster.`,
        nota: `Al ir al inicio seguido de coma, marca una pausa breve que te da medio segundo para armar el argumento.`
      },
      {
        consigna: `Cuenta un plan social al que dijiste que sí por compromiso aunque tenías ganas de otra cosa. Integra to be honest a mitad de la oración.`,
        modelo: `I went along with their weekend plan, though to be honest I just wanted to stay home and sleep.`,
        nota: `Después de “though” funciona como paréntesis conversacional para revelar lo que pensabas por dentro.`
      }
    ]
  },
  {
    id: `the-thing-is`,
    chunk: `the thing is`,
    es: `el detalle es que; lo que pasa es que`,
    tipo: `apertura`,
    funcion: `aclaracion`,
    registro: `informal`,
    tema: `diario`,
    nivel: 2,
    peso: 3,
    trampa: `Es el antídoto directo contra el calco “is that...” cuando en México decimos “es que no pude”. En inglés jamás puedes abrir con “is that”; necesitas sujeto, y the thing is te salva con total naturalidad.`,
    ejemplos: [
      {
        en: `I'd love to lend you the car tomorrow, but the thing is my brother already asked for it.`,
        es: `Me encantaría prestarte el coche mañana, pero es que mi hermano ya me lo pidió.`,
        nota: `Introduce el obstáculo real justo después de mostrar buena disposición, evitando que la negativa suene seca.`
      },
      {
        en: `The thing is, nobody told us the building turned off the water at ten on Sundays.`,
        es: `Lo que pasa es que nadie nos avisó que en el edificio cortaban el agua a las diez los domingos.`,
        nota: `Al principio del turno anuncia que viene la explicación clave del problema sin necesidad de decir “because”.`
      }
    ],
    practica: [
      {
        consigna: `Rechaza con amabilidad una invitación a cenar hoy en la noche explicando el compromiso previo que te lo impide. Usa the thing is en vez de un “because” directo.`,
        modelo: `I would love to join you for dinner tonight, but the thing is I already promised to help my sister.`,
        nota: `En inglés hablado se omite casi siempre el “that” después de “is”, lo que acelera el ritmo de la excusa.`
      },
      {
        consigna: `Explica el inconveniente oculto de un lugar que en fotos se veía perfecto. Usa the thing is para introducir el defecto real.`,
        modelo: `The hotel looks great in the photos, yet the thing is nobody mentions the construction noise next door.`,
        nota: `Sirve para destapar el dato incómodo que cambia por completo la evaluación anterior.`
      }
    ]
  },
  {
    id: `as-far-as-i-know`,
    chunk: `as far as I know`,
    es: `hasta donde sé; que yo sepa`,
    tipo: `apertura`,
    funcion: `opinion`,
    registro: `neutro`,
    tema: `trabajo`,
    nivel: 2,
    peso: 3,
    trampa: `Evita el calco “until where I know” o “for what I know”, que delatan traducción palabra por palabra. Úsalo para dar información útil sin comprometerte al cien por ciento si algo cambió a última hora.`,
    ejemplos: [
      {
        en: `As far as I know, the client hasn't signed the contract yet, so don't order the materials.`,
        es: `Hasta donde sé, el cliente todavía no firma el contrato, así que no pidas los materiales.`,
        nota: `Protege al hablante en un entorno laboral: informa el estado actual pero deja margen por si hubo novedades recientes.`
      },
      {
        en: `The meeting is still in room B, at least as far as I know, unless Carla moved it.`,
        es: `La junta sigue siendo en la sala B, al menos que yo sepa, a no ser que Carla la haya movido.`,
        nota: `Precedido de “at least” al medio de la frase, rebaja la certeza de un dato práctico de oficina.`
      }
    ],
    practica: [
      {
        consigna: `Un compañero te pregunta si se recorrió la fecha de entrega del viernes. Respóndele con cautela usando as far as I know al inicio.`,
        modelo: `As far as I know, the Friday deadline still stands because nobody from management has sent an update.`,
        nota: `Dejas clara tu fuente implícita (la falta de avisos oficiales) sin asegurar algo que no depende de ti.`
      },
      {
        consigna: `Di dónde trabaja actualmente una excompañera con la que no hablas desde el mes pasado. Cierra o matiza la idea con as far as I know.`,
        modelo: `She is still working at the Guadalajara office, at least as far as I know from last month.`,
        nota: `Combinarlo con una referencia temporal acota con precisión hasta cuándo llega tu información.`
      }
    ]
  },
  {
    id: `come-to-think-of-it`,
    chunk: `come to think of it`,
    es: `ahora que lo pienso; pensándolo bien`,
    tipo: `apertura`,
    funcion: `tiempo`,
    registro: `informal`,
    tema: `diario`,
    nivel: 3,
    peso: 2,
    trampa: `Solo funciona cuando un recuerdo o conclusión te cae de golpe mientras estás hablando. No lo uses para presentar un argumento que ya traías preparado en una presentación formal.`,
    ejemplos: [
      {
        en: `I haven't seen Leo all week; come to think of it, he didn't reply to Monday's group message either.`,
        es: `No he visto a Leo en toda la semana; ahora que lo pienso, tampoco contestó el mensaje del grupo el lunes.`,
        nota: `Captura en tiempo real el instante en que el hablante conecta dos pistas sueltas mientras conversa.`
      },
      {
        en: `Come to think of it, did anyone actually lock the back door before we got in the taxi?`,
        es: `Ahora que lo pienso, ¿alguien sí cerró con llave la puerta de atrás antes de subirnos al taxi?`,
        nota: `Justifica una pregunta repentina que parece salir de la nada pero nace de una duda recién activada.`
      }
    ],
    practica: [
      {
        consigna: `Estás platicando de un viaje próximo y de pronto caes en la cuenta de que nunca te llegó un correo importante. Exprésalo con come to think of it.`,
        modelo: `Come to think of it, I never got a confirmation email after booking the train tickets yesterday.`,
        nota: `Transmite espontaneidad pura: el oyente entiende que acabas de notar el descuido en ese preciso segundo.`
      },
      {
        consigna: `Cuenta cómo culparon al aparato equivocado de una falla en casa hasta que recordaste cuándo empezó todo. Usa come to think of it.`,
        modelo: `We blamed the router all week, though come to think of it the problem started right after the storm.`,
        nota: `Marca el giro mental donde descartas la primera teoría al recuperar un detalle que habías pasado por alto.`
      }
    ]
  },
  {
    id: `speaking-of-which`,
    chunk: `speaking of which`,
    es: `hablando de eso; a propósito`,
    tipo: `apertura`,
    funcion: `aclaracion`,
    registro: `neutro`,
    tema: `social`,
    nivel: 3,
    peso: 3,
    trampa: `No lleva sustantivo detrás: “which” ya retoma lo recién mencionado. Si quieres nombrar el tema explícitamente, cambia a “speaking of...” (por ejemplo, “speaking of flights”), nunca “speaking of which flights”.`,
    ejemplos: [
      {
        en: `I just paid the electricity bill, and speaking of which, did you transfer your half of the rent?`,
        es: `Acabo de pagar el recibo de la luz y, hablando de eso, ¿ya transferiste tu mitad de la renta?`,
        nota: `Aprovecha el tema de pagos domésticos como puente natural para cobrar sin que suene a reclamo brusco.`
      },
      {
        en: `She mentioned her trip to Oaxaca. Speaking of which, I still have that mezcal bottle she brought us.`,
        es: `Mencionó su viaje a Oaxaca. A propósito, todavía tengo aquella botella de mezcal que nos trajo.`,
        nota: `Permite desviar ligeramente la charla hacia un recuerdo conectado sin romper el hilo de quien hablaba.`
      }
    ],
    practica: [
      {
        consigna: `Acabas de contar que renovaste tu pasaporte y aprovechas para preguntarle a tu amiga por su vuelo. Enlaza las dos ideas con speaking of which.`,
        modelo: `I finally renewed my passport this morning, and speaking of which, have you booked your flight to Madrid yet?`,
        nota: `Une una noticia propia con una pregunta al interlocutor usando el campo semántico de viajes como bisagra.`
      },
      {
        consigna: `En una plática sobre conciertos te acuerdas de una deuda pendiente con tu amigo. Usa speaking of which para sacar el tema con tacto.`,
        modelo: `We spent half an hour talking about concerts, and speaking of which, I still owe you money for those tickets.`,
        nota: `Hace que sacar un asunto práctico de dinero se sienta orgánico dentro de la conversación social.`
      }
    ]
  },
  {
    id: `now-that-you-mention-it`,
    chunk: `now that you mention it`,
    es: `ahora que lo mencionas`,
    tipo: `apertura`,
    funcion: `opinion`,
    registro: `neutro`,
    tema: `social`,
    nivel: 2,
    peso: 2,
    trampa: `Exige que la otra persona acabe de tocar ese punto; no lo uses para abrir un tema tú solo (para eso sirve “come to think of it”). Cuidado con omitir “it”: en inglés mention es transitivo y necesita objeto.`,
    ejemplos: [
      {
        en: `Now that you mention it, Sofia did look pretty tired during lunch, though she didn't complain once.`,
        es: `Ahora que lo mencionas, Sofía sí se veía bastante cansada en la comida, aunque no se quejó ni una vez.`,
        nota: `Valida la observación del interlocutor y suma evidencia que tú habías registrado sin darle importancia.`
      },
      {
        en: `I hadn't noticed the echo in here, but now that you mention it, it's impossible to ignore.`,
        es: `No había notado el eco aquí adentro, pero ahora que lo mencionas, es imposible ignorarlo.`,
        nota: `Reconoce cómo el comentario ajeno acaba de cambiar tu percepción inmediata del entorno.`
      }
    ],
    practica: [
      {
        consigna: `Alguien comenta que el café de la oficina sabe raro hoy. Dale la razón recordando tu impresión de la mañana con now that you mention it.`,
        modelo: `Now that you mention it, the coffee did taste a little strange when I made a pot this morning.`,
        nota: `El auxiliar enfático “did taste” refuerza de maravilla este chunk porque confirma retroactivamente la sospecha del otro.`
      },
      {
        consigna: `Un exroomie te recuerda el depósito del departamento que rentaban y caes en la cuenta de que nunca se los devolvieron. Respóndele usando now that you mention it.`,
        modelo: `I had completely forgotten about the deposit, though now that you mention it the landlord never paid us back.`,
        nota: `Conecta tu olvido previo con el dato concreto que el comentario de tu amigo acaba de destrabar.`
      }
    ]
  },
  {
    id: `the-way-i-see-it`,
    chunk: `the way I see it`,
    es: `a mi modo de ver; como yo lo veo`,
    tipo: `apertura`,
    funcion: `opinion`,
    registro: `neutro`,
    tema: `opinion`,
    nivel: 2,
    peso: 3,
    trampa: `Sustituye al clásico error hispano “according to me”, que en inglés suena rarísimo (according to solo se usa con terceras personas o fuentes externas). Tampoco digas “in my point of view”: mezcla dos estructuras.`,
    ejemplos: [
      {
        en: `The way I see it, working from home twice a week keeps everyone happier without hurting productivity.`,
        es: `Como yo lo veo, trabajar desde casa dos veces por semana mantiene a todos más contentos sin afectar la productividad.`,
        nota: `Enmarca una postura debatible como perspectiva personal razonada, mucho más fluida que repetir “I think”.`
      },
      {
        en: `You can wait for a discount, though the way I see it, good winter boots pay for themselves fast.`,
        es: `Puedes esperar una oferta, aunque a mi modo de ver, unas buenas botas de invierno se pagan solas rapidísimo.`,
        nota: `Presenta un criterio práctico frente a la duda del otro sin imponerle qué hacer con su dinero.`
      }
    ],
    practica: [
      {
        consigna: `Defiende por qué vale la pena pagar un poco más por un vuelo directo en lugar de hacer escalas eternas. Abre tu postura con the way I see it.`,
        modelo: `The way I see it, spending a bit more on direct flights saves us an entire day of exhaustion.`,
        nota: `Plantea el argumento desde el balance costo-beneficio personal, evitando sonar dogmático.`
      },
      {
        consigna: `Propón dejar de buscar culpables en un problema de equipo y pasar a resolverlo. Integra the way I see it en la segunda mitad de tu frase.`,
        modelo: `We can keep arguing about whose fault it was, or the way I see it we can fix it together.`,
        nota: `Insertado tras “or”, inclina la balanza hacia la opción constructiva con naturalidad conversacional.`
      }
    ]
  },
  {
    id: `believe-it-or-not`,
    chunk: `believe it or not`,
    es: `aunque no lo creas`,
    tipo: `apertura`,
    funcion: `enfasis`,
    registro: `informal`,
    tema: `viajes`,
    nivel: 2,
    peso: 2,
    trampa: `No le agregues sujeto (“you believe it or not” no es idiomático). Resérvalo para hechos verídicos que rompen la expectativa normal; en contextos formales o reportes suena demasiado teatral.`,
    ejemplos: [
      {
        en: `Believe it or not, we crossed the border in ten minutes on a Friday afternoon before the holiday.`,
        es: `Aunque no lo creas, cruzamos la frontera en diez minutos un viernes en la tarde antes del puente.`,
        nota: `Prepara al oyente para un dato que contradice toda experiencia habitual con el tráfico fronterizo.`
      },
      {
        en: `The tiny hostel at the station had, believe it or not, the best breakfast of our entire trip.`,
        es: `El hostal diminuto de la estación tenía, aunque no lo creas, el mejor desayuno de todo nuestro viaje.`,
        nota: `Intercalado entre verbo y objeto crea suspenso oral justo antes de soltar el elogio inesperado.`
      }
    ],
    practica: [
      {
        consigna: `Cuenta un golpe de suerte increíble con tu equipaje perdido durante un viaje. Abre la anécdota con believe it or not.`,
        modelo: `Believe it or not, the airline found my lost backpack and delivered it to our hostel before midnight.`,
        nota: `Despierta interés inmediato en la historia porque anticipa un desenlace rarísimo con aerolíneas.`
      },
      {
        consigna: `Narra cómo lograste estacionarte a la primera en una zona imposible a hora pico. Usa believe it or not antes del resultado.`,
        modelo: `We drove straight into the city center at six, and believe it or not we found parking immediately.`,
        nota: `El contraste entre la hora pico y la suerte instantánea justifica el énfasis sin que parezca exageración vacía.`
      }
    ]
  },
  {
    id: `long-story-short`,
    chunk: `long story short`,
    es: `para no hacerte el cuento largo; en resumen`,
    tipo: `apertura`,
    funcion: `cierre`,
    registro: `informal`,
    tema: `viajes`,
    nivel: 3,
    peso: 3,
    trampa: `En conversación real se suelta así, sin “to make a” al principio. Úsalo para saltar detalles aburridos de una anécdota y aterrizar en el desenlace, nunca para cerrar una exposición académica (donde sonaría fiestero).`,
    ejemplos: [
      {
        en: `The train stalled, my phone died, and long story short, I ended up hitchhiking with two bakers.`,
        es: `El tren se paró, se murió mi celular y, para no hacerte el cuento largo, acabé pidiendo aventón con dos panaderos.`,
        nota: `Corta de tajo la cadena de calamidades para llegar directo a la escena pintoresca que vale la pena contar.`
      },
      {
        en: `Long story short, they overbooked our hotel, so they upgraded us to a suite overlooking the bay.`,
        es: `Para no hacerte el cuento largo, sobrevendieron nuestro hotel, así que nos subieron a una suite con vista a la bahía.`,
        nota: `Ahorra diez minutos de trámites en recepción y entrega de inmediato el giro afortunado de la historia.`
      }
    ],
    practica: [
      {
        consigna: `Resume una odisea de transporte en vacaciones que los hizo llegar apenas cuando terminaba la cena. Usa long story short antes del resultado.`,
        modelo: `We missed the ferry and took two local buses, so long story short we arrived right as dinner ended.`,
        nota: `Señala al oyente que no vas a aburrirlo con cada transbordo y vas directo al desenlace.`
      },
      {
        consigna: `Cuenta un interrogatorio eterno en aduanas del que saliste corriendo a tu conexión. Comprime el relato con long story short.`,
        modelo: `The customs officer asked twenty questions about my guitar, and long story short I barely made the connecting flight.`,
        nota: `Funciona como acelerador narrativo: condensa la tensión previa en un solo remate ágil.`
      }
    ]
  },
  {
    id: `by-the-way`,
    chunk: `by the way`,
    es: `por cierto; aprovechando`,
    tipo: `apertura`,
    funcion: `aclaracion`,
    registro: `neutro`,
    tema: `diario`,
    nivel: 1,
    peso: 3,
    trampa: `Sirve para meter un inciso colateral o un recado rápido, no para conectar el argumento central de lo que venías explicando. Si en WhatsApp ves “btw”, al hablar jamás digas las letras: pronuncia el chunk completo.`,
    ejemplos: [
      {
        en: `See you tomorrow at nine then. Oh, by the way, bring a sweater because the air conditioning is brutal.`,
        es: `Nos vemos mañana a las nueve entonces. Ah, por cierto, tráete un suéter porque el aire acondicionado está brutal.`,
        nota: `Añade una advertencia práctica de último segundo cuando la despedida ya estaba prácticamente cerrada.`
      },
      {
        en: `Your presentation went really well today; by the way, Marta asked if you could send her the charts.`,
        es: `Tu presentación salió muy bien hoy; por cierto, Marta preguntó si le podías mandar las gráficas.`,
        nota: `Pasa del cumplido general a un recado puntual sin necesidad de abrir una conversación nueva.`
      }
    ],
    practica: [
      {
        consigna: `Avísale a tu roomie dónde dejaste las llaves de repuesto y agrega como nota aparte que llegó un paquete suyo. Usa by the way.`,
        modelo: `I left the spare keys on the counter, and by the way your package arrived around noon today.`,
        nota: `Separa con limpieza dos avisos domésticos que no tienen relación causal entre sí.`
      },
      {
        consigna: `Agradece que te hayan prestado un cargador ayer y aprovecha para confirmar si siguen en pie para comer mañana. Incluye by the way.`,
        modelo: `Thanks again for lending me your charger yesterday; by the way, are you still free for lunch tomorrow?`,
        nota: `Suaviza el cambio de tema para que la invitación no parezca la única razón interesada de tu mensaje.`
      }
    ]
  },
  {
    id: `if-you-ask-me`,
    chunk: `if you ask me`,
    es: `si me preguntas a mí; en mi opinión`,
    tipo: `apertura`,
    funcion: `opinion`,
    registro: `informal`,
    tema: `opinion`,
    nivel: 2,
    peso: 2,
    trampa: `Curiosamente se usa muchísimo cuando nadie te preguntó nada: introduce un juicio franco, a menudo crítico. Evítalo con jefes o clientes en juntas formales porque tiene un tono confianzudo de sobremesa.`,
    ejemplos: [
      {
        en: `If you ask me, paying that much for a tiny cup of trendy coffee is completely ridiculous.`,
        es: `Si me preguntas a mí, pagar tanto por un vasito de café de moda es completamente ridículo.`,
        nota: `Anuncia sin rodeos una crítica subjetiva y coloquial, cómplice con quien escucha.`
      },
      {
        en: `The referee ruined the second half, and it wasn't even a penalty if you ask me.`,
        es: `El árbitro arruinó el segundo tiempo, y ni siquiera era penal si me preguntas a mí.`,
        nota: `Al final de la oración actúa como coletilla que reconoce que el juicio es apasionado pero personal.`
      }
    ],
    practica: [
      {
        consigna: `Quéjate con un compañero de viaje de cómo el cobro por equipaje de mano volvió lentísimo abordar los aviones. Abre con if you ask me.`,
        modelo: `If you ask me, charging extra for carry-on bags has made boarding planes ten times slower for everyone.`,
        nota: `Encaja perfecto con hipérboles conversacionales como “ten times slower” propias de una queja cotidiana.`
      },
      {
        consigna: `Opina sobre un restaurante que gastó una fortuna remodelando la entrada cuando lo que urgía mejorar era la carta. Usa if you ask me.`,
        modelo: `They spent way too much money redecorating the lobby, when if you ask me the menu needed attention first.`,
        nota: `Incrustado tras “when”, subraya el contraste entre lo que hicieron y lo que a tu juicio tenía sentido.`
      }
    ]
  },
  {
    id: `on-a-related-note`,
    chunk: `on a related note`,
    es: `en un tema relacionado; siguiendo con esa línea`,
    tipo: `apertura`,
    funcion: `aclaracion`,
    registro: `formal`,
    tema: `trabajo`,
    nivel: 3,
    peso: 2,
    trampa: `Es el hermano ejecutivo de “speaking of which” o “by the way”. En una charla de bar con amigos suena tieso, pero en juntas, entrevistas o seminarios te hace sonar impecablemente articulado.`,
    ejemplos: [
      {
        en: `Sales grew twelve percent in Monterrey. On a related note, we're opening two support positions there next month.`,
        es: `Las ventas crecieron doce por ciento en Monterrey. En un tema relacionado, abriremos dos puestos de soporte allá el mes próximo.`,
        nota: `Enlaza dos puntos de la agenda de trabajo mostrando que el segundo deriva lógicamente del contexto del primero.`
      },
      {
        en: `We've updated our privacy policy, and on a related note, mandatory security training starts this Wednesday.`,
        es: `Actualizamos nuestra política de privacidad y, siguiendo con esa línea, la capacitación obligatoria de seguridad empieza este miércoles.`,
        nota: `Mantiene cohesión profesional en un aviso oral sin recurrir a conectores acartonados de ensayo escrito.`
      }
    ],
    practica: [
      {
        consigna: `En una junta anuncias que ya cerraron el presupuesto trimestral y aprovechas para pedir los comprobantes de viaje antes del jueves. Usa on a related note.`,
        modelo: `We just finalized the quarterly budget, and on a related note we need all travel receipts submitted by Thursday.`,
        nota: `Da orden y elegancia a la transición entre el cierre contable y la petición operativa al equipo.`
      },
      {
        consigna: `Informa en tu equipo que la nueva guía de inducción ya está lista y conecta eso con la llegada de dos diseñadores el lunes. Usa on a related note.`,
        modelo: `The new onboarding guide is ready, and on a related note two junior designers will join our team Monday.`,
        nota: `Hace evidente por qué ambos anuncios importan juntos sin tener que explicarlo con frases largas.`
      }
    ]
  },
  {
    id: `as-i-understand-it`,
    chunk: `as I understand it`,
    es: `según tengo entendido; por lo que entiendo`,
    tipo: `apertura`,
    funcion: `opinion`,
    registro: `formal`,
    tema: `estudio`,
    nivel: 3,
    peso: 1,
    trampa: `Nunca olvides el pronombre “it” al final: decir solo “as I understand,” seguido de una oración suena truncado a oídos nativos. Ideal para resumir reglas o acuerdos complejos invitando a que te corrijan si falta un matiz.`,
    ejemplos: [
      {
        en: `As I understand it, the grant covers lab equipment, not travel expenses for international conferences.`,
        es: `Según tengo entendido, la beca cubre equipo de laboratorio, no gastos de viaje para congresos internacionales.`,
        nota: `Permite plantear tu interpretación de una convocatoria académica con firmeza pero abierta a verificación.`
      },
      {
        en: `The exam evaluates oral fluency first, at least as I understand it from the syllabus.`,
        es: `El examen evalúa primero la fluidez oral, al menos por lo que entiendo del temario.`,
        nota: `Respalda tu lectura citando de dónde la sacaste sin sonar pedante frente a profesores o compañeros.`
      }
    ],
    practica: [
      {
        consigna: `Explica a un compañero de clase la regla según la cual quienes aprueban el examen oral quedan exentos del ensayo final. Abre con as I understand it.`,
        modelo: `As I understand it, students who pass the oral exam do not need to submit the final written paper.`,
        nota: `Suena mucho más maduro y preciso en contextos universitarios o laborales que un simple “I think”.`
      },
      {
        consigna: `Aclara qué gastos sí cubre una beca y cuáles siguen corriendo por cuenta del estudiante usando as I understand it en la cláusula de contraste.`,
        modelo: `The scholarship covers tuition and books, although as I understand it housing expenses remain each student's own responsibility.`,
        nota: `Suaviza la mala noticia financiera dejando espacio por si existiera alguna excepción en las bases.`
      }
    ]
  },
  {
    id: `funny-you-should-ask`,
    chunk: `funny you should ask`,
    es: `qué curioso que preguntes; mira qué casualidad`,
    tipo: `apertura`,
    funcion: `enfasis`,
    registro: `informal`,
    tema: `social`,
    nivel: 3,
    peso: 1,
    trampa: `Ese “should” no significa “deberías”: expresa coincidencia sorprendente en inglés conversacional. Si lo traduces o intentas cambiarlo por “must” o “would”, destruyes la fórmula fija.`,
    ejemplos: [
      {
        en: `Funny you should ask—I actually bumped into Valeria at the pharmacy twenty minutes ago.`,
        es: `Qué curioso que preguntes: de hecho me topé con Valeria en la farmacia hace veinte minutos.`,
        nota: `Reacciona con chispa natural cuando te preguntan justo por alguien o algo que acaba de cruzarse en tu día.`
      },
      {
        en: `You want a dentist recommendation? Funny you should ask, my cousin just opened her clinic downtown.`,
        es: `¿Quieres recomendación de dentista? Mira qué casualidad, mi prima acaba de abrir su consultorio en el centro.`,
        nota: `Celebra la sincronía perfecta entre la pregunta del otro y un dato fresco que tienes en la punta de la lengua.`
      }
    ],
    practica: [
      {
        consigna: `Alguien te pregunta si conoces cierta colonia y resulta que hace diez minutos estabas viendo departamentos ahí mismo. Contesta con funny you should ask.`,
        modelo: `Funny you should ask, because I was literally looking at apartments in that exact neighborhood ten minutes ago.`,
        nota: `Te compra un arranque carismático y fluido en vez de quedarte pasmado diciendo “what a coincidence”.`
      },
      {
        consigna: `Relata que una amiga te preguntó si seguías hablando con Marco justo cuando él acababa de llamarte. Integra funny you should ask.`,
        modelo: `She asked if I still talked to Marco, and I said funny you should ask since he just called.`,
        nota: `Funciona igual de bien al reproducir diálogos reales en estilo directo suelto dentro de una anécdota.`
      }
    ]
  },
  {
    id: `first-of-all`,
    chunk: `first of all`,
    es: `antes que nada; para empezar`,
    tipo: `apertura`,
    funcion: `tiempo`,
    registro: `neutro`,
    tema: `estudio`,
    nivel: 1,
    peso: 2,
    trampa: `Evita “firstly” al hablar: suena a redacción escolar tiesa. First of all sirve tanto para ordenar pasos con claridad como para poner un límite firme cuando alguien asume algo falso.`,
    ejemplos: [
      {
        en: `First of all, let's check whether the microphone is actually recording before we rehearse the whole dialogue.`,
        es: `Antes que nada, revisemos si el micrófono de verdad está grabando antes de ensayar todo el diálogo.`,
        nota: `Establece la prioridad número uno de forma práctica y oral antes de que el grupo desperdicie esfuerzo.`
      },
      {
        en: `First of all, I never agreed to cover Saturday's shift, and second, nobody even asked me.`,
        es: `Para empezar, yo nunca acepté cubrir el turno del sábado y, en segundo lugar, nadie siquiera me preguntó.`,
        nota: `Con entonación firme al inicio de una réplica, frena en seco un malentendido y ordena tu defensa.`
      }
    ],
    practica: [
      {
        consigna: `Organiza a tu equipo de estudio diciendo qué deben acordar primero antes de repartirse las diapositivas. Abre con first of all.`,
        modelo: `First of all, we need to agree on the research topic before we start dividing the presentation slides.`,
        nota: `Da estructura inmediata a tu intervención oral sin sonar a discurso leído.`
      },
      {
        consigna: `Cuenta cómo le pusiste un alto a un compañero que leyó tus apuntes sin permiso antes de que los terminaras. Usa first of all.`,
        modelo: `I told him that first of all nobody invited him to read my notes before they were finished.`,
        nota: `Incluso en discurso indirecto conserva esa fuerza conversacional de “para empezar, aclaremos esto”.`
      }
    ]
  },
  /* ==================== CONECTOR (15) ==================== */
  {
    id: `having-said-that`,
    chunk: `having said that`,
    es: `dicho esto; aun así`,
    tipo: `conector`,
    funcion: `contraste`,
    registro: `formal`,
    tema: `trabajo`,
    nivel: 3,
    peso: 3,
    trampa: `Reemplaza a conectores de ensayo como “nevertheless” o “nonetheless”, que hablados suenan robóticos. No lo uses para contradecirte sin lógica: primero concedes un punto válido y luego introduces el matiz que pesa más.`,
    ejemplos: [
      {
        en: `The prototype is fast and intuitive. Having said that, we still haven't tested it under heavy traffic.`,
        es: `El prototipo es rápido e intuitivo. Dicho esto, todavía no lo hemos probado bajo tráfico intenso.`,
        nota: `Reconoce el mérito del equipo antes de señalar el riesgo pendiente, manteniendo un tono constructivo de junta.`
      },
      {
        en: `He's brand new to the industry; having said that, he closed two tough accounts in his first month.`,
        es: `Es completamente nuevo en el sector; aun así, cerró dos cuentas difíciles en su primer mes.`,
        nota: `Pivota desde una aparente debilidad hacia el logro real que obliga a tomarlo en serio.`
      }
    ],
    practica: [
      {
        consigna: `Evalúa a una candidata en entrevista: admite que le falta experiencia gerencial, pero destaca que su prueba técnica fue la mejor del año. Usa having said that.`,
        modelo: `The candidate lacks management experience; having said that, her technical test was the strongest we have seen all year.`,
        nota: `Poner primero la objeción y luego having said that deja resonando la cualidad positiva al final de tu turno.`
      },
      {
        consigna: `Reconoce en una reunión que los números del trimestre salieron sólidos, pero advierte que urge recortar costos de software. Enlaza con having said that.`,
        modelo: `Our third quarter numbers looked solid, although having said that we still need to cut software costs soon.`,
        nota: `Evita aguar el festejo de golpe: valida el buen resultado antes de introducir la medida de disciplina.`
      }
    ]
  },
  {
    id: `that-being-said`,
    chunk: `that being said`,
    es: `eso sí; dicho lo anterior`,
    tipo: `conector`,
    funcion: `contraste`,
    registro: `neutro`,
    tema: `opinion`,
    nivel: 3,
    peso: 3,
    trampa: `Es ligeramente más relajado y versátil que “having said that” porque no exige que hayas sido tú quien dijo lo anterior: también responde a lo que acaba de plantear otra persona. Nunca digas “that said being”.`,
    ejemplos: [
      {
        en: `I love street food as much as anyone. That being said, I never eat raw seafood far from the coast.`,
        es: `Me encanta la comida callejera tanto como a cualquiera. Eso sí, jamás como mariscos crudos lejos de la costa.`,
        nota: `Marca exactamente la línea personal donde termina tu entusiasmo general y empieza tu precaución.`
      },
      {
        en: `Streaming killed DVD rentals overnight; that being said, physical vinyl records somehow came roaring back.`,
        es: `El streaming mató la renta de DVD de la noche a la mañana; dicho lo anterior, los discos de vinilo regresaron con fuerza.`,
        nota: `Introduce una excepción cultural fascinante sin invalidar la tendencia general recién afirmada.`
      }
    ],
    practica: [
      {
        consigna: `Opina sobre los autos eléctricos: reconoce el ahorro en gasolina, pero señala la falta de cargadores fuera de las grandes ciudades en México. Usa that being said.`,
        modelo: `Electric cars save plenty on gas; that being said, charging stations remain scarce outside major Mexican cities.`,
        nota: `Equilibra tu opinión al instante y demuestra dominio de matices, rasgo clave de fluidez C1.`
      },
      {
        consigna: `Comenta qué te gusta de vivir en el centro cerca de todo y añade con that being said el desgaste por el ruido del fin de semana.`,
        modelo: `I love living downtown near everything, though that being said the weekend street noise gets exhausting sometimes.`,
        nota: `Funciona exactamente como nuestro “eso sí” mexicano cuando matizas una recomendación con su lado pesado.`
      }
    ]
  },
  {
    id: `on-top-of-that`,
    chunk: `on top of that`,
    es: `y encima de todo; además de eso`,
    tipo: `conector`,
    funcion: `enfasis`,
    registro: `informal`,
    tema: `viajes`,
    nivel: 2,
    peso: 3,
    trampa: `Es tu reemplazo hablado para “moreover” y “furthermore”, que en una plática suenan a tesis doctoral. Funciona tanto para acumular malas noticias (“y para colmo”) como ventajas extraordinarias.`,
    ejemplos: [
      {
        en: `The room had no hot water, the Wi-Fi barely worked, and on top of that, they charged us for towels.`,
        es: `El cuarto no tenía agua caliente, el wifi apenas jalaba y, encima de todo, nos cobraron las toallas.`,
        nota: `Reserva el detalle más indignante para el remate de la lista, dándole fuerza dramática natural.`
      },
      {
        en: `The guide knew every hidden courtyard, and on top of that, she got us into the cathedral before opening.`,
        es: `La guía conocía cada patio escondido y, además de eso, nos metió a la catedral antes de que abrieran.`,
        nota: `Aquí suma un beneficio extra que rebasa lo que ya era un servicio excelente.`
      }
    ],
    practica: [
      {
        consigna: `Cuenta un viaje desastroso en el que tu vuelo salió tres horas tarde y para colmo mandaron tus maletas a otro destino. Usa on top of that.`,
        modelo: `Our flight left three hours late, and on top of that the airline sent our suitcases to Cancun.`,
        nota: `Transmite esa sensación de acumulación de calamidades muchísimo mejor que un frío “also”.`
      },
      {
        consigna: `Relata que llegaron a un museo cerrado inesperadamente por reparaciones y encima se soltó un aguacero. Conecta ambos hechos con on top of that.`,
        modelo: `The museum was unexpectedly closed for repairs, and on top of that it started pouring without warning.`,
        nota: `El pronombre “that” recoge toda la frustración del primer contratiempo y le monta el segundo encima.`
      }
    ]
  },
  {
    id: `at-the-same-time`,
    chunk: `at the same time`,
    es: `al mismo tiempo; por otro lado`,
    tipo: `conector`,
    funcion: `contraste`,
    registro: `neutro`,
    tema: `opinion`,
    nivel: 2,
    peso: 2,
    trampa: `En nivel B2-C1 deja de usarse solo para reloj (“a la misma hora”) y sirve para sostener dos verdades opuestas que coexisten. No le metas “but” pegado después: el contraste ya va incluido.`,
    ejemplos: [
      {
        en: `I'm thrilled she got the scholarship in Berlin; at the same time, I'm going to miss having her nearby.`,
        es: `Me da muchísimo gusto que ganara la beca en Berlín; al mismo tiempo, voy a extrañar tenerla cerca.`,
        nota: `Permite expresar emociones mezcladas sin que una anule la sinceridad de la otra.`
      },
      {
        en: `Tourists bring vital income to the town, yet at the same time, rents have doubled for local families.`,
        es: `Los turistas traen ingresos vitales al pueblo, pero al mismo tiempo las rentas se duplicaron para las familias locales.`,
        nota: `Presenta una tensión social compleja donde ambos lados tienen peso simultáneo.`
      }
    ],
    practica: [
      {
        consigna: `Reflexiona sobre cómo las redes sociales acercan a familiares lejanos pero también nos roban horas de concentración real cada día. Usa at the same time.`,
        modelo: `Social media keeps distant relatives close, yet at the same time it steals hours of real concentration daily.`,
        nota: `Combinado con “yet”, articula una paradoja cotidiana con fluidez limpia y equilibrada.`
      },
      {
        consigna: `Di que entiendes por qué a los turistas les fascina cierta playa, aunque la construcción acelerada de hoteles ha afectado a la gente local. Usa at the same time.`,
        modelo: `I understand why tourists love that beach, though at the same time rapid hotel construction has hurt locals.`,
        nota: `Muestra empatía hacia dos posturas enfrentadas sin caer en juicios simplistas.`
      }
    ]
  },
  {
    id: `in-other-words`,
    chunk: `in other words`,
    es: `en otras palabras; o sea que`,
    tipo: `conector`,
    funcion: `aclaracion`,
    registro: `neutro`,
    tema: `estudio`,
    nivel: 2,
    peso: 3,
    trampa: `Cuidado con decir “in another words”: another solo va con singular. Úsalo para traducir jerga técnica a consecuencias concretas o para verificar si entendiste la indirecta de alguien, no para repetir lo mismo con sinónimos.`,
    ejemplos: [
      {
        en: `The correlation wasn't statistically significant—in other words, the difference could easily be pure luck.`,
        es: `La correlación no fue estadísticamente significativa; o sea que la diferencia bien podría ser pura suerte.`,
        nota: `Aterriza un término técnico de investigación en lenguaje llano que cualquier oyente capta al vuelo.`
      },
      {
        en: `They said they'll keep my resume on file; in other words, I didn't get the internship.`,
        es: `Dijeron que guardarán mi currículum en su base; en otras palabras, no me quedé con la pasantía.`,
        nota: `Descodifica con ironía realista lo que significa en verdad una fórmula corporativa cortés.`
      }
    ],
    practica: [
      {
        consigna: `Explica a un compañero de nuevo ingreso qué implica en la práctica que la asistencia valga treinta por ciento de la calificación. Usa in other words.`,
        modelo: `Attendance counts for thirty percent of your grade; in other words, skipping four classes means failing automatically.`,
        nota: `Convierte un porcentaje abstracto del reglamento en una advertencia concreta que sí impacta.`
      },
      {
        consigna: `Critica un estudio cuya muestra fue de apenas doce voluntarios traduciendo ese dato a su consecuencia real con in other words.`,
        modelo: `The sample size was only twelve volunteers, or in other words far too small to prove anything reliable.`,
        nota: `Acompañado de “or”, introduce la conclusión directa sin sonar condescendiente con quien escucha.`
      }
    ]
  },
  {
    id: `for-the-time-being`,
    chunk: `for the time being`,
    es: `por lo pronto; por el momento`,
    tipo: `conector`,
    funcion: `tiempo`,
    registro: `formal`,
    tema: `trabajo`,
    nivel: 3,
    peso: 1,
    trampa: `Evita el falso amigo “actually” cuando quieras decir “por el momento” (actually significa “de hecho”). For the time being deja implícito que la situación actual es provisional y cambiará más adelante.`,
    ejemplos: [
      {
        en: `For the time being, we're freezing new hires until we see how next quarter's budget settles.`,
        es: `Por lo pronto, vamos a congelar nuevas contrataciones hasta ver cómo se acomoda el presupuesto del próximo trimestre.`,
        nota: `Comunica una medida restrictiva dejando claro desde la primera palabra que no es permanente.`
      },
      {
        en: `You can share Anna's desk for the time being, and IT will set up your workstation on Thursday.`,
        es: `Puedes compartir el escritorio de Anna por el momento, y sistemas instalará tu lugar el jueves.`,
        nota: `Suaviza una incomodidad temporal al emparejarla con la fecha en que quedará resuelta.`
      }
    ],
    practica: [
      {
        consigna: `Informa a tu equipo que seguirán usando la plataforma actual de facturación provisionalmente hasta que terminen las pruebas de migración. Usa for the time being.`,
        modelo: `We will keep using the current billing platform for the time being until the migration tests finish cleanly.`,
        nota: `Colocado tras el objeto directo suena fluido y evita promesas de fechas exactas que aún no controlas.`
      },
      {
        consigna: `Anuncia que todas las juntas con clientes seguirán siendo en línea por lo pronto mientras remodelan el cuarto piso. Abre con for the time being.`,
        modelo: `For the time being, all client meetings will stay online while the fourth floor offices undergo renovation.`,
        nota: `En posición inicial enmarca toda la instrucción como arreglo transitorio y ordenado.`
      }
    ]
  },
  {
    id: `sooner-or-later`,
    chunk: `sooner or later`,
    es: `tarde o temprano`,
    tipo: `conector`,
    funcion: `tiempo`,
    registro: `neutro`,
    tema: `diario`,
    nivel: 2,
    peso: 1,
    trampa: `En español decimos primero “tarde” y luego “temprano”; en inglés el orden es al revés y con comparativo: sooner or later. Decir “late or early” o “later or sooner” te delata al instante.`,
    ejemplos: [
      {
        en: `If you leave wet towels on that wooden chair, sooner or later the varnish is going to peel.`,
        es: `Si dejas toallas mojadas en esa silla de madera, tarde o temprano se va a levantar el barniz.`,
        nota: `Subraya que la consecuencia no es cuestión de suerte sino de tiempo inevitable.`
      },
      {
        en: `He can dodge the conversation all week, but he'll have to tell his parents sooner or later.`,
        es: `Puede sacarle la vuelta a la plática toda la semana, pero tendrá que decirles a sus papás tarde o temprano.`,
        nota: `Al cierre de la frase cae con peso contundente frente a alguien que está postergando lo inevitable.`
      }
    ],
    practica: [
      {
        consigna: `Adviértele a un amigo que si sigue ignorando ese ruido raro del motor, el coche lo va a dejar tirado. Usa sooner or later.`,
        modelo: `If you keep ignoring that weird noise in the engine, sooner or later the car will leave you stranded.`,
        nota: `Conecta una condición presente repetida (“keep ignoring”) con un desenlace futuro seguro.`
      },
      {
        consigna: `Comenta que todos en el edificio saben que en algún momento inevitable el casero subirá la renta mensual. Integra sooner or later.`,
        modelo: `Everyone in the building knows that sooner or later the landlord is going to raise the monthly rent.`,
        nota: `Encaja con “is going to” porque expresa una certeza compartida, no una simple suposición lejana.`
      }
    ]
  },
  {
    id: `all-of-a-sudden`,
    chunk: `all of a sudden`,
    es: `de repente; de buenas a primeras`,
    tipo: `conector`,
    funcion: `tiempo`,
    registro: `informal`,
    tema: `viajes`,
    nivel: 2,
    peso: 2,
    trampa: `Mucho más vivo al contar anécdotas habladas que “suddenly”, que repetido suena a cuento infantil leído. Nunca le quites el artículo “a” (“all of sudden” es error frecuente).`,
    ejemplos: [
      {
        en: `The sky was completely clear, and then all of a sudden hail started bouncing off the windshield.`,
        es: `El cielo estaba completamente despejado y luego, de repente, empezó a rebotar granizo contra el parabrisas.`,
        nota: `Estira una fracción de segundo el ritmo oral para recrear la sorpresa física del cambio climático.`
      },
      {
        en: `We were lost near the market when all of a sudden an old man asked us in Spanish where we were headed.`,
        es: `Estábamos perdidos cerca del mercado cuando de buenas a primeras un señor nos preguntó en español a dónde íbamos.`,
        nota: `Marca la irrupción salvadora dentro de una escena que venía en pasado continuo.`
      }
    ],
    practica: [
      {
        consigna: `Narra cómo estaban tomando fotos junto al muelle cuando de pronto una ola enorme empapó sus mochilas. Usa all of a sudden.`,
        modelo: `We were taking photos by the harbor when all of a sudden a massive wave soaked our backpacks.`,
        nota: `La fórmula clásica “pasado continuo + when all of a sudden + pasado simple” hace que cualquier historia cobre vida.`
      },
      {
        consigna: `Cuenta un vuelo tranquilo en el que de golpe el capitán pidió a todos abrocharse el cinturón. Usa all of a sudden tras “until”.`,
        modelo: `The cabin was completely quiet until all of a sudden the captain told everyone to fasten their seatbelts.`,
        nota: `Rompe la calma establecida en la primera mitad de la frase con tensión narrativa auténtica.`
      }
    ]
  },
  {
    id: `in-that-case`,
    chunk: `in that case`,
    es: `en ese caso; siendo así`,
    tipo: `conector`,
    funcion: `causa`,
    registro: `neutro`,
    tema: `viajes`,
    nivel: 1,
    peso: 3,
    trampa: `Úsalo para ajustar tu decisión al vuelo a partir de un dato nuevo que te acaban de dar. Evita decir “in this case” cuando respondes a lo que dijo el otro: en inglés lo que aporta tu interlocutor se señala con “that”.`,
    ejemplos: [
      {
        en: `Oh, the museum closes at four on Tuesdays? In that case, let's go there first and eat later.`,
        es: `¿Ah, el museo cierra a las cuatro los martes? En ese caso, vayamos allá primero y comemos después.`,
        nota: `Demuestra escucha activa: procesas la restricción recién oída y reorganizas el plan al instante.`
      },
      {
        en: `You only brought carry-on luggage? Great, in that case we can walk straight out to the metro.`,
        es: `¿Solo trajiste equipaje de mano? Genial, siendo así podemos salir directo caminando hacia el metro.`,
        nota: `Conecta la ventaja práctica que aporta el otro con la acción inmediata que ahora se vuelve posible.`
      }
    ],
    practica: [
      {
        consigna: `Reacciona al enterarte de que el último tren sale antes de las once proponiendo pedir la cuenta de una vez. Usa in that case.`,
        modelo: `If the last train leaves before eleven, in that case we should ask for the check right now.`,
        nota: `Refuerza la consecuencia práctica de una condicional real cuando hay que actuar rápido.`
      },
      {
        consigna: `Aconséjale a una amiga ahorrar y no pagar taxis ya que su hotel incluye transporte gratuito al aeropuerto. Enlaza con in that case.`,
        modelo: `You mentioned your hotel includes free airport shuttles, so in that case save your money and skip taxis.`,
        nota: `Retoma el dato que ella misma te dio minutos antes para darle una recomendación lógica y directa.`
      }
    ]
  },
  {
    id: `with-that-in-mind`,
    chunk: `with that in mind`,
    es: `tomando eso en cuenta; con eso en mente`,
    tipo: `conector`,
    funcion: `causa`,
    registro: `formal`,
    tema: `trabajo`,
    nivel: 3,
    peso: 2,
    trampa: `Es el sustituto oral perfecto de “therefore” o “consequently”, que en conversación suenan a contrato notarial. Úsalo para transformar un diagnóstico o dato previo en una propuesta concreta de acción.`,
    ejemplos: [
      {
        en: `Most users drop off on the payment screen. With that in mind, we simplified checkout to two steps.`,
        es: `La mayoría de los usuarios abandona en la pantalla de pago. Tomando eso en cuenta, simplificamos la compra a dos pasos.`,
        nota: `Justifica una decisión de diseño conectándola limpiamente con la métrica que acaba de exponerse.`
      },
      {
        en: `Traffic near the venue gets awful on Fridays; with that in mind, let's start registration thirty minutes earlier.`,
        es: `El tráfico cerca de la sede se pone horrible los viernes; con eso en mente, abramos el registro treinta minutos antes.`,
        nota: `Convierte una observación logística conocida por todos en un ajuste preventivo difícil de discutir.`
      }
    ],
    practica: [
      {
        consigna: `En una junta de producto señala que la mitad de los clientes navega solo en celular y deriva de ahí cuál debe ser la prioridad. Usa with that in mind.`,
        modelo: `Half our clients browse solely on phones, and with that in mind mobile speed must be our priority.`,
        nota: `Te hace sonar estratégico y persuasivo sin usar vocabulario rebuscado.`
      },
      {
        consigna: `Recuerda que diciembre siempre es el mes de ventas más flojo y propón programar vacaciones del equipo en esas fechas usando with that in mind.`,
        modelo: `December is always our slowest sales month; with that in mind, we should schedule staff vacations during the holidays.`,
        nota: `Encadena causa y recomendación gerencial con un ritmo natural de sala de juntas.`
      }
    ]
  },
  {
    id: `for-some-reason`,
    chunk: `for some reason`,
    es: `por alguna razón; quién sabe por qué`,
    tipo: `conector`,
    funcion: `causa`,
    registro: `informal`,
    tema: `diario`,
    nivel: 2,
    peso: 2,
    trampa: `No digas “by some reason”: en inglés los motivos van con “for”. Te ahorra quedarte trabado buscando explicaciones técnicas cuando cuentas algo raro o caprichoso del día a día.`,
    ejemplos: [
      {
        en: `For some reason, my dog barks exclusively at delivery drivers wearing green helmets.`,
        es: `Quién sabe por qué, mi perro les ladra exclusivamente a los repartidores que traen casco verde.`,
        nota: `Enmarca desde el arranque una manía inexplicable con humor ligero y cotidiano.`
      },
      {
        en: `I slept eight full hours, yet for some reason I woke up feeling like I'd run a marathon.`,
        es: `Dormí ocho horas completas, pero por alguna razón desperté sintiéndome como si hubiera corrido un maratón.`,
        nota: `Reconoce que el efecto contradice la lógica esperada sin perder fluidez tratando de diagnosticarlo.`
      }
    ],
    practica: [
      {
        consigna: `Quéjate de que tu celular agarra bien la red en todos lados menos en la cocina, donde la señal se cae cada mañana sin explicación. Usa for some reason.`,
        modelo: `My phone connects fine everywhere else, yet for some reason the kitchen signal drops every single morning.`,
        nota: `Expresa perplejidad cotidiana de manera idiomática frente a esas fallas domésticas sin sentido.`
      },
      {
        consigna: `Cuenta que a la panadería cerca de tu depa curiosamente siempre se le acaba el pan de masa madre antes de las nueve los sábados. Abre con for some reason.`,
        modelo: `For some reason, the bakery near my apartment always runs out of sourdough bread before nine on Saturdays.`,
        nota: `Le añade un toque conversacional de extrañeza a una observación rutinaria de tu colonia.`
      }
    ]
  },
  {
    id: `for-instance`,
    chunk: `for instance`,
    es: `por ejemplo; pongamos por caso`,
    tipo: `conector`,
    funcion: `ejemplo`,
    registro: `neutro`,
    tema: `estudio`,
    nivel: 2,
    peso: 3,
    trampa: `Alterna este chunk para dejar de repetir “for example” diez veces en cada exposición oral. Nunca digas “as an instance” ni “for an instance”: es una locución cerrada e invariable.`,
    ejemplos: [
      {
        en: `Small pronunciation shifts change meaning completely—take “ship” and “sheep,” for instance.`,
        es: `Pequeños cambios de pronunciación alteran el significado por completo: tomen “ship” y “sheep”, por ejemplo.`,
        nota: `Colocado al final tras “take...”, suena muchísimo más ágil y natural en voz alta que abrir otra oración.`
      },
      {
        en: `Plenty of mammals thrive in dense cities; raccoons in Toronto, for instance, learned to open latched bins.`,
        es: `Muchos mamíferos prosperan en ciudades densas; los mapaches en Toronto, por ejemplo, aprendieron a abrir botes con seguro.`,
        nota: `Intercalado tras el sujeto específico rompe la monotonía sintáctica y guía la atención al caso concreto.`
      }
    ],
    practica: [
      {
        consigna: `Menciona que varios hábitos diarios mejoran la memoria e ilustra la idea con el ejercicio de explicar un concepto nuevo en voz alta. Usa for instance.`,
        modelo: `Several daily habits improve memory retention; for instance, explaining a new concept aloud reveals gaps right away.`,
        nota: `Aterriza una afirmación académica general con una técnica concreta fácil de visualizar.`
      },
      {
        consigna: `Explica que los préstamos lingüísticos o el vocabulario cambian entre dialectos, poniendo como muestra las palabras de comida entre México y España. Integra for instance.`,
        modelo: `Loanwords behave unpredictably across dialects, as happens for instance with everyday food vocabulary between Mexico and Spain.`,
        nota: `Mover for instance al interior de la cláusula subordinada eleva de inmediato tu naturalidad prosódica.`
      }
    ]
  },
  {
    id: `case-in-point`,
    chunk: `case in point`,
    es: `un claro ejemplo de esto; sin ir más lejos`,
    tipo: `conector`,
    funcion: `ejemplo`,
    registro: `formal`,
    tema: `opinion`,
    nivel: 3,
    peso: 1,
    trampa: `No es cualquier ejemplo al azar: introduce la prueba contundente que demuestra justo lo que acabas de afirmar. En conversación culta se suelta directo sin verbo ni artículo (“Case in point: ...”).`,
    ejemplos: [
      {
        en: `Cheap tools end up costing double. Case in point, that bargain blender burned out on its third smoothie.`,
        es: `Las herramientas baratas salen al doble. Sin ir más lejos, esa licuadora de oferta se quemó al tercer licuado.`,
        nota: `Remata un refrán o principio general con una prueba irrefutable y reciente.`
      },
      {
        en: `Good urban trees actually cool entire blocks; case in point, shaded streets in Merida measure several degrees lower.`,
        es: `Un buen arbolado urbano refresca cuadras enteras; un claro ejemplo de esto son las calles arboladas en Mérida, varios grados más frescas.`,
        nota: `Aporta autoridad argumentativa en debates o presentaciones sin caer en lenguaje académico pesado.`
      }
    ],
    practica: [
      {
        consigna: `Defiende que invertir en transporte público rinde frutos rápido poniendo como prueba un nuevo corredor de autobús que redujo traslados a la mitad. Usa case in point.`,
        modelo: `Public transit investments pay off quickly; case in point, the new bus corridor cut commuter times in half.`,
        nota: `Sustituye toda una cláusula pesada (“a good example of this is that...”) por tres palabras llenas de punch.`
      },
      {
        consigna: `Sostén que los equipos remotos también crean cultura sólida demostrando con case in point que su tasa de retención superó a todas las oficinas regionales.`,
        modelo: `Remote teams can build strong culture too; case in point, our retention rate beat every regional office this year.`,
        nota: `Conecta una tesis debatible con el dato duro que cierra la discusión a tu favor.`
      }
    ]
  },
  {
    id: `on-the-other-hand`,
    chunk: `on-the-other-hand`,
    es: `por otra parte; en cambio`,
    tipo: `conector`,
    funcion: `contraste`,
    registro: `neutro`,
    tema: `estudio`,
    nivel: 2,
    peso: 3,
    trampa: `Jamás digas “by other hand” ni “in the other hand”: lleva “on” y artículo “the”. Úsalo solo para contrastar dos caras o alternativas opuestas, nunca para sumar un punto extra en la misma dirección.`,
    ejemplos: [
      {
        en: `A master's degree opens doors in research; on the other hand, two years of work experience pays immediately.`,
        es: `Una maestría abre puertas en investigación; en cambio, dos años de experiencia laboral pagan de inmediato.`,
        nota: `Pone en balanza dos caminos excluyentes para sopesar qué ganas y qué sacrificas en cada uno.`
      },
      {
        en: `Living alone gives you total peace. On the other hand, nobody splits the internet bill with you.`,
        es: `Vivir solo te da paz total. Por otra parte, nadie divide el recibo del internet contigo.`,
        nota: `Contrapone la ventaja emocional idealizada frente al costo práctico inevitable.`
      }
    ],
    practica: [
      {
        consigna: `Compara estudiar en el extranjero: por un lado estira al límite tus ahorros, pero en cambio vivir dentro del idioma acelera muchísimo la fluidez. Usa on the other hand.`,
        modelo: `Studying abroad stretches your savings thin; on the other hand, living in the language accelerates fluency dramatically.`,
        nota: `No hace falta decir “on the one hand” antes; en inglés hablado basta con meter on the other hand en el giro.`
      },
      {
        consigna: `Contrasta las clases grabadas que puedes pausar frente a los seminarios en vivo que obligan a debatir con mayor agilidad. Usa on the other hand.`,
        modelo: `Recorded lectures let you pause and review, whereas on the other hand live seminars force sharper spontaneous discussion.`,
        nota: `Resalta con nitidez qué aporta cada modalidad cuando evalúas opciones educativas.`
      }
    ]
  },
  {
    id: `in-the-meantime`,
    chunk: `in the meantime`,
    es: `mientras tanto; en lo que eso pasa`,
    tipo: `conector`,
    funcion: `tiempo`,
    registro: `neutro`,
    tema: `trabajo`,
    nivel: 2,
    peso: 3,
    trampa: `No confundas “in the meantime” con “while”: while exige una cláusula pegada (“while we wait”), mientras que in the meantime funciona solo como conector para llenar el hueco de espera con algo útil.`,
    ejemplos: [
      {
        en: `The technician arrives at three; in the meantime, you can print from the machine near reception.`,
        es: `El técnico llega a las tres; mientras tanto, puedes imprimir en la máquina que está junto a recepción.`,
        nota: `Ofrece una solución práctica para aprovechar el tiempo muerto en vez de quedarse cruzado de brazos.`
      },
      {
        en: `Our table won't be ready for twenty minutes, so let's grab a drink across the street in the meantime.`,
        es: `Nuestra mesa no estará lista en veinte minutos, así que tomemos algo enfrente en lo que eso pasa.`,
        nota: `También fluye de maravilla al cierre de la oración para rellenar el lapso recién mencionado.`
      }
    ],
    practica: [
      {
        consigna: `Sistemas no levantará el servidor hasta las cuatro; propón aprovechar ese rato revisando juntos sin conexión la presentación de mañana. Usa in the meantime.`,
        modelo: `IT won't restore the server until four; in the meantime, let's review tomorrow's client deck offline together.`,
        nota: `Mantiene al equipo en movimiento al proponer qué hacer durante el bloqueo externo.`
      },
      {
        consigna: `Explica que siguen esperando el visto bueno de jurídico y pide que mientras tanto eviten mandar cualquier cosa al proveedor. Integra in the meantime.`,
        modelo: `We are still waiting for legal approval, so in the meantime please avoid sending anything to the vendor.`,
        nota: `Acota exactamente el periodo de cautela entre hoy y el momento en que llegue la autorización.`
      }
    ]
  },
  /* ==================== ATENUADOR (15) ==================== */
  {
    id: `to-some-extent`,
    chunk: `to some extent`,
    es: `hasta cierto punto; en cierta medida`,
    tipo: `atenuador`,
    funcion: `acuerdo`,
    registro: `formal`,
    tema: `opinion`,
    nivel: 3,
    peso: 3,
    trampa: `Evita el calco “until certain point”, que suena forzado. To some extent concede que el otro tiene parte de razón antes de explicar dónde deja de aplicarse su idea.`,
    ejemplos: [
      {
        en: `That's true to some extent, but price alone doesn't explain why customers switched brands.`,
        es: `Eso es cierto hasta cierto punto, pero el precio por sí solo no explica por qué los clientes cambiaron de marca.`,
        nota: `Acepta parcialmente la premisa ajena para no entrar al choque frontal antes de ampliar el análisis.`
      },
      {
        en: `To some extent, every translation betrays the original rhythm in order to sound natural.`,
        es: `En cierta medida, toda traducción traiciona el ritmo original con tal de sonar natural.`,
        nota: `Al inicio de la frase matiza una afirmación categórica para que no suene exagerada ni absoluta.`
      }
    ],
    practica: [
      {
        consigna: `Concede que estás de acuerdo en parte con la crítica de una colega, pero señala que culpar de todo el fracaso a marketing es injusto. Usa to some extent.`,
        modelo: `I agree with her critique to some extent, although blaming the entire failure on marketing feels unfair.`,
        nota: `Te permite discrepar con elegancia profesional reconociendo primero la parte válida del comentario.`
      },
      {
        consigna: `Matiza el éxito del trabajo remoto diciendo que resolvió hasta cierto punto el estrés del tráfico, aunque a los nuevos les falta mentoría espontánea. Abre con to some extent.`,
        modelo: `To some extent, working remotely solved our commuting stress, yet junior staff still miss spontaneous mentoring.`,
        nota: `Delimita el alcance del logro desde la primera palabra y prepara el terreno para el pero.`
      }
    ]
  },
  {
    id: `kind-of`,
    chunk: `kind of`,
    es: `medio; como que; un poco`,
    tipo: `atenuador`,
    funcion: `aclaracion`,
    registro: `informal`,
    tema: `diario`,
    nivel: 1,
    peso: 3,
    trampa: `Aquí no significa “tipo de” (“a kind of bird”), sino nuestro “medio” mexicano (“estoy medio cansado”). No lo metas en exposiciones formales o entrevistas ejecutivas porque proyecta inseguridad.`,
    ejemplos: [
      {
        en: `I'm kind of tired tonight, so would you mind if we rescheduled dinner for Thursday?`,
        es: `Estoy medio cansado hoy en la noche, ¿te importaría si pasamos la cena para el jueves?`,
        nota: `Suaviza el motivo de cancelar un plan para que suene menos tajante y más cercano.`
      },
      {
        en: `It got kind of awkward when nobody laughed at the director's opening joke.`,
        es: `Se puso medio incómodo cuando nadie se rio del chiste inicial del director.`,
        nota: `Rebaja la intensidad del adjetivo “awkward” con esa ironía discreta tan típica del inglés hablado.`
      }
    ],
    practica: [
      {
        consigna: `Dile con tacto a tu pareja o roomie que como que tenías ganas de pedir pizza hoy en vez de cocinar desde cero otra vez. Usa kind of antes del verbo.`,
        modelo: `I was kind of hoping we could order pizza tonight instead of cooking from scratch again.`,
        nota: `“I was kind of hoping” es una joya conversacional para proponer un antojo sin imponerlo.`
      },
      {
        consigna: `Comenta una película que arrancó muy bien pero cuyo final se sintió medio apresurado cuando el detective resolvió el misterio. Usa kind of.`,
        modelo: `The movie started strong, though the ending felt kind of rushed once the detective solved the mystery.`,
        nota: `Atenúa la crítica para que suene a charla relajada de salida del cine y no a reseña severa.`
      }
    ]
  },
  {
    id: `to-be-fair`,
    chunk: `to be fair`,
    es: `siendo justos; hay que reconocer que`,
    tipo: `atenuador`,
    funcion: `contraste`,
    registro: `neutro`,
    tema: `opinion`,
    nivel: 2,
    peso: 3,
    trampa: `No lo confundas con “to be honest” (que introduce tu verdad personal): to be fair sirve para defender a alguien o introducir una circunstancia atenuante cuando se está juzgando duro.`,
    ejemplos: [
      {
        en: `His Spanish is still rough, though to be fair, he only moved to Queretaro three months ago.`,
        es: `Su español todavía está verde, aunque siendo justos, apenas se mudó a Querétaro hace tres meses.`,
        nota: `Pone en contexto la crítica inicial para que el juicio sobre la persona sea equilibrado.`
      },
      {
        en: `To be fair, nobody warned her that the projector needed a special adapter.`,
        es: `Hay que reconocer que nadie le avisó que el proyector necesitaba un adaptador especial.`,
        nota: `Sale al quite por alguien ausente aportando el dato que la exime de culpa.`
      }
    ],
    practica: [
      {
        consigna: `Reconoce que el servicio estuvo lento esta noche, pero defiende al personal señalando que solo dos meseros atendían toda la terraza. Usa to be fair.`,
        modelo: `The service was slow tonight, although to be fair only two waiters were covering the whole patio.`,
        nota: `Muestra empatía y objetividad cuando el resto de la mesa se está quejando.`
      },
      {
        consigna: `Defiende a un delantero que falló dos penales esta temporada recordando que nadie más generó tantas jugadas de peligro. Integra to be fair.`,
        modelo: `He missed two penalties this season, yet to be fair nobody else created half as many chances.`,
        nota: `Equilibra la discusión deportiva metiendo el mérito que los críticos están pasando por alto.`
      }
    ]
  },
  {
    id: `i-see-your-point`,
    chunk: `I see your point`,
    es: `entiendo tu punto; veo por dónde vas`,
    tipo: `atenuador`,
    funcion: `acuerdo`,
    registro: `neutro`,
    tema: `trabajo`,
    nivel: 2,
    peso: 3,
    trampa: `Si en una junta sueltas “yes, but...” directo, suena a que ni escuchaste. Decir “I see your point, but...” valida la lógica del otro sin darle la razón completa (ojo: “I agree” sí te compromete más).`,
    ejemplos: [
      {
        en: `I see your point about hiring locally, though remote candidates widen our talent pool tenfold.`,
        es: `Entiendo tu punto sobre contratar localmente, aunque los candidatos remotos amplían diez veces nuestra bolsa de talento.`,
        nota: `Desactiva la actitud defensiva del colega al demostrar que comprendiste qué preocupación defiende.`
      },
      {
        en: `Okay, I see your point—if we send two emails in one day, people will just unsubscribe.`,
        es: `Va, veo por dónde vas: si mandamos dos correos en un solo día, la gente simplemente se va a dar de baja.`,
        nota: `También sirve para ceder con madurez cuando el argumento del otro sí logró convencerte.`
      }
    ],
    practica: [
      {
        consigna: `En una reunión valida la preocupación de tu jefe por mantener costos bajos, pero advierte que recortar horas de soporte dañaría las renovaciones. Abre con I see your point.`,
        modelo: `I see your point about keeping costs low, yet cutting customer support hours could hurt renewals badly.`,
        nota: `Añadir “about + -ing” demuestra que escuchaste el argumento exacto y no solo usas una frase vacía.`
      },
      {
        consigna: `Reconoce que una compañera plantea un buen argumento, pero recuérdale que el calendario actual apenas deja margen para pruebas. Usa I see your point.`,
        modelo: `You make a strong argument and I see your point, though our current timeline barely allows testing.`,
        nota: `Amortigua el choque entre una buena idea teórica y la restricción real de tiempos.`
      }
    ]
  },
  {
    id: `not-necessarily`,
    chunk: `not necessarily`,
    es: `no necesariamente; no tiene por qué`,
    tipo: `atenuador`,
    funcion: `contraste`,
    registro: `neutro`,
    tema: `estudio`,
    nivel: 2,
    peso: 2,
    trampa: `Es la forma más educada y precisa de desmontar una generalización sin gritar “that's wrong!”. Cuida el acento prosódico al hablar: en inglés cae fuerte en la tercera sílaba (ne-ces-SA-ri-ly).`,
    ejemplos: [
      {
        en: `A longer essay isn't necessarily a better one if half the paragraphs just repeat the thesis.`,
        es: `Un ensayo más largo no necesariamente es mejor si la mitad de los párrafos solo repite la tesis.`,
        nota: `Rompe la falsa equivalencia entre cantidad y calidad sin descalificar todos los textos largos.`
      },
      {
        en: `“Does working late mean they're more committed?” “Not necessarily—sometimes it just means poor planning.”`,
        es: `—¿Quedarse tarde significa que están más comprometidos? —No necesariamente; a veces solo significa mala planeación.`,
        nota: `Como respuesta corta autónoma, frena una suposición rápida e invita a mirar otra causa posible.`
      }
    ],
    practica: [
      {
        consigna: `Matiza la idea de que colegiaturas más caras garantizan mejor educación: concede que dan mejores edificios, pero no forzosamente grupos chicos o mejor docencia. Usa not necessarily.`,
        modelo: `Higher tuition fees mean nicer campus buildings, though not necessarily smaller classes or better teaching quality.`,
        nota: `Permite separar con bisturí qué parte de una creencia sí se cumple y cuál no es automática.`
      },
      {
        consigna: `Explica que memorizar tablas gramaticales ayuda en exámenes escritos, pero eso no vuelve fluido a nadie al conversar. Integra not necessarily con auxiliar.`,
        modelo: `Memorizing grammar charts helps on written tests, yet that does not necessarily make anyone fluent in conversation.`,
        nota: `Colocado entre el auxiliar negativo y el verbo principal, suena impecablemente articulado en debates.`
      }
    ]
  },
  {
    id: `i-might-be-wrong`,
    chunk: `I might be wrong`,
    es: `igual y me equivoco; puedo estar mal`,
    tipo: `atenuador`,
    funcion: `opinion`,
    registro: `neutro`,
    tema: `estudio`,
    nivel: 2,
    peso: 3,
    trampa: `En inglés se usa muchísimo como escudo de cortesía incluso cuando estás noventa por ciento seguro de que el otro cometió un error. Usar “might” suena más natural y suave que “can be wrong”.`,
    ejemplos: [
      {
        en: `I might be wrong, but I think column C is adding the totals twice in that spreadsheet.`,
        es: `Igual y me equivoco, pero creo que la columna C está sumando los totales dos veces en esa hoja.`,
        nota: `Permite señalarle una equivocación a alguien en público salvándole la cara sin humillarlo.`
      },
      {
        en: `The library stays open until ten during finals week, though I might be wrong about Sundays.`,
        es: `La biblioteca cierra hasta las diez en semana de finales, aunque puedo estar mal respecto a los domingos.`,
        nota: `Aísla con honestidad el único punto del dato donde tu memoria no es cien por ciento segura.`
      }
    ],
    practica: [
      {
        consigna: `Corrige con mucho tacto a un compañero preguntándole si el profesor no había cambiado el seminario del miércoles al auditorio del segundo piso. Abre con I might be wrong.`,
        modelo: `I might be wrong, but didn't the professor move Wednesday's seminar to the second floor auditorium?`,
        nota: `Combinar I might be wrong con una pregunta negativa es la cumbre de la cortesía para corregir datos.`
      },
      {
        consigna: `Atribuye una cita literaria a Octavio Paz dejando abierto con I might be wrong que no estás seguro del año exacto de publicación.`,
        modelo: `That quote belongs to Octavio Paz, though I might be wrong about the exact year of publication.`,
        nota: `Muestra seguridad en el dato principal mientras proteges tu credibilidad en el detalle fino.`
      }
    ]
  },
  {
    id: `if-i-remember-correctly`,
    chunk: `if I remember correctly`,
    es: `si mal no recuerdo; si no me falla la memoria`,
    tipo: `atenuador`,
    funcion: `aclaracion`,
    registro: `neutro`,
    tema: `viajes`,
    nivel: 2,
    peso: 2,
    trampa: `En español decimos “si mal no recuerdo” (en negativo); si calcas “if I don't remember badly”, nadie te va a entender sin fruncir el ceño. En inglés la fórmula fija va siempre en afirmativo.`,
    ejemplos: [
      {
        en: `If I remember correctly, there's a luggage locker right next to platform four at Atocha.`,
        es: `Si mal no recuerdo, hay casilleros de equipaje justo al lado del andén cuatro en Atocha.`,
        nota: `Ofrece una indicación de viaje valiosa advirtiendo que proviene de la memoria y conviene confirmarla.`
      },
      {
        en: `Entrance to the ruins is free on Sundays for residents, at least if I remember correctly.`,
        es: `La entrada a las ruinas es gratis los domingos para residentes, al menos si no me falla la memoria.`,
        nota: `Al cierre del consejo rebaja la promesa absoluta por si las tarifas cambiaron recientemente.`
      }
    ],
    practica: [
      {
        consigna: `Advierte a un viajero que, si mal no recuerdas, el camión del aeropuerto solo acepta monedas exactas o la tarjeta de transporte de la ciudad. Abre con if I remember correctly.`,
        modelo: `If I remember correctly, the airport bus only accepts exact coins or the city transit card.`,
        nota: `Evita el calco negativo del español y suena cien por ciento idiomático al dar tips prácticos.`
      },
      {
        consigna: `Comenta que cierto restaurante cierra los lunes basándote en lo que recuerdas de su visita el verano pasado. Usa if I remember correctly.`,
        modelo: `Their restaurant closes on Mondays, at least if I remember correctly from our visit last summer.`,
        nota: `Añadir de cuándo data tu recuerdo le ayuda al otro a decidir si verifica en internet.`
      }
    ]
  },
  {
    id: `in-a-way`,
    chunk: `in a way`,
    es: `en cierto modo; mirándolo bien`,
    tipo: `atenuador`,
    funcion: `opinion`,
    registro: `neutro`,
    tema: `estudio`,
    nivel: 2,
    peso: 2,
    trampa: `No digas “in some way” cuando quieras introducir una reflexión paradójica o inesperada: la locución idiomática corta es in a way. Ideal para rescatar el lado positivo de un tropiezo.`,
    ejemplos: [
      {
        en: `In a way, losing my notes forced me to rebuild the argument much more clearly from memory.`,
        es: `En cierto modo, perder mis apuntes me obligó a reconstruir el argumento con mucha más claridad de memoria.`,
        nota: `Suaviza una conclusión contraintuitiva que podría sonar absurda si la afirmaras a secas.`
      },
      {
        en: `Teaching beginners is harder than teaching advanced students, in a way, because you can't rely on jargon.`,
        es: `Enseñar a principiantes es más difícil que a avanzados, en cierto modo, porque no puedes apoyarte en tecnicismos.`,
        nota: `Intercalado entre comas invita al oyente a mirar el tema desde un ángulo menos obvio.`
      }
    ],
    practica: [
      {
        consigna: `Cuenta que reprobar aquel primer simulacro de entrevista te sirvió porque en cierto modo exhibió a tiempo tus respuestas más flojas. Usa in a way.`,
        modelo: `Failing that first mock interview helped me, because in a way it exposed my weakest answers early.`,
        nota: `Introduce la reinterpretación madura de una mala experiencia sin sonar a consuelo forzado.`
      },
      {
        consigna: `Relaciona la música con los idiomas diciendo que en cierto modo aprender ritmo musical entrena el mismo oído que exige la acentuación en inglés. Abre con in a way.`,
        modelo: `In a way, learning musical rhythm trains the exact same ear you need for English sentence stress.`,
        nota: `Permite lanzar una analogía creativa sin pretender que sea una equivalencia científica literal.`
      }
    ]
  },
  {
    id: `more-or-less`,
    chunk: `more or less`,
    es: `más o menos; prácticamente`,
    tipo: `atenuador`,
    funcion: `aclaracion`,
    registro: `neutro`,
    tema: `diario`,
    nivel: 1,
    peso: 2,
    trampa: `Cuidado: en México contestamos “¿Cómo estás? —Más o menos”, pero en inglés responder “More or less” a “How are you?” suena rarísimo (para eso di “Doing okay” o “Hanging in there”). Úsalo solo para cantidades, tiempos o avances aproximados.`,
    ejemplos: [
      {
        en: `We've packed everything more or less, except for the chargers and whatever is still in the fridge.`,
        es: `Ya empacamos prácticamente todo, salvo los cargadores y lo que siga en el refri.`,
        nota: `Indica que la tarea está casi resuelta sin mentir sobre los detalles menores que faltan.`
      },
      {
        en: `The repair cost three thousand pesos, more or less, including the spare valve.`,
        es: `La reparación salió en tres mil pesos, más o menos, ya contando la válvula de repuesto.`,
        nota: `Redondea una cifra en la charla cotidiana cuando el centavo exacto no viene al caso.`
      }
    ],
    practica: [
      {
        consigna: `Explica que las reparaciones del departamento ya quedaron prácticamente listas, salvo pintar el pasillo angosto junto a la cocina. Usa more or less antes del participio.`,
        modelo: `The apartment repairs are more or less finished, except for painting the narrow hallway near the kitchen.`,
        nota: `Entre el verbo to be y el adjetivo equivale a “casi por completo”, uso súper frecuente en hablantes nativos.`
      },
      {
        consigna: `Calcula que toma unos cuarenta minutos aproximadamente llegar al estadio si el tráfico sigue tranquilo después de las siete. Integra more or less.`,
        modelo: `It takes forty minutes more or less to reach the stadium if traffic stays calm after seven.`,
        nota: `Aquí sí equivale a nuestro “más o menos” numérico para dar estimaciones de tiempo sin comprometerse.`
      }
    ]
  },
  {
    id: `it-really-depends`,
    chunk: `it really depends`,
    es: `depende mucho; la verdad depende`,
    tipo: `atenuador`,
    funcion: `opinion`,
    registro: `neutro`,
    tema: `opinion`,
    nivel: 2,
    peso: 2,
    trampa: `Dos errores clásicos del hispanohablante: olvidar el sujeto “it” (“Really depends” a secas o “Depends of”) y poner “of” en lugar de “on” cuando sigue complemento. Recuerda: it really depends (+ on).`,
    ejemplos: [
      {
        en: `“Is living in Mexico City expensive?” “It really depends on which neighborhood you choose and your commute.”`,
        es: `—¿Es caro vivir en la Ciudad de México? —Depende mucho de qué colonia elijas y de tus traslados.`,
        nota: `Gana tiempo con naturalidad ante una pregunta demasiado amplia y enseguida fija las variables decisivas.`
      },
      {
        en: `I might drive or take the bus Friday; it really depends, because highway construction has been unpredictable.`,
        es: `Igual manejo o tomo autobús el viernes; la verdad depende, porque las obras en la carretera han estado impredecibles.`,
        nota: `Funciona también sin preposición detrás cuando la explicación completa viene en otra cláusula.`
      }
    ],
    practica: [
      {
        consigna: `Opina que hoy rentar puede convenir más que comprar casa, aunque depende mucho de qué tan seguido cambies de ciudad. Usa it really depends seguido de on.`,
        modelo: `Renting can beat buying a house today, though it really depends on how often you change cities.`,
        nota: `Fíjate en la combinación fija “it really depends on how...”, indispensable para respuestas de examen oral B2-C1.`
      },
      {
        consigna: `Responde a quienes preguntan si entrenar en la mañana quema más grasa diciendo que sinceramente depende mucho de tu horario de sueño. Usa it really depends.`,
        modelo: `People ask whether morning workouts burn more fat, and honestly it really depends on your sleep schedule.`,
        nota: `Evita dar recetas universales falsas y demuestra criterio matizado al conversar.`
      }
    ]
  },
  {
    id: `with-all-due-respect`,
    chunk: `with all due respect`,
    es: `con todo respeto`,
    tipo: `atenuador`,
    funcion: `cortesia`,
    registro: `formal`,
    tema: `trabajo`,
    nivel: 3,
    peso: 1,
    trampa: `Ojo cultural importante: en México “con todo respeto” suaviza de verdad, pero en inglés with all due respect anuncia un desacuerdo frontal y firme. Úsalo solo ante jerarquías cuando debes plantarte por algo serio; entre amigos suena sarcástico.`,
    ejemplos: [
      {
        en: `With all due respect, blaming the support team ignores the bugs we reported three weeks ago.`,
        es: `Con todo respeto, culpar al equipo de soporte ignora los errores que reportamos hace tres semanas.`,
        nota: `Marca firmeza institucional cuando necesitas defender a tu área frente a una acusación injusta de arriba.`
      },
      {
        en: `That timeline looks ambitious, and with all due respect, cutting safety checks isn't an option for us.`,
        es: `Ese calendario luce ambicioso y, con todo respeto, recortar revisiones de seguridad no es opción para nosotros.`,
        nota: `Traza una línea roja profesional manteniendo las formas diplomáticas exigidas en una junta tensa.`
      }
    ],
    practica: [
      {
        consigna: `Plántate con firmeza en una junta directiva advirtiendo que lanzar la plataforma el viernes sin servidor de respaldo pone en riesgo los datos de clientes. Abre con with all due respect.`,
        modelo: `With all due respect, launching the platform Friday without a backup server puts client data at risk.`,
        nota: `Aquí el registro formal y la gravedad del riesgo justifican plenamente el peso de esta fórmula.`
      },
      {
        consigna: `Dile a un director que entiendes la urgencia, pero que tu equipo no puede absorber otro proyecto esta semana. Usa with all due respect.`,
        modelo: `I understand the urgency, yet with all due respect my team cannot absorb another project this week.`,
        nota: `Combinarlo con una validación previa evita que suene a rebeldía gratuita y refuerza tu límite.`
      }
    ]
  },
  {
    id: `if-i-may-ask`,
    chunk: `if I may ask`,
    es: `si no es indiscreción; si se puede saber`,
    tipo: `atenuador`,
    funcion: `cortesia`,
    registro: `formal`,
    tema: `social`,
    nivel: 3,
    peso: 1,
    trampa: `Suaviza preguntas personales sobre motivos, costos o decisiones de vida para no sonar metiche. Aun con este atenuador, en cultura anglosajona sigue siendo tabú preguntar cuánto gana alguien exactamente.`,
    ejemplos: [
      {
        en: `How much did the solar panels end up saving you on your bill, if I may ask?`,
        es: `¿Cuánto terminaron ahorrándote los paneles solares en tu recibo, si no es indiscreción?`,
        nota: `Colocado al cierre quita presión cuando tocas un tema cercano al bolsillo de otra persona.`
      },
      {
        en: `If I may ask, why did you turn down the fellowship in Montreal after making the shortlist?`,
        es: `Si se puede saber, ¿por qué rechazaste la estancia en Montreal después de quedar entre los finalistas?`,
        nota: `Da pie a que el interlocutor conteste solo hasta donde se sienta cómodo compartiendo.`
      }
    ],
    practica: [
      {
        consigna: `Pregúntale con educación a alguien que acabas de conocer en una cena qué lo convenció de dejar el derecho corporativo para abrir una librería en Puebla. Cierra con if I may ask.`,
        modelo: `What convinced you to leave corporate law and open a bookstore in Puebla, if I may ask?`,
        nota: `Al final de la pregunta suena cálido y genuinamente curioso en lugar de interrogatorio.`
      },
      {
        consigna: `En un evento cultural pregunta a dos creadores cómo terminaron colaborando juntos en ese documental. Abre con if I may ask.`,
        modelo: `If I may ask, how did the two of you end up collaborating on that documentary project?`,
        nota: `Aporta un toque de cortesía elegante ideal para romper el hielo con desconocidos o invitados.`
      }
    ]
  },
  {
    id: `not-a-big-deal`,
    chunk: `not a big deal`,
    es: `no pasa nada; no es para tanto`,
    tipo: `atenuador`,
    funcion: `cortesia`,
    registro: `informal`,
    tema: `diario`,
    nivel: 2,
    peso: 2,
    trampa: `Sirve para quitarle peso a un accidente menor y tranquilizar a quien pide disculpas, o para restarle drama a un contratiempo propio. Cuidado: decirle “it's not a big deal” a un problema ajeno serio suena invalidante y frío.`,
    ejemplos: [
      {
        en: `Hey, don't stress about the cracked mug—it's really not a big deal, I had six of them.`,
        es: `Oye, no te estreses por la taza estrellada; de verdad no pasa nada, tenía seis iguales.`,
        nota: `Libera al invitado de la vergüenza al instante con un tono relajado y hospitalario.`
      },
      {
        en: `Walking ten blocks wasn't a big deal, honestly; the evening breeze actually felt nice.`,
        es: `Caminar diez cuadras no fue para tanto, la verdad; de hecho el fresco de la tarde se sentía rico.`,
        nota: `Aquí se adapta en pasado (“wasn't” / “was not”) para restarle importancia a una pequeña molestia.`
      }
    ],
    practica: [
      {
        consigna: `Tranquiliza a alguien que acaba de tirar café en el mantel diciéndole que de verdad no pasa nada porque esa tela se lava facilísimo. Usa not a big deal.`,
        modelo: `Spilling coffee on the tablecloth is really not a big deal because that fabric washes out easily.`,
        nota: `Añadir el motivo práctico por el que no importa hace que tu cortesía suene sincera al cien.`
      },
      {
        consigna: `Cuenta que perder el camión de las siete no fue para tanto porque pasó otro diez minutos después. Usa not a big deal con “was”.`,
        modelo: `Missing the seven o'clock bus was not a big deal since another one came ten minutes later.`,
        nota: `Quita dramatismo a la anécdota cotidiana con la misma ligereza de nuestro “no fue grave”.`
      }
    ]
  },
  {
    id: `generally-speaking`,
    chunk: `generally speaking`,
    es: `en términos generales; por lo general`,
    tipo: `atenuador`,
    funcion: `opinion`,
    registro: `formal`,
    tema: `estudio`,
    nivel: 3,
    peso: 2,
    trampa: `Evita el calco “in general terms” repetido como muletilla escolar. Generally speaking te blinda contra el sabelotodo que siempre salta con una excepción rara: dejas claro de entrada que hablas de la tendencia mayoritaria.`,
    ejemplos: [
      {
        en: `Generally speaking, coastal dialects drop final consonants much more often than highland varieties do.`,
        es: `En términos generales, los dialectos costeños aspiran o pierden consonantes finales mucho más que las variedades del altiplano.`,
        nota: `Permite enunciar un patrón lingüístico sólido reconociendo implícitamente que existen excepciones locales.`
      },
      {
        en: `Public universities in Mexico offer stronger research labs, generally speaking, than small private colleges.`,
        es: `Las universidades públicas en México ofrecen laboratorios de investigación más fuertes, por lo general, que las escuelas privadas pequeñas.`,
        nota: `Insertado a mitad de la comparación evita meter en el mismo saco a todas las instituciones sin distinción.`
      }
    ],
    practica: [
      {
        consigna: `Explica en un seminario que, por lo general, los niños bilingües alternan idiomas sin esfuerzo en cuanto identifican quién habla cada uno en casa. Abre con generally speaking.`,
        modelo: `Generally speaking, bilingual children switch between languages effortlessly once they recognize who speaks each one at home.`,
        nota: `Da rigor académico a tu intervención oral y protege tu afirmación frente a casos aislados.`
      },
      {
        consigna: `Sostén que los exámenes orales evalúan mejor el pensamiento espontáneo que los de opción múltiple, acotando la idea con generally speaking.`,
        modelo: `Oral exams test spontaneous thinking better than multiple choice tests, at least generally speaking across language courses.`,
        nota: `Combinado con “at least” al final, afina el alcance de tu postura pedagógica con gran naturalidad.`
      }
    ]
  },
  {
    id: `i-hate-to-say-it`,
    chunk: `I hate to say it`,
    es: `me choca decirlo; aunque duela admitirlo`,
    tipo: `atenuador`,
    funcion: `opinion`,
    registro: `informal`,
    tema: `social`,
    nivel: 3,
    peso: 1,
    trampa: `Úsalo cuando vas a soltar una verdad incómoda de la que no te alegras, poniéndote emocionalmente del lado de quien escucha. Va casi siempre seguido de “but” o “though”.`,
    ejemplos: [
      {
        en: `I hate to say it, but Marina was right—this shortcut just put us behind three freight trucks.`,
        es: `Me choca decirlo, pero Marina tenía razón: este atajo nos acaba de meter detrás de tres tráileres.`,
        nota: `Convierte admitir un error propio en un momento simpático en lugar de tenso.`
      },
      {
        en: `Their new album has two good singles, though I hate to say it, the rest sounds super repetitive.`,
        es: `Su disco nuevo trae dos sencillos buenos, aunque duela admitirlo, el resto suena súper repetitivo.`,
        nota: `Deja ver que hablas como fan decepcionado y no como alguien que disfruta criticando.`
      }
    ],
    practica: [
      {
        consigna: `Adviértele con franqueza cariñosa a un buen amigo que su primo solo le llama cuando necesita dinero o un favor. Abre con I hate to say it.`,
        modelo: `I hate to say it, but your cousin only calls when he needs money or a favor.`,
        nota: `Amortigua una observación dura sobre familia mostrando que te incomoda tener que señalarlo.`
      },
      {
        consigna: `Admite ante tus compañeros de grupo musical que ensayaron toda la semana, pero que la otra banda sonó mucho más amarrada esta noche. Usa I hate to say it.`,
        modelo: `We practiced all week, though I hate to say it the other band sounded much tighter tonight.`,
        nota: `Expresa autocrítica honesta dentro del grupo sin que parezca deslealtad.`
      }
    ]
  }
]);
