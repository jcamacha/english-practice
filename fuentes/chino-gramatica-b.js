/* Segunda parte de gramática china (HSK2-3): seis temas con tres tareas de
   creación libre cada uno. Mantiene el esquema exacto de chino-gramatica.js
   para concatenarse en window.ZH_GRAMATICA. */
window.ZH_GRAMATICA = (window.ZH_GRAMATICA || []).concat([

  {
    tema: 'de', titulo: '得 · complemento de grado', corto: 'Qué tan bien haces algo', nivel: 'HSK2',
    chuleta: 'Para evaluar cómo sale una acción se usa verbo + 得 + adjetivo: 他跑得很快 o 你说得对. Si hay objeto, el verbo se repite para dejar 得 pegado al segundo verbo (写字写得很好), y la negación va después de 得 (起得不早). No confundas las tres partículas: 的 acompaña al sustantivo, 地 va antes del verbo y 得 evalúa detrás del verbo; el error típico es calcar el español y soltar el adjetivo sin 得.',
    items: [
      {
        id: 'de-01',
        consigna: 'Evalúa cómo realiza dos actividades físicas un amigo tuyo usando verbo + 得 + grado.',
        contexto: 'Estás viendo entrenar al equipo de la escuela y comentas con un compañero quién destaca.',
        molde: '我朋友 ___ 得 ___ ，___ 得也 ___ 。',
        objetivo: ['verbo + 得 + 很 / 非常 + adjetivo', '得 pegado al verbo sin confundirlo con 的 ni 地'],
        vocabulario: [
          { zh: '得', py: 'de', es: 'partícula de grado' },
          { zh: '跑', py: 'pǎo', es: 'correr' },
          { zh: '快', py: 'kuài', es: 'rápido' },
          { zh: '跳', py: 'tiào', es: 'saltar' },
          { zh: '游', py: 'yóu', es: 'nadar' },
          { zh: '远', py: 'yuǎn', es: 'lejos' }
        ],
        modelos: [
          { zh: '我朋友跑得很快，跳得也很高。', py: 'Wǒ péngyou pǎo de hěn kuài, tiào de yě hěn gāo.', es: 'Mi amigo corre muy rápido y también salta muy alto.' },
          { zh: '我朋友游得非常快，跳得也很远。', py: 'Wǒ péngyou yóu de fēicháng kuài, tiào de yě hěn yuǎn.', es: 'Mi amigo nada rapidísimo y además salta muy lejos.' }
        ],
        explicacion: 'El verbo se enlaza mediante 得 con el grado (很快, 非常快) y 也 se coloca después de 得. Así evitas poner 的 en lugar de 得 o pegar el adjetivo directo al verbo como en español.'
      },
      {
        id: 'de-02',
        consigna: 'Di qué tan bien hace un familiar una actividad con objeto directo, repitiendo el verbo antes de 得.',
        contexto: 'En una comida presumes la buena letra o la sazón de alguien de tu familia.',
        molde: '她 ___ ___ 得 ___ 。',
        objetivo: ['verbo + objeto + verbo repetido + 得', 'intensificador (非常 o 特别) antes del adjetivo'],
        vocabulario: [
          { zh: '写字', py: 'xiě zì', es: 'escribir a mano' },
          { zh: '做饭', py: 'zuòfàn', es: 'cocinar' },
          { zh: '好看', py: 'hǎokàn', es: 'bonito' },
          { zh: '好吃', py: 'hǎochī', es: 'rico, sabroso' },
          { zh: '非常', py: 'fēicháng', es: 'muchísimo, muy' },
          { zh: '特别', py: 'tèbié', es: 'especialmente, muy' }
        ],
        modelos: [
          { zh: '她姐姐写字写得非常好看。', py: 'Tā jiějie xiě zì xiě de fēicháng hǎokàn.', es: 'Su hermana mayor escribe a mano muy bonito.' },
          { zh: '她妈妈做饭做得特别好吃。', py: 'Tā māma zuòfàn zuò de tèbié hǎochī.', es: 'Su mamá cocina especialmente rico.' }
        ],
        explicacion: 'Como 得 nunca puede ir detrás de un sustantivo, se repite el verbo tras el objeto (写字写得, 做饭做得). Esto evita el error común de escribir 写字得好看, que en chino no existe.'
      },
      {
        id: 'de-03',
        consigna: 'Dale la razón a tu interlocutor y reconoce algo que no hiciste bien o temprano, negando detrás de 得.',
        contexto: 'Tu profesor te recomienda descansar mejor porque te ve bostezando en la primera hora.',
        molde: '你说得 ___ ，我 ___ 得不 ___ 。',
        objetivo: ['aprobación con 说得(很)对', 'negación colocada después de 得 (得不 + adjetivo)'],
        vocabulario: [
          { zh: '说', py: 'shuō', es: 'decir, hablar' },
          { zh: '对', py: 'duì', es: 'correcto, cierto' },
          { zh: '起', py: 'qǐ', es: 'levantarse' },
          { zh: '早', py: 'zǎo', es: 'temprano' },
          { zh: '睡', py: 'shuì', es: 'dormir' },
          { zh: '昨晚', py: 'zuówǎn', es: 'anoche' }
        ],
        modelos: [
          { zh: '你说得对，我早上起得不早。', py: 'Nǐ shuō de duì, wǒ zǎoshang qǐ de bù zǎo.', es: 'Tienes razón, en la mañana no me levanto temprano.' },
          { zh: '你说得很对，我昨晚睡得不好。', py: 'Nǐ shuō de hěn duì, wǒ zuówǎn shuì de bù hǎo.', es: 'Tienes toda la razón, anoche no dormí bien.' }
        ],
        explicacion: 'Para negar el grado de una acción, 不 va después de 得 (起得不早, 睡得不好) y sustituye a 很. Si pusieras 不 antes del verbo dirías que no te levantaste o no dormiste nada.'
      }
    ]
  },

  {
    tema: 'zhe', titulo: '着 / 正在 · acción en curso', corto: 'En pleno acto o estado', nivel: 'HSK2',
    chuleta: '正在 delante del verbo marca una acción dinámica que ocurre en este preciso instante, a menudo cerrada con 呢: 他正在打电话呢. En cambio, verbo + 着 describe un estado continuo o postura que permanece tras una acción previa: 门开着, 她穿着红衣服. El hispanohablante suele traducir cualquier gerundio con 正在 y comete el error de usarlo para estados fijos o de mezclar 着 con 了.',
    items: [
      {
        id: 'zhe-01',
        consigna: 'Explica qué actividad está haciendo alguien justo ahora con 正在…呢 y por qué no puede salir.',
        contexto: 'Tocan a la puerta buscando a tu hermano, pero en este momento está ocupado adentro.',
        molde: '___ 正在 ___ 呢，现在不能 ___ 。',
        objetivo: ['正在 + verbo de acción + 呢', 'ausencia de 了 porque la acción sigue abierta'],
        vocabulario: [
          { zh: '正在', py: 'zhèngzài', es: 'estar haciendo (ahora)' },
          { zh: '打电话', py: 'dǎ diànhuà', es: 'hablar por teléfono' },
          { zh: '洗澡', py: 'xǐzǎo', es: 'bañarse' },
          { zh: '呢', py: 'ne', es: 'partícula de curso activo' },
          { zh: '出来', py: 'chūlái', es: 'salir (hacia acá)' },
          { zh: '开门', py: 'kāi mén', es: 'abrir la puerta' }
        ],
        modelos: [
          { zh: '他正在打电话呢，现在不能出来。', py: 'Tā zhèngzài dǎ diànhuà ne, xiànzài bù néng chūlái.', es: 'Él está hablando por teléfono, ahora no puede salir.' },
          { zh: '哥哥正在洗澡呢，现在不能开门。', py: 'Gēge zhèngzài xǐzǎo ne, xiànzài bù néng kāi mén.', es: 'Mi hermano mayor se está bañando, ahora no puede abrir la puerta.' }
        ],
        explicacion: '正在 precede a un verbo con movimiento o actividad y 呢 subraya que ocurre en este instante. Evita cerrar la frase con 了, porque chocan la acción en progreso y la acción terminada.'
      },
      {
        id: 'zhe-02',
        consigna: 'Describe cómo permanecen las puertas, ventanas o luces de un lugar usando verbo + 着.',
        contexto: 'Pasas de noche frente a un salón o cuarto y observas si quedó abierto o cerrado.',
        molde: '___ 的 ___ ___ 着，___ 也 ___ 着。',
        objetivo: ['verbo + 着 para estado estático resultante', 'sin 正在 porque nadie ejecuta el gesto ahora'],
        vocabulario: [
          { zh: '着', py: 'zhe', es: 'partícula de estado continuo' },
          { zh: '门', py: 'mén', es: 'puerta' },
          { zh: '开', py: 'kāi', es: 'abrir, estar abierto' },
          { zh: '关', py: 'guān', es: 'cerrar, estar cerrado' },
          { zh: '亮', py: 'liàng', es: 'brillar, estar encendido' },
          { zh: '锁', py: 'suǒ', es: 'cerrar con llave' }
        ],
        modelos: [
          { zh: '教室的门开着，灯也还亮着。', py: 'Jiàoshì de mén kāi zhe, dēng yě hái liàng zhe.', es: 'La puerta del salón está abierta y la luz también sigue encendida.' },
          { zh: '房间的窗户关着，门也锁着。', py: 'Fángjiān de chuānghu guān zhe, mén yě suǒ zhe.', es: 'La ventana del cuarto está cerrada y la puerta también tiene llave.' }
        ],
        explicacion: '开着, 关着 y 亮着 retratan un estado que dura, sin nadie moviendo la puerta en ese momento. Usar 正在开门 sería un error porque significaría que alguien la está abriendo justo ahora.'
      },
      {
        id: 'zhe-03',
        consigna: 'Señala a una persona por la ropa o accesorios que trae puestos con 着 y di qué hace con 正在.',
        contexto: 'Buscas a un conocido en una cafetería llena y le indicas a tu acompañante quién es.',
        molde: '那个人 ___ 着 ___ ，正在 ___ 。',
        objetivo: ['穿着 o 戴着 para lo que ya lleva puesto', '正在 + verbo para la actividad del momento'],
        vocabulario: [
          { zh: '穿', py: 'chuān', es: 'llevar puesto (ropa)' },
          { zh: '戴', py: 'dài', es: 'usar, traer puesto (accesorios)' },
          { zh: '眼镜', py: 'yǎnjìng', es: 'lentes' },
          { zh: '红衣服', py: 'hóng yīfu', es: 'ropa roja' },
          { zh: '看书', py: 'kàn shū', es: 'leer un libro' },
          { zh: '说话', py: 'shuōhuà', es: 'conversar, hablar' }
        ],
        modelos: [
          { zh: '那个人穿着红衣服，正在看书。', py: 'Nàge rén chuān zhe hóng yīfu, zhèngzài kàn shū.', es: 'Esa persona lleva ropa roja y está leyendo.' },
          { zh: '那个人戴着眼镜，正在跟老师说话。', py: 'Nàge rén dài zhe yǎnjìng, zhèngzài gēn lǎoshī shuōhuà.', es: 'Esa persona trae lentes puestos y está hablando con el profesor.' }
        ],
        explicacion: 'Tener ropa o lentes puestos es un estado fijo que pide 着, mientras que leer o conversar es la acción activa con 正在. Decir 正在穿衣服 cambiaría el sentido a que se está vistiendo en media cafetería.'
      }
    ]
  },

  {
    tema: 'gen', titulo: '跟…一样 · comparación de igualdad', corto: 'Tan… como, igual que', nivel: 'HSK3',
    chuleta: 'Para igualar dos elementos se usa A 跟 B 一样 + adjetivo, o solo A 跟 B 一样 si la cualidad ya se entiende: 我跟他一样高. Para negar la igualdad basta colocar 不 delante de 一样 (A 跟 B 不一样). El error típico del hispanohablante es meter 很 antes del adjetivo o imitar el orden español poniendo el adjetivo delante de 跟.',
    items: [
      {
        id: 'gen-01',
        consigna: 'Compara a dos personas diciendo que coinciden en estatura, edad o carga de trabajo con 跟…一样.',
        contexto: 'Un compañero nuevo pregunta si tú y tu hermano o amigo tienen la misma edad y ritmo.',
        molde: '我跟 ___ 一样 ___ ，___ 。',
        objetivo: ['A 跟 B 一样 + adjetivo al final', 'adjetivo limpio sin 很 ni 非常'],
        vocabulario: [
          { zh: '跟', py: 'gēn', es: 'con, respecto a' },
          { zh: '一样', py: 'yíyàng', es: 'igual, lo mismo' },
          { zh: '高', py: 'gāo', es: 'alto' },
          { zh: '大', py: 'dà', es: 'mayor, de edad' },
          { zh: '忙', py: 'máng', es: 'ocupado' },
          { zh: '每天', py: 'měitiān', es: 'todos los días' }
        ],
        modelos: [
          { zh: '我跟他一样高，也跟他一样大。', py: 'Wǒ gēn tā yíyàng gāo, yě gēn tā yíyàng dà.', es: 'Soy tan alto como él y también tengo su misma edad.' },
          { zh: '我跟姐姐一样忙，每天都加班。', py: 'Wǒ gēn jiějie yíyàng máng, měitiān dōu jiābān.', es: 'Estoy tan ocupado como mi hermana mayor; a diario hago horas extra.' }
        ],
        explicacion: 'El referente va introducido por 跟 antes de 一样 y el adjetivo cierra el bloque comparativo. Así evitas el error de escribir 一样很高, pues 一样 ya fija el grado y rechaza 很.'
      },
      {
        id: 'gen-02',
        consigna: 'Iguala el precio de dos objetos o el clima de dos días empleando 跟…一样 + adjetivo.',
        contexto: 'Revisas dos mochilas en una tienda o comentas el calor de hoy frente al de ayer.',
        molde: '___ 跟 ___ 一样 ___ 。',
        objetivo: ['sustantivo + 跟 + segundo término + 一样 + adjetivo', 'omisión natural del sustantivo repetido tras 那个 o 昨天'],
        vocabulario: [
          { zh: '这个', py: 'zhège', es: 'este' },
          { zh: '那个', py: 'nàge', es: 'aquel, ese' },
          { zh: '贵', py: 'guì', es: 'caro' },
          { zh: '重', py: 'zhòng', es: 'pesado' },
          { zh: '天气', py: 'tiānqì', es: 'clima, tiempo' },
          { zh: '热', py: 'rè', es: 'caluroso' }
        ],
        modelos: [
          { zh: '这个书包跟那个一样贵，也一样重。', py: 'Zhège shūbāo gēn nàge yíyàng guì, yě yíyàng zhòng.', es: 'Esta mochila es tan cara como aquella y también igual de pesada.' },
          { zh: '今天的天气跟昨天一样热。', py: 'Jīntiān de tiānqì gēn zuótiān yíyàng rè.', es: 'El clima de hoy está igual de caluroso que el de ayer.' }
        ],
        explicacion: 'Cuando el sustantivo ya apareció al inicio, basta decir 那个 o 昨天 en el segundo término sin repetirlo. Mantener el adjetivo detrás de 一样 evita calcar el orden español "igual de caro que aquel".'
      },
      {
        id: 'gen-03',
        consigna: 'Señala que las cosas de un lugar son distintas a las de otro o a las de antes con 跟…不一样.',
        contexto: 'Llevas unos meses viviendo en otra ciudad y comparas la comida o la vida diaria.',
        molde: '这里的 ___ 跟 ___ 不一样。',
        objetivo: ['negación A 跟 B 不一样', 'posesivo o modificador con 的 en el primer término'],
        vocabulario: [
          { zh: '不一样', py: 'bù yíyàng', es: 'diferente, distinto' },
          { zh: '这里', py: 'zhèlǐ', es: 'aquí' },
          { zh: '菜', py: 'cài', es: 'comida, platillos' },
          { zh: '老家', py: 'lǎojiā', es: 'ciudad natal, tierra' },
          { zh: '生活', py: 'shēnghuó', es: 'vida' },
          { zh: '完全', py: 'wánquán', es: 'completamente' }
        ],
        modelos: [
          { zh: '这里的菜跟我老家的不一样。', py: 'Zhèlǐ de cài gēn wǒ lǎojiā de bù yíyàng.', es: 'La comida de aquí es diferente a la de mi tierra.' },
          { zh: '这里的生活跟以前完全不一样。', py: 'Zhèlǐ de shēnghuó gēn yǐqián wánquán bù yíyàng.', es: 'La vida de aquí es completamente distinta a la de antes.' }
        ],
        explicacion: 'La negación recae directo sobre 一样 (不一样), dejando 跟 intacto para presentar la referencia. Evita negar delante de 跟 (不跟…一样), que suena forzado cuando solo describes diferencias.'
      }
    ]
  },

  {
    tema: 'chule', titulo: '除了…以外 · excepción', corto: 'Todo menos una cosa', nivel: 'HSK3',
    chuleta: '除了 A (以外) aísla un elemento al inicio, y la segunda cláusula necesita un adverbio que aclare si excluyes o sumas. Con 都 marcas excepción excluyente ("salvo A, todos o nada"): 除了他以外，大家都来了; en cambio, con 还 o 也 sumas ("además de A, también"): 除了茶以外，我也喝咖啡. El error típico del hispanohablante es traducir "excepto" a secas y olvidar 都, 还 o 也 antes del verbo.',
    items: [
      {
        id: 'chule-01',
        consigna: 'Di que todo el grupo llegó salvo una sola persona, usando 除了…以外 con 都.',
        contexto: 'El maestro pasa lista al iniciar la clase y pregunta si falta alguien del salón.',
        molde: '除了 ___ 以外，___ 都 ___ 了。',
        objetivo: ['除了 + excepción + 以外 en la primera parte', '都 obligatorio después del sujeto colectivo'],
        vocabulario: [
          { zh: '除了', py: 'chúle', es: 'excepto, salvo' },
          { zh: '以外', py: 'yǐwài', es: 'fuera de (cierra 除了)' },
          { zh: '大家', py: 'dàjiā', es: 'todos' },
          { zh: '都', py: 'dōu', es: 'todos (adverbio)' },
          { zh: '同学', py: 'tóngxué', es: 'compañero de clase' },
          { zh: '到', py: 'dào', es: 'llegar' }
        ],
        modelos: [
          { zh: '除了他以外，大家都已经到了。', py: 'Chúle tā yǐwài, dàjiā dōu yǐjīng dào le.', es: 'Salvo él, todos los demás ya llegaron.' },
          { zh: '除了小王以外，同学们都来了。', py: 'Chúle Xiǎo Wáng yǐwài, tóngxuémen dōu lái le.', es: 'Excepto Xiao Wang, todos los compañeros vinieron.' }
        ],
        explicacion: '除了…以外 saca la única excepción y 都 abarca al resto del grupo antes del verbo. Si omites 都 detrás de 大家 o 同学们, la frase queda coja como calco directo del español.'
      },
      {
        id: 'chule-02',
        consigna: 'Aclara que no tomas ni comes nada salvo una bebida o alimento concreto, con 除了…以外 y 都不.',
        contexto: 'Te ofrecen varias opciones en una cena y explicas tu única excepción.',
        molde: '除了 ___ 以外，___ 都 ___ 。',
        objetivo: ['除了…以外 para fijar lo único aceptado', 'orden estricto 都不 para negación total'],
        vocabulario: [
          { zh: '茶', py: 'chá', es: 'té' },
          { zh: '饮料', py: 'yǐnliào', es: 'bebida' },
          { zh: '别的', py: 'biéde', es: 'otros, las demás' },
          { zh: '水果', py: 'shuǐguǒ', es: 'fruta' },
          { zh: '什么', py: 'shénme', es: 'qué, nada (con 都不)' },
          { zh: '晚上', py: 'wǎnshang', es: 'por la noche' }
        ],
        modelos: [
          { zh: '除了茶以外，别的饮料我都不喝。', py: 'Chúle chá yǐwài, biéde yǐnliào wǒ dōu bù hē.', es: 'Aparte de té, no tomo ninguna otra bebida.' },
          { zh: '除了水果以外，晚上我什么都不吃。', py: 'Chúle shuǐguǒ yǐwài, wǎnshang wǒ shénme dōu bù chī.', es: 'Excepto fruta, en la noche no como nada.' }
        ],
        explicacion: 'Para excluir todo lo demás se usa 都不 ("ninguno"), con 都 siempre delante de 不. Invertirlo a 不都 cambiaría el sentido a "no todos" y arruinaría la excepción absoluta.'
      },
      {
        id: 'chule-03',
        consigna: 'Cuenta que además de un idioma o materia también estudias otro, combinando 除了…以外 con 还.',
        contexto: 'En una entrevista académica te preguntan qué cursos o lenguas manejas.',
        molde: '除了 ___ 以外，我还 ___ 。',
        objetivo: ['除了…以外 con sentido aditivo ("además de")', '还 delante del verbo en lugar de 都'],
        vocabulario: [
          { zh: '还', py: 'hái', es: 'además, también' },
          { zh: '中文', py: 'Zhōngwén', es: 'idioma chino' },
          { zh: '英语', py: 'Yīngyǔ', es: 'idioma inglés' },
          { zh: '数学', py: 'shùxué', es: 'matemáticas' },
          { zh: '历史', py: 'lìshǐ', es: 'historia' },
          { zh: '会', py: 'huì', es: 'saber (una habilidad)' }
        ],
        modelos: [
          { zh: '除了英语以外，我还会说中文。', py: 'Chúle Yīngyǔ yǐwài, wǒ hái huì shuō Zhōngwén.', es: 'Además de inglés, también sé hablar chino.' },
          { zh: '除了数学以外，我还在学历史。', py: 'Chúle shùxué yǐwài, wǒ hái zài xué lìshǐ.', es: 'Además de matemáticas, también estoy estudiando historia.' }
        ],
        explicacion: 'Sustituir 都 por 还 cambia la regla de excluir ("salvo") a sumar ("además de"). Esto evita la ambigüedad de no saber si el primer elemento cuenta o queda fuera.'
      }
    ]
  },

  {
    tema: 'lian', titulo: '连…都/也 · énfasis', corto: 'Incluso, ni siquiera', nivel: 'HSK3',
    chuleta: '连 + caso extremo + 都 / 也 + verbo destaca un ejemplo límite: en afirmativo significa "incluso" (连小孩都知道) y en negativo "ni siquiera" (他连饭都没吃). Cuando enfatizas el objeto directo, este se adelanta entre 连 y 都 / 也, antes del verbo. El error típico del hispanohablante es dejar el objeto detrás del verbo como en español o comerse 都 / 也.',
    items: [
      {
        id: 'lian-01',
        consigna: 'Destaca que algo es tan sencillo que incluso un niño lo sabe o entiende, usando 连…都.',
        contexto: 'Un compañero cree que una frase o pregunta es dificilísima y le muestras que es elemental.',
        molde: '___ 很简单，连 ___ 都 ___ 。',
        objetivo: ['连 + sujeto extremo + 都 + verbo', '都 colocado justo antes del verbo final'],
        vocabulario: [
          { zh: '连', py: 'lián', es: 'incluso, hasta' },
          { zh: '小孩', py: 'xiǎohái', es: 'niño' },
          { zh: '知道', py: 'zhīdào', es: 'saber' },
          { zh: '问题', py: 'wèntí', es: 'pregunta, problema' },
          { zh: '简单', py: 'jiǎndān', es: 'sencillo, fácil' },
          { zh: '懂', py: 'dǒng', es: 'entender' }
        ],
        modelos: [
          { zh: '这个问题很简单，连小孩都知道。', py: 'Zhège wèntí hěn jiǎndān, lián xiǎohái dōu zhīdào.', es: 'Esta pregunta es muy sencilla, hasta los niños lo saben.' },
          { zh: '这句话很简单，连我弟弟都懂。', py: 'Zhè jù huà hěn jiǎndān, lián wǒ dìdi dōu dǒng.', es: 'Esta frase es muy sencilla, incluso mi hermano menor la entiende.' }
        ],
        explicacion: '连 abre el foco sobre el sujeto menos esperado y 都 lo cierra antes del verbo. Si olvidas 都 y dices solo 连小孩知道, la estructura enfática queda incompleta.'
      },
      {
        id: 'lian-02',
        consigna: 'Explica que alguien estuvo tan ocupado que ni siquiera comió o tomó agua, adelantando el objeto con 连…都没.',
        contexto: 'Tu colega lleva toda la mañana trabajando sin pausa y comentas que no ha probado bocado.',
        molde: '他今天 ___ ，连 ___ 都没 ___ 。',
        objetivo: ['连 + objeto adelantado + 都没 + verbo', 'verbo final sin repetir el objeto detrás'],
        vocabulario: [
          { zh: '早饭', py: 'zǎofàn', es: 'desayuno' },
          { zh: '水', py: 'shuǐ', es: 'agua' },
          { zh: '一口', py: 'yì kǒu', es: 'un bocado, un trago' },
          { zh: '没', py: 'méi', es: 'no (hecho pasado)' },
          { zh: '吃', py: 'chī', es: 'comer' },
          { zh: '喝', py: 'hē', es: 'tomar, beber' }
        ],
        modelos: [
          { zh: '他今天太忙了，连早饭都没吃。', py: 'Tā jīntiān tài máng le, lián zǎofàn dōu méi chī.', es: 'Hoy estuvo tan ocupado que ni siquiera desayunó.' },
          { zh: '他今天很忙，连一口水都没喝。', py: 'Tā jīntiān hěn máng, lián yì kǒu shuǐ dōu méi hē.', es: 'Hoy está muy ocupado; no ha tomado ni un trago de agua.' }
        ],
        explicacion: 'El objeto enfatizado (早饭, 一口水) se adelanta entre 连 y 都没, dejando el verbo limpio al cierre. Evita repetir el sustantivo al final diciendo 连早饭都没吃早饭.'
      },
      {
        id: 'lian-03',
        consigna: 'Di que alguien no descansa ni en fin de semana o no sabe ni una frase de un idioma, con 连…也不.',
        contexto: 'Hablas de un compañero adicto al trabajo o de un idioma que apenas vas a empezar desde cero.',
        molde: '___ 连 ___ 也不 ___ 。',
        objetivo: ['连 + tiempo o cantidad mínima + 也不 + verbo', 'uso de 也 como variante enfática en negación'],
        vocabulario: [
          { zh: '也', py: 'yě', es: 'ni siquiera (con 连 y negación)' },
          { zh: '周末', py: 'zhōumò', es: 'fin de semana' },
          { zh: '休息', py: 'xiūxi', es: 'descansar' },
          { zh: '一句', py: 'yí jù', es: 'una sola frase' },
          { zh: '法语', py: 'Fǎyǔ', es: 'idioma francés' },
          { zh: '不会', py: 'bú huì', es: 'no saber (hacer algo)' }
        ],
        modelos: [
          { zh: '他每天加班，连周末也不休息。', py: 'Tā měitiān jiābān, lián zhōumò yě bù xiūxi.', es: 'Él hace horas extra a diario; ni siquiera el fin de semana descansa.' },
          { zh: '我现在连一句法语也不会说。', py: 'Wǒ xiànzài lián yí jù Fǎyǔ yě bú huì shuō.', es: 'Ahora mismo no sé decir ni una sola frase en francés.' }
        ],
        explicacion: 'En negaciones habituales o de habilidad, 也不 alterna con 都不 para expresar "ni siquiera". Colocar 周末 o 一句法语 entre 连 y 也 evita dejar el complemento al final como en español.'
      }
    ]
  },

  {
    tema: 'yi-jiu', titulo: '一…就 · secuencia inmediata', corto: 'En cuanto pasa A, pasa B', nivel: 'HSK3',
    chuleta: '一 + acción 1 + 就 + acción 2 expresa que la segunda ocurre enseguida tras la primera o siempre que esta sucede: 我一回家就睡觉. Si el sujeto es el mismo, va al principio antes de 一; si hay dos sujetos distintos, cada uno precede a su parte (他一说，我就明白了). El error típico del hispanohablante es poner 就 delante del segundo sujeto (他一说就我明白了), olvidando que 就 va siempre detrás del sujeto.',
    items: [
      {
        id: 'yi-jiu-01',
        consigna: 'Cuenta qué haces inmediatamente al llegar a casa o al terminar la clase usando 一…就 con un solo sujeto.',
        contexto: 'Platicas con un amigo sobre tu rutina entre semana cuando acabas el día.',
        molde: '我 ___ 一 ___ 就 ___ 。',
        objetivo: ['sujeto único colocado antes de 一', '一 + primera acción + 就 + segunda acción sin repetir sujeto'],
        vocabulario: [
          { zh: '一…就…', py: 'yī… jiù…', es: 'en cuanto…, apenas…' },
          { zh: '回家', py: 'huí jiā', es: 'regresar a casa' },
          { zh: '睡觉', py: 'shuìjiào', es: 'dormir, acostarse' },
          { zh: '下课', py: 'xiàkè', es: 'terminar la clase' },
          { zh: '图书馆', py: 'túshūguǎn', es: 'biblioteca' },
          { zh: '每天', py: 'měitiān', es: 'todos los días' }
        ],
        modelos: [
          { zh: '我昨晚一回家就去睡觉了。', py: 'Wǒ zuówǎn yì huí jiā jiù qù shuìjiào le.', es: 'Anoche, en cuanto llegué a casa me fui a dormir.' },
          { zh: '我每天一下课就去图书馆。', py: 'Wǒ měitiān yí xiàkè jiù qù túshūguǎn.', es: 'Todos los días, apenas termina la clase me voy a la biblioteca.' }
        ],
        explicacion: 'Cuando ambas acciones tienen el mismo sujeto, 我 se pone una sola vez al inicio y 就 enlaza directo con el segundo verbo. Evita repetir 我 detrás de 就 o dejar fuera 就 en la segunda mitad.'
      },
      {
        id: 'yi-jiu-02',
        consigna: 'Describe una reacción inmediata entre dos personas distintas colocando el segundo sujeto antes de 就.',
        contexto: 'No entendías un tema en el salón, pero bastó la intervención del profesor para cambiar todo.',
        molde: '___ 一 ___ ，___ 就 ___ 了。',
        objetivo: ['sujeto 1 + 一 + verbo 1', 'sujeto 2 colocado antes de 就 + verbo 2 + 了'],
        vocabulario: [
          { zh: '老师', py: 'lǎoshī', es: 'profesor' },
          { zh: '解释', py: 'jiěshì', es: 'explicar' },
          { zh: '明白', py: 'míngbai', es: 'entender, quedar claro' },
          { zh: '进来', py: 'jìnlái', es: 'entrar (hacia acá)' },
          { zh: '安静', py: 'ānjìng', es: 'tranquilo, en silencio' },
          { zh: '就', py: 'jiù', es: 'enseguida, de inmediato' }
        ],
        modelos: [
          { zh: '老师一解释，我就完全明白了。', py: 'Lǎoshī yì jiěshì, wǒ jiù wánquán míngbai le.', es: 'Apenas explicó el profesor, entendí por completo.' },
          { zh: '老师一进来，大家就安静了。', py: 'Lǎoshī yí jìnlái, dàjiā jiù ānjìng le.', es: 'En cuanto entró el profesor, todos guardaron silencio.' }
        ],
        explicacion: 'Al haber dos sujetos distintos, el segundo sujeto (我, 大家) va obligatoriamente delante de 就. Así evitas el error clásico de decir 就我明白了 calcando "entonces yo entendí".'
      },
      {
        id: 'yi-jiu-03',
        consigna: 'Explica una reacción física que siempre te pasa al tomar café o comer picante, usando 一…就.',
        contexto: 'Rechazas algo que te ofrecen en una reunión y cuentas qué efecto te provoca siempre.',
        molde: '我一 ___ ，___ 就 ___ 。',
        objetivo: ['一…就 para causa y efecto habitual', 'sin 了 final por tratarse de una constante'],
        vocabulario: [
          { zh: '咖啡', py: 'kāfēi', es: 'café' },
          { zh: '头疼', py: 'tóuténg', es: 'doler la cabeza' },
          { zh: '辣', py: 'là', es: 'picante' },
          { zh: '脸', py: 'liǎn', es: 'cara' },
          { zh: '变', py: 'biàn', es: 'volverse, ponerse' },
          { zh: '红', py: 'hóng', es: 'rojo' }
        ],
        modelos: [
          { zh: '我一喝黑咖啡，晚上就头疼。', py: 'Wǒ yì hē hēi kāfēi, wǎnshang jiù tóuténg.', es: 'En cuanto tomo café negro, en la noche me duele la cabeza.' },
          { zh: '我一吃辣的菜，脸就会变红。', py: 'Wǒ yì chī là de cài, liǎn jiù huì biàn hóng.', es: 'Apenas como platillos picantes, la cara se me pone roja.' }
        ],
        explicacion: '一…就 también sirve para reglas habituales ("cada vez que pasa A, ocurre B"). Como describes una reacción constante y no un suceso aislado, evitas añadir 了 al final.'
      }
    ]
  }
]);
