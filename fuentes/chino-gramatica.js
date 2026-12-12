/* Gramática china desde HSK2. Cada tema trae su chuleta y dos tareas de creación
   libre. Toda tarea lleva molde (con huecos), vocabulario útil con pinyin y dos
   modelos en hanzi + pinyin + traducción: sin eso la creación libre no se puede
   ni empezar ni revisar. */
window.ZH_GRAMATICA = (window.ZH_GRAMATICA || []).concat([

  {
    tema: 'le', titulo: '了 · la acción terminada', corto: 'Marcar lo que ya pasó', nivel: 'HSK2',
    chuleta: 'El 了 va pegado al verbo y cierra la acción. Si el objeto lleva número, el orden es verbo + 了 + número + clasificador + sustantivo. No es un pasado: es un límite, algo que quedó hecho.',
    items: [
      {
        id: 'le-01',
        consigna: 'Cuenta dos cosas que ya hiciste esta mañana, marcando cada acción con 了.',
        contexto: 'Llegas a clase y un compañero te pregunta por qué llegaste con prisa.',
        molde: '今天早上我 ___ 了 ___ ，还 ___ 了 ___ 。',
        objetivo: ['verbo + 了 para cerrar la acción', 'clasificador correcto después del número (杯, 个, 本…)'],
        vocabulario: [
          { zh: '今天早上', py: 'jīntiān zǎoshang', es: 'esta mañana' },
          { zh: '吃', py: 'chī', es: 'comer' },
          { zh: '早饭', py: 'zǎofàn', es: 'desayuno' },
          { zh: '喝', py: 'hē', es: 'beber' },
          { zh: '咖啡', py: 'kāfēi', es: 'café' },
          { zh: '已经', py: 'yǐjīng', es: 'ya' },
          { zh: '然后', py: 'ránhòu', es: 'después' }
        ],
        modelos: [
          { zh: '今天早上我吃了两个鸡蛋，还喝了一杯咖啡。', py: 'Jīntiān zǎoshang wǒ chī le liǎng ge jīdàn, hái hē le yì bēi kāfēi.', es: 'Esta mañana me comí dos huevos y además me tomé un café.' },
          { zh: '今天早上我已经吃了早饭，然后去了教室。', py: 'Jīntiān zǎoshang wǒ yǐjīng chī le zǎofàn, ránhòu qù le jiàoshì.', es: 'Esta mañana ya había desayunado y después fui al aula.' }
        ],
        explicacion: 'Con dos acciones seguidas, cada verbo lleva su propio 了. 还 (además) va antes del segundo verbo; 然后 (después) abre la segunda frase.'
      },
      {
        id: 'le-02',
        consigna: 'Di dos cosas que compraste la semana pasada, con la cantidad delante del sustantivo.',
        contexto: 'En clase te piden hablar de tus compras recientes y de lo que gastaste.',
        molde: '上个星期我买了 ___ 和 ___ 。',
        objetivo: ['verbo + 了 + cantidad + clasificador', 'clasificador de ropa (件) y de libros (本)'],
        vocabulario: [
          { zh: '上个星期', py: 'shàng ge xīngqī', es: 'la semana pasada' },
          { zh: '买', py: 'mǎi', es: 'comprar' },
          { zh: '本', py: 'běn', es: 'clasificador de libros' },
          { zh: '件', py: 'jiàn', es: 'clasificador de ropa' },
          { zh: '衣服', py: 'yīfu', es: 'ropa' },
          { zh: '花', py: 'huā', es: 'gastar (dinero)' }
        ],
        modelos: [
          { zh: '上个星期我买了两本书和一件衣服。', py: 'Shàng ge xīngqī wǒ mǎi le liǎng běn shū hé yí jiàn yīfu.', es: 'La semana pasada compré dos libros y una prenda de ropa.' },
          { zh: '上个星期我买了一台电脑，花了很多钱。', py: 'Shàng ge xīngqī wǒ mǎi le yì tái diànnǎo, huā le hěn duō qián.', es: 'La semana pasada compré un ordenador y gasté mucho dinero.' }
        ],
        explicacion: 'Cada sustantivo pide su clasificador: 本 para libros, 件 para ropa, 台 para máquinas. El 了 va antes del número, nunca al final de la frase.'
      }
    ]
  },

  {
    tema: 'guo', titulo: '过 · la experiencia vivida', corto: 'Lo que ya has hecho alguna vez', nivel: 'HSK2',
    chuleta: '过 detrás del verbo dice "esto ya lo viví alguna vez", sin decir cuándo. La negación es 没(有)…过. Con 过 la pregunta se cierra con 吗, no con 了.',
    items: [
      {
        id: 'guo-01',
        consigna: 'Habla de un lugar que ya has visitado y de cómo era.',
        contexto: 'Conoces a alguien nuevo y os presentáis hablando de viajes.',
        molde: '我去过 ___ ，那里的 ___ 很 ___ 。',
        objetivo: ['verbo + 过 para experiencia', 'valoración con 很 + adjetivo'],
        vocabulario: [
          { zh: '去过', py: 'qù guo', es: 'he ido (alguna vez)' },
          { zh: '北京', py: 'Běijīng', es: 'Pekín' },
          { zh: '上海', py: 'Shànghǎi', es: 'Shanghái' },
          { zh: '风景', py: 'fēngjǐng', es: 'paisaje' },
          { zh: '好看', py: 'hǎokàn', es: 'bonito' },
          { zh: '次', py: 'cì', es: 'vez (veces)' }
        ],
        modelos: [
          { zh: '我去过北京，那里的风景很好看。', py: 'Wǒ qù guo Běijīng, nàlǐ de fēngjǐng hěn hǎokàn.', es: 'He estado en Pekín; el paisaje de allí es muy bonito.' },
          { zh: '我去过上海两次，但是没去过广州。', py: 'Wǒ qù guo Shànghǎi liǎng cì, dànshì méi qù guo Guǎngzhōu.', es: 'He estado en Shanghái dos veces, pero no he estado en Cantón.' }
        ],
        explicacion: 'La frecuencia va después del verbo: 去过两次. La experiencia negativa se dice 没去过, nunca 不去过.'
      },
      {
        id: 'guo-02',
        consigna: 'Pregunta a alguien si ha probado una comida china y contesta que tú todavía no.',
        contexto: 'Estáis en un restaurante y el camarero recomienda el plato de la casa.',
        molde: '你吃过 ___ 吗？我还没 ___ 过。',
        objetivo: ['pregunta con 过 + 吗', 'negación 还没…过'],
        vocabulario: [
          { zh: '吃过', py: 'chī guo', es: 'has comido (alguna vez)' },
          { zh: '烤鸭', py: 'kǎoyā', es: 'pato asado' },
          { zh: '饺子', py: 'jiǎozi', es: 'empanadillas chinas' },
          { zh: '火锅', py: 'huǒguō', es: 'olla picante' },
          { zh: '辣', py: 'là', es: 'picante' },
          { zh: '还没', py: 'hái méi', es: 'todavía no' }
        ],
        modelos: [
          { zh: '你吃过北京烤鸭吗？我还没吃过。', py: 'Nǐ chī guo Běijīng kǎoyā ma? Wǒ hái méi chī guo.', es: '¿Has comido pato asado de Pekín? Yo todavía no.' },
          { zh: '你吃过火锅吗？我吃过两次，非常辣。', py: 'Nǐ chī guo huǒguō ma? Wǒ chī guo liǎng cì, fēicháng là.', es: '¿Has comido olla picante? La he comido dos veces, pica muchísimo.' }
        ],
        explicacion: '还没…过 lleva 过 aunque sea negativo; 还没 añade "y se espera que pase". 非常 es más fuerte que 很 y no necesita 的.'
      }
    ]
  },

  {
    tema: 'bi', titulo: '比 · comparar', corto: 'Más que, menos que', nivel: 'HSK2',
    chuleta: 'A 比 B + adjetivo, sin 很 en medio: 他比我高. La versión negativa natural no es 不比 sino A 没有 B (那么) + adjetivo.',
    items: [
      {
        id: 'bi-01',
        consigna: 'Compara a dos personas de tu familia en altura y en lo ocupadas que están.',
        contexto: 'Presentas a tu familia en una clase de conversación.',
        molde: 'A 比 B ___ ，但是 ___ 。',
        objetivo: ['A 比 B + adjetivo sin 很', 'contraste con 但是'],
        vocabulario: [
          { zh: '比', py: 'bǐ', es: 'más que (comparar)' },
          { zh: '高', py: 'gāo', es: 'alto' },
          { zh: '忙', py: 'máng', es: 'ocupado' },
          { zh: '弟弟', py: 'dìdi', es: 'hermano menor' },
          { zh: '姐姐', py: 'jiějie', es: 'hermana mayor' },
          { zh: '但是', py: 'dànshì', es: 'pero' }
        ],
        modelos: [
          { zh: '我弟弟比我高，但是他比我忙。', py: 'Wǒ dìdi bǐ wǒ gāo, dànshì tā bǐ wǒ máng.', es: 'Mi hermano menor es más alto que yo, pero está más ocupado que yo.' },
          { zh: '我姐姐比我大三岁，她比我安静。', py: 'Wǒ jiějie bǐ wǒ dà sān suì, tā bǐ wǒ ānjìng.', es: 'Mi hermana mayor es tres años mayor que yo y es más tranquila que yo.' }
        ],
        explicacion: 'La diferencia se pone delante del adjetivo: 大三岁, 高一点儿. Nunca 比他很高: el 很 anula la comparación.'
      },
      {
        id: 'bi-02',
        consigna: 'Di que algo no es tan caro como otra cosa, usando 没有…那么.',
        contexto: 'Comparas dos tiendas del barrio antes de decidir dónde comprar.',
        molde: '___ 没有 ___ 那么 ___ 。',
        objetivo: ['A 没有 B 那么 + adjetivo', 'adjetivo con 的 delante del sustantivo'],
        vocabulario: [
          { zh: '没有', py: 'méiyǒu', es: 'no tan… como' },
          { zh: '那么', py: 'nàme', es: 'tan' },
          { zh: '贵', py: 'guì', es: 'caro' },
          { zh: '便宜', py: 'piányi', es: 'barato' },
          { zh: '商店', py: 'shāngdiàn', es: 'tienda' },
          { zh: '这家', py: 'zhè jiā', es: 'esta (tienda)' }
        ],
        modelos: [
          { zh: '这家商店的衣服没有那家那么贵。', py: 'Zhè jiā shāngdiàn de yīfu méiyǒu nà jiā nàme guì.', es: 'La ropa de esta tienda no es tan cara como la de aquella.' },
          { zh: '今天的天气没有昨天那么冷。', py: 'Jīntiān de tiānqì méiyǒu zuótiān nàme lěng.', es: 'El tiempo de hoy no es tan frío como el de ayer.' }
        ],
        explicacion: '那么 se puede quitar y la frase sigue bien, pero sin él suena más seca. El 的 posesivo es obligatorio: 商店的衣服.'
      }
    ]
  },

  {
    tema: 'ba', titulo: '把 · mover el objeto', corto: 'Qué hice con la cosa', nivel: 'HSK2',
    chuleta: '把 adelanta el objeto para decir qué le pasó: 把 + objeto conocido + verbo + resultado (在/到 + lugar, 关上, 打开) + 了. El verbo nunca queda solo.',
    items: [
      {
        id: 'ba-01',
        consigna: 'Explica dónde dejaste tus llaves, usando 把.',
        contexto: 'No encuentras las llaves y tu compañero de piso te ayuda a buscarlas.',
        molde: '我把 ___ 放在 ___ 了。',
        objetivo: ['把 + objeto + 放在 + lugar + 了', 'sufijo local correcto (上, 里)'],
        vocabulario: [
          { zh: '把', py: 'bǎ', es: 'partícula que adelanta el objeto' },
          { zh: '钥匙', py: 'yàoshi', es: 'llaves' },
          { zh: '放', py: 'fàng', es: 'poner, dejar' },
          { zh: '桌子', py: 'zhuōzi', es: 'mesa' },
          { zh: '书包', py: 'shūbāo', es: 'mochila' },
          { zh: '上', py: 'shàng', es: 'encima' },
          { zh: '里', py: 'lǐ', es: 'dentro' }
        ],
        modelos: [
          { zh: '我把钥匙放在桌子上了。', py: 'Wǒ bǎ yàoshi fàng zài zhuōzi shàng le.', es: 'Dejé las llaves encima de la mesa.' },
          { zh: '我把书放在书包里了，你找一找。', py: 'Wǒ bǎ shū fàng zài shūbāo lǐ le, nǐ zhǎo yi zhǎo.', es: 'Puse el libro dentro de la mochila, busca un poco.' }
        ],
        explicacion: '放在 + lugar es el "resultado" que el verbo necesita. Sin 在 o sin el sufijo local, 把 queda cojo.'
      },
      {
        id: 'ba-02',
        consigna: 'Pide a alguien que abra o cierre algo, usando 请…把…',
        contexto: 'Hace frío en casa y le pides a tu compañero que cierre la ventana.',
        molde: '请把 ___ ___ ，___ 。',
        objetivo: ['请 + 把 + objeto + verbo de resultado', 'justificación con 太…了'],
        vocabulario: [
          { zh: '请', py: 'qǐng', es: 'por favor' },
          { zh: '打开', py: 'dǎkāi', es: 'abrir' },
          { zh: '关上', py: 'guānshàng', es: 'cerrar' },
          { zh: '窗户', py: 'chuānghu', es: 'ventana' },
          { zh: '灯', py: 'dēng', es: 'luz' },
          { zh: '黑', py: 'hēi', es: 'oscuro' }
        ],
        modelos: [
          { zh: '请把窗户关上，外面很冷。', py: 'Qǐng bǎ chuānghu guān shàng, wàimiàn hěn lěng.', es: 'Por favor, cierra la ventana, fuera hace mucho frío.' },
          { zh: '请把灯打开，房间里太黑了。', py: 'Qǐng bǎ dēng dǎkāi, fángjiān lǐ tài hēi le.', es: 'Por favor, enciende la luz, está demasiado oscuro en la habitación.' }
        ],
        explicacion: '关上 y 打开 son verbos con resultado incorporado, la forma típica de cerrar una frase con 把. 太…了 cierra la justificación.'
      }
    ]
  },

  {
    tema: 'bei', titulo: '被 · la pasiva', corto: 'Lo que alguien me hizo', nivel: 'HSK3',
    chuleta: '被 + agente + verbo + resultado + 了. El agente se puede omitir: 我的手机被弄坏了. En chino la pasiva con 被 casi siempre es desagradable: se usa para problemas.',
    items: [
      {
        id: 'bei-01',
        consigna: 'Cuenta algo tuyo que se rompió o se perdió, y quién lo hizo.',
        contexto: 'Le explicas a tu madre por qué tu móvil no funciona.',
        molde: '我的 ___ 被 ___ ___ 了。',
        objetivo: ['被 + agente + verbo + resultado', '了 al final de la frase'],
        vocabulario: [
          { zh: '被', py: 'bèi', es: 'marca de pasiva' },
          { zh: '弄坏', py: 'nòng huài', es: 'romper, estropear' },
          { zh: '丢', py: 'diū', es: 'perder' },
          { zh: '手机', py: 'shǒujī', es: 'móvil' },
          { zh: '弟弟', py: 'dìdi', es: 'hermano menor' },
          { zh: '自行车', py: 'zìxíngchē', es: 'bicicleta' }
        ],
        modelos: [
          { zh: '我的手机被弟弟弄坏了。', py: 'Wǒ de shǒujī bèi dìdi nòng huài le.', es: 'Mi hermano menor me rompió el móvil.' },
          { zh: '我的自行车被别人骑走了。', py: 'Wǒ de zìxíngchē bèi biéren qí zǒu le.', es: 'Alguien se llevó mi bicicleta montada.' }
        ],
        explicacion: '弄坏 y 骑走 llevan el resultado pegado al verbo; sin ese complemento la frase queda incompleta. El 了 cierra al final, no detrás de 被.'
      },
      {
        id: 'bei-02',
        consigna: 'Explica un problema que te hizo llegar tarde, usando 被 y 所以.',
        contexto: 'Llegas tarde al trabajo y tienes que justificarte con tu jefe.',
        molde: '我的 ___ 被 ___ 了，所以我 ___ 。',
        objetivo: ['被 sin agente explícito', 'consecuencia con 所以'],
        vocabulario: [
          { zh: '电脑', py: 'diànnǎo', es: 'ordenador' },
          { zh: '拿走', py: 'ná zǒu', es: 'llevarse' },
          { zh: '淋坏', py: 'lín huài', es: 'estropearse por la lluvia' },
          { zh: '同事', py: 'tóngshì', es: 'compañero de trabajo' },
          { zh: '迟到', py: 'chídào', es: 'llegar tarde' },
          { zh: '所以', py: 'suǒyǐ', es: 'por eso' }
        ],
        modelos: [
          { zh: '我的电脑被同事拿走了，所以今天我不能工作。', py: 'Wǒ de diànnǎo bèi tóngshì ná zǒu le, suǒyǐ jīntiān wǒ bù néng gōngzuò.', es: 'Mi compañero se llevó mi ordenador, así que hoy no puedo trabajar.' },
          { zh: '我的电脑被雨淋坏了，所以我迟到了。', py: 'Wǒ de diànnǎo bèi yǔ lín huài le, suǒyǐ wǒ chídào le.', es: 'La lluvia me estropeó el ordenador, por eso llegué tarde.' }
        ],
        explicacion: 'Cuando el culpable es obvio o no importa, se dice 被 + verbo directamente. 所以 abre la consecuencia; el sujeto puede repetirse detrás.'
      }
    ]
  },

  {
    tema: 'conectores', titulo: '因为 / 虽然 · causa y concesión', corto: 'Porque y aunque', nivel: 'HSK2',
    chuleta: '因为 A，所以 B (porque A, por eso B). 虽然 A，但是 B (aunque A, pero B). En chino los dos conectores conviven en la misma frase; en español suena redundante, en chino es lo normal.',
    items: [
      {
        id: 'con-01',
        consigna: 'Explica por qué no fuiste a una cita o a una fiesta.',
        contexto: 'Un amigo te reclama por tu ausencia y le cuentas qué te pasó.',
        molde: '因为 ___ ，所以 ___ 。',
        objetivo: ['因为 … 所以 …', 'negación de un hecho pasado con 没'],
        vocabulario: [
          { zh: '因为', py: 'yīnwèi', es: 'porque' },
          { zh: '所以', py: 'suǒyǐ', es: 'por eso' },
          { zh: '生病', py: 'shēngbìng', es: 'enfermarse' },
          { zh: '加班', py: 'jiābān', es: 'hacer horas extra' },
          { zh: '生日会', py: 'shēngrì huì', es: 'fiesta de cumpleaños' },
          { zh: '没去', py: 'méi qù', es: 'no fui' }
        ],
        modelos: [
          { zh: '因为昨天我生病了，所以没去你的生日会。', py: 'Yīnwèi zuótiān wǒ shēngbìng le, suǒyǐ méi qù nǐ de shēngrì huì.', es: 'Como ayer me puse enfermo, no fui a tu cumpleaños.' },
          { zh: '因为我要加班，所以周末不能去爬山。', py: 'Yīnwèi wǒ yào jiābān, suǒyǐ zhōumò bù néng qù pá shān.', es: 'Como tengo que hacer horas extra, este fin de semana no puedo ir a la montaña.' }
        ],
        explicacion: 'En pasado, la negación de una acción hecha es 没, no 不: 没去. El 了 del primer clause pertenece a 生病, no al 因为.'
      },
      {
        id: 'con-02',
        consigna: 'Reconoce algo bueno de un sitio que no te acaba de gustar, con 虽然…但是.',
        contexto: 'Escribes una redacción corta sobre la ciudad donde vives.',
        molde: '虽然 ___ ，但是 ___ 。',
        objetivo: ['虽然 … 但是 …', 'dos adjetivos valorativos con 很'],
        vocabulario: [
          { zh: '虽然', py: 'suīrán', es: 'aunque' },
          { zh: '但是', py: 'dànshì', es: 'pero' },
          { zh: '吵', py: 'chǎo', es: 'ruidoso' },
          { zh: '方便', py: 'fāngbiàn', es: 'cómodo, práctico' },
          { zh: '房租', py: 'fángzū', es: 'alquiler' },
          { zh: '离', py: 'lí', es: 'a (distancia de)' }
        ],
        modelos: [
          { zh: '虽然这个城市很吵，但是生活很方便。', py: 'Suīrán zhège chéngshì hěn chǎo, dànshì shēnghuó hěn fāngbiàn.', es: 'Aunque esta ciudad es muy ruidosa, la vida es muy cómoda.' },
          { zh: '虽然房租很贵，但是离公司很近。', py: 'Suīrán fángzū hěn guì, dànshì lí gōngsī hěn jìn.', es: 'Aunque el alquiler es caro, está muy cerca de la oficina.' }
        ],
        explicacion: 'Dentro de 虽然…但是 no entra 也. 离 + lugar + 近/远 es la estructura de distancia, sin 的.'
      }
    ]
  },

  {
    tema: 'cai-jiu', titulo: '才 / 就 · la expectativa de tiempo', corto: 'Antes o después de lo esperado', nivel: 'HSK2',
    chuleta: '就 = antes de lo esperado o enseguida. 才 = más tarde de lo esperado, con un punto de reproche. Los dos van delante del verbo, nunca al final.',
    items: [
      {
        id: 'cj-01',
        consigna: 'Contrasta la hora a la que llegaste tú y a la que llegó otra persona.',
        contexto: 'Le cuentas a un compañero cómo fue la reunión de ayer.',
        molde: '我 ___ 就 ___ 了，他 ___ 才 ___ 。',
        objetivo: ['就 antes del verbo', '才 antes del verbo con hora tardía'],
        vocabulario: [
          { zh: '就', py: 'jiù', es: 'ya, tan pronto' },
          { zh: '才', py: 'cái', es: 'apenas, tan tarde' },
          { zh: '到', py: 'dào', es: 'llegar' },
          { zh: '办公室', py: 'bàngōngshì', es: 'oficina' },
          { zh: '八点', py: 'bā diǎn', es: 'las ocho' },
          { zh: '开会', py: 'kāihuì', es: 'reunirse' }
        ],
        modelos: [
          { zh: '我八点就到了，他十点才来。', py: 'Wǒ bā diǎn jiù dào le, tā shí diǎn cái lái.', es: 'Yo llegué ya a las ocho; él no vino hasta las diez.' },
          { zh: '他三点就做完了，我五点才做完。', py: 'Tā sān diǎn jiù zuò wán le, wǒ wǔ diǎn cái zuò wán.', es: 'Él terminó ya a las tres; yo no acabé hasta las cinco.' }
        ],
        explicacion: 'La hora va antes de 就/才. 就 + 了 marca que se cumplió pronto; 才 no lleva 了 delante del verbo, lo lleva la frase.'
      },
      {
        id: 'cj-02',
        consigna: 'Explica que algo se retrasó por una razón concreta.',
        contexto: 'Entregaste la tarea muy tarde y das la explicación en clase.',
        molde: '因为 ___ ，所以我 ___ 才 ___ 。',
        objetivo: ['因为 … 所以 … con 才', 'justificar un retraso'],
        vocabulario: [
          { zh: '路上', py: 'lùshang', es: 'en el camino' },
          { zh: '堵车', py: 'dǔchē', es: 'atasco' },
          { zh: '交', py: 'jiāo', es: 'entregar' },
          { zh: '作业', py: 'zuòyè', es: 'tarea' },
          { zh: '十二点', py: "shí'èr diǎn", es: 'las doce' },
          { zh: '修理', py: 'xiūlǐ', es: 'reparar' }
        ],
        modelos: [
          { zh: '因为路上堵车，所以我九点才到学校。', py: 'Yīnwèi lùshang dǔchē, suǒyǐ wǒ jiǔ diǎn cái dào xuéxiào.', es: 'Como había atasco, no llegué a la escuela hasta las nueve.' },
          { zh: '因为电脑坏了，所以我昨天晚上十二点才交作业。', py: 'Yīnwèi diànnǎo huài le, suǒyǐ wǒ zuótiān wǎnshang shí\'èr diǎn cái jiāo zuòyè.', es: 'Como el ordenador se estropeó, no entregué la tarea hasta las doce de anoche.' }
        ],
        explicacion: '才 se pega al verbo que se retrasó, no a la hora. 坏了 es "se estropeó": verbo + 了 sin objeto.'
      }
    ]
  },

  {
    tema: 'shi-de', titulo: '是…的 · la circunstancia', corto: 'Cómo pasó, no qué pasó', nivel: 'HSK2',
    chuleta: 'Cuando el hecho ya ocurrió y quieres destacar cómo, cuándo o dónde pasó, lo envuelves con 是…的: 我是坐地铁来的. El hecho se da por sabido; lo nuevo es la circunstancia.',
    items: [
      {
        id: 'sd-01',
        consigna: 'Explica cómo llegaste a una cita y por qué elegiste ese medio.',
        contexto: 'Llegas a una entrevista y comentas el trayecto con la recepcionista.',
        molde: '我是 ___ 来的，因为 ___ 。',
        objetivo: ['是 … 的 envolviendo el medio o el tiempo', 'justificación con 太…了'],
        vocabulario: [
          { zh: '坐', py: 'zuò', es: 'tomar (un transporte)' },
          { zh: '地铁', py: 'dìtiě', es: 'metro' },
          { zh: '打车', py: 'dǎchē', es: 'tomar un taxi' },
          { zh: '高铁', py: 'gāotiě', es: 'tren de alta velocidad' },
          { zh: '小时', py: 'xiǎoshí', es: 'hora (duración)' },
          { zh: '贵', py: 'guì', es: 'caro' }
        ],
        modelos: [
          { zh: '我是坐地铁来的，因为打车太贵了。', py: 'Wǒ shì zuò dìtiě lái de, yīnwèi dǎchē tài guì le.', es: 'Vine en metro, porque el taxi es demasiado caro.' },
          { zh: '我们是昨天下午到的，坐了六个小时的高铁。', py: 'Wǒmen shì zuótiān xiàwǔ dào de, zuò le liù ge xiǎoshí de gāotiě.', es: 'Llegamos ayer por la tarde; fueron seis horas de tren.' }
        ],
        explicacion: '是 va delante de la circunstancia y 的 al final, justo antes de la coma. Si el verbo lleva objeto, 的 se pone delante del objeto: 我是昨天买的票.'
      },
      {
        id: 'sd-02',
        consigna: 'Pregunta a alguien cómo se enteró de una noticia y contesta tú.',
        contexto: 'Te enteras de que un amigo cambió de trabajo y quieres saber cómo lo supo.',
        molde: '你是怎么 ___ 的？我是 ___ 的。',
        objetivo: ['pregunta 是怎么…的', 'respuesta con la misma estructura'],
        vocabulario: [
          { zh: '怎么', py: 'zěnme', es: 'cómo' },
          { zh: '知道', py: 'zhīdào', es: 'saber' },
          { zh: '听说', py: 'tīngshuō', es: 'oír decir' },
          { zh: '消息', py: 'xiāoxi', es: 'noticia' },
          { zh: '网上', py: 'wǎngshang', es: 'en internet' },
          { zh: '看到', py: 'kàn dào', es: 'ver, encontrarse' }
        ],
        modelos: [
          { zh: '你是怎么知道这个消息的？我是听同事说的。', py: 'Nǐ shì zěnme zhīdào zhège xiāoxi de? Wǒ shì tīng tóngshì shuō de.', es: '¿Cómo te enteraste de esta noticia? Me lo dijo un compañero.' },
          { zh: '你是怎么找到这份工作的？我是在网上看到的。', py: 'Nǐ shì zěnme zhǎo dào zhè fèn gōngzuò de? Wǒ shì zài wǎngshang kàn dào de.', es: '¿Cómo encontraste este trabajo? Lo vi en internet.' }
        ],
        explicacion: 'La pregunta abre con 是怎么 y cierra con 的. 听说 no necesita sujeto: es "se dice que" o "me han dicho".'
      }
    ]
  }
]);
