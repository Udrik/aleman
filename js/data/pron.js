/* Contrastes de pronunciación difíciles para hispanohablantes.
   Cada par: [palabra A, palabra B, significado A, significado B]. Todas son palabras reales. */
window.DATA_PRON = [
  { id: "ue-u", title: "ü frente a u", tip: "Para la ü, pon los labios como para decir «u» y, sin moverlos, di «i». La u alemana es como la española, pero más redondeada.",
    pairs: [["Mutter", "Mütter", "madre", "madres"], ["Bruder", "Brüder", "hermano", "hermanos"], ["Kuchen", "Küchen", "pastel", "cocinas"], ["fuhr", "für", "iba (en vehículo)", "para"], ["drucken", "drücken", "imprimir", "pulsar"]] },
  { id: "ue-i", title: "ü frente a i", tip: "Es el mismo sonido con la lengua, pero la ü lleva los labios redondeados y adelantados. La i, con los labios estirados.",
    pairs: [["Kissen", "küssen", "cojín", "besar"], ["Tier", "Tür", "animal", "puerta"], ["vier", "für", "cuatro", "para"], ["spielen", "spülen", "jugar", "fregar"], ["Kiste", "Küste", "caja", "costa"]] },
  { id: "oe-o", title: "ö frente a o", tip: "Para la ö, pon los labios como para decir «o» y di «e» sin moverlos.",
    pairs: [["schon", "schön", "ya", "bonito"], ["Ofen", "Öfen", "horno", "hornos"], ["Tochter", "Töchter", "hija", "hijas"], ["konnte", "könnte", "pudo", "podría"], ["Bogen", "Bögen", "arco", "arcos"]] },
  { id: "oe-e", title: "ö frente a e", tip: "La lengua está igual; la diferencia está solo en los labios: redondeados para la ö, relajados para la e.",
    pairs: [["lesen", "lösen", "leer", "resolver"], ["kennen", "können", "conocer", "poder"], ["Hefe", "Höfe", "levadura", "patios"], ["Sehne", "Söhne", "tendón", "hijos"]] },
  { id: "ie-ei", title: "ie frente a ei", tip: "Truco: se pronuncia la segunda letra. «ie» suena «i» larga; «ei» suena «ai».",
    pairs: [["Lied", "Leid", "canción", "pena"], ["Wien", "Wein", "Viena", "vino"], ["Biene", "Beine", "abeja", "piernas"], ["Lieder", "leider", "canciones", "por desgracia"], ["Riese", "Reise", "gigante", "viaje"]] },
  { id: "largo-corto", title: "Vocal larga frente a corta", tip: "En alemán la duración cambia el significado. Larga: antes de una sola consonante, con h o con vocal doble. Corta: antes de consonante doble o de varias consonantes.",
    pairs: [["Staat", "Stadt", "Estado", "ciudad"], ["Miete", "Mitte", "alquiler", "centro"], ["Ofen", "offen", "horno", "abierto"], ["Hüte", "Hütte", "sombreros", "cabaña"], ["bieten", "bitten", "ofrecer", "pedir"], ["Wahl", "Wall", "elección", "muralla"], ["Höhle", "Hölle", "cueva", "infierno"]] },
  { id: "h", title: "h aspirada frente a sin h", tip: "La h alemana al principio de palabra se pronuncia: un soplo suave, como al empañar un cristal. No es la j española.",
    pairs: [["Hund", "und", "perro", "y"], ["Haus", "aus", "casa", "de, fuera"], ["Hände", "Ende", "manos", "final"], ["hier", "ihr", "aquí", "vosotros"], ["Hecke", "Ecke", "seto", "esquina"]] },
  { id: "w-b", title: "w frente a b", tip: "La w es una v de verdad: los dientes de arriba tocan el labio de abajo. La b se hace con los dos labios.",
    pairs: [["Wein", "Bein", "vino", "pierna"], ["Wald", "bald", "bosque", "pronto"], ["wir", "Bier", "nosotros", "cerveza"], ["Wand", "Band", "pared", "tomo, banda"]] },
  { id: "s-z", title: "s sonora frente a z (ts)", tip: "La s antes de vocal suena zumbando, como una abeja. La z siempre suena «ts».",
    pairs: [["so", "Zoo", "así", "zoo"], ["seit", "Zeit", "desde", "tiempo"], ["sehen", "Zehen", "ver", "dedos del pie"], ["Saal", "Zahl", "sala", "número"]] },
  { id: "e-er", title: "-e final frente a -er final", tip: "La -e final es una «e» muy breve y relajada. La -er final suena casi como una «a» breve.",
    pairs: [["bitte", "bitter", "por favor", "amargo"], ["Lehre", "Lehrer", "enseñanza", "profesor"], ["diese", "dieser", "esta", "este"], ["Feste", "fester", "fiestas", "más firme"]] },
  { id: "ch", title: "Los sonidos de ch", tip: "Tras e, i, ä, ö, ü y consonantes: ch suave, como un «hi» susurrado (ich). Tras a, o, u: como la j española (Bach). No lo confundas con sch ni con k.",
    pairs: [["Kirche", "Kirsche", "iglesia", "cereza"], ["Fichte", "fischte", "abeto", "pescaba"], ["Nacht", "nackt", "noche", "desnudo"], ["lachen", "Laken", "reír", "sábana"]] }
];
