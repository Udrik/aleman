/* Lecciones de gramática A1–B1.
   Cada ejercicio: "frase con ___ (pista)|respuesta[/alternativa]|traducción"
   Ejercicios "listen": se escucha la palabra y se escribe. */
window.DATA_GRAMMAR = [
{
  id: "g01", level: "A1", title: "Pronunciación y ortografía",
  goal: "Relacionar sonido y letra desde el primer día.",
  html: `
<p>El alemán se escribe casi como se pronuncia. Si aprendes estas reglas, podrás leer en voz alta cualquier palabra.</p>
<table><thead><tr><th>Letra</th><th>Suena como</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>ä</td><td>e abierta</td><td>Käse</td></tr>
<tr><td>ö</td><td>e con labios redondeados</td><td>schön</td></tr>
<tr><td>ü</td><td>i con labios redondeados</td><td>müde</td></tr>
<tr><td>ß</td><td>s sorda (doble)</td><td>Straße</td></tr>
<tr><td>ei</td><td>ai</td><td>mein, Wein</td></tr>
<tr><td>ie</td><td>i larga</td><td>Liebe, vier</td></tr>
<tr><td>eu / äu</td><td>oi</td><td>neu, Häuser</td></tr>
<tr><td>sch</td><td>sh inglesa</td><td>Schule</td></tr>
<tr><td>sp- / st- (inicio)</td><td>shp / sht</td><td>Sport, Stadt</td></tr>
<tr><td>ch (tras a, o, u)</td><td>j española</td><td>Buch, acht</td></tr>
<tr><td>ch (tras e, i, ä…)</td><td>j muy suave, como «hi» susurrado</td><td>ich, Milch</td></tr>
<tr><td>z</td><td>ts</td><td>Zeit, zehn</td></tr>
<tr><td>w</td><td>v (labiodental)</td><td>Wasser</td></tr>
<tr><td>v</td><td>f (casi siempre)</td><td>Vater, viel</td></tr>
<tr><td>h (inicio)</td><td>aspirada, suave</td><td>Haus</td></tr>
<tr><td>-er (final)</td><td>a débil</td><td>Vater, Lehrer</td></tr>
</tbody></table>
<p><b>Consonantes finales:</b> b, d, g al final suenan p, t, k: <i>Tag</i> → «tak», <i>Hund</i> → «hunt».</p>
<p><b>Sustantivos:</b> todos se escriben con mayúscula: <i>der Tisch, die Liebe</i>.</p>
<p>Si no puedes escribir ä, ö, ü, ß, usa ae, oe, ue, ss. La app lo acepta, pero te avisa.</p>`,
  ex: [
    "Schule|Schule|colegio", "Zeit|Zeit|tiempo", "vier|vier|cuatro", "mein|mein|mi",
    "Straße|Straße|calle", "schön|schön|bonito", "müde|müde|cansado", "Wasser|Wasser|agua",
    "Häuser|Häuser|casas", "Sport|Sport|deporte"
  ], type: "listen"
},
{
  id: "g02", level: "A1", title: "Pronombres y los verbos sein y haben",
  goal: "Los dos verbos más usados. Sin ellos no hay frase.",
  html: `
<table><thead><tr><th></th><th>sein (ser/estar)</th><th>haben (tener)</th></tr></thead><tbody>
<tr><td>ich</td><td>bin</td><td>habe</td></tr>
<tr><td>du</td><td>bist</td><td>hast</td></tr>
<tr><td>er / sie / es</td><td>ist</td><td>hat</td></tr>
<tr><td>wir</td><td>sind</td><td>haben</td></tr>
<tr><td>ihr</td><td>seid</td><td>habt</td></tr>
<tr><td>sie / Sie</td><td>sind</td><td>haben</td></tr>
</tbody></table>
<p><b>Sie</b> con mayúscula = usted/ustedes. Se conjuga como «sie» (ellos).</p>
<p>El alemán no omite el sujeto: <i>Ich bin müde</i>, nunca solo «bin müde».</p>
<p>Ojo: tener hambre/sed/miedo = <i>Hunger/Durst/Angst haben</i>; tener X años = <i>X Jahre alt sein</i>.</p>`,
  ex: [
    "Ich ___ Rubén. (sein)|bin|Soy Rubén.",
    "Du ___ sehr nett. (sein)|bist|Eres muy simpático.",
    "Wir ___ aus Spanien. (sein)|sind|Somos de España.",
    "___ ihr müde? (sein)|Seid|¿Estáis cansados?",
    "Er ___ 30 Jahre alt. (sein)|ist|Tiene 30 años.",
    "Ich ___ Hunger. (haben)|habe|Tengo hambre.",
    "___ du Zeit? (haben)|Hast|¿Tienes tiempo?",
    "Sie ___ zwei Kinder. (ella, haben)|hat|Ella tiene dos hijos.",
    "Ihr ___ ein schönes Haus. (haben)|habt|Tenéis una casa bonita.",
    "___ Sie einen Moment Zeit? (haben)|Haben|¿Tiene usted un momento?"
  ]
},
{
  id: "g03", level: "A1", title: "Presente de los verbos regulares",
  goal: "Conjugar cualquier verbo regular en presente.",
  html: `
<p>Quita <b>-en</b> al infinitivo y añade la terminación:</p>
<table><thead><tr><th></th><th>Terminación</th><th>wohnen</th><th>arbeiten</th></tr></thead><tbody>
<tr><td>ich</td><td>-e</td><td>wohne</td><td>arbeite</td></tr>
<tr><td>du</td><td>-st</td><td>wohnst</td><td>arbeitest</td></tr>
<tr><td>er/sie/es</td><td>-t</td><td>wohnt</td><td>arbeitet</td></tr>
<tr><td>wir</td><td>-en</td><td>wohnen</td><td>arbeiten</td></tr>
<tr><td>ihr</td><td>-t</td><td>wohnt</td><td>arbeitet</td></tr>
<tr><td>sie/Sie</td><td>-en</td><td>wohnen</td><td>arbeiten</td></tr>
</tbody></table>
<p><b>Raíz en -t o -d</b> (arbeiten, finden): se añade una -e- para poder pronunciar: <i>du arbeitest, er findet</i>.</p>
<p><b>Raíz en -s, -ß, -z</b> (heißen, tanzen): en «du» solo -t: <i>du heißt, du tanzt</i>.</p>
<p>El presente alemán también expresa futuro: <i>Morgen fahre ich nach Berlin</i> = Mañana voy a Berlín.</p>`,
  ex: [
    "Ich ___ in Madrid. (wohnen)|wohne|Vivo en Madrid.",
    "Du ___ Deutsch. (lernen)|lernst|Aprendes alemán.",
    "Sie ___ bei Siemens. (ella, arbeiten)|arbeitet|Ella trabaja en Siemens.",
    "Wir ___ gern Musik. (hören)|hören|Nos gusta escuchar música.",
    "Wie ___ du? (heißen)|heißt|¿Cómo te llamas?",
    "Was ___ ihr am Wochenende? (machen)|macht|¿Qué hacéis el fin de semana?",
    "Er ___ seinen Schlüssel nicht. (finden)|findet|No encuentra su llave.",
    "Du ___ sehr gut. (tanzen)|tanzt|Bailas muy bien.",
    "Wann ___ Sie nach Hause? (kommen)|kommen|¿Cuándo vuelve usted a casa?",
    "Das Kind ___ im Garten. (spielen)|spielt|El niño juega en el jardín."
  ]
},
{
  id: "g04", level: "A1", title: "Verbos con cambio de vocal",
  goal: "Los verbos irregulares más frecuentes cambian la vocal solo en du y er/sie/es.",
  html: `
<table><thead><tr><th>Cambio</th><th>Infinitivo</th><th>du</th><th>er/sie/es</th></tr></thead><tbody>
<tr><td>e → i</td><td>sprechen, essen, geben, helfen, nehmen</td><td>sprichst, isst, gibst, hilfst, nimmst</td><td>spricht, isst, gibt, hilft, nimmt</td></tr>
<tr><td>e → ie</td><td>sehen, lesen</td><td>siehst, liest</td><td>sieht, liest</td></tr>
<tr><td>a → ä</td><td>fahren, schlafen, tragen, waschen</td><td>fährst, schläfst, trägst, wäschst</td><td>fährt, schläft, trägt, wäscht</td></tr>
<tr><td>au → äu</td><td>laufen</td><td>läufst</td><td>läuft</td></tr>
</tbody></table>
<p>Con <b>ich, wir, ihr, sie/Sie</b> la vocal no cambia: <i>ich spreche, wir fahren</i>.</p>
<p>Especiales: <b>wissen</b> → ich weiß, du weißt, er weiß. <b>werden</b> → du wirst, er wird.</p>`,
  ex: [
    "Er ___ drei Sprachen. (sprechen)|spricht|Habla tres idiomas.",
    "Was ___ du gern? (essen)|isst|¿Qué te gusta comer?",
    "Sie ___ mit dem Bus. (ella, fahren)|fährt|Ella va en autobús.",
    "___ du den Mann dort? (sehen)|Siehst|¿Ves a aquel hombre?",
    "Das Baby ___ noch. (schlafen)|schläft|El bebé todavía duerme.",
    "Er ___ jeden Tag die Zeitung. (lesen)|liest|Lee el periódico cada día.",
    "___ du mir bitte? (helfen)|Hilfst|¿Me ayudas, por favor?",
    "Ich ___ es nicht. (wissen)|weiß|No lo sé.",
    "Wir ___ nach Wien. (fahren)|fahren|Vamos a Viena.",
    "Er ___ eine Brille. (tragen)|trägt|Lleva gafas.",
    "Du ___ sehr schnell. (laufen)|läufst|Corres muy rápido.",
    "Was ___ du? Fisch oder Fleisch? (nehmen)|nimmst|¿Qué tomas? ¿Pescado o carne?"
  ]
},
{
  id: "g05", level: "A1", title: "Orden de la frase: el verbo en posición 2",
  goal: "La regla de oro del alemán.",
  html: `
<p>En la frase principal, el verbo conjugado va <b>siempre en la posición 2</b>. Lo que va en la posición 1 puede cambiar:</p>
<table><thead><tr><th>Posición 1</th><th>Verbo</th><th>Resto</th></tr></thead><tbody>
<tr><td>Ich</td><td>fahre</td><td>morgen nach Berlin.</td></tr>
<tr><td>Morgen</td><td>fahre</td><td>ich nach Berlin.</td></tr>
<tr><td>Nach Berlin</td><td>fahre</td><td>ich morgen.</td></tr>
</tbody></table>
<p>Si algo distinto del sujeto va primero, el sujeto pasa <b>detrás del verbo</b> (inversión).</p>
<p><b>Preguntas con palabra W</b> (was, wo, wann…): W + verbo + sujeto: <i>Wo wohnst du?</i></p>
<p><b>Preguntas de sí/no</b>: el verbo va primero: <i>Wohnst du in Berlin?</i></p>
<p>Orden habitual del resto: <b>tiempo – modo – lugar</b>: <i>Ich fahre morgen mit dem Zug nach Köln.</i></p>`,
  ex: [
    "Heute ___ ich keine Zeit. (haben)|habe|Hoy no tengo tiempo.",
    "Am Montag ___ der Kurs. (beginnen)|beginnt|El lunes empieza el curso.",
    "Wo ___ du? (arbeiten)|arbeitest|¿Dónde trabajas?",
    "___ du Kaffee? (trinken, pregunta sí/no)|Trinkst|¿Bebes café?",
    "Morgen ___ wir nach Hamburg. (fliegen)|fliegen|Mañana volamos a Hamburgo.",
    "Im Sommer ___ es heiß. (sein)|ist|En verano hace calor.",
    "Ordena: ich / heute / gehe / ins Kino → Heute ___|gehe ich ins Kino|Hoy voy al cine.",
    "Ordena: kommst / woher / du → ___?|Woher kommst du|¿De dónde eres?",
    "Ordena: nach Berlin / mit dem Zug / morgen / fahre → Ich ___.|fahre morgen mit dem Zug nach Berlin|Mañana voy en tren a Berlín.",
    "Jetzt ___ ich nach Hause. (gehen)|gehe|Ahora me voy a casa."
  ]
},
{
  id: "g06", level: "A1", title: "Artículos y género: der, die, das",
  goal: "Aprender cada sustantivo con su artículo. Algunas terminaciones te ayudan.",
  html: `
<p>Hay tres géneros. El artículo determinado es <b>der</b> (masculino), <b>die</b> (femenino), <b>das</b> (neutro); en plural siempre <b>die</b>. El indeterminado: <b>ein</b> (m./n.), <b>eine</b> (f.).</p>
<p>El género alemán no coincide con el español: <i>der Tisch</i> (la mesa), <i>die Sonne</i> (el sol), <i>das Mädchen</i> (la chica).</p>
<p><b>Reglas fiables por terminación:</b></p>
<table><thead><tr><th>Terminación</th><th>Género</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td>-ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ie</td><td>die</td><td>die Zeitung, die Freiheit, die Information</td></tr>
<tr><td>-chen, -lein, -um, -ment</td><td>das</td><td>das Mädchen, das Zentrum, das Medikament</td></tr>
<tr><td>-ling, -ismus, -or, días, meses, estaciones</td><td>der</td><td>der Frühling, der Montag, der Motor</td></tr>
<tr><td>-e (unos 90 % de los casos)</td><td>die</td><td>die Lampe, die Tasche (excepción: der Name, der Junge)</td></tr>
<tr><td>Infinitivos usados como sustantivo</td><td>das</td><td>das Essen, das Leben</td></tr>
</tbody></table>
<p><b>Palabras compuestas:</b> manda la última: <i>die Küche + der Tisch = der Küchentisch</i>.</p>
<p>Estrategia: en la app, cada sustantivo lleva color (azul der, rojo die, verde das) y tienes que escribir el artículo.</p>`,
  ex: [
    "___ Zeitung (artículo determinado)|die|el periódico",
    "___ Mädchen|das|la chica",
    "___ Freiheit|die|la libertad",
    "___ Montag|der|el lunes",
    "___ Information|die|la información",
    "___ Zentrum|das|el centro",
    "___ Frühling|der|la primavera",
    "___ Universität|die|la universidad",
    "___ Essen (la comida)|das|la comida",
    "___ Küchentisch|der|la mesa de cocina",
    "Ich habe ___ Bruder. (ein/eine)|einen|Tengo un hermano. (acusativo: lo verás en la lección 8)",
    "Das ist ___ Lampe. (ein/eine)|eine|Es una lámpara."
  ]
},
{
  id: "g07", level: "A1", title: "El plural",
  goal: "Reconocer los cinco patrones de plural.",
  html: `
<p>No hay una regla única. Aprende el plural con la palabra (la app lo muestra siempre). Patrones principales:</p>
<table><thead><tr><th>Patrón</th><th>Típico de</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td>-(e)n</td><td>femeninos (la mayoría)</td><td>die Frau → die Frauen, die Lampe → die Lampen</td></tr>
<tr><td>-e (a veces con umlaut)</td><td>masculinos</td><td>der Tag → die Tage, der Stuhl → die Stühle</td></tr>
<tr><td>-er (con umlaut si se puede)</td><td>neutros cortos</td><td>das Kind → die Kinder, das Haus → die Häuser</td></tr>
<tr><td>— (sin cambio, a veces umlaut)</td><td>-er, -el, -en, -chen</td><td>der Lehrer → die Lehrer, der Vater → die Väter</td></tr>
<tr><td>-s</td><td>palabras extranjeras, acabadas en vocal</td><td>das Auto → die Autos, das Handy → die Handys</td></tr>
</tbody></table>
<p>El artículo plural es siempre <b>die</b>. El plural de <i>ein</i> no existe: <i>ein Kind → Kinder</i>.</p>`,
  ex: [
    "die Frau → die ___|Frauen|las mujeres",
    "das Kind → die ___|Kinder|los niños",
    "der Tag → die ___|Tage|los días",
    "das Auto → die ___|Autos|los coches",
    "der Lehrer → die ___|Lehrer|los profesores",
    "das Haus → die ___|Häuser|las casas",
    "der Stuhl → die ___|Stühle|las sillas",
    "die Lampe → die ___|Lampen|las lámparas",
    "das Buch → die ___|Bücher|los libros",
    "der Apfel → die ___|Äpfel|las manzanas"
  ]
},
{
  id: "g08", level: "A1", title: "Acusativo y negación (kein / nicht)",
  goal: "Marcar el complemento directo. Solo cambia el masculino.",
  html: `
<p>El <b>acusativo</b> es el complemento directo (¿qué? ¿a quién?). Lo piden verbos como haben, brauchen, kaufen, sehen, nehmen, es gibt.</p>
<table><thead><tr><th></th><th>Masculino</th><th>Femenino</th><th>Neutro</th><th>Plural</th></tr></thead><tbody>
<tr><td>Nominativo</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>Acusativo</td><td><b>den / einen</b></td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
</tbody></table>
<p><b>Truco:</b> solo cambia el masculino (der → den, ein → einen).</p>
<p><b>kein</b> niega sustantivos con artículo indeterminado o sin artículo: <i>Ich habe kein Auto. Ich habe keine Zeit. Ich habe keinen Hund.</i> Se declina como ein.</p>
<p><b>nicht</b> niega el resto: verbos, adjetivos, sustantivos con artículo determinado: <i>Ich komme nicht. Das ist nicht teuer. Ich finde den Schlüssel nicht.</i></p>`,
  ex: [
    "Ich kaufe ___ Tisch. (der)|den|Compro la mesa.",
    "Hast du ___ Bruder? (ein)|einen|¿Tienes un hermano?",
    "Ich nehme ___ Suppe. (die)|die|Tomo la sopa.",
    "Wir brauchen ___ Auto. (ein)|ein|Necesitamos un coche.",
    "Es gibt hier ___ Supermarkt. (ein)|einen|Aquí hay un supermercado.",
    "Ich habe ___ Zeit. (kein)|keine|No tengo tiempo.",
    "Er hat ___ Hund. (kein)|keinen|No tiene perro.",
    "Das Hotel ist ___ teuer. (negación)|nicht|El hotel no es caro.",
    "Wir haben ___ Kinder. (kein)|keine|No tenemos hijos.",
    "Ich verstehe dich ___. (negación)|nicht|No te entiendo.",
    "Siehst du ___ Mann dort? (der)|den|¿Ves a ese hombre de ahí?"
  ]
},
{
  id: "g09", level: "A1", title: "Verbos modales",
  goal: "können, müssen, wollen, dürfen, sollen, möchten: el infinitivo va al final.",
  html: `
<table><thead><tr><th></th><th>können</th><th>müssen</th><th>wollen</th><th>dürfen</th><th>sollen</th><th>möchten</th></tr></thead><tbody>
<tr><td>ich</td><td>kann</td><td>muss</td><td>will</td><td>darf</td><td>soll</td><td>möchte</td></tr>
<tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td><td>darfst</td><td>sollst</td><td>möchtest</td></tr>
<tr><td>er/sie/es</td><td>kann</td><td>muss</td><td>will</td><td>darf</td><td>soll</td><td>möchte</td></tr>
<tr><td>wir</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td><td>sollen</td><td>möchten</td></tr>
<tr><td>ihr</td><td>könnt</td><td>müsst</td><td>wollt</td><td>dürft</td><td>sollt</td><td>möchtet</td></tr>
<tr><td>sie/Sie</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td><td>sollen</td><td>möchten</td></tr>
</tbody></table>
<p>Ojo: ich y er/sie/es son iguales y <b>sin -t</b>: <i>ich kann, er kann</i>.</p>
<p><b>Estructura (paréntesis verbal):</b> modal en posición 2, infinitivo al final: <i>Ich <b>muss</b> heute lange <b>arbeiten</b>.</i></p>
<p><b>müssen nicht</b> = no hace falta. <b>nicht dürfen</b> = estar prohibido.</p>`,
  ex: [
    "Ich ___ gut schwimmen. (können)|kann|Sé nadar bien.",
    "Du ___ mehr schlafen. (müssen)|musst|Tienes que dormir más.",
    "Wir ___ nach Italien fahren. (wollen)|wollen|Queremos ir a Italia.",
    "Hier ___ man nicht rauchen. (dürfen)|darf|Aquí no se puede fumar.",
    "___ ich das Fenster öffnen? (dürfen)|Darf|¿Puedo abrir la ventana?",
    "Er ___ einen Kaffee. (möchten)|möchte|Él quiere un café.",
    "Ihr ___ jetzt nach Hause gehen. (können)|könnt|Podéis iros a casa ya.",
    "Der Arzt sagt, ich ___ weniger essen. (sollen)|soll|El médico dice que debo comer menos.",
    "Ordena: ich / heute / arbeiten / muss → Ich ___.|muss heute arbeiten|Hoy tengo que trabajar.",
    "Ordena: du / kommen / kannst / morgen → ___?|Kannst du morgen kommen|¿Puedes venir mañana?"
  ]
},
{
  id: "g10", level: "A1", title: "Verbos separables",
  goal: "aufstehen, anrufen, einkaufen… El prefijo se va al final.",
  html: `
<p>Muchos verbos tienen un prefijo separable (an-, auf-, aus-, ein-, mit-, zu-, fern-, zurück-, vor-…). En presente, el prefijo va <b>al final de la frase</b>:</p>
<p><i>aufstehen → Ich <b>stehe</b> um sieben Uhr <b>auf</b>.</i></p>
<p><i>anrufen → <b>Rufst</b> du mich morgen <b>an</b>?</i></p>
<p>Con modal, el verbo va junto al final: <i>Ich muss morgen früh <b>aufstehen</b>.</i></p>
<p>El acento cae en el prefijo: <b>AUF</b>stehen, <b>AN</b>rufen.</p>
<p><b>No se separan</b> los prefijos be-, emp-, ent-, er-, ge-, miss-, ver-, zer-: <i>Ich verstehe. Ich bezahle.</i></p>`,
  ex: [
    "Ich ___ um sieben Uhr ___. (aufstehen) → escribe «stehe auf»|stehe auf|Me levanto a las siete.",
    "Wann ___ der Film ___? (anfangen) → escribe «fängt an»|fängt an|¿Cuándo empieza la película?",
    "Wir ___ am Samstag ___. (einkaufen)|kaufen ein|El sábado hacemos la compra.",
    "Er ___ seine Mutter ___. (anrufen)|ruft an|Llama a su madre.",
    "___ du ___? (mitkommen) → «Kommst mit»|Kommst mit|¿Vienes?",
    "Der Zug ___ um 10 Uhr ___. (ankommen)|kommt an|El tren llega a las 10.",
    "Ich muss morgen früh ___. (aufstehen)|aufstehen|Mañana tengo que madrugar.",
    "Abends ___ ich ___. (fernsehen)|sehe fern|Por la noche veo la tele.",
    "Ich ___ das nicht. (verstehen)|verstehe|No lo entiendo.",
    "Bitte ___ Sie das Formular ___. (ausfüllen)|füllen aus|Por favor, rellene el formulario."
  ]
},
{
  id: "g11", level: "A1", title: "Posesivos",
  goal: "mein, dein, sein, ihr, unser, euer, Ihr: se declinan como ein/kein.",
  html: `
<table><thead><tr><th>Persona</th><th>Posesivo</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>ich</td><td>mein</td><td>mein Vater, meine Mutter</td></tr>
<tr><td>du</td><td>dein</td><td>dein Auto</td></tr>
<tr><td>er / es</td><td>sein</td><td>sein Bruder (de él)</td></tr>
<tr><td>sie</td><td>ihr</td><td>ihr Bruder (de ella)</td></tr>
<tr><td>wir</td><td>unser</td><td>unser Haus</td></tr>
<tr><td>ihr</td><td>euer</td><td>eure Wohnung (euer pierde la -e- al declinar)</td></tr>
<tr><td>sie (pl.)</td><td>ihr</td><td>ihre Kinder</td></tr>
<tr><td>Sie</td><td>Ihr</td><td>Ihr Name</td></tr>
</tbody></table>
<p>Terminaciones = las de ein/kein: femenino y plural <b>-e</b>; masculino acusativo <b>-en</b>: <i>Ich suche meinen Schlüssel.</i></p>
<p>Diferencia clave con el español: «su» se traduce según el poseedor: <i>sein</i> (de él), <i>ihr</i> (de ella/ellos), <i>Ihr</i> (de usted).</p>`,
  ex: [
    "Das ist ___ Mutter. (mi)|meine|Esta es mi madre.",
    "Ist das ___ Handy? (tu)|dein|¿Es este tu móvil?",
    "Peter sucht ___ Schlüssel. (su, acusativo)|seinen|Peter busca su llave.",
    "Anna ruft ___ Vater an. (su, acusativo)|ihren|Anna llama a su padre.",
    "___ Haus ist sehr alt. (nuestra)|Unser|Nuestra casa es muy vieja.",
    "Wo ist ___ Wohnung? (vuestra)|eure|¿Dónde está vuestro piso?",
    "Wie ist ___ Name? (su, de usted)|Ihr|¿Cuál es su nombre?",
    "Die Kinder spielen mit ___ Hund. (su, de ellos; dativo m.)|ihrem|Los niños juegan con su perro.",
    "Ich liebe ___ Kinder. (mis)|meine|Quiero a mis hijos.",
    "Hast du ___ Pass? (tu, acusativo m.)|deinen|¿Tienes tu pasaporte?"
  ]
},
{
  id: "g12", level: "A1", title: "Imperativo",
  goal: "Dar instrucciones, pedir y aconsejar.",
  html: `
<table><thead><tr><th>Forma</th><th>Cómo se forma</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>du</td><td>forma de «du» sin -st y sin pronombre</td><td>du kommst → <b>Komm!</b> · du nimmst → <b>Nimm!</b></td></tr>
<tr><td>ihr</td><td>forma de «ihr» sin pronombre</td><td>ihr kommt → <b>Kommt!</b></td></tr>
<tr><td>Sie</td><td>infinitivo + Sie</td><td><b>Kommen Sie!</b></td></tr>
</tbody></table>
<p>Los verbos con a → ä <b>no</b> cambian en imperativo: <i>du fährst → Fahr!</i> Los de e → i sí: <i>Gib! Nimm! Sprich!</i></p>
<p>sein es irregular: <b>Sei</b> ruhig! <b>Seid</b> leise! <b>Seien Sie</b> pünktlich!</p>
<p>Añade <b>bitte</b> o <b>mal</b> para suavizar: <i>Komm mal her! Hilf mir bitte!</i></p>`,
  ex: [
    "___ bitte langsam! (sprechen, du)|Sprich|¡Habla despacio, por favor!",
    "___ mir das Salz! (geben, du)|Gib|¡Dame la sal!",
    "___ Sie bitte Platz! (nehmen, Sie)|Nehmen|¡Tome asiento, por favor!",
    "___ leise, Kinder! (sein, ihr)|Seid|¡Silencio, niños!",
    "___ vorsichtig! (fahren, du)|Fahr|¡Conduce con cuidado!",
    "___ nicht so laut! (sein, du)|Sei|¡No hagas tanto ruido!",
    "___ mal her! (kommen, du)|Komm|¡Ven aquí!",
    "___ Sie die Tür, bitte! (schließen, Sie)|Schließen|Cierre la puerta, por favor.",
    "___ mir bitte! (helfen, du)|Hilf|¡Ayúdame, por favor!",
    "___ das Buch! (lesen, ihr)|Lest|¡Leed el libro!"
  ]
},
{
  id: "g13", level: "A2", title: "El dativo",
  goal: "El complemento indirecto (¿a quién?) y los verbos que piden dativo.",
  html: `
<table><thead><tr><th></th><th>Masculino</th><th>Femenino</th><th>Neutro</th><th>Plural</th></tr></thead><tbody>
<tr><td>Nominativo</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
<tr><td>Acusativo</td><td>den / einen</td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
<tr><td>Dativo</td><td><b>dem / einem</b></td><td><b>der / einer</b></td><td><b>dem / einem</b></td><td><b>den</b> + -n en el sustantivo</td></tr>
</tbody></table>
<p>Pronombres en dativo: <b>mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen</b>.</p>
<p><b>Verbos con dativo</b> (hay que memorizarlos): helfen, danken, gefallen, gehören, schmecken, passen, antworten, gratulieren, fehlen, wehtun.</p>
<p><b>Con dos objetos:</b> persona en dativo, cosa en acusativo: <i>Ich gebe <b>dem Kind</b> (D) <b>einen Apfel</b> (A).</i></p>
<p>Expresiones fijas: <i>Mir ist kalt. Wie geht es dir? Das ist mir egal.</i></p>`,
  ex: [
    "Ich helfe ___ Mann. (der)|dem|Ayudo al hombre.",
    "Das Buch gehört ___ Frau. (die)|der|El libro es de la mujer.",
    "Ich gebe ___ Kind einen Apfel. (das)|dem|Le doy una manzana al niño.",
    "Die Stadt gefällt ___. (a mí)|mir|La ciudad me gusta.",
    "Wie geht es ___? (a ti)|dir|¿Cómo estás?",
    "Ich schenke ___ Blumen. (a ella)|ihr|Le regalo flores (a ella).",
    "Kannst du ___ helfen? (a nosotros)|uns|¿Puedes ayudarnos?",
    "Ich danke ___ für die Hilfe. (a usted)|Ihnen|Le agradezco la ayuda.",
    "Er spielt mit ___ Kindern. (die, pl.)|den|Juega con los niños.",
    "Die Hose passt ___ nicht. (a él)|ihm|El pantalón no le queda bien (a él).",
    "Ich schreibe ___ Freundin eine E-Mail. (mein)|meiner|Escribo un correo a mi amiga."
  ]
},
{
  id: "g14", level: "A2", title: "Preposiciones con acusativo y con dativo",
  goal: "Cada preposición fija un caso. Memoriza las dos listas.",
  html: `
<table><thead><tr><th>Siempre acusativo</th><th>Siempre dativo</th></tr></thead><tbody>
<tr><td><b>durch, für, gegen, ohne, um</b><br>(regla: «DOGFU»)</td><td><b>aus, bei, mit, nach, seit, von, zu</b> (+ gegenüber, außer)</td></tr>
<tr><td><i>für den Chef, ohne meinen Hund, um den Tisch</i></td><td><i>mit dem Bus, nach dem Essen, seit einem Jahr, zu der → zur Arbeit</i></td></tr>
</tbody></table>
<p><b>Contracciones frecuentes:</b> zu dem → <b>zum</b>, zu der → <b>zur</b>, von dem → <b>vom</b>, bei dem → <b>beim</b>.</p>
<p><b>zu / nach / in</b> para ir a un lugar: <i>zu</i> personas y lugares concretos (zum Arzt), <i>nach</i> ciudades, países sin artículo y <i>nach Hause</i>, <i>in</i> países con artículo (in die Schweiz).</p>
<p><b>zu Hause</b> = en casa. <b>nach Hause</b> = a casa.</p>`,
  ex: [
    "Das Geschenk ist für ___ Vater. (mein)|meinen|El regalo es para mi padre.",
    "Ich fahre mit ___ Fahrrad. (das)|dem|Voy en bici.",
    "Wir gehen durch ___ Park. (der)|den|Pasamos por el parque.",
    "Sie kommt aus ___ Schweiz. (die)|der|Ella es de Suiza.",
    "Ich wohne seit ___ Jahr hier. (ein)|einem|Vivo aquí desde hace un año.",
    "Ich gehe ___ Arzt. (zu + dem)|zum|Voy al médico.",
    "Er fährt ___ Arbeit. (zu + der)|zur|Va al trabajo.",
    "Ich gehe nie ohne ___ Handy aus dem Haus. (mein)|mein|Nunca salgo de casa sin mi móvil.",
    "Nach ___ Essen gehen wir spazieren. (das)|dem|Después de comer vamos a pasear.",
    "Ich bin heute ___ Hause. (en casa)|zu|Hoy estoy en casa.",
    "Wir fahren morgen ___ Berlin. (a)|nach|Mañana vamos a Berlín."
  ]
},
{
  id: "g15", level: "A2", title: "Preposiciones de doble régimen: ¿wo? o ¿wohin?",
  goal: "in, an, auf, unter, über, vor, hinter, neben, zwischen.",
  html: `
<p>Estas nueve preposiciones usan:</p>
<ul><li><b>Dativo</b> si indican <b>ubicación</b> (pregunta <i>wo?</i>, ¿dónde?): <i>Das Buch liegt auf <b>dem</b> Tisch.</i></li>
<li><b>Acusativo</b> si indican <b>movimiento hacia un destino</b> (pregunta <i>wohin?</i>, ¿adónde?): <i>Ich lege das Buch auf <b>den</b> Tisch.</i></li></ul>
<p><b>Parejas de verbos:</b></p>
<table><thead><tr><th>Wohin? (acción, acusativo)</th><th>Wo? (estado, dativo)</th></tr></thead><tbody>
<tr><td>legen (poner tumbado)</td><td>liegen (estar tumbado)</td></tr>
<tr><td>stellen (poner de pie)</td><td>stehen (estar de pie)</td></tr>
<tr><td>hängen (colgar)</td><td>hängen (estar colgado)</td></tr>
<tr><td>(sich) setzen (sentar[se])</td><td>sitzen (estar sentado)</td></tr>
</tbody></table>
<p>Contracciones: in dem → <b>im</b>, in das → <b>ins</b>, an dem → <b>am</b>, an das → <b>ans</b>.</p>`,
  ex: [
    "Ich gehe ___ Kino. (in + das, wohin)|ins|Voy al cine.",
    "Ich bin ___ Kino. (in + dem, wo)|im|Estoy en el cine.",
    "Das Bild hängt an ___ Wand. (die, wo)|der|El cuadro cuelga de la pared.",
    "Ich hänge das Bild an ___ Wand. (die, wohin)|die|Cuelgo el cuadro en la pared.",
    "Die Katze liegt unter ___ Bett. (das)|dem|El gato está debajo de la cama.",
    "Stell die Flasche auf ___ Tisch! (der)|den|¡Pon la botella sobre la mesa!",
    "Wir sitzen ___ Garten. (in + dem)|im|Estamos sentados en el jardín.",
    "Der Schlüssel ___ auf dem Tisch. (liegen/legen)|liegt|La llave está sobre la mesa.",
    "Ich ___ das Handy auf das Sofa. (liegen/legen)|lege|Pongo el móvil en el sofá.",
    "Im Sommer fahren wir ___ Meer. (an + das)|ans|En verano vamos a la playa.",
    "Das Auto steht vor ___ Haus. (das)|dem|El coche está delante de la casa."
  ]
},
{
  id: "g16", level: "A2", title: "El Perfekt: hablar del pasado",
  goal: "El pasado más usado en la lengua hablada.",
  html: `
<p><b>Estructura:</b> haben / sein (posición 2) + <b>participio</b> (al final): <i>Ich <b>habe</b> Pizza <b>gegessen</b>.</i></p>
<p><b>Participio regular:</b> ge- + raíz + -t: machen → <b>gemacht</b>, kaufen → <b>gekauft</b>, arbeiten → <b>gearbeitet</b>.</p>
<p><b>Participio irregular:</b> ge- + raíz (a menudo con vocal distinta) + -en: sehen → <b>gesehen</b>, trinken → <b>getrunken</b>, schreiben → <b>geschrieben</b>. Se memorizan (la app los da en cada verbo).</p>
<p><b>Separables:</b> ge- entre prefijo y raíz: einkaufen → ein<b>ge</b>kauft, aufstehen → auf<b>ge</b>standen.</p>
<p><b>Sin ge-:</b> verbos en -ieren (studiert, telefoniert) y con prefijo inseparable (bezahlt, verstanden, erklärt).</p>
<p><b>¿haben o sein?</b> <b>sein</b> con verbos de movimiento de un lugar a otro (gehen, fahren, fliegen, kommen) o cambio de estado (aufstehen, einschlafen, sterben, werden), y con sein y bleiben. El resto (la gran mayoría), <b>haben</b>.</p>`,
  ex: [
    "Ich ___ gestern Fußball gespielt. (haben/sein)|habe|Ayer jugué al fútbol.",
    "Wir ___ nach Wien gefahren. (haben/sein)|sind|Fuimos a Viena.",
    "Hast du den Film ___? (sehen)|gesehen|¿Has visto la película?",
    "Er hat einen Brief ___. (schreiben)|geschrieben|Ha escrito una carta.",
    "Ich habe Brot ___. (kaufen)|gekauft|He comprado pan.",
    "Sie hat in Madrid ___. (studieren)|studiert|Ella estudió en Madrid.",
    "Ich bin um sechs Uhr ___. (aufstehen)|aufgestanden|Me levanté a las seis.",
    "Wir haben am Samstag ___. (einkaufen)|eingekauft|El sábado hicimos la compra.",
    "Hast du die Rechnung ___? (bezahlen)|bezahlt|¿Has pagado la cuenta?",
    "Wo ___ du gestern gewesen? (haben/sein)|bist|¿Dónde estuviste ayer?",
    "Ich habe das nicht ___. (verstehen)|verstanden|No lo he entendido.",
    "Er ___ zu Hause geblieben. (haben/sein)|ist|Se ha quedado en casa."
  ]
},
{
  id: "g17", level: "A2", title: "Präteritum de sein, haben y los modales",
  goal: "Incluso hablando, estos verbos van en Präteritum.",
  html: `
<table><thead><tr><th></th><th>sein</th><th>haben</th><th>können</th><th>müssen</th><th>wollen</th></tr></thead><tbody>
<tr><td>ich</td><td>war</td><td>hatte</td><td>konnte</td><td>musste</td><td>wollte</td></tr>
<tr><td>du</td><td>warst</td><td>hattest</td><td>konntest</td><td>musstest</td><td>wolltest</td></tr>
<tr><td>er/sie/es</td><td>war</td><td>hatte</td><td>konnte</td><td>musste</td><td>wollte</td></tr>
<tr><td>wir</td><td>waren</td><td>hatten</td><td>konnten</td><td>mussten</td><td>wollten</td></tr>
<tr><td>ihr</td><td>wart</td><td>hattet</td><td>konntet</td><td>musstet</td><td>wolltet</td></tr>
<tr><td>sie/Sie</td><td>waren</td><td>hatten</td><td>konnten</td><td>mussten</td><td>wollten</td></tr>
</tbody></table>
<p>También: dürfen → durfte, sollen → sollte, mögen → mochte. Los modales pierden el umlaut.</p>
<p>En la conversación se dice <i>Ich war krank</i> (no «ich bin krank gewesen»), aunque ambas son correctas.</p>`,
  ex: [
    "Gestern ___ ich krank. (sein)|war|Ayer estuve enfermo.",
    "Wir ___ keine Zeit. (haben)|hatten|No teníamos tiempo.",
    "___ du schon in Berlin? (sein)|Warst|¿Has estado ya en Berlín?",
    "Ich ___ nicht kommen. (können)|konnte|No pude venir.",
    "Er ___ lange arbeiten. (müssen)|musste|Tuvo que trabajar mucho.",
    "Sie ___ Ärztin werden. (wollen)|wollte|Ella quería ser médica.",
    "Wo ___ ihr am Wochenende? (sein)|wart|¿Dónde estuvisteis el fin de semana?",
    "Als Kind ___ ich einen Hund. (haben)|hatte|De niño tenía un perro.",
    "Die Kinder ___ nicht fernsehen. (dürfen)|durften|Los niños no podían ver la tele.",
    "Das Wetter ___ schön. (sein)|war|Hizo buen tiempo."
  ]
},
{
  id: "g18", level: "A2", title: "Subordinadas: weil, dass, wenn, ob",
  goal: "En la subordinada, el verbo conjugado va al final.",
  html: `
<p>Con conjunciones subordinantes (<b>weil, dass, wenn, ob, als, obwohl, bevor, nachdem, damit, während</b>…) el verbo conjugado se va <b>al final</b>:</p>
<p><i>Ich lerne Deutsch, <b>weil</b> ich in Berlin <b>arbeite</b>.</i></p>
<p>Con dos verbos, el conjugado es el último: <i>…, weil ich morgen arbeiten <b>muss</b>. …, dass er gekommen <b>ist</b>.</i></p>
<p>Separables, juntos: <i>…, weil ich früh <b>aufstehe</b>.</i></p>
<p><b>Si la subordinada va primero</b>, ocupa la posición 1 y el verbo principal va justo detrás: <i>Wenn es regnet, <b>bleibe</b> ich zu Hause.</i></p>
<p><b>denn</b> también significa «porque», pero no cambia el orden: <i>…, denn ich arbeite in Berlin.</i></p>
<p><b>ob</b> = si (pregunta indirecta): <i>Ich weiß nicht, ob er kommt.</i> <b>wenn</b> = si (condición) / cuando.</p>`,
  ex: [
    "Ich bleibe zu Hause, weil ich krank ___. (sein)|bin|Me quedo en casa porque estoy enfermo.",
    "Ich glaube, dass er recht ___. (haben)|hat|Creo que tiene razón.",
    "Wenn es ___, gehen wir nicht. (regnen)|regnet|Si llueve, no vamos.",
    "Weißt du, ob der Laden heute offen ___? (sein)|ist|¿Sabes si la tienda está abierta hoy?",
    "Ich lerne Deutsch, weil ich in Wien arbeiten ___. (wollen)|will|Aprendo alemán porque quiero trabajar en Viena.",
    "Er sagt, dass er morgen ___. (kommen)|kommt|Dice que viene mañana.",
    "Wenn ich Zeit habe, ___ ich dich an. (anrufen)|rufe|Si tengo tiempo, te llamo.",
    "Ich bin müde, weil ich früh ___ bin. (aufstehen)|aufgestanden|Estoy cansado porque me he levantado temprano.",
    "Ordena: ich / weil / habe / keine Zeit → Ich komme nicht, ___.|weil ich keine Zeit habe|No vengo porque no tengo tiempo.",
    "Ordena: er / dass / spricht / gut Deutsch → Ich weiß, ___.|dass er gut Deutsch spricht|Sé que habla bien alemán.",
    "Ich komme nicht, ___ ich bin krank. (denn/weil)|denn|No vengo porque estoy enfermo."
  ]
},
{
  id: "g19", level: "A2", title: "Comparativo y superlativo",
  goal: "Comparar personas, cosas y opciones.",
  html: `
<table><thead><tr><th></th><th>Forma</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Comparativo</td><td>adjetivo + <b>-er</b> + <b>als</b></td><td>Berlin ist größ<b>er als</b> Wien.</td></tr>
<tr><td>Superlativo</td><td><b>am</b> + adjetivo + <b>-sten</b></td><td>Die Zugspitze ist <b>am höchsten</b>.</td></tr>
<tr><td>Igualdad</td><td><b>so</b> + adjetivo + <b>wie</b></td><td>Er ist <b>so groß wie</b> ich.</td></tr>
</tbody></table>
<p>Muchos adjetivos cortos añaden umlaut: alt → älter → am ältesten, jung → jünger, groß → größer, kalt → kälter, warm → wärmer.</p>
<p><b>Irregulares:</b> gut → besser → am besten · viel → mehr → am meisten · gern → lieber → am liebsten · hoch → höher → am höchsten · nah → näher → am nächsten.</p>
<p>Adjetivos en -d, -t, -s, -ß, -z: superlativo en <b>-esten</b>: am ältesten, am heißesten.</p>
<p>¡Cuidado! «que» en comparación es <b>als</b>, nunca «wie».</p>`,
  ex: [
    "Mein Bruder ist ___ als ich. (alt)|älter|Mi hermano es mayor que yo.",
    "Der Zug ist ___ als der Bus. (schnell)|schneller|El tren es más rápido que el autobús.",
    "Ich trinke ___ Tee als Kaffee. (gern)|lieber|Prefiero el té al café.",
    "Dieses Hotel ist ___ als das andere. (gut)|besser|Este hotel es mejor que el otro.",
    "Im Juli ist es am ___. (heiß)|heißesten|En julio es cuando más calor hace.",
    "Er arbeitet ___ als ich. (viel)|mehr|Trabaja más que yo.",
    "Anna ist so groß ___ Maria. (que/como)|wie|Anna es tan alta como María.",
    "Madrid ist größer ___ Sevilla. (que)|als|Madrid es más grande que Sevilla.",
    "Am ___ esse ich Paella. (gern, superlativo)|liebsten|Lo que más me gusta comer es paella.",
    "Der Mount Everest ist am ___. (hoch)|höchsten|El Everest es el más alto."
  ]
},
{
  id: "g20", level: "A2", title: "Verbos reflexivos",
  goal: "sich freuen, sich treffen, sich waschen…",
  html: `
<table><thead><tr><th></th><th>Acusativo</th><th>Dativo</th></tr></thead><tbody>
<tr><td>ich</td><td>mich</td><td>mir</td></tr>
<tr><td>du</td><td>dich</td><td>dir</td></tr>
<tr><td>er/sie/es</td><td>sich</td><td>sich</td></tr>
<tr><td>wir</td><td>uns</td><td>uns</td></tr>
<tr><td>ihr</td><td>euch</td><td>euch</td></tr>
<tr><td>sie/Sie</td><td>sich</td><td>sich</td></tr>
</tbody></table>
<p>Normalmente se usa el <b>acusativo</b>: <i>Ich freue <b>mich</b>.</i></p>
<p>Si en la frase ya hay otro complemento directo, el reflexivo va en <b>dativo</b>: <i>Ich wasche <b>mir</b> die Hände. Ich putze <b>mir</b> die Zähne.</i></p>
<p>Algunos verbos son reflexivos en alemán y no en español, y al revés: <i>sich beeilen</i> (darse prisa), pero <i>aufstehen</i> (levantarse) no es reflexivo.</p>`,
  ex: [
    "Ich freue ___ auf den Urlaub. (refl.)|mich|Tengo ganas de que lleguen las vacaciones.",
    "Wir treffen ___ um acht. (refl.)|uns|Quedamos a las ocho.",
    "Beeil ___! (refl., du)|dich|¡Date prisa!",
    "Er interessiert ___ für Kunst. (refl.)|sich|Le interesa el arte.",
    "Ich wasche ___ die Hände. (refl., dativo)|mir|Me lavo las manos.",
    "Habt ihr ___ gut erholt? (refl.)|euch|¿Habéis descansado bien?",
    "Kannst du ___ an ihn erinnern? (refl.)|dich|¿Te acuerdas de él?",
    "Putz ___ die Zähne! (refl., dativo, du)|dir|¡Lávate los dientes!",
    "Setzen Sie ___, bitte. (refl.)|sich|Siéntese, por favor.",
    "Ich ziehe ___ schnell an. (refl.)|mich|Me visto rápido."
  ]
},
{
  id: "g21", level: "A2", title: "Declinación del adjetivo",
  goal: "El adjetivo delante del sustantivo lleva terminación. Con tres tablas lo dominas.",
  html: `
<p>Si el adjetivo va <b>después</b> del verbo, no cambia: <i>Das Auto ist neu.</i> Si va <b>delante</b> del sustantivo, sí: <i>das neu<b>e</b> Auto</i>.</p>
<p><b>1. Tras artículo determinado (der, die, das, dieser…):</b> -e o -en.</p>
<table><thead><tr><th></th><th>M</th><th>F</th><th>N</th><th>Pl</th></tr></thead><tbody>
<tr><td>Nom</td><td>der neu<b>e</b></td><td>die neu<b>e</b></td><td>das neu<b>e</b></td><td>die neu<b>en</b></td></tr>
<tr><td>Ak</td><td>den neu<b>en</b></td><td>die neu<b>e</b></td><td>das neu<b>e</b></td><td>die neu<b>en</b></td></tr>
<tr><td>Dat</td><td>dem neu<b>en</b></td><td>der neu<b>en</b></td><td>dem neu<b>en</b></td><td>den neu<b>en</b></td></tr>
</tbody></table>
<p><b>2. Tras artículo indeterminado (ein, kein, mein…):</b> igual que la tabla 1, salvo donde el artículo no muestra el género: <i>ein neu<b>er</b> Tisch</i> (M nom), <i>ein neu<b>es</b> Auto</i> (N nom y ak).</p>
<p><b>3. Sin artículo:</b> el adjetivo toma la terminación del artículo determinado: <i>kalt<b>er</b> Kaffee, kalt<b>e</b> Milch, kalt<b>es</b> Wasser, mit kalt<b>em</b> Wasser</i>.</p>
<p>Regla práctica: <b>alguien tiene que mostrar el género</b>. Si el artículo lo hace, el adjetivo pone -e/-en; si no, lo hace el adjetivo.</p>`,
  ex: [
    "Der ___ Mann ist mein Chef. (alt)|alte|El hombre mayor es mi jefe.",
    "Ich kaufe den ___ Tisch. (rund)|runden|Compro la mesa redonda.",
    "Das ist ein ___ Auto. (neu)|neues|Es un coche nuevo.",
    "Ich habe einen ___ Bruder. (klein)|kleinen|Tengo un hermano pequeño.",
    "Ich trinke gern ___ Wasser. (kalt, sin artículo)|kaltes|Me gusta beber agua fría.",
    "Sie trägt eine ___ Jacke. (rot)|rote|Lleva una chaqueta roja.",
    "Wir wohnen in einem ___ Haus. (groß)|großen|Vivimos en una casa grande.",
    "Das ist ein ___ Tag! (schön)|schöner|¡Es un día bonito!",
    "Die ___ Schuhe sind bequem. (neu, pl.)|neuen|Los zapatos nuevos son cómodos.",
    "Ich trinke ___ Kaffee. (schwarz, sin artículo)|schwarzen|Tomo café solo."
  ]
},
{
  id: "g22", level: "B1", title: "Konjunktiv II: cortesía, deseos y consejos",
  goal: "würde, hätte, wäre, könnte: el condicional alemán.",
  html: `
<table><thead><tr><th>Uso</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Cortesía</td><td><b>Könnten</b> Sie mir helfen? Ich <b>hätte</b> gern einen Kaffee.</td></tr>
<tr><td>Deseo</td><td>Ich <b>wäre</b> gern reich. Wenn ich nur mehr Zeit <b>hätte</b>!</td></tr>
<tr><td>Consejo</td><td>Du <b>solltest</b> mehr schlafen. An deiner Stelle <b>würde</b> ich das nicht machen.</td></tr>
<tr><td>Condición irreal</td><td>Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich mehr reisen.</td></tr>
</tbody></table>
<p><b>Formas:</b> sein → wäre · haben → hätte · können → könnte · müssen → müsste · dürfen → dürfte · sollen → sollte · werden → würde.</p>
<p>Con la mayoría de verbos se usa <b>würde + infinitivo</b>: <i>Ich würde gern nach Japan fliegen.</i></p>
<p>Terminaciones como el Präteritum: ich wäre, du wärst, er wäre, wir wären, ihr wärt, sie wären.</p>`,
  ex: [
    "___ Sie mir bitte helfen? (können)|Könnten|¿Podría ayudarme, por favor?",
    "Ich ___ gern ein Bier. (haben)|hätte|Quisiera una cerveza.",
    "Wenn ich reich ___, würde ich reisen. (sein)|wäre|Si fuera rico, viajaría.",
    "Du ___ mehr Sport machen. (sollen)|solltest|Deberías hacer más deporte.",
    "An deiner Stelle ___ ich zum Arzt gehen. (werden)|würde|Yo que tú iría al médico.",
    "Wenn ich mehr Zeit ___, würde ich Gitarre lernen. (haben)|hätte|Si tuviera más tiempo, aprendería a tocar la guitarra.",
    "Es ___ schön, wenn du kommst. (sein)|wäre|Sería bonito que vinieras.",
    "Wir ___ gern am Meer wohnen. (werden)|würden|Nos gustaría vivir junto al mar.",
    "___ ich kurz Ihr Telefon benutzen? (dürfen)|Dürfte|¿Podría usar un momento su teléfono?",
    "Ich ___ eigentlich arbeiten, aber ich habe keine Lust. (müssen)|müsste|En realidad tendría que trabajar, pero no tengo ganas."
  ]
},
{
  id: "g23", level: "B1", title: "Oraciones de relativo",
  goal: "der, die, das… también son pronombres relativos.",
  html: `
<p>El relativo toma el <b>género y número</b> del sustantivo al que se refiere y el <b>caso</b> que exige su función en la subordinada. El verbo va al final.</p>
<table><thead><tr><th></th><th>M</th><th>F</th><th>N</th><th>Pl</th></tr></thead><tbody>
<tr><td>Nom</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Ak</td><td>den</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Dat</td><td>dem</td><td>der</td><td>dem</td><td><b>denen</b></td></tr>
<tr><td>Gen</td><td>dessen</td><td>deren</td><td>dessen</td><td>deren</td></tr>
</tbody></table>
<p><i>Das ist der Mann, <b>der</b> neben mir wohnt.</i> (sujeto → nominativo)</p>
<p><i>Das ist der Mann, <b>den</b> ich gestern gesehen habe.</i> (complemento directo → acusativo)</p>
<p><i>Das ist der Mann, <b>dem</b> ich geholfen habe.</i> (helfen + dativo)</p>
<p>Con preposición, va delante del relativo: <i>die Stadt, <b>in der</b> ich wohne</i>.</p>`,
  ex: [
    "Das ist die Frau, ___ in Berlin wohnt.|die|Esa es la mujer que vive en Berlín.",
    "Der Film, ___ ich gesehen habe, war gut.|den|La película que vi era buena.",
    "Das ist das Kind, ___ ich geholfen habe.|dem|Ese es el niño al que ayudé.",
    "Die Leute, mit ___ ich arbeite, sind nett.|denen|La gente con la que trabajo es maja.",
    "Der Mann, ___ dort steht, ist mein Vater.|der|El hombre que está ahí es mi padre.",
    "Das Buch, ___ du mir geschenkt hast, ist toll.|das|El libro que me regalaste es genial.",
    "Die Stadt, in ___ ich wohne, ist klein.|der|La ciudad en la que vivo es pequeña.",
    "Der Freund, ___ Auto kaputt ist, kommt mit dem Bus.|dessen|El amigo cuyo coche está roto viene en autobús.",
    "Die Frau, ___ ich die Blumen gegeben habe, ist meine Nachbarin.|der|La mujer a la que le di las flores es mi vecina.",
    "Das ist ein Problem, ___ wir lösen müssen.|das|Es un problema que tenemos que resolver."
  ]
},
{
  id: "g24", level: "B1", title: "La voz pasiva",
  goal: "Cuando importa la acción, no quién la hace.",
  html: `
<p><b>Presente:</b> werden + participio: <i>Das Haus <b>wird</b> gebaut.</i> (Se construye la casa.)</p>
<p><b>Präteritum:</b> wurde + participio: <i>Das Haus <b>wurde</b> 1900 gebaut.</i></p>
<p><b>Perfekt:</b> ist + participio + <b>worden</b>: <i>Das Haus <b>ist</b> renoviert <b>worden</b>.</i></p>
<p><b>Con modal:</b> modal + participio + werden: <i>Das muss sofort <b>gemacht werden</b>.</i></p>
<p>El agente se introduce con <b>von</b> + dativo: <i>Das Essen wird von meinem Vater gekocht.</i></p>
<p>En español suele traducirse con «se»: <i>Hier wird Deutsch gesprochen</i> = Aquí se habla alemán.</p>`,
  ex: [
    "Hier ___ Deutsch gesprochen. (werden, presente)|wird|Aquí se habla alemán.",
    "Das Haus wurde 1950 ___. (bauen)|gebaut|La casa se construyó en 1950.",
    "Die Briefe ___ morgen geschickt. (werden, presente pl.)|werden|Las cartas se envían mañana.",
    "Das Auto ist repariert ___.|worden|El coche ha sido reparado.",
    "Das Fenster muss geschlossen ___.|werden|Hay que cerrar la ventana.",
    "Amerika ___ 1492 entdeckt. (werden, Präteritum)|wurde|América fue descubierta en 1492.",
    "Das Essen wird ___ meiner Mutter gekocht. (por)|von|La comida la cocina mi madre.",
    "Die Rechnung ist schon ___ worden. (bezahlen)|bezahlt|La factura ya se ha pagado.",
    "In Deutschland ___ der Müll getrennt. (werden, presente)|wird|En Alemania se separa la basura.",
    "Der Patient wurde sofort ___. (operieren)|operiert|El paciente fue operado inmediatamente."
  ]
},
{
  id: "g25", level: "B1", title: "Infinitivo con zu, um … zu, damit",
  goal: "Encadenar acciones con naturalidad.",
  html: `
<p>Tras muchos verbos y expresiones se usa <b>zu + infinitivo</b> al final: <i>Ich habe keine Lust, <b>zu</b> arbeiten. Es ist schwer, Deutsch <b>zu</b> lernen. Ich versuche, mehr <b>zu</b> lesen.</i></p>
<p>Separables: <b>zu</b> entre prefijo y raíz: <i>Vergiss nicht, mich an<b>zu</b>rufen.</i></p>
<p>No llevan zu: los modales, werden, lassen, y verbos como gehen, sehen, hören + infinitivo.</p>
<p><b>um … zu</b> = para (mismo sujeto): <i>Ich lerne Deutsch, <b>um</b> in Berlin <b>zu</b> arbeiten.</i></p>
<p><b>damit</b> = para que (sujetos distintos, o también el mismo): <i>Ich spreche langsam, <b>damit</b> du mich verstehst.</i></p>
<p>También: <b>ohne … zu</b> (sin), <b>statt … zu</b> (en lugar de).</p>`,
  ex: [
    "Ich habe keine Zeit, ins Kino ___ gehen.|zu|No tengo tiempo de ir al cine.",
    "Es ist wichtig, jeden Tag ___ üben.|zu|Es importante practicar cada día.",
    "Vergiss nicht, mich ___. (anrufen)|anzurufen|No te olvides de llamarme.",
    "Ich spare Geld, ___ ein Auto zu kaufen.|um|Ahorro dinero para comprarme un coche.",
    "Ich erkläre es dir, ___ du es verstehst.|damit|Te lo explico para que lo entiendas.",
    "Er ging, ohne Tschüss ___ sagen.|zu|Se fue sin decir adiós.",
    "Ich kann heute nicht ___. (kommen)|kommen|Hoy no puedo venir.",
    "Hast du Lust, morgen ___? (mitkommen)|mitzukommen|¿Te apetece venir mañana?",
    "Ich lerne Deutsch, um in Österreich ___ arbeiten.|zu|Aprendo alemán para trabajar en Austria.",
    "Ich fange an, Deutsch ___ verstehen.|zu|Empiezo a entender alemán."
  ]
},
{
  id: "g26", level: "B1", title: "Präteritum para narrar",
  goal: "El pasado de los textos escritos, cuentos y noticias.",
  html: `
<p>En textos escritos y narraciones se usa el Präteritum. En la conversación, el Perfekt.</p>
<p><b>Regulares:</b> raíz + <b>-te</b> + terminación: <i>ich machte, du machtest, er machte, wir machten, ihr machtet, sie machten</i>.</p>
<p><b>Irregulares:</b> cambio de vocal, sin -te; ich y er sin terminación: <i>ich ging, du gingst, er ging, wir gingen</i>.</p>
<table><thead><tr><th>Infinitivo</th><th>Präteritum</th><th>Infinitivo</th><th>Präteritum</th></tr></thead><tbody>
<tr><td>gehen</td><td>ging</td><td>kommen</td><td>kam</td></tr>
<tr><td>sehen</td><td>sah</td><td>geben</td><td>gab</td></tr>
<tr><td>fahren</td><td>fuhr</td><td>finden</td><td>fand</td></tr>
<tr><td>sprechen</td><td>sprach</td><td>nehmen</td><td>nahm</td></tr>
<tr><td>schreiben</td><td>schrieb</td><td>bleiben</td><td>blieb</td></tr>
<tr><td>denken</td><td>dachte</td><td>bringen</td><td>brachte</td></tr>
<tr><td>wissen</td><td>wusste</td><td>stehen</td><td>stand</td></tr>
</tbody></table>
<p>Todas las formas están en las fichas de verbos de la app.</p>`,
  ex: [
    "Gestern ___ ich ins Kino. (gehen)|ging|Ayer fui al cine.",
    "Er ___ um zehn Uhr nach Hause. (kommen)|kam|Volvió a casa a las diez.",
    "Wir ___ in einem kleinen Dorf. (wohnen)|wohnten|Vivíamos en un pueblo pequeño.",
    "Sie ___ einen langen Brief. (schreiben)|schrieb|Ella escribió una carta larga.",
    "Es ___ einmal ein König. (geben)|gab|Érase una vez un rey.",
    "Ich ___ nicht, was ich sagen sollte. (wissen)|wusste|No sabía qué decir.",
    "Die Kinder ___ im Garten. (spielen)|spielten|Los niños jugaban en el jardín.",
    "Er ___ den Zug um acht. (nehmen)|nahm|Cogió el tren de las ocho.",
    "Wir ___ mit dem Auto nach Italien. (fahren)|fuhren|Fuimos en coche a Italia.",
    "Ich ___ an dich. (denken)|dachte|Pensaba en ti."
  ]
},
{
  id: "g27", level: "B1", title: "Verbos con preposición; darauf y worauf",
  goal: "warten auf, denken an, sich freuen über… y cómo preguntar por ellos.",
  html: `
<p>Muchos verbos van con una preposición fija. Apréndelos como bloque (la app los muestra así):</p>
<table><thead><tr><th>Verbo</th><th>Significado</th></tr></thead><tbody>
<tr><td>warten auf + Ak</td><td>esperar a/algo</td></tr>
<tr><td>denken an + Ak</td><td>pensar en</td></tr>
<tr><td>sich freuen auf + Ak / über + Ak</td><td>tener ganas de (futuro) / alegrarse por (presente o pasado)</td></tr>
<tr><td>sich interessieren für + Ak</td><td>interesarse por</td></tr>
<tr><td>sprechen über + Ak / mit + Dat</td><td>hablar de / con</td></tr>
<tr><td>Angst haben vor + Dat</td><td>tener miedo de</td></tr>
<tr><td>teilnehmen an + Dat</td><td>participar en</td></tr>
</tbody></table>
<p><b>Para cosas</b>, el pronombre es <b>da(r)- + preposición</b>: <i>Ich warte auf den Bus. → Ich warte <b>darauf</b>.</i></p>
<p><b>Para preguntar por cosas:</b> <b>wo(r)- + preposición</b>: <i><b>Worauf</b> wartest du?</i></p>
<p><b>Para personas:</b> preposición + pronombre: <i>Ich warte auf ihn. <b>Auf wen</b> wartest du?</i></p>
<p>Se añade -r- si la preposición empieza por vocal: dar<b>a</b>uf, wor<b>ü</b>ber.</p>`,
  ex: [
    "Ich warte ___ den Bus.|auf|Espero el autobús.",
    "Er denkt oft ___ seine Familie.|an|Piensa a menudo en su familia.",
    "Sie interessiert sich ___ Musik.|für|A ella le interesa la música.",
    "Ich habe Angst ___ Spinnen.|vor|Me dan miedo las arañas.",
    "Ich freue mich ___ die Ferien. (futuro)|auf|Tengo ganas de que lleguen las vacaciones.",
    "___ wartest du? (pregunta por una cosa: auf)|Worauf|¿A qué esperas?",
    "Ich freue mich ___. (sobre eso: über)|darüber|Me alegro de ello.",
    "___ denkst du? (pregunta por una persona: an)|An wen|¿En quién piensas?",
    "Wir sprechen ___ das Wetter.|über|Hablamos del tiempo.",
    "Ich nehme ___ einem Deutschkurs teil.|an|Participo en un curso de alemán."
  ]
},
{
  id: "g28", level: "B1", title: "Genitivo",
  goal: "Posesión formal y preposiciones como wegen, trotz, während.",
  html: `
<table><thead><tr><th></th><th>M</th><th>F</th><th>N</th><th>Pl</th></tr></thead><tbody>
<tr><td>Genitivo</td><td>des / eines + <b>-(e)s</b></td><td>der / einer</td><td>des / eines + <b>-(e)s</b></td><td>der</td></tr>
</tbody></table>
<p><i>das Auto <b>des</b> Mann<b>es</b>, die Tasche <b>der</b> Frau, das Ende <b>des</b> Film<b>s</b></i>.</p>
<p>Con nombres propios: <b>-s</b> sin apóstrofo: <i>Peters Auto, Annas Bruder</i>.</p>
<p>En la lengua hablada se usa mucho <b>von + dativo</b>: <i>das Auto von meinem Vater</i>.</p>
<p><b>Preposiciones con genitivo:</b> wegen (a causa de), trotz (a pesar de), während (durante), statt (en lugar de), innerhalb / außerhalb (dentro / fuera de), aufgrund (debido a).</p>`,
  ex: [
    "Das ist das Auto ___ Lehrers. (der)|des|Es el coche del profesor.",
    "Die Farbe ___ Tasche gefällt mir. (die)|der|Me gusta el color del bolso.",
    "Das ist ___ Bruder. (de Anna)|Annas|Es el hermano de Anna.",
    "Wegen ___ Regens bleiben wir zu Hause. (der)|des|Por la lluvia nos quedamos en casa.",
    "Trotz ___ Kälte gehen wir spazieren. (die)|der|A pesar del frío vamos a pasear.",
    "Während ___ Films hat er geschlafen. (der)|des|Durante la película se durmió.",
    "Am Ende ___ Woche fahre ich weg. (die)|der|Al final de la semana me voy.",
    "Die Meinung ___ Experten ist wichtig. (die, pl.)|der|La opinión de los expertos es importante.",
    "Das Zimmer ___ Kindes ist klein. (das)|des|La habitación del niño es pequeña.",
    "Statt ___ Busses nehme ich ein Taxi. (der)|des|En lugar del autobús cojo un taxi."
  ]
},
{
  id: "g29", level: "B1", title: "Conectores: deshalb, trotzdem, obwohl, als / wenn",
  goal: "Unir ideas como un hablante de nivel B1.",
  html: `
<table><thead><tr><th>Tipo</th><th>Conectores</th><th>Orden</th></tr></thead><tbody>
<tr><td>Posición 0 (no cuentan)</td><td>und, aber, oder, denn, sondern</td><td>Ich bin müde, <b>aber</b> ich <b>arbeite</b>.</td></tr>
<tr><td>Adverbios (ocupan posición 1)</td><td>deshalb, deswegen, trotzdem, dann, danach, außerdem, sonst</td><td>Ich bin müde, <b>deshalb gehe</b> ich ins Bett.</td></tr>
<tr><td>Subordinantes (verbo al final)</td><td>weil, obwohl, als, wenn, dass, ob, bevor, nachdem, während, sobald, damit</td><td><b>Obwohl</b> ich müde <b>bin</b>, arbeite ich.</td></tr>
</tbody></table>
<p><b>als vs. wenn</b> (cuando): <b>als</b> para un hecho único en el pasado (<i>Als ich Kind war…</i>); <b>wenn</b> para hechos repetidos o futuros (<i>Immer wenn ich in Berlin bin… / Wenn ich ankomme, rufe ich an</i>).</p>
<p><b>Futur I:</b> werden + infinitivo, para predicciones o planes firmes: <i>Morgen <b>wird</b> es regnen. Ich <b>werde</b> dich anrufen.</i></p>`,
  ex: [
    "Es regnet, ___ bleiben wir zu Hause. (por eso)|deshalb|Llueve, por eso nos quedamos en casa.",
    "Es regnet, ___ gehen wir spazieren. (aun así)|trotzdem|Llueve; aun así vamos a pasear.",
    "___ es regnet, gehen wir spazieren. (aunque)|Obwohl|Aunque llueve, vamos a pasear.",
    "___ ich ein Kind war, wohnte ich in Toledo. (cuando, una vez)|Als|Cuando era niño, vivía en Toledo.",
    "Immer ___ ich in Berlin bin, besuche ich sie. (cuando, repetido)|wenn|Siempre que estoy en Berlín, la visito.",
    "Ich bin krank, deshalb ___ ich nicht. (kommen)|komme|Estoy enfermo, por eso no voy.",
    "Morgen ___ es regnen. (Futur I)|wird|Mañana lloverá.",
    "Ich ___ dich morgen anrufen. (Futur I)|werde|Te llamaré mañana.",
    "Er ist nicht nur klug, ___ auch fleißig.|sondern|No solo es listo, sino también trabajador.",
    "Beeil dich, ___ verpassen wir den Zug. (si no)|sonst|Date prisa, que si no perdemos el tren."
  ]
}
];
