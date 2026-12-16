// Generado por construir.py a partir de la carpeta guion/. No lo edites a mano:
// edita el guion y vuelve a ejecutar  python -I construir.py
window.CONTENIDO = {
 "pantallas": {
  "INICIO": {
   "codigo": "INICIO",
   "titulo": "Una conversación honesta sobre Dios y sobre Jesús",
   "tipo": "selector",
   "botones": [
    {
     "etiqueta": "🏺 Solo quiero ver qué se ha descubierto sobre la Biblia",
     "destino": "X0"
    }
   ],
   "cuerpo": "Bienvenido. Esta página no es un sermón. Es una conversación: te haremos preguntas, te mostraremos razones y **tú decides**.\n\n- No te pediremos tu nombre ni tu correo.\n- Tus respuestas se quedan en tu navegador; no se envían a nadie.\n- Puedes salir cuando quieras, y volver donde lo dejaste.\n- En cualquier momento puedes pulsar **\"Pero ¿y…?\"** para ver la respuesta a tu objeción favorita.\n\n**Para empezar, ¿desde dónde partes?**",
   "opciones": [
    {
     "etiqueta": "**No creo en Dios**",
     "destino": "INICIO2",
     "respuesta": null
    },
    {
     "etiqueta": "**No sé si Dios existe**",
     "destino": "B1",
     "respuesta": null
    },
    {
     "etiqueta": "**La Biblia me parece un cuento de hadas**",
     "destino": "L0",
     "respuesta": null
    },
    {
     "etiqueta": "**Creo en Dios, pero no en las religiones**",
     "destino": "R0",
     "respuesta": null
    },
    {
     "etiqueta": "**Creo en una energía, en el universo o en algo superior**, pero no en un Dios personal",
     "destino": "E0",
     "respuesta": null
    },
    {
     "etiqueta": "**Soy católico**",
     "destino": "K0",
     "respuesta": null
    },
    {
     "etiqueta": "**Le rezo a un santo o a una Virgen, o le hago promesas** (San Lázaro, la Caridad, Guadalupe…)",
     "destino": "V0",
     "respuesta": null
    },
    {
     "etiqueta": "**Creo en los orishas o practico la santería**",
     "destino": "Y0",
     "respuesta": null
    },
    {
     "etiqueta": "**Tengo otra religión**",
     "destino": "D0",
     "respuesta": null
    },
    {
     "etiqueta": "**Ya soy cristiano**: quiero herramientas para compartir mi fe",
     "destino": "F0",
     "respuesta": null
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[🏺 Solo quiero ver qué se ha descubierto sobre la Biblia → X0]"
  },
  "INICIO2": {
   "codigo": "INICIO2",
   "titulo": "Gracias por tu sinceridad",
   "tipo": "selector",
   "botones": [],
   "cuerpo": "Hay muchas formas de no creer. Para mostrarte lo que te pueda servir, una sola pregunta más:\n\n**¿Qué pesa más para ti?**",
   "opciones": [
    {
     "etiqueta": "**La falta de evidencia**",
     "destino": "A0",
     "respuesta": null
    },
    {
     "etiqueta": "**Que todo eso de la Biblia me suena a cuento de hadas**",
     "destino": "L0",
     "respuesta": null
    },
    {
     "etiqueta": "**El sufrimiento del mundo, o lo que he visto en la religión**",
     "destino": "H0",
     "respuesta": null
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "cada opción lleva a su ruta"
  },
  "A0": {
   "codigo": "A0",
   "titulo": "Valoras la evidencia. Nosotros también",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Vale, veamos",
     "destino": "A0b"
    }
   ],
   "cuerpo": "Si no crees en Dios porque no ves pruebas, esta página no va a pedirte que \"simplemente tengas fe\".\n\nAl contrario. El cristianismo, a diferencia de casi todas las religiones, se juega **todo** a un hecho histórico que se puede investigar. Pablo lo escribió sin rodeos:\n\n> \"Si Cristo no resucitó, vana es entonces nuestra predicación, vana es también vuestra fe.\" *(1 Corintios 15:14)*\n\nEs decir: **si alguien demuestra que Jesús no resucitó, el cristianismo cae.** Pocas creencias se exponen así.\n\nTe proponemos un trato justo. Mira los argumentos con el mismo rigor que aplicarías a cualquier teoría. Si alguno no te convence, di que no: lo tendremos en cuenta. Y si tienes una objeción, búscala arriba, en el botón **\"Pero ¿y…?\"**.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** en el debate Dawkins–Lennox (Birmingham, Alabama, 2007) ambos coinciden en que el cristianismo hace afirmaciones históricas comprobables."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Vale, veamos → A0b] · [📚 Fuente]"
  },
  "A0b": {
   "codigo": "A0b",
   "titulo": "¿Qué te haría cambiar de opinión?",
   "tipo": "selector",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "A1"
    },
    {
     "etiqueta": "Llévame directo a Jesús y la resurrección",
     "destino": "J1"
    }
   ],
   "cuerpo": "Un buen científico sabe de antemano qué dato le haría abandonar su teoría. Nosotros ya te dijimos el nuestro: si Jesús no resucitó, estamos equivocados.\n\nAhora te toca a ti. **¿Qué te haría tomarte en serio que Dios existe?** Al final te recordaremos tu respuesta.",
   "opciones": [
    {
     "etiqueta": "**Un hecho histórico sólido**",
     "destino": null,
     "respuesta": "Es justo, y el cristianismo lo acepta como prueba. Puedes ir ya a esa parte con el botón de abajo, o ver antes unas pistas sobre si Dios existe."
    },
    {
     "etiqueta": "**Una buena explicación de por qué existe todo**",
     "destino": null,
     "respuesta": "Entonces empieza por aquí: las próximas pantallas tratan justo de eso."
    },
    {
     "etiqueta": "**Que Dios se me mostrara de alguna forma**",
     "destino": null,
     "respuesta": "Es muy humano, y una página no puede hacerlo por Él. Lo que sí podemos es enseñarte dónde decimos que ya se mostró. Al final te propondremos una forma de pedírselo."
    },
    {
     "etiqueta": "**Nada, la verdad**",
     "destino": null,
     "respuesta": "Gracias por la franqueza. Solo una pregunta, que también nos hacemos nosotros: si ninguna prueba pudiera cambiar lo que pienso, ¿es una conclusión o un punto de partida?"
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → A1] · [Llévame directo a Jesús y la resurrección → J1]"
  },
  "A1": {
   "codigo": "A1",
   "titulo": "La pregunta más vieja de la filosofía",
   "tipo": "selector",
   "botones": [],
   "cuerpo": "El filósofo y matemático Gottfried Leibniz la formuló así:\n\n> **\"¿Por qué existe algo, en lugar de nada?\"**\n\nNo se pregunta *cómo* funciona el universo, sino **por qué existe**. ¿Qué responderías tú?",
   "opciones": [
    {
     "etiqueta": "**\"No hay razón: simplemente existe.\"**",
     "destino": null,
     "respuesta": "Es una postura posible. Pero fíjate: en ciencia nunca aceptamos 'simplemente pasó' para nada más. ¿Por qué aceptarlo justo para lo más grande de todo?"
    },
    {
     "etiqueta": "**\"La ciencia lo explicará algún día.\"**",
     "destino": null,
     "respuesta": "La ciencia explica cómo unas cosas salen de otras. Pero esta pregunta es por qué hay 'cosas' en absoluto, incluidas las leyes de la física. Lo vemos a continuación."
    },
    {
     "etiqueta": "**\"Porque hay algo eterno que no necesita causa.\"**",
     "destino": null,
     "respuesta": "Interesante: es lo que sostienen también los creyentes. La pregunta es qué es eso eterno. ¿Materia? ¿Leyes? ¿Una mente?"
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** G. W. Leibniz, *Principios de la naturaleza y de la gracia* (1714), § 7."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 3 opciones → respuesta → A2 · [📚 Fuente]"
  },
  "A2a": {
   "codigo": "A2a",
   "titulo": "Lo que empieza a existir tiene una causa",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "Fíjate en la palabra: **empieza**. No decimos \"todo tiene causa\". Decimos que **lo que empieza a existir** tiene una causa.\n\nAsí funciona la ciencia entera: si algo aparece, buscamos qué lo produjo. Nadie acepta que un coche, un cráter o un virus surjan \"de la nada, sin más\".\n\n> **¿De acuerdo?**",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "Lo que diría un escéptico: \"En física cuántica las partículas aparecen sin causa.\"",
     "cuerpo": "**Respuesta:**\nAparecen **en el vacío cuántico**, que no es la \"nada\": es un campo con energía, regido por leyes físicas. Que no sepamos predecir *cuándo* aparece una partícula no significa que surja de nada."
    }
   ],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → A2b"
  },
  "A2b": {
   "codigo": "A2b",
   "titulo": "El universo empezó a existir",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "Hasta el siglo XX, muchos científicos y filósofos daban por hecho que el universo era eterno y estático. Hoy sabemos que se expande desde un estado muy denso y caliente, el **Big Bang**, hace unos 13.800 millones de años. Uno de los primeros en proponerlo fue Georges Lemaître, físico y sacerdote.\n\nEn 2003, tres cosmólogos (Borde, Guth y Vilenkin) probaron un teorema: un universo que, en promedio, se expande **no puede llevar expandiéndose desde siempre**. Para Vilenkin, eso apunta a un comienzo.\n\n**Con honestidad:** el teorema no dice qué hubo en ese límite, y no todos sacan la misma conclusión. El propio Guth ha dicho que quizá el universo sea eterno, \"pero nadie lo sabe\". A nosotros nos parece que las pistas se inclinan hacia un principio.\n\n> **¿Te parece lo más razonable que el universo empezara a existir?**",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "Lo que diría un escéptico: \"Quizá hubo un universo antes, o un multiverso eterno.\"",
     "cuerpo": "**Respuesta:**\nEs posible, y hay físicos serios que lo estudian. El teorema se aplica también a esos modelos si se expanden en promedio; otros lo esquivan, pero por ahora son especulativos. Si este paso no te convence, responde que no: hay otras pistas que no dependen de él."
    }
   ],
   "fuentes": [
    "**Fuentes:** A. Borde, A. Guth y A. Vilenkin, \"Inflationary Spacetimes Are Incomplete in Past Directions\", *Physical Review Letters* 90 (2003). A. Vilenkin, *Many Worlds in One* (2006), p. 176. La opinión de Guth: carteles mostrados por Sean Carroll en su debate con W. L. Craig (2014), [descritos aquí](https://scienceandculture.com/2014/08/the_borde-guth/). G. Lemaître, \"The Beginning of the World from the Point of View of Quantum Theory\", *Nature* 127 (1931). Edad del universo: Planck Collaboration (2018)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → A2c · [📚 Fuentes]"
  },
  "A2c": {
   "codigo": "A2c",
   "titulo": "Entonces, el universo tiene una causa",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "A3"
    }
   ],
   "cuerpo": "Si aceptas los dos pasos, la conclusión es lógica: **el universo tiene una causa.**\n\n¿Cómo tiene que ser? Pensemos como detectives:\n- **Fuera del espacio y la materia**, porque los creó: **inmaterial**.\n- **Fuera del tiempo**, porque también lo creó: **sin principio**.\n- **Enormemente poderosa.**\n- **Capaz de elegir.** Una causa eterna e impersonal produciría su efecto desde siempre. Si el universo **empezó**, algo **decidió** que empezara. Eso es propio de una **persona**, no de una máquina.\n\nNo es todo lo que la Biblia dice de Dios. Pero es un retrato que **encaja sorprendentemente bien**.",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "Lo que diría un escéptico: \"¿Y quién creó a Dios?\"",
     "cuerpo": "**Respuesta:**\nNadie: según el paso 1, solo necesita causa **lo que empieza a existir**, y Dios, por definición, no empezó. No es una trampa: el ateo también cree que algo es eterno (la materia, las leyes). La pregunta no es *si* hay algo eterno, sino **qué es**: ¿materia ciega o una mente?"
    }
   ],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Si en A2 dijo que no",
     "texto": "En alguno de los dos pasos no dijiste que sí. Entonces esta conclusión **no te obliga**, y no la contaremos como tuya. Léela como lo que pensamos quienes sí los aceptamos."
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → A3]"
  },
  "A3": {
   "codigo": "A3",
   "titulo": "Un universo con los números justos",
   "tipo": "selector (4 explicaciones; el visitante puede ver todas)",
   "botones": [
    {
     "etiqueta": "Seguir",
     "destino": "A4"
    }
   ],
   "cuerpo": "Las leyes de la física contienen constantes: la intensidad de la gravedad, la masa del electrón, la constante cosmológica… Los físicos han descubierto que muchas de ellas parecen estar en un margen **estrecho**. Con otros valores, probablemente no habría estrellas estables, ni química compleja, ni vida.\n\n![](dibujo:diales)\n\nMuchos físicos, creyentes o no, ven aquí algo que pide explicación. Lo que se discute es **cuánto margen hay** y **por qué** es así.\n\n**¿Cuál es la mejor explicación?**",
   "opciones": [
    {
     "etiqueta": "**Necesidad física:** \"no podían ser de otra forma\".",
     "destino": null,
     "respuesta": "Ninguna teoría conocida exige esos valores. Por ahora, parecen libres. E incluso si una teoría futura los fijara, la pregunta solo se desplaza: ¿por qué esa teoría y no otra?"
    },
    {
     "etiqueta": "**Azar:** \"tuvimos suerte\".",
     "destino": null,
     "respuesta": "El físico Roger Penrose (Nobel de Física 2020) calculó la probabilidad de que el universo empezara con el orden que tuvo: 1 entre 10 elevado a 10¹²³. Penrose no deduce de ahí que haya un Dios. Pero con cifras así, 'tuvimos suerte' explica muy poco."
    },
    {
     "etiqueta": "**Multiverso:** \"hay infinitos universos y nos tocó uno bueno\".",
     "destino": null,
     "respuesta": "Es una hipótesis seria, pero (1) no hay ninguna evidencia observacional de esos otros universos, (2) el mecanismo que los generaría también necesitaría leyes ajustadas, y (3) explicar un universo postulando infinitos invisibles va contra la navaja de Ockham."
    },
    {
     "etiqueta": "**Diseño:** \"una mente eligió esos valores\".",
     "destino": null,
     "respuesta": "Es la explicación que usaríamos en cualquier otro caso: si encuentras un panel de diales todos puestos en la posición exacta, concluyes que alguien los ajustó. El astrónomo Fred Hoyle, que no era creyente, dijo que parecía que 'un superintelecto ha manipulado la física'."
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuentes:** L. Barnes y G. Lewis, *A Fortunate Universe* (Cambridge, 2016), a favor del ajuste fino. F. Adams, [\"The degree of fine-tuning in our universe – and others\"](https://arxiv.org/abs/1902.03928), *Physics Reports* (2019), que ve más margen del que suele decirse. R. Penrose, *La nueva mente del emperador* (1989), cap. 7. F. Hoyle, *Engineering and Science* (noviembre de 1981)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "cada opción → su respuesta → vuelve aquí · [Seguir → A4] · [📚 Fuentes]"
  },
  "A4": {
   "codigo": "A4",
   "titulo": "El argumento que más sorprende a los científicos",
   "tipo": "texto, acuerdo y animación (\"la rama\")",
   "botones": [],
   "cuerpo": "Este argumento no va contra la ciencia: va **a favor** de ella.\n\nPara hacer ciencia necesitas dos cosas: que el universo siga un **orden racional** y que tu mente sea **capaz de captarlo**.\n\nAhora supón que tu cerebro es **solo** el producto de un proceso ciego, que selecciona lo que ayuda a **sobrevivir**, no lo que es **verdad**. ¿Por qué ibas a fiarte de las conclusiones de ese cerebro, incluida la conclusión de que es solo eso?\n\nEl propio Darwin lo intuyó: le asaltaba \"la horrible duda\" de si las convicciones de una mente que viene de la de los animales \"tienen algún valor\".\n\n> **¿Estás de acuerdo en que la ciencia necesita confiar en que nuestra razón capta la verdad?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuentes:** C. Darwin, carta a William Graham, 3 de julio de 1881. C. S. Lewis, *Milagros* (1947), cap. 3. J. Lennox, en el debate con R. Dawkins (2007), y *¿Ha enterrado la ciencia a Dios?*"
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → A4b · [📚 Fuentes]"
  },
  "A4b": {
   "codigo": "A4b",
   "titulo": "Cortar la rama",
   "tipo": "texto y acuerdo",
   "botones": [],
   "cuerpo": "John Lennox, matemático de Oxford, lo compara con **serrar la rama en la que estás sentado**: usar la razón para concluir que la razón no es fiable.\n\n![](dibujo:rama)\n\nEl cristianismo ofrece una explicación sencilla de por qué funciona la ciencia: **la misma Mente** que hizo el universo hizo nuestra mente. Por eso el cosmos es **comprensible**. Por eso las matemáticas, que inventamos en una pizarra, describen galaxias. El físico Eugene Wigner (Nobel de Física 1963) lo llamó \"la irrazonable eficacia de las matemáticas\".\n\nNo por casualidad, la ciencia moderna nació en manos de hombres como Kepler, Newton o Maxwell, que esperaban encontrar leyes porque creían en un **Legislador**.\n\n> **¿Te parece que nuestra razón encaja mejor con una Mente detrás del universo que con un proceso ciego?**",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "Lo que diría un escéptico: \"La evolución favorece creencias verdaderas, porque ayudan a sobrevivir.\"",
     "cuerpo": "**Respuesta:**\nA veces sí, para cosas prácticas como dónde hay un león. Pero la física cuántica o la filosofía no ayudaron a sobrevivir a nadie en la sabana. Y si la selección solo garantiza que **sobrevivas**, no que **aciertes**, la duda de Darwin sigue en pie."
    }
   ],
   "fuentes": [
    "**Fuente:** E. Wigner, \"The Unreasonable Effectiveness of Mathematics in the Natural Sciences\", *Communications on Pure and Applied Mathematics* 13 (1960)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → A5"
  },
  "A5": {
   "codigo": "A5",
   "titulo": "Primero, algo obvio",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "**Un ateo puede ser una persona buena, honesta y generosa.** Muchos lo son, y más que muchos creyentes. Esto no va de quién se porta mejor.\n\nVa de otra cosa: de **en qué se apoya** el bien.\n\n> **¿Estás de acuerdo en que torturar a un niño por diversión está mal, siempre, en cualquier cultura, aunque una mayoría votara lo contrario?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → A5b"
  },
  "A5b": {
   "codigo": "A5b",
   "titulo": "¿De dónde sale ese \"siempre\"?",
   "tipo": "texto y acuerdo",
   "botones": [],
   "cuerpo": "Si respondiste que sí, acabas de afirmar algo muy fuerte: que hay un bien y un mal **reales**, que no dependen de la opinión, la cultura ni la evolución.\n\nPero en un universo sin Dios, ¿de dónde sale ese \"deber\"? Richard Dawkins fue coherente: en ese universo no hay \"ni mal ni bien, nada más que ciega y despiadada indiferencia\".\n\nEn su debate con John Lennox, este le hizo ver el problema. Si es así, **¿con qué criterio llamamos \"malo\" a nada?** Una piedra que cae y mata a alguien no es \"malvada\".\n\nQuizá tu conciencia, que se indigna ante la injusticia, sea una pista: **existe una ley moral porque existe un Legislador.**\n\n> **¿Te parece que un bien y un mal reales encajan mejor con un Dios bueno que con un universo indiferente?**",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "Lo que diría un escéptico: \"La moral es un producto de la evolución: la cooperación ayudó a sobrevivir.\"",
     "cuerpo": "**Respuesta:**\nEso puede explicar por qué **sentimos** ciertas cosas, pero no por qué **deben** obligarnos. Si la evolución nos hubiera hecho como a ciertas especies que matan a las crías ajenas, ¿eso sería \"bueno\"? Un sentimiento útil no es lo mismo que una verdad moral."
    },
    {
     "titulo": "Otra objeción: \"¿Y el dilema de Eutifrón? ¿Algo es bueno porque Dios lo manda, o Dios lo manda porque es bueno?\"",
     "cuerpo": "**Respuesta:**\nNinguna de las dos: el bien no está **por encima** de Dios ni es **un capricho** suyo. Es **su propia naturaleza**. Dios manda el bien porque Él **es** bueno."
    },
    {
     "titulo": "Las cosas que das por supuestas",
     "cuerpo": "Toda discusión, incluida esta, usa tres herramientas que no se pueden probar en un laboratorio:\n1. **La lógica**: algo no puede ser y no ser a la vez. No es una opinión; vale en todo lugar y tiempo.\n2. **La regularidad de la naturaleza**: suponemos que el futuro se parecerá al pasado. Sin eso no hay experimentos.\n3. **La moral**: está mal mentir sobre los resultados de un experimento.\n\nSon **universales, inmateriales y obligatorias**. ¿Encajan mejor en un mundo de materia ciega o en uno creado por una Mente racional, fiel y buena?\n\n**Con honestidad:** hay filósofos ateos con respuestas a esto, y el debate sigue. Pero si alguna vez has pensado que el ateísmo es \"la opción por defecto, sin supuestos\", quizá no lo sea."
    }
   ],
   "fuentes": [
    "**Fuente:** R. Dawkins, *El río del Edén* (1995), cap. 4. Debate Dawkins–Lennox (2007). Ver también W. L. Craig frente a C. Hitchens (Biola, 2009).",
    "Fuente: el \"argumento trascendental\", popularizado por G. Bahnsen en su debate con G. Stein, UC Irvine, 1985. Aquí se presenta sin la agresividad de aquel debate."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → A7 · [📚 Fuente]"
  },
  "A7": {
   "codigo": "A7",
   "titulo": "Lo que a ti te ha convencido",
   "tipo": "interactivo (resumen dinámico)",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "A8"
    }
   ],
   "cuerpo": "Has visto cuatro pistas. Esto es lo que **tú** has dicho de cada una:\n- ✔/✖/? **El principio:** el universo empezó, y tiene una causa.\n- ✔/✖/? **Los números justos:** la mejor explicación es que alguien los eligió.\n- ✔/✖/? **La razón:** encaja mejor con una Mente que con un proceso ciego.\n- ✔/✖/? **El bien y el mal:** encajan mejor con un Dios bueno que con un universo indiferente.\n\n**Solo cuentan las que llevan ✔.** Ninguna es una demostración, y cada una tiene críticos serios.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "3 o 4 pistas",
     "texto": "Son pistas independientes, y tú ves que apuntan al mismo sitio. No es una prueba matemática, pero sí una buena razón para pensar que **hay Alguien detrás**. Queda saber quién."
    },
    {
     "cond": "1 o 2 pistas",
     "texto": "No todas te convencieron, y está bien. Pero basta con que **una** sea cierta para que el universo no sea solo materia. Quédate con la que más te hizo pensar."
    },
    {
     "cond": "Ninguna pista",
     "texto": "Ninguna te ha convencido, y no vamos a fingir lo contrario. Gracias por pensarlas. Lo que viene no depende de la filosofía: es **un hecho histórico** que se puede investigar."
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → A8]"
  },
  "A8": {
   "codigo": "A8",
   "titulo": "Un experimento mental",
   "tipo": "selector privado (\"tu respuesta no se guarda ni se envía\")",
   "botones": [],
   "cuerpo": "Supón, solo por un momento, que todo lo anterior fuera cierto: existe un Dios personal que creó el universo y te conoce.\n\n> **¿Te gustaría que fuera verdad? ¿Por qué sí o por qué no?**\n\nNo es una pregunta trampa. Hasta los filósofos más rigurosos admiten que **los deseos influyen** en lo que estamos dispuestos a creer, en un sentido o en otro. El filósofo ateo Thomas Nagel lo reconoció con valentía: \"Quiero que el ateísmo sea verdad… No quiero que haya un Dios.\"",
   "opciones": [
    {
     "etiqueta": "**\"Sí, me gustaría.\"**",
     "destino": null,
     "respuesta": "Entonces sigue investigando sin miedo. Lo que viene es la pieza más importante: la evidencia histórica."
    },
    {
     "etiqueta": "**\"No, preferiría que no.\"**",
     "destino": null,
     "respuesta": "Gracias por la sinceridad: pocos lo admiten. Quizá vale la pena preguntarse por qué. Muchas veces rechazamos una caricatura de Dios. Mira ahora al Dios real, el que se dejó ver en Jesús."
    },
    {
     "etiqueta": "**\"Me da igual; solo me importa si es verdad.\"**",
     "destino": null,
     "respuesta": "Es la mejor actitud posible. Vamos a los hechos."
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** T. Nagel, *The Last Word* (Oxford, 1997), cap. 7."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 3 opciones → respuesta → A9 · [📚 Fuente]"
  },
  "A8b": {
   "codigo": "A8b",
   "titulo": "El médico que no había mirado las pruebas",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "A9"
    }
   ],
   "cuerpo": "Francis Collins era ateo. Venía de la física cuántica, y la fe le parecía un resto de épocas sin ciencia.\n\nLuego estudió Medicina. Una paciente muy enferma le habló de su fe y le preguntó qué creía él. No supo qué contestar. Y se dio cuenta de algo incómodo para un científico: **había rechazado la fe sin haberla examinado nunca.**\n\nSe puso a investigar. Un pastor le dejó *Mero cristianismo*, de C. S. Lewis, y allí encontró respuestas a sus propias objeciones. Se hizo cristiano a los 27 años.\n\nAños después dirigió el **Proyecto Genoma Humano**, y siguió creyendo.\n\nQue Collins crea **no demuestra nada**: hay científicos brillantes que no creen. Su historia solo deja una pregunta:\n\n> **Lo que tú rechazas, ¿lo has examinado?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuentes:**\n- [Entrevista a Francis Collins](https://www.pbs.org/wgbh/questionofgod/voices/collins.html) en la serie *The Question of God* (PBS).\n- [Entrevista en *Salon*](https://salon.com/2006/08/07/collins_6/) (2006), donde cuenta la pregunta de su paciente.\n- F. Collins, *The Language of God* (2006), cap. 1."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → A9] · [📚 Fuentes]"
  },
  "A9": {
   "codigo": "A9",
   "titulo": "De \"un Dios\" a \"este Dios\"",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Investigar a Jesús",
     "destino": "J1"
    }
   ],
   "cuerpo": "Hasta aquí, los argumentos apuntan a **alguna** Mente creadora. Pero eso no dice si ese Dios ha hablado ni cómo es.\n\nHay una manera de averiguarlo que te va a gustar, porque no es filosofía: es **historia**. Se puede investigar con los mismos métodos con que estudiamos a Julio César.\n\nUn judío del siglo I afirmó ser Dios y anunció que la prueba sería **su propia resurrección**. Si eso ocurrió, la pregunta queda resuelta. Si no ocurrió, el cristianismo es falso, y lo dice la propia Biblia.\n\n**Vamos a ponerlo a prueba.**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Investigar a Jesús → J1]"
  },
  "H0": {
   "codigo": "H0",
   "titulo": "Antes de nada, gracias por estar aquí",
   "tipo": "selector privado (\"no se guarda ni se envía; solo sirve para adaptar lo que lees\")",
   "botones": [],
   "cuerpo": "Muchas personas no creen en Dios porque algo **les dolió**. Si es tu caso, no vamos a discutir contigo. Queremos entenderte.\n\n**¿Qué pesó más en tu caso?** Elige la que más se acerque.",
   "opciones": [
    {
     "etiqueta": "**Una pérdida o un sufrimiento** (mío o de alguien que quiero)",
     "destino": null,
     "respuesta": null
    },
    {
     "etiqueta": "**Lo que vi en la religión**: hipocresía, control, abusos",
     "destino": null,
     "respuesta": null
    },
    {
     "etiqueta": "**La imagen de un Dios castigador** que me inculcaron",
     "destino": null,
     "respuesta": null
    },
    {
     "etiqueta": "**Prefiero no decirlo**",
     "destino": null,
     "respuesta": null
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 4 opciones → H1"
  },
  "H1": {
   "codigo": "H1",
   "titulo": "No te vamos a dar un sermón",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "H2"
    }
   ],
   "cuerpo": "Esta página no busca ganar una discusión. Solo te propone **mirar otra vez**, esta vez sin la caricatura, al Dios del que te alejaste.\n\nY si en algún momento quieres cerrarla, **no pasa nada**.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Pérdida o sufrimiento",
     "texto": "Lo que pasaste duele, y quizá aún duele. No hay frase que lo arregle. Si pudiéramos, primero te daríamos **un abrazo**."
    },
    {
     "cond": "Lo que vi en la religión",
     "texto": "Si alguien usó el nombre de Dios para controlarte, humillarte o hacerte daño, **tu indignación es justa**. Lo que te hicieron estuvo mal."
    },
    {
     "cond": "Un Dios castigador",
     "texto": "Crecer con miedo a un Dios que vigila para castigar deja huella. **Es normal que quisieras alejarte de ese Dios.**"
    },
    {
     "cond": "Prefiero no decirlo",
     "texto": "Sea lo que sea lo que te alejó, lo respetamos. No hace falta que lo cuentes."
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → H2]"
  },
  "H2": {
   "codigo": "H2",
   "titulo": "¿Cuál de estos dioses rechazas?",
   "tipo": "interactivo (casillas que se pueden marcar)",
   "botones": [
    {
     "etiqueta": "Ya está",
     "destino": "H2b"
    }
   ],
   "cuerpo": "Marca todos los que quieras:",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [
    "Un **juez cruel** que espera que falles para castigarte",
    "Un **policía cósmico** que vigila cada paso",
    "Un **abuelo indiferente**, lejos de todo, que no hace nada",
    "Un Dios que **exige perfección** y nunca está satisfecho",
    "Un Dios que **está del lado de los poderosos** y de los hipócritas",
    "Una **institución** que pide dinero y obediencia",
    "Un Dios que **se lleva a la gente que quieres** \"porque lo necesitaba en el cielo\""
   ],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Ya está → H2b]"
  },
  "H2b": {
   "codigo": "H2b",
   "titulo": "Nosotros tampoco creemos en ese dios",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "H3 o H4, según H0"
    }
   ],
   "cuerpo": "Lo que marcaste es una **caricatura**. Y muchas veces la gente se aleja de Dios por culpa de una caricatura.\n\nAhora mira cómo describe la Biblia a Dios, y sobre todo cómo se mostró en Jesús:\n- No un juez que espera tu caída, sino un **Padre que sale corriendo** a abrazar al hijo que vuelve *(Lucas 15:20)*.\n- No un abuelo lejano, sino alguien que **lloró** ante la tumba de su amigo *(Juan 11:35)*.\n- No el Dios de los poderosos, sino el que dijo: \"Venid a mí todos los que estáis **trabajados y cargados**, y yo os haré descansar\" *(Mateo 11:28)*.\n\n**¿Y si el Dios que rechazas no es el Dios que existe?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → H3 o H4, según H0]"
  },
  "H3": {
   "codigo": "H3",
   "titulo": "Jesús también estaba indignado",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "H4 o H5, según el orden"
    }
   ],
   "cuerpo": "¿Sabes con quién fue **más duro** Jesús? No con los \"pecadores\": comía con ellos. Fue durísimo con los **líderes religiosos** que usaban a Dios para controlar a la gente:\n\n> \"Atan cargas pesadas y difíciles de llevar, y las ponen sobre los hombros de los hombres; pero ellos ni con su dedo quieren moverlas.\" *(Mateo 23:4)*\n\nY sobre quien hace daño a los pequeños dijo: \"mejor le fuera que se le colgase al cuello una piedra de molino\" *(Mateo 18:6)*.\n\nQuien hiere en nombre de Cristo **desobedece a Cristo**. No te pedimos que defiendas a quienes te hicieron daño. Te pedimos que **no juzgues a Jesús por ellos**: él estaría de tu lado.",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "\"La religión ha causado la mayoría de las guerras.\"",
     "cuerpo": "Es una idea muy extendida, pero los datos no la sostienen. La *Encyclopedia of Wars* recoge 1.763 guerras, y en su índice solo unas 120 figuran como religiosas: **menos del 7 %**. Y el siglo XX mostró que los regímenes que **eliminaron a Dios** (Stalin, Mao, Pol Pot) causaron millones de muertos. El problema es el corazón humano, con religión o sin ella."
    }
   ],
   "fuentes": [
    "**Fuentes:** C. Phillips y A. Axelrod, *Encyclopedia of Wars* (2004), 3 vols.; recuento de su índice por el historiador A. Holt (2018): 121 entradas, un 6,9 %."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → H4 o H5, según el orden] · [📚 Fuentes]"
  },
  "H4": {
   "codigo": "H4",
   "titulo": "La pregunta más difícil",
   "tipo": "texto (4 tarjetas que se pasan con el dedo)",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "H4e"
    }
   ],
   "cuerpo": "\"Si Dios es bueno y todopoderoso, ¿por qué permite tanto sufrimiento?\" Es la objeción más seria contra la fe, y **no tenemos todas las respuestas**. Si las tuviéramos, seríamos Dios. Pero hay cuatro cosas que vale la pena pensar.\n\n**1 · Dios no mira desde el balcón.**\nEl cristianismo no habla de un Dios que observa el dolor desde lejos. Habla de un Dios que **entró** en él: nació pobre, fue traicionado, torturado y ejecutado. Dios no sufre *como* nosotros, desde la debilidad, sino **con** nosotros, por amor. Cuando gritas \"¿dónde estabas?\", la cruz responde: **aquí, sufriendo contigo.**\n\n**2 · Tu indignación es una pista.**\nPara indignarte ante el mal necesitas saber que **las cosas deberían ser de otra manera**. Pero en un universo sin Dios no hay \"debería\": solo hay lo que pasa. Tu protesta presupone un bien real. Y si el mal fuera prueba de que Dios no existe, **¿de qué sería prueba todo el bien que también existe?**\n\n**3 · El amor necesita libertad.**\nDios podría haber hecho robots que nunca hicieran daño. Pero los robots tampoco pueden **amar**. Al darnos libertad real, Dios aceptó que pudiéramos usarla para el mal. Gran parte del sufrimiento del mundo nace de ahí: de decisiones humanas.\n\n**4 · La historia no termina aquí.**\nDios promete **justicia**: ningún verdugo se saldrá con la suya. Y promete algo más: \"Enjugará Dios toda lágrima de los ojos de ellos; y ya no habrá muerte, ni habrá más llanto, ni clamor, ni dolor\" *(Apocalipsis 21:4)*.",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "\"Le pedí a Dios que lo salvara, y murió.\"",
     "cuerpo": "No vamos a darte una explicación fácil: no la hay. Solo dos cosas. Un buen padre a veces dice \"no\", y el hijo, desde donde está, no puede ver por qué. Como el pez en la pecera, que no ve lo que hay fuera del agua. Y Jesús mismo, la noche antes de morir, pidió \"pase de mí esta copa\", y **la respuesta fue no** *(Mateo 26:39)*. Dios sabe lo que es que no te concedan lo que pides."
    },
    {
     "titulo": "\"¿Y el sufrimiento que nadie causa? Terremotos, enfermedades de niños.\"",
     "cuerpo": "Aquí la honestidad pide decir que **es lo más difícil**. La Biblia dice que toda la creación quedó dañada y \"gime\" esperando ser restaurada *(Romanos 8:22)*. No lo explica todo. Pero sí dice que Dios no lo quiere así para siempre, y que vino a empezar la restauración."
    },
    {
     "titulo": "\"Si Dios existiera, me habría ayudado cuando lo necesitaba.\"",
     "cuerpo": "Quizá lo hizo de formas que aún no ves. O quizá todavía te está buscando. Hay algo que no ha cambiado: **sigue esperándote**."
    }
   ],
   "fuentes": [
    "**Fuentes:** W. L. Craig en su debate con C. Hitchens (Biola, 2009); C. S. Lewis, *El problema del dolor* (1940)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → H4e] · [📚 Fuentes]"
  },
  "H5": {
   "codigo": "H5",
   "titulo": "Una cosa es lo que sentimos y otra lo que es verdad",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "H6"
    },
    {
     "etiqueta": "Ver los argumentos con calma",
     "destino": "leer A2a+A2b+A2c+A3+A4+A4b+A5+A5b"
    }
   ],
   "cuerpo": "Estar enfadado con Dios es muy humano. Muchos personajes de la Biblia lo estuvieron: Job, Jeremías, los salmistas. Dios no se ofende por tu sinceridad.\n\nPero el dolor, por sí solo, no decide si Dios existe. Y hay razones serias para pensar que sí:\n- **El universo empezó**, y algo tuvo que causarlo.\n- Sus leyes están **ajustadas** con una precisión asombrosa para que pudiera haber vida.\n- Y tú sabes que hay cosas que **están mal de verdad**, siempre: eso apunta a un bien que está por encima de nosotros.\n\nSi quieres verlas con calma, pulsa el botón de abajo. Si no, sigamos: lo más importante viene después.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → H6] · [Ver los argumentos con calma → leer A2a+A2b+A2c+A3+A4+A4b+A5+A5b]"
  },
  "H6": {
   "codigo": "H6",
   "titulo": "Una pregunta solo para ti",
   "tipo": "selector privado (\"tu respuesta no se guarda ni se envía\")",
   "botones": [],
   "cuerpo": "Un psicólogo, Paul Vitz, observó algo curioso: muchas personas se imaginan a Dios **como fue su propio padre**. Si fue duro, Dios es duro. Si estuvo ausente, Dios está ausente. Si se fue, Dios también se va.\n\nNo es una regla, y no vale para todos. Pero quizá valga la pena preguntárselo:\n\n> **¿Tu imagen de Dios se parece en algo a tu padre?**",
   "opciones": [
    {
     "etiqueta": "**\"Sí, bastante.\"**",
     "destino": null,
     "respuesta": "Gracias por mirarlo. Entonces quizá no estás rechazando a Dios, sino una herida que lleva su nombre. Lo que viene ahora es para ti."
    },
    {
     "etiqueta": "**\"No, no tiene nada que ver.\"**",
     "destino": null,
     "respuesta": "Está bien. Sigamos: lo que viene vale igual."
    },
    {
     "etiqueta": "**\"No quiero pensar en eso.\"**",
     "destino": null,
     "respuesta": "Lo respetamos. Solo una frase: el Padre del que habla Jesús no es como ningún padre que te haya fallado."
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** P. Vitz, *Faith of the Fatherless: The Psychology of Atheism* (1999)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 3 opciones → respuesta → H6b · [📚 Fuente]"
  },
  "H6b": {
   "codigo": "H6b",
   "titulo": "Lo que le pasó a un hombre enfadado con Dios",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "H7"
    }
   ],
   "cuerpo": "Un hombre nos contó esta historia. Su madre enfermó. Él rezó **día tras día** por ella. Ella murió.\n\nDurante años estuvo **enfadado con Dios**. Hasta que una noche, en el peor momento de su vida, sin ganas de seguir, sintió algo que no sabe explicar: **un abrazo**. Esa noche durmió como un niño. Dice que desde entonces **ya no tiene miedo**.\n\nNo te pedimos que te pase lo mismo. Solo que sepas esto: **Dios siempre vuelve.** Llama una y otra vez, a través de personas, de libros, de una página como esta. Como el padre de la parábola, que miraba el camino cada día.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → H7]"
  },
  "H7": {
   "codigo": "H7",
   "titulo": "¿De dónde salió la idea de un Dios tirano?",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "H8"
    }
   ],
   "cuerpo": "La primera mentira de la Biblia fue justo esa. La serpiente le dijo a la mujer: \"**¿Conque Dios os ha dicho: No comáis de todo árbol del huerto?**\" *(Génesis 3:1)*. Insinuaba que Dios les prohibía todo, cuando en realidad les había dado **todos** los árboles menos uno *(Génesis 2:16-17)*.\n\nDesde el principio, el enemigo pinta a Dios como alguien que **te quiere quitar algo**. Y cuando caemos, cambia de táctica: \"**ya no tienes perdón**\".\n\nLas dos cosas son mentira. Dios no es un tirano, y **no hay nada que no pueda perdonar** si vuelves a Él *(1 Juan 1:9)*. Contra la voz que acusa: \"abogado tenemos para con el Padre, a Jesucristo el justo\" *(1 Juan 2:1)*.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → H8]"
  },
  "H8": {
   "codigo": "H8",
   "titulo": "El Dios que se dejó herir",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Conocer a ese Dios",
     "destino": "J0"
    }
   ],
   "cuerpo": "Llevas un rato oyendo hablar de un Dios distinto del que te alejó: uno que llora, que corre a abrazar, que se pone del lado de los heridos y no de los que hieren.\n\nEse Dios tiene un nombre y un rostro. Un hombre de Nazaret que fue **traicionado por sus amigos**, condenado por **los líderes religiosos** de su tiempo y torturado hasta la muerte. Sabe lo que es que te fallen. Sabe lo que es que te hiera la religión.\n\nY afirmó algo increíble: que **era Dios hecho hombre**, y que lo demostraría venciendo a la muerte.\n\n**¿Vemos si es verdad?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Conocer a ese Dios → J0]"
  },
  "L0": {
   "codigo": "L0",
   "titulo": "¿Un cuento de hadas?",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "L1"
    }
   ],
   "cuerpo": "Una serpiente que habla. Un mar que se abre. Un muerto que vuelve a la vida.\n\nSi te suena a cuento, **es normal**. No creerte cualquier cosa es una virtud, y no vamos a pedirte que la dejes en la puerta.\n\nDe hecho, la Biblia te da la razón en algo. Pablo escribió que, si lo de Jesús no ocurrió de verdad, la fe **no sirve para nada**: \"Si Cristo no resucitó, vana es entonces nuestra predicación, **vana es también vuestra fe**\" *(1 Corintios 15:14)*.\n\nNingún cuento se pone a prueba así.\n\nTe proponemos algo sencillo: haz de **detective**. Mira si esto se parece a un cuento o a otra cosa.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → L1]"
  },
  "L1": {
   "codigo": "L1",
   "titulo": "Empecemos por lo que más te choca",
   "tipo": "selector",
   "botones": [],
   "cuerpo": "> **¿Qué es lo que más te suena a cuento?**",
   "opciones": [
    {
     "etiqueta": "**Los milagros**",
     "destino": null,
     "respuesta": "Es lo más difícil de creer, y lo entendemos. Si solo existe la naturaleza, son imposibles. Pero si hay un Dios que hizo el universo entero, un milagro sería lo fácil. Así que la pregunta es otra: ¿son de fiar los que lo contaron?"
    },
    {
     "etiqueta": "**Las historias antiguas**: Adán y Eva, el diluvio, Jonás",
     "destino": null,
     "respuesta": "Los propios cristianos debatimos cómo leer algunas de esas páginas: en la Biblia hay historia, poesía, leyes y parábolas. Un consejo: no empieces por ahí. Empieza por Jesús, que es la parte más cercana y la mejor documentada."
    },
    {
     "etiqueta": "**Que la escribieron hombres** hace miles de años",
     "destino": null,
     "respuesta": "Es verdad. También escribieron hombres la historia de Roma, y no por eso la llamamos cuento. Lo que hacemos es comprobarla. Es justo lo que vas a hacer ahora."
    },
    {
     "etiqueta": "**Que Dios es como Papá Noel**",
     "destino": null,
     "respuesta": "Es una comparación con gracia. Pero fíjate: casi nadie empieza a creer en Papá Noel a los 30 años. En Jesús, sí: muchos adultos, también ateos convencidos, llegaron a creer después de pensarlo mucho. Algo distinto habrá."
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 4 opciones → respuesta → L2"
  },
  "L2": {
   "codigo": "L2",
   "titulo": "¿Así empieza un cuento?",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "Compara cómo empieza un cuento con cómo sitúa Lucas la historia de Jesús *(Lucas 3:1-2)*:\n\n| Un cuento | El Evangelio de Lucas |\n|---|---|\n| \"Érase una vez…\" | \"En el año decimoquinto del imperio de **Tiberio César**\" |\n| \"…en un reino muy lejano…\" | Judea, Galilea, Iturea, Traconite, Abilinia |\n| \"…había un rey\" | **Poncio Pilato**, Herodes, Felipe, Anás y Caifás |\n\nLos nombres reales no demuestran por sí solos que todo sea verdad: también una novela puede usarlos. Pero quien escribe así **se expone**: cualquiera puede ir a comprobarlo.\n\n> **¿De acuerdo en que esto está escrito como algo que se puede comprobar, y no como un cuento?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → L3"
  },
  "L3": {
   "codigo": "L3",
   "titulo": "Los héroes quedan fatal",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "En los cuentos, los héroes son valientes. En los evangelios, los que luego dirigieron la Iglesia **salen muy mal parados**: no entienden nada, discuten quién es más importante y huyen cuando detienen a Jesús. Pedro, el líder, dice tres veces que ni lo conoce *(Marcos 14:66-72)*.\n\nY Lucas explica cómo trabajó: \"después de haber **investigado con diligencia** todas las cosas\" *(Lucas 1:3)*.\n\nEn aquella época ya sabían lo que era un cuento, y decían que esto **no lo era**:\n\n> \"No os hemos dado a conocer el poder y la venida de nuestro Señor Jesucristo siguiendo **fábulas artificiosas**, sino como habiendo visto **con nuestros propios ojos** su majestad.\" *(2 Pedro 1:16)*\n\n> **¿De acuerdo en que quien inventa una historia para quedar bien no se deja a sí mismo en ridículo?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** los historiadores lo llaman \"criterio de dificultad\" o \"de vergüenza\": J. P. Meier, *Un judío marginal*, vol. 1 (1991)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → X1"
  },
  "L4": {
   "codigo": "L4",
   "titulo": "Nadie ha excavado el castillo de la Cenicienta",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "Acabas de ver un túnel por el que se puede caminar, la piedra de un gobernador, los estanques donde Juan sitúa dos milagros y un rollo más antiguo que Jesús.\n\nNadie busca los huesos de Caperucita ni la inscripción del rey de Blancanieves. Con la Biblia, los arqueólogos llevan más de un siglo **encontrando cosas**.\n\nEso no demuestra cada página. Pero sí dice **qué clase de libro es**.\n\n> **¿De acuerdo en que la Biblia habla de personas y lugares reales?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → L5"
  },
  "L5": {
   "codigo": "L5",
   "titulo": "Mira tus conclusiones, detective",
   "tipo": "interactivo (resumen dinámico)",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "L6"
    }
   ],
   "cuerpo": "Esto es lo que **tú** has respondido:\n- ✔/✖/? Está escrito como algo que se puede comprobar, no como un cuento.\n- ✔/✖/? Quien inventa una historia para quedar bien no se deja en ridículo.\n- ✔/✖/? La Biblia habla de personas y lugares reales.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Si respondió \"Sí\" en 2 o más",
     "texto": "Entonces quizá 'cuento de hadas' no sea el nombre adecuado. Puede ser verdad o puede no serlo, pero merece que la mires en serio."
    },
    {
     "cond": "Si respondió \"Sí\" en menos de 2",
     "texto": "Gracias por no responder por compromiso. Un buen detective no se conforma con poco. Sigue mirando: aún falta lo más importante."
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → L6]"
  },
  "L6": {
   "codigo": "L6",
   "titulo": "Seamos honestos con los límites",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "L7"
    }
   ],
   "cuerpo": "Una excavación puede encontrar el estanque de Siloé. **No puede encontrar el milagro** que Juan cuenta allí *(Juan 9:1-7)*. Los milagros no dejan ruinas.\n\nEntonces, ¿de qué sirve todo esto? De lo mismo que en un juicio. Si un testigo acierta en lo que **sí** puedes comprobar (la calle, la hora, los nombres), no demuestra todo lo demás. Pero ya no puedes decir: \"se lo inventó todo\".\n\nLos autores del Nuevo Testamento conocían el terreno. La pregunta que queda es si también decían la verdad en **lo más importante**: que Jesús murió y volvió a la vida.\n\nEso también se puede investigar, y lo harás enseguida.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → L7]"
  },
  "L7": {
   "codigo": "L7",
   "titulo": "Una pregunta solo para ti",
   "tipo": "selector privado (\"tu respuesta no se guarda ni se envía\")",
   "botones": [],
   "cuerpo": "Deja un momento a un lado las pruebas.\n\n> **Si descubrieras que es verdad, que Dios existe y te quiere, ¿qué sentirías?**",
   "opciones": [
    {
     "etiqueta": "**Alivio o alegría**",
     "destino": null,
     "respuesta": "Quizá una parte de ti lo desea. Que algo sea hermoso no lo hace verdadero, pero tampoco lo hace falso. Vale la pena averiguarlo."
    },
    {
     "etiqueta": "**Miedo**: tendría que cambiar cosas",
     "destino": null,
     "respuesta": "Gracias por ser tan sincero. Jesús no esperaba a que la gente cambiara para acercarse a ella. Primero se acercaba. Lo demás venía después."
    },
    {
     "etiqueta": "**Enfado**: ¿dónde estaba cuando lo necesité?",
     "destino": null,
     "respuesta": "Es una pregunta enorme, y tienes derecho a hacerla. En la Biblia hay personas que se la gritaron a Dios, y Él no las echó. Dentro de poco verás qué hizo Dios con el dolor."
    },
    {
     "etiqueta": "**Nada**: me daría igual",
     "destino": null,
     "respuesta": "De acuerdo. Aun así, si fuera verdad, sería lo más importante que ha pasado nunca. Dale unos minutos más y decide."
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 4 opciones → respuesta → L8"
  },
  "L8": {
   "codigo": "L8",
   "titulo": "Dos expertos en cuentos",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Investigar a Jesús",
     "destino": "J1"
    }
   ],
   "cuerpo": "**J. R. R. Tolkien** escribió *El Señor de los Anillos*. **C. S. Lewis**, *Las crónicas de Narnia*. Los dos eran profesores en Oxford y sabían muchísimo de mitos.\n\nLewis había sido ateo. A él también le parecía que lo de Jesús era **un mito más**. Una noche de 1931 lo habló con Tolkien hasta la madrugada. Poco después escribió a un amigo que la historia de Cristo es, sencillamente, **un mito verdadero**: emociona como los demás, con una diferencia enorme: **ocurrió**.\n\nQuizá por eso nos gustan tanto los cuentos en que alguien da la vida por amor y la muerte no tiene la última palabra. Puede que sean **el eco** de algo real.\n\n¿Ocurrió de verdad? Ven a comprobarlo.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuentes:**\n- C. S. Lewis, carta a Arthur Greeves del 18 de octubre de 1931, en *They Stand Together* (1979).\n- J. R. R. Tolkien, *Sobre los cuentos de hadas* (1947), epílogo."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Investigar a Jesús → J1]"
  },
  "X0": {
   "codigo": "X0",
   "titulo": "¿Qué se ha descubierto sobre la Biblia?",
   "tipo": "selector",
   "botones": [],
   "cuerpo": "La Biblia habla de reyes, ciudades, estanques y gobernadores. ¿Existieron de verdad? En muchos casos **hay restos que se pueden ver y tocar**.\n\nTambién hay titulares que prometen más de lo que se sabe. Te enseñamos las dos cosas, **por separado**.\n\n**¿Por dónde quieres empezar?**",
   "opciones": [
    {
     "etiqueta": "**Reyes y túneles**: el Antiguo Testamento",
     "destino": "X1",
     "respuesta": null
    },
    {
     "etiqueta": "**Pilato, Caifás y los estanques**: el tiempo de Jesús",
     "destino": "X2",
     "respuesta": null
    },
    {
     "etiqueta": "**Escrito antes de que pasara**: los rollos y las profecías",
     "destino": "X3",
     "respuesta": null
    },
    {
     "etiqueta": "**Lo que aún no está demostrado**: la Sábana Santa y el arca de Noé",
     "destino": "X4",
     "respuesta": null
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "cada opción lleva a su pantalla"
  },
  "X1": {
   "codigo": "X1",
   "titulo": "Reyes de piedra y un túnel bajo Jerusalén",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "X2"
    }
   ],
   "cuerpo": "Durante siglos, de muchos reyes de la Biblia casi no había noticia fuera de ella. Luego se empezó a excavar.\n\nEl investigador Lawrence Mykytiuk ha reunido **53 personas del Antiguo Testamento** identificadas en inscripciones antiguas, casi todas de su propia época o muy cercanas.\n\n**Pulsa las que quieras:**",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "El rey David",
     "cuerpo": "En 1993 apareció en Tel Dan, al norte de Israel, una piedra del siglo IX a. C. en la que un rey enemigo presume de sus victorias. En ella, la mayoría de especialistas lee \"**casa de David**\", es decir, su dinastía. Unos pocos proponen otra lectura. Está en el Museo de Israel.\n\n![Fragmentos de piedra oscura con una inscripción antigua](img/tel-dan.jpg) Estela de Tel Dan, siglo IX a. C. Museo de Israel, Jerusalén. [Foto: Oren Rozen](https://commons.wikimedia.org/wiki/File:JRSLM_300116_Tel_Dan_Stele_01.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es)."
    },
    {
     "titulo": "El pueblo de Israel, en una piedra egipcia",
     "cuerpo": "La estela del faraón Merneptah, de hacia el **1208 a. C.**, nombra a **Israel** entre los pueblos que dice haber vencido. Es la mención más antigua que se conoce. Está en El Cairo."
    },
    {
     "titulo": "El túnel del rey Ezequías",
     "cuerpo": "La Biblia cuenta que Ezequías \"hizo el estanque y el conducto, y metió las aguas en la ciudad\" *(2 Reyes 20:20)*. Bajo Jerusalén hay un túnel de ese tipo, y **hoy se puede caminar por él**. Una inscripción hebrea antigua contaba cómo dos equipos cavaron desde extremos opuestos hasta encontrarse. La mayoría lo atribuye a Ezequías; algunos arqueólogos lo creen algo anterior.\n\n![Un túnel estrecho excavado en la roca, con agua en el suelo](img/tunel-ezequias.jpg) El túnel por dentro, bajo Jerusalén. [Foto: Ian Scott](https://commons.wikimedia.org/wiki/File:Inside_Hezekiah%27s_Tunnel_%283783435234%29.jpg), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/deed.es)."
    },
    {
     "titulo": "El rey asirio que no tomó Jerusalén",
     "cuerpo": "La Biblia dice que Senaquerib conquistó las ciudades de Judá, pero no Jerusalén *(2 Reyes 18-19)*. Sus propios anales, grabados en arcilla, cuentan que encerró a Ezequías \"**como a un pájaro en una jaula**\". Presume de todo… pero **nunca dice que tomara la ciudad**."
    },
    {
     "titulo": "El rey Jehú, en una imagen",
     "cuerpo": "El Obelisco Negro de Salmanasar III, del siglo IX a. C., muestra a un rey de Israel postrado ante el rey asirio. La mayoría lo identifica con **Jehú** *(2 Reyes 9-10)*. Sería la imagen más antigua que existe de un personaje bíblico. Está en el Museo Británico."
    },
    {
     "titulo": "Mesa, rey de Moab",
     "cuerpo": "La Biblia habla de un rey Mesa de Moab que se rebeló contra Israel *(2 Reyes 3:4-5)*. En 1868 apareció **su propia versión**, grabada en piedra hacia el 840 a. C. Cada uno lo cuenta a su favor, pero hablan de los mismos protagonistas. Está en el Louvre."
    },
    {
     "titulo": "La comida de un rey preso",
     "cuerpo": "La Biblia termina el libro de Reyes con un detalle pequeño: Joaquín, rey de Judá cautivo en Babilonia, recibía cada día su comida de parte del rey *(2 Reyes 25:27-30)*. En Babilonia se hallaron **tablillas con las raciones** de aceite para \"Ya'u-kinu, rey de Judá\" y sus cinco hijos."
    }
   ],
   "fuentes": [
    "**Fuentes:**\n- L. Mykytiuk, [53 personas de la Biblia hebrea confirmadas](https://www.biblicalarchaeology.org/daily/people-cultures-in-the-bible/people-in-the-bible/50-people-in-the-bible-confirmed-archaeologically/), *Biblical Archaeology Review* (2014 y 2017).\n- [Estela de Tel Dan](https://en.wikipedia.org/wiki/Tel_Dan_stele), [estela de Merneptah](https://en.wikipedia.org/wiki/Merneptah_Stele) y [estela de Mesa](https://en.wikipedia.org/wiki/Mesha_Stele).\n- [Túnel de Siloé](https://en.wikipedia.org/wiki/Siloam_tunnel) y [su inscripción](https://en.wikipedia.org/wiki/Siloam_inscription).\n- [Anales de Senaquerib](https://en.wikipedia.org/wiki/Sennacherib%27s_Annals), [Obelisco Negro](https://en.wikipedia.org/wiki/Black_Obelisk_of_Shalmaneser_III) y [tablillas de Joaquín](https://en.wikipedia.org/wiki/Jehoiachin%27s_Rations_Tablets)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → X2]"
  },
  "X2": {
   "codigo": "X2",
   "titulo": "Los nombres del juicio de Jesús",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "X3"
    }
   ],
   "cuerpo": "El mismo investigador cuenta **30 personas del Nuevo Testamento** confirmadas por escritos, monedas o inscripciones de fuera de la Biblia: emperadores, gobernadores, la familia de Herodes… y el propio Jesús.\n\n**Pulsa las que quieras:**",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "Poncio Pilato",
     "cuerpo": "En 1961 apareció en Cesarea una piedra del siglo I con **su nombre y su cargo**: prefecto de Judea. Es el gobernador que condenó a Jesús. La piedra está en el Museo de Israel.\n\n![Bloque de piedra con letras latinas grabadas](img/piedra-pilato.jpg) Piedra de Pilato, siglo I. Museo de Israel, Jerusalén. [Foto: Carole Raddato](https://commons.wikimedia.org/wiki/File:Dedicatory_inscription_found_reused_in_the_staircase_of_the_theatre_of_Caesarea%2C_the_first_and_only_mention_of_Pontius_Pilates%27_name_ever_unearthed%2C_26-36_AD%2C_Israel_Museum%2C_Jerusalem_%2815655925251%29.jpg), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/deed.es)."
    },
    {
     "titulo": "Caifás, el sumo sacerdote",
     "cuerpo": "En 1990 se encontró en Jerusalén una caja de piedra para huesos, muy adornada, con el nombre \"**José, hijo de Caifás**\". Dentro había restos de un hombre de unos 60 años. Muchos creen que es el que interrogó a Jesús; otros lo discuten."
    },
    {
     "titulo": "El estanque de Betesda",
     "cuerpo": "Juan dice que en Jerusalén había un estanque \"el cual tiene **cinco pórticos**\" *(Juan 5:2)*. Hasta el siglo XIX no había rastro claro de él. Las excavaciones sacaron a la luz un gran estanque doble en esa zona: cuatro pórticos alrededor y uno en medio explicarían los cinco."
    },
    {
     "titulo": "El estanque de Siloé",
     "cuerpo": "Allí mandó Jesús a lavarse a un ciego *(Juan 9:7)*. En **2004**, unos obreros que trabajaban en un desagüe dieron con sus escalones, de la época de Jesús.\n\n![Escalones antiguos de piedra](img/estanque-siloe.jpg) Escalones del estanque de Siloé, en Jerusalén. [Foto: Ian Scott](https://commons.wikimedia.org/wiki/File:Pool_of_Siloam_%283734427511%29.jpg), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/deed.es)."
    },
    {
     "titulo": "Un crucificado con el clavo puesto",
     "cuerpo": "En 1968 se halló en Jerusalén la tumba de Yehohanán, un hombre crucificado en el siglo I. Su talón **seguía atravesado por el clavo**. Muestra que así se ejecutaba, y que un crucificado sí podía recibir sepultura, como dicen los evangelios de Jesús."
    },
    {
     "titulo": "Galión, el juez de Pablo",
     "cuerpo": "Hechos dice que llevaron a Pablo ante \"Galión procónsul de Acaya\" *(Hechos 18:12)*. Una inscripción de Delfos, con una carta del emperador Claudio, **nombra a Galión como procónsul** hacia el año 52. Gracias a ella podemos fechar el viaje de Pablo."
    },
    {
     "titulo": "\"Dios Jesucristo\", en un mosaico",
     "cuerpo": "Hay quien dice que a Jesús lo hicieron Dios en el concilio de Nicea, en el 325. En Meguido, en 2005, apareció el suelo de una sala de oración cristiana con una dedicatoria \"**a Dios Jesucristo**\". Sus excavadores la fechan hacia el **año 230**; otros, algo más tarde."
    }
   ],
   "fuentes": [
    "**Fuentes:**\n- L. Mykytiuk, [30 personas del Nuevo Testamento confirmadas](https://www.biblicalarchaeology.org/daily/people-cultures-in-the-bible/people-in-the-bible/new-testament-political-figures-the-evidence/), Biblical Archaeology Society (2025). A Jesús lo confirman escritos, no inscripciones.\n- [Piedra de Pilato](https://en.wikipedia.org/wiki/Pilate_stone), [osario de Caifás](https://en.wikipedia.org/wiki/Caiaphas_ossuary) y [Yehohanán](https://en.wikipedia.org/wiki/Jehohanan).\n- [Estanque de Betesda](https://en.wikipedia.org/wiki/Pool_of_Bethesda) y [estanque de Siloé](https://en.wikipedia.org/wiki/Pool_of_Siloam).\n- [Galión y la inscripción de Delfos](https://en.wikipedia.org/wiki/Lucius_Junius_Gallio_Annaeanus) y [mosaico de Meguido](https://en.wikipedia.org/wiki/Megiddo_church_%28Israel%29)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → X3]"
  },
  "X3": {
   "codigo": "X3",
   "titulo": "Un rollo más antiguo que Jesús",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "X4"
    }
   ],
   "cuerpo": "Hacia 1947, unos pastores encontraron en una cueva junto al mar Muerto unas vasijas con rollos. Uno era el libro de **Isaías entero**, copiado más de **100 años antes de Jesús**.\n\n![Columna de texto hebreo escrita a mano en un rollo antiguo](img/rollo-isaias.jpg) El Gran Rollo de Isaías, abierto por el capítulo 53. [Foto: Ardon Bar Hama](https://commons.wikimedia.org/wiki/File:Great_Isaiah_Scroll_Ch53.jpg), dominio público.\n\nLee lo que dice de un siervo que sufre por otros:\n\n> \"Mas él **herido fue por nuestras rebeliones**, molido por nuestros pecados… y por su llaga fuimos nosotros curados.\" *(Isaías 53:5)*\n> \"Como cordero fue llevado al matadero… y no abrió su boca.\" *(Isaías 53:7)*\n> \"Y se dispuso con los impíos su sepultura, **mas con los ricos fue en su muerte**.\" *(Isaías 53:9)*\n\n¿A quién te recuerda? Ningún cristiano pudo añadirlo después: **el rollo ya estaba escrito**.",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "¿Todos lo entienden así?",
     "cuerpo": "No, y es justo decirlo. La mayoría de los intérpretes judíos, desde la Edad Media, ve en ese siervo al **pueblo de Israel**; otros han visto a una persona concreta, incluso al Mesías. Los primeros cristianos, que eran judíos, vieron a Jesús. Lee el capítulo entero y juzga tú."
    },
    {
     "titulo": "¿Y el texto no cambió con los siglos?",
     "cuerpo": "Este rollo permitió comprobarlo. Era unos **mil años más antiguo** que las copias hebreas que se conocían. Hay muchas diferencias pequeñas, sobre todo de ortografía y de palabras sueltas, pero **en lo esencial es el mismo libro**."
    },
    {
     "titulo": "Belén",
     "cuerpo": "Siglos antes de Jesús, el libro de Miqueas decía: \"Pero tú, **Belén** Efrata, pequeña… de ti me saldrá el que será Señor en Israel\" *(Miqueas 5:2)*. Mateo y Lucas sitúan allí su nacimiento. Un escéptico dirá que lo escribieron para que encajara. Es una objeción razonable; por eso no lo apoyamos todo en un solo texto."
    },
    {
     "titulo": "El Templo, piedra a piedra",
     "cuerpo": "Jesús dijo del gran Templo de Jerusalén: \"No quedará piedra sobre piedra, que no sea derribada\" *(Marcos 13:2)*. En el **año 70**, los romanos lo destruyeron. En Roma, el Arco de Tito aún muestra a los soldados llevándose su candelabro. Los especialistas discuten si Marcos se escribió poco antes o poco después."
    }
   ],
   "fuentes": [
    "**Fuentes:**\n- [Gran Rollo de Isaías](https://en.wikipedia.org/wiki/Isaiah_Scroll) (Museo de Israel), fechado hacia el 125 a. C.\n- [Isaías 53: lecturas judías y cristianas](https://en.wikipedia.org/wiki/Isaiah_53) y [libro de Miqueas](https://en.wikipedia.org/wiki/Book_of_Micah).\n- [Asedio de Jerusalén del año 70](https://en.wikipedia.org/wiki/Siege_of_Jerusalem_%2870_CE%29) y [Arco de Tito](https://en.wikipedia.org/wiki/Arch_of_Titus)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → X4]"
  },
  "X4": {
   "codigo": "X4",
   "titulo": "Y ahora, lo que NO está demostrado",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "L4"
    }
   ],
   "cuerpo": "Seguro que has visto titulares como \"¡Encuentran el arca de Noé!\" o \"La Sábana Santa es auténtica\".\n\nNos encantaría decirte que sí. Pero te prometimos una conversación **honesta**, y hoy la respuesta es: **no se sabe**.\n\n**Pulsa para ver cómo está cada caso:**",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "El arca de Noé",
     "cuerpo": "En Durupınar, en el este de Turquía, hay una formación con forma de barco y unos 160 metros de largo, parecida a los 300 codos de la Biblia *(Génesis 6:15)*.\n- **Lo nuevo:** en 2026, un equipo con una universidad turca sacó madera quemada de unos 9 metros de profundidad. Según el grupo promotor, un laboratorio fechó dos muestras entre el **2410 y el 2193 a. C.**\n- **Lo que falta:** los resultados de otros laboratorios y un estudio revisado por otros científicos. El propio grupo reconoce que no sabe **cómo llegó allí** esa madera.\n- **En contra:** los geólogos que la han estudiado la ven como una **formación natural**. Hasta Ken Ham, que cree en el diluvio al pie de la letra, dice que no es el arca.\n\n**En resumen:** interesante, en estudio y **sin demostrar**."
    },
    {
     "titulo": "La Sábana Santa de Turín",
     "cuerpo": "Es una tela de lino con la imagen de un hombre con heridas de crucifixión.\n- **En contra:** en 1988, tres laboratorios la fecharon con carbono 14 entre **1260 y 1390**. Ya en el siglo XIV un obispo dijo que era falsa.\n- **A favor:** algunos investigadores critican cómo se hizo aquella prueba. En 2022, un estudio con rayos X de un hilo la vio compatible con **unos 2.000 años**, aunque sus autores piden más análisis para confirmarlo.\n- **El misterio:** todavía no hay una explicación aceptada por todos de **cómo se formó la imagen**.\n\n**En resumen:** los especialistas en carbono 14 mantienen la fecha medieval y el debate sigue. **No la usamos como prueba.**"
    },
    {
     "titulo": "La caja de \"Santiago, hermano de Jesús\"",
     "cuerpo": "En 2002 se presentó una caja para huesos con la inscripción \"Jacobo, hijo de José, **hermano de Jesús**\". La caja es antigua. La inscripción se discute: unos expertos la creen auténtica y otros, falsificada en parte. Un juicio de años terminó **sin aclararlo**."
    },
    {
     "titulo": "¿Y por qué nos lo cuentan?",
     "cuerpo": "Porque la fe cristiana **no depende de una tela ni de un barco**. Si mañana se demostrara que la Sábana es medieval, no cambiaría nada de lo que sabemos de Jesús. Y si alguien te exagera una prueba, acabas dudando de las buenas. Preferimos darte menos, pero **sólido**."
    }
   ],
   "fuentes": [
    "**Fuentes (consultadas en diciembre de 2026):**\n- Arca: [nota de prensa de Noah's Ark Scans](https://www.manilatimes.net/2026/11/24/tmt-newswire/globenewswire/world-shaking-match-carbon-dating-confirms-wood-from-the-durupinar-noahs-ark-site-is-from-the-flood-era/2477148) (24 de noviembre de 2026); [Wood Central](https://woodcentral.com.au/noahs-ark-carbon-dating/) y [NewsCubby](https://www.newscubby.com/briefings/noahs-ark-turkey-durupinar-wood-evidence-october-28-2026), con las dudas; [Durupınar](https://en.wikipedia.org/wiki/Durup%C4%B1nar_site), sobre la geología.\n- Sábana: [datación por carbono 14](https://en.wikipedia.org/wiki/Radiocarbon_dating_of_the_Shroud_of_Turin); L. De Caro y otros, [estudio con rayos X](https://www.mdpi.com/2571-9408/5/2/47), *Heritage* 5 (2022); [historia de la Sábana](https://en.wikipedia.org/wiki/Shroud_of_Turin).\n- Caja de Santiago: [osario de Santiago](https://en.wikipedia.org/wiki/James_Ossuary)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → L4]"
  },
  "X5": {
   "codigo": "X5",
   "titulo": "Entonces, ¿qué demuestra todo esto?",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Investigar a Jesús",
     "destino": "J1"
    },
    {
     "etiqueta": "Elegir mi punto de partida",
     "destino": "inicio"
    }
   ],
   "cuerpo": "Seamos claros: una piedra no demuestra un milagro.\n\nPero sí demuestra algo: la Biblia **no ocurre en un reino imaginario**. Habla de gobernadores que dejaron su nombre en piedra, de estanques con escalones y de reyes que salen en los archivos de sus enemigos.\n\nEs como un testigo que acierta en todo lo que puedes comprobar. Aún te toca decidir si le crees en **lo que más importa**.\n\nY lo que más importa, según ese testigo, es una persona: **Jesús**. Dicen que murió, que resucitó y que era **Dios hecho hombre**.\n\n¿Lo investigamos?",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Investigar a Jesús → J1] · [Elegir mi punto de partida → inicio]"
  },
  "B1": {
   "codigo": "B1",
   "titulo": "No saber es honesto",
   "tipo": "texto y selector",
   "botones": [],
   "cuerpo": "Decir \"no sé\" es mucho más honesto que fingir certezas. Muchas personas brillantes han estado justo donde estás tú.\n\nPero hay dos formas de no saber.\n\nUna es la del **explorador**: no ha llegado todavía, pero sigue caminando.\n\nLa otra es la del barco atrapado en el **Mar de los Sargazos**. Allí los veleros antiguos se quedaban parados durante semanas, porque no soplaba el viento. No se hundían, pero tampoco llegaban a ningún sitio.\n\n**¿Con cuál te identificas más?**",
   "opciones": [
    {
     "etiqueta": "\"He buscado bastante, pero no encuentro respuestas.\"",
     "destino": null,
     "respuesta": null
    },
    {
     "etiqueta": "\"La verdad, nunca me he puesto a buscar en serio.\"",
     "destino": null,
     "respuesta": null
    },
    {
     "etiqueta": "\"Me da un poco igual.\"",
     "destino": null,
     "respuesta": null
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 3 respuestas → B1b"
  },
  "B1b": {
   "codigo": "B1b",
   "titulo": "Gracias por tu respuesta",
   "tipo": "respuesta del selector",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "B2"
    }
   ],
   "cuerpo": "",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "He buscado bastante",
     "texto": "Entonces sabes que esta pregunta merece la pena. Te proponemos mirar algunas pistas, quizá desde un ángulo nuevo."
    },
    {
     "cond": "Nunca he buscado en serio",
     "texto": "Gracias por la sinceridad. Les pasa a la mayoría: la vida va deprisa. Hoy puede ser un buen día para empezar."
    },
    {
     "cond": "Me da un poco igual",
     "texto": "Lo entendemos. Pero acompáñanos un minuto más: quizá descubras que esta pregunta tiene más que ver contigo de lo que parece."
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → B2]"
  },
  "B2": {
   "codigo": "B2",
   "titulo": "¿La pregunta más importante de tu vida?",
   "tipo": "texto y acuerdo",
   "botones": [],
   "cuerpo": "Piénsalo un momento:\n- **Si Dios no existe**, nada cambia: sigues con tu vida.\n- **Si Dios existe y se ha dado a conocer**, cambia **todo**: de dónde vienes, para qué vives, qué pasa cuando mueres.\n\nUna pregunta así merece al menos **diez minutos**.\n\nY una pista para empezar. A veces se dice: \"No se puede saber si Dios existe.\" Pero piensa: **si Dios existe, ¿no sería Él quien decide si se le puede conocer?**\n\n> **¿Estás de acuerdo en que, si Dios existe, podría darse a conocer si quisiera?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → B3"
  },
  "B3a": {
   "codigo": "B3a",
   "titulo": "Algo no sale de la nada",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "Tu café no apareció de la nada. Tampoco tu teléfono ni tú.\n\n> **¿Estás de acuerdo en que todo lo que EMPIEZA a existir tiene una causa?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Si dice \"No\" o \"No sé\"",
     "texto": "Es lo que suponemos cada día. Si algo pudiera surgir sin causa, ¿por qué no surgen caballos de la nada en tu salón? La ciencia entera se basa en buscar causas."
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → B3b"
  },
  "B3b": {
   "codigo": "B3b",
   "titulo": "El universo tuvo un principio",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "Durante siglos muchos pensaron que el universo era eterno y siempre igual. Hoy sabemos que se expande desde un estado muy denso y caliente, hace unos 13.800 millones de años. Es lo que llamamos el **Big Bang**.\n\n¿Hubo algo \"antes\"? Los físicos lo siguen debatiendo. Pero el cosmólogo Alexander Vilenkin, uno de los autores de un teorema famoso sobre este punto, escribió que ya no es posible \"esconderse\" tras la idea de un universo eterno.\n\n> **¿Estás de acuerdo en que el universo empezó a existir?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** A. Borde, A. Guth y A. Vilenkin, *Physical Review Letters* 90 (2003). A. Vilenkin, *Many Worlds in One* (2006). Edad del universo: misión Planck (2018), unos 13.800 millones de años."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → B3c · [📚 Fuente]"
  },
  "B3c": {
   "codigo": "B3c",
   "titulo": "Entonces…",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "B3d"
    }
   ],
   "cuerpo": "Si todo lo que empieza tiene una causa, y el universo empezó, **el universo tiene una causa**.\n\n¿Y cómo tiene que ser esa causa?\n- Creó el **espacio**: está fuera del espacio, es **inmaterial**.\n- Creó el **tiempo**: está fuera del tiempo, es **eterno**.\n- Creó **todo**: es inmensamente **poderosa**.\n- Y **decidió** crear, cuando podía no hacerlo. Eso es propio de alguien que **elige**, de una persona, no de una máquina.\n\nInmaterial, eterno, poderoso, personal… Tiene un nombre muy antiguo.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Si en B3a o B3b respondió \"No\", el texto empieza así",
     "texto": "Aunque no estés del todo convencido de algún paso, mira adónde lleva el razonamiento si es correcto…"
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → B3d]"
  },
  "B3d": {
   "codigo": "B3d",
   "titulo": "Un universo hecho a medida",
   "tipo": "selector",
   "botones": [],
   "cuerpo": "Las leyes de la física tienen números: la fuerza de la gravedad, la carga del electrón… Los físicos han descubierto que muchos de esos números están **ajustados con una precisión asombrosa**. Si cambiaran un poco, no habría estrellas, ni química, ni vida.\n\nEl astrónomo Fred Hoyle, que no era creyente, dijo que parecía que \"un superintelecto ha manipulado la física\".\n\n**¿Cuál te parece la mejor explicación?**",
   "opciones": [
    {
     "etiqueta": "**Necesidad:** no podía ser de otra forma.",
     "destino": null,
     "respuesta": "Ninguna teoría conocida exige esos valores. Que sepamos, podrían haber sido otros."
    },
    {
     "etiqueta": "**Azar:** tuvimos una suerte increíble.",
     "destino": null,
     "respuesta": "Según Roger Penrose (Nobel de Física), la probabilidad de que el universo **empezara** tan ordenado como empezó es de 1 entre 10 elevado a 10¹²³: un número con más ceros que átomos hay en el universo. Y eso es solo una de las condiciones. Algunos proponen infinitos universos (el multiverso), pero no hay evidencia de que existan."
    },
    {
     "etiqueta": "**Diseño:** alguien lo ajustó.",
     "destino": null,
     "respuesta": "Es lo que intuyó Hoyle. Y lo que hace, por ejemplo, un ingeniero: elegir valores con un propósito."
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** F. Hoyle, *Engineering and Science* (noviembre de 1981). R. Penrose, *La nueva mente del emperador* (1989), cap. 7. Sobre el ajuste fino en general: L. Barnes y G. Lewis, *A Fortunate Universe* (2016)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 3 opciones → respuesta → B3e · [📚 Fuente]"
  },
  "B3e": {
   "codigo": "B3e",
   "titulo": "Algunas cosas están mal. Siempre",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "> **¿Estás de acuerdo en que torturar a un niño por diversión está mal, siempre, en cualquier cultura y época, aunque una mayoría votara lo contrario?**\n\nCasi todos decimos que sí. Pero entonces ese \"mal\" **no es una opinión**: es algo real, que está por encima de nosotros.\n\nSi somos solo materia en movimiento, ¿de dónde sale? Richard Dawkins, el ateo más famoso de nuestro tiempo, fue coherente: en un universo sin Dios no hay \"ni mal ni bien, nada más que ciega y despiadada indiferencia\".\n\nSi tu conciencia te dice que el mal existe de verdad, quizá te está señalando algo **más alto** que nosotros.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** R. Dawkins, *El río del Edén* (1995), cap. 4."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → B3f"
  },
  "B3f": {
   "codigo": "B3f",
   "titulo": "Mira tu propia escalera",
   "tipo": "interactivo (resumen dinámico)",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "B4"
    }
   ],
   "cuerpo": "Esto es lo que **tú** has respondido:\n- ✔/✖/? Si Dios existe, podría darse a conocer.\n- ✔/✖/? Lo que empieza a existir tiene causa.\n- ✔/✖/? El universo empezó.\n- (opción elegida) La mejor explicación del ajuste fino.\n- ✔/✖/? El mal existe de verdad.\n\n**No es una demostración matemática.** En la vida casi nada lo es. Pero cuando varias pistas independientes apuntan en la misma dirección, un buen detective lo toma en serio.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Si respondió \"Sí\" en 3 o más, incluidos B3a y B3b",
     "texto": "Has aceptado más de lo que muchos agnósticos creen posible. Quizá tu 'no sé' esté más cerca de un 'sí' de lo que pensabas."
    },
    {
     "cond": "En los demás casos",
     "texto": "Gracias por ser honesto con cada paso. Sigue con nosotros: lo que viene no es un argumento, es una pregunta personal."
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → B4]"
  },
  "B4a": {
   "codigo": "B4a",
   "titulo": "Dios susurra. No grita",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "B4b"
    }
   ],
   "cuerpo": "Si Dios existe, ¿por qué no aparece en el cielo y acaba con las dudas?\n\nPiensa en esto. A un padre le encanta que su hijo entre en su despacho y le diga \"papá, te quiero\" **sin que nadie se lo pida**. Si lo obligara, ese \"te quiero\" no valdría nada.\n\nDios no busca súbditos aplastados por la evidencia. Busca **hijos que lo amen libremente**. Por eso deja pistas, no órdenes.\n\nPascal lo dijo así: hay \"suficiente luz para los que solo desean ver, y suficiente oscuridad para los de disposición contraria\".\n\nLa pregunta, entonces, no es solo **si hay luz**. Es **si quieres ver**.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** B. Pascal, *Pensamientos*, n.º 149 (ed. Lafuma)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → B4b] · [📚 Fuente]"
  },
  "B4b": {
   "codigo": "B4b",
   "titulo": "¿Por qué siempre queremos más?",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "B4c"
    }
   ],
   "cuerpo": "Tienes sed, y existe el agua. Tienes hambre, y existe la comida. Te sientes solo, y existe la amistad.\n\nPero hay otra hambre: de **sentido**, de un amor que no se acabe, de algo que la muerte no pueda quitar. Y nada de este mundo la llena del todo: ni el éxito, ni el placer, ni siquiera las personas que más queremos.\n\n¿Sería la **única** sed sin agua?\n\nC. S. Lewis lo pensó así: si encuentro en mí un deseo que nada de este mundo puede satisfacer, la explicación más probable es que **fui hecho para otro mundo**.\n\nAgustín, hace 1.600 años: \"Nos hiciste, Señor, para ti, y nuestro corazón está inquieto hasta que descanse en ti.\"",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** C. S. Lewis, *Mero cristianismo*, libro III, cap. 10. Agustín de Hipona, *Confesiones* I, 1."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → B4c] · [📚 Fuente]"
  },
  "B4c": {
   "codigo": "B4c",
   "titulo": "Una pregunta solo para ti",
   "tipo": "selector privado (\"tu respuesta no se guarda ni se envía\")",
   "botones": [],
   "cuerpo": "Muchas veces lo que nos frena **no es la cabeza**, sino el corazón. Le pasa a cualquiera, creyente o no.\n\nEl filósofo ateo Thomas Nagel fue valiente al admitirlo: \"No quiero que haya un Dios.\"\n\nAsí que te hacemos una pregunta, sin juzgarte:\n\n> **¿Hay alguna razón, además de las intelectuales, por la que preferirías que Dios no existiera?**",
   "opciones": [
    {
     "etiqueta": "**\"Quizá sí.\"**",
     "destino": null,
     "respuesta": "Gracias por tu sinceridad. Es el primer paso de cualquier búsqueda verdadera. Lo que vas a ver ahora habla justo de eso: de un Dios que no viene a quitarte la vida, sino a dártela."
    },
    {
     "etiqueta": "**\"Creo que no.\"**",
     "destino": null,
     "respuesta": "Entonces nada te impide seguir la evidencia hasta donde lleve. Vamos al punto decisivo."
    },
    {
     "etiqueta": "**\"Prefiero no pensarlo.\"**",
     "destino": null,
     "respuesta": "Está bien. Solo guárdate la pregunta. A veces vuelve en el momento justo."
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** T. Nagel, *The Last Word* (1997), cap. 7."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 3 opciones → respuesta → B5"
  },
  "B5": {
   "codigo": "B5",
   "titulo": "Hasta aquí: un Creador. Pero ¿cuál?",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Investigar a Jesús",
     "destino": "J0"
    }
   ],
   "cuerpo": "Las pistas apuntan a un Creador eterno, poderoso, personal, que nos dio conciencia del bien y una sed que nada llena.\n\nPero eso deja la pregunta abierta: **¿ese Dios se ha dado a conocer?** ¿Tiene nombre? ¿Le importa tu vida?\n\nHay un camino para saberlo que no depende de la filosofía, sino de la **historia**.\n\nUn hombre del siglo I afirmó ser Dios y dijo que lo demostraría **volviendo de la muerte**. Si lo hizo, la pregunta queda respondida: **Dios existe, y tiene rostro.**\n\nVamos a investigarlo.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Investigar a Jesús → J0]"
  },
  "R0": {
   "codigo": "R0",
   "titulo": "Tienes fe. Y tienes razón en desconfiar",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "R1"
    }
   ],
   "cuerpo": "Crees en Dios. Quizá le hablas a veces, le das gracias o le pides ayuda. **Eso es valioso**, y no vamos a quitártelo.\n\nTambién desconfías de las religiones. Y entendemos por qué: has visto dinero, control, reglas sin sentido, gente que va al templo y luego vive como si nada.\n\n¿Sabes quién también desconfiaba de todo eso? **Jesús.** Sus críticas más duras no fueron para los que no creían, sino para los **líderes religiosos** de su tiempo *(Mateo 23)*.\n\nAsí que quizá tú y Jesús tengan más en común de lo que crees.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → R1]"
  },
  "R1": {
   "codigo": "R1",
   "titulo": "Si Dios quisiera darse a conocer…",
   "tipo": "selector",
   "botones": [],
   "cuerpo": "Si Dios existe y te ama, es lógico pensar que **querría que lo conocieras**. Pero ¿cómo lo haría?\n\n**¿Cómo crees que se daría a conocer Dios?**",
   "opciones": [
    {
     "etiqueta": "Con **señales en la naturaleza**",
     "destino": null,
     "respuesta": null
    },
    {
     "etiqueta": "**Hablando en mi interior**, en la conciencia",
     "destino": null,
     "respuesta": null
    },
    {
     "etiqueta": "**Viniendo en persona**",
     "destino": null,
     "respuesta": null
    },
    {
     "etiqueta": "**No lo sé**",
     "destino": null,
     "respuesta": null
    }
   ],
   "comun": "*\"La Biblia dice que Dios ha hecho **las tres cosas**:*\n- *Habla por la **creación**: 'las cosas invisibles de él… se hacen claramente visibles desde la creación del mundo' (Romanos 1:20).*\n- *Habla por la **conciencia**: 'la obra de la ley escrita en sus corazones' (Romanos 2:15).*\n- *Y, sobre todo, **vino en persona**: 'Dios, habiendo hablado muchas veces y de muchas maneras… en estos postreros días nos ha hablado **por el Hijo**' (Hebreos 1:1-2).*\n\n*Si Dios vino en persona, no basta con 'creer en Dios' en general. Hace falta **conocer a esa Persona**.\"*",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 4 opciones → respuesta común → R2 · [Leer en contexto]"
  },
  "R2": {
   "codigo": "R2",
   "titulo": "La pregunta que casi todos respondemos igual",
   "tipo": "acuerdo y texto",
   "botones": [],
   "cuerpo": "> **¿Crees que Dios acepta a la gente que es buena persona?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → R2b"
  },
  "R2b": {
   "codigo": "R2b",
   "titulo": "¿Bueno comparado con quién?",
   "tipo": "texto (3 tarjetas)",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "R3"
    }
   ],
   "cuerpo": "**Tarjeta 1 · ¿Comparado con quién?**\nSi nos comparamos con otros, casi siempre salimos bien: \"no soy como ese\". Pero ¿y si la medida no es el vecino, sino **Dios**?\n\n**Tarjeta 2 · La medida de Jesús**\nLe preguntaron cuál era el mandamiento más importante. Respondió: \"**Amarás al Señor tu Dios con todo tu corazón**, y con toda tu alma, y con toda tu mente… y **a tu prójimo como a ti mismo**\" *(Mateo 22:37-39)*.\nPregunta honesta, solo para ti: **¿has amado así, siempre, con todo?**\nNadie lo ha hecho. Por eso la Biblia dice: \"**todos** pecaron, y están destituidos de la gloria de Dios\" *(Romanos 3:23)*.\n\n**Tarjeta 3 · La buena noticia**\nSi la entrada al cielo dependiera de ser \"bastante bueno\", nadie sabría si llega. Pero el cielo **no se gana: se recibe**. \"Por gracia sois salvos… no por obras\" *(Efesios 2:8-9)*.\nY eso es una buena noticia para **todos**: para el que se cree bueno y para el que sabe que no lo es.",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "\"Entonces, ¿un asesino arrepentido se salva y una buena persona no? Es injusto.\"",
     "cuerpo": "Jesús contó una historia sobre esto. Cuando el hijo pródigo volvió, su **hermano mayor**, el \"bueno\", el que siempre había cumplido, se enfadó y no quiso entrar en la fiesta. El padre salió a buscarlo también a él *(Lucas 15:25-32)*. La historia termina sin decir si entró. **La puerta está abierta para los dos.** El único que se queda fuera es el que no quiere entrar."
    }
   ],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → R3] · [Leer en contexto]"
  },
  "R3": {
   "codigo": "R3",
   "titulo": "Con respeto, comparemos",
   "tipo": "interactivo (tabla con tarjetas que se voltean)",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "R4"
    }
   ],
   "cuerpo": "Se suele decir que \"todas las religiones son caminos hacia el mismo Dios\". Es una idea amable. Pero hagamos una prueba sencilla: **¿qué dice cada una sobre Jesús?**\n\n| Tradición | ¿Quién es Jesús? | ¿Murió en la cruz? |\n|---|---|---|\n| **Judaísmo** | Para muchos judíos, un maestro judío del siglo I; no el Mesías | Sí, como hecho histórico |\n| **Islam** | Un gran profeta, e incluso el Mesías; pero no Dios | **No**, según la lectura mayoritaria del Corán (4:157) |\n| **Budismo e hinduismo** | No tiene un lugar oficial; algunos lo admiran como sabio o maestro espiritual | No es una cuestión central |\n| **Cristianismo** | **Dios hecho hombre** | **Sí, y resucitó** |\n\nJesús no puede ser **a la vez** Dios y no Dios. No puede haber muerto y no haber muerto. **Las religiones pueden estar todas equivocadas, pero no pueden tener razón todas a la vez.**\n\nRespetar a todos **no obliga** a pensar que todos dicen lo mismo. Al contrario: respetar a alguien es **tomarse en serio lo que dice**.",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "\"Es como los ciegos y el elefante: cada religión toca una parte.\"",
     "cuerpo": "Es una parábola bonita. Pero fíjate: para contarla, **alguien tiene que ver el elefante entero**. Quien la cuenta afirma tener la visión completa que niega a los demás. El cristianismo dice algo parecido, pero con otro protagonista: **el que ve todo vino a contárnoslo**. Esta respuesta es del teólogo Lesslie Newbigin, que vivió casi 40 años en la India."
    },
    {
     "titulo": "\"Si hubieras nacido en la India, serías hindú.\"",
     "cuerpo": "Quizá. Pero de dónde viene una creencia no decide si es **verdad**. Y vale igual para todos: si hubieras nacido en otro lugar, tampoco pensarías lo que piensas hoy. La pregunta importante no es **dónde** naciste, sino **qué es verdad**."
    }
   ],
   "fuentes": [
    "**Fuentes:** Corán, suras 3:45 (Jesús, \"el Mesías\"), 4:157 (\"no le mataron ni le crucificaron, sino que les pareció así\") y 4:171 (\"no es sino el mensajero de Dios\"). Judaísmo: J. Klausner, *Jesús de Nazaret* (1925), un estudio judío clásico que lo ve como maestro judío y no como Mesías. Hinduismo y budismo: no tienen una doctrina común sobre Jesús; maestros como Vivekananda o Gandhi lo admiraron como maestro espiritual.",
    "**Fuente del elefante:** L. Newbigin, *The Gospel in a Pluralist Society* (1989), cap. 1."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → R4] · [📚 Fuentes]"
  },
  "R4": {
   "codigo": "R4",
   "titulo": "Todas suben. Una baja",
   "tipo": "interactivo (animación)",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "R5"
    }
   ],
   "cuerpo": "Casi todas las religiones son, en el fondo, **escaleras**: oraciones, rituales, sacrificios, buenas obras, méritos… El ser humano intentando **subir** hasta Dios.\n\nY en esas escaleras hay mucho de admirable: esfuerzo, disciplina, deseo de bien.\n\nPero el cristianismo dice algo completamente distinto. **No hay escalera que llegue.** Por eso **Dios bajó**.\n\n> \"Y aquel Verbo fue hecho carne, y **habitó entre nosotros**.\" *(Juan 1:14)*\n\nNo es el ser humano buscando a Dios. Es **Dios buscando al ser humano**.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → R5]"
  },
  "R5": {
   "codigo": "R5",
   "titulo": "Ningún otro fundador dijo esto",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "R6"
    }
   ],
   "cuerpo": "Buda enseñó un camino para alcanzar la iluminación. Mahoma se presentó como mensajero de Dios. Los profetas decían: \"Así dice el Señor.\"\n\nJesús dijo:\n> \"**Yo soy** el camino, y la verdad, y la vida; nadie viene al Padre, sino por mí.\" *(Juan 14:6)*\n\nNo dijo \"yo **conozco** el camino\". Dijo \"yo **soy** el camino\". Por eso el cristianismo, en el fondo, no es una religión: es **una relación con una Persona**.\n\nUna afirmación así es demasiado grande para creerla sin más. Por eso Jesús la respaldó con una prueba que se puede investigar: **anunció que resucitaría**. Si lo hizo, es quien dijo ser. Si no, el cristianismo es falso *(1 Corintios 15:14)*.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → R6]"
  },
  "R6": {
   "codigo": "R6",
   "titulo": "Una relación, no un sistema",
   "tipo": "selector privado (\"tu respuesta no se guarda ni se envía\")",
   "botones": [],
   "cuerpo": "Jesús les dijo a sus discípulos: \"Ya no os llamaré **siervos**… os he llamado **amigos**\" *(Juan 15:15)*.\n\nUn Dios \"en general\" es fácil de tener: no molesta, no habla, no pide nada. Pero tampoco **abraza**, ni **perdona** con nombre propio, ni camina contigo.\n\n> **¿Cómo es tu relación con Dios hoy?**",
   "opciones": [
    {
     "etiqueta": "**\"Le hablo a veces, pero no sé si me escucha.\"**",
     "destino": null,
     "respuesta": "Lo que viene es para ti: Dios no solo escucha, sino que habló primero, y tiene rostro."
    },
    {
     "etiqueta": "**\"Creo en Él, pero no lo conozco de verdad.\"**",
     "destino": null,
     "respuesta": "Es muy honesto. Conocer a Dios es posible, porque se dejó conocer en Jesús. Vamos a verlo."
    },
    {
     "etiqueta": "**\"Me gustaría creer más, pero no puedo.\"**",
     "destino": null,
     "respuesta": "Creer es un verbo: se practica. Al final te propondremos un experimento sencillo para buscarlo. 'Me buscaréis y me hallaréis' (Jeremías 29:13)."
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 3 opciones → respuesta → R7"
  },
  "R7": {
   "codigo": "R7",
   "titulo": "El Dios en el que crees tiene nombre",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Conocer a Jesús",
     "destino": "J0"
    }
   ],
   "cuerpo": "Ya crees en Dios. Ahora te proponemos dar un paso más: **conocerlo**.\n\nSegún el cristianismo, el Dios que creó el universo y que te habla en la conciencia **se hizo hombre**, vivió entre nosotros y se dejó ver, tocar y escuchar. Tiene nombre: **Jesús**.\n\n¿Es verdad? No tienes que creerlo a ciegas. Vamos a mirar la evidencia.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Conocer a Jesús → J0]"
  },
  "E0": {
   "codigo": "E0",
   "titulo": "Tienes razón: hay algo más",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "E1"
    }
   ],
   "cuerpo": "Hay algo más que materia. Lo intuyes cuando miras un cielo estrellado, cuando meditas o cuando sientes que todo está conectado.\n\nEn eso **estamos de acuerdo**. Y no es poco: mucha gente hoy cree que solo existen átomos y azar. Tú no.\n\nQuizá te alejaste de la religión porque te presentaron a Dios como **un señor mayor con barba, sentado en una nube, con cara de enfadado**. Nosotros tampoco creemos en ese Dios.\n\nTe proponemos algo: **seguir tu intuición un poco más lejos**, a ver adónde lleva.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → E1]"
  },
  "E1": {
   "codigo": "E1",
   "titulo": "Cuéntanos cómo lo ves",
   "tipo": "selector (se guarda para E4)",
   "botones": [],
   "cuerpo": "Cuando dices que crees en \"algo superior\", ¿a qué te refieres sobre todo?",
   "opciones": [
    {
     "etiqueta": "**Una energía o fuerza** que lo une y lo mueve todo",
     "destino": null,
     "respuesta": null
    },
    {
     "etiqueta": "**El universo mismo** es lo divino: todo es uno",
     "destino": null,
     "respuesta": null
    },
    {
     "etiqueta": "**El karma y la reencarnación**: lo que das vuelve, y el alma vuelve a nacer",
     "destino": null,
     "respuesta": null
    },
    {
     "etiqueta": "**No lo sé bien**: siento que hay algo, pero no sabría definirlo",
     "destino": null,
     "respuesta": null
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 4 opciones → E2"
  },
  "E2": {
   "codigo": "E2",
   "titulo": "Una pregunta que quizá nunca te hicieron",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "E3a"
    }
   ],
   "cuerpo": "Esa energía, ese universo, ese \"algo\"…\n\n> **¿Sabe que existes?**\n> **¿Puede amarte?**\n> **¿Podría perdonarte?**\n\nSi la respuesta es no, quizá lo que buscas es **algo más** que una energía.\n\nEinstein, por ejemplo, admiraba el orden del cosmos y decía creer en el \"Dios de Spinoza\", uno que se manifiesta en la armonía del universo pero **no se ocupa** de los seres humanos. Es una idea hermosa… y fría.\n\n¿Te basta con un Dios que **no se ocupa de ti**?",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** A. Einstein, telegrama al rabino H. Goldstein (24 de abril de 1929), recogido en *The New York Times* (25 de abril de 1929)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → E3a] · [📚 Fuente]"
  },
  "E3a": {
   "codigo": "E3a",
   "titulo": "Lo que dice la física de la \"energía\"",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "En física, la energía es algo muy concreto: una magnitud que se **mide** (en julios) y que forma parte del universo, igual que el espacio, el tiempo y la materia.\n\nY el universo **empezó**: hace unos 13.800 millones de años, con el Big Bang. Según la cosmología actual, la energía de la física forma parte de lo que empezó entonces.\n\nAsí que la energía que estudia la ciencia **no puede ser la causa** del universo: forma parte de lo causado.\n\nLo que tú intuyes debe de ser algo **anterior**: eterno, no material, origen de todo. Pero eso, fíjate, es exactamente lo que la Biblia llama **Dios**.\n\n> **¿De acuerdo en que el origen de todo tiene que estar \"fuera\" del universo?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → E3b"
  },
  "E3b": {
   "codigo": "E3b",
   "titulo": "¿Azar o decisión?",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "Las leyes del universo tienen unos números exactos (la fuerza de la gravedad, la carga del electrón…). Si fueran un poco distintos, no habría estrellas, ni planetas, ni vida. Ni tú.\n\nAnte algo así solo caben dos opciones: **azar o deliberación**.\n\nUna fuerza impersonal **no decide** nada: no elige valores, no tiene propósitos, no **quiere** que existas. Elegir, proponerse algo y crear con intención es propio de una **mente**.\n\n> **¿De acuerdo en que un universo tan \"a medida\" apunta a alguien que elige, más que a una fuerza ciega?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → E3c"
  },
  "E3c": {
   "codigo": "E3c",
   "titulo": "Lo menos no produce lo más",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "Tú **piensas**. Tú **amas**. Tú **eliges**. Sabes que existes.\n\n¿Puede algo que no piensa, no ama y no sabe nada ser el origen de alguien que sí?\n\nSi la fuente de todo fuera una energía impersonal, **tú serías superior a tu origen**. Más lógico es pensar que la fuente tiene, al menos, lo que tú tienes: **conciencia, voluntad, capacidad de amar**. Es decir, que es **una Persona**.\n\n> **¿De acuerdo en que el origen de las personas no puede ser \"menos\" que una persona?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Aclaración en letra pequeña",
     "texto": "Persona\" no significa \"un ser humano grande\". Significa alguien que **conoce, quiere y ama**. Llamar persona a Dios es decir de Él lo más alto que conocemos, no lo más bajo."
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → E4"
  },
  "E4a": {
   "codigo": "E4a",
   "titulo": "¿Algo o Alguien?",
   "tipo": "",
   "botones": [],
   "cuerpo": "Lo hemos visto paso a paso: la fuente de todo es **eterna**, está **fuera del universo**, **elige** y es **capaz de crear personas**.\n\nEso ya no es una \"energía\": es **Alguien**.\n\nCuriosamente, cuando Moisés le preguntó su nombre, Dios respondió: \"**Yo soy el que soy**\" *(Éxodo 3:14)*. No \"yo soy una fuerza\", sino **el que es**, el que existe por sí mismo y da el ser a todo lo demás. Lo que tú intuyes tiene voz y dice \"yo\".",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": []
  },
  "E4b": {
   "codigo": "E4b",
   "titulo": "¿Puede el universo ser Dios?",
   "tipo": "",
   "botones": [],
   "cuerpo": "Es una idea antigua y bella: todo es uno, y ese \"todo\" es lo divino. Pero tiene dos problemas serios:\n\n1. **El universo empezó.** Lo que empieza no es eterno, y lo que no es eterno no puede ser el origen de todo.\n2. **Si todo es Dios, el mal también lo es.** El verdugo y la víctima serían lo mismo, y no habría diferencia entre el bien y el mal. Tu conciencia dice que **sí** la hay.\n\nLa Biblia propone algo distinto: Dios no **es** el universo; lo **creó**, lo sostiene y está presente en él, como el artista en su obra, **sin confundirse** con ella.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": []
  },
  "E4c": {
   "codigo": "E4c",
   "titulo": "Karma, gracia y una sola vida",
   "tipo": "",
   "botones": [],
   "cuerpo": "**El karma** es una ley de justicia: lo que haces, vuelve. Tiene algo de verdad: nuestros actos tienen consecuencias. Pero el karma **nunca perdona**. Lo pagas todo tú, quizá vida tras vida. Y una pregunta: si es una ley moral perfecta, ¿**quién** lleva la cuenta?\n\n**La gracia** dice algo inaudito: Dios mismo **pagó** lo que tú debías. No hay que escalar vida tras vida: **Dios bajó**.\n\n**Sobre la reencarnación**, cuatro preguntas honestas:\n1. Si el cuerpo es solo una cárcel del alma, ¿por qué amamos tanto los rostros y los abrazos? El cristianismo **dignifica el cuerpo**: promete resucitarlo, no desecharlo.\n2. Si no recuerdas tus vidas anteriores, ¿cómo vas a aprender de ellas?\n3. Si cada vida paga la anterior, ¿qué pagaba **la primera**?\n4. La Biblia dice: \"está establecido para los hombres que mueran **una sola vez**\" *(Hebreos 9:27)*. **Esta vida importa.** No es un ensayo.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Se divide en dos tarjetas",
     "texto": "Karma y gracia\" y \"Cuatro preguntas sobre la reencarnación\"."
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": []
  },
  "E4d": {
   "codigo": "E4d",
   "titulo": "Está bien no saberlo todavía",
   "tipo": "",
   "botones": [],
   "cuerpo": "Sentir que \"hay algo\" es el comienzo de una búsqueda, no el final.\n\nLo que has visto hasta aquí apunta en una dirección: ese \"algo\" es **eterno**, está **fuera del universo**, **eligió** crear y tiene, al menos, lo que tú tienes: conciencia y capacidad de amar.\n\nEso tiene un nombre muy antiguo. Y, según el cristianismo, también tiene **rostro**.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": []
  },
  "E5a": {
   "codigo": "E5a",
   "titulo": "Lo que de verdad buscas",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "E5b"
    }
   ],
   "cuerpo": "Piensa en el momento más duro de tu vida. En una sala de hospital, o de madrugada, sin poder dormir.\n\n\"Todo está conectado\" no **abraza**. Una energía no **te conoce por tu nombre**. Una vibración no **te perdona**.\n\nLo que el corazón busca de verdad es **ser conocido y amado**. Y eso solo puede darlo **Alguien**.\n\nLa Biblia dice que \"**Dios es amor**\" *(1 Juan 4:8)*. No dice \"Dios tiene amor\", sino que **es** amor. Y el amor necesita a alguien a quien amar. Por eso los cristianos creen en un Dios que es, desde siempre, **relación**: Padre, Hijo y Espíritu Santo. Antes de que existiera nada, ya había amor.\n\nY a ti te dice: \"**Te puse nombre, mío eres tú**\" *(Isaías 43:1)*.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → E5b]"
  },
  "E5b": {
   "codigo": "E5b",
   "titulo": "Tu búsqueda es real",
   "tipo": "selector privado (\"tu respuesta no se guarda ni se envía\")",
   "botones": [],
   "cuerpo": "Tu búsqueda espiritual no es una tontería. Es **una sed verdadera**, y la sed existe porque existe el agua.\n\nLo que te proponemos es que **lo que buscas existe, y tiene nombre y rostro**.\n\nUna pregunta sincera:\n\n> **¿Buscas una técnica para sentirte bien, o a Alguien que te conozca por tu nombre?**",
   "opciones": [
    {
     "etiqueta": "**\"Una técnica, la verdad.\"**",
     "destino": null,
     "respuesta": "Es honesto. Pero las técnicas funcionan mientras funcionan. Lo que viene no es una técnica: es una Persona que no te deja cuando la técnica falla."
    },
    {
     "etiqueta": "**\"A Alguien.\"**",
     "destino": null,
     "respuesta": "Entonces estás a un paso. Mira quién es."
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 2 opciones → respuesta → E6"
  },
  "E6": {
   "codigo": "E6",
   "titulo": "La fuerza que sostiene el universo tiene rostro",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Conocer su rostro",
     "destino": "J0"
    }
   ],
   "cuerpo": "El Nuevo Testamento dice algo asombroso de un hombre de Nazaret:\n\n> \"En él fueron creadas todas las cosas, las que hay en los cielos y las que hay en la tierra, visibles e invisibles… todo fue creado por medio de él y para él. Y él es antes de todas las cosas, y **todas las cosas en él subsisten**.\" *(Colosenses 1:16-17)*\n\nLo que tú llamas la energía que sostiene el cosmos, la Biblia dice que es **una Persona**. Una Persona que **se hizo hombre**, caminó por Galilea, comió con pescadores y **dio la vida por ti**.\n\n¿Te parece demasiado? Es lógico. Por eso vamos a mirar las pruebas.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Conocer su rostro → J0]"
  },
  "D0": {
   "codigo": "D0",
   "titulo": "Gracias por venir con tu fe",
   "tipo": "selector",
   "botones": [
    {
     "etiqueta": "Islam",
     "destino": "I1"
    },
    {
     "etiqueta": "Judaísmo",
     "destino": "T1"
    },
    {
     "etiqueta": "Religión oriental o espiritual",
     "destino": "O1"
    },
    {
     "etiqueta": "Otra",
     "destino": "R3"
    }
   ],
   "cuerpo": "Vienes con una fe propia, y quizá con una tradición que tu familia ha vivido durante generaciones. **La respetamos.**\n\nNo queremos discutir por discutir. Queremos compartir contigo lo que **los cristianos creemos sobre Jesús** y por qué. Y te invitamos a mirarlo con la misma honestidad con que miras tu propia fe.\n\n**¿Cuál es tu tradición?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Islam → I1] · [Judaísmo → T1] · [Religión oriental o espiritual → O1] · [Otra → R3]"
  },
  "I1": {
   "codigo": "I1",
   "titulo": "Mucho más de lo que parece",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "I2"
    }
   ],
   "cuerpo": "Musulmanes y cristianos creemos en **un solo Dios**, creador de todo, justo y misericordioso. Jesús mismo lo recitaba: \"Oye, Israel; el Señor nuestro Dios, **el Señor uno es**\" *(Marcos 12:29)*.\n\nY el Corán dice de Jesús (Isa) cosas que muchos no conocen:\n- Nació de una **virgen**, María (Maryam).\n- Es llamado **al-Masih**, el **Mesías**.\n- Es llamado **\"Palabra de Dios\"** y \"espíritu procedente de Él\".\n- Hizo milagros, \"con permiso de Dios\": sanó a ciegos y leprosos y resucitó muertos.\n\nNingún otro profeta recibe en el Corán títulos así. **¿Por qué Jesús es tan especial?** Esa es la pregunta que queremos explorar contigo.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuentes:** Corán 3:45-49; 4:171; 19:16-22."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → I2] · [📚 Fuentes]"
  },
  "I2": {
   "codigo": "I2",
   "titulo": "\"Que la gente del Evangelio juzgue por él\"",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "I3"
    }
   ],
   "cuerpo": "El Corán habla con respeto del **Evangelio** (*Injil*) como revelación de Dios. Incluso dice: \"Que la gente del Evangelio juzgue según lo que Dios ha revelado en él\" (5:47). Y en otro lugar: \"Si dudas de lo que te hemos revelado, pregunta a quienes leían la Escritura antes de ti\" (10:94).\n\nA veces se dice que el Evangelio fue cambiado después. Pero tenemos un **Nuevo Testamento completo del siglo IV**, el Códice Sinaítico; otro casi completo de la misma época, el Códice Vaticano; y papiros aún más antiguos. Todos son **siglos anteriores** a Mahoma. Y en lo esencial dicen lo mismo que nuestras Biblias de hoy.\n\nSi el Evangelio que el Corán respetaba es el mismo que tenemos, **vale la pena leer lo que dice de Jesús**.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuentes:** Corán 5:46-47; 10:94. Códice Sinaítico (British Library, c. 330-360 d. C.); Códice Vaticano (Biblioteca Vaticana, c. 300-325 d. C.); papiro P75 (Evangelios de Lucas y Juan, siglo III según la mayoría de especialistas; su fecha exacta se discute)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → I3] · [📚 Fuentes]"
  },
  "I3": {
   "codigo": "I3",
   "titulo": "El hecho mejor atestiguado de la vida de Jesús",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "I4"
    }
   ],
   "cuerpo": "El Corán dice: \"no le mataron ni le crucificaron, sino que les pareció así\" (4:157).\n\nPero hay un dato importante: la crucifixión de Jesús es **el hecho mejor atestiguado** de toda su vida. No solo lo cuentan los cuatro evangelios y las cartas de Pablo, escritas pocas décadas después. También lo cuentan historiadores **no cristianos**: el romano **Tácito** y el judío **Flavio Josefo**. Hoy lo aceptan prácticamente **todos los historiadores**, incluidos los no creyentes.\n\nEl Corán se escribió unos **600 años** después de esos hechos. Cuando una fuente tan tardía contradice a todas las fuentes cercanas, el historiador suele quedarse con las cercanas.\n\n¿Y por qué es tan importante la cruz? Porque, para los cristianos, **ahí está el corazón del amor de Dios**.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuentes:** Tácito, *Anales* 15.44; Josefo, *Antigüedades judías* 18.63-64 (en el núcleo que la mayoría de especialistas considera auténtico); 1 Corintios 15:3-4."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → I4] · [📚 Fuentes]"
  },
  "I4": {
   "codigo": "I4",
   "titulo": "Más que un profeta",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "I5"
    }
   ],
   "cuerpo": "Los profetas decían: \"Así dice el Señor.\" Jesús hablaba de otra manera:\n- **Perdonaba pecados** en su propio nombre. Los que lo oyeron protestaron: \"¿Quién puede perdonar pecados, sino solo Dios?\" *(Marcos 2:7)*.\n- Dijo: \"Antes que Abraham fuese, **yo soy**\" *(Juan 8:58)*, usando el nombre con el que Dios se presentó a Moisés.\n- **Aceptó la adoración** de Tomás: \"¡Señor mío, y Dios mío!\" *(Juan 20:28)*.\n\nUn profeta verdadero **nunca** aceptaría que lo adoraran. Si Jesús era profeta, y el Corán dice que lo era, **¿por qué aceptó lo que solo a Dios corresponde?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → I5] · [Leer en contexto]"
  },
  "I5": {
   "codigo": "I5",
   "titulo": "Lo que los cristianos NO creemos",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "I6"
    }
   ],
   "cuerpo": "Hay malentendidos que conviene aclarar, porque **nosotros también los rechazamos**:\n- **No creemos en tres dioses.** Creemos en **un solo Dios**.\n- **No creemos que María sea parte de Dios.** El Corán critica esa idea (5:116), y con razón: ningún cristiano la enseña.\n- **\"Hijo de Dios\" no significa que Dios tuviera un hijo de forma física.** Eso sería una blasfemia también para nosotros.\n\nLo que creemos es que el único Dios es, desde siempre, **Padre, Hijo (su Palabra) y Espíritu**. El Corán llama a Jesús \"**Palabra de Dios**\". Y la Palabra de Dios, ¿no es eterna como Dios mismo? El Evangelio dice: \"En el principio era el Verbo (la Palabra)… y el Verbo era Dios… Y aquel Verbo **fue hecho carne**\" *(Juan 1:1, 14)*.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** Corán 5:116; 4:171; 112."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → I6] · [📚 Fuente]"
  },
  "I6": {
   "codigo": "I6",
   "titulo": "Una pregunta del corazón",
   "tipo": "selector privado (\"tu respuesta no se guarda ni se envía\")",
   "botones": [],
   "cuerpo": "El Corán habla de una **balanza** el Día del Juicio: aquel cuyas buenas obras pesen más será salvo (7:8-9; 101:6-9). También habla mucho de la **misericordia** de Dios, y aun así es una pregunta que muchos creyentes sinceros se hacen:\n\n> **¿Sabes con seguridad hacia dónde se inclinará tu balanza?**",
   "opciones": [
    {
     "etiqueta": "**\"Espero que sí, si Dios quiere.\"**",
     "destino": null,
     "respuesta": null
    },
    {
     "etiqueta": "**\"Nadie puede saberlo.\"**",
     "destino": null,
     "respuesta": null
    },
    {
     "etiqueta": "**\"Me preocupa.\"**",
     "destino": null,
     "respuesta": null
    }
   ],
   "comun": "Es una pregunta seria y honesta. El Evangelio da una respuesta sorprendente: **Dios mismo puso su peso en la balanza**. No porque las obras no importen, sino porque ninguno de nosotros llega por sí mismo. Te lo mostramos.",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** Corán 7:8-9; 101:6-9."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 3 opciones → respuesta → J0 · [📚 Fuente]"
  },
  "T1": {
   "codigo": "T1",
   "titulo": "Todo empezó con ustedes",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "T2"
    }
   ],
   "cuerpo": "Los cristianos debemos a Israel **casi todo**: el Dios único, las Escrituras, los profetas, la esperanza del Mesías. Jesús era judío. Sus discípulos eran judíos. Él mismo dijo: \"**La salvación viene de los judíos**\" *(Juan 4:22)*.\n\nY hay algo que debemos decir con vergüenza: a lo largo de la historia, muchos que se llamaban cristianos **persiguieron y despreciaron** a los judíos. Eso fue un pecado grave y una traición a Jesús. **Lo lamentamos.**\n\nNo venimos a quitarte nada. Venimos a hacerte una pregunta que los primeros seguidores de Jesús, todos ellos judíos, se hicieron: **¿y si el Mesías ya vino?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → T2]"
  },
  "T2": {
   "codigo": "T2",
   "titulo": "Isaías 53",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "T3"
    }
   ],
   "cuerpo": "Lee despacio estas palabras, escritas siglos antes de Jesús:\n\n> \"Despreciado y desechado entre los hombres, varón de dolores… Mas él herido fue **por nuestras rebeliones**, molido **por nuestros pecados**… y por su llaga fuimos nosotros curados… **Como cordero fue llevado al matadero**… aunque **nunca hizo maldad**.\" *(Isaías 53:3-9)*\n\nMuchos maestros judíos leen al siervo como **Israel**, el pueblo que sufre. Es una lectura seria. Pero el texto dice que el siervo sufre \"**por la rebelión de mi pueblo**\" (53:8): parece alguien **distinto** del pueblo, que sufre **por** él. Y es **inocente**, \"nunca hizo maldad\".\n\nDe hecho, un antiguo targum (la traducción aramea tradicional de los profetas) identifica al siervo con **el Mesías**, aunque interpreta su sufrimiento de otra manera.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuentes:** Isaías 52:13-53:12. Targum de Jonatán sobre Isaías 52:13 (\"He aquí que mi siervo, el Mesías, prosperará\")."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → T3] · [📚 Fuentes]"
  },
  "T3": {
   "codigo": "T3",
   "titulo": "Daniel y el Templo",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "T4"
    }
   ],
   "cuerpo": "Daniel recibió una profecía sobre el tiempo del Mesías:\n\n> \"Después de las sesenta y dos semanas **se quitará la vida al Mesías**, mas no por sí; y el pueblo de un príncipe que ha de venir **destruirá la ciudad y el santuario**.\" *(Daniel 9:26)*\n\nLa palabra hebrea, *mashíaj*, significa \"ungido\", y muchos intérpretes judíos la aplican a otra persona, como un sumo sacerdote. Pero fíjate en el orden: primero **muere el ungido**, y después **se destruyen la ciudad y el Templo**.\n\nEl segundo Templo fue destruido por Roma en el año **70**. Si la profecía es cierta, **el Mesías tenía que venir y morir antes del año 70**.\n\n¿Quién, en esa época, cumple lo que dicen Isaías 53 y Daniel 9?",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → T4] · [Leer en contexto]"
  },
  "T4": {
   "codigo": "T4",
   "titulo": "La figura que viene en las nubes",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "T5"
    }
   ],
   "cuerpo": "Daniel vio a \"uno como un **hijo de hombre**, que venía con las nubes del cielo… Y le fue dado dominio, gloria y reino, para que **todos los pueblos, naciones y lenguas le sirvieran**; su dominio es **dominio eterno**\" *(Daniel 7:13-14)*.\n\n¿Un ser humano con dominio eterno, servido por todas las naciones?\n\nAnte el Sanedrín, cuando el sumo sacerdote le preguntó si era el Mesías, Jesús respondió: \"**Yo soy**; y veréis al Hijo del Hombre sentado a la diestra del poder de Dios, y **viniendo en las nubes del cielo**\" *(Marcos 14:62)*. Combinó Daniel 7 con el Salmo 110:1. Por eso lo condenaron por blasfemia.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → T5] · [Leer en contexto]"
  },
  "T5": {
   "codigo": "T5",
   "titulo": "Los primeros cristianos eran judíos",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "T6"
    }
   ],
   "cuerpo": "Pedro, Juan, Santiago, Mateo, Pablo… **todos los apóstoles** eran judíos. También las primeras comunidades de Jerusalén, miles de personas.\n\nPablo era un fariseo brillante que **perseguía** a los seguidores de Jesús. Algo le hizo cambiar por completo. Él dijo que fue **encontrarse con Jesús resucitado**.\n\nPara ellos, creer en Jesús **no era dejar de ser judíos**. Era reconocer que el Dios de Abraham, Isaac y Jacob había cumplido su promesa.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → T6] · [Leer en contexto]"
  },
  "T6": {
   "codigo": "T6",
   "titulo": "La Pascua cumplida",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Investigar a Jesús",
     "destino": "J0"
    }
   ],
   "cuerpo": "Cada año, en Pascua, Israel recuerda el **cordero** cuya sangre protegió al pueblo en Egipto.\n\nJesús murió **precisamente en Pascua**. Y Juan el Bautista, un profeta judío, lo presentó así: \"He aquí **el Cordero de Dios**, que quita el pecado del mundo\" *(Juan 1:29)*.\n\nQuizá el sistema de sacrificios, que terminó con la destrucción del Templo en el año 70, apuntaba a **un último sacrificio** que lo cumpliría todo.\n\nTe invitamos a mirar la evidencia de que ese Mesías **resucitó**.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Investigar a Jesús → J0]"
  },
  "O1": {
   "codigo": "O1",
   "titulo": "Una búsqueda que respetamos",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "O2"
    }
   ],
   "cuerpo": "Tu tradición tiene una sabiduría antigua y profunda: la búsqueda de lo eterno, la compasión, el desapego del egoísmo, la meditación, la conciencia de que **este mundo no lo es todo**.\n\nEn muchas de esas cosas, los cristianos estamos de acuerdo.\n\nY tu tradición se hace una pregunta que también es la nuestra: **¿por qué sufrimos, y cómo podemos ser liberados?**\n\nQueremos compartir contigo la respuesta de Jesús. Es distinta, y quizá te sorprenda.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → O2]"
  },
  "O2": {
   "codigo": "O2",
   "titulo": "Lo último, ¿es impersonal?",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "O3"
    }
   ],
   "cuerpo": "Varias tradiciones orientales piensan que la realidad última es **impersonal**: el Brahman de algunas escuelas hindúes, o la vacuidad y el nirvana budistas. Otras, como la devoción a Krishna o a Shiva, sí adoran a un Dios personal; si es tu caso, esta pantalla te sonará familiar.\n\nPero piensa en lo más valioso que conoces: **amar** y **ser amado**. Si lo último es impersonal, el amor es solo algo pasajero, una ilusión que al final se disuelve.\n\nEl cristianismo dice lo contrario: **lo último es amor**, porque Dios es **personal**. Es más: es Padre, Hijo y Espíritu, una relación eterna de amor. Por eso el amor no es una ilusión: **es lo más real que existe**.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → O3]"
  },
  "O3": {
   "codigo": "O3",
   "titulo": "Escaleras y un Dios que baja",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "O4"
    }
   ],
   "cuerpo": "El karma enseña que cada acción tiene su consecuencia. En muchas escuelas, la liberación se alcanza sobre todo **con el propio esfuerzo**, quizá a lo largo de muchas vidas. (Algunas corrientes, como la devoción a Krishna o el budismo de la Tierra Pura, también hablan de gracia.)\n\nJesús pone la gracia en el centro: Dios no espera a que subas la escalera. **Él baja.** Y paga, en una cruz, lo que tú no puedes pagar.\n\n> \"Por gracia sois salvos por medio de la fe; y esto no de vosotros, pues es **don de Dios**.\" *(Efesios 2:8)*",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → O4]"
  },
  "O4": {
   "codigo": "O4",
   "titulo": "No vino a mostrar un camino. Dijo ser el camino",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "O5"
    }
   ],
   "cuerpo": "Buda no afirmó ser Dios; enseñó un **camino** para liberarse del sufrimiento. Muchos hindúes ven a Jesús como un gran maestro, o como uno de los muchos avatares que descienden \"de era en era\".\n\nEn la Bhagavad Gita, Krishna dice que desciende de era en era \"para proteger a los buenos y **destruir a los malvados**\" (4:7-8).\n\nJesús dijo algo muy distinto: \"el Hijo del Hombre vino a buscar y a **salvar lo que se había perdido**\" *(Lucas 19:10)*. No vino a destruir a los malvados, sino a **morir por ellos**. Y no vino \"de era en era\": vino **una vez**, en un lugar y un tiempo concretos de la historia, y dijo: \"**Yo soy** el camino, y la verdad, y la vida\" *(Juan 14:6)*.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** *Bhagavad Gita* 4:7-8."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → O5] · [📚 Fuente]"
  },
  "O5": {
   "codigo": "O5",
   "titulo": "Un Dios que entra en el sufrimiento",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Investigar a Jesús",
     "destino": "J0"
    }
   ],
   "cuerpo": "Muchas tradiciones orientales buscan liberarse del sufrimiento **saliendo** de él: con el desapego o, en el budismo, con la extinción del deseo.\n\nJesús hizo algo inesperado: **entró** en el sufrimiento. Dios mismo, hecho hombre, cargó con el dolor y el mal del mundo en una cruz. Y al tercer día **resucitó**, mostrando que el sufrimiento y la muerte no tienen la última palabra.\n\nLa promesa cristiana no es que el deseo se apague, sino que **se cumpla**: \"Enjugará Dios toda lágrima de los ojos de ellos; y ya no habrá muerte\" *(Apocalipsis 21:4)*.\n\n¿Ocurrió de verdad? Vamos a investigarlo.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Investigar a Jesús → J0]"
  },
  "K0": {
   "codigo": "K0",
   "titulo": "Compartimos lo más importante",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "K1"
    }
   ],
   "cuerpo": "Crees que Jesús es **Dios hecho hombre**. Que murió en la cruz por nuestros pecados. Que **resucitó** al tercer día. Que Dios es Padre, Hijo y Espíritu Santo.\n\n**Eso es el corazón de la fe cristiana, y lo compartimos contigo.**\n\nEsta página no viene a atacar lo que amas. Viene a proponerte algo sencillo: **mirar juntos lo que dice la Biblia**, que es Palabra de Dios para ti y para nosotros, sobre algunas preguntas que quizá nunca te hicieron.\n\nNo te pedimos que nos creas. Te pedimos que **lo compruebes**.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → K1]"
  },
  "K1": {
   "codigo": "K1",
   "titulo": "Una pregunta sincera",
   "tipo": "selector privado (\"tu respuesta no se guarda ni se envía\")",
   "botones": [],
   "cuerpo": "> **Si murieras hoy, ¿sabes con seguridad que estarías con Dios?**",
   "opciones": [
    {
     "etiqueta": "**\"Sí, estoy seguro.\"**",
     "destino": null,
     "respuesta": "¡Qué bien! Mira si tu seguridad se apoya en lo mismo que dice la Biblia."
    },
    {
     "etiqueta": "**\"Espero que sí, si he hecho suficiente.\"**",
     "destino": null,
     "respuesta": "Es la respuesta más común. Pero ¿cuánto es 'suficiente'? ¿Quién lo sabe? Vamos a ver qué dice Dios."
    },
    {
     "etiqueta": "**\"No lo sé. Nadie puede saberlo.\"**",
     "destino": null,
     "respuesta": "Muchos lo piensan. Pero la Biblia dice algo sorprendente sobre esto. Te lo mostramos."
    },
    {
     "etiqueta": "**\"Me da miedo pensarlo.\"**",
     "destino": null,
     "respuesta": "Gracias por tu sinceridad. Dios no quiere que vivas con ese miedo. Sigue leyendo."
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 4 opciones → respuesta → K2"
  },
  "K2": {
   "codigo": "K2",
   "titulo": "Las reglas del juego",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Empezar",
     "destino": "K3"
    }
   ],
   "cuerpo": "A partir de aquí, cada idea va acompañada de **un versículo completo** de la Biblia y un botón **\"Leer en contexto\"** que te lleva al capítulo entero.\n\n¿Por qué? Porque no queremos que creas lo que **nosotros** decimos. Queremos que veas lo que dice **Dios**.\n\nHay un ejemplo en la Biblia. Cuando el apóstol Pablo predicó en la ciudad de Berea, los que lo escuchaban **no se lo creyeron sin más**: \"recibieron la palabra con toda solicitud, **escudriñando cada día las Escrituras para ver si estas cosas eran así**\" *(Hechos 17:11)*. Y la Biblia los llama \"**más nobles**\" por hacerlo.\n\n**Hazlo con tu propia Biblia católica.** Casi todos los textos que verás son del Nuevo Testamento, que tiene los mismos libros en la tuya y en la nuestra.\n\n**Sé como los de Berea.** Incluso con esta página.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Empezar → K3]"
  },
  "K3": {
   "codigo": "K3",
   "titulo": "Un regalo no se gana",
   "tipo": "selector",
   "botones": [],
   "cuerpo": "Seamos justos: la Iglesia católica **también** enseña que todo empieza por la gracia, y que nadie puede merecer el primer perdón. La diferencia está en lo que viene **después**: si nuestros méritos, con la ayuda de Dios, cuentan para obtener la vida eterna.\n\nLee despacio:\n\n> \"Porque por gracia sois salvos por medio de la fe; y esto no de vosotros, pues es **don de Dios**; **no por obras**, para que nadie se gloríe.\" *(Efesios 2:8-9)*\n\n> \"Al que obra, no se le cuenta el salario como gracia, sino como deuda; mas **al que no obra, sino cree**… su fe le es contada por justicia.\" *(Romanos 4:4-5)*\n\n**Según estos textos, ¿qué parte de tu salvación pones tú?**",
   "opciones": [
    {
     "etiqueta": "**Ninguna: es un regalo**",
     "destino": null,
     "respuesta": "Eso significa **gracia**: regalo inmerecido. No se paga. Se recibe, y se vive agradecido."
    },
    {
     "etiqueta": "**Una parte: mis obras también cuentan**",
     "destino": null,
     "respuesta": "Importan mucho, pero mira el orden. Pablo dice 'no por obras' y, en el versículo siguiente, que fuimos creados 'para buenas obras' (Efesios 2:10). Son el **fruto**, no la **raíz**."
    },
    {
     "etiqueta": "**No lo tengo claro**",
     "destino": null,
     "respuesta": "Es normal: son siglos de debate. Prueba con esta pregunta: si una parte dependiera de ti, ¿cómo sabrías que ya es suficiente?"
    }
   ],
   "comun": "",
   "desplegables": [
    {
     "titulo": "\"Entonces, ¿las buenas obras no importan?\"",
     "cuerpo": "¡Claro que importan! No hacemos el bien **para** que Dios nos salve, sino **porque** ya nos salvó. Como un hijo que ayuda en casa porque es hijo, no para que lo adopten."
    },
    {
     "titulo": "\"Pero Santiago dice: no solamente por la fe\"",
     "cuerpo": "Es el texto más fuerte en contra, y hay que tomarlo en serio: \"el hombre es justificado por las obras, y no solamente por la fe\" *(Santiago 2:24)*. ¿Contradice a Pablo? Mira a quién le habla cada uno. Pablo, a quien cree que puede **ganarse** a Dios. Santiago, a quien **dice** que cree y no ayuda al hermano que pasa hambre *(Santiago 2:14-17)*. Por eso añade: \"yo te mostraré mi fe **por mis obras**\" *(Santiago 2:18)*. Las obras no compran la salvación: muestran que la fe está **viva**."
    }
   ],
   "fuentes": [
    "**Fuentes:** [Catecismo de la Iglesia Católica](https://www.vatican.va/archive/catechism_sp/p3s1c3a2_sp.html), n. 1996 (la justificación es obra de la gracia), 2008 y 2010 (el mérito). Católicos y luteranos firmaron en 1999 una [declaración conjunta](https://www.ewtn.com/catholicism/library/joint-declaration-on-the-doctrine-of-justification-28863) sobre este tema."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 3 opciones → respuesta → K4 · [Leer en contexto] en cada versículo · [📚 Fuentes]"
  },
  "K4": {
   "codigo": "K4",
   "titulo": "Pagado del todo",
   "tipo": "selector",
   "botones": [],
   "cuerpo": "En la cruz, antes de morir, Jesús dijo una sola palabra en griego: ***tetélestai***, \"**Consumado es**\" *(Juan 19:30)*. Significa **terminado, cumplido del todo**.\n\nLa carta a los Hebreos insiste en que ese sacrificio fue **único y suficiente**:\n\n> \"Con **una sola ofrenda** hizo **perfectos para siempre** a los santificados.\" *(Hebreos 10:14)*\n\nPor eso Pablo pudo escribir: \"**Ninguna condenación hay** para los que están en Cristo Jesús\" *(Romanos 8:1)*.\n\n**Si la deuda quedó pagada del todo, ¿qué te queda por pagar?**",
   "opciones": [
    {
     "etiqueta": "**Nada**",
     "destino": null,
     "respuesta": "Entonces puedes descansar. No porque el pecado dé igual, sino porque Él ya cargó con todo."
    },
    {
     "etiqueta": "**Mi parte: penitencias, sacrificios**",
     "destino": null,
     "respuesta": "Querer reparar el daño es bueno: Zaqueo devolvió lo que había robado (Lucas 19:8). Pero eso se lo debes a las personas. Ante Dios, 'donde hay remisión de estos, **no hay más ofrenda por el pecado**' (Hebreos 10:18)."
    },
    {
     "etiqueta": "**No me atrevo a decir que nada**",
     "destino": null,
     "respuesta": "Te entendemos: parece demasiado bueno. Quizá por eso Hebreos lo repite tantas veces: **una vez para siempre**."
    }
   ],
   "comun": "",
   "desplegables": [
    {
     "titulo": "\"La misa no es otro sacrificio: es el mismo, hecho presente\"",
     "cuerpo": "Es lo que enseña el Catecismo, y hay que decirlo bien: no afirma que Cristo muera otra vez. Nuestra pregunta es otra. Hebreos compara al sacerdote que ofrece \"muchas veces\" con Cristo, que ofreció \"una vez para siempre un solo sacrificio por los pecados\" y \"**se ha sentado**\" *(Hebreos 10:11-12)*. Se sienta quien ha terminado. Y Jesús nos pidió: \"haced esto **en memoria** de mí\" *(Lucas 22:19)*."
    },
    {
     "titulo": "\"¿Y el purgatorio?\"",
     "cuerpo": "El Catecismo no lo presenta como una segunda oportunidad, sino como la purificación de quien ya está salvado. Suele apoyarse en \"será salvo, aunque así como por fuego\" *(1 Corintios 3:15)*. Pero ahí el fuego prueba \"**la obra** de cada uno\" *(1 Corintios 3:13)*; no habla de pagar pecados. El otro texto, 2 Macabeos 12, está en un libro que las Biblias evangélicas no incluyen. Al ladrón de la cruz, Jesús le dijo: \"**hoy** estarás conmigo en el paraíso\" *(Lucas 23:43)*."
    }
   ],
   "fuentes": [
    "**Fuentes:** Catecismo de la Iglesia Católica, [n. 1366-1367](https://www.vatican.va/archive/catechism_sp/p2s2c1a3_sp.html) (la misa) y [n. 1030-1032](https://www.vatican.va/archive/catechism_sp/p123a12_sp.html) (el purgatorio)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 3 opciones → respuesta → K5 · [Leer en contexto] · [📚 Fuentes]"
  },
  "K5": {
   "codigo": "K5",
   "titulo": "La puerta está abierta",
   "tipo": "selector privado (\"tu respuesta no se guarda ni se envía\")",
   "botones": [],
   "cuerpo": "> \"Hay **un solo Dios**, y **un solo mediador** entre Dios y los hombres, **Jesucristo hombre**.\" *(1 Timoteo 2:5)*\n\nJesús no es un juez lejano al que hay que acercarse a través de otros. Él mismo te invita:\n\n> \"Acerquémonos, pues, **confiadamente** al trono de la gracia, para alcanzar misericordia y hallar gracia para el oportuno socorro.\" *(Hebreos 4:16)*\n\nEl que dio la vida por ti **es quien más desea escucharte**.\n\n**Cuando algo te duele de verdad, ¿a quién le hablas primero?**",
   "opciones": [
    {
     "etiqueta": "**A Jesús**",
     "destino": null,
     "respuesta": "Qué bien. Sigue haciéndolo, con tus palabras y sin miedo."
    },
    {
     "etiqueta": "**A la Virgen o a un santo**",
     "destino": null,
     "respuesta": "Seguro que lo haces con cariño y confianza. Prueba algo sencillo esta noche: cuéntale eso mismo **a Jesús**. Él te dijo 'venid a mí' (Mateo 11:28)."
    },
    {
     "etiqueta": "**A un sacerdote o a alguien de confianza**",
     "destino": null,
     "respuesta": "Hablar con alguien ayuda, y es bueno. Pero para hablar con Dios no tienes que esperar a nadie: puedes hacerlo ahora mismo."
    },
    {
     "etiqueta": "**A nadie: me lo guardo**",
     "destino": null,
     "respuesta": "Gracias por decirlo. No tienes que cargar solo. Jesús ya conoce lo que callas, y puedes contárselo aunque no encuentres las palabras."
    }
   ],
   "comun": "",
   "desplegables": [
    {
     "titulo": "\"Pero yo solo le pido a la Virgen o a un santo que interceda, como le pido a un amigo que rece por mí.\"",
     "cuerpo": "Es una distinción que vale la pena tomar en serio, y el Catecismo insiste en que María no le hace sombra a Cristo. Pedir a otros **creyentes vivos** que oren por nosotros es bíblico: \"orad unos por otros\" *(Santiago 5:16)*. Pero en la Biblia **no hay ningún ejemplo ni ninguna instrucción** de orar a un creyente que ya murió. ¿Por qué ir a otro, si **Jesús mismo** te abre la puerta?"
    },
    {
     "titulo": "\"En el Apocalipsis, los del cielo presentan nuestras oraciones\"",
     "cuerpo": "Es un buen argumento. Unos ancianos tienen copas de incienso, \"que son las oraciones de los santos\" *(Apocalipsis 5:8)*. Muestra que el cielo no es ajeno a lo que pedimos. Pero el texto no dice que esas oraciones fueran dirigidas **a los ancianos**: se presentan delante **del Cordero**, que es Jesús."
    },
    {
     "titulo": "\"¿Y la confesión con un sacerdote?\"",
     "cuerpo": "Se apoya en un texto serio: \"A quienes remitiereis los pecados, les son remitidos\" *(Juan 20:23)*. ¿Cómo lo pusieron en práctica los apóstoles? En el libro de los Hechos los vemos **anunciar** que \"todos los que en él creyeren, recibirán perdón de pecados por su nombre\" *(Hechos 10:43)*. Y en la primera carta de Juan leemos: \"Si confesamos nuestros pecados, **él** es fiel y justo para perdonar\" *(1 Juan 1:9)*. Contarle tu carga a un creyente maduro es bueno *(Santiago 5:16)*. Quien perdona es Dios."
    }
   ],
   "fuentes": [
    "**Fuentes:** Catecismo de la Iglesia Católica, [n. 970](https://www.vatican.va/archive/catechism_sp/p123a9p6_sp.html) (María y la única mediación de Cristo) y [n. 1441 y 1461](https://www.vatican.va/archive/catechism_sp/p2s2c2a4_sp.html) (la confesión)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 4 opciones → respuesta → K6 · [Leer en contexto] · [📚 Fuentes]"
  },
  "K6": {
   "codigo": "K6",
   "titulo": "Lo que María nos pide",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "K7"
    }
   ],
   "cuerpo": "Los cristianos evangélicos también **honran a María**. Fue elegida por Dios, creyó cuando nadie habría creído y estuvo al pie de la cruz. Ella misma dijo: \"Me dirán **bienaventurada** todas las generaciones\" *(Lucas 1:48)*. Y es verdad.\n\nPero fíjate en lo que María dice y hace en los evangelios:\n- Llama a Dios \"**mi Salvador**\" *(Lucas 1:47)*: ella también necesitaba ser salvada.\n- Sus últimas palabras en los evangelios son: \"**Haced todo lo que os dijere**\", señalando a Jesús *(Juan 2:5)*.\n\nY cuando una mujer quiso alabar a la madre de Jesús, él respondió: \"**Antes** bienaventurados los que oyen la palabra de Dios, y la guardan\" *(Lucas 11:27-28)*.\n\nLa mejor manera de honrar a María es **hacer lo que ella pidió**: mirar a su Hijo.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → K7] · [Leer en contexto]"
  },
  "K7": {
   "codigo": "K7",
   "titulo": "¿Quiénes son los santos?",
   "tipo": "texto y desplegable",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "K8"
    }
   ],
   "cuerpo": "En la Biblia, \"santos\" no es un título reservado a unos pocos canonizados. Es el nombre de **todos los creyentes**. Pablo escribe \"a todos los que estáis en Roma, amados de Dios, **llamados a ser santos**\" *(Romanos 1:7)*, y a la iglesia de Corinto, con todos sus problemas, la llama \"**santificados en Cristo Jesús**\" *(1 Corintios 1:2)*.\n\nSi crees en Cristo, **tú también eres santo**: apartado para Dios, no por tus méritos, sino por los de Jesús.\n\nY los mejores creyentes de la Biblia **rechazaron** cualquier honor religioso:\n- Cuando Cornelio se postró ante Pedro, este lo levantó: \"Levántate, pues **yo mismo también soy hombre**\" *(Hechos 10:25-26)*.\n- Cuando Juan se postró ante un ángel, el ángel le dijo: \"Mira, **no lo hagas**; yo soy consiervo tuyo… **Adora a Dios**\" *(Apocalipsis 19:10)*.",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "\"Nosotros no adoramos a los santos: los veneramos.\"",
     "cuerpo": "Es cierto que la doctrina católica distingue entre adorar y venerar, y queremos ser justos con eso. Pero fíjate: Pedro y el ángel no rechazaron una \"adoración\" en sentido estricto. Rechazaron **un gesto de honor religioso** hacia ellos. Si ellos no lo aceptaron, quizá valga la pena preguntarse si **ellos** lo querrían hoy."
    }
   ],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → K8] · [Leer en contexto]"
  },
  "K8": {
   "codigo": "K8",
   "titulo": "¿Con qué medimos todo?",
   "tipo": "selector",
   "botones": [],
   "cuerpo": "> \"Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia, a fin de que el hombre de Dios sea perfecto, **enteramente preparado** para toda buena obra.\" *(2 Timoteo 3:16-17)*\n\nLa Biblia es la **única** fuente que todos los cristianos reconocemos como Palabra de Dios. Por eso es la brújula para medir cualquier enseñanza, también la nuestra.\n\n**Si una enseñanza y la Biblia no coincidieran, ¿quién debería tener la última palabra?**",
   "opciones": [
    {
     "etiqueta": "**La Biblia**",
     "destino": null,
     "respuesta": "Entonces ya tienes una brújula. Úsala con todo, también con esta página."
    },
    {
     "etiqueta": "**La Iglesia**",
     "destino": null,
     "respuesta": "Tiene su lógica: confiar en quien ha estudiado más. Pero los de Berea comprobaron en las Escrituras incluso lo que decía **un apóstol**, y la Biblia los elogia por ello (Hechos 17:11)."
    },
    {
     "etiqueta": "**Nunca deberían chocar**",
     "destino": null,
     "respuesta": "Ojalá sea siempre así. La pregunta es qué harías el día en que te pareciera que sí."
    }
   ],
   "comun": "",
   "desplegables": [
    {
     "titulo": "\"Pero la Biblia hay que leerla con la Tradición de la Iglesia.\"",
     "cuerpo": "Es lo que enseña el Catecismo, y Pablo pidió retener lo aprendido \"sea por palabra, o por carta nuestra\" *(2 Tesalonicenses 2:15)*. Lo que los apóstoles enseñaron de viva voz tenía toda la autoridad. ¿Cómo sabemos hoy qué enseñaron? Lo seguro es lo que dejaron **escrito**. Y Jesús puso un límite: cuando una tradición religiosa contradecía la Palabra de Dios, la corrigió. \"Invalidando la palabra de Dios **con vuestra tradición**\" *(Marcos 7:13)*. La pregunta no es si hay tradición, sino **quién tiene la última palabra**."
    },
    {
     "titulo": "\"Pero la Iglesia nos dio la Biblia\"",
     "cuerpo": "Les debemos mucho a los cristianos que copiaron, guardaron y reunieron estos libros. Pero **reconocer** no es lo mismo que **crear**. En el propio Nuevo Testamento, las cartas de Pablo ya aparecen junto a \"las otras Escrituras\" *(2 Pedro 3:16)*, siglos antes de que un concilio hiciera la lista. Quien reconoce la voz de un amigo no le da la voz."
    },
    {
     "titulo": "Las imágenes",
     "cuerpo": "\"No te harás imagen, ni ninguna semejanza de lo que esté arriba en el cielo… **No te inclinarás a ellas, ni las honrarás**.\" *(Éxodo 20:4-5)*\nTe dejamos el texto. Léelo en contexto y saca tus propias conclusiones."
    }
   ],
   "fuentes": [
    "**Fuentes:** Catecismo de la Iglesia Católica, [n. 82](https://www.vatican.va/archive/catechism_sp/p1s1c2a2_sp.html) (Escritura y Tradición) y [n. 120](https://www.vatican.va/archive/catechism_sp/p1s1c2a3_sp.html) (la lista de los libros)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 3 opciones → respuesta → K8b · [Leer en contexto] · [📚 Fuentes]"
  },
  "K8b": {
   "codigo": "K8b",
   "titulo": "\"Pero mi Iglesia la fundó Cristo\"",
   "tipo": "texto y desplegables",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "K9"
    },
    {
     "etiqueta": "¿Por qué hay tantas iglesias?",
     "destino": "leer N1"
    }
   ],
   "cuerpo": "Quizá llevas un rato pensándolo: la tuya viene de los apóstoles, y las evangélicas llegaron muchos siglos después. Es una objeción seria. Esto es lo que podemos decirte:\n\n- Cristo prometió edificar **su** iglesia, y que nada la vencería *(Mateo 16:18)*. Lo creemos.\n- Les debemos mucho a los cristianos de todos esos siglos. También son **nuestra** historia.\n- Los primeros reformadores no querían inventar otra fe, sino **volver a lo escrito**.\n\nEn el Nuevo Testamento, la iglesia es **la gente** que pertenece a Cristo: \"él es la cabeza del cuerpo que es la iglesia\" *(Colosenses 1:18)*.\n\nPor eso la primera pregunta no es qué institución es más antigua. Es esta: **¿estás tú unido a Él?**",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "\"Tú eres Pedro, y sobre esta roca…\"",
     "cuerpo": "Es el texto principal a favor del papado, y Pedro tuvo de verdad un papel especial. La duda es qué es \"esta roca\": ¿Pedro, o lo que acaba de confesar, \"Tú eres el Cristo\"? San Agustín lo explicó de las dos maneras y dejó elegir al lector. En la primera carta de Pedro, la piedra viva es **Cristo** *(1 Pedro 2:4-6)*, y Pedro se presenta como \"anciano también con ellos\" *(1 Pedro 5:1)*. Pablo lo resume: \"nadie puede poner otro fundamento que el que está puesto, el cual es **Jesucristo**\" *(1 Corintios 3:11)*."
    },
    {
     "titulo": "\"¿Y la eucaristía? Jesús dijo: esto es mi cuerpo\"",
     "cuerpo": "Los católicos creen que Cristo está ahí de forma real, y no todos los protestantes piensan igual: los luteranos también creen en una presencia real. Es un tema para tratar con respeto. Fíjate en cómo habla Jesús en Juan 6: \"el que a mí **viene**, nunca tendrá hambre; y el que en mí **cree**, no tendrá sed jamás\" *(Juan 6:35)*. Y al final: \"las palabras que yo os he hablado son espíritu y son vida\" *(Juan 6:63)*. Muchos entendemos que alimentarse de Él es, ante todo, **creer en Él**."
    }
   ],
   "fuentes": [
    "**Fuentes:** Catecismo de la Iglesia Católica, [n. 881-882](https://www.vatican.va/archive/catechism_sp/p123a9p4_sp.html) (Pedro y el papa) y [n. 1374](https://www.vatican.va/archive/catechism_sp/p2s2c1a3_sp.html) (la presencia de Cristo). Agustín de Hipona, *Retractaciones* I, 21 (I, 20 en algunas ediciones)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → K9] · [¿Por qué hay tantas iglesias? → leer N1] · [Leer en contexto] · [📚 Fuentes]"
  },
  "K9": {
   "codigo": "K9",
   "titulo": "Dios quiere que lo sepas",
   "tipo": "texto y desplegable",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "K9b"
    }
   ],
   "cuerpo": "¿Recuerdas la pregunta del principio? Mira lo que escribió el apóstol Juan:\n\n> \"Estas cosas os he escrito a vosotros que creéis en el nombre del Hijo de Dios, **para que sepáis que tenéis vida eterna**.\" *(1 Juan 5:13)*\n\nNo \"para que **esperéis**\". **Para que sepáis.**\n\nY Jesús: \"El que oye mi palabra, y cree al que me envió, **tiene** vida eterna\" *(Juan 5:24)*. No dice \"tendrá\": dice \"**tiene**\".\n\nNo es orgullo estar seguro, porque **la seguridad no está en ti, sino en Él**.\n\n**Puedes cambiar el miedo por descanso.** \"Venid a mí todos los que estáis trabajados y cargados, y yo os haré **descansar**\" *(Mateo 11:28)*.",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "\"¿No es presunción? La Biblia habla de temor y temblor\"",
     "cuerpo": "El Catecismo dice que no podemos deducir de nuestros sentimientos ni de nuestras obras que estamos salvados. **Estamos de acuerdo**: la seguridad no sale de ahí, sino de la promesa de Jesús. Pablo escribió \"ocupaos en vuestra salvación con temor y temblor\", y siguió: \"porque **Dios** es el que en vosotros produce así el querer como el hacer\" *(Filipenses 2:12-13)*. Es tomarse en serio lo que Dios hace en ti, no vivir con miedo a perderlo."
    }
   ],
   "fuentes": [
    "**Fuente:** [Catecismo de la Iglesia Católica](https://www.vatican.va/archive/catechism_sp/p3s1c3a2_sp.html), n. 2005."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → K9b] · [Leer en contexto] · [📚 Fuente]"
  },
  "K9b": {
   "codigo": "K9b",
   "titulo": "No es traicionar a los tuyos",
   "tipo": "selector privado (\"tu respuesta no se guarda ni se envía\")",
   "botones": [],
   "cuerpo": "Quizá la fe te la enseñó tu madre o tu abuela. Y al leer esto puede doler, como si les dieras la espalda.\n\nNo es así. Si ellas te enseñaron a amar a Jesús, **acercarte más a Él es honrar lo mejor que te dieron**.\n\nLa Biblia pide: \"Honra a tu padre y a tu madre\" *(Efesios 6:2)*. Y Jesús, en plena cruz, se ocupó de que alguien cuidara de la suya *(Juan 19:26-27)*.\n\n**¿Qué es lo que más te frena?**",
   "opciones": [
    {
     "etiqueta": "**Mi familia: no quiero hacerles daño**",
     "destino": null,
     "respuesta": "No tienes que discutir con nadie ni romper nada. Quiérelos más que antes, y que noten tu paz antes que tus argumentos. Jesús pide el primer lugar (Mateo 10:37), y quien se lo da aprende a amar mejor a los suyos."
    },
    {
     "etiqueta": "**Mi bautismo, mi comunión, mi historia**",
     "destino": null,
     "respuesta": "Nadie te pide borrarla. La pregunta es solo si hoy, ya adulto, **confías tú** en Jesús, y no solo quienes te llevaron de la mano."
    },
    {
     "etiqueta": "**No quiero cambiar de iglesia**",
     "destino": null,
     "respuesta": "No tienes que decidir eso hoy. Empieza por lo primero: hablar con Jesús y leer su Palabra. Después, deja que lo que leas te guíe."
    },
    {
     "etiqueta": "**Nada: quiero seguir**",
     "destino": null,
     "respuesta": "Entonces, adelante."
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 4 opciones → respuesta → K10"
  },
  "K10": {
   "codigo": "K10",
   "titulo": "Volvamos a lo esencial",
   "tipo": "selector",
   "botones": [
    {
     "etiqueta": "Sí, ya lo creo: ir a \"Dios hecho hombre\"",
     "destino": "J5"
    },
    {
     "etiqueta": "Quiero repasar las pruebas igualmente",
     "destino": "J0"
    }
   ],
   "cuerpo": "Tú ya crees que Jesús es Dios y que resucitó. No necesitas que te convenzamos de eso.\n\nLo que te proponemos ahora es mirar **la cruz** con ojos nuevos: no como un sacrificio que hay que completar con nuestros esfuerzos, sino como **un regalo terminado**. Y mirar a Dios no como alguien a quien hay que acercarse con miedo, sino como el **Padre que corre** a abrazarte.\n\n**¿Por dónde quieres seguir?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Sí, ya lo creo: ir a \"Dios hecho hombre\" → J5] · [Quiero repasar las pruebas igualmente → J0]"
  },
  "V0": {
   "codigo": "V0",
   "titulo": "Nadie hace una promesa porque sí",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "V1"
    },
    {
     "etiqueta": "También creo en los orishas: ir a esa ruta",
     "destino": "Y0"
    }
   ],
   "cuerpo": "Detrás de una promesa casi siempre hay **amor**. Un hijo enfermo. Una madre en el hospital. Un viaje peligroso. Un problema sin salida.\n\nRezaste porque alguien te importaba. Y porque creíste que **alguien más grande que tú podía escucharte**.\n\nEn eso estamos de acuerdo contigo.\n\nNo venimos a burlarnos de tu fe ni de lo que te enseñaron en casa. Y da igual si te consideras católico o si hace años que no entras en una iglesia.\n\nSolo te proponemos una pregunta, con la Biblia abierta: **¿quién es el que escucha?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → V1] · [También creo en los orishas: ir a esa ruta → Y0]"
  },
  "V1": {
   "codigo": "V1",
   "titulo": "Cuéntanos a quién acudes",
   "tipo": "selector (se guarda para V2)",
   "botones": [],
   "cuerpo": "Cuando tienes un problema de verdad, ¿a quién le rezas más?",
   "opciones": [
    {
     "etiqueta": "**A San Lázaro**",
     "destino": null,
     "respuesta": null
    },
    {
     "etiqueta": "**A la Virgen**: la Caridad del Cobre, Guadalupe u otra",
     "destino": null,
     "respuesta": null
    },
    {
     "etiqueta": "**A otro santo**: San Judas, Santa Bárbara, San Antonio…",
     "destino": null,
     "respuesta": null
    },
    {
     "etiqueta": "**A varios**, según lo que necesite",
     "destino": null,
     "respuesta": null
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 4 opciones → V2"
  },
  "V2a": {
   "codigo": "V2a",
   "titulo": "Los dos Lázaros",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "V3"
    }
   ],
   "cuerpo": "En la Biblia hay **dos** hombres con ese nombre:\n- **El mendigo** lleno de llagas, al que se acercaban los perros. Es el personaje de una **historia que contó Jesús** *(Lucas 16:19-31)*. A él se parece la imagen que conoces.\n- **El amigo de Jesús**, que enfermó y **murió** *(Juan 11:1-44)*.\n\nFíjate en el segundo. Llevaba cuatro días en la tumba. Ya no podía ayudar a nadie, ni a sí mismo.\n\nEntonces Jesús lloró por él y lo llamó: \"**¡Lázaro, ven fuera!**\" *(Juan 11:43)*. Y salió vivo.\n\nLázaro no hizo el milagro. **Lo recibió.** ¿Y si el que puede ayudarte es **el que lo llamó por su nombre**?\n\n> \"Yo soy la resurrección y la vida; el que cree en mí, aunque esté muerto, vivirá.\" *(Juan 11:25)*",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "¿Y cuál de los dos es San Lázaro?",
     "cuerpo": "La Iglesia católica recuerda como santo al amigo de Jesús, Lázaro de Betania. En la devoción popular, su nombre se unió a la imagen del mendigo de la parábola, con sus muletas y sus perros. En Cuba, además, muchos lo identifican con el orisha Babalú Ayé."
    }
   ],
   "fuentes": [
    "**Fuentes:** Lucas 16:19-31; Juan 11:1-44. Vatican News, santoral del 29 de julio. \"Devoción por San Lázaro en Cuba\", Wikipedia en español."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → V3]"
  },
  "V2b": {
   "codigo": "V2b",
   "titulo": "Muchos nombres, una sola madre",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "V3"
    }
   ],
   "cuerpo": "La Caridad del Cobre, Guadalupe, Regla, Fátima… Para la Iglesia católica no son mujeres distintas. Son **nombres de una sola**: María, la madre de Jesús.\n\nDios la eligió, y ella dijo que sí. Merece todo nuestro respeto.\n\nEntonces, ¿qué hacía **ella** cuando alguien tenía un problema?\n\nEn una boda en Caná se acabó el vino. María no hizo el milagro. Fue a contárselo a Jesús, y luego dijo a los sirvientes:\n\n> \"Haced todo lo que os dijere.\" *(Juan 2:5)*\n\nSon sus últimas palabras en los evangelios. Y Jesús convirtió el agua en vino.\n\nUna buena madre no se queda con tu mirada: la lleva hacia su Hijo. **¿Y si hoy le hicieras caso?**",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "\"La Virgen es madre, y una madre entiende mejor.\"",
     "cuerpo": "Es muy humano sentirlo, sobre todo si tu madre fue tu refugio. Pero Dios también habla así de sí mismo: \"Como aquel a quien consuela su madre, así os consolaré yo a vosotros\" *(Isaías 66:13)*. La ternura que buscas en ella **nació en Él**."
    }
   ],
   "fuentes": [
    "**Fuentes:** Juan 2:1-11. \"Virgen de la Caridad del Cobre\" y \"Nuestra Señora de Guadalupe\", Wikipedia en español."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → V3]"
  },
  "V2c": {
   "codigo": "V2c",
   "titulo": "¿Y ellos a quién acudían?",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "V3"
    }
   ],
   "cuerpo": "Algunos de los santos más queridos caminaron con Jesús. **Judas Tadeo**, al que se le piden las causas difíciles, fue uno de los doce apóstoles. De otros, como santa Bárbara, casi todo lo que sabemos viene de la tradición.\n\n¿Qué hacía Judas Tadeo cuando no entendía algo? **Se lo preguntaba a Jesús** *(Juan 14:22)*. Y Jesús le habló de quien lo ama: mi Padre y yo \"**vendremos a él, y haremos morada con él**\" *(Juan 14:23)*. No una visita: **una casa**.\n\nCuando Pedro curó a un hombre que no podía andar, la gente lo miró asombrada. Pedro protestó:\n\n> \"¿Por qué ponéis los ojos en nosotros, como si por nuestro poder o piedad hubiésemos hecho andar a este?\" *(Hechos 3:12)*\n\nEllos no querían quedarse con las miradas. **Señalaban a Jesús.**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuentes:** Lucas 6:16; Juan 14:22-23; Hechos 3:1-16. \"Judas Tadeo\" y \"Bárbara de Nicomedia\", Wikipedia en español."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → V3]"
  },
  "V2d": {
   "codigo": "V2d",
   "titulo": "Uno para cada problema",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "V3"
    }
   ],
   "cuerpo": "San Judas para lo imposible. San Antonio para lo perdido. San Lázaro para la salud. La Virgen para los hijos.\n\nSe entiende. Cuando algo duele de verdad, uno toca **todas las puertas**.\n\nPero puede ser agotador: ¿a quién le toca esto? ¿Le recé bien? ¿Y si era otro?\n\nImagina que hubiera **uno solo** que pudiera con todo, que ya te conociera y que nunca te dijera \"eso no es lo mío\".\n\n> \"Sean conocidas vuestras peticiones delante de Dios en toda oración y ruego.\" *(Filipenses 4:6)*\n\n> \"Echando toda vuestra ansiedad sobre él, porque **él tiene cuidado de vosotros**.\" *(1 Pedro 5:7)*\n\nToda tu ansiedad. No solo una parte. **¿Y si bastara con una puerta?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → V3]"
  },
  "V3": {
   "codigo": "V3",
   "titulo": "Una pregunta solo para ti",
   "tipo": "selector privado (\"tu respuesta no se guarda ni se envía\")",
   "botones": [],
   "cuerpo": "Piensa en lo que has pedido o prometido.\n\n> **¿Qué sientes cuando lo recuerdas?**",
   "opciones": [
    {
     "etiqueta": "**Gratitud: me ayudó.**",
     "destino": null,
     "respuesta": "Qué bueno que seas agradecido: mucha gente recibe y se olvida. Vamos a ver de dónde viene lo bueno que nos pasa."
    },
    {
     "etiqueta": "**Peso: me da miedo no cumplir.**",
     "destino": null,
     "respuesta": "Gracias por decirlo. Muchos cargan con eso en silencio. Quien te ama no quiere que vivas con ese miedo. Sigue: hay una pantalla pensada para ti."
    },
    {
     "etiqueta": "**Dolor: pedí, y no pasó.**",
     "destino": null,
     "respuesta": "Lo sentimos mucho. No fue porque rezaras mal ni porque prometieras poco. Jesús también lloró ante la tumba de un amigo. No tenemos todas las respuestas, pero no estás solo."
    },
    {
     "etiqueta": "**Costumbre: en mi casa siempre se hizo.**",
     "destino": null,
     "respuesta": "Es bonito tener algo que une a la familia. Hoy puedes hacerte la pregunta por ti mismo: ¿a quién le hablo cuando rezo?"
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 4 opciones → respuesta → V4a"
  },
  "V4a": {
   "codigo": "V4a",
   "titulo": "A las tres de la mañana",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "Una niña tiene fiebre y llama a su padre a las tres de la mañana. Él se levanta corriendo.\n\n¿Te lo imaginas diciéndole: \"Te ayudo, pero **qué me das a cambio**\"?\n\nUna promesa nace del amor. Pero a veces, sin querer, se parece a un trato: \"si tú me das esto, yo te doy aquello\".\n\nJesús comparó a Dios con un buen padre: \"¿**cuánto más** vuestro Padre que está en los cielos dará buenas cosas a los que le pidan?\" *(Mateo 7:11)*. A los que le **pidan**. No a los que le paguen.\n\n> **¿De acuerdo en que quien te ama de verdad no te cobra por ayudarte?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → V4b"
  },
  "V4b": {
   "codigo": "V4b",
   "titulo": "Si el dueño de la casa te invita",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "Muchos acuden a un santo porque sienten que Dios está lejos, o muy ocupado, o que ellos no son dignos de hablarle.\n\nEs humildad, y la respetamos. Pero mira a quién recibía Jesús: a leprosos, a madres desesperadas, a gente de mala fama. **No había que ser importante ni digno para acercarse.**\n\nY a todos les dijo: \"**Venid a mí** todos los que estáis trabajados y cargados, y yo os haré descansar\" *(Mateo 11:28)*.\n\n> **¿De acuerdo en que, si Jesús mismo te invita, puedes hablarle directamente?**",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "\"Yo solo le pido al santo que interceda por mí.\"",
     "cuerpo": "Es una distinción justa: no es lo mismo pedir a alguien que rece por ti que adorarlo. Pero la Biblia dice que hay \"**un solo mediador** entre Dios y los hombres, Jesucristo hombre\" *(1 Timoteo 2:5)*, y no muestra a nadie rezándole a un creyente que ya murió. Si la puerta principal está abierta, **¿por qué buscar otra?**"
    }
   ],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → V4c"
  },
  "V4c": {
   "codigo": "V4c",
   "titulo": "Diez se curaron. Uno volvió",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "Diez leprosos le gritaron a Jesús desde lejos, pidiendo compasión. Los diez quedaron sanos. **Solo uno volvió** a darle las gracias.\n\nJesús preguntó: \"¿No son diez los que fueron limpiados? Y los nueve, **¿dónde están?**\" *(Lucas 17:17)*.\n\nNo les quitó la salud a los otros nueve. Pero el que volvió encontró algo más grande que la curación: **lo encontró a Él**.\n\nLa Biblia dice que \"toda buena dádiva y todo don perfecto **desciende de lo alto**\", del Padre *(Santiago 1:17)*.\n\n> **¿De acuerdo en que lo bueno que has recibido viene, al final, de Dios?**",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "\"Pero a mí el santo me cumplió. Yo lo viví.\"",
     "cuerpo": "No negamos lo que viviste, ni podemos explicar cada caso. Nos alegramos contigo. Solo te dejamos la pregunta de los diez leprosos: si lo bueno viene de Dios, ¿has vuelto alguna vez a darle las gracias **a Él**?"
    }
   ],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → V5"
  },
  "V5": {
   "codigo": "V5",
   "titulo": "Mira lo que tú mismo has dicho",
   "tipo": "interactivo (resumen dinámico)",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "V6"
    }
   ],
   "cuerpo": "Esto es lo que **tú** has respondido:\n- ✔/✖/? Quien me ama de verdad no me cobra por ayudarme.\n- ✔/✖/? Si Jesús me invita, puedo hablarle directamente.\n- ✔/✖/? Lo bueno que he recibido viene, al final, de Dios.\n\nNadie te ha pedido que dejes de querer a nadie. Solo hemos seguido el camino del regalo **hasta quien lo da**.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Si respondió \"Sí\" en 2 o más",
     "texto": "Entonces quizá ya no necesitas ofrecer nada para que te escuchen. Falta ver por qué es gratis para ti, y cuánto le costó a Él."
    },
    {
     "cond": "Si respondió \"Sí\" en menos de 2",
     "texto": "Gracias por responder con sinceridad. No hace falta que lo veas claro ahora. Lo que viene no es un argumento: es una historia."
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → V6]"
  },
  "V6": {
   "codigo": "V6",
   "titulo": "Él hizo el camino por ti",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "V7"
    }
   ],
   "cuerpo": "Quizá has visto a alguien llegar a un santuario de rodillas, con la piel rota. Quizá fuiste tú. Cuesta mirarlo sin emocionarse: **eso se hace por amor**.\n\nAhora mira a otro que caminó con el cuerpo roto. Llevaba una cruz. No iba a pagar un favor: **iba a hacerlo**. Y lo hacía por ti.\n\nAntes de morir dijo: \"**Consumado es**\" *(Juan 19:30)*. Cumplido. Terminado. No queda deuda.\n\n> \"Por gracia sois salvos por medio de la fe; y esto no de vosotros, pues es **don de Dios**.\" *(Efesios 2:8)*\n\nDurante años quizá pensaste: \"¿qué puedo prometerle para que me ayude?\". La buena noticia es al revés: **Él hizo la promesa, y Él la cumplió.**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → V7]"
  },
  "V7": {
   "codigo": "V7",
   "titulo": "¿Y si no cumplí?",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "V8"
    }
   ],
   "cuerpo": "Hay quien vive con esa angustia: \"Si no voy este año, me castiga\". \"Esto me pasó por no cumplir\".\n\nPero Jesús no recibía así a la gente. Quien se le acercaba con las manos vacías encontraba **compasión**, no una cuenta pendiente.\n\n> \"El perfecto amor **echa fuera el temor**.\" *(1 Juan 4:18)*\n\n> \"Ninguna condenación hay para los que están en Cristo Jesús.\" *(Romanos 8:1)*\n\nSi algo te pesa, puedes decírselo a Él hoy mismo, con tus palabras. No hace falta ir a ningún sitio ni hacerte daño. \"**Misericordia quiero, y no sacrificio**\" *(Mateo 9:13)*.",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "Entonces, ¿tengo que cumplir la promesa que hice?",
     "cuerpo": "La Biblia se toma en serio lo que le prometemos a Dios: \"Cuando a Dios haces promesa, no tardes en cumplirla\" *(Eclesiastés 5:4)*. Por eso, habla con Él con sinceridad. Si prometiste algo bueno, como ayudar a alguien, hazlo **por gratitud, no por miedo**. Si prometiste hacerte daño, Él no lo necesita. Y si fallaste, \"él es fiel y justo para perdonar\" *(1 Juan 1:9)*."
    },
    {
     "titulo": "Estoy rezando por un enfermo",
     "cuerpo": "Sigue orando, y háblale a Jesús de esa persona por su nombre. Y sigue también con los médicos y el tratamiento: una cosa no quita la otra. Dios también cuida a través de manos humanas. No podemos prometerte que todo saldrá como deseas. Sí que **no tendrás que pasarlo solo**."
    }
   ],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → V8]"
  },
  "V8": {
   "codigo": "V8",
   "titulo": "Esta vez, háblale a Él",
   "tipo": "selector",
   "botones": [
    {
     "etiqueta": "Quiero saber quién es Jesús, desde el principio",
     "destino": "J1"
    },
    {
     "etiqueta": "Ya creo en Él: ir a \"Dios hecho hombre\"",
     "destino": "J5"
    }
   ],
   "cuerpo": "Te proponemos algo pequeño. Esta noche, cuando reces, prueba a decirlo así:\n\n> **\"Jesús, hoy quiero hablarte a ti. Tú sabes lo que me preocupa. No traigo nada para pagarte. Si de verdad me escuchas, ayúdame a conocerte.\"**\n\nSin vela, sin promesa, sin trato. Solo tú y Él. Si prefieres no hacerlo, también está bien.\n\nY si vas a hablarle, querrás saber **quién es**. ¿Un hombre bueno? ¿Un santo más? ¿O alguien mucho más grande?\n\n**¿Por dónde quieres seguir?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Quiero saber quién es Jesús, desde el principio → J1] · [Ya creo en Él: ir a \"Dios hecho hombre\" → J5]"
  },
  "Y0": {
   "codigo": "Y0",
   "titulo": "Una fe que sobrevivió a las cadenas",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "Y1"
    },
    {
     "etiqueta": "Le rezo sobre todo a un santo o a una Virgen: ir a esa ruta",
     "destino": "V0"
    }
   ],
   "cuerpo": "Tu tradición llegó a América con personas arrancadas de África. Les quitaron la tierra, la familia y la libertad. **No pudieron quitarles la fe.** Eso merece respeto.\n\nY hay algo que debemos decir con vergüenza: muchos de los que las encadenaron **se llamaban cristianos**. Fue un pecado terrible y una traición a Jesús. **Lo lamentamos.**\n\nTambién hay algo en lo que estamos de acuerdo: el mundo no es solo lo que se ve. Hay un Creador, hay una realidad espiritual, y necesitamos ayuda.\n\nNo venimos a insultar a tus mayores. Queremos hacerte **una pregunta sobre el Creador**.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuentes:** J. Fernández Cano, *Gazeta de Antropología* 21 (2005), art. 17, sobre la santería cubana. \"Santería\", Wikipedia en inglés."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → Y1] · [Le rezo sobre todo a un santo o a una Virgen: ir a esa ruta → V0]"
  },
  "Y1": {
   "codigo": "Y1",
   "titulo": "Cuéntanos qué es para ti",
   "tipo": "selector privado (\"tu respuesta no se guarda ni se envía\")",
   "botones": [],
   "cuerpo": "> **¿Qué es lo que más te acerca a tu tradición?**",
   "opciones": [
    {
     "etiqueta": "**Protección**: sentirme cuidado",
     "destino": null,
     "respuesta": "Todos necesitamos saber que alguien nos cuida. Guarda esta pregunta: ¿quién es el más fuerte de todos, y qué siente por ti?"
    },
    {
     "etiqueta": "**Salud o solución** a un problema",
     "destino": null,
     "respuesta": "Cuando algo duele, uno busca ayuda donde sea. Jesús pasó buena parte de su vida con gente así. Vas a conocerlo."
    },
    {
     "etiqueta": "**Guía** para saber qué hacer",
     "destino": null,
     "respuesta": "Querer decidir bien es sabio. La Biblia dice que si a alguien le falta sabiduría, se la pida a Dios, 'el cual da a todos abundantemente y sin reproche' (Santiago 1:5)."
    },
    {
     "etiqueta": "**Mis raíces**: mi familia y mis mayores",
     "destino": null,
     "respuesta": "Honrar a los que vinieron antes es algo muy valioso. Nadie te pide que te avergüences de ellos. Solo que te hagas, por ti mismo, una pregunta más."
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 4 opciones → respuesta → Y2"
  },
  "Y2": {
   "codigo": "Y2",
   "titulo": "El Creador que está lejos",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "Y3a"
    }
   ],
   "cuerpo": "Tu tradición enseña que hay un ser supremo, creador de todo: **Olodumare**, también llamado Olofi u Olorun.\n\nPero suele decirse que está **lejos** y que casi no interviene en la vida de la gente. Por eso se acude a los orishas.\n\nHace casi dos mil años, en Atenas, Pablo habló ante personas que honraban a muchos dioses. No se burló de ellas. Les dijo que el Dios que hizo el mundo \"**no está lejos de cada uno de nosotros**\" *(Hechos 17:27)*.\n\n> **¿Y si el Creador no quisiera quedarse lejos?**\n> **¿Y si quisiera conocerte a ti, por tu nombre?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuentes:** \"Santería\", Wikipedia en inglés, apartado sobre Olodumare y los orichas. P. Boi, \"La santería cubana\", *Meer* (2023). Hechos 17:16-34."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → Y3a]"
  },
  "Y3a": {
   "codigo": "Y3a",
   "titulo": "¿De dónde viene el ashé?",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "En tu tradición, el **ashé** (o aché) es la fuerza que da vida y hace que las cosas ocurran. Está en los orishas, en las plantas, en las palabras.\n\nPero su fuente última es **Olodumare**. Los demás la reciben.\n\nPiensa en un río. Puedes beber de muchos arroyos, y todos traen agua. Pero ninguno la **fabrica**: viene del manantial.\n\n> **¿De acuerdo en que la Fuente es más grande que todo lo que recibe de ella?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** \"Santería\", Wikipedia en inglés (Olodumare como fuente última del aché)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → Y3b"
  },
  "Y3b": {
   "codigo": "Y3b",
   "titulo": "Si fueras tú",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "Imagina que tienes un hijo. Lo quisiste antes de que naciera.\n\n¿Te gustaría que, para hablar contigo, tuviera que pasar **siempre** por otra persona? ¿Que pensara que estás demasiado lejos para escucharlo?\n\nJesús llamaba al Creador \"**Padre**\" y nos enseñó a hacer lo mismo *(Mateo 6:9)*. Y a los suyos les dijo: \"Ya no os llamaré siervos… os he llamado **amigos**\" *(Juan 15:15)*.\n\n> **¿De acuerdo en que un Creador que te ama querría que le hablaras directamente?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → Y3c"
  },
  "Y3c": {
   "codigo": "Y3c",
   "titulo": "¿Cuándo está todo pagado?",
   "tipo": "acuerdo",
   "botones": [],
   "cuerpo": "Sabes lo que es **dar**: tiempo, esfuerzo, ofrendas. Muchos lo hacen con una entrega que impresiona.\n\nPero la vida trae otro problema. Y con él, otra consulta, otra obra, otra ofrenda.\n\nResponde solo para ti: ¿has sentido alguna vez que **ya está**? ¿Que no debes nada? ¿Que puedes descansar?\n\n> **¿De acuerdo en que sería una buena noticia que alguien lo hubiera pagado todo, de una vez para siempre?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → Y4"
  },
  "Y4": {
   "codigo": "Y4",
   "titulo": "Mira lo que tú mismo has dicho",
   "tipo": "interactivo (resumen dinámico)",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "Y5"
    }
   ],
   "cuerpo": "Esto es lo que **tú** has respondido:\n- ✔/✖/? La Fuente es más grande que todo lo que recibe de ella.\n- ✔/✖/? Un Creador que me ama querría que le hablara directamente.\n- ✔/✖/? Sería una buena noticia que alguien lo hubiera pagado todo.\n\nLas tres cosas son justo lo que los cristianos decimos que ocurrió **en Jesús**: la Fuente se acercó, nos habló y pagó.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Si respondió \"Sí\" en 2 o más",
     "texto": "Quizá lo que buscas no es un poder más, sino al dueño de todo poder. Veamos si de verdad vino."
    },
    {
     "cond": "Si respondió \"Sí\" en menos de 2",
     "texto": "Gracias por responder con sinceridad. No tienes que estar de acuerdo para seguir. Mira la historia y júzgala tú."
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → Y5]"
  },
  "Y5": {
   "codigo": "Y5",
   "titulo": "Tú entiendes algo que otros olvidaron",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "Y6"
    }
   ],
   "cuerpo": "A mucha gente de hoy le extraña la palabra **sacrificio**. A ti no. Sabes que lo valioso cuesta, y que la vida está en la sangre.\n\nEl pueblo de la Biblia también lo sabía. Durante siglos ofreció animales en el Templo. Pero había que repetirlo, una y otra vez, porque \"la sangre de los toros y de los machos cabríos **no puede quitar los pecados**\" *(Hebreos 10:4)*. Era una señal de algo mayor.\n\nUn día, Juan el Bautista vio venir a Jesús y dijo: \"He aquí **el Cordero de Dios**, que quita el pecado del mundo\" *(Juan 1:29)*.\n\nEsta vez no fue el ser humano quien llevó una ofrenda a Dios. **Dios mismo se ofreció por nosotros**, \"una vez para siempre\" *(Hebreos 10:10)*.\n\nDespués de eso, **no hace falta más sangre**.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuentes:** Levítico 17:11; Hebreos 10:1-14."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → Y6]"
  },
  "Y6": {
   "codigo": "Y6",
   "titulo": "¿De qué lado estaba Jesús?",
   "tipo": "texto y desplegable",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "Y7"
    }
   ],
   "cuerpo": "Quizá piensas: \"Jesús es el dios de los que nos esclavizaron\". Se entiende. Pero mira quién fue:\n- Nació **pobre**, en un pueblo ocupado por un imperio.\n- Ese imperio lo azotó y lo mató con un castigo propio de **esclavos**.\n- Dijo que venía \"a pregonar **libertad a los cautivos**… a poner en libertad a los oprimidos\" *(Lucas 4:18)*.\n\nY África estuvo en esta historia **desde el principio**. Simón, de Cirene, en el norte de África, le ayudó a llevar la cruz *(Marcos 15:21)*. Uno de los primeros bautizados que cuenta la Biblia fue un alto funcionario africano *(Hechos 8:26-39)*.\n\nLos amos usaron su nombre. **Él no estaba de su lado.**",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "¿Y los santos que se unieron a los orishas?",
     "cuerpo": "A los africanos esclavizados los bautizaban, y muchos siguieron honrando a sus orishas tras la imagen de un santo: Changó con santa Bárbara, Ochún con la Caridad del Cobre, Yemayá con la Virgen de Regla, Babalú Ayé con San Lázaro. Hoy algunos practicantes insisten en que **no son lo mismo**. Por eso te invitamos a conocer a Jesús **por sí mismo**, sin máscara de nadie: con lo que dijo e hizo."
    }
   ],
   "fuentes": [
    "**Fuentes:** J. Fernández Cano, *Gazeta de Antropología* 21 (2005), art. 17. \"¿Qué es la santería?\", Telemundo 51. Sobre la crucifixión como castigo de esclavos: M. Hengel, *Crucifixion* (1977)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → Y7]"
  },
  "Y7": {
   "codigo": "Y7",
   "titulo": "Una pregunta solo para ti",
   "tipo": "selector privado (\"tu respuesta no se guarda ni se envía\")",
   "botones": [],
   "cuerpo": "No todo el mundo lo siente. Pero algunos cargan con ello en silencio.\n\n> **¿Hay algo que te dé miedo?**",
   "opciones": [
    {
     "etiqueta": "**Que alguien me haga un daño**",
     "destino": null,
     "respuesta": "Es una angustia muy real. Pablo escribió que ni ángeles, ni principados, ni potestades, ni ninguna otra cosa nos podrá separar del amor de Dios (Romanos 8:38-39). Nada. Nadie."
    },
    {
     "etiqueta": "**Que me castiguen si me alejo**",
     "destino": null,
     "respuesta": "Gracias por la confianza. Jesús no retiene a nadie con amenazas. De los suyos dijo: 'nadie las arrebatará de mi mano' (Juan 10:28). Es una mano que cuida, no que aprieta."
    },
    {
     "etiqueta": "**Perder a mi familia o a mi gente**",
     "destino": null,
     "respuesta": "Es un miedo muy comprensible. Seguir a Jesús no es dejar de quererlos: es aprender a quererlos más. Y puedes ir despacio. Nadie te apura."
    },
    {
     "etiqueta": "**Nada, vivo tranquilo**",
     "destino": null,
     "respuesta": "Nos alegramos. Entonces puedes mirar lo que sigue con calma y decidir si es verdad."
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 4 opciones → respuesta → Y7b"
  },
  "Y7b": {
   "codigo": "Y7b",
   "titulo": "No un resguardo. Una Persona",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "Y8"
    }
   ],
   "cuerpo": "La Biblia no dice que el mundo espiritual sea un cuento. Dice algo mejor: que **Jesús está por encima de todo él**. En la cruz venció a los \"principados\" y a las \"potestades\", \"**triunfando sobre ellos**\" *(Colosenses 2:15)*.\n\n> \"**Mayor es el que está en vosotros**, que el que está en el mundo.\" *(1 Juan 4:4)*\n\nPero Jesús no es un resguardo más fuerte que se lleva en el bolsillo. Es **Alguien** que te conoce y te quiere.\n\nY seremos honestos: seguirlo no quita todos los problemas. Él mismo lo avisó: \"En el mundo tendréis aflicción; pero confiad, **yo he vencido al mundo**\" *(Juan 16:33)*.\n\nNo te promete una vida sin golpes. Te promete que **ya no tendrás que vivir con miedo**.",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "Creo que alguien me ha hecho un daño. ¿Qué hago?",
     "cuerpo": "Puedes pedirle ayuda a Jesús ahora mismo, con palabras sencillas. No necesitas pagar, ni devolver el golpe, ni averiguar quién fue. Habla también con alguien de confianza. Y si tienes síntomas, no duermes o la angustia no te deja vivir, **ve al médico**: pedir esa ayuda no es falta de fe."
    }
   ],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → Y8]"
  },
  "Y8": {
   "codigo": "Y8",
   "titulo": "El Creador tiene rostro",
   "tipo": "texto y desplegable",
   "botones": [
    {
     "etiqueta": "Investigar a Jesús",
     "destino": "J1"
    }
   ],
   "cuerpo": "Empezamos con una pregunta: ¿y si el Creador no quisiera quedarse lejos?\n\nLos cristianos creemos que **no se quedó lejos**. Que el que hizo el cielo, el mar, el río y el trueno **se hizo hombre** y caminó entre nosotros. Se llama **Jesús**.\n\nEs una afirmación enorme. No tienes que creerla porque lo digamos nosotros. Se puede **investigar**: qué dijo, qué hizo y qué pasó con su tumba.\n\nY si quieres, puedes hablarle tú mismo al Creador, sin nadie en medio:\n\n> **\"Tú que me hiciste: si eres como dice Jesús, quiero conocerte. Muéstramelo.\"**",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "¿Puedo seguir a Jesús y también a mis orishas?",
     "cuerpo": "Merece una respuesta clara. Jesús no pide un sitio en el altar junto a otros: \"Ninguno puede servir a dos señores\" *(Mateo 6:24)*. No es celos de alguien inseguro. Es como un matrimonio: el amor entero no se reparte. Pero **no tienes que decidirlo hoy**. Primero, conócelo. Si es quien dijo ser, verás que no te falta nada."
    }
   ],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Investigar a Jesús → J1]"
  },
  "F0": {
   "codigo": "F0",
   "titulo": "Gracias por querer compartir lo más valioso que tienes",
   "tipo": "texto y menú",
   "botones": [
    {
     "etiqueta": "Recorrer las rutas como visitante",
     "destino": "inicio"
    }
   ],
   "cuerpo": "Hablar de Jesús a alguien que no cree da miedo: a no saber qué decir, a discutir, a perder una amistad. Es normal.\n\nLa Biblia no te pide ganar debates. Te pide esto:\n\n> \"Estad siempre preparados para presentar defensa… ante todo el que os demande razón de la esperanza que hay en vosotros; **con mansedumbre y reverencia**.\" *(1 Pedro 3:15)*\n\nPreparación **y** mansedumbre. Este espacio quiere ayudarte con las dos.\n\n**Elige por dónde empezar:**\n1. Seis principios para conversar\n2. Primero, entender: ¿desde dónde parte?\n3. Preguntas que abren puertas\n4. Los argumentos en una frase\n5. Lo que nunca debes decir\n6. Cómo hablar de pecado, diablo e infierno\n7. Cuando no sabes la respuesta\n8. Cómo compartir esta página",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "los 8 módulos (F1-F8) · [Recorrer las rutas como visitante → inicio]"
  },
  "F1": {
   "codigo": "F1",
   "titulo": "Seis principios para conversar",
   "tipo": "6 tarjetas",
   "botones": [
    {
     "etiqueta": "Siguiente módulo",
     "destino": "F2"
    }
   ],
   "cuerpo": "**1 · Relación antes que enlace.**\nUn enlace enviado a un desconocido es spam. Enviado a un amigo, después de una buena conversación, es un regalo. Esta página **complementa** la conversación; no la sustituye.\n\n**2 · Escucha más de lo que hablas.**\n\"Todo hombre sea **pronto para oír, tardo para hablar**, tardo para airarse\" *(Santiago 1:19)*. En los videos que estudiamos, la conversación se rompía casi siempre por lo mismo: **interrumpir y no escuchar**.\n\n**3 · Pregunta antes de afirmar.**\nUna buena pregunta hace pensar más que diez argumentos. Y la conclusión que alguien saca **por sí mismo** la defiende como suya.\n\n**4 · Concede lo que es verdad.**\n\"Tienes razón: muchos cristianos han sido hipócritas.\" \"Sí, el sufrimiento es una pregunta muy difícil.\" Conceder **no** debilita tu posición: te hace **creíble**.\n\n**5 · Gana a la persona, no la discusión.**\nPuedes ganar un debate y perder un amigo. \"El siervo del Señor no debe ser contencioso, sino **amable para con todos**\" *(2 Timoteo 2:24)*. Separa siempre a la persona de la idea: **tu amigo no es tu enemigo**.\n\n**6 · Ora y confía.**\nNo eres tú quien convierte a nadie. \"Yo planté, Apolos regó; pero **el crecimiento lo ha dado Dios**\" *(1 Corintios 3:6)*. Tu tarea es sembrar con amor. El resultado es de Dios.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Volver al menú] · [Siguiente módulo → F2]"
  },
  "F2": {
   "codigo": "F2",
   "titulo": "Antes de responder, pregunta por qué",
   "tipo": "tabla interactiva (cada perfil enlaza a su ruta)",
   "botones": [
    {
     "etiqueta": "Siguiente",
     "destino": "F3"
    }
   ],
   "cuerpo": "La pregunta más útil no es \"¿crees en Dios?\", sino \"**¿por qué no crees?**\" o \"**¿qué te alejó?**\". Muchas veces la respuesta no es un argumento, sino **una historia**.\n\n| Si tu amigo dice… | Probablemente es… | Lo que necesita primero | Qué pulsar en el inicio |\n|---|---|---|---|\n| \"No hay evidencia\" | Ateo racionalista | Rigor, respeto y buenas razones | \"No creo en Dios\" y \"La falta de evidencia\" |\n| \"Si Dios existe, ¿por qué permitió…?\" o \"La Iglesia me hizo daño\" | Ateo herido | **Ser escuchado.** Compasión antes que argumentos | \"No creo en Dios\" y \"El sufrimiento del mundo…\" |\n| \"No sé, no se puede saber\" | Agnóstico | Un motivo para buscar | \"No sé si Dios existe\" |\n| \"Eso es un cuento de hadas\" | Ve la Biblia como un mito | Datos que pueda comprobar, sin exagerar ninguno | \"La Biblia me parece un cuento de hadas\" |\n| \"Creo en Dios, pero no en las religiones\" | Dios sin religión | Ver que Jesús no es una religión, sino una Persona | \"Creo en Dios, pero no en las religiones\" |\n| \"Creo en la energía, en el universo\" | Espiritual sin Dios personal | Pasar de \"algo\" a \"Alguien\" | \"Creo en una energía…\" |\n| \"Soy musulmán / judío / budista…\" | Otra religión | Respeto profundo y la pregunta sobre Jesús | \"Tengo otra religión\" |\n| \"Soy católico\" | Católico | Lo que compartimos, y la Biblia en la mano | \"Soy católico\" |\n| \"San Lázaro me cumplió\", \"Le debo una promesa a la Virgen\" | Devoto de un santo o una Virgen | Respeto por lo que vivió, y descubrir que Jesús no cobra | \"Le rezo a un santo o a una Virgen…\" |\n| \"Tengo hecho santo\", \"Soy hijo de Ochún\" | Cree en los orishas | Respeto por su historia, y nada de miedo | \"Creo en los orishas…\" |\n\n**Un consejo:** si alguien está **enfadado** con Dios, no está siendo \"irracional\": quizá esté **herido**. No le respondas con un silogismo. Pregúntale qué pasó.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Volver al menú] · [Siguiente → F3]"
  },
  "F3": {
   "codigo": "F3",
   "titulo": "Diez preguntas para conversar",
   "tipo": "lista de tarjetas copiables",
   "botones": [
    {
     "etiqueta": "Siguiente",
     "destino": "F4"
    }
   ],
   "cuerpo": "Úsalas con curiosidad sincera, no como trampas.\n\n1. \"¿Qué entiendes tú por 'Dios'?\" *(A menudo rechazan una caricatura.)*\n2. \"¿Siempre pensaste así, o algo te hizo cambiar?\"\n3. \"¿Qué tendría que pasar para que consideraras que Dios existe?\"\n4. \"¿Podrías estar equivocado? Yo también podría.\" *(Humildad compartida.)*\n5. \"¿Por qué crees que existe algo en lugar de nada?\"\n6. \"¿Hay cosas que están mal siempre, en cualquier cultura? ¿De dónde sale ese 'mal'?\"\n7. \"¿Has leído alguna vez un evangelio entero? ¿Qué te pareció Jesús?\"\n8. \"Si Jesús hubiera resucitado de verdad, ¿cambiaría algo para ti?\"\n9. \"Si descubrieras que Dios existe, ¿te alegraría o te preocuparía?\" *(Solo si hay confianza.)*\n10. \"¿Quieres que lo investiguemos juntos? Te propongo leer Marcos, un capítulo al día.\"",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Volver al menú] · [Siguiente → F4]"
  },
  "F4": {
   "codigo": "F4",
   "titulo": "Tu chuleta",
   "tipo": "tarjetas con enlace a la pantalla completa de cada ruta",
   "botones": [
    {
     "etiqueta": "Siguiente",
     "destino": "F5"
    }
   ],
   "cuerpo": "| Argumento | En una frase |\n|---|---|\n| **Origen del universo** | Lo que empieza a existir tiene causa; el universo empezó; su causa está fuera del espacio y el tiempo |\n| **Ajuste fino** | Las constantes del universo están ajustadas para la vida: necesidad, azar o diseño |\n| **La razón** | Si la mente es solo un producto ciego, ¿por qué fiarse de ella? |\n| **La moral** | Si hay un mal objetivo, hay un bien por encima de nosotros. **Primero concede: un ateo puede ser buena persona** |\n| **El deseo** | Tenemos una sed que nada en este mundo llena |\n| **Jesús existió** | Tácito, Josefo y Plinio, y el consenso de los historiadores |\n| **Quién era** | Mito, leyenda, mentiroso, loco o Señor |\n| **La resurrección** | Cuatro hechos que solo explica una teoría |\n| **La cruz** | El juez que baja del estrado y paga tu multa |\n| **La gracia** | Todas las religiones suben escaleras; en Cristo, Dios baja |\n| **Los hallazgos** | Pilato, Ezequías o el estanque de Siloé: la arqueología confirma personas y lugares, no milagros |\n\n**Importante:** ningún argumento \"demuestra\" a Dios como un teorema. Di \"apunta a\", \"es la mejor explicación\". Exagerar te quita credibilidad.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Volver al menú] · [Siguiente → F5]"
  },
  "F5": {
   "codigo": "F5",
   "titulo": "Datos que circulan… y son falsos o dudosos",
   "tipo": "dos listas",
   "botones": [
    {
     "etiqueta": "Siguiente",
     "destino": "F6"
    }
   ],
   "cuerpo": "Un solo dato falso basta para que un escéptico descarte **todo** lo demás. Evita estos:\n\n| ❌ No digas | ✅ Di mejor |\n|---|---|\n| \"Ya encontraron el arca de Noé\" | Hay una formación en estudio en Turquía, pero **nada está demostrado** |\n| \"La ciencia demostró que la Sábana Santa es de Jesús\" | Su fecha se discute; el carbono 14 la sitúa en la Edad Media. **No la uses como prueba** |\n| \"Más de 5.000 testigos vieron a Jesús resucitado\" | **Más de 500**, a la vez *(1 Corintios 15:6)* |\n| \"El 95 % de los premios Nobel son creyentes\" | Muchos científicos han sido y son creyentes (Newton, Maxwell, Lemaître, Collins). Sin porcentajes inventados |\n| \"El 82 % de los jóvenes deja la fe por la ciencia\" | Sin cifra, salvo un estudio citado con su fuente |\n| \"Gödel demostró que Dios existe\" | Gödel formalizó una versión del argumento ontológico. No es una prueba aceptada |\n| \"Chesterton dijo que quien no cree en Dios cree en cualquier cosa\" | La frase no aparece en sus obras; es apócrifa |\n| \"Isaías predijo la crucifixión\" | Isaías 53 describe a un siervo **traspasado** que sufre por otros, siglos antes |\n| \"Los once apóstoles murieron mártires, está documentado\" | Estaban **dispuestos a morir**; las tradiciones mejor atestiguadas son las de Pedro, Pablo y Santiago |\n| \"Darwin se convirtió en su lecho de muerte\" | Es una leyenda que su propia familia desmintió |\n| \"Hay 365 'no temáis' en la Biblia, uno por día\" | No es cierto. Basta con decir que la Biblia repite muchas veces \"no temas\" |\n| \"Jesús dijo que todo ayuda a bien\" | Lo escribió **Pablo** *(Romanos 8:28)* |\n\n## Actitudes que cierran puertas\n\n- ❌ **Interrumpir** o hablar más alto.\n- ❌ **\"Tú no puedes opinar porque no lo has vivido.\"** Suena a desprecio.\n- ❌ **Profetizar sobre la vida del otro** (\"Dios me dice que tú…\"). Se percibe como manipulación.\n- ❌ **Sarcasmo**, aunque tengas razón.\n- ❌ **Amenazar con el infierno** para presionar.\n- ❌ **Atacar la religión o la iglesia del otro.** Refuerza su identidad y cierra la conversación.\n- ❌ **Dar una respuesta evasiva** a una pregunta sincera (\"eso no se pregunta\", \"ya lo entenderás\"). Un ateo de uno de los debates contó que, a los 8 años, preguntó \"¿quién creó a Dios?\", le contestaron \"lo entenderás mañana\", y eso lo empujó a buscar respuestas fuera de la fe.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Volver al menú] · [Siguiente → F6]"
  },
  "F6": {
   "codigo": "F6",
   "titulo": "Sin asustar, sin esconder",
   "tipo": "5 tarjetas",
   "botones": [
    {
     "etiqueta": "Siguiente",
     "destino": "F7"
    }
   ],
   "cuerpo": "Son temas que Jesús no evitó. Tú tampoco debes evitarlos. Pero hay que tratarlos **como él**.\n\n**1 · La mala noticia, solo para dar la buena.**\nNunca hables del pecado o del infierno **sin hablar en seguida de la cruz**.\n\n**2 · Sin morbo.**\nEl infierno no es una película de terror. Es \"una eternidad sin Dios: sin amor, sin bondad, sin belleza\", y Dios **respeta** a quien la elige.\n\n**3 · El diablo es real, pero está derrotado.**\nNi lo niegues ni le tengas miedo. Es una **criatura**, no un \"dios del mal\", y **perdió en la cruz** *(Colosenses 2:15)*.\n\n**4 · Di \"nosotros\", no \"tú\".**\n\"Todos hemos fallado. Yo también.\" Así hablas desde el mismo suelo que el otro, no desde arriba.\n\n**5 · Nunca culpa sin salida.**\nJunto a la palabra \"pecado\" va siempre la palabra \"**perdón**\". \"No tengo perdón\" es una mentira, y conviene decirlo.\n\n**Prueba de control:** si la persona termina la conversación con **miedo pero sin esperanza**, algo salió mal.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Volver al menú] · [Siguiente → F7]"
  },
  "F7": {
   "codigo": "F7",
   "titulo": "\"No lo sé\" también es una buena respuesta",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Siguiente",
     "destino": "F8"
    }
   ],
   "cuerpo": "No tienes que saberlo todo. Nadie lo sabe.\n\nCuando no sepas qué responder, di algo así:\n> \"Buena pregunta. **No lo sé.** Déjame investigarlo y te cuento. ¿Lo miramos juntos?\"\n\nEsto hace tres cosas: muestra **honestidad**, toma en serio al otro y **abre otra conversación**.\n\nY luego **cumple**: busca la respuesta. El panel \"**Pero ¿y…?**\" de esta web tiene más de 60 objeciones con su respuesta corta.\n\nRecuerda también lo que dijo un creyente en uno de los videos: \"**La fe no quita el miedo.**\" Ser cristiano no es tener todas las respuestas ni no sentir nunca miedo, sino **confiar en Alguien** que sí tiene las respuestas.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Volver al menú] · [Siguiente → F8]"
  },
  "F8": {
   "codigo": "F8",
   "titulo": "El mejor momento para enviar el enlace",
   "tipo": "texto, con un mensaje copiable y un botón [Copiar el enlace]",
   "botones": [],
   "cuerpo": "**Después** de una conversación, no **en lugar** de ella. Cuando tu amigo haya planteado una pregunta o una duda real.\n\n**Un mensaje que puedes adaptar:**\n> \"Oye, me quedé pensando en lo que hablamos. Encontré una página que plantea estas preguntas con respeto, sin presionar. Tarda unos 15 minutos. No tienes que estar de acuerdo, pero me encantaría saber qué te parece. [enlace]\"\n\n**Después:**\n- **Pregúntale** qué le pareció, sin interrogarlo.\n- Si eligió \"**quiero investigar**\", ofrécete a leer Marcos o Juan con él.\n- Si eligió \"**aún no**\", respétalo. Sigue siendo su amigo, **igual que antes**.\n- Si eligió \"**quiero seguir a Jesús**\", acompáñalo: oren juntos, invítalo a tu iglesia y lean la Biblia juntos.\n- Y, en todos los casos, **sigue orando por él**.\n\n> \"Sea vuestra palabra siempre **con gracia**, sazonada con sal, para que sepáis cómo debéis responder a cada uno.\" *(Colosenses 4:6)*\n\n**Te deseamos el cielo. A ti y a los tuyos.** 🕊",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Volver al menú]"
  },
  "J0": {
   "codigo": "J0",
   "titulo": "La pregunta que lo cambia todo",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Vamos",
     "destino": "J1"
    }
   ],
   "cuerpo": "Hasta ahora hemos hablado de si existe *algo* o *alguien* detrás del universo.\n\nPero hay una pregunta más concreta, y es la que más ha dividido la historia: **¿quién fue Jesús de Nazaret?**\n\nNo te pedimos que creas nada. Te pedimos que mires los datos como lo haría un buen detective. Y que al final decidas tú.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Vamos → J1]"
  },
  "J1": {
   "codigo": "J1",
   "titulo": "Primero, lo básico",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "J2"
    },
    {
     "etiqueta": "Ver qué han encontrado los arqueólogos",
     "destino": "leer X2"
    }
   ],
   "cuerpo": "Hoy prácticamente ningún historiador serio, sea creyente, agnóstico o ateo, duda de que Jesús existió.\n\nLo mencionan autores **no cristianos** del siglo I y principios del II:\n- **Tácito**, historiador romano: Cristo fue ejecutado por Poncio Pilato en tiempos de Tiberio.\n- **Flavio Josefo**, historiador judío: habla de \"Santiago, el hermano de Jesús, llamado Cristo\".\n- **Plinio el Joven**, gobernador romano: los cristianos \"cantan himnos a Cristo como a un dios\".\n\nIncluso el especialista agnóstico **Bart Ehrman** escribió un libro entero para defender que Jesús existió.\n\nLa pregunta no es *si* existió. Es **quién era**.",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "¿Y no se cambiaron los textos con los siglos?",
     "cuerpo": "Es una pregunta razonable. Del Nuevo Testamento se conservan **más de 5.000 manuscritos griegos**, muchos más que de cualquier otra obra antigua: de los *Anales* de Tácito, por ejemplo, quedan muy pocas copias medievales. Algunos fragmentos son muy tempranos; el papiro P52, con unas líneas de Juan 18, suele fecharse en el siglo II. Comparar miles de copias permite reconstruir el texto con mucha seguridad. La mayoría de las diferencias son de ortografía o de orden de palabras, y los especialistas coinciden en que ninguna cambia una creencia central.\n\n![Fragmento de papiro con letras griegas](img/papiro-p52.jpg) Papiro P52, con unas líneas de Juan 18. Biblioteca John Rylands, Mánchester. [Foto: RylandsImaging, recortada](https://commons.wikimedia.org/wiki/File:JRL19071950.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es)."
    }
   ],
   "fuentes": [
    "**Fuentes:** Tácito, *Anales* 15.44 (c. 116 d. C.). Josefo, *Antigüedades judías* 20.200 (c. 93 d. C.); el otro pasaje, 18.63-64, tiene añadidos cristianos posteriores, por eso aquí solo se cita el de Santiago. Plinio el Joven, *Cartas* 10.96 (c. 112 d. C.). B. Ehrman, *Did Jesus Exist?* (2012). Manuscritos: catálogo oficial del Instituto de Investigación Textual del Nuevo Testamento (INTF, Münster), *Kurzgefasste Liste*; B. Metzger y B. Ehrman, *The Text of the New Testament* (4.ª ed., 2005)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → J2] · [Ver qué han encontrado los arqueólogos → leer X2] · [📚 Fuentes]"
  },
  "J2": {
   "codigo": "J2",
   "titulo": "No dijo \"yo os enseño el camino\". Dijo \"yo soy el camino\"",
   "tipo": "texto (4 tarjetas que se voltean)",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "J3"
    }
   ],
   "cuerpo": "Buda dijo: \"busca la iluminación\". Mahoma dijo: \"soy el profeta\". Moisés dijo: \"esto dice el Señor\".\n\nJesús dijo cosas que **nadie más** se atrevió a decir:\n\n🃏 **Perdonó pecados en nombre propio.** Los que lo oyeron protestaron: \"¿Quién puede perdonar pecados, sino solo Dios?\" *(Marcos 2:7)*\n\n🃏 **Usó el nombre de Dios para sí mismo:** \"Antes que Abraham fuese, **yo soy**.\" Quisieron apedrearlo. *(Juan 8:58)*\n\n🃏 **Ante el tribunal** se identificó con la figura divina de Daniel 7, la que viene \"en las nubes del cielo\". Lo condenaron por blasfemia. *(Marcos 14:61-64)*\n\n🃏 **Aceptó adoración.** Tomás le dijo: \"¡Señor mío, y Dios mío!\" Y Jesús no lo corrigió. *(Juan 20:28)*",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuentes:** Marcos es, según la mayoría de especialistas, el evangelio más antiguo (c. 65-70 d. C.), y ya presenta estas afirmaciones. Daniel 7:13-14."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → J3] · [📚 Fuentes]"
  },
  "J3": {
   "codigo": "J3",
   "titulo": "Alguien que dice esas cosas solo puede ser una de estas cinco",
   "tipo": "selector",
   "botones": [
    {
     "etiqueta": "Seguir",
     "destino": "J4"
    }
   ],
   "cuerpo": "C. S. Lewis, profesor en Oxford y ateo durante años, planteó un dilema que sigue en pie. Si Jesús dijo ser Dios, solo caben unas pocas opciones.\n\n**¿Cuál te parece más razonable?** Pulsa una. Puedes probar todas.",
   "opciones": [
    {
     "etiqueta": "**Un mito:** nunca existió así",
     "destino": "J3a",
     "respuesta": null
    },
    {
     "etiqueta": "**Una leyenda:** existió, pero sus seguidores exageraron después",
     "destino": "J3b",
     "respuesta": null
    },
    {
     "etiqueta": "**Un mentiroso:** sabía que no era Dios",
     "destino": "J3c",
     "respuesta": null
    },
    {
     "etiqueta": "**Un loco:** creía sinceramente ser Dios, pero no lo era",
     "destino": "J3d",
     "respuesta": null
    },
    {
     "etiqueta": "**El Señor:** era quien decía ser",
     "destino": "J3e",
     "respuesta": null
    }
   ],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** C. S. Lewis, *Mero cristianismo* (1952), libro II, cap. 3. Las opciones \"mito\" y \"leyenda\" se añadieron después para responder a objeciones modernas."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "las 5 opciones (cada una lleva a su respuesta y vuelve aquí). Cuando el visitante ha visto al menos una: [Seguir → J4]"
  },
  "J3a": {
   "codigo": "J3a",
   "titulo": "Un mito",
   "tipo": "respuesta del selector",
   "botones": [
    {
     "etiqueta": "Probar otra opción",
     "destino": "J3"
    }
   ],
   "cuerpo": "Es la opción que **menos** defienden los historiadores. Ya viste por qué: Tácito, Josefo y Plinio hablan de él, y Pablo conoció personalmente a Pedro y a Santiago, el hermano de Jesús *(Gálatas 1:18-19)*.\n\nLas \"copias\" de mitos paganos (Horus, Mitra…) se basan en paralelos que, en general, no resisten una lectura de las fuentes originales.\n\n**Esta puerta parece cerrada.**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Probar otra opción → J3]"
  },
  "J3b": {
   "codigo": "J3b",
   "titulo": "Una leyenda",
   "tipo": "respuesta del selector",
   "botones": [
    {
     "etiqueta": "Probar otra opción",
     "destino": "J3"
    }
   ],
   "cuerpo": "Las leyendas necesitan **tiempo**: varias generaciones, cuando ya no quedan testigos que las desmientan.\n\nPero la afirmación de que Jesús resucitó y es Señor aparece **muy pronto**. Pablo cita un credo que él mismo \"recibió\" y que la mayoría de especialistas, incluidos escépticos, sitúa a **pocos años** de la crucifixión. Además, menciona a testigos que \"viven aún\": cualquiera podía ir a preguntarles.\n\n**Para una leyenda, no hubo tiempo.**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** 1 Corintios 15:3-8, carta escrita hacia el año 55 d. C. Sobre la datación temprana del credo: G. Lüdemann (crítico, no creyente) y B. Ehrman, entre otros."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Probar otra opción → J3] · [📚 Fuente]"
  },
  "J3c": {
   "codigo": "J3c",
   "titulo": "Un mentiroso",
   "tipo": "respuesta del selector",
   "botones": [
    {
     "etiqueta": "Probar otra opción",
     "destino": "J3"
    }
   ],
   "cuerpo": "Un mentiroso miente **para ganar algo**: dinero, poder, placer.\n\nJesús no ganó nada. Vivió pobre, no buscó el poder (\"mi reino no es de este mundo\") y su \"premio\" fue la tortura y la cruz. Además, su enseñanza moral es de las más altas de la historia: \"ama a tu enemigo\", \"di la verdad\".\n\n¿Es creíble que el mayor maestro de la honestidad fuera el mayor mentiroso? ¿Y que sus discípulos dieran la vida por algo que sabían falso?\n\n**Cuesta mucho creerlo.**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Probar otra opción → J3]"
  },
  "J3d": {
   "codigo": "J3d",
   "titulo": "Un loco",
   "tipo": "respuesta del selector",
   "botones": [
    {
     "etiqueta": "Probar otra opción",
     "destino": "J3"
    }
   ],
   "cuerpo": "Hay gente que cree ser Dios. Suele notarse: incoherencia, aislamiento, delirios de grandeza sin rumbo.\n\nLee unas páginas de los evangelios. Jesús responde con agudeza a quienes le tienden trampas, cuenta historias que siguen enseñando dos mil años después, trata con ternura a niños, enfermos y marginados, y mantiene la calma ante un tribunal que lo condena a muerte.\n\n¿Te parece la mente de un desequilibrado?\n\n**No encaja con lo que leemos.**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Probar otra opción → J3]"
  },
  "J3e": {
   "codigo": "J3e",
   "titulo": "El Señor",
   "tipo": "respuesta del selector",
   "botones": [
    {
     "etiqueta": "Probar otra opción",
     "destino": "J3"
    },
    {
     "etiqueta": "Seguir",
     "destino": "J4"
    }
   ],
   "cuerpo": "Si las otras puertas no convencen, queda esta: **era quien decía ser**.\n\nLewis lo dijo así: no nos dejó la opción cómoda de llamarlo simplemente \"un gran maestro moral\". Un hombre que dice lo que él dijo no es un buen maestro: o es otra cosa, o es Dios.\n\nPero un dilema no basta. **Hace falta una prueba.** Jesús mismo puso una sobre la mesa: dijo que resucitaría.\n\nVamos a investigarla.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Probar otra opción → J3] · [Seguir → J4]"
  },
  "J4": {
   "codigo": "J4",
   "titulo": "El detective de la resurrección",
   "tipo": "interactivo, en dos fases",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "J5"
    },
    {
     "etiqueta": "¿Y los milagros de otras religiones?",
     "destino": "leer J4b"
    }
   ],
   "cuerpo": "## Fase 1: los hechos\n\nLa gran mayoría de los especialistas, también muchos que no creen, acepta los hechos 🅰, 🅲 y 🅳. El 🅱 es más discutido. **¿Cuáles aceptas tú?**\n\n@@HECHOS@@\n\n\n\n\n## Fase 2: las teorías\n\nPrueba cada explicación con los hechos que aceptas.\n\n@@TEORIAS@@\n> Si Dios existe, ¿por qué no podría resucitar a alguien? Y si Jesús resucitó, **su afirmación de ser Dios queda respaldada por el propio Dios.**",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "¿Y si combino varias teorías?",
     "cuerpo": "Es la mejor respuesta de un escéptico. Por ejemplo: alguien movió el cuerpo y, aparte, algunos tuvieron visiones. Es posible. Pero necesita varias casualidades independientes, y sigue costando explicar a Pablo. Compárala con la otra opción: una sola causa para todo."
    }
   ],
   "fuentes": [
    "**Fuentes:**\n- 1 Corintios 15:3-8; Mateo 28:11-15 (la acusación de robo); Juan 7:5 y Marcos 3:21 (la incredulidad de la familia); Gálatas 1:13-14; Josefo, *Antigüedades* 20.200 (muerte de Santiago, año 62).\n- J. D. Crossan, *Jesús: una biografía revolucionaria* (1994).\n- G. Lüdemann, *What Really Happened to Jesus* (1995), donde un crítico reconoce las experiencias de los discípulos.\n- W. D. Edwards et al., \"On the Physical Death of Jesus Christ\", *JAMA* 255 (1986).\n- Recuento del 75 %: G. Habermas, \"Resurrection Research from 1975 to the Present\", *Journal for the Study of the Historical Jesus* 3 (2005). Es un recuento de publicaciones, no una encuesta, y el propio Habermas separa la tumba vacía de los hechos casi unánimes.\n- G. Habermas y M. Licona, *The Case for the Resurrection of Jesus* (2004)."
   ],
   "variantes": [
    {
     "cond": "Detective, 4 hechos",
     "texto": "Aceptas los cuatro hechos. Entonces la pregunta ya no es si pasó algo extraordinario, sino **qué explicación mejor tienes**. Si no encuentras ninguna, tómate en serio la última."
    },
    {
     "cond": "Detective, sin la tumba",
     "texto": "Aceptas todo menos la tumba vacía. Ahí están también varios historiadores. Aun así te queda por explicar por qué **Pablo, un enemigo**, dijo haberlo visto y lo dejó todo."
    },
    {
     "cond": "Detective, algunos hechos",
     "texto": "Aceptas solo algunos hechos, y es una postura honesta. Pregúntate por qué dudas de los otros: ¿por las fuentes, o porque el final te parece imposible?"
    },
    {
     "cond": "Detective, ningún hecho",
     "texto": "Ninguno te parece seguro. Entonces tu duda es anterior: qué testimonios antiguos merecen confianza. Aplica el mismo criterio a otros personajes de la época y mira qué queda."
    }
   ],
   "casillas": [],
   "hechos": [
    {
     "letra": "🅰",
     "texto": "**Jesús murió crucificado.** Lo cuentan fuentes cristianas y no cristianas. Un historiador escéptico, J. D. Crossan, dijo que es tan seguro \"como cualquier cosa histórica puede serlo\"."
    },
    {
     "letra": "🅱",
     "texto": "**La tumba apareció vacía.** En un recuento de publicaciones, hecho por un investigador cristiano, la aceptaba cerca del 75 % de los autores. A favor pesan dos cosas: según Mateo, sus adversarios no la negaban, sino que decían \"robaron el cuerpo\"; y las primeras testigos fueron **mujeres**, cuyo testimonio valía menos en esa cultura."
    },
    {
     "letra": "🅲",
     "texto": "**Muchos aseguraron haberlo visto vivo.** Individuos y grupos, en distintos lugares. Incluso historiadores críticos admiten que **tuvieron esas experiencias**, aunque las expliquen de otro modo."
    },
    {
     "letra": "🅳",
     "texto": "**Un enemigo y un escéptico cambiaron de golpe.** Pablo **perseguía** a los cristianos. Santiago, el hermano de Jesús, **no creía** en él. Los dos pasaron a ser líderes cristianos, y las fuentes antiguas cuentan que murieron por ello."
    }
   ],
   "teorias": [
    {
     "titulo": "🔍 \"Alucinaciones\"",
     "marcas": "✖ 🅱 y ✖ 🅳",
     "cuerpo": "Las alucinaciones no vacían tumbas. Suelen ser individuales, no de grupos enteros, y es raro que las tenga un enemigo que no esperaba ver nada, como Pablo."
    },
    {
     "titulo": "🔍 \"Robaron el cuerpo\"",
     "marcas": "✖ 🅲 y ✖ 🅳",
     "cuerpo": "Explicaría la tumba vacía, pero no las apariciones. Y es difícil que alguien dé la vida por una mentira que **él mismo** inventó."
    },
    {
     "titulo": "🔍 \"Fueron a la tumba equivocada\"",
     "marcas": "✖ 🅲 y ✖ 🅳",
     "cuerpo": "Bastaba con que alguien señalara la tumba correcta. Además, una tumba vacía por error no hace que Pablo diga haber visto a Jesús."
    },
    {
     "titulo": "🔍 \"No murió; se desmayó\"",
     "marcas": "✖ 🅰 y ✖ 🅳",
     "cuerpo": "Los soldados romanos eran expertos en matar, y un estudio médico concluyó que la muerte fue segura. Además, un hombre medio muerto tras la tortura no convence a un enemigo, años después, de que ha vencido a la muerte."
    },
    {
     "titulo": "🔍 \"Es una leyenda posterior\"",
     "marcas": "✖ 🅲 y ✖ 🅳",
     "cuerpo": "Los testimonios son tempranos, de pocos años después, y nombran a personas concretas y conocidas."
    },
    {
     "titulo": "✅ \"Resucitó de verdad\"",
     "marcas": "🅰 🅱 🅲 🅳",
     "cuerpo": "Explica los cuatro con una sola causa. Tiene un precio: aceptar que hubo un milagro. Si Dios no existe, es imposible. Pero si existe, o si al menos **podría** existir, ya no es la explicación absurda: es la que mejor encaja."
    }
   ],
   "botones_txt": "[Continuar → J5] · [¿Y los milagros de otras religiones? → leer J4b] · [📚 Fuentes]"
  },
  "J4b": {
   "codigo": "J4b",
   "titulo": "¿Y los milagros de otras religiones?",
   "tipo": "texto (solo lectura: se abre desde J4 y desde el panel)",
   "botones": [],
   "cuerpo": "Es una de las mejores objeciones. Otras religiones también cuentan milagros y tienen mártires. ¿Por qué tomar en serio justo este?\n\nNo decimos que los demás mientan. Tampoco que un mártir demuestre su fe: **morir por algo demuestra sinceridad, no que sea verdad.**\n\nProponemos hacerles a todos las mismas preguntas, también al nuestro:\n\n1. **¿Cuánto tardó en contarse?** Pablo cita una lista de testigos que suele fecharse a pocos años de los hechos *(1 Corintios 15:3-8)*.\n2. **¿Lo vio uno solo o varios?** Personas y grupos, en momentos distintos.\n3. **¿Convenció a alguien que estaba en contra?** A Pablo, que los perseguía.\n4. **¿Qué ganaron con contarlo?** Cárcel, golpes y, en varios casos, la muerte.\n\nSi encuentras otro milagro que responda bien a las cuatro, investígalo con la misma seriedad.",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "¿No es igual que los mártires de cualquier otra fe?",
     "cuerpo": "Se parecen en que todos mueren por lo que **creen**. Pero la mayoría, también entre los cristianos, murió por algo que otros le contaron. Los primeros decían haberlo **visto**: podían equivocarse, pero no es fácil que murieran por algo que sabían falso. Y seamos exactos: hay buenas pruebas sobre Pedro, Pablo, Santiago el hermano de Jesús y Santiago el hijo de Zebedeo. De la mayoría de los demás apóstoles solo quedan tradiciones tardías."
    },
    {
     "titulo": "¿Puede Dios actuar fuera del cristianismo?",
     "cuerpo": "Sí. La Biblia cuenta cómo sanó a un general sirio que adoraba a otro dios *(2 Reyes 5)*. Por eso un hecho asombroso no basta por sí solo: hay que mirar **hacia quién señala**."
    }
   ],
   "fuentes": [
    "**Fuente:** S. McDowell, *The Fate of the Apostles* (2015), y su resumen [\"Did the Apostles Really Die as Martyrs for Their Faith?\"](https://www.equip.org/articles/apostles-really-die-martyrs-faith)."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "ninguno"
  },
  "J5": {
   "codigo": "J5",
   "titulo": "No mandó un mensajero. Vino Él",
   "tipo": "texto (2 pantallas)",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "J5b"
    },
    {
     "etiqueta": "Continuar",
     "destino": "J6"
    }
   ],
   "cuerpo": "Todas las religiones son, de algún modo, **escaleras**: el ser humano intenta subir hasta Dios con esfuerzo, rituales o méritos.\n\nEl cristianismo dice algo al revés: **Dios bajó.**\n\n![](dibujo:escaleras)\n\n> \"En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios… Y aquel Verbo fue hecho carne, y habitó entre nosotros.\" *(Juan 1:1, 14)*\n\nEl que sostiene las galaxias aprendió a caminar, tuvo hambre, lloró ante la tumba de un amigo.\n\nSi quieres saber cómo es Dios, no hace falta imaginarlo. **Mira a Jesús.** \"El que me ha visto a mí, ha visto al Padre\" *(Juan 14:9)*.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → J5b] / [Continuar → J6]"
  },
  "J5b": {
   "codigo": "J5b",
   "titulo": "Un Dios que conoce el dolor desde dentro",
   "tipo": "texto (2 pantallas)",
   "botones": [],
   "cuerpo": "Quizá te preguntas por qué hay tanto sufrimiento. Es una pregunta legítima, y no tenemos todas las respuestas.\n\nPero el cristianismo no ofrece un Dios lejano que mira el dolor desde un balcón. Ofrece un Dios que **entró** en él: traicionado por un amigo, torturado, ejecutado como un criminal.\n\nDios no sufre *como* nosotros, desde la debilidad, sino **con** nosotros, por amor.\n\nCuando alguien te diga \"Dios no sabe lo que es sufrir\", la cruz responde: **sí lo sabe.**\n\nY eso nos lleva a la gran pregunta: **¿por qué tuvo que pasar por la cruz?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": []
  },
  "J6": {
   "codigo": "J6",
   "titulo": "Antes de la buena noticia, una pregunta honesta",
   "tipo": "acuerdo y texto",
   "botones": [],
   "cuerpo": "Responde solo para ti. Nadie más lo verá:\n\n**¿Has hecho alguna vez algo que sabías que estaba mal?**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Si respondes \"No\"",
     "texto": "Gracias por tu sinceridad. ¿Y alguna vez has dejado de hacer el bien que sabías que debías hacer?"
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "Sí / No / No estoy seguro → J6b (cualquiera)"
  },
  "J6b": {
   "codigo": "J6b",
   "titulo": "Nos pasa a todos",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "J6c"
    }
   ],
   "cuerpo": "Nos pasa a todos. Al que escribe esta página, también.\n\nUn poeta romano, Ovidio, lo dijo hace dos mil años: \"Veo lo mejor y lo apruebo, pero sigo lo peor.\" Pablo escribió casi lo mismo: \"No hago el bien que quiero, sino el mal que no quiero\" *(Romanos 7:19)*.\n\nLa Biblia llama a esto **pecado**. No es solo \"romper reglas\". Es algo más hondo: **ponernos a nosotros mismos en el centro**, en el lugar de Dios. Es la vieja tentación: \"seréis como Dios\" *(Génesis 3:5)*.\n\nY eso rompe cosas: nuestras relaciones, a nosotros mismos y, sobre todo, **nuestra relación con Dios**.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** Ovidio, *Metamorfosis* 7.20-21."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → J6c]"
  },
  "J6c": {
   "codigo": "J6c",
   "titulo": "¿Por qué Dios no perdona y ya?",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "J7"
    }
   ],
   "cuerpo": "Imagina que rompo una lámpara muy valiosa en tu casa. Te pido perdón de corazón y me perdonas. Pero **la lámpara sigue rota**. Alguien tiene que pagarla.\n\n![](dibujo:lampara)\n\nEl mal que hacemos deja una deuda real. Dios es amor, pero también es **justo**. No puede hacer como si el mal no importara: eso sería injusto con todas sus víctimas.\n\nEl problema es que esa deuda **no podemos pagarla nosotros**. Ninguna cantidad de buenas acciones borra lo que ya se rompió.\n\nEntonces, ¿no hay salida?\n\n**Sí la hay. Y es lo más asombroso que vas a leer hoy.**",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "¿Existe el diablo?",
     "cuerpo": "Jesús hablaba de él con toda naturalidad. No es un \"dios del mal\" a la misma altura que Dios, como el yin y el yang: es una **criatura**, un ángel que se rebeló por orgullo.\n\nSu estrategia es la de siempre:\n- hacernos creer que Dios es un tirano que nos quiere quitar algo *(Génesis 3:1-5)*;\n- llamar bueno a lo malo;\n- y, cuando caemos, susurrarnos que **no tenemos perdón**.\n\nEs mentira. La buena noticia es que **fue derrotado en la cruz** *(Colosenses 2:15)*. No hay que tenerle miedo; basta con no creerle."
    },
    {
     "titulo": "¿Existe el infierno?",
     "cuerpo": "Jesús, que no exageraba ni mentía, advirtió sobre él varias veces *(Mateo 25:31-46)*. No es un sótano de torturas de película. Es algo más serio: **una eternidad lejos de Dios**, y por tanto lejos de todo amor, toda bondad y toda belleza.\n\nDios no arrastra a nadie allí. C. S. Lewis decía que sus puertas \"están cerradas **por dentro**\". Dios respeta tu libertad hasta el final.\n\nPero Dios **no quiere** que nadie se pierda *(2 Pedro 3:9)*. Por eso hizo lo que vas a ver ahora."
    }
   ],
   "fuentes": [
    "**Fuentes:** C. S. Lewis, *El problema del dolor* (1940), cap. 8. Juan 8:44; Hebreos 2:14."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → J7]"
  },
  "J7": {
   "codigo": "J7",
   "titulo": "El juez que baja del estrado",
   "tipo": "4 tarjetas que se pasan con el dedo",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "J8"
    }
   ],
   "cuerpo": "Imagina un juicio. Eres culpable y la multa es impagable. El juez, que es justo, no puede romper la ley.\n\nEntonces se quita la toga, baja del estrado y **paga tu multa con su propio dinero**.\n\nEso es la cruz. Dios no castigó a un tercero inocente: **pagó Él mismo**, hecho hombre.\n- Hombre, para poder pagar en nombre de los hombres.\n- Dios, para que el pago tuviera un valor infinito.\n\n> \"Él herido fue por nuestras rebeliones… y por su llaga fuimos nosotros curados.\" *(Isaías 53:5, escrito siglos antes)*\n\nEn la cruz se encuentran **la justicia y el amor**. Nada quedó sin pagar.\n\n## El evangelio en 4 tarjetas\n\n**1 · Dios te ama y te creó para Él.**\nNo eres un accidente. \"De tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.\" *(Juan 3:16)*\n\n**2 · Nos alejamos, y ninguna escalera llega.**\n\"Todos pecaron, y están destituidos de la gloria de Dios.\" *(Romanos 3:23)* Ni la religión, ni el esfuerzo, ni ser \"buena persona\" alcanzan para cerrar esa distancia.\n\n**3 · Jesús, Dios hecho hombre, murió en tu lugar y resucitó.**\n\"Dios muestra su amor para con nosotros, en que siendo aún pecadores, Cristo murió por nosotros.\" *(Romanos 5:8)* Lo hizo **una vez y para siempre** *(Hebreos 10:14)*: no hay nada que añadir.\n\n**4 · Es un regalo. Se recibe, no se compra.**\n\"Por gracia sois salvos por medio de la fe; y esto no de vosotros, pues es don de Dios; no por obras.\" *(Efesios 2:8-9)*\n**Gracia** significa eso: un regalo que no mereces. Al primero a quien Jesús prometió el paraíso desde la cruz fue un ladrón que solo le dijo: \"Acuérdate de mí\" *(Lucas 23:42-43)*.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → J8]"
  },
  "J8": {
   "codigo": "J8",
   "titulo": "La historia que Jesús contó para que entendiéramos a Dios",
   "tipo": "texto con ilustración (una silueta en un camino y una casa a lo lejos)",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "S0"
    }
   ],
   "cuerpo": "![](dibujo:camino)\n\nUn hijo le pidió a su padre la herencia en vida, que era casi como decirle \"para mí estás muerto\". Se fue lejos y lo malgastó todo. Acabó cuidando cerdos, con hambre.\n\nUn día decidió volver, con un discurso preparado: \"No merezco ser tu hijo. Trátame como a un empleado.\"\n\nPero el padre **lo vio de lejos**, porque llevaba tiempo mirando el camino. Y **corrió**: un hombre mayor, en aquella cultura, corriendo. Lo abrazó y lo besó **antes** de que terminara su discurso. Le puso el anillo de la familia y organizó una fiesta.\n\n\"Este mi hijo **muerto era, y ha revivido; se había perdido, y es hallado**.\" *(Lucas 15:11-24)*\n\n**Así es Dios contigo.** No importa lo lejos que hayas ido. Está mirando el camino.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → S0]"
  },
  "S0": {
   "codigo": "S0",
   "titulo": "Gracias por llegar hasta aquí",
   "tipo": "selector",
   "botones": [
    {
     "etiqueta": "Todavía no estoy convencido",
     "destino": "S1"
    },
    {
     "etiqueta": "Quiero investigar más",
     "destino": "S2"
    },
    {
     "etiqueta": "Quiero seguir a Jesús",
     "destino": "S3"
    }
   ],
   "cuerpo": "De verdad. No mucha gente se toma este rato para pensar en la pregunta más importante de su vida.\n\n\nNo vamos a presionarte. Solo queremos saber **dónde estás ahora**, para mostrarte lo que te pueda servir.\n\n¿Con cuál te identificas más?",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Ruta A0, A0b 0",
     "texto": "Al empezar dijiste que te haría falta **un hecho histórico sólido**. Ya viste los del detective. La pregunta justa es: ¿qué explicación te parece **mejor** que la resurrección? Si no tienes una, vale la pena seguir investigando."
    },
    {
     "cond": "Ruta A0, A0b 1",
     "texto": "Al empezar dijiste que querías **una buena explicación de por qué existe todo**. Compara las dos: 'simplemente existe', o 'Alguien lo quiso, y vino a decirlo'. ¿Cuál explica más?"
    },
    {
     "cond": "Ruta A0, A0b 2",
     "texto": "Al empezar dijiste que querías **que Dios se te mostrara**. Una página no puede hacerlo por Él, pero tú puedes pedírselo. El experimento de 7 días, en 'Quiero investigar más', consiste en eso."
    },
    {
     "cond": "Ruta A0, A0b 3",
     "texto": "Al empezar dijiste que **nada** te haría cambiar de opinión. ¿Sigue siendo así? Si algo se ha movido, aunque sea poco, no lo tapes: míralo de cerca."
    },
    {
     "cond": "Ruta K0",
     "texto": "Tú ya crees en Jesús. Para ti la pregunta es otra: ¿vas a **descansar solo en Él**, y a hablarle directamente desde hoy?"
    },
    {
     "cond": "Ruta B: el botón \"Quiero investigar más\" aparece en primer lugar con una etiqueta",
     "texto": "Recomendado si aún tienes dudas\"."
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Todavía no estoy convencido → S1] · [Quiero investigar más → S2] · [Quiero seguir a Jesús → S3]"
  },
  "S1": {
   "codigo": "S1",
   "titulo": "Está bien. En serio",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Ver mis dudas en \"Pero ¿y…?\"",
     "destino": "panel"
    },
    {
     "etiqueta": "Volver al inicio",
     "destino": "inicio"
    }
   ],
   "cuerpo": "Una decisión así no se toma a la ligera, y respetamos que necesites más tiempo o más razones.\n\nTres cosas antes de irte:\n\n1. **Tu objeción favorita** probablemente esté en el panel **\"Pero ¿y…?\"**. Échale un vistazo.\n2. **Si quieres leer más**, estos libros los escribieron personas que también dudaron:\n   - C. S. Lewis, *Mero cristianismo*;\n   - Lee Strobel, *El caso de Cristo* (un periodista ateo que investigó para desmontarlo);\n   - John Lennox, *¿Ha enterrado la ciencia a Dios?*\n3. **Esta puerta no se cierra.** Puedes volver cuando quieras: tu progreso queda guardado en tu navegador.\n\nUna última idea. Pascal decía que Dios deja \"suficiente luz para los que desean ver\". **Si algún día quieres ver, pídelo.** No pierdes nada.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Ver mis dudas en \"Pero ¿y…?\" → panel] · [Volver al inicio → inicio] · [Cerrar]"
  },
  "S1k": {
   "codigo": "S1k",
   "titulo": "Está bien. Tómate tu tiempo",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Ver mis dudas en \"Pero ¿y…?\"",
     "destino": "panel"
    },
    {
     "etiqueta": "Volver al inicio",
     "destino": "inicio"
    }
   ],
   "cuerpo": "Son cosas que tocan tu vida, tu familia y tu historia. No hay prisa.\n\nTres cosas antes de irte:\n\n1. **Tu duda** probablemente esté en el panel **\"Pero ¿y…?\"**. Échale un vistazo.\n2. **No nos creas a nosotros: compruébalo.** Lee el Evangelio de Juan con una sola pregunta en la cabeza: ¿quién es Jesús?\n3. **Esta puerta no se cierra.** Puedes volver cuando quieras: tu progreso queda guardado en tu navegador.\n\n\nUna última idea: **pregúntale a Dios.** Dile algo así: \"Si Jesús es quien dijo ser, quiero saberlo\". Pocas oraciones son tan honestas.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Ruta K0",
     "texto": "En tu caso, lee también **Gálatas** y **Hebreos 7 a 10**, en tu propia Biblia católica. Son cortos, y hablan justo de lo que has visto aquí."
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Ver mis dudas en \"Pero ¿y…?\" → panel] · [Volver al inicio → inicio]"
  },
  "S2": {
   "codigo": "S2",
   "titulo": "Investiga a Jesús de primera mano",
   "tipo": "texto con plan descargable",
   "botones": [
    {
     "etiqueta": "Empezar hoy: leer Marcos 1",
     "destino": "enlace a la Biblia en línea"
    }
   ],
   "cuerpo": "Te proponemos un experimento honesto. Dura **7 días** y unos **15 minutos al día**.\n\n**Cada día:**\n1. Lee el fragmento del **Evangelio de Marcos** que toca. Es el más corto y el más antiguo, y se lee como una crónica.\n2. Antes de leer, di con sinceridad, aunque no sepas si alguien escucha:\n   > **\"Dios, no sé si estás ahí. Si existes, muéstramelo. Y si Jesús es quien dijo ser, dame la fe para creerlo.\"**\n\n| Día | Lectura | Qué buscar |\n|---|---|---|\n| 1 | Marcos 1-2 | ¿Con qué autoridad habla y actúa? |\n| 2 | Marcos 3-4 | ¿Qué piensa su propia familia de él? ¿Qué enseñan sus historias? |\n| 3 | Marcos 5-6 | ¿Cómo trata a los que sufren? |\n| 4 | Marcos 7-8 | La pregunta clave: \"¿Quién decís que soy?\" (8:29) |\n| 5 | Marcos 9-10 | ¿Qué dice que va a pasarle? |\n| 6 | Marcos 11-13 | ¿Qué acusaciones le hacen? |\n| 7 | Marcos 14-16 | La cruz y la tumba vacía |\n\n**Una promesa que puedes poner a prueba:** \"Me buscaréis y me hallaréis, porque me buscaréis de todo vuestro corazón.\" *(Jeremías 29:13)*\n\nEl astrónomo Allan Sandage, uno de los grandes cosmólogos del siglo XX, pasó gran parte de su vida sin fe y se hizo cristiano ya en su madurez. Buscar con honestidad no es de ingenuos.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [
    "**Fuente:** A. Sandage, \"A Scientist Reflects on Religious Belief\", *Truth* 1 (1985), pp. 53-54, donde cuenta su propio camino; anunció su fe cristiana ese mismo año, con unos 59 años. Sobre su conversión: Durbin, \"Negotiating the Boundaries of Science and Religion: The Conversion of Allan Sandage\", *Zygon* 38 (2003), pp. 71-84."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Descargar el plan (imagen para el móvil)] · [Empezar hoy: leer Marcos 1 → enlace a la Biblia en línea] · [Volver al inicio]"
  },
  "S2k": {
   "codigo": "S2k",
   "titulo": "Siete días a solas con Jesús",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Empezar hoy: leer Juan 1",
     "destino": "enlace a la Biblia en línea"
    }
   ],
   "cuerpo": "Te proponemos algo sencillo: **7 días**, unos **20 minutos al día**, el **Evangelio de Juan** y tú. Sin nosotros en medio.\n\nAntes de leer, dile a Dios, con estas palabras o con las tuyas:\n\n> **\"Dios, quiero conocerte de verdad, no de oídas. Muéstrame en estas páginas quién es Jesús. Y si me está llamando, ayúdame a responder.\"**\n\n| Día | Lectura | Qué buscar |\n|---|---|---|\n| 1 | Juan 1-3 | ¿Quién es Jesús, según Juan? ¿Qué es nacer de nuevo? |\n| 2 | Juan 4-5 | ¿A quién se acerca? ¿Le pide algo antes de acercarse? |\n| 3 | Juan 6-7 | ¿Qué hay que hacer para agradar a Dios? (6:28-29) |\n| 4 | Juan 8-9 | ¿Qué dice de sí mismo? |\n| 5 | Juan 10-11 | ¿Qué hace el buen pastor por los suyos? |\n| 6 | Juan 12-17 | ¿Qué les promete a los que lo aman? |\n| 7 | Juan 18-21 | La cruz, la tumba vacía y las dudas de Tomás |\n\n\n**Una promesa que puedes poner a prueba:** \"Me buscaréis y me hallaréis, porque me buscaréis de todo vuestro corazón.\" *(Jeremías 29:13)*",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Ruta K0",
     "texto": "Úsalo con tu propia Biblia católica. Y cuando termines Juan, sigue con **Hebreos**: cuenta cuántas veces dice que Jesús lo hizo 'una vez' o 'una vez para siempre'."
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Empezar hoy: leer Juan 1 → enlace a la Biblia en línea]"
  },
  "S3": {
   "codigo": "S3",
   "titulo": "¿Qué significa seguir a Jesús?",
   "tipo": "texto (3 pantallas)",
   "botones": [
    {
     "etiqueta": "Continuar",
     "destino": "S3b"
    },
    {
     "etiqueta": "Continuar",
     "destino": "S3c"
    }
   ],
   "cuerpo": "No es apuntarte a un club ni cumplir una lista de normas. Es una **relación**: confiar en Jesús como **Salvador** (el que pagó por ti) y como **Señor** (el que ahora guía tu vida).\n\nJesús lo resumió en dos palabras: \"**arrepentíos, y creed**\" *(Marcos 1:15)*.\n- **Arrepentirse** es dar media vuelta: reconocer que vas en la dirección equivocada y volver a casa, como el hijo de la historia.\n- **Creer** es confiar, apoyar todo tu peso en Él, como quien se sienta en una silla.\n\nNo tienes que ordenar tu vida primero. Vienes como estás. **Él se encarga del resto.**",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Ruta K0",
     "texto": "Quizá llevas toda la vida creyendo en Jesús. Entonces, ¿qué cambia? **En qué te apoyas.** Ya no en lo que haces por Él, sino en lo que Él hizo por ti."
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Continuar → S3b] / [Continuar → S3c]"
  },
  "S3b": {
   "codigo": "S3b",
   "titulo": "Si quieres, puedes decírselo ahora",
   "tipo": "texto (3 pantallas)",
   "botones": [
    {
     "etiqueta": "Lo he hecho",
     "destino": "S3c"
    },
    {
     "etiqueta": "Todavía no; quiero pensarlo",
     "destino": "S2"
    }
   ],
   "cuerpo": "No hay palabras mágicas. Dios mira el corazón, no la fórmula. Pero si te ayuda, puedes decirle algo así, en voz alta o en silencio:\n\n> *\"Jesús: reconozco que me he alejado de Dios y que no puedo arreglarlo solo. Creo que eres Dios hecho hombre, que moriste en mi lugar y que resucitaste. Gracias. Te recibo como mi Salvador y quiero seguirte como mi Señor. Enséñame a vivir contigo. Amén.\"*\n\n\"Si confesares con tu boca que Jesús es el Señor, y creyeres en tu corazón que Dios le levantó de los muertos, serás salvo.\" *(Romanos 10:9)*",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Ruta K0",
     "texto": "Seguramente ya has orado muchas veces. Puedes añadir algo así, con tus palabras: *Jesús, hoy dejo de apoyarme en mis méritos. Confío solo en lo que hiciste en la cruz. Gracias porque puedo hablarte directamente.*"
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": []
  },
  "S3c": {
   "codigo": "S3c",
   "titulo": "Bienvenido a casa",
   "tipo": "texto (3 pantallas)",
   "botones": [],
   "cuerpo": "Si lo dijiste de verdad, **el Padre ya corrió a abrazarte**. Hay fiesta en el cielo por ti *(Lucas 15:7)*.\n\nNo es el final de nada; es el principio. Cuatro pasos sencillos:\n\n1. **Habla con Dios cada día.** Orar es eso: hablar con Él con sinceridad.\n2. **Lee la Biblia.** Empieza por el **Evangelio de Juan**, un capítulo al día.\n3. **Busca una iglesia cristiana** donde se enseñe la Biblia y se predique a Cristo. Nadie crece solo. Si no sabes cuál, en \"**Pero ¿y…?**\" busca \"iglesias\".\n4. **Cuéntaselo a alguien** de confianza.\n\nY una seguridad para los días de duda: tu salvación no depende de lo fuerte que te sientas, sino de **lo que Jesús ya hizo**. \"Os he escrito… para que **sepáis** que tenéis vida eterna\" *(1 Juan 5:13)*.",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [
    {
     "cond": "Ruta K0",
     "texto": "No tienes que pelearte con nadie ni borrar tu historia. Honra a tu familia, habla hoy con Jesús y, cuando puedas, **visita una iglesia donde se enseñe la Biblia**. Ve a escuchar, y compruébalo todo, como los de Berea."
    }
   ],
   "casillas": [],
   "hechos": [],
   "teorias": []
  },
  "SF": {
   "codigo": "SF",
   "titulo": "Despedida (en las tres salidas, al pie)",
   "tipo": "pie fijo",
   "botones": [],
   "cuerpo": "> **Te deseamos el cielo.** 🕊\n> *Si esta página te hizo pensar, compártela con alguien con quien puedas hablar de ella.*",
   "opciones": [],
   "comun": "",
   "desplegables": [],
   "fuentes": [],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": []
  },
  "N1": {
   "codigo": "N1",
   "titulo": "¿Por qué hay tantas iglesias cristianas?",
   "tipo": "texto",
   "botones": [
    {
     "etiqueta": "Volver al inicio",
     "destino": "inicio"
    }
   ],
   "cuerpo": "Es una duda muy razonable. Si Jesús es uno, ¿por qué bautistas, pentecostales, metodistas, luteranos…?\n\n**Hay cuatro motivos principales:**\n1. **La historia.** En 1054 se separaron la Iglesia de Oriente (ortodoxa) y la de Occidente (católica). En el siglo XVI, la Reforma pidió volver a la Biblia, y de ahí nacieron las iglesias protestantes o evangélicas.\n2. **Los países y las lenguas.** Cada lugar fue formando sus propias iglesias, sin estar peleadas entre sí.\n3. **Los desacuerdos en temas secundarios:** a qué edad bautizar, cómo organizarse, cómo es el culto.\n4. **El orgullo humano.** A veces, simplemente, nos peleamos. Y eso está mal.\n\nYa pasaba al principio. Unos decían \"yo soy de Pablo\" y otros \"yo de Apolos\", y Pablo respondió: \"**¿Acaso está dividido Cristo?**\" *(1 Corintios 1:12-13)*.\n\n**La mayoría comparte lo central:** hay un solo Dios; Jesús es Dios hecho hombre; murió por nuestros pecados y resucitó.\n\nLas ramas son muchas. **El tronco es Cristo.**",
   "opciones": [],
   "comun": "",
   "desplegables": [
    {
     "titulo": "¿Es verdad que hay más de 40.000?",
     "cuerpo": "Es una cifra real, pero engaña. El centro de estudios que la calcula (unas **47.000**) cuenta cada denominación **una vez por cada país** donde está. Una misma iglesia presente en 100 países suma 100. Las grandes familias son muchas menos: ortodoxos, católicos, luteranos, reformados, anglicanos, bautistas, metodistas, pentecostales y algunas más."
    },
    {
     "titulo": "¿En qué se diferencian las más conocidas?",
     "cuerpo": "- **Bautistas:** bautizan solo a quien ya cree y lo pide. Cada iglesia local se gobierna a sí misma.\n- **Pentecostales:** insisten en la acción del Espíritu Santo hoy: sanidades, lenguas, un culto muy expresivo.\n- **Metodistas:** nacieron con John Wesley; insisten en una vida transformada y en servir a los demás.\n- **Presbiterianos o reformados:** insisten en la grandeza de Dios y los gobierna un grupo de ancianos.\n- **Luteranos:** nacieron con Martín Lutero; insisten en que Dios nos salva por gracia, mediante la fe.\n\nEn casi todas oirás lo mismo sobre **quién es Jesús**."
    },
    {
     "titulo": "¿Y la Iglesia católica?",
     "cuerpo": "Compartimos mucho: un solo Dios, Jesús verdadero Dios y verdadero hombre, su muerte y su resurrección. Las diferencias son importantes: si la Biblia está por encima de la tradición, si basta con Jesús como mediador o se acude también a María y a los santos, y cómo recibimos la salvación. Si eres católico, en la pantalla de inicio hay un recorrido pensado para ti, **con la Biblia en la mano**."
    },
    {
     "titulo": "¿Y los testigos de Jehová o los mormones?",
     "cuerpo": "Muchos son personas sinceras y entregadas. Pero aquí la diferencia **no es secundaria**: es sobre quién es Jesús. Los testigos de Jehová enseñan que fue creado por Dios y que no es el Dios todopoderoso. Los mormones no aceptan la Trinidad del credo antiguo y añaden otros libros a la Biblia. La pregunta clave es siempre la misma: \"Y vosotros, **¿quién decís que soy yo?**\" *(Mateo 16:15)*."
    },
    {
     "titulo": "¿Y cómo elijo una iglesia?",
     "cuerpo": "No busques la perfecta: no existe. Busca una donde:\n- **Jesús** sea el centro, y no el pastor.\n- Se enseñe **la Biblia** y puedas comprobar en ella lo que te dicen *(Hechos 17:11)*.\n- Se note **el amor**: \"En esto conocerán todos que sois mis discípulos, si tuviereis amor los unos con los otros\" *(Juan 13:35)*.\n- Puedas **preguntar** sin que te callen, y marcharte sin amenazas.\n\nDesconfía si te presionan con el dinero, te prometen milagros a cambio de ofrendas o te apartan de tu familia."
    },
    {
     "titulo": "¿Qué piensa Jesús de tanta división?",
     "cuerpo": "La noche antes de morir pidió por nosotros: \"para que **todos sean uno**… para que el mundo crea que tú me enviaste\" *(Juan 17:21)*. No hemos estado a la altura, y lo lamentamos. Pero que los hijos discutan no significa que **el Padre** no exista."
    }
   ],
   "fuentes": [
    "**Fuentes:**\n- Cifra de denominaciones: [tabla anual del Center for the Study of Global Christianity](https://omsc.ptsem.edu/the-annual-statistical-table), que estima unas 47.000.\n- [Cisma de Oriente y Occidente](https://en.wikipedia.org/wiki/East%E2%80%93West_Schism) y [Reforma](https://en.wikipedia.org/wiki/Reformation).\n- [Credo de Nicea](https://en.wikipedia.org/wiki/Nicene_Creed): lo aceptan católicos, ortodoxos y gran parte del protestantismo."
   ],
   "variantes": [],
   "casillas": [],
   "hechos": [],
   "teorias": [],
   "botones_txt": "[Volver al inicio → inicio]"
  }
 },
 "orden": [
  "INICIO",
  "INICIO2",
  "A0",
  "A0b",
  "A1",
  "A2a",
  "A2b",
  "A2c",
  "A3",
  "A4",
  "A4b",
  "A5",
  "A5b",
  "A7",
  "A8",
  "A8b",
  "A9",
  "H0",
  "H1",
  "H2",
  "H2b",
  "H3",
  "H4",
  "H5",
  "H6",
  "H6b",
  "H7",
  "H8",
  "L0",
  "L1",
  "L2",
  "L3",
  "L4",
  "L5",
  "L6",
  "L7",
  "L8",
  "X0",
  "X1",
  "X2",
  "X3",
  "X4",
  "X5",
  "B1",
  "B1b",
  "B2",
  "B3a",
  "B3b",
  "B3c",
  "B3d",
  "B3e",
  "B3f",
  "B4a",
  "B4b",
  "B4c",
  "B5",
  "R0",
  "R1",
  "R2",
  "R2b",
  "R3",
  "R4",
  "R5",
  "R6",
  "R7",
  "E0",
  "E1",
  "E2",
  "E3a",
  "E3b",
  "E3c",
  "E4a",
  "E4b",
  "E4c",
  "E4d",
  "E5a",
  "E5b",
  "E6",
  "D0",
  "I1",
  "I2",
  "I3",
  "I4",
  "I5",
  "I6",
  "T1",
  "T2",
  "T3",
  "T4",
  "T5",
  "T6",
  "O1",
  "O2",
  "O3",
  "O4",
  "O5",
  "K0",
  "K1",
  "K2",
  "K3",
  "K4",
  "K5",
  "K6",
  "K7",
  "K8",
  "K8b",
  "K9",
  "K9b",
  "K10",
  "V0",
  "V1",
  "V2a",
  "V2b",
  "V2c",
  "V2d",
  "V3",
  "V4a",
  "V4b",
  "V4c",
  "V5",
  "V6",
  "V7",
  "V8",
  "Y0",
  "Y1",
  "Y2",
  "Y3a",
  "Y3b",
  "Y3c",
  "Y4",
  "Y5",
  "Y6",
  "Y7",
  "Y7b",
  "Y8",
  "F0",
  "F1",
  "F2",
  "F3",
  "F4",
  "F5",
  "F6",
  "F7",
  "F8",
  "J0",
  "J1",
  "J2",
  "J3",
  "J3a",
  "J3b",
  "J3c",
  "J3d",
  "J3e",
  "J4",
  "J4b",
  "J5",
  "J5b",
  "J6",
  "J6b",
  "J6c",
  "J7",
  "J8",
  "S0",
  "S1",
  "S1k",
  "S2",
  "S2k",
  "S3",
  "S3b",
  "S3c",
  "SF",
  "N1"
 ],
 "alias": {
  "A6": "A5b",
  "H4e": "H4",
  "J6d": "J6c"
 },
 "panel": {
  "pie": "¿No encuentras tu pregunta? Es normal: no tenemos todas las respuestas. Pero sí te animamos a hacérsela a Dios directamente, y a un cristiano que sepa escuchar.",
  "categorias": [
   {
    "titulo": "¿Existe Dios?",
    "items": [
     {
      "id": "P1",
      "titulo": "¿Quién creó a Dios?",
      "etiquetas": "causa, creador, origen",
      "cuerpo": "Buena pregunta, y tiene respuesta. Solo necesita una causa **lo que empieza a existir**. El universo empezó; Dios, por definición, no empezó: no es un ser más dentro de la cadena, sino el origen de la cadena. Preguntar quién lo creó es como preguntar qué hay al norte del Polo Norte. Y fíjate: el ateo también cree que algo es eterno (la materia, las leyes). La pregunta no es si hay algo eterno, sino **qué es**: ¿materia ciega o una mente?",
      "ver": [
       "A2c"
      ],
      "fuentes": []
     },
     {
      "id": "P2",
      "titulo": "\"Soy ateo de miles de dioses; tú lo eres de todos menos uno\"",
      "etiquetas": "Zeus, dioses, mitología, uno más",
      "cuerpo": "Zeus, Thor o Ra eran seres **dentro** del universo: nacían, tenían padres, peleaban entre sí. El Dios de la Biblia es otra cosa: no es un ser más en la lista, sino **el fundamento de que exista algo**. No es lo mismo dejar de creer en un personaje que preguntarse por qué hay universo. Y no defendemos \"cualquier dios\", sino al que se dio a conocer en Jesús y resucitó.",
      "ver": [],
      "fuentes": []
     },
     {
      "id": "P3",
      "titulo": "\"Si no se puede demostrar científicamente, no lo creo\"",
      "etiquetas": "ciencia, prueba, demostrar, cientificismo",
      "cuerpo": "Esa misma frase **no se puede demostrar científicamente**: se refuta a sí misma. Además, creemos con buenas razones muchas cosas que no se prueban en un laboratorio: que Julio César existió, que tu madre te quiere, que la tortura está mal, que la lógica funciona. Con Dios pasa algo parecido: **hay evidencias, aunque no sea evidente**. Sabes que tu padre es tu padre por muchos indicios, no por un teorema.",
      "ver": [
       "A0",
       "A6"
      ],
      "fuentes": []
     },
     {
      "id": "P4",
      "titulo": "\"Si Dios existe, que se me aparezca\"",
      "etiquetas": "señal, aparición, milagro, pruebas",
      "cuerpo": "Entendemos el deseo. Pero piensa: mucha gente **vio** a Jesús hacer milagros, y aun así algunos lo crucificaron. Jesús lo dijo: \"tampoco se persuadirán aunque alguno se levantare de los muertos\" *(Lucas 16:31)*. Una aparición se puede explicar de mil maneras al día siguiente. Además, Dios no busca súbditos aplastados por la evidencia, sino hijos que lo amen libremente. Y, según el cristianismo, **ya se apareció**: se hizo hombre y resucitó.",
      "ver": [
       "B4a"
      ],
      "fuentes": []
     },
     {
      "id": "P5",
      "titulo": "\"La ciencia ya explicó todo. Darwin hizo innecesario a Dios\"",
      "etiquetas": "evolución, Darwin, ciencia, Big Bang",
      "cuerpo": "La ciencia explica **cómo** funcionan las cosas; Dios responde **por qué hay algo** que funcione. Entender cómo funciona un motor de combustión no demuestra que Henry Ford no existió. Mecanismo y autor no compiten. La evolución, sea cual sea su alcance, no explica por qué existe un universo, por qué tiene leyes ajustadas ni por qué nuestra mente puede entenderlas. Por eso esta página **no necesita pelear contra la evolución**.",
      "ver": [
       "A3",
       "A4"
      ],
      "fuentes": []
     },
     {
      "id": "P6",
      "titulo": "\"La fe es creer sin pruebas\"",
      "etiquetas": "fe ciega, creer, razón",
      "cuerpo": "Hay fe ciega, religiosa **y** no religiosa. Pero la fe bíblica no es eso: es **confianza basada en evidencias**. Como la que tienes en tu pareja: no la tienes por un teorema, sino por mil señales. Los evangelios se presentan como testimonios de testigos (\"lo que hemos visto y oído\", 1 Juan 1:3), y Lucas dice que escribió \"después de haber investigado con diligencia todas las cosas desde su origen\" *(Lucas 1:3)*.",
      "ver": [],
      "fuentes": []
     },
     {
      "id": "P7",
      "titulo": "\"Crees porque lo necesitas\"",
      "etiquetas": "muleta, consuelo, autosugestión, psicología",
      "cuerpo": "Que necesites algo no lo hace real… pero tampoco lo hace falso. Y, curiosamente, las necesidades suelen señalar cosas que existen: tienes sed y existe el agua; hambre y existe la comida. ¿Sería el anhelo de eternidad la única excepción? Además, el argumento funciona en las dos direcciones: también se puede **no creer porque se necesita** que Dios no exista. Lo importante no es qué necesitamos, sino **qué es verdad**.",
      "ver": [
       "B4b",
       "B4c"
      ],
      "fuentes": []
     },
     {
      "id": "P8",
      "titulo": "\"Me gustaría creer, pero no puedo\"",
      "etiquetas": "dudas, creer, querer creer",
      "cuerpo": "Es más común de lo que crees, y muy honesto. **Creer es un verbo: se practica.** Prueba algo: durante unos días, lee un evangelio y habla con Dios **como si** existiera: \"No sé si estás ahí. Si estás, dame la fe.\" Muchos que hoy creen empezaron así. Y hay una promesa: \"me buscaréis y me hallaréis, porque me buscaréis de todo vuestro corazón\" *(Jeremías 29:13)*.",
      "ver": [
       "S2"
      ],
      "fuentes": []
     },
     {
      "id": "P9",
      "titulo": "\"Si Dios ya sabe lo que voy a hacer, no soy libre\"",
      "etiquetas": "libertad, predestinación, destino, omnisciencia",
      "cuerpo": "Saber algo no es **causarlo**. Si hoy sabes quién marcó un gol ayer, tu conocimiento no le quitó libertad al que lo marcó. Dios no está dentro del tiempo como nosotros: para Él todo es presente. Que conozca tus decisiones no significa que las tome por ti.",
      "ver": [],
      "fuentes": []
     },
     {
      "id": "P10",
      "titulo": "\"¿Y si apostaste por el dios equivocado?\"",
      "etiquetas": "Pascal, apuesta, otras religiones",
      "cuerpo": "La \"apuesta de Pascal\" no prueba nada: es una invitación a **tomarse en serio** la pregunta. Y entre todas las opciones, el cristianismo es de los pocos que se apoya en **un hecho histórico comprobable**: la resurrección. \"Si Cristo no resucitó… vana es también vuestra fe\" *(1 Corintios 15:14)*. No te pedimos que apuestes a ciegas, sino que **investigues**.",
      "ver": [
       "J4"
      ],
      "fuentes": []
     },
     {
      "id": "P11",
      "titulo": "\"Si hay vida en otros planetas, el cristianismo se cae\"",
      "etiquetas": "extraterrestres, alienígenas, otros mundos",
      "cuerpo": "No se cae. La Biblia no dice que no exista vida en otros lugares; dice que Dios creó **todo**, las cosas \"visibles e invisibles\" *(Colosenses 1:16)*. Si hubiera vida en otros planetas, también sería obra suya. Hoy no hay evidencia de vida inteligente fuera de la Tierra, pero la fe cristiana no depende de eso.",
      "ver": [],
      "fuentes": []
     }
    ]
   },
   {
    "titulo": "El mal y el sufrimiento",
    "items": [
     {
      "id": "P12",
      "titulo": "\"Si Dios es bueno y todopoderoso, ¿por qué hay tanto sufrimiento?\"",
      "etiquetas": "mal, dolor, sufrimiento, injusticia, muerte",
      "cuerpo": "Es la pregunta más seria, y **no tenemos todas las respuestas**. Pero hay cuatro cosas que pensar:\n1. Dios no mira desde el balcón: **entró en el dolor** en la cruz.\n2. Tu indignación presupone que hay un bien real.\n3. El amor necesita libertad, y mucho mal nace de su mal uso.\n4. La historia no ha terminado: Dios promete justicia y \"enjugará toda lágrima\".",
      "ver": [
       "H4",
       "J5b"
      ],
      "fuentes": []
     },
     {
      "id": "P13",
      "titulo": "\"Recé y Dios no me lo concedió\"",
      "etiquetas": "oración, no escucha, pedí, murió",
      "cuerpo": "Lo sentimos de verdad, sobre todo si se trataba de alguien que querías. Un buen padre responde de tres maneras: \"sí\", \"sí, pero más tarde\" y \"no, porque te daré algo mejor\". Y desde dentro de la pecera, el pez no ve lo que hay fuera del agua. Jesús mismo pidió \"pase de mí esta copa\", y la respuesta fue no *(Mateo 26:39)*. **Dios sabe lo que es que no te concedan lo que pides.**",
      "ver": [
       "H4e"
      ],
      "fuentes": []
     },
     {
      "id": "P14",
      "titulo": "\"Dios sería un tirano. El cielo sería una Corea del Norte eterna\"",
      "etiquetas": "tirano, dictador, controlador, obediencia",
      "cuerpo": "Esa imagen tiene un origen muy antiguo: la serpiente del Génesis pintó a Dios como alguien que **te quiere quitar algo** *(Génesis 3:1-5)*. Pero mira a Jesús: \"ya no os llamaré siervos… os he llamado **amigos**\" *(Juan 15:15)*. Ningún dictador muere por sus enemigos. **El Dios de la Biblia, sí.** Y en la historia del hijo pródigo, el padre no espera al hijo para castigarlo: **corre a abrazarlo**.",
      "ver": [
       "H7",
       "J8"
      ],
      "fuentes": []
     },
     {
      "id": "P15",
      "titulo": "\"El Edén fue una trampa: como dejar veneno al alcance de un niño\"",
      "etiquetas": "Adán, Eva, Edén, árbol, libre albedrío",
      "cuerpo": "La analogía falla en algo importante: Adán no era un niño ignorante, y Dios le **advirtió con claridad**. El amor necesita libertad real: si no puedes decir \"no\", tu \"sí\" no vale nada. Y Dios no abandonó a la humanidad después de la caída: **vino Él mismo a pagar el precio**.",
      "ver": [],
      "fuentes": []
     },
     {
      "id": "P16",
      "titulo": "\"Los cristianos solo obedecen por miedo al infierno\"",
      "etiquetas": "miedo, castigo, infierno, motivación",
      "cuerpo": "Si es así, algo se ha entendido mal. El motor cristiano no es el miedo, sino el **amor**: \"Nosotros le amamos a él, porque **él nos amó primero**\" *(1 Juan 4:19)*. El infierno es real en la Biblia, pero no es una amenaza para manipular: es la consecuencia de rechazar a Dios. Esta página no quiere que creas por miedo, sino porque **es verdad** y porque **eres amado**.",
      "ver": [],
      "fuentes": []
     }
    ]
   },
   {
    "titulo": "Jesús y la Biblia",
    "items": [
     {
      "id": "P17",
      "titulo": "\"Jesús nunca existió\"",
      "etiquetas": "existencia, histórico, mito",
      "cuerpo": "Es una postura que prácticamente **ningún historiador** sostiene hoy, sea creyente o no. Lo mencionan fuentes no cristianas del siglo I y principios del II: Tácito, Flavio Josefo y Plinio el Joven. El agnóstico Bart Ehrman, gran especialista en el tema, escribió un libro entero para defender que existió.",
      "ver": [
       "J1",
       "J3a"
      ],
      "fuentes": []
     },
     {
      "id": "P18",
      "titulo": "\"Jesús es una copia de Horus, Mitra u otros mitos\"",
      "etiquetas": "Horus, Mitra, Zeus, paganos, copia, 25 de diciembre",
      "cuerpo": "Suena convincente en un video, pero no aguanta la revisión de las fuentes antiguas: datos como \"Horus nació de una virgen un 25 de diciembre y tuvo 12 discípulos\" **no aparecen en ellas**. Los especialistas, incluido el agnóstico Bart Ehrman, rechazan esas comparaciones. Además, los evangelios no empiezan \"érase una vez\": hablan de lugares, gobernantes y fechas concretas (\"en tiempos de Poncio Pilato\").",
      "ver": [
       "J3a",
       "L2"
      ],
      "fuentes": []
     },
     {
      "id": "P19",
      "titulo": "\"Los milagros son imposibles: violan las leyes de la naturaleza\"",
      "etiquetas": "milagros, Hume, leyes naturales, resurrección",
      "cuerpo": "Las leyes naturales describen **lo que pasa normalmente** si nadie interviene. No prohíben que alguien intervenga. C. S. Lewis lo explicaba así: si dejo 2 + 2 monedas en un cajón y al día siguiente hay 3, no se rompió la aritmética; alguien metió la mano. **Si Dios existe, los milagros son posibles.** La pregunta es si ocurrieron, y eso se investiga.",
      "ver": [
       "J4"
      ],
      "fuentes": []
     },
     {
      "id": "P64",
      "titulo": "\"Otras religiones también tienen milagros y mártires\"",
      "etiquetas": "milagros, mártires, otras religiones, apóstoles, testigos, resurrección",
      "cuerpo": "Es verdad, y no decimos que los demás mientan. Un mártir demuestra **sinceridad**, no que su fe sea cierta. Por eso proponemos hacerles a todos las mismas preguntas: ¿cuánto tardó en contarse?, ¿lo vio uno solo o varios?, ¿convenció a algún enemigo?, ¿qué ganaron con contarlo? La resurrección responde bien a las cuatro. Haz la prueba con cualquier otro caso, con la misma seriedad.",
      "ver": [
       "J4b",
       "J4"
      ],
      "fuentes": []
     },
     {
      "id": "P20",
      "titulo": "\"La Biblia está llena de contradicciones\"",
      "etiquetas": "contradicciones, errores, evangelios distintos",
      "cuerpo": "Muchas supuestas contradicciones son **diferencias de perspectiva** normales entre testigos. De hecho, si cuatro relatos coincidieran palabra por palabra, sospecharíamos que se copiaron. Los detalles cambian; **el núcleo coincide**: Jesús enseñó, murió crucificado, la tumba apareció vacía y sus discípulos lo vieron vivo. Si tienes una contradicción concreta en mente, vale la pena mirarla en su contexto.",
      "ver": [],
      "fuentes": []
     },
     {
      "id": "P21",
      "titulo": "\"La Biblia la escribieron hombres\"",
      "etiquetas": "autores, inspiración, manipulada, Constantino",
      "cuerpo": "Sí, y la Biblia no lo esconde: tiene autores con nombre, estilo y época. La pregunta es si **Dios habló a través de ellos**. Una buena forma de empezar es tratar los evangelios como cualquier documento histórico y ver si su testimonio sobre Jesús se sostiene.",
      "ver": [
       "J1",
       "J4"
      ],
      "fuentes": []
     },
     {
      "id": "P22",
      "titulo": "\"¿Y la violencia del Antiguo Testamento?\"",
      "etiquetas": "violencia, guerras, amalecitas, cananeos, genocidio",
      "cuerpo": "Es una **dificultad real** y no vamos a esquivarla. Algunas claves ayudan: eran juicios concretos tras siglos de advertencias, y el lenguaje de guerra de la época era muy exagerado. Además, la Biblia muestra una revelación que **culmina en Jesús**, que mandó amar a los enemigos. Aun así, quedan preguntas difíciles. Pero esta duda no decide si Dios existe ni si Jesús resucitó: eso se investiga por separado.",
      "ver": [],
      "fuentes": []
     },
     {
      "id": "P23",
      "titulo": "\"El Dios del Antiguo Testamento no es el mismo que el del Nuevo\"",
      "etiquetas": "Antiguo Testamento, Nuevo Testamento, Dios enfadado",
      "cuerpo": "Es el mismo Dios, que se va dando a conocer **poco a poco** y se revela del todo en Jesús: \"El que me ha visto a mí, ha visto al Padre\" *(Juan 14:9)*. Ya en el Antiguo Testamento Dios se presenta como \"misericordioso y piadoso; tardo para la ira, y grande en misericordia\" *(Éxodo 34:6)*. Y Jesús dijo que no vino a abolir lo anterior, sino a **cumplirlo** *(Mateo 5:17)*.",
      "ver": [],
      "fuentes": []
     },
     {
      "id": "P24",
      "titulo": "\"¿Y los que vivieron miles de años antes de Jesús?\"",
      "etiquetas": "antes de Cristo, 98.000 años, justicia, los que nunca oyeron",
      "cuerpo": "Es una pregunta justa. Dos cosas:\n- **Dios juzga a cada uno según la luz que tuvo** *(Romanos 2:14-16)*. Nadie será juzgado por lo que no pudo conocer.\n- Según las estimaciones de los demógrafos, **más de la mitad** de los seres humanos que han existido nacieron **después** de Cristo. Jesús llegó en un momento que permitió que su mensaje se extendiera por todo el mundo.",
      "ver": [],
      "fuentes": [
       "**Fuente:** Population Reference Bureau, \"How Many People Have Ever Lived on Earth?\" (2022)."
      ]
     },
     {
      "id": "P60",
      "titulo": "\"La Biblia es un cuento de hadas\"",
      "etiquetas": "cuento, hadas, mito, leyenda, fábula, ficción, inventado, Papá Noel, Santa Claus, dragones",
      "cuerpo": "Los cuentos empiezan con \"érase una vez, en un reino lejano\". Lucas sitúa su historia \"en el año decimoquinto del imperio de Tiberio César, siendo gobernador de Judea Poncio Pilato\" *(Lucas 3:1)*. Y hay una piedra del siglo I con el nombre de Pilato. Eso no demuestra los milagros, pero sí que no estás ante un reino imaginario. Sus autores conocían la diferencia: decían no seguir \"**fábulas artificiosas**\" *(2 Pedro 1:16)*.",
      "ver": [
       "L2",
       "L3",
       "X2"
      ],
      "fuentes": []
     },
     {
      "id": "P61",
      "titulo": "\"¿Hay algo de la Biblia que se haya comprobado?\"",
      "etiquetas": "arqueología, pruebas, hallazgos, descubrimientos, evidencia, historia, excavaciones, David, Pilato, Ezequías",
      "cuerpo": "Sí, bastante. Se han identificado en inscripciones antiguas **53 personas del Antiguo Testamento**. Se puede caminar por un túnel bajo Jerusalén como el que la Biblia atribuye al rey Ezequías. Han aparecido la piedra de Pilato y el estanque de Siloé. Y un rollo de Isaías copiado más de cien años antes de Jesús. La arqueología no puede demostrar un milagro, pero sí confirmar **personas, lugares y sucesos**.",
      "ver": [
       "X1",
       "X2",
       "X3"
      ],
      "fuentes": []
     },
     {
      "id": "P62",
      "titulo": "\"¿Es auténtica la Sábana Santa?\"",
      "etiquetas": "sábana santa, síndone, sudario, Turín, carbono 14, reliquia, manto",
      "cuerpo": "**No se sabe con certeza.** El carbono 14 la fechó en 1988 entre 1260 y 1390, y los especialistas en ese método mantienen el resultado. Otros investigadores lo critican, y un estudio de 2022 la ve compatible con unos 2.000 años, aunque pide más análisis. Tampoco hay una explicación aceptada por todos de cómo se formó la imagen. Por eso **no la usamos como prueba**: la fe cristiana se apoya en Jesús, no en una tela.",
      "ver": [
       "X4"
      ],
      "fuentes": []
     },
     {
      "id": "P63",
      "titulo": "\"¿De verdad encontraron el arca de Noé?\"",
      "etiquetas": "arca, Noé, diluvio, Ararat, Turquía, Durupinar, madera, barco",
      "cuerpo": "**Todavía no se puede decir que sí.** En Turquía hay una formación con forma de barco y un tamaño parecido al del Génesis. En 2026 se sacó madera quemada que, según el grupo que investiga, es de entre el 2410 y el 2193 a. C. Pero faltan otros laboratorios y un estudio revisado, y los geólogos la ven como una formación natural. Es interesante seguirlo; **darlo por demostrado sería engañarte**.",
      "ver": [
       "X4"
      ],
      "fuentes": []
     }
    ]
   },
   {
    "titulo": "Religión, Iglesia y otras creencias",
    "items": [
     {
      "id": "P25",
      "titulo": "\"La religión ha causado la mayoría de las guerras\"",
      "etiquetas": "guerras, violencia, cruzadas, fanatismo",
      "cuerpo": "Hay guerras religiosas, y es una vergüenza. Pero los historiadores las sitúan en una **pequeña minoría**: la *Encyclopedia of Wars* recoge 1.763 guerras, y en su índice solo unas 120 figuran como religiosas: **menos del 7 %**. Y el siglo XX mostró que los regímenes que eliminaron a Dios (Stalin, Mao, Pol Pot) causaron millones de muertos. Quien mata en nombre de Cristo **desobedece** a Cristo: \"Vuelve tu espada a su lugar\" *(Mateo 26:52)*.",
      "ver": [
       "H3"
      ],
      "fuentes": [
       "**Fuente:** C. Phillips y A. Axelrod, *Encyclopedia of Wars* (2004), 3 vols.; recuento de su índice por el historiador A. Holt, \"Counting 'Religious Wars' in the Encyclopedia of Wars\" (2018): 121 entradas, un 6,9 %."
      ]
     },
     {
      "id": "P26",
      "titulo": "\"Los cristianos son unos hipócritas\"",
      "etiquetas": "hipocresía, iglesia, curas, pastores, escándalos",
      "cuerpo": "Muchos lo somos, y lo decimos con vergüenza. Pero fíjate: **Jesús fue el crítico más duro de la hipocresía religiosa** *(Mateo 23)*. No juzgues a Jesús por sus malos imitadores. Él no dijo \"mírenlos a ellos\", sino \"**sígueme**\".",
      "ver": [
       "H3",
       "R0"
      ],
      "fuentes": []
     },
     {
      "id": "P27",
      "titulo": "\"La Iglesia siempre ha estado contra la ciencia\"",
      "etiquetas": "ciencia, Galileo, oscurantismo",
      "cuerpo": "Es un mito popular. Muchos fundadores de la ciencia moderna eran creyentes convencidos: Kepler, Newton, Maxwell… El Big Bang lo propuso por primera vez Georges Lemaître, físico y sacerdote. El caso Galileo fue real, pero mucho más complejo de lo que se suele contar. Y hoy hay científicos de primer nivel que son cristianos, como Francis Collins, que dirigió el Proyecto Genoma Humano.",
      "ver": [],
      "fuentes": []
     },
     {
      "id": "P28",
      "titulo": "\"Si hubieras nacido en la India, serías hindú\"",
      "etiquetas": "cultura, geografía, educación, nacimiento",
      "cuerpo": "Quizá. Pero de dónde viene una creencia no decide si es **verdad**. Y vale para todos: si hubieras nacido en otro lugar o en otra época, tampoco pensarías lo que piensas hoy, aunque seas ateo. La pregunta importante no es **dónde** naciste, sino **qué es verdad**. Además, el cristianismo ha crecido enormemente lejos de su cultura de origen: en África, en Asia, en América.",
      "ver": [
       "R3"
      ],
      "fuentes": []
     },
     {
      "id": "P29",
      "titulo": "\"Todas las religiones son caminos al mismo Dios\"",
      "etiquetas": "religiones, iguales, caminos, tolerancia, elefante",
      "cuerpo": "Es una idea amable, pero las religiones dicen cosas **incompatibles**. Por ejemplo, sobre Jesús: ¿es Dios o no?, ¿murió en la cruz o no? Pueden estar todas equivocadas, pero **no pueden tener razón todas a la vez**. Respetar a todos no obliga a pensar que todos dicen lo mismo: respetar es **tomarse en serio** lo que cada uno dice.",
      "ver": [
       "R3"
      ],
      "fuentes": []
     },
     {
      "id": "P30",
      "titulo": "\"Hablo con Dios directamente; no necesito una iglesia\"",
      "etiquetas": "iglesia, comunidad, institución",
      "cuerpo": "En parte tienes razón: Jesús abre el acceso **directo** a Dios *(1 Timoteo 2:5)*. Pero Jesús no formó solitarios: formó una **familia**. La Biblia pide \"no dejar de congregarnos\" *(Hebreos 10:25)*. No para cumplir, sino porque nadie crece solo. La iglesia, en el sentido bíblico, no es un edificio ni una institución: es **gente que sigue a Jesús junta**.",
      "ver": [],
      "fuentes": []
     },
     {
      "id": "P58",
      "titulo": "\"¿Por qué hay tantas iglesias cristianas diferentes?\"",
      "etiquetas": "iglesias, denominaciones, evangélicos, protestantes, bautistas, pentecostales, metodistas, luteranos, católicos, ortodoxos, división, sectas, 40.000",
      "cuerpo": "Por la historia (las separaciones de 1054 y del siglo XVI), porque cada país formó las suyas, por desacuerdos en temas secundarios y, a veces, **por nuestro orgullo**. Es un fallo nuestro: Jesús pidió \"que todos sean uno\" *(Juan 17:21)*. Pero la mayoría comparte **lo central**: un solo Dios, Jesús es Dios hecho hombre, murió por nuestros pecados y resucitó. Cambian las ramas; el tronco es Cristo. No empieces por \"¿qué iglesia?\", sino por \"**¿quién es Jesús?**\".",
      "ver": [
       "N1"
      ],
      "fuentes": []
     },
     {
      "id": "P59",
      "titulo": "\"¿Y cuál es la iglesia verdadera? ¿A cuál voy?\"",
      "etiquetas": "iglesia verdadera, elegir iglesia, secta, pastor, diezmo, dinero, congregarse, testigos de Jehová, mormones",
      "cuerpo": "Ninguna iglesia salva: **salva Jesús**. Y ninguna es perfecta. Busca una donde Él sea el centro, se enseñe la Biblia y puedas comprobar en ella lo que te dicen *(Hechos 17:11)*. Donde se note el amor *(Juan 13:35)* y puedas preguntar con libertad. Desconfía si te presionan con el dinero, si el líder no admite preguntas, si te alejan de tu familia o si enseñan que Jesús **no** es Dios.",
      "ver": [
       "N1"
      ],
      "fuentes": []
     }
    ]
   },
   {
    "titulo": "Pecado, cruz, infierno y diablo",
    "items": [
     {
      "id": "P31",
      "titulo": "\"¿Por qué tuvo que morir Jesús? ¿No podía Dios perdonar sin más?\"",
      "etiquetas": "cruz, sacrificio, perdón, redención",
      "cuerpo": "Si rompo tu lámpara y te pido perdón, me perdonas… pero **la lámpara sigue rota**: alguien tiene que pagarla. El mal deja una deuda real, y Dios, que es justo, no puede hacer como si no importara. En la cruz, **Dios no castigó a un tercero inocente: pagó Él mismo**, hecho hombre. Es el juez que baja del estrado y paga tu multa.",
      "ver": [
       "J6c",
       "J7"
      ],
      "fuentes": []
     },
     {
      "id": "P32",
      "titulo": "\"Un Dios de amor no mandaría a nadie al infierno\"",
      "etiquetas": "infierno, condenación, amor, castigo",
      "cuerpo": "El infierno no es Dios encerrando a quien quiere estar con Él, sino Dios **respetando** a quien no quiere: una eternidad sin Dios, y por tanto sin amor, sin bondad, sin belleza. C. S. Lewis decía que sus puertas \"están cerradas **por dentro**\". Y Dios hizo todo lo posible para que nadie vaya: **la cruz**. Es paciente, \"no queriendo que ninguno perezca\" *(2 Pedro 3:9)*.",
      "ver": [
       "J6d"
      ],
      "fuentes": []
     },
     {
      "id": "P33",
      "titulo": "\"Un castigo eterno por los errores de una vida es desproporcionado\"",
      "etiquetas": "eterno, infierno, justicia, proporción",
      "cuerpo": "La gravedad de una ofensa no depende solo del acto, sino también **de a quién** se ofende. Y el infierno no es una multa por \"unos cuantos errores\": es el estado de quien **rechaza para siempre** la fuente de todo bien. Con humildad: aquí hay misterio, y no todo nos ha sido revelado. Lo que sí sabemos es que **el juez es el mismo que murió por nosotros**.",
      "ver": [],
      "fuentes": []
     },
     {
      "id": "P34",
      "titulo": "\"El diablo es un invento medieval para meter miedo\"",
      "etiquetas": "diablo, demonio, Satanás, Lucifer, mal",
      "cuerpo": "Jesús hablaba de él con naturalidad, no como de un mito *(Mateo 4; Juan 8:44)*. Y el mal organizado y persistente de la historia cuesta explicarlo solo con \"errores\". Pero **no hay que tenerle miedo**: no es un \"dios del mal\" a la altura de Dios, como el yin y el yang; es una **criatura**, y ya fue derrotado en la cruz *(Colosenses 2:15)*.",
      "ver": [
       "J6d"
      ],
      "fuentes": []
     },
     {
      "id": "P35",
      "titulo": "\"Si Dios es todopoderoso, ¿por qué no destruye ya al diablo?\"",
      "etiquetas": "diablo, omnipotencia, tiempo, final",
      "cuerpo": "La batalla decisiva **ya se ganó**, en la cruz y la resurrección. Lo que queda es el final anunciado *(Apocalipsis 20:10)*. Mientras tanto, Dios da tiempo para que **nosotros** respondamos: \"es paciente para con nosotros, no queriendo que ninguno perezca\" *(2 Pedro 3:9)*. Y con honestidad: no todo nos ha sido revelado.",
      "ver": [],
      "fuentes": []
     },
     {
      "id": "P36",
      "titulo": "\"Lucifer es más interesante. Fue la primera víctima de Dios\"",
      "etiquetas": "Lucifer, Satanás, rebelde, literatura, víctima",
      "cuerpo": "En la literatura el villano seduce **porque miente bien**. \"No es tan malo como lo pintan\" es justo lo que diría quien la Biblia llama \"padre de mentira\" *(Juan 8:44)*, que \"se disfraza como ángel de luz\" *(2 Corintios 11:14)*. No es una víctima: lo recibió todo y eligió \"no serviré\". La única víctima inocente de esta historia es **Cristo**.",
      "ver": [],
      "fuentes": []
     },
     {
      "id": "P37",
      "titulo": "\"El único pecado es la ignorancia: con educación, el mal desaparece\"",
      "etiquetas": "educación, ignorancia, cultura, pecado",
      "cuerpo": "Ojalá fuera así. Pero muchos responsables de los grandes crímenes del siglo XX eran **muy cultos**: Joseph Goebbels era doctor en Filología. La educación es un bien enorme, pero **no cura el corazón**. Un poeta romano lo dijo hace dos mil años: \"Veo lo mejor y lo apruebo, pero sigo lo peor.\" El problema es de **voluntad**, no solo de información.",
      "ver": [
       "J6b"
      ],
      "fuentes": []
     },
     {
      "id": "P38",
      "titulo": "\"He hecho cosas demasiado graves. No tengo perdón\"",
      "etiquetas": "culpa, perdón, pasado, vergüenza",
      "cuerpo": "\"No tengo perdón de Dios\" es una frase **falsa**. No hay nada que Él no perdone si vuelves: \"Si confesamos nuestros pecados, él es fiel y justo para perdonar\" *(1 Juan 1:9)*. Jesús prometió el paraíso a un **ladrón** crucificado *(Lucas 23:43)*. Y esa voz que te dice que no tienes remedio… **no viene de Dios**.",
      "ver": [
       "H7",
       "J8"
      ],
      "fuentes": []
     },
     {
      "id": "P39",
      "titulo": "\"¿Y si cometí el pecado imperdonable?\"",
      "etiquetas": "pecado imperdonable, Espíritu Santo, blasfemia",
      "cuerpo": "Jesús habló de él *(Marcos 3:28-30)*: es **llamar malo a Dios y bueno al mal** hasta el final, rechazando por completo su llamada. Hay una buena noticia: **si te preocupa haberlo cometido, eso demuestra que no lo has hecho**. Tu corazón todavía responde a Dios.",
      "ver": [],
      "fuentes": []
     },
     {
      "id": "P40",
      "titulo": "\"Es injusto que un asesino arrepentido se salve y una buena persona no\"",
      "etiquetas": "justicia, buenas obras, arrepentimiento, gracia",
      "cuerpo": "Nadie entra en el cielo por ser \"bastante bueno\": **todos** fallamos *(Romanos 3:23)*. Se entra recibiendo un **regalo** *(Efesios 2:8-9)*. A quien le parece injusto, Jesús le cuenta la historia del **hermano mayor** del hijo pródigo, el \"bueno\", que se enfadó cuando su hermano fue perdonado *(Lucas 15:25-32)*. El padre salió a buscarlo también a él.",
      "ver": [
       "R2b"
      ],
      "fuentes": []
     },
     {
      "id": "P41",
      "titulo": "\"Hablar de pecado solo genera culpa y baja la autoestima\"",
      "etiquetas": "culpa, autoestima, psicología, pecado",
      "cuerpo": "La culpa real no se cura **negándola**, sino **perdonándola**. El evangelio dice dos cosas a la vez: eres más imperfecto de lo que te gustaría admitir, y **más amado de lo que te atreviste a imaginar**. Y ningún psicólogo puede ofrecer lo que ofrece Dios: borrar la deuda del todo.",
      "ver": [],
      "fuentes": []
     }
    ]
   },
   {
    "titulo": "Energías, universo y espiritualidad",
    "items": [
     {
      "id": "P42",
      "titulo": "\"Dios es todo y todo es Dios\"",
      "etiquetas": "panteísmo, universo, uno, todo",
      "cuerpo": "Es una idea bella, pero choca con dos cosas. El universo **empezó**, y lo que empieza no es eterno. Y si todo es Dios, **el mal también lo sería**: no habría diferencia entre el verdugo y la víctima. La Biblia propone otra cosa: Dios **crea** el universo y está presente en él, como el artista en su obra, **sin confundirse** con ella.",
      "ver": [
       "E4b"
      ],
      "fuentes": []
     },
     {
      "id": "P43",
      "titulo": "\"Un Dios personal es demasiado humano\"",
      "etiquetas": "persona, impersonal, energía, antropomorfismo",
      "cuerpo": "\"Personal\" no significa \"con barba\". Significa que **piensa, conoce, quiere y ama**. Lo impersonal no es \"más\" que una persona, sino **menos**: una piedra es impersonal. Decir que Dios es persona es decir que es, al menos, todo lo que tú eres, y muchísimo más.",
      "ver": [
       "E3c"
      ],
      "fuentes": []
     },
     {
      "id": "P44",
      "titulo": "\"Yo siento la energía cuando medito\"",
      "etiquetas": "meditación, experiencia, energía, reiki",
      "cuerpo": "No negamos tu experiencia. La pregunta es **qué significa**. Toda experiencia espiritual hay que contrastarla con la verdad: \"no creáis a todo espíritu, sino probad los espíritus\" *(1 Juan 4:1)*. Jesús ofrece una paz distinta: \"mi paz os doy; yo no os la doy como el mundo la da\" *(Juan 14:27)*.",
      "ver": [],
      "fuentes": []
     },
     {
      "id": "P45",
      "titulo": "\"El karma es más justo que el perdón\"",
      "etiquetas": "karma, reencarnación, justicia, gracia",
      "cuerpo": "El karma es justicia **sin misericordia**: lo pagas todo tú, quizá vida tras vida. Y una pregunta: si es una ley moral perfecta, ¿**quién** lleva la cuenta? La cruz es justicia **con** misericordia: la deuda se paga entera, pero **la paga Dios mismo**.",
      "ver": [
       "E4c"
      ],
      "fuentes": []
     },
     {
      "id": "P46",
      "titulo": "\"Si vibras alto, el universo te lo devuelve\" (ley de atracción)",
      "etiquetas": "ley de atracción, manifestar, vibración, decretar",
      "cuerpo": "Pone el **yo** en el centro: el universo pasa a ser un catálogo de deseos. Y tiene un lado cruel: si te va mal, la culpa es tuya, por \"vibrar bajo\". Jesús invierte la lógica: \"no se haga mi voluntad, sino la tuya\" *(Lucas 22:42)*. Y nunca culpó a los que sufrían: los **abrazó**.",
      "ver": [],
      "fuentes": []
     }
    ]
   },
   {
    "titulo": "Preguntas del corazón",
    "items": [
     {
      "id": "P47",
      "titulo": "\"La verdad, me deprimiría que Dios existiera\"",
      "etiquetas": "no quiero, libertad, miedo, control",
      "cuerpo": "Gracias por la sinceridad: pocos lo admiten. El filósofo ateo Thomas Nagel también lo reconoció: \"No quiero que haya un Dios.\" Quizá vale la pena preguntarse **qué Dios** imaginas. Si es un vigilante que te quita la libertad, nosotros tampoco querríamos que existiera. Pero el Dios que se mostró en Jesús no viene a quitarte la vida, sino a **dártela en abundancia** *(Juan 10:10)*.",
      "ver": [
       "H2",
       "B4c"
      ],
      "fuentes": []
     },
     {
      "id": "P48",
      "titulo": "\"¿Qué piensa el cristianismo de las personas LGBT?\"",
      "etiquetas": "homosexualidad, LGBT, sexualidad, homofobia",
      "cuerpo": "Es una pregunta seria, y merece una conversación, no una frase. Lo que sí podemos decirte: **Dios ama a toda persona sin excepción**, y Jesús fue conocido por sentarse a la mesa con quienes otros despreciaban. La Biblia llama a **todos**, sin distinción, a poner su vida entera bajo Jesús, y nadie entra por ser moralmente superior. Si quieres hablarlo a fondo, hazlo con un cristiano que **sepa escuchar**.",
      "ver": [],
      "fuentes": []
     }
    ]
   },
   {
    "titulo": "Santos, promesas y orishas",
    "items": [
     {
      "id": "P49",
      "titulo": "\"A mí el santo (o la Virgen) me cumplió\"",
      "etiquetas": "San Lázaro, Caridad del Cobre, Guadalupe, San Judas, milagro, favor, manda, promesa",
      "cuerpo": "Nos alegramos contigo, y no negamos lo que viviste. Solo preguntamos **de dónde viene** lo bueno. La Biblia dice que \"todo don perfecto desciende de lo alto\", del Padre *(Santiago 1:17)*. Cuando Pedro curó a un hombre, no dejó que lo miraran a él: señaló a Jesús *(Hechos 3:12-16)*. Quizá el favor que recibiste era una invitación a conocer **a quien lo dio**.",
      "ver": [
       "V4c",
       "V2a",
       "V2b"
      ],
      "fuentes": []
     },
     {
      "id": "P50",
      "titulo": "\"Si no cumplo la promesa, me castiga\"",
      "etiquetas": "promesa, manda, castigo, miedo, San Lázaro, Virgen, deuda",
      "cuerpo": "Es un peso enorme, y mucha gente lo lleva en silencio. Pero piensa: quien te ayuda por amor, ¿te haría daño por no pagarle? \"El perfecto amor **echa fuera el temor**\" *(1 Juan 4:18)*. Jesús no cobra los favores: en la cruz dijo \"**Consumado es**\" *(Juan 19:30)*. Si algo te pesa, díselo a Él. Si prometiste algo bueno, hazlo por gratitud. Si prometiste hacerte daño, Él no lo necesita.",
      "ver": [
       "V7",
       "V6"
      ],
      "fuentes": []
     },
     {
      "id": "P51",
      "titulo": "\"Dios está muy ocupado; por eso le pido a un santo\"",
      "etiquetas": "intercesión, intermediario, mediador, santos, Virgen, digno",
      "cuerpo": "Hay humildad en esa idea. Pero Dios no tiene una cola de espera: Jesús dijo que hasta los cabellos de tu cabeza están contados *(Mateo 10:30)*. Y fue Él quien nos invitó: \"**Venid a mí**\" *(Mateo 11:28)*. La Biblia habla de \"un solo mediador entre Dios y los hombres, Jesucristo hombre\" *(1 Timoteo 2:5)*. No tienes que ser digno para hablarle. Basta con que quieras hacerlo.",
      "ver": [
       "V4b",
       "K5"
      ],
      "fuentes": []
     },
     {
      "id": "P52",
      "titulo": "\"La Virgen es parte de mi patria y de mi familia\"",
      "etiquetas": "Guadalupe, Caridad del Cobre, Cachita, morenita, México, Cuba, patria, tradición, cultura",
      "cuerpo": "Lo entendemos: es tu abuela rezando, tu tierra, tu bandera. Nadie te pide que dejes de amar eso. Y honramos a María: creyó cuando era difícil creer. Solo te invitamos a hacer lo que **ella** pidió: \"Haced todo lo que os dijere\" *(Juan 2:5)*. Puedes querer mucho a tu gente y tu historia y, a la vez, poner tu confianza **en su Hijo**.",
      "ver": [
       "V2b",
       "K6"
      ],
      "fuentes": []
     },
     {
      "id": "P53",
      "titulo": "\"¿Puedo creer en Jesús y en los orishas a la vez?\"",
      "etiquetas": "santería, yoruba, Regla de Ocha, lucumí, Changó, Shangó, Ochún, Oshún, Yemayá, Obatalá, Elegguá, Babalú Ayé, las dos cosas",
      "cuerpo": "Mucha gente lo hace, y con sinceridad. Pero Jesús no se presentó como una ayuda más, sino como **el único camino** al Padre *(Juan 14:6)*: \"Ninguno puede servir a dos señores\" *(Mateo 6:24)*. Si es quien dijo ser, el Creador hecho hombre, no necesitas a nadie más. Si no lo es, no merece ni un rincón del altar. Por eso la primera pregunta no es qué dejar, sino **quién es Él**.",
      "ver": [
       "Y8",
       "Y2"
      ],
      "fuentes": []
     },
     {
      "id": "P54",
      "titulo": "\"Si dejo mi religión, me va a pasar algo malo\"",
      "etiquetas": "santería, santo hecho, iniciación, castigo, miedo, brujería, daño, trabajo, maldición, mal de ojo",
      "cuerpo": "Ese miedo es muy real, y no nos reímos de él. La Biblia dice que Jesús venció a **todo** poder *(Colosenses 2:15)* y que nada \"nos podrá separar del amor de Dios\" *(Romanos 8:38-39)*. No te promete una vida sin problemas, porque nadie la tiene. Pero un problema no será un castigo por haberte acercado a Él. Ve a tu ritmo y busca a un cristiano que te escuche **sin asustarte**.",
      "ver": [
       "Y7b",
       "Y7"
      ],
      "fuentes": []
     },
     {
      "id": "P55",
      "titulo": "\"El cristianismo es la religión de los que nos esclavizaron\"",
      "etiquetas": "esclavitud, colonia, África, racismo, conquista, imposición",
      "cuerpo": "Muchos esclavizadores se llamaban cristianos. Fue un pecado gravísimo, y no tiene excusa. Pero traicionaban a Jesús, que nació pobre, murió con un castigo de esclavos y vino \"a pregonar libertad a los cautivos\" *(Lucas 4:18)*. Y la fe en Él no llegó a África con los barcos negreros: ya estaba allí **más de mil años antes**, en Egipto y en Etiopía. No juzgues a Jesús por quienes lo desobedecieron.",
      "ver": [
       "Y6"
      ],
      "fuentes": [
       "**Fuente:** sobre la conversión del reino de Aksum (Etiopía) en el siglo IV: Rufino de Aquilea, *Historia eclesiástica* 10.9-10."
      ]
     },
     {
      "id": "P56",
      "titulo": "\"La consulta me dijo cosas que nadie sabía\"",
      "etiquetas": "caracoles, Ifá, babalawo, adivinación, registro, cartas, tarot, santero, vidente",
      "cuerpo": "No vamos a decirte que lo inventas. Pero que algo acierte no demuestra que **te convenga**, ni que te quiera. La Biblia pide no buscar respuestas en la adivinación *(Deuteronomio 18:10-12)*, y ofrece algo mejor: pedirle sabiduría directamente a Dios, \"el cual da a todos abundantemente y sin reproche\" *(Santiago 1:5)*. Él no solo conoce tu futuro: **quiere caminarlo contigo**.",
      "ver": [
       "Y3b"
      ],
      "fuentes": []
     },
     {
      "id": "P57",
      "titulo": "\"Yo hablo con mis muertos\"",
      "etiquetas": "muertos, egun, espíritus, espiritismo, ancestros, bóveda, duelo, difuntos, misa espiritual",
      "cuerpo": "Detrás de eso suele haber mucho amor, y echar de menos a alguien duele. La Biblia nos invita a llevarle ese dolor a Dios, no a los muertos: \"¿Consultará a los muertos por los vivos?\" *(Isaías 8:19)*. No es frialdad. Jesús **lloró** ante la tumba de un amigo *(Juan 11:35)*, y luego dijo: \"Yo soy la resurrección y la vida\". Puedes hablarle a Él de la persona que extrañas.",
      "ver": [
       "V2a",
       "J5b"
      ],
      "fuentes": []
     }
    ]
   },
   {
    "titulo": "Preguntas de un católico",
    "items": [
     {
      "id": "P65",
      "titulo": "\"Mi Iglesia la fundó Cristo sobre Pedro\"",
      "etiquetas": "Pedro, papa, roca, piedra, Mateo 16, Roma, Iglesia católica, sucesión",
      "cuerpo": "Pedro tuvo un papel especial, y Cristo prometió edificar su iglesia. La duda es qué es \"esta roca\": ¿Pedro, o lo que acababa de confesar, \"Tú eres el Cristo\"? San Agustín lo explicó de las dos maneras. Pablo lo resume así: \"nadie puede poner otro fundamento que el que está puesto, el cual es **Jesucristo**\" *(1 Corintios 3:11)*. Lo primero no es la institución, sino **si estás unido a Él**.",
      "ver": [
       "K8b",
       "N1"
      ],
      "fuentes": []
     },
     {
      "id": "P66",
      "titulo": "\"Santiago dice que no basta la fe\"",
      "etiquetas": "Santiago 2:24, obras, fe sola, méritos, justificación, salvación",
      "cuerpo": "Lo dice, y es un texto serio. Santiago le habla a quien **dice** que cree y no ayuda al que pasa hambre. Pablo, a quien cree que puede **ganarse** a Dios. No se contradicen: somos salvos \"no por obras\" y \"para buenas obras\" *(Efesios 2:9-10)*. Las obras son el fruto que muestra que la fe está viva, no el precio.",
      "ver": [
       "K3"
      ],
      "fuentes": []
     },
     {
      "id": "P67",
      "titulo": "\"¿Y la eucaristía y la misa?\"",
      "etiquetas": "eucaristía, misa, comunión, hostia, cuerpo de Cristo, Juan 6, santa cena",
      "cuerpo": "Es un tema para tratar con respeto; tampoco todos los protestantes piensan igual. La Iglesia católica no enseña que Cristo muera otra vez en la misa, sino que se hace presente el mismo sacrificio. Nosotros vemos que Hebreos insiste en \"**una vez para siempre**\" *(Hebreos 10:10)*, y que Jesús dijo \"haced esto **en memoria** de mí\" *(Lucas 22:19)*.",
      "ver": [
       "K4",
       "K8b"
      ],
      "fuentes": []
     },
     {
      "id": "P68",
      "titulo": "\"¿Tengo que confesarme con un sacerdote?\"",
      "etiquetas": "confesión, confesarse, cura, sacerdote, absolución, pecados, Juan 20:23",
      "cuerpo": "Contarle tu carga a un creyente maduro hace bien *(Santiago 5:16)*. Pero no necesitas esperar a nadie para pedir perdón a Dios: \"Si confesamos nuestros pecados, **él** es fiel y justo para perdonar nuestros pecados, y limpiarnos de toda maldad\" *(1 Juan 1:9)*. Puedes hacerlo ahora, con tus palabras.",
      "ver": [
       "K5"
      ],
      "fuentes": []
     },
     {
      "id": "P69",
      "titulo": "\"¿Existe el purgatorio?\"",
      "etiquetas": "purgatorio, difuntos, ánimas, indulgencias, Macabeos, misas por los muertos",
      "cuerpo": "La Iglesia católica lo enseña como una purificación de quien ya está salvado. No lo encontramos en la Biblia: el fuego de 1 Corintios 3 prueba \"**la obra** de cada uno\", no hace pagar pecados. Y Jesús le dijo a un ladrón arrepentido, sin tiempo para reparar nada: \"**hoy** estarás conmigo en el paraíso\" *(Lucas 23:43)*. Lo que nos limpia es lo que Él hizo.",
      "ver": [
       "K4"
      ],
      "fuentes": []
     },
     {
      "id": "P70",
      "titulo": "\"La Iglesia católica nos dio la Biblia\"",
      "etiquetas": "canon, Biblia, concilio, tradición, libros, deuterocanónicos",
      "cuerpo": "Les debemos mucho a los cristianos que la copiaron, la guardaron y reunieron sus libros. Pero **reconocer** no es **crear**: las cartas de Pablo ya se leían junto a \"las otras Escrituras\" *(2 Pedro 3:16)* siglos antes de que un concilio hiciera la lista. Y si es Palabra de Dios, todos, también las iglesias, estamos **debajo** de ella.",
      "ver": [
       "K8"
      ],
      "fuentes": []
     }
    ]
   }
  ]
 },
 "fotos": {
  "img/estanque-siloe.jpg": [
   800,
   600
  ],
  "img/papiro-p52.jpg": [
   539,
   820
  ],
  "img/piedra-pilato.jpg": [
   614,
   820
  ],
  "img/rollo-isaias.jpg": [
   722,
   820
  ],
  "img/tel-dan.jpg": [
   800,
   774
  ],
  "img/tunel-ezequias.jpg": [
   615,
   820
  ]
 },
 "dibujos": {
  "camino": "<svg viewBox=\"0 0 640 330\" role=\"img\" aria-label=\"Un hijo vuelve cabizbajo por el camino y su padre corre hacia él con los brazos abiertos\" xmlns=\"http://www.w3.org/2000/svg\"><defs><linearGradient id=\"cielo\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"var(--acento)\" stop-opacity=\".10\"/><stop offset=\"1\" stop-color=\"var(--acento)\" stop-opacity=\".38\"/></linearGradient></defs><rect width=\"640\" height=\"330\" rx=\"16\" fill=\"url(#cielo)\"/><circle cx=\"470\" cy=\"120\" r=\"44\" fill=\"var(--acento)\" opacity=\".55\"/><path d=\"M0 190 C120 150 220 170 330 160 C450 146 540 112 640 130 V314 A16 16 0 0 1 624 330 H16 A16 16 0 0 1 0 314 Z\" fill=\"var(--suave)\" opacity=\".45\"/><path d=\"M0 236 C160 200 320 222 640 186 V314 A16 16 0 0 1 624 330 H16 A16 16 0 0 1 0 314 Z\" fill=\"var(--suave)\" opacity=\".55\"/><path d=\"M0 330 L0 296 C150 282 250 262 340 244 C430 226 500 200 540 136 L562 136 C540 214 470 252 390 274 C300 300 220 314 150 330 Z\" fill=\"var(--acento-suave)\"/><rect x=\"530\" y=\"84\" width=\"72\" height=\"54\" fill=\"var(--texto)\"/><path d=\"M518 88 L566 50 L614 88 Z\" fill=\"var(--texto)\"/><rect x=\"543\" y=\"102\" width=\"17\" height=\"36\" fill=\"var(--acento)\"/><rect x=\"574\" y=\"100\" width=\"15\" height=\"15\" fill=\"var(--acento)\"/><circle cx=\"388\" cy=\"166\" r=\"13\" fill=\"var(--texto)\" /><path d=\"M384 182 C398 180 408 186 410 198 L420 236 L388 240 L380 200 Z\" fill=\"var(--texto)\"/><polyline points=\"388,188 362,186 342,172\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"396,190 372,202 350,200\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"396,236 376,250 368,268\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"410,234 428,250 448,244\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"171\" cy=\"204\" r=\"13\" fill=\"var(--texto)\" /><polyline points=\"160,226 156,262\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"21\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"157,264 168,284 166,306\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"154,264 146,286 132,302\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"162,230 168,250 174,264\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
  "diales": "<svg viewBox=\"0 0 640 220\" role=\"img\" aria-label=\"Cuatro diales, cada uno con la aguja en la única marca correcta\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"14\" width=\"620\" height=\"192\" rx=\"22\" fill=\"var(--cita)\" stroke=\"var(--suave)\" stroke-width=\"3\"/><circle cx=\"30\" cy=\"34\" r=\"5\" fill=\"var(--suave)\" /><circle cx=\"610\" cy=\"34\" r=\"5\" fill=\"var(--suave)\" /><circle cx=\"30\" cy=\"186\" r=\"5\" fill=\"var(--suave)\" /><circle cx=\"610\" cy=\"186\" r=\"5\" fill=\"var(--suave)\" /><circle cx=\"103\" cy=\"112\" r=\"56\" fill=\"var(--tarjeta)\" stroke=\"var(--suave)\" stroke-width=\"3\"/><polyline points=\"65.8,133.5 59.7,137\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"60.7,119.5 53.8,120.7\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"60.7,104.5 53.8,103.3\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"65.8,90.5 59.7,87\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"75.4,79.1 70.9,73.7\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"88.3,71.6 85.9,65\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"103,69 103,62\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"117.7,71.6 120.1,65\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"130.6,79.1 135.1,73.7\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"140.2,90.5 146.3,87\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"145.3,104.5 152.2,103.3\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"145.3,119.5 152.2,120.7\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"140.2,133.5 146.3,137\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"47.3,78.5 51.8,72 57,66\" fill=\"none\" stroke=\"var(--verde)\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"103,112 70.7,86.8\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"103\" cy=\"112\" r=\"10\" fill=\"var(--acento)\" /><circle cx=\"248\" cy=\"112\" r=\"56\" fill=\"var(--tarjeta)\" stroke=\"var(--suave)\" stroke-width=\"3\"/><polyline points=\"210.8,133.5 204.7,137\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"205.7,119.5 198.8,120.7\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"205.7,104.5 198.8,103.3\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"210.8,90.5 204.7,87\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"220.4,79.1 215.9,73.7\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"233.3,71.6 230.9,65\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"248,69 248,62\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"262.7,71.6 265.1,65\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"275.6,79.1 280.1,73.7\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"285.2,90.5 291.3,87\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"290.3,104.5 297.2,103.3\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"290.3,119.5 297.2,120.7\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"285.2,133.5 291.3,137\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"267,49.8 274.4,52.6 281.5,56.3\" fill=\"none\" stroke=\"var(--verde)\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"248,112 264.7,74.5\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"248\" cy=\"112\" r=\"10\" fill=\"var(--acento)\" /><circle cx=\"393\" cy=\"112\" r=\"56\" fill=\"var(--tarjeta)\" stroke=\"var(--suave)\" stroke-width=\"3\"/><polyline points=\"355.8,133.5 349.7,137\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"350.7,119.5 343.8,120.7\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"350.7,104.5 343.8,103.3\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"355.8,90.5 349.7,87\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"365.4,79.1 360.9,73.7\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"378.3,71.6 375.9,65\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"393,69 393,62\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"407.7,71.6 410.1,65\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"420.6,79.1 425.1,73.7\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"430.2,90.5 436.3,87\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"435.3,104.5 442.2,103.3\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"435.3,119.5 442.2,120.7\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"430.2,133.5 436.3,137\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"369.7,51.3 377.3,48.9 385.1,47.5\" fill=\"none\" stroke=\"var(--verde)\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"393,112 383.1,72.2\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"393\" cy=\"112\" r=\"10\" fill=\"var(--acento)\" /><circle cx=\"538\" cy=\"112\" r=\"56\" fill=\"var(--tarjeta)\" stroke=\"var(--suave)\" stroke-width=\"3\"/><polyline points=\"500.8,133.5 494.7,137\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"495.7,119.5 488.8,120.7\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"495.7,104.5 488.8,103.3\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"500.8,90.5 494.7,87\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"510.4,79.1 505.9,73.7\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"523.3,71.6 520.9,65\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"538,69 538,62\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"552.7,71.6 555.1,65\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"565.6,79.1 570.1,73.7\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"575.2,90.5 581.3,87\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"580.3,104.5 587.2,103.3\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"580.3,119.5 587.2,120.7\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"575.2,133.5 581.3,137\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"593.7,78.5 597.4,85.6 600.2,93\" fill=\"none\" stroke=\"var(--verde)\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"538,112 575.5,95.3\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"538\" cy=\"112\" r=\"10\" fill=\"var(--acento)\" /></svg>",
  "escaleras": "<svg viewBox=\"0 0 640 334\" role=\"img\" aria-label=\"Tres personas suben por escaleras que no llegan; otra escalera baja desde la luz hasta el suelo\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"luz\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"var(--acento)\" stop-opacity=\".55\"/><stop offset=\"1\" stop-color=\"var(--acento)\" stop-opacity=\"0\"/></radialGradient></defs><ellipse cx=\"450\" cy=\"0\" rx=\"188\" ry=\"190\" fill=\"url(#luz)\"/><path d=\"M0 330 H640\" fill=\"none\" stroke=\"var(--linea)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"50,328 50,200\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"90,328 90,200\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"50,314 90,314\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"50,292 90,292\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"50,270 90,270\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"50,248 90,248\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"50,226 90,226\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"150,328 150,150\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"190,328 190,150\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"150,314 190,314\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"150,292 190,292\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"150,270 190,270\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"150,248 190,248\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"150,226 190,226\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"150,204 190,204\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"150,182 190,182\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"150,160 190,160\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"250,328 250,222\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"290,328 290,222\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"250,314 290,314\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"250,292 290,292\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"250,270 290,270\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"250,248 290,248\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"70\" cy=\"188\" r=\"9\" fill=\"var(--texto)\" /><polyline points=\"70,204 70,226\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"68,228 65,247\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"72,228 76,247\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"66,203 57,184\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"74,203 83,184\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"170\" cy=\"144\" r=\"9\" fill=\"var(--texto)\" /><polyline points=\"170,160 170,182\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"168,184 165,203\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"172,184 176,203\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"166,159 157,140\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"174,159 183,140\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"270\" cy=\"210\" r=\"9\" fill=\"var(--texto)\" /><polyline points=\"270,226 270,248\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"268,250 265,269\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"272,250 276,269\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"266,225 257,206\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"274,225 283,206\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"419,328 419,0\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"481,328 481,0\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"419,314 481,314\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"419,288 481,288\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"419,262 481,262\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"419,236 481,236\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"419,210 481,210\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"419,184 481,184\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"419,158 481,158\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"419,132 481,132\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"419,106 481,106\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"419,80 481,80\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"419,54 481,54\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"419,28 481,28\" fill=\"none\" stroke=\"var(--acento)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"540\" cy=\"266\" r=\"9\" fill=\"var(--texto)\" /><polyline points=\"540,283 540,304\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"538,306 535,326\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"542,306 546,326\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"536,283 520,268\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"544,283 550,302\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
  "lampara": "<svg viewBox=\"0 0 640 236\" role=\"img\" aria-label=\"Una lámpara de mesa partida en dos, con los pedazos alrededor\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M50 226 H590\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M150 222 H226 C228 212 222 208 216 206 C246 186 252 158 244 134 L228 150 L214 126 L198 148 L182 122 L168 146 L134 132 C124 158 132 186 160 206 C154 208 148 212 150 222 Z\" fill=\"var(--acento)\"/><path d=\"M156 152 C152 168 158 182 168 192\" fill=\"none\" stroke=\"var(--acento-suave)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g transform=\"translate(392 148) rotate(68)\"><path d=\"M-34 -116 H34 L72 -8 H-72 Z\" fill=\"var(--acento-suave)\" stroke=\"var(--acento)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"0,-8 0,22\" fill=\"none\" stroke=\"var(--suave)\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-14 20 H14 C18 34 34 42 44 56 L28 50 L16 68 L2 50 L-14 70 L-26 52 L-42 60 C-34 42 -18 34 -14 20 Z\" fill=\"var(--acento)\"/></g><path d=\"M256 222 l12 -24 l16 24 z\" fill=\"var(--acento)\"/><path d=\"M108 222 l10 -15 l12 15 z\" fill=\"var(--acento)\"/><path d=\"M76 222 l7 -9 l8 9 z\" fill=\"var(--acento)\"/><path d=\"M516 222 l9 -13 l12 13 z\" fill=\"var(--acento)\"/></svg>",
  "rama": "<svg viewBox=\"0 0 640 304\" role=\"img\" aria-label=\"Un hombre sentado en una rama la sierra entre él y el tronco\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0 300 H640\" fill=\"none\" stroke=\"var(--linea)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M500 300 C512 250 512 190 506 120 L560 120 C560 190 566 250 586 300 Z\" fill=\"var(--suave)\"/><path d=\"M520 176 C430 160 320 160 150 170 C320 176 430 184 516 206 Z\" fill=\"var(--suave)\"/><circle cx=\"476\" cy=\"84\" r=\"46\" fill=\"var(--verde)\" /><circle cx=\"532\" cy=\"62\" r=\"56\" fill=\"var(--verde)\" /><circle cx=\"584\" cy=\"88\" r=\"48\" fill=\"var(--verde)\" /><circle cx=\"532\" cy=\"104\" r=\"46\" fill=\"var(--verde)\" /><ellipse cx=\"160\" cy=\"162\" rx=\"15\" ry=\"7\" transform=\"rotate(-28 160 166)\" fill=\"var(--verde)\"/><ellipse cx=\"188\" cy=\"156\" rx=\"15\" ry=\"7\" transform=\"rotate(-28 188 160)\" fill=\"var(--verde)\"/><circle cx=\"262\" cy=\"64\" r=\"17\" fill=\"var(--texto)\" /><polyline points=\"258,94 254,150\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"254,154 292,158 290,204\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"14\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"250,154 278,160 272,206\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"14\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"261,98 296,122 334,118\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"11\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M328 108 h16 v22 h-16 z\" fill=\"var(--acento)\"/><path d=\"M330 128 L342 128 L350 222 L338 222 Z\" fill=\"var(--texto)\"/><polyline points=\"350,222 343,212 351,206 343,198 350,192\" fill=\"none\" stroke=\"var(--texto)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"360\" cy=\"206\" r=\"3\" fill=\"var(--acento)\" /><circle cx=\"368\" cy=\"224\" r=\"3\" fill=\"var(--acento)\" /><circle cx=\"356\" cy=\"240\" r=\"3\" fill=\"var(--acento)\" /><circle cx=\"372\" cy=\"252\" r=\"3\" fill=\"var(--acento)\" /></svg>"
 }
};
