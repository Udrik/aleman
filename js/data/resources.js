/* Recursos externos, base científica y escenarios para el tutor. */
window.DATA_RESOURCES = [
  { cat: "Vídeo y curso guiado", items: [
    { name: "Nicos Weg (Deutsche Welle)", url: "https://learngerman.dw.com/", level: "A1–B1", free: true,
      why: "Curso gratuito en vídeo con historia continua, ejercicios y subtítulos. Ideal como columna vertebral del bloque de input en A1–B1." },
    { name: "Easy German (YouTube)", url: "https://www.youtube.com/@EasyGerman", level: "A2–C1", free: true,
      why: "Entrevistas en la calle con subtítulos en alemán e inglés. Alemán real y cotidiano." },
    { name: "Deutsch im Blick (Universidad de Texas)", url: "https://coerll.utexas.edu/dib/", level: "A1–A2", free: true,
      why: "Curso universitario de primer año, abierto y gratuito, con vídeos de hablantes nativos." }
  ]},
  { cat: "Audio y pódcast", items: [
    { name: "Slow German (Annik Rubens)", url: "https://slowgerman.com/", level: "A2–B1", free: true,
      why: "Episodios hablados despacio sobre cultura y vida en Alemania." },
    { name: "Easy German Podcast", url: "https://www.easygerman.fm/", level: "B1–C1", free: true,
      why: "Conversaciones naturales entre nativos. Para cuando A2 ya te resulte fácil." },
    { name: "Coffee Break German", url: "https://coffeebreaklanguages.com/", level: "A1–B1", free: true,
      why: "Lecciones en inglés con un profesor y una alumna. Buena para el trayecto." },
    { name: "Langsam gesprochene Nachrichten (DW)", url: "https://learngerman.dw.com/", level: "B1–B2", free: true,
      why: "Noticias diarias leídas despacio, con texto. Siguiente paso tras B1." }
  ]},
  { cat: "Lectura fácil y noticias", items: [
    { name: "nachrichtenleicht (Deutschlandfunk)", url: "https://www.nachrichtenleicht.de/", level: "A2–B1", free: true,
      why: "Noticias semanales en lenguaje sencillo con glosario." },
    { name: "logo! (ZDF, noticias para niños)", url: "https://www.zdf.de/kinder/logo", level: "A2–B1", free: true,
      why: "Noticias explicadas para niños: vocabulario claro, vídeo corto." },
    { name: "tagesschau (ARD)", url: "https://www.tagesschau.de/", level: "B1+", free: true,
      why: "Noticiario principal de Alemania. La versión «in 100 Sekunden» es perfecta para B1." }
  ]},
  { cat: "Gramática y diccionarios", items: [
    { name: "Grimm Grammar (Universidad de Texas)", url: "https://coerll.utexas.edu/gg/", level: "A1–B2", free: true,
      why: "Referencia de gramática clara, con ejemplos y ejercicios." },
    { name: "Lingolia Deutsch", url: "https://deutsch.lingolia.com/", level: "A1–C1", free: true,
      why: "Explicaciones gramaticales con tablas y ejercicios." },
    { name: "DWDS (Digitales Wörterbuch der deutschen Sprache)", url: "https://www.dwds.de/", level: "B1+", free: true,
      why: "Diccionario académico monolingüe con frecuencias de uso y ejemplos reales." },
    { name: "PONS alemán-español", url: "https://es.pons.com/", level: "Todos", free: true,
      why: "Diccionario bilingüe con audio de pronunciación." },
    { name: "Linguee alemán-español", url: "https://www.linguee.es/espanol-aleman/", level: "Todos", free: true,
      why: "Traducciones en contexto sacadas de textos reales." },
    { name: "Wiktionary (alemán)", url: "https://de.wiktionary.org/", level: "Todos", free: true,
      why: "Tablas completas de declinación y conjugación de cualquier palabra." },
    { name: "Forvo", url: "https://forvo.com/", level: "Todos", free: true,
      why: "Pronunciación de palabras grabada por nativos." }
  ]},
  { cat: "Hablar con personas", items: [
    { name: "italki", url: "https://www.italki.com/", level: "Todos", free: false,
      why: "Profesores y tutores nativos por videollamada. Pide que te corrijan siempre: la corrección es lo que más aporta." },
    { name: "Tandem", url: "https://www.tandem.net/", level: "A2+", free: true,
      why: "Intercambio de idiomas gratuito con alemanes que aprenden español." },
    { name: "HelloTalk", url: "https://www.hellotalk.com/", level: "A2+", free: true,
      why: "Chat de intercambio con corrección de mensajes por nativos." }
  ]},
  { cat: "Herramientas", items: [
    { name: "Anki", url: "https://apps.ankiweb.net/", level: "Todos", free: true,
      why: "El programa de repetición espaciada de referencia. Esta app ya incluye el mismo algoritmo (FSRS), así que es opcional." },
    { name: "Language Reactor", url: "https://www.languagereactor.com/", level: "A2+", free: true,
      why: "Extensión de navegador: subtítulos dobles y diccionario en Netflix y YouTube." },
    { name: "ARD Mediathek", url: "https://www.ardmediathek.de/", level: "B1+", free: true,
      why: "Series, películas y documentales públicos alemanes, muchos con subtítulos en alemán." }
  ]}
];

