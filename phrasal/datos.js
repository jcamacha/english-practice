/* phrasal verbs — dataset para la nube.
   Cada entrada: id estable, pv canónico, sentido en español, tipo gramatical,
   partícula, verbo base, contexto, si el sentido es literal o idiomático,
   nivel (1=A2, 2=B1, 3=B2), peso (tamaño en la nube) y material de estudio.

   Regla de contenido: dos ejemplos por verbo (complejos, con nota de por qué
   funcionan) y dos consignas de creación libre con modelo, nunca opción múltiple. */

window.PVERBS = [
  /* ---------- intransitivos ---------- */
  {
    id: `break-down`, pv: `break down`, es: `descomponerse (una máquina); venirse abajo (una persona)`,
    tipo: `intransitivo`, parte: `down`, base: `break`, tema: `viajes`, idiomatico: false,
    nivel: 2, peso: 3,
    trampa: `El sujeto es lo que falla, no hay objeto: “I broke down the car” no existe. Si tú provocaste la avería, usa break o damage, que sí son transitivos.`,
    ejemplos: [
      { en: `The van broke down on the shoulder of the highway, so we pushed it to the next exit.`,
        es: `La camioneta se descompuso en el acotamiento, así que la empujamos hasta la siguiente salida.`,
        nota: `“it” al final se refiere a la van, pero no es objeto de break down: es objeto de pushed. La prueba de que el verbo es intransitivo está en que no puedes decir “we broke down it”.` },
      { en: `She held it together during the meeting, but she broke down as soon as she got to the car.`,
        es: `Aguantó durante la reunión, pero se derrumbó en cuanto llegó al coche.`,
        nota: `Mismo verbo, sentido emocional: la partícula down ya sugiere caída. Lo que cambia la lectura es el contexto (llorar, colapsar), no la gramática.` }
    ],
    practica: [
      { consigna: `Cuenta un viaje que se arruinó porque falló el transporte. Usa break down y di en qué lugar estabas cuando pasó.`,
        modelo: `We were forty minutes from the airport when the bus broke down, and nobody in the group spoke enough English to explain it.`,
        nota: `Fíjate en el orden: primero el sujeto que falla, después las consecuencias. Nada de objeto entre break y down.` },
      { consigna: `Describe a alguien que aguantó mucho y al final se derrumbó. Usa la acepción emocional y marca el momento exacto.`,
        modelo: `He kept telling everyone he was fine, but he broke down the moment his mother asked how he was sleeping.`,
        nota: `“the moment” fija el instante del quiebre mejor que un “suddenly”, que suena a guion.` }
    ]
  },
  {
    id: `show-up`, pv: `show up`, es: `aparecer, presentarse (a menudo sin avisar o tarde)`,
    tipo: `intransitivo`, parte: `up`, base: `show`, tema: `trabajo`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `No lleva objeto: no existe “show up the meeting”. Ojo: show somebody up significa dejar a alguien en evidencia, y ese sí es separable (show him up).`,
    ejemplos: [
      { en: `Half the team showed up twenty minutes late, so we started without them.`,
        es: `La mitad del equipo llegó veinte minutos tarde, así que empezamos sin ellos.`,
        nota: `Sin objeto y sin preposición obligatoria. “to the meeting” sería posible, pero en inglés real se omite porque ya se entiende.` },
      { en: `Nobody expected him at the reunion, but he showed up anyway, with a bottle of wine and no explanations.`,
        es: `Nadie lo esperaba en la reunión, pero apareció de todos modos, con una botella de vino y sin explicaciones.`,
        nota: `“anyway” y “no explanations” le dan el matiz de aparición inesperada que separa show up de arrive.` }
    ],
    practica: [
      { consigna: `Escribe sobre alguien que faltó a una cita importante y luego apareció como si nada. Usa show up y un contraste de tiempos.`,
        modelo: `She promised to help with the move, never showed up, and texted me a week later asking for a favor.` },
      { consigna: `Describe una fiesta a la que llegó gente que nadie invitó. Usa show up dos veces, con sujetos distintos.`,
        modelo: `My cousin showed up with three friends, and then my ex showed up, so I spent the rest of the night in the kitchen.` }
    ]
  },
  {
    id: `get-up`, pv: `get up`, es: `levantarse (de la cama o de una silla)`,
    tipo: `intransitivo`, parte: `up`, base: `get`, tema: `casa`, idiomatico: false,
    nivel: 1, peso: 3,
    trampa: `Para “levantar a alguien” necesitas la versión separable: get somebody up → get him up. “Get up him” es error de principiante.`,
    ejemplos: [
      { en: `I get up at five on weekdays, which sounds heroic until you find out I'm asleep by nine.`,
        es: `Me levanto a las cinco entre semana, lo que suena heroico hasta que descubres que a las nueve ya estoy dormido.`,
        nota: `Presente simple porque es rutina; “on weekdays” es la marca temporal que lo hace natural.` },
      { en: `The dog got up, walked to the door, and looked at me until I understood.`,
        es: `El perro se levantó, caminó a la puerta y me miró hasta que entendí.`,
        nota: `Serie de pasados simples: got up describe un cambio de posición puntual, no un proceso.` }
    ],
    practica: [
      { consigna: `Cuenta a qué hora te levantas en el día que más te cuesta y qué haces antes de moverte de la cama.`,
        modelo: `On Mondays I get up at six, but I stay in bed for ten minutes arguing with my alarm before I actually move.` },
      { consigna: `Describe a alguien que se levantó de golpe al oír algo. Usa get up y explica qué oyó.`,
        modelo: `She got up the second she heard the gate, convinced her brother had finally come home.` }
    ]
  },
  {
    id: `go-out`, pv: `go out`, es: `salir (de fiesta, a cenar); apagarse (una luz)`,
    tipo: `intransitivo`, parte: `out`, base: `go`, tema: `relaciones`, idiomatico: false,
    nivel: 1, peso: 2,
    trampa: `Como intransitivo no lleva objeto: “go out the house” está mal. Se dice go out o leave the house. Y go out with someone ya es otra estructura: salir con alguien.`,
    ejemplos: [
      { en: `We went out for dinner on Friday and ended up walking home because the buses had stopped.`,
        es: `Salimos a cenar el viernes y acabamos caminando a casa porque los camiones ya no pasaban.`,
        nota: `“for dinner” indica el plan; “ended up + -ing” encadena la consecuencia sin necesidad de un conector.` },
      { en: `The lights went out in the middle of his presentation, and he kept talking as if nothing had happened.`,
        es: `Se fue la luz en medio de su presentación, y siguió hablando como si nada hubiera pasado.`,
        nota: `El sujeto es la luz, no él: por eso es intransitivo incluso en este segundo sentido.` }
    ],
    practica: [
      { consigna: `Escribe sobre un plan de fin de semana que cambió a mitad de la noche. Usa go out y una consecuencia inesperada.`,
        modelo: `We went out to celebrate the new job and came back at four in the morning, covered in glitter and with no memory of the karaoke.` },
      { consigna: `Cuenta una anécdota en la que se fue la luz en el peor momento posible. Usa go out con “the lights” como sujeto.`,
        modelo: `The lights went out just as she was about to cut the cake, so we sang happy birthday in the dark.` }
    ]
  },
  {
    id: `come-back`, pv: `come back`, es: `volver, regresar`,
    tipo: `intransitivo`, parte: `back`, base: `come`, tema: `viajes`, idiomatico: false,
    nivel: 1, peso: 3,
    trampa: `Sin lugar explícito funciona solo: “come back soon”. Con lugar, necesitas to: come back to Mexico. Y nunca “to home”: es come back home.`,
    ejemplos: [
      { en: `I came back from the trip with three kilos of coffee and a cold I still can't shake.`,
        es: `Volví del viaje con tres kilos de café y un resfriado que todavía no se me quita.`,
        nota: `“from the trip” marca el origen; back marca el regreso. Los dos juntos son redundantes pero naturales en inglés hablado.` },
      { en: `He left the room, came back with a folder, and put it on the table without a word.`,
        es: `Salió de la habitación, volvió con una carpeta y la puso sobre la mesa sin decir palabra.`,
        nota: `La secuencia de acciones en pasado simple es lo que da ritmo; back ya implica que el punto de partida es el mismo.` }
    ],
    practica: [
      { consigna: `Escribe sobre un viaje del que volviste cambiado o con algo que no esperabas traer. Usa come back y un detalle concreto.`,
        modelo: `She came back from Berlin with a tattoo, a job offer, and the calm of someone who had finally slept eight hours.` },
      { consigna: `Narra una escena en la que alguien sale y vuelve con un objeto importante. Usa come back y al menos dos acciones más.`,
        modelo: `He went down to the car, came back with the box, and left it on the kitchen table while we pretended not to look.` }
    ]
  },
  {
    id: `grow-up`, pv: `grow up`, es: `crecer, criarse; madurar`,
    tipo: `intransitivo`, parte: `up`, base: `grow`, tema: `relaciones`, idiomatico: false,
    nivel: 1, peso: 2,
    trampa: `No significa “criar”. Criar a alguien es bring up, que es transitivo y separable. “I grew up my kids” es un error clásico incluso en niveles altos.`,
    ejemplos: [
      { en: `I grew up in a town where the biggest event of the year was the harvest fair.`,
        es: `Crecí en un pueblo donde el acontecimiento del año era la feria de la cosecha.`,
        nota: `Aquí grow up describe tu propia infancia. Fíjate en la pasiva de la relativa: el foco está en el lugar, no en ti.` },
      { en: `She told him to grow up and stop blaming his parents for everything.`,
        es: `Le dijo que madurara y dejara de culpar a sus padres de todo.`,
        nota: `En imperativo, grow up es una regañina hecha y derecha. El tono no viene de la partícula, viene del contexto.` }
    ],
    practica: [
      { consigna: `Escribe dos frases sobre dónde creciste y qué había allí que hoy no existe. Usa grow up en la primera.`,
        modelo: `I grew up fifteen minutes from the beach, back when the road was still dirt. The arcade closed years ago, but I still look for it every time I go back.` },
      { consigna: `Escribe una frase en la que le digas a alguien, con tus palabras, que madure. Usa grow up.`,
        modelo: `You can't keep calling your sister a liar every time she disagrees with you; grow up and talk to her.` }
    ]
  },
  {
    id: `give-up`, pv: `give up`, es: `rendirse; dejar un hábito`,
    tipo: `intransitivo`, parte: `up`, base: `give`, tema: `salud`, idiomatico: true,
    nivel: 2, peso: 3,
    trampa: `Como “rendirse” no lleva objeto: “I gave up” ya está completo. Como “dejar un hábito” sí lo lleva: give up smoking, con verbo en -ing. Con pronombre en ese segundo uso: give it up.`,
    ejemplos: [
      { en: `After three failed attempts, he gave up and sold the piano.`,
        es: `Después de tres intentos fallidos, se rindió y vendió el piano.`,
        nota: `“and sold” confirma que el verbo cerró la historia: no hay objeto esperando después de up.` },
      { en: `She gave up sugar for a month and discovered that she mostly missed the ritual, not the taste.`,
        es: `Dejó el azúcar por un mes y descubrió que extrañaba el ritual, no el sabor.`,
        nota: `Aquí sugar es el objeto. Como es sustantivo, también cabría “gave sugar up”, pero con pronombre sería obligatorio: “gave it up”.` }
    ],
    practica: [
      { consigna: `Escribe sobre algo que abandonaste después de intentarlo varias veces. Usa give up como intransitivo.`,
        modelo: `I tried to learn the guitar three times, and I gave up every time my fingers started to hurt.` },
      { consigna: `Cuenta qué hábito dejó alguien y qué descubrió al dejarlo. Usa give up + sustantivo o verbo en -ing.`,
        modelo: `He gave up checking his phone before breakfast and found that he was less angry by nine in the morning.` }
    ]
  },
  {
    id: `turn-up`, pv: `turn up`, es: `aparecer (a menudo sin avisar); subir el volumen`,
    tipo: `intransitivo`, parte: `up`, base: `turn`, tema: `relaciones`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `Como “aparecer” es intransitivo y algo inesperado. Como “subir el volumen” es separable: turn it up. El contexto decide cuál de los dos estás usando.`,
    ejemplos: [
      { en: `The keys turned up in the freezer, which says a lot about the week we'd had.`,
        es: `Las llaves aparecieron en el congelador, lo que dice mucho de la semana que llevábamos.`,
        nota: `Con cosas, turn up suele ser “aparecer tras haberse perdido”. Con personas, es “llegar sin avisar”.` },
      { en: `He turned up at the wedding in jeans, and somehow that became the story everyone told.`,
        es: `Apareció en la boda en jeans, y de algún modo eso se convirtió en la historia que todos contaban.`,
        nota: `“at the wedding” es el lugar donde aparece, no el objeto. No puedes decir “he turned up the wedding”.` }
    ],
    practica: [
      { consigna: `Cuenta dónde apareció algo que llevabas días buscando. Usa turn up con la cosa como sujeto.`,
        modelo: `My passport turned up inside a book I hadn't opened since the last trip, which is exactly where I should have looked first.` },
      { consigna: `Describe a alguien que llegó sin avisar a un evento. Usa turn up y explica cómo reaccionó la gente.`,
        modelo: `My uncle turned up at the graduation with a camera and no invitation, and my mother spent ten minutes deciding whether to hug him.` }
    ]
  },
  {
    id: `take-off`, pv: `take off`, es: `despegar; quitarse (ropa); despegar en el trabajo`,
    tipo: `intransitivo`, parte: `off`, base: `take`, tema: `viajes`, idiomatico: false,
    nivel: 2, peso: 3,
    trampa: `Como “despegar” es intransitivo: the plane took off. Como “quitarse algo” es separable y con pronombre es obligatorio el medio: take it off, nunca “take off it”.`,
    ejemplos: [
      { en: `The plane took off forty minutes late, but the pilot made up most of the time over the Atlantic.`,
        es: `El avión despegó cuarenta minutos tarde, pero el piloto recuperó casi todo el tiempo sobre el Atlántico.`,
        nota: `Compara con make up: aquí significa recuperar tiempo, no inventar. Dos phrasal verbs en una sola frase, y ninguno lleva objeto directo propio.` },
      { en: `Take your shoes off before you walk on that rug, or my mother will never let me hear the end of it.`,
        es: `Quítate los zapatos antes de pisar esa alfombra, o mi madre no me lo va a dejar pasar nunca.`,
        nota: `Imperativo separable con el objeto en medio. “Take off your shoes” también es correcto; lo que no existe es “take off them”.` }
    ],
    practica: [
      { consigna: `Escribe sobre un vuelo que salió tarde pero llegó a tiempo. Usa take off y una consecuencia.`,
        modelo: `We took off an hour late because of the storm, and the pilot still landed early enough for me to catch the last train.` },
      { consigna: `Da una instrucción doméstica con un objeto que se quita. Usa take off con el objeto en medio.`,
        modelo: `Take that jacket off before you sit on the sofa; it's still wet from the rain.` }
    ]
  },
  {
    id: `check-in`, pv: `check in`, es: `registrarse (hotel, vuelo); avisar que estás bien`,
    tipo: `intransitivo`, parte: `in`, base: `check`, tema: `viajes`, idiomatico: false,
    nivel: 2, peso: 2,
    trampa: `No lo confundas con check out (dejar el hotel o investigar algo). Con lugar explícito: check in at the desk, o check into a hotel (ahí sí hay preposición).`,
    ejemplos: [
      { en: `We checked in at the desk, dropped our bags, and went straight out for food.`,
        es: `Nos registramos en la recepción, dejamos las maletas y salimos directo a comer.`,
        nota: `“at the desk” es el punto de registro, no el objeto. La secuencia de tres pasados simples marca la rapidez.` },
      { en: `Text me when you land; I want you to check in before you get in the taxi.`,
        es: `Mándame un mensaje cuando aterrices; quiero que avises antes de subir al taxi.`,
        nota: `Segundo sentido: avisar que estás bien. Sin objeto y sin lugar, solo el acto de reportarte.` }
    ],
    practica: [
      { consigna: `Narra tu llegada a un hotel o aeropuerto en tres pasos. Usa check in y dos acciones más en pasado.`,
        modelo: `We checked in at midnight, argued about the room, and fell asleep before we could unpack.` },
      { consigna: `Pide a alguien que te avise cuando llegue a su destino. Usa check in y un límite de tiempo claro.`,
        modelo: `Check in as soon as you get to the hostel, even if it's just a photo of the door.` }
    ]
  },
  {
    id: `hang-up`, pv: `hang up`, es: `colgar el teléfono`,
    tipo: `intransitivo`, parte: `up`, base: `hang`, tema: `tele`, idiomatico: false,
    nivel: 1, peso: 3,
    trampa: `Con objeto es separable: hang up the phone / hang the phone up / hang it up. “Hang up it” está mal. Y hang out es pasar el rato, nada que ver.`,
    ejemplos: [
      { en: `She hung up before I could explain, so I called her back twice.`,
        es: `Colgó antes de que pudiera explicarme, así que la llamé de vuelta dos veces.`,
        nota: `Sin objeto: el acto de cortar la llamada se completa con up. Fíjate en call back en la segunda mitad, otro phrasal verb con partícula.` },
      { en: `Don't hang up on me, I'm not done talking.`,
        es: `No me cuelgues, no he terminado de hablar.`,
        nota: `“hang up on someone” añade la preposición on: cortarle la llamada a alguien. Es la forma natural de expresar el enfado.` }
    ],
    practica: [
      { consigna: `Escribe sobre una llamada que terminó mal. Usa hang up y di qué pasó después.`,
        modelo: `He hung up in the middle of my sentence, and I sat there for a minute deciding whether to call back or let him cool off.` },
      { consigna: `Pide a alguien, con tus palabras, que no te corte la llamada. Usa hang up on.`,
        modelo: `Listen to me for thirty seconds before you hang up on me; you owe me that much.` }
    ]
  },
  {
    id: `wake-up`, pv: `wake up`, es: `despertarse; despertar a alguien`,
    tipo: `intransitivo`, parte: `up`, base: `wake`, tema: `casa`, idiomatico: false,
    nivel: 1, peso: 3,
    trampa: `Como intransitivo: I woke up at six. Con objeto es separable y el pronombre va en medio: wake me up, nunca “wake up me”.`,
    ejemplos: [
      { en: `I woke up before the alarm and spent twenty minutes trying to remember what I'd been dreaming.`,
        es: `Me desperté antes de que sonara la alarma y pasé veinte minutos intentando recordar qué había soñado.`,
        nota: `“before the alarm” es una subordinada sin verbo explícito: se sobreentiende went off. Muy común en inglés hablado.` },
      { en: `The noise from the street woke the baby up, and that was the end of our quiet evening.`,
        es: `El ruido de la calle despertó al bebé, y ahí se acabó nuestra noche tranquila.`,
        nota: `Aquí el objeto está en medio. “Woke up the baby” también vale, pero con pronombre solo hay una opción: woke her up.` }
    ],
    practica: [
      { consigna: `Escribe sobre un ruido que te despertó. Usa wake up y explica qué hiciste después.`,
        modelo: `A truck idled under my window at four in the morning and woke me up, so I made coffee and gave up on sleep.` },
      { consigna: `Pide a alguien que te despierte a una hora concreta, con una razón. Usa wake up con el pronombre en medio.`,
        modelo: `Wake me up at six thirty, even if I tell you to go away; my train leaves at seven.` }
    ]
  },

  /* ---------- transitivos separables ---------- */
  {
    id: `turn-off`, pv: `turn off`, es: `apagar (un aparato, una luz)`,
    tipo: `separable`, parte: `off`, base: `turn`, tema: `casa`, idiomatico: false,
    nivel: 1, peso: 3,
    trampa: `Con pronombre, siempre en medio: turn it off. “Turn off it” suena mal en inglés moderno y en un examen se marca como error.`,
    ejemplos: [
      { en: `Turn the router off for thirty seconds and then plug it back in; that fixes half of your problems.`,
        es: `Apaga el router treinta segundos y vuelve a enchufarlo; eso arregla la mitad de tus problemas.`,
        nota: `Dos posiciones válidas con sustantivo: “turn the router off” o “turn off the router”. La primera suena un poco más natural con objetos largos.` },
      { en: `He forgot to turn off the stove before leaving, and spent the whole day imagining the worst.`,
        es: `Olvidó apagar la estufa antes de salir y se pasó el día imaginando lo peor.`,
        nota: `Aquí el objeto va al final porque la frase ya carga bastante información antes. El orden largo se reserva para lo importante.` }
    ],
    practica: [
      { consigna: `Da una instrucción para apagar un aparato antes de salir de casa. Usa turn off y un pronombre.`,
        modelo: `Turn it off before you lock the door; the fan has been running since yesterday.` },
      { consigna: `Cuenta algo que olvidaste apagar y las consecuencias. Usa turn off con el objeto en medio o al final.`,
        modelo: `I forgot to turn the iron off, drove twenty minutes, and turned around with my heart in my throat.` }
    ]
  },
  {
    id: `turn-on`, pv: `turn on`, es: `encender (un aparato, una luz)`,
    tipo: `separable`, parte: `on`, base: `turn`, tema: `casa`, idiomatico: false,
    nivel: 1, peso: 3,
    trampa: `Con pronombre en medio: turn it on. Y cuidado con el sentido sexual de turn somebody on; en contexto técnico no hay problema, pero conviene saberlo.`,
    ejemplos: [
      { en: `She turned on the light, saw the mess, and turned it off again.`,
        es: `Encendió la luz, vio el desastre y la apagó otra vez.`,
        nota: `El mismo verbo con dos partículas opuestas en una frase: el contraste se entiende sin conectores.` },
      { en: `The generator turns on automatically when the power fails.`,
        es: `El generador se enciende solo cuando falla la corriente.`,
        nota: `Con sujeto máquina y sin agente, el presente simple describe una función, no una acción puntual.` }
    ],
    practica: [
      { consigna: `Describe una escena doméstica con una luz que se enciende y algo que se ve. Usa turn on y un pronombre.`,
        modelo: `He turned on the kitchen light and found the cat sitting in the middle of a broken plate, extremely pleased with herself.` },
      { consigna: `Explica qué aparato se enciende solo en tu casa y cuándo. Usa turn on sin objeto explícito de persona.`,
        modelo: `The hallway light turns on when the sensor picks up movement, which is why the cat can wake the whole building at three in the morning.` }
    ]
  },
  {
    id: `pick-up`, pv: `pick up`, es: `recoger a alguien/algo; contestar el teléfono; aprender algo al vuelo`,
    tipo: `separable`, parte: `up`, base: `pick`, tema: `tele`, idiomatico: true,
    nivel: 2, peso: 3,
    trampa: `Con pronombre siempre en medio: pick it up. El significado lo decide el objeto: pick up the kids (recoger), pick up the phone (contestar), pick up Spanish (aprender).`,
    ejemplos: [
      { en: `I'll pick you up at seven, so be outside and don't make me circle the block.`,
        es: `Te recojo a las siete, así que sal y no me hagas dar vueltas a la manzana.`,
        nota: `“you” es pronombre, y por eso va en medio: pick you up. Es la prueba más rápida para saber si un separable está bien construido.` },
      { en: `He picked up enough Portuguese on the job to argue with the foreman.`,
        es: `Aprendió suficiente portugués en el trabajo como para discutir con el capataz.`,
        nota: `Tercer sentido: aprender sin estudiar formalmente. “enough Portuguese” es el objeto, y va en medio porque es largo.` }
    ],
    practica: [
      { consigna: `Escribe un mensaje para coordinar que alguien te recoja. Usa pick up con un pronombre.`,
        modelo: `Can you pick me up at the corner instead? The street is closed and the driver won't wait.` },
      { consigna: `Cuenta algo que aprendiste sin darte cuenta, por exposición. Usa pick up y di dónde fue.`,
        modelo: `I picked up most of my kitchen Spanish from the cooks at the restaurant, not from the app I paid for.` }
    ]
  },
  {
    id: `put-off`, pv: `put off`, es: `posponer; desanimar a alguien`,
    tipo: `separable`, parte: `off`, base: `put`, tema: `trabajo`, idiomatico: true,
    nivel: 3, peso: 2,
    trampa: `“Posponer” es separable: put it off. “Desanimar” también: the price put me off (me quitó las ganas). En pasiva puede parecer intransitivo: the meeting was put off.`,
    ejemplos: [
      { en: `We kept putting the decision off until the deadline made it for us.`,
        es: `Fuimos posponiendo la decisión hasta que el plazo la tomó por nosotros.`,
        nota: `“kept + -ing” alarga la procrastinación; el objeto “the decision” va en medio, y el verbo queda como putting off.` },
      { en: `The price tag put me off, even though the jacket fit perfectly.`,
        es: `El precio me quitó las ganas, aunque la chamarra me quedaba perfecta.`,
        nota: `Aquí no es posponer: es enfriar el interés. Con persona como objeto, el pronombre va en medio obligatoriamente.` }
    ],
    practica: [
      { consigna: `Cuenta una decisión que fuiste posponiendo hasta que ya no hubo opción. Usa put off con el objeto en medio.`,
        modelo: `I put the dentist off for two years, and by the time I went, the small filling had become a much more expensive conversation.` },
      { consigna: `Describe algo que te quitó las ganas de comprar o de hacer algo. Usa put off con persona como objeto.`,
        modelo: `The reviews were good, but the photos of the room put me off completely.` }
    ]
  },
  {
    id: `call-off`, pv: `call off`, es: `cancelar (un evento, una búsqueda)`,
    tipo: `separable`, parte: `off`, base: `call`, tema: `trabajo`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `Separa con pronombre: call it off. No lo confundas con call back (devolver la llamada) ni con call out (reprender o llamar a alguien).`,
    ejemplos: [
      { en: `They called off the search at dusk because the fog made the cliffs too dangerous.`,
        es: `Cancelaron la búsqueda al anochecer porque la niebla hacía los acantilados demasiado peligrosos.`,
        nota: `“the search” va en medio; también valdría “called the search off”. Con un pronombre, solo hay una opción: called it off.` },
      { en: `The wedding was called off three weeks before the date, and the deposits were the least of their problems.`,
        es: `La boda se canceló tres semanas antes de la fecha, y los depósitos fueron el menor de sus problemas.`,
        nota: `En pasiva, el objeto pasa a sujeto y la partícula se queda pegada al verbo: was called off.` }
    ],
    practica: [
      { consigna: `Escribe sobre un plan que se canceló a última hora y por qué. Usa call off en pasiva o con pronombre.`,
        modelo: `The picnic was called off an hour before we left, so we ate the sandwiches in the car and pretended it was fine.` },
      { consigna: `Cuenta que alguien canceló algo que tú esperabas. Usa call off con el objeto en medio.`,
        modelo: `She called the trip off the night before, and I spent the weekend with a packed bag in the hallway.` }
    ]
  },
  {
    id: `give-back`, pv: `give back`, es: `devolver (un objeto)`,
    tipo: `separable`, parte: `back`, base: `give`, tema: `casa`, idiomatico: false,
    nivel: 1, peso: 2,
    trampa: `Con pronombre en medio: give it back. No sirve para devolver llamadas: eso es call back.`,
    ejemplos: [
      { en: `I gave the book back to him two years late, with an apology note inside.`,
        es: `Le devolví el libro dos años tarde, con una nota de disculpa dentro.`,
        nota: `“back to him”: el objeto en medio y el receptor con to. También cabría “gave him back the book”, con el receptor antes.` },
      { en: `The company promised to give back the deposit within ten business days.`,
        es: `La empresa prometió devolver el depósito en diez días hábiles.`,
        nota: `Aquí el receptor no aparece porque se sobreentiende. Si lo pones, necesitas to: give the deposit back to us.` }
    ],
    practica: [
      { consigna: `Escribe sobre algo que devolviste tarde. Usa give back con el objeto en medio.`,
        modelo: `I gave the drill back to my neighbor six months later, and he had already bought a new one.` },
      { consigna: `Pide que te devuelvan algo, con una fecha. Usa give back y el receptor.`,
        modelo: `Give me back the keys before you leave; I'm not chasing you across the city again.` }
    ]
  },
  {
    id: `call-back`, pv: `call back`, es: `devolver la llamada`,
    tipo: `separable`, parte: `back`, base: `call`, tema: `tele`, idiomatico: false,
    nivel: 1, peso: 3,
    trampa: `Con pronombre en medio: call me back. “Call back me” está mal. Back siempre implica regreso: la llamada va de vuelta.`,
    ejemplos: [
      { en: `She said she'd call me back after the meeting, and I'm still waiting.`,
        es: `Dijo que me devolvería la llamada después de la junta, y sigo esperando.`,
        nota: `“call me back” con el pronombre en medio. El futuro con would expresa la promesa desde el pasado.` },
      { en: `I called back three times, but the line was busy every time.`,
        es: `Devolví la llamada tres veces, pero la línea estaba ocupada todas las veces.`,
        nota: `Sin objeto explícito porque ya se sabe a quién. Back basta para marcar que la llamada es de vuelta.` }
    ],
    practica: [
      { consigna: `Escribe un mensaje pidiendo que te devuelvan la llamada, con una razón concreta. Usa call back con pronombre.`,
        modelo: `Call me back when you get this, even if it's late; the bank needs an answer before nine tomorrow.` },
      { consigna: `Cuenta una situación en la que devolviste una llamada y salió mal. Usa call back.`,
        modelo: `I called back as soon as I saw the missed call, and spent forty minutes explaining a charge I didn't recognize.` }
    ]
  },
  {
    id: `throw-away`, pv: `throw away`, es: `tirar, desechar`,
    tipo: `separable`, parte: `away`, base: `throw`, tema: `casa`, idiomatico: false,
    nivel: 1, peso: 2,
    trampa: `Con pronombre en medio: throw it away. throw up es vomitar; throw out es tirar o echar a alguien. Tres verbos, tres historias distintas.`,
    ejemplos: [
      { en: `Don't throw away the receipt; the warranty is worthless without it.`,
        es: `No tires el recibo; la garantía no vale nada sin él.`,
        nota: `Con “the receipt” también cabría “throw the receipt away”. El imperativo negativo con don't es la forma natural de advertir.` },
      { en: `He threw away a decade of letters in one afternoon.`,
        es: `Tiró una década de cartas en una tarde.`,
        nota: `Aquí el objeto es largo y el verbo es un solo bloque. La decisión de tirar se cuenta en pasado simple, sin dramatismo.` }
    ],
    practica: [
      { consigna: `Cuenta algo que tiraste sin querer y lamentaste. Usa throw away con pronombre.`,
        modelo: `I threw it away thinking it was an old flyer, and then spent an hour digging through the recycling bin.` },
      { consigna: `Da un consejo sobre qué no tirar nunca. Usa throw away y una consecuencia.`,
        modelo: `Don't throw away the boxes when you move; you'll need them again sooner than you think.` }
    ]
  },
  {
    id: `write-down`, pv: `write down`, es: `anotar, apuntar`,
    tipo: `separable`, parte: `down`, base: `write`, tema: `trabajo`, idiomatico: false,
    nivel: 1, peso: 2,
    trampa: `Con pronombre en medio: write it down. write up es redactar formalmente algo; write off es descartar o dar por perdido.`,
    ejemplos: [
      { en: `Write down the address; you won't have signal down there.`,
        es: `Apunta la dirección; ahí abajo no vas a tener señal.`,
        nota: `“down there” es un juego con la partícula down: no tienen relación gramatical, solo suenan bien juntos.` },
      { en: `She wrote my number down on the back of a ticket and then lost it.`,
        es: `Apunta mi número en el reverso de un boleto y luego lo perdió.`,
        nota: `“my number” en medio: wrote my number down. También cabría “wrote down my number”, pero el pronombre nunca se pospone.` }
    ],
    practica: [
      { consigna: `Escribe una instrucción para no olvidar algo importante. Usa write down con pronombre.`,
        modelo: `Write it down before you hang up; you always think you'll remember, and you never do.` },
      { consigna: `Cuenta algo que anotaste y luego perdiste. Usa write down.`,
        modelo: `I wrote the address down on a napkin, and the napkin was gone by the time the taxi arrived.` }
    ]
  },
  {
    id: `look-up`, pv: `look up`, es: `buscar información (en una fuente)`,
    tipo: `separable`, parte: `up`, base: `look`, tema: `tele`, idiomatico: true,
    nivel: 2, peso: 3,
    trampa: `Para información es separable: look it up. look for es buscar un objeto perdido; look up implica consultar una fuente: diccionario, internet, un registro.`,
    ejemplos: [
      { en: `Look it up before you argue with him; he's never wrong about the year.`,
        es: `Búscalo antes de discutir con él; nunca se equivoca con el año.`,
        nota: `“it” en medio es obligatorio. Si dices “look up it”, el oído angloparlante lo detecta de inmediato.` },
      { en: `I looked up the word and found out I'd been using it wrong for years.`,
        es: `Busqué la palabra y descubrí que llevaba años usándola mal.`,
        nota: `Aquí el objeto va al final por ser largo. La fuente se sobreentiende; si quieres explicitarla: looked it up in the dictionary.` }
    ],
    practica: [
      { consigna: `Cuenta una palabra o dato que tuviste que buscar por una discusión. Usa look up con pronombre.`,
        modelo: `We argued about who directed that film for ten minutes, and then I looked it up and had to apologize.` },
      { consigna: `Recomienda consultar algo antes de decidir. Usa look up y di dónde.`,
        modelo: `Look up the address in the city registry before you pay the deposit; half of those listings are fake.` }
    ]
  },
  {
    id: `figure-out`, pv: `figure out`, es: `descifrar, entender algo complicado`,
    tipo: `separable`, parte: `out`, base: `figure`, tema: `trabajo`, idiomatico: true,
    nivel: 3, peso: 2,
    trampa: `Con pronombre en medio: figure it out. Muy común en imperativo con tono de “arréglatelas”. No lleva preposición: nunca “figure out about”.`,
    ejemplos: [
      { en: `It took me a while to figure out why the invoice didn't add up.`,
        es: `Me tomó un rato descifrar por qué la factura no cuadraba.`,
        nota: `“figure out” + subordinada con why: el objeto es toda la pregunta implícita, y por eso no se separa.` },
      { en: `She figured the password out in ten minutes, which was a bit worrying.`,
        es: `Descifró la contraseña en diez minutos, lo que era un poco preocupante.`,
        nota: `“the password” en medio. Con pronombre sería “figured it out”, sin excepción.` }
    ],
    practica: [
      { consigna: `Cuenta algo que tardaste en entender y cómo lo resolviste. Usa figure out.`,
        modelo: `It took me three calls to figure out that the charge was for a subscription I cancelled last year.` },
      { consigna: `Escribe una frase en la que le digas a alguien que se las arregle solo. Usa figure out con pronombre.`,
        modelo: `You're the one who booked the ticket; figure it out and tell me where to be on Monday.` }
    ]
  },
  {
    id: `set-up`, pv: `set up`, es: `montar, configurar, organizar`,
    tipo: `separable`, parte: `up`, base: `set`, tema: `tele`, idiomatico: true,
    nivel: 2, peso: 3,
    trampa: `Con pronombre en medio: set it up. También significa tender una trampa o incriminar a alguien (set somebody up), y ahí el pronombre va en medio sí o sí.`,
    ejemplos: [
      { en: `He set up the projector while I dealt with the coffee machine.`,
        es: `Él montó el proyector mientras yo me ocupaba de la cafetera.`,
        nota: `Dos acciones en paralelo con while. “the projector” puede ir en medio o al final: set the projector up.` },
      { en: `They set me up with a mentor, and it changed the way I work.`,
        es: `Me consiguieron un mentor, y eso cambió mi forma de trabajar.`,
        nota: `“set somebody up with something” es la estructura para conseguirle algo a alguien. El pronombre va en medio obligatoriamente.` }
    ],
    practica: [
      { consigna: `Describe cómo preparaste un espacio de trabajo o un equipo. Usa set up y dos detalles.`,
        modelo: `I set up the desk by the window, plugged in the monitor, and immediately realized the light was terrible.` },
      { consigna: `Cuenta cómo alguien te consiguió una oportunidad. Usa set up with.`,
        modelo: `My old boss set me up with an interview at a studio, and I spent the whole night rehearsing answers.` }
    ]
  },
  {
    id: `fill-out`, pv: `fill out`, es: `llenar un formulario`,
    tipo: `separable`, parte: `out`, base: `fill`, tema: `trabajo`, idiomatico: false,
    nivel: 1, peso: 2,
    trampa: `En inglés británico se dice fill in. Con pronombre: fill it out. No confundas con fill up, que es llenar un tanque o un vaso.`,
    ejemplos: [
      { en: `Fill out the second page and sign at the bottom, or they'll send it back.`,
        es: `Llena la segunda página y firma abajo, o te lo devuelven.`,
        nota: `“sign at the bottom” añade la instrucción exacta. En formularios, el imperativo es la norma.` },
      { en: `I filled the form out twice because the first time I used the wrong pen.`,
        es: `Llené el formulario dos veces porque la primera vez usé la pluma equivocada.`,
        nota: `Objeto en medio: filled the form out. Con pronombre sería “filled it out”; con el objeto al final, “filled out the form”.` }
    ],
    practica: [
      { consigna: `Escribe una instrucción para completar un trámite, con dos pasos. Usa fill out y un pronombre.`,
        modelo: `Fill it out in black ink, sign the last page, and keep a copy before you hand it over.` },
      { consigna: `Cuenta un trámite que tuviste que repetir. Usa fill out y explica por qué.`,
        modelo: `I filled out the visa form three times because the dates kept changing while I waited for the invitation letter.` }
    ]
  },
  {
    id: `hand-in`, pv: `hand in`, es: `entregar (un trabajo, una renuncia)`,
    tipo: `separable`, parte: `in`, base: `hand`, tema: `trabajo`, idiomatico: false,
    nivel: 1, peso: 2,
    trampa: `Con pronombre en medio: hand it in. hand out es repartir, y se confunden en exámenes con una sola letra de diferencia.`,
    ejemplos: [
      { en: `Hand in your essay by Friday or lose ten percent.`,
        es: `Entrega tu ensayo antes del viernes o pierdes diez por ciento.`,
        nota: `Sin pronombre, el objeto va al final: hand in your essay. La advertencia con or es típica de instrucciones académicas.` },
      { en: `She handed her resignation in on a Monday, which everybody found strangely satisfying.`,
        es: `Entregó su renuncia un lunes, lo que a todo el mundo le pareció extrañamente satisfactorio.`,
        nota: `“her resignation” en medio: handed her resignation in. Suena más natural que “handed in her resignation” cuando el objeto es abstracto.` }
    ],
    practica: [
      { consigna: `Escribe la frase con la que entregarías un trabajo, con fecha límite. Usa hand in.`,
        modelo: `I handed the report in at 11:58 p.m., which is technically still Thursday.` },
      { consigna: `Cuenta una vez que entregaste algo tarde. Usa hand in y una reacción.`,
        modelo: `He handed his notice in on the day of the audit, and nobody blamed him.` }
    ]
  },
  {
    id: `sort-out`, pv: `sort out`, es: `resolver, arreglar (un problema, un desorden)`,
    tipo: `separable`, parte: `out`, base: `sort`, tema: `trabajo`, idiomatico: true,
    nivel: 3, peso: 2,
    trampa: `Muy británico y muy útil: sort it out. Con pronombre en medio. No significa “clasificar” en el sentido de ordenar una lista; para eso es sort (sin out).`,
    ejemplos: [
      { en: `Don't worry about the paperwork; I'll sort it out this afternoon.`,
        es: `No te preocupes por el papeleo; yo lo resuelvo esta tarde.`,
        nota: `“it” en medio. El futuro con will aquí no es predicción, es compromiso: por eso suena tranquilizador.` },
      { en: `We need to sort out who's paying for what before the trip.`,
        es: `Tenemos que aclarar quién paga qué antes del viaje.`,
        nota: `El objeto es una subordinada con who. Por eso no se puede separar: la partícula queda al final del bloque.` }
    ],
    practica: [
      { consigna: `Ofrece resolver un problema doméstico o administrativo. Usa sort out con pronombre.`,
        modelo: `Leave the invoice with me; I'll sort it out with the bank tomorrow morning.` },
      { consigna: `Plantea algo que hay que aclarar antes de un viaje o un proyecto. Usa sort out + subordinada.`,
        modelo: `Before we book anything, we need to sort out who's driving and who's pretending they can't.` }
    ]
  },
  {
    id: `bring-up`, pv: `bring up`, es: `sacar un tema; criar a alguien`,
    tipo: `separable`, parte: `up`, base: `bring`, tema: `relaciones`, idiomatico: true,
    nivel: 3, peso: 2,
    trampa: `Dos sentidos con el mismo verbo: “sacar un tema” (bring it up) y “criar” (bring up three kids / bring them up). En ambos el pronombre va en medio.`,
    ejemplos: [
      { en: `Nobody wanted to bring up the budget, so we talked about the weather for an hour.`,
        es: `Nadie quería sacar el tema del presupuesto, así que hablamos del clima durante una hora.`,
        nota: `“bring up the budget” también vale; con pronombre, “bring it up”. El verbo describe introducir un tema incómodo.` },
      { en: `She was brought up by her grandmother in a house with more books than furniture.`,
        es: `La crió su abuela en una casa con más libros que muebles.`,
        nota: `Pasiva: was brought up by. Cuando el sentido es criar, la pasiva es muy común y suena natural.` }
    ],
    practica: [
      { consigna: `Escribe sobre una conversación en la que nadie se atrevía a mencionar un tema. Usa bring up.`,
        modelo: `Someone finally brought up the rent, and the table went quiet in a way that told you everything.` },
      { consigna: `Cuenta quién te crió o dónde creciste, en pasiva. Usa bring up.`,
        modelo: `I was brought up by my aunt in a flat above a bakery, which explains my relationship with bread.` }
    ]
  },
  {
    id: `work-out`, pv: `work out`, es: `resolver; hacer ejercicio; salir bien`,
    tipo: `separable`, parte: `out`, base: `work`, tema: `salud`, idiomatico: true,
    nivel: 2, peso: 3,
    trampa: `Tres comportamientos: “salir bien” es intransitivo (it worked out); “resolver” es separable (work it out); “hacer ejercicio” no lleva objeto (I work out).`,
    ejemplos: [
      { en: `Things worked out better than we expected, considering how badly the meeting started.`,
        es: `Las cosas salieron mejor de lo que esperábamos, considerando lo mal que empezó la junta.`,
        nota: `Intransitivo: el sujeto es “things”, no hay objeto. “Work out” aquí es resultado, no esfuerzo.` },
      { en: `I work out three times a week, mostly so I can keep eating bread.`,
        es: `Hago ejercicio tres veces por semana, sobre todo para poder seguir comiendo pan.`,
        nota: `Sin objeto y en presente simple: es un hábito. El “mostly so I can” da la motivación real, no la de folleto.` }
    ],
    practica: [
      { consigna: `Cuenta un problema que se resolvió mejor de lo esperado. Usa work out como intransitivo.`,
        modelo: `We lost the reservation, but it worked out: the restaurant next door was cheaper and had a table by the window.` },
      { consigna: `Describe tu relación con el ejercicio, con honestidad. Usa work out y una razón poco heroica.`,
        modelo: `I work out twice a week, mainly because it's the only hour I get to listen to music without anyone asking me anything.` }
    ]
  },
  {
    id: `shut-down`, pv: `shut down`, es: `apagar (un equipo); cerrar (una empresa, un sistema)`,
    tipo: `separable`, parte: `down`, base: `shut`, tema: `tele`, idiomatico: false,
    nivel: 2, peso: 2,
    trampa: `Separa al apagar un equipo: shut it down. Es intransitivo cuando algo deja de funcionar por completo: the plant shut down in 2009.`,
    ejemplos: [
      { en: `Shut the laptop down properly; you keep losing your unsaved work.`,
        es: `Apaga la laptop como se debe; sigues perdiendo lo que no guardas.`,
        nota: `Con objeto en medio. “shut down the laptop” también es correcto; con pronombre, solo “shut it down”.` },
      { en: `The plant shut down in 2009, and the town never recovered.`,
        es: `La planta cerró en 2009, y el pueblo nunca se recuperó.`,
        nota: `Sin objeto: la planta es el sujeto que deja de operar. Este uso es clave en noticias económicas.` }
    ],
    practica: [
      { consigna: `Da una instrucción para apagar un equipo correctamente. Usa shut down con pronombre.`,
        modelo: `Shut it down from the menu, not by holding the button; you've corrupted two drives that way.` },
      { consigna: `Cuenta el cierre de un negocio o servicio y su efecto. Usa shut down como intransitivo.`,
        modelo: `The only supermarket in the village shut down last winter, and now the nearest food is a forty-minute bus ride away.` }
    ]
  },

  /* ---------- transitivos inseparables ---------- */
  {
    id: `look-for`, pv: `look for`, es: `buscar (algo perdido o a alguien)`,
    tipo: `inseparable`, parte: `for`, base: `look`, tema: `casa`, idiomatico: false,
    nivel: 1, peso: 3,
    trampa: `Nunca separes: look for my keys, no “look my keys for”. Y no confundas con look after (cuidar), look into (investigar) ni look up (consultar).`,
    ejemplos: [
      { en: `I've been looking for my glasses for ten minutes, and they're on my head.`,
        es: `Llevo diez minutos buscando mis lentes, y los tengo en la cabeza.`,
        nota: `Presente perfecto continuo porque la búsqueda sigue abierta. El objeto va después de for, siempre.` },
      { en: `They're looking for someone who can start immediately and doesn't mind night shifts.`,
        es: `Buscan a alguien que pueda empezar de inmediato y no le importen los turnos nocturnos.`,
        nota: `“someone who...” es el objeto: toda la relativa va después de for. Separarlo sería imposible, no solo incorrecto.` }
    ],
    practica: [
      { consigna: `Describe algo que buscaste por toda la casa y dónde estaba. Usa look for y un tiempo continuo.`,
        modelo: `I spent the morning looking for the spare key, and it was in the drawer I'd already checked twice.` },
      { consigna: `Escribe un anuncio breve de alguien que buscan para un trabajo. Usa look for.`,
        modelo: `We're looking for a cook who can work weekends and doesn't panic when the gas runs out.` }
    ]
  },
  {
    id: `look-after`, pv: `look after`, es: `cuidar de alguien o algo`,
    tipo: `inseparable`, parte: `after`, base: `look`, tema: `salud`, idiomatico: false,
    nivel: 1, peso: 2,
    trampa: `Inseparable: look after my plants, nunca “look my plants after”. En inglés americano se usa más take care of, pero look after es perfectamente natural.`,
    ejemplos: [
      { en: `She looks after her father on weekends, which means two buses each way.`,
        es: `Cuida a su padre los fines de semana, lo que implica dos camiones de ida y dos de vuelta.`,
        nota: `“looks after” con -s de tercera persona; el objeto va después de la preposición, sin excepción.` },
      { en: `Could you look after my plants while I'm away? They only need water twice a week.`,
        es: `¿Podrías cuidar mis plantas mientras no estoy? Solo necesitan agua dos veces por semana.`,
        nota: `Petición con could, más suave que can. La segunda frase anticipa la objeción antes de que la pongan.` }
    ],
    practica: [
      { consigna: `Pide a alguien que cuide algo tuyo mientras viajas, con instrucciones concretas. Usa look after.`,
        modelo: `Could you look after the cat for five days? She's easy, but she will scream at you at six in the morning.` },
      { consigna: `Cuenta a quién cuidas o quién te cuidó. Usa look after y un detalle cotidiano.`,
        modelo: `My mother looks after my grandmother every afternoon, and they still argue about the television.` }
    ]
  },
  {
    id: `look-into`, pv: `look into`, es: `investigar, indagar`,
    tipo: `inseparable`, parte: `into`, base: `look`, tema: `trabajo`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `Inseparable: look into the complaint. No es “mirar dentro” en sentido físico, para eso se usa look inside o look in.`,
    ejemplos: [
      { en: `The bank is looking into the charges, but they won't give a date.`,
        es: `El banco está investigando los cargos, pero no dan fecha.`,
        nota: `Presente continuo porque la investigación está en curso. La segunda cláusula añade la queja típica del cliente.` },
      { en: `I looked into renting a car and decided the train was cheaper.`,
        es: `Investigé lo de rentar un coche y decidí que el tren salía más barato.`,
        nota: `El objeto es un verbo en -ing: looked into renting. También acepta sustantivo: looked into the offer.` }
    ],
    practica: [
      { consigna: `Escribe sobre algo que investigaste antes de decidir. Usa look into.`,
        modelo: `I looked into the visa process and found out I needed a document I couldn't get until March.` },
      { consigna: `Escribe una frase en la que alguien promete investigar una queja. Usa look into en continuo.`,
        modelo: `We're looking into what happened with your order, and someone will call you before Friday.` }
    ]
  },
  {
    id: `run-into`, pv: `run into`, es: `toparse con alguien; encontrarse con un problema`,
    tipo: `inseparable`, parte: `into`, base: `run`, tema: `relaciones`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `Inseparable: ran into her. Nunca “ran her into”. Con problemas funciona igual: ran into a problem. No es “chocar” físicamente, para eso es crash into.`,
    ejemplos: [
      { en: `I ran into my old boss at the airport, and we pretended not to see each other for a full minute.`,
        es: `Me topé con mi antiguo jefe en el aeropuerto, y fingimos no vernos durante un minuto entero.`,
        nota: `Encuentro casual. “for a full minute” exagera el detalle incómodo, que es lo que hace graciosa la frase.` },
      { en: `We ran into a problem with the permits two days before the opening.`,
        es: `Nos topamos con un problema con los permisos dos días antes de la inauguración.`,
        nota: `Mismo verbo, objeto abstracto. El matiz es “apareció sin buscarlo”, no “resolvimos”.` }
    ],
    practica: [
      { consigna: `Cuenta un encuentro inesperado en un lugar público. Usa run into y describe la reacción.`,
        modelo: `I ran into my ex at the pharmacy, and we both reached for the same box of vitamin C like extras in a bad film.` },
      { consigna: `Describe un obstáculo que apareció a última hora en un proyecto. Usa run into.`,
        modelo: `We ran into a licensing issue the week before launch, and the whole team spent Friday on the phone.` }
    ]
  },
  {
    id: `deal-with`, pv: `deal with`, es: `lidiar con, ocuparse de`,
    tipo: `inseparable`, parte: `with`, base: `deal`, tema: `trabajo`, idiomatico: false,
    nivel: 2, peso: 3,
    trampa: `Inseparable: deal with it. Nunca “deal it with”. Y cuidado con el tono: “deal with it” dicho en seco suena cortante, casi agresivo.`,
    ejemplos: [
      { en: `I'll deal with the client; you finish the report.`,
        es: `Yo me encargo del cliente; tú termina el reporte.`,
        nota: `Reparto de tareas con punto y coma. “deal with” implica responsabilidad completa, no solo hablar con alguien.` },
      { en: `She's dealt with worse complaints and kept her voice down the whole time.`,
        es: `Ha lidiado con quejas peores y mantuvo la voz baja todo el tiempo.`,
        nota: `Presente perfecto para experiencia acumulada, pasado simple para la escena concreta. Esa mezcla es muy natural.` }
    ],
    practica: [
      { consigna: `Reparte una tarea difícil entre dos personas. Usa deal with en primera persona.`,
        modelo: `I'll deal with the landlord if you deal with the movers; I can't fight both on the same day.` },
      { consigna: `Cuenta una situación difícil que manejaste con calma. Usa deal with.`,
        modelo: `She dealt with the angry customer for forty minutes without raising her voice once.` }
    ]
  },
  {
    id: `get-over`, pv: `get over`, es: `superar, recuperarse de`,
    tipo: `inseparable`, parte: `over`, base: `get`, tema: `salud`, idiomatico: true,
    nivel: 3, peso: 2,
    trampa: `Inseparable: get over it. No lo confundas con get it over with, que significa acabar de una vez con algo desagradable. Una palabra cambia todo.`,
    ejemplos: [
      { en: `It took him a year to get over the flu, or at least to stop talking about it.`,
        es: `Tardó un año en recuperarse de la gripe, o al menos en dejar de hablar de ella.`,
        nota: `El chiste está en la corrección: la enfermedad fue corta, la queja fue larga. “or at least” reescribe la frase sobre la marcha.` },
      { en: `She never got over the way they left things, even after the apology.`,
        es: `Nunca superó cómo terminaron las cosas, ni siquiera después de la disculpa.`,
        nota: `Objeto abstracto: una situación, no una persona. Con personas también se usa, pero implica una relación.` }
    ],
    practica: [
      { consigna: `Cuenta algo que te costó superar y cuánto tiempo tomó. Usa get over.`,
        modelo: `It took me two years to get over that job, and I still flinch when I hear the ringtone.` },
      { consigna: `Escribe una frase que diga, sin rodeos, que ya es hora de superar algo. Usa get over con pronombre.`,
        modelo: `It's been six months; get over it and stop bringing her name into every conversation.` }
    ]
  },
  {
    id: `count-on`, pv: `count on`, es: `contar con alguien, confiar en que algo pasará`,
    tipo: `inseparable`, parte: `on`, base: `count`, tema: `trabajo`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `Inseparable: count on me. Nunca “count me on”. Equivale a rely on, pero count on es más coloquial y más emocional.`,
    ejemplos: [
      { en: `You can count on her to say the thing nobody else will say.`,
        es: `Puedes contar con que ella dirá lo que nadie más se atreve a decir.`,
        nota: `“count on somebody to + infinitivo”: confiar en que hará algo característico. La ironía está en que lo característico no siempre es agradable.` },
      { en: `Don't count on the printer working; it's been like that for months.`,
        es: `No cuentes con que la impresora funcione; lleva meses así.`,
        nota: `Aquí se cuenta con un hecho, no con una persona. La estructura es la misma: count on + sustantivo o subordinada.` }
    ],
    practica: [
      { consigna: `Describe a alguien con quien siempre puedes contar y para qué. Usa count on.`,
        modelo: `I can count on my cousin to pick up the phone at midnight and not ask why until the morning.` },
      { consigna: `Advierte a alguien de que no cuente con algo poco fiable. Usa count on.`,
        modelo: `Don't count on the wifi at the hotel; the reviews all mention the same dead spot by the stairs.` }
    ]
  },
  {
    id: `go-over`, pv: `go over`, es: `repasar, revisar con detalle`,
    tipo: `inseparable`, parte: `over`, base: `go`, tema: `trabajo`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `Inseparable: go over the numbers. Si separas, cambia el sentido: “go the numbers over” no existe. Y go over a place es visitarlo o pasarse de un límite.`,
    ejemplos: [
      { en: `Let's go over the numbers one more time before we send it.`,
        es: `Repasemos los números una vez más antes de enviarlo.`,
        nota: `“Let's” es la forma natural de proponer una acción conjunta. “one more time” marca que ya hubo una revisión.` },
      { en: `She went over the contract with a pen in her hand and found three clauses she didn't like.`,
        es: `Revisó el contrato con una pluma en la mano y encontró tres cláusulas que no le gustaron.`,
        nota: `Revisar línea por línea, no echar un vistazo. El detalle de la pluma es lo que muestra el nivel de atención.` }
    ],
    practica: [
      { consigna: `Propón revisar algo en equipo antes de enviarlo. Usa go over y una razón.`,
        modelo: `Let's go over the budget before the call; last time we sent a version with the old exchange rate.` },
      { consigna: `Cuenta una revisión detallada que reveló un problema. Usa go over.`,
        modelo: `He went over the lease twice and still missed the clause about the parking space.` }
    ]
  },
  {
    id: `take-after`, pv: `take after`, es: `parecerse a (un familiar)`,
    tipo: `inseparable`, parte: `after`, base: `take`, tema: `relaciones`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `Inseparable y solo para familiares o personas de la familia. Para parecerse físicamente a cualquiera también se usa look like.`,
    ejemplos: [
      { en: `He takes after his mother: same laugh, same stubbornness.`,
        es: `Salió a su madre: la misma risa, la misma terquedad.`,
        nota: `Los dos puntos introducen la evidencia. La frase no necesita verbo en la segunda parte: se sobreentiende “he has”.` },
      { en: `I take after my grandfather in the worst way — I can't throw anything away.`,
        es: `Salí a mi abuelo en el peor sentido: no puedo tirar nada.`,
        nota: `“in the worst way” es la broma: el parecido no es físico ni halagador. El guion largo introduce la prueba.` }
    ],
    practica: [
      { consigna: `Describe a qué familiar te pareces y en qué, con un detalle concreto. Usa take after.`,
        modelo: `I take after my father in the way I answer the phone: as if whoever is calling has interrupted something important.` },
      { consigna: `Escribe sobre alguien que se parece a un familiar suyo en carácter. Usa take after.`,
        modelo: `She takes after her aunt, which is a polite way of saying she will argue with a waiter about the bill.` }
    ]
  },
  {
    id: `come-across`, pv: `come across`, es: `toparse con algo; dar cierta impresión`,
    tipo: `inseparable`, parte: `across`, base: `come`, tema: `relaciones`, idiomatico: true,
    nivel: 3, peso: 2,
    trampa: `Dos sentidos: encontrar por casualidad (come across a photo) y parecer (come across as rude). En el segundo, siempre con as + adjetivo.`,
    ejemplos: [
      { en: `I came across an old photo of us at the beach, and I sat on the floor for a while.`,
        es: `Me topé con una foto vieja de nosotros en la playa, y me quedé sentado en el piso un rato.`,
        nota: `Encontrar sin buscar. El pasado simple y la acción física (“sat on the floor”) muestran el efecto emocional sin nombrarlo.` },
      { en: `He comes across as arrogant until you realize he's just terrified of silence.`,
        es: `Da la impresión de ser arrogante hasta que te das cuenta de que solo le aterra el silencio.`,
        nota: `“come across as + adjetivo” es la estructura fija de la impresión. Nunca “come across arrogant” sin as.` }
    ],
    practica: [
      { consigna: `Cuenta algo que encontraste por casualidad y que te detuvo. Usa come across.`,
        modelo: `I came across a box of letters while cleaning the garage, and I didn't finish cleaning anything that day.` },
      { consigna: `Describe la impresión que da alguien al conocerlo, antes de conocerlo de verdad. Usa come across as.`,
        modelo: `She comes across as intimidating in meetings, but she's the one who remembers everyone's birthday.` }
    ]
  },
  {
    id: `get-through`, pv: `get through`, es: `terminar algo pesado; atravesar; lograr comunicarse`,
    tipo: `inseparable`, parte: `through`, base: `get`, tema: `trabajo`, idiomatico: true,
    nivel: 3, peso: 2,
    trampa: `Inseparable: get through the week. También “comunicarse por teléfono”: I couldn't get through. El contexto decide, la gramática no cambia.`,
    ejemplos: [
      { en: `I don't know how she got through that week without losing her temper.`,
        es: `No sé cómo pasó esa semana sin perder los estribos.`,
        nota: `“get through” aquí es sobrevivir a un periodo. “without + -ing” describe la hazaña que no ocurrió.` },
      { en: `I tried to call, but I couldn't get through; the line was down.`,
        es: `Intenté llamar, pero no pude comunicarme; la línea estaba caída.`,
        nota: `Tercer sentido: la llamada no entró. La explicación con punto y coma ahorra un conector.` }
    ],
    practica: [
      { consigna: `Cuenta una semana difícil que lograste terminar. Usa get through.`,
        modelo: `I got through the last two weeks on coffee and the promise of a very long sleep.` },
      { consigna: `Explica una vez que no pudiste comunicarte por teléfono. Usa get through.`,
        modelo: `I called the embassy eleven times and never got through, so I went in person and waited four hours.` }
    ]
  },
  {
    id: `focus-on`, pv: `focus on`, es: `centrarse en, enfocarse en`,
    tipo: `inseparable`, parte: `on`, base: `focus`, tema: `trabajo`, idiomatico: false,
    nivel: 1, peso: 2,
    trampa: `Inseparable y con on obligatorio: focus on the details. “Focus in” no existe en este sentido; “focus the details” tampoco.`,
    ejemplos: [
      { en: `Let's focus on what we can ship this month and forget the rest.`,
        es: `Centrémonos en lo que podemos entregar este mes y olvidemos lo demás.`,
        nota: `“what we can ship” es una cláusula nominal: funciona como objeto de on. No hace falta “on the things that”.` },
      { en: `He focuses on details so he doesn't have to think about the big picture.`,
        es: `Se enfoca en los detalles para no tener que pensar en el panorama general.`,
        nota: `Aquí “so he doesn't have to” revela la intención real: el detalle como escondite.` }
    ],
    practica: [
      { consigna: `Propón prioridades para un proyecto y deja algo fuera. Usa focus on.`,
        modelo: `Let's focus on getting the checkout working and leave the design polish for January.` },
      { consigna: `Describe en qué se enfoca alguien y qué evita con eso. Usa focus on.`,
        modelo: `She focuses on the numbers because the numbers can't ask her how she feels about the merger.` }
    ]
  },

  /* ---------- de tres palabras ---------- */
  {
    id: `run-out-of`, pv: `run out of`, es: `quedarse sin algo`,
    tipo: `tres`, parte: `of`, base: `run`, tema: `casa`, idiomatico: true,
    nivel: 1, peso: 3,
    trampa: `El objeto va después de of: run out of milk. Nunca “run out milk”. Con pronombre: we ran out of it. La partícula doble no se separa jamás.`,
    ejemplos: [
      { en: `We ran out of gas two kilometers from the station, which felt personal.`,
        es: `Nos quedamos sin gasolina a dos kilómetros de la gasolinera, lo que se sintió personal.`,
        nota: `“ran out of gas”: el verbo es intransitivo en cuanto a gas (no “we ran gas out”), pero la estructura es verbo + out of + sustantivo.` },
      { en: `She ran out of patience before she ran out of arguments.`,
        es: `Se quedó sin paciencia antes de quedarse sin argumentos.`,
        nota: `Estructura paralela con el mismo verbo: el contraste está en el orden de los objetos, no en el vocabulario.` }
    ],
    practica: [
      { consigna: `Cuenta una situación en la que se acabó algo en el peor momento. Usa run out of.`,
        modelo: `We ran out of coffee on the second day of the trip, and the nearest shop opened at ten.` },
      { consigna: `Escribe una frase con dos cosas de las que alguien se quedó sin, en orden de importancia. Usa run out of dos veces.`,
        modelo: `He ran out of money before he ran out of excuses, which is how he ended up sleeping on our sofa.` }
    ]
  },
  {
    id: `look-forward-to`, pv: `look forward to`, es: `esperar con ganas`,
    tipo: `tres`, parte: `to`, base: `look`, tema: `relaciones`, idiomatico: true,
    nivel: 3, peso: 3,
    trampa: `To es preposición, no infinitivo: después va sustantivo o verbo en -ing. “I look forward to see you” es error; “to seeing you” es correcto. Y nunca se separa.`,
    ejemplos: [
      { en: `I'm looking forward to the break more than I'm willing to admit.`,
        es: `Estoy esperando las vacaciones con más ganas de las que estoy dispuesto a admitir.`,
        nota: `Con sustantivo después de to. El comparativo “more than I'm willing to admit” es un cliché, pero aquí funciona porque suena sincero.` },
      { en: `We look forward to hearing from you, preferably before Friday.`,
        es: `Esperamos tener noticias suyas, preferiblemente antes del viernes.`,
        nota: `“to hearing”: verbo en -ing tras la preposición. Es la fórmula estándar de cierre en correos formales.` }
    ],
    practica: [
      { consigna: `Escribe sobre algo que esperas con ganas y por qué. Usa look forward to + sustantivo.`,
        modelo: `I'm looking forward to the conference mostly because it's in a city where nobody knows my phone number.` },
      { consigna: `Cierra un correo formal esperando respuesta. Usa look forward to + verbo en -ing.`,
        modelo: `I look forward to hearing your thoughts on the proposal before the board meeting on Thursday.` }
    ]
  },
  {
    id: `put-up-with`, pv: `put up with`, es: `tolerar, aguantar algo molesto`,
    tipo: `tres`, parte: `with`, base: `put`, tema: `trabajo`, idiomatico: true,
    nivel: 3, peso: 2,
    trampa: `Inseparable y con with obligatorio: put up with the noise. Nunca “put up the noise with”. El objeto va al final, siempre.`,
    ejemplos: [
      { en: `I've put up with the noise for a year, and I'm done being reasonable.`,
        es: `He aguantado el ruido un año, y ya me cansé de ser razonable.`,
        nota: `Presente perfecto con for + periodo: la tolerancia sigue hasta ahora. “I'm done + -ing” es la ruptura.` },
      { en: `She puts up with a lot at work, but she never lets anyone see it.`,
        es: `Aguanta mucho en el trabajo, pero nunca deja que nadie lo vea.`,
        nota: `“a lot” como objeto: aguantar cantidad, no una cosa concreta. El contraste con la segunda cláusula define al personaje.` }
    ],
    practica: [
      { consigna: `Cuenta algo que aguantaste demasiado tiempo y qué te hizo decidir. Usa put up with.`,
        modelo: `I put up with the noise from the bar next door for two years, and then they started karaoke on Tuesdays.` },
      { consigna: `Describe a alguien que tolera mucho sin quejarse. Usa put up with.`,
        modelo: `He puts up with more than he should, mostly because he'd rather not have the conversation.` }
    ]
  },
  {
    id: `get-along-with`, pv: `get along with`, es: `llevarse bien con alguien`,
    tipo: `tres`, parte: `with`, base: `get`, tema: `relaciones`, idiomatico: true,
    nivel: 1, peso: 3,
    trampa: `Inseparable y con with: get along with my sister. En inglés americano también se oye get along sin with cuando el contexto ya lo dice.`,
    ejemplos: [
      { en: `I get along with my sister now that we live in different cities.`,
        es: `Me llevo bien con mi hermana ahora que vivimos en ciudades distintas.`,
        nota: `“now that” introduce la causa del cambio: la distancia. El presente simple describe la relación actual.` },
      { en: `He gets along with everyone at the office except the new manager.`,
        es: `Se lleva bien con todos en la oficina menos con el nuevo gerente.`,
        nota: `“except” al final deja la excepción para el remate. El objeto va después de with, nunca en medio.` }
    ],
    practica: [
      { consigna: `Cuenta con quién te llevas bien y con quién no, y por qué. Usa get along with dos veces.`,
        modelo: `I get along with my coworkers, but I don't get along with the new scheduling system at all.` },
      { consigna: `Describe una relación que mejoró con el tiempo. Usa get along with y un cambio.`,
        modelo: `I didn't get along with my brother until we stopped sharing a room.` }
    ]
  },
  {
    id: `come-up-with`, pv: `come up with`, es: `idear, ocurrírsele algo`,
    tipo: `tres`, parte: `with`, base: `come`, tema: `trabajo`, idiomatico: true,
    nivel: 3, peso: 2,
    trampa: `El objeto va después de with: come up with an idea. Con pronombre: come up with it, nunca “come it up with”.`,
    ejemplos: [
      { en: `She came up with a solution at 2 a.m. and forgot it by morning.`,
        es: `Ideó una solución a las 2 de la mañana y la olvidó para la mañana siguiente.`,
        nota: `“came up with” es encontrar una idea, no copiarla. El contraste de horas hace la broma sin necesidad de adjetivos.` },
      { en: `We need to come up with a name that doesn't sound like a startup from 2015.`,
        es: `Necesitamos idear un nombre que no suene como una startup de 2015.`,
        nota: `El objeto es largo, así que with lo introduce y todo lo demás cuelga de ahí. La partícula no se mueve.` }
    ],
    practica: [
      { consigna: `Cuenta una idea que se te ocurrió en un momento raro. Usa come up with.`,
        modelo: `I came up with the whole structure of the report while waiting for the bus, and then forgot it at the office.` },
      { consigna: `Plantea un problema de equipo y pide ideas. Usa come up with.`,
        modelo: `We need to come up with something better than a group chat and a shared spreadsheet.` }
    ]
  },
  {
    id: `catch-up-with`, pv: `catch up with`, es: `alcanzar a alguien; ponerse al día con algo`,
    tipo: `tres`, parte: `with`, base: `catch`, tema: `trabajo`, idiomatico: true,
    nivel: 3, peso: 2,
    trampa: `Inseparable: catch up with you. catch up on es ponerse al día con información o tareas (catch up on sleep); la preposición cambia el foco.`,
    ejemplos: [
      { en: `Go ahead; I'll catch up with you at the corner.`,
        es: `Ve adelante; te alcanzo en la esquina.`,
        nota: `Sentido físico de alcanzar. “at the corner” marca el punto de encuentro, no el objeto.` },
      { en: `I spent the weekend catching up with emails I'd been avoiding since March.`,
        es: `Pasé el fin de semana poniéndome al día con correos que había estado evitando desde marzo.`,
        nota: `“catching up with emails” es ponerse al día con la pila acumulada. La relativa final explica por qué se acumuló.` }
    ],
    practica: [
      { consigna: `Escribe una frase en la que alguien se queda atrás y luego alcanza al grupo. Usa catch up with.`,
        modelo: `She stopped to tie her shoe, and it took her ten minutes to catch up with us on the hill.` },
      { consigna: `Cuenta cómo te pusiste al día con algo pendiente. Usa catch up with.`,
        modelo: `I spent Sunday catching up with the paperwork I'd been moving from one corner of the desk to the other.` }
    ]
  },
  {
    id: `keep-up-with`, pv: `keep up with`, es: `mantener el ritmo; mantenerse al día con`,
    tipo: `tres`, parte: `with`, base: `keep`, tema: `trabajo`, idiomatico: true,
    nivel: 3, peso: 2,
    trampa: `Inseparable: keep up with the class. keep up on también existe para información, pero es menos común. Nunca “keep up the class with”.`,
    ejemplos: [
      { en: `She walks so fast that nobody can keep up with her.`,
        es: `Camina tan rápido que nadie puede seguirle el paso.`,
        nota: `“so ... that” encadena causa y consecuencia. El objeto es la persona a la que se sigue el ritmo.` },
      { en: `It's hard to keep up with the news when the news changes every hour.`,
        es: `Es difícil mantenerse al día con las noticias cuando las noticias cambian cada hora.`,
        nota: `Aquí no hay ritmo físico: es volumen de información. La repetición de “news” es intencional y suena a queja.` }
    ],
    practica: [
      { consigna: `Describe una situación en la que no puedes seguir el ritmo de alguien. Usa keep up with.`,
        modelo: `I can't keep up with my nephew on the stairs; he's four and has no fear.` },
      { consigna: `Cuenta lo difícil que es mantenerte al día con algo que cambia rápido. Usa keep up with.`,
        modelo: `I stopped trying to keep up with the tools we use at work; by the time I learn one, there's a new one.` }
    ]
  },
  {
    id: `make-up-for`, pv: `make up for`, es: `compensar por algo`,
    tipo: `tres`, parte: `for`, base: `make`, tema: `relaciones`, idiomatico: true,
    nivel: 3, peso: 2,
    trampa: `Inseparable: make up for lost time. No confundas con make up, que es inventar, reconciliarse o maquillarse. La preposición for apunta a lo compensado.`,
    ejemplos: [
      { en: `He made up for missing the recital by showing up to every practice for a month.`,
        es: `Compensó haber faltado al recital asistiendo a cada ensayo durante un mes.`,
        nota: `“for + -ing” indica lo que se compensa; “by + -ing” indica cómo. Las dos preposiciones tienen funciones distintas.` },
      { en: `The view made up for the fact that the room had no hot water.`,
        es: `La vista compensó el hecho de que la habitación no tenía agua caliente.`,
        nota: `El sujeto es lo que compensa. “the fact that” es un objeto pesado y por eso va al final.` }
    ],
    practica: [
      { consigna: `Cuenta cómo compensaste una ausencia o un error. Usa make up for + -ing y by + -ing.`,
        modelo: `She made up for forgetting his birthday by cooking for three days straight.` },
      { consigna: `Describe algo bueno que compensó un defecto. Usa make up for the fact that.`,
        modelo: `The silence of the house made up for the fact that the heating didn't work.` }
    ]
  },
  {
    id: `get-rid-of`, pv: `get rid of`, es: `deshacerse de algo o alguien`,
    tipo: `tres`, parte: `of`, base: `get`, tema: `casa`, idiomatico: true,
    nivel: 2, peso: 3,
    trampa: `Inseparable: get rid of it. Nunca “get rid it of”. Es de las estructuras más rígidas del inglés: el orden no se negocia.`,
    ejemplos: [
      { en: `We finally got rid of the sofa that had been in the hallway since March.`,
        es: `Por fin nos deshicimos del sofá que llevaba en el pasillo desde marzo.`,
        nota: `El objeto es la relativa completa. get rid of no admite separación, así que todo va detrás de of.` },
      { en: `You can't get rid of a bad habit by pretending it isn't there.`,
        es: `No puedes deshacerte de un mal hábito fingiendo que no existe.`,
        nota: `“by + -ing” explica el método fallido. La frase usa la estructura para dar un consejo, no para describir un hecho.` }
    ],
    practica: [
      { consigna: `Cuenta de qué objeto te deshiciste y por qué tardaste. Usa get rid of.`,
        modelo: `It took me three years to get rid of the boxes from the move, and I hadn't opened any of them.` },
      { consigna: `Da un consejo sobre un hábito o una costumbre que hay que eliminar. Usa get rid of.`,
        modelo: `Get rid of the notifications on your phone; you can't think with something buzzing every two minutes.` }
    ]
  },
  {
    id: `drop-out-of`, pv: `drop out of`, es: `abandonar (estudios, una carrera, una competición)`,
    tipo: `tres`, parte: `of`, base: `drop`, tema: `trabajo`, idiomatico: true,
    nivel: 2, peso: 2,
    trampa: `Inseparable: drop out of school. drop out sin of también existe cuando el contexto ya está claro. No significa “salirse de un grupo” en sentido social: para eso es leave.`,
    ejemplos: [
      { en: `He dropped out of college after the second year and never regretted it, or so he says.`,
        es: `Abandonó la universidad después del segundo año y nunca se arrepintió, o eso dice.`,
        nota: `“or so he says” es la duda del narrador. Es un recurso muy útil para no afirmar algo que no puedes sostener.` },
      { en: `Two players dropped out of the tournament with injuries.`,
        es: `Dos jugadores abandonaron el torneo por lesiones.`,
        nota: `Aquí es una competición, no estudios. La estructura no cambia; el contexto decide el tipo de abandono.` }
    ],
    practica: [
      { consigna: `Cuenta por qué alguien dejó una carrera o un proyecto. Usa drop out of.`,
        modelo: `She dropped out of the master's program when the lab lost its funding, and started teaching instead.` },
      { consigna: `Describe a alguien que abandonó una competición y la razón. Usa drop out of.`,
        modelo: `He dropped out of the race at kilometer thirty with a knee that had been warning him for weeks.` }
    ]
  }
];