/* Base científica que justifica cada bloque del plan. */
window.DATA_EVIDENCE = [
  { claim: "Repartir el estudio en el tiempo supera a estudiar todo de golpe.",
    ref: "Cepeda, Pashler, Vul, Wixted y Rohrer (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380.",
    url: "https://doi.org/10.1037/0033-2909.132.3.354", block: "Vocabulario" },
  { claim: "Intentar recordar (ponerse a prueba) fija mucho más que releer. Probado con vocabulario extranjero.",
    ref: "Karpicke y Roediger (2008). The critical importance of retrieval for learning. Science, 319(5865), 966–968.",
    url: "https://doi.org/10.1126/science.1152892", block: "Vocabulario" },
  { claim: "El efecto test también se mantiene a largo plazo frente al reestudio.",
    ref: "Roediger y Karpicke (2006). Test-enhanced learning. Psychological Science, 17(3), 249–255.",
    url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x", block: "Vocabulario" },
  { claim: "De 10 técnicas de estudio, solo la práctica de recuperación y la práctica espaciada obtuvieron «alta utilidad». Releer y subrayar, «baja».",
    ref: "Dunlosky, Rawson, Marsh, Nathan y Willingham (2013). Improving students’ learning with effective learning techniques. Psychological Science in the Public Interest, 14(1), 4–58.",
    url: "https://doi.org/10.1177/1529100612453266", block: "Método" },
  { claim: "El algoritmo FSRS programa los repasos modelando la memoria de cada tarjeta. Anki lo integra desde la versión 23.10.",
    ref: "Ye, Su y Cao (2022). A stochastic shortest path algorithm for optimizing spaced repetition scheduling. KDD ’22.",
    url: "https://doi.org/10.1145/3534678.3539081", block: "Vocabulario" },
  { claim: "Para entender un texto sin ayuda hace falta conocer alrededor del 98 % de sus palabras.",
    ref: "Hu y Nation (2000). Unknown vocabulary density and reading comprehension. Reading in a Foreign Language, 13(1), 403–430.", url: "", block: "Input" },
  { claim: "Leer con soltura requiere unas 8.000–9.000 familias de palabras y entender lo hablado, unas 6.000–7.000 (estudio con el inglés).",
    ref: "Nation (2006). How large a vocabulary is needed for reading and listening? Canadian Modern Language Review, 63(1), 59–82.",
    url: "https://doi.org/10.3138/cmlr.63.1.59", block: "Input" },
  { claim: "La lectura extensiva (leer mucho material fácil) mejora la comprensión lectora, con efectos pequeños a medios, mayores en adultos.",
    ref: "Jeon y Day (2016). The effectiveness of ER on reading proficiency: A meta-analysis. Reading in a Foreign Language, 28(2), 246–265.",
    url: "https://nflrc.hawaii.edu/rfl/item/354", block: "Input" },
  { claim: "Enseñar pronunciación de forma explícita mejora la pronunciación (86 estudios). Un metaanálisis posterior encuentra el efecto sobre todo en sonidos concretos, menos en el acento global.",
    ref: "Lee, Jang y Plonsky (2015). The effectiveness of second language pronunciation instruction: A meta-analysis. Applied Linguistics, 36(3), 345–366. Saito y Plonsky (2019), Language Learning.",
    url: "", block: "Hablar" },
  { claim: "La enseñanza explícita de gramática produce mayores efectos que la implícita.",
    ref: "Norris y Ortega (2000). Effectiveness of L2 instruction: A research synthesis and quantitative meta-analysis. Language Learning, 50(3), 417–528.",
    url: "https://doi.org/10.1111/0023-8333.00136", block: "Gramática" },
  { claim: "La corrección de errores tiene un efecto medio y duradero en la precisión.",
    ref: "Li (2010). The effectiveness of corrective feedback in SLA: A meta-analysis. Language Learning, 60(2), 309–365.",
    url: "https://doi.org/10.1111/j.1467-9922.2010.00561.x", block: "Hablar" },
  { claim: "La corrección oral en clase mejora el aprendizaje, sobre todo las pistas que te obligan a autocorregirte.",
    ref: "Lyster y Saito (2010). Oral feedback in classroom SLA: A meta-analysis. Studies in Second Language Acquisition, 32(2), 265–302.",
    url: "https://doi.org/10.1017/S0272263109990520", block: "Hablar" },
  { claim: "Conversar e interactuar mejora la adquisición de vocabulario y gramática.",
    ref: "Mackey y Goo (2007). Interaction research in SLA: A meta-analysis and research synthesis. En A. Mackey (ed.), Conversational interaction in second language acquisition (pp. 407–452). Oxford University Press.", url: "", block: "Hablar" },
  { claim: "No hay pruebas de que adaptar la enseñanza al «estilo de aprendizaje» (visual, auditivo…) mejore los resultados.",
    ref: "Pashler, McDaniel, Rohrer y Bjork (2008). Learning styles: Concepts and evidence. Psychological Science in the Public Interest, 9(3), 105–119.",
    url: "https://doi.org/10.1111/j.1539-6053.2009.01038.x", block: "Método" },
  { claim: "El FSI (Departamento de Estado de EE. UU.) estima unas 750 horas de clase (30 semanas) para que un angloparlante alcance competencia profesional en alemán.",
    ref: "Foreign Service Institute, U.S. Department of State. Foreign Language Training: language difficulty categories.",
    url: "https://www.state.gov/foreign-language-training/", block: "Método" }
];

/* Escenarios del tutor de conversación con IA. */
window.DATA_SCENARIOS = [
  { id: "libre", g: "m", level: "A1+", title: "Conversación libre", role: "un amigo alemán simpático y paciente", start: "Hallo! Wie geht's dir heute?" },
  { id: "presentarse", g: "f", level: "A1", title: "Presentarte", role: "una persona que acabas de conocer en un curso", start: "Hallo! Ich bin Lena. Und wer bist du?" },
  { id: "cafe", g: "m", level: "A1", title: "Pedir en un café", role: "camarero de un café en Berlín", start: "Guten Tag! Was darf ich Ihnen bringen?" },
  { id: "compras", g: "f", level: "A1", title: "De compras", role: "dependienta de una tienda de ropa", start: "Hallo! Kann ich Ihnen helfen?" },
  { id: "camino", g: "m", level: "A1", title: "Preguntar el camino", role: "un transeúnte (hombre) en Múnich", start: "Ja, bitte? Suchen Sie etwas?" },
  { id: "medico", g: "f", level: "A2", title: "En el médico", role: "médica de cabecera", start: "Guten Morgen! Was fehlt Ihnen denn?" },
  { id: "piso", g: "m", level: "A2", title: "Visitar un piso", role: "casero que enseña un piso de alquiler", start: "Herzlich willkommen! Das ist die Wohnung. Haben Sie Fragen?" },
  { id: "tren", g: "m", level: "A2", title: "Billetes de tren", role: "empleado de la taquilla de Deutsche Bahn", start: "Guten Tag, wohin möchten Sie fahren?" },
  { id: "fin", g: "f", level: "A2", title: "Contar tu fin de semana", role: "una compañera de trabajo en la pausa del café", start: "Na, wie war dein Wochenende? Hast du etwas Schönes gemacht?" },
  { id: "entrevista", g: "f", level: "B1", title: "Entrevista de trabajo", role: "la responsable de recursos humanos de una empresa alemana (mujer)", start: "Guten Tag, schön, dass Sie da sind. Erzählen Sie doch bitte etwas über sich." },
  { id: "queja", g: "m", level: "B1", title: "Poner una reclamación", role: "empleado de atención al cliente de una tienda online", start: "Kundenservice, guten Tag. Wie kann ich Ihnen helfen?" },
  { id: "debate", g: "m", level: "B1", title: "Debatir una opinión", role: "un amigo que defiende la opinión contraria a la tuya", start: "Ich finde, man sollte in der Stadt keine Autos mehr erlauben. Was meinst du?" }
];
