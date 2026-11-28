/* Lecturas graduadas adicionales. Textos originales escritos para esta app. */
window.DATA_TEXTS = (window.DATA_TEXTS || []).concat([
{
  id: "t10", level: "A1", title: "Mein Tag",
  text: `Ich stehe jeden Tag um sieben Uhr auf. Zuerst dusche ich, dann trinke ich einen Kaffee.
Um acht Uhr fahre ich mit dem Bus zur Arbeit. Die Fahrt dauert zwanzig Minuten.
Ich arbeite von halb neun bis fünf. Um eins mache ich Mittagspause und esse mit meinen Kollegen.
Am Abend koche ich oder ich gehe mit meiner Freundin ins Restaurant. Danach sehen wir fern oder lesen.
Um elf Uhr gehe ich ins Bett. Ich bin dann sehr müde.`,
  gloss: { "zuerst": "primero", "die Fahrt": "el trayecto", "halb neun": "las ocho y media", "Mittagspause": "pausa para comer", "ins Bett": "a la cama" },
  q: [
    { q: "Wann steht er auf?", o: ["Um sechs Uhr", "Um sieben Uhr", "Um acht Uhr"], a: 1 },
    { q: "Wie fährt er zur Arbeit?", o: ["Mit dem Auto", "Mit dem Fahrrad", "Mit dem Bus"], a: 2 },
    { q: "Wann geht er ins Bett?", o: ["Um zehn Uhr", "Um elf Uhr", "Um zwölf Uhr"], a: 1 }
  ]
},
{
  id: "t11", level: "A1", title: "Im Supermarkt",
  text: `Heute ist Samstag. Maria kauft im Supermarkt ein. Sie hat eine Liste.
Sie braucht Brot, Milch, Käse, Tomaten und Äpfel. Für das Abendessen kauft sie auch Nudeln und eine Flasche Wein.
Der Käse ist im Angebot. Maria nimmt zwei Stück.
An der Kasse wartet sie fünf Minuten. Alles kostet 23,40 Euro. Sie bezahlt mit Karte.
Leider hat sie die Tomaten vergessen. Sie geht noch einmal zurück.`,
  gloss: { "die Liste": "la lista", "im Angebot": "de oferta", "die Kasse": "la caja", "leider": "por desgracia", "noch einmal": "otra vez" },
  q: [
    { q: "Was ist im Angebot?", o: ["Der Wein", "Der Käse", "Das Brot"], a: 1 },
    { q: "Wie bezahlt Maria?", o: ["Bar", "Mit Karte", "Mit dem Handy"], a: 1 },
    { q: "Was hat sie vergessen?", o: ["Die Milch", "Die Äpfel", "Die Tomaten"], a: 2 }
  ]
},
{
  id: "t12", level: "A1", title: "Meine Familie",
  text: `Meine Familie ist nicht sehr groß. Ich habe einen Bruder und eine Schwester.
Mein Bruder heißt Carlos. Er ist 29 Jahre alt und wohnt in Barcelona. Er ist Ingenieur.
Meine Schwester heißt Lucía. Sie ist jünger als ich und studiert Medizin in Salamanca.
Meine Eltern wohnen in einem Dorf in der Nähe von Toledo. Mein Vater kocht sehr gern und meine Mutter liest viel.
Im Sommer sind wir alle zusammen bei meinen Eltern. Das finde ich sehr schön.`,
  gloss: { "der Ingenieur": "el ingeniero", "jünger als": "más joven que", "in der Nähe von": "cerca de", "zusammen": "juntos" },
  q: [
    { q: "Wo wohnt Carlos?", o: ["In Toledo", "In Barcelona", "In Salamanca"], a: 1 },
    { q: "Was macht Lucía?", o: ["Sie arbeitet als Ärztin.", "Sie studiert Medizin.", "Sie ist Ingenieurin."], a: 1 },
    { q: "Wann ist die Familie zusammen?", o: ["Im Winter", "Im Sommer", "An Weihnachten"], a: 1 }
  ]
},
{
  id: "t13", level: "A1", title: "Eine Nachricht",
  text: `Hallo Jonas,
wie geht es dir? Ich bin jetzt in Berlin. Die Stadt ist toll, aber das Wetter ist schlecht. Es regnet jeden Tag.
Am Samstag habe ich Zeit. Möchtest du ins Kino gehen? Es gibt einen neuen Film mit Daniel Brühl.
Der Film beginnt um acht Uhr. Wir können vorher etwas essen. Ich kenne ein gutes Restaurant am Alexanderplatz.
Schreib mir bitte bis Freitag.
Viele Grüße
Sara`,
  gloss: { "vorher": "antes", "Viele Grüße": "Saludos", "schreib mir": "escríbeme", "bis Freitag": "antes del viernes (hasta el viernes)" },
  q: [
    { q: "Wie ist das Wetter in Berlin?", o: ["Sonnig", "Es regnet jeden Tag.", "Es schneit."], a: 1 },
    { q: "Was möchte Sara am Samstag machen?", o: ["Ins Kino gehen", "Schwimmen gehen", "Einkaufen"], a: 0 },
    { q: "Bis wann soll Jonas antworten?", o: ["Bis Samstag", "Bis Freitag", "Bis Montag"], a: 1 }
  ]
},
{
  id: "t14", level: "A1", title: "Am Bahnhof",
  text: `Reisender: Guten Tag. Eine Fahrkarte nach Hamburg, bitte.
Angestellte: Einfach oder hin und zurück?
Reisender: Hin und zurück, bitte.
Angestellte: Wann möchten Sie fahren?
Reisender: Heute Nachmittag. Gibt es einen Zug um drei Uhr?
Angestellte: Ja, der ICE fährt um 15:12 Uhr von Gleis 7. Sie müssen nicht umsteigen.
Reisender: Super. Wie viel kostet das?
Angestellte: Das macht 89 Euro.
Reisender: Kann ich mit Karte bezahlen?
Angestellte: Natürlich. Gute Reise!`,
  gloss: { "einfach": "solo ida", "hin und zurück": "ida y vuelta", "das Gleis": "la vía", "umsteigen": "hacer transbordo", "Gute Reise!": "¡Buen viaje!" },
  q: [
    { q: "Wohin fährt der Reisende?", o: ["Nach Berlin", "Nach Hamburg", "Nach München"], a: 1 },
    { q: "Von welchem Gleis fährt der Zug?", o: ["Gleis 3", "Gleis 7", "Gleis 12"], a: 1 },
    { q: "Muss er umsteigen?", o: ["Ja, einmal", "Ja, zweimal", "Nein"], a: 2 }
  ]
},
{
  id: "t15", level: "A2", title: "Der erste Arbeitstag",
  text: `Gestern war mein erster Arbeitstag in der neuen Firma. Ich war sehr nervös und bin schon um sechs Uhr aufgewacht.
Um acht Uhr hat mich meine Chefin an der Rezeption abgeholt. Sie hat mir das Büro gezeigt und mich den Kollegen vorgestellt. Alle waren sehr freundlich.
Am Vormittag habe ich einen Laptop und ein Passwort bekommen. Leider hat das Passwort am Anfang nicht funktioniert, deshalb musste ich die IT-Abteilung anrufen.
Mittags sind wir zusammen in die Kantine gegangen. Das Essen war nicht besonders gut, aber billig.
Am Nachmittag hatte ich mein erstes Meeting. Ich habe nicht alles verstanden, weil die Kollegen sehr schnell gesprochen haben. Aber das ist normal, denke ich.
Um fünf Uhr bin ich müde, aber zufrieden nach Hause gefahren.`,
  gloss: { "aufgewacht": "despertado (aufwachen)", "vorgestellt": "presentado", "die Kantine": "el comedor de empresa", "nicht besonders": "no especialmente", "zufrieden": "satisfecho" },
  q: [
    { q: "Wer hat sie an der Rezeption abgeholt?", o: ["Ein Kollege", "Die Chefin", "Die IT-Abteilung"], a: 1 },
    { q: "Welches Problem gab es?", o: ["Der Laptop war kaputt.", "Das Passwort hat nicht funktioniert.", "Sie hat den Bus verpasst."], a: 1 },
    { q: "Warum hat sie im Meeting nicht alles verstanden?", o: ["Weil die Kollegen schnell gesprochen haben.", "Weil das Meeting auf Englisch war.", "Weil sie müde war."], a: 0 }
  ]
},
{
  id: "t16", level: "A2", title: "Ein Brief an den Vermieter",
  text: `Sehr geehrter Herr Wagner,
seit drei Tagen funktioniert in meiner Wohnung die Heizung nicht. Es ist sehr kalt, besonders am Abend und in der Nacht.
Ich habe schon versucht, die Heizung selbst zu reparieren, aber es hat nicht geklappt.
Außerdem tropft im Bad seit letzter Woche der Wasserhahn.
Könnten Sie bitte so schnell wie möglich einen Handwerker schicken? Ich bin von Montag bis Freitag ab 17 Uhr zu Hause. Am Wochenende bin ich den ganzen Tag da.
Sie erreichen mich unter der Nummer 0176 1234567.
Vielen Dank im Voraus.
Mit freundlichen Grüßen
Elena Ruiz`,
  gloss: { "Sehr geehrter Herr …": "Estimado señor …", "tropfen": "gotear", "der Wasserhahn": "el grifo", "der Handwerker": "el técnico, el operario", "im Voraus": "de antemano", "Mit freundlichen Grüßen": "Atentamente" },
  q: [
    { q: "Seit wann funktioniert die Heizung nicht?", o: ["Seit gestern", "Seit drei Tagen", "Seit letzter Woche"], a: 1 },
    { q: "Was ist im Bad kaputt?", o: ["Die Dusche", "Der Wasserhahn", "Die Toilette"], a: 1 },
    { q: "Wann ist Elena unter der Woche zu Hause?", o: ["Den ganzen Tag", "Ab 17 Uhr", "Nur am Vormittag"], a: 1 }
  ]
},
{
  id: "t17", level: "A2", title: "Gesund leben",
  text: `Viele Menschen möchten gesünder leben, aber es ist nicht immer leicht. Martin ist 45 Jahre alt und arbeitet den ganzen Tag am Computer.
Letztes Jahr hatte er oft Rückenschmerzen und war immer müde. Sein Arzt hat ihm gesagt, dass er mehr Sport machen und weniger Zucker essen soll.
Jetzt fährt Martin jeden Tag mit dem Fahrrad zur Arbeit. Am Wochenende geht er mit seinem Hund im Wald spazieren.
Er isst mehr Obst und Gemüse und trinkt keine Cola mehr. Am Anfang war das schwer, weil er Süßigkeiten sehr liebt.
Nach sechs Monaten fühlt er sich viel besser. Er hat fünf Kilo abgenommen und schläft besser.`,
  gloss: { "gesünder": "más sano", "die Rückenschmerzen": "el dolor de espalda", "die Süßigkeiten": "los dulces", "abgenommen": "adelgazado (abnehmen)", "sich fühlen": "sentirse" },
  q: [
    { q: "Welches Problem hatte Martin?", o: ["Kopfschmerzen", "Rückenschmerzen", "Bauchschmerzen"], a: 1 },
    { q: "Wie fährt er jetzt zur Arbeit?", o: ["Mit dem Fahrrad", "Mit dem Auto", "Mit der U-Bahn"], a: 0 },
    { q: "Warum war es am Anfang schwer?", o: ["Weil er keine Zeit hatte.", "Weil er Süßigkeiten liebt.", "Weil er kein Fahrrad hatte."], a: 1 }
  ]
},
{
  id: "t18", level: "A2", title: "Feste in Deutschland",
  text: `In Deutschland gibt es viele Feste. Das wichtigste ist Weihnachten. Die Familie feiert am 24. Dezember, am Heiligabend. Man schmückt einen Weihnachtsbaum und packt am Abend die Geschenke aus.
Im Dezember besuchen viele Leute auch die Weihnachtsmärkte. Dort trinkt man Glühwein und isst Bratwurst oder gebrannte Mandeln.
An Silvester, dem 31. Dezember, feiern die Deutschen mit Freunden. Um Mitternacht gibt es ein Feuerwerk.
Im Frühling feiert man Ostern. Die Kinder suchen bunte Eier im Garten.
Im Februar oder März ist Karneval, besonders in Köln, Düsseldorf und Mainz. Dann tragen die Menschen Kostüme und feiern auf der Straße.`,
  gloss: { "der Heiligabend": "la Nochebuena", "schmücken": "decorar", "auspacken": "abrir (regalos)", "der Glühwein": "vino caliente con especias", "gebrannte Mandeln": "almendras garrapiñadas", "Silvester": "Nochevieja", "das Feuerwerk": "los fuegos artificiales", "bunt": "de colores" },
  q: [
    { q: "Wann packt man in Deutschland die Weihnachtsgeschenke aus?", o: ["Am 6. Januar", "Am Abend des 24. Dezember", "Am 25. Dezember morgens"], a: 1 },
    { q: "Was trinkt man auf dem Weihnachtsmarkt?", o: ["Bier", "Glühwein", "Saft"], a: 1 },
    { q: "Wo feiert man besonders Karneval?", o: ["In Berlin und Hamburg", "In Köln, Düsseldorf und Mainz", "In München"], a: 1 }
  ]
},
{
  id: "t19", level: "A2", title: "Mit dem Rad durch die Stadt",
  text: `In vielen deutschen Städten fahren die Menschen gern Fahrrad. Von Münster sagt man zum Beispiel, dass es dort mehr Fahrräder als Einwohner gibt.
Fahrradfahren hat viele Vorteile: Es ist billig, gesund und gut für die Umwelt. Außerdem steht man nicht im Stau und findet immer einen Parkplatz.
Aber man muss auch einige Regeln beachten. Man fährt auf dem Radweg, nicht auf dem Gehweg. In der Nacht braucht das Fahrrad Licht.
Ein Helm ist in Deutschland nicht Pflicht, aber viele Leute tragen trotzdem einen.
Wer kein eigenes Fahrrad hat, kann in vielen Städten eins mieten. Man bezahlt mit einer App.`,
  gloss: { "der Einwohner": "el habitante", "der Stau": "el atasco", "beachten": "respetar, tener en cuenta", "der Radweg": "el carril bici", "der Gehweg": "la acera", "die Pflicht": "la obligación", "trotzdem": "aun así" },
  q: [
    { q: "Was sagt der Text über Münster?", o: ["Es gibt dort keine Radwege.", "Es soll dort mehr Fahrräder als Einwohner geben.", "Fahrräder sind dort verboten."], a: 1 },
    { q: "Wo fährt man mit dem Fahrrad?", o: ["Auf dem Gehweg", "Auf dem Radweg", "Auf der Autobahn"], a: 1 },
    { q: "Ist ein Helm in Deutschland Pflicht?", o: ["Ja", "Nein", "Nur in der Nacht"], a: 1 }
  ]
},
{
  id: "t20", level: "B1", title: "Ehrenamt: Helfen in der Freizeit",
  text: `Fast 30 Millionen Menschen in Deutschland engagieren sich ehrenamtlich, das heißt, sie arbeiten in ihrer Freizeit, ohne dafür Geld zu bekommen. So steht es zumindest in großen Umfragen der letzten Jahre.
Die Bereiche sind sehr verschieden: Manche trainieren eine Kinder-Fußballmannschaft, andere helfen bei der Freiwilligen Feuerwehr, besuchen ältere Menschen oder geben Geflüchteten Deutschunterricht.
Warum machen Menschen das? Viele sagen, dass sie etwas für die Gesellschaft tun und gleichzeitig Spaß haben wollen. Außerdem lernt man neue Leute kennen und sammelt Erfahrungen, die auch im Beruf nützlich sein können.
Allerdings klagen viele Vereine darüber, dass es immer schwieriger wird, junge Menschen für ein langfristiges Engagement zu gewinnen. Junge Leute engagieren sich lieber in kurzen Projekten, die zu ihrem flexiblen Alltag passen.`,
  gloss: { "ehrenamtlich": "como voluntario", "sich engagieren": "comprometerse, participar", "die Freiwillige Feuerwehr": "los bomberos voluntarios", "Geflüchtete": "refugiados", "gleichzeitig": "al mismo tiempo", "klagen": "quejarse", "langfristig": "a largo plazo" },
  q: [
    { q: "Was bedeutet „ehrenamtlich arbeiten“?", o: ["In der Freizeit ohne Bezahlung arbeiten", "In Teilzeit arbeiten", "Für den Staat arbeiten"], a: 0 },
    { q: "Welchen Grund nennen viele Ehrenamtliche?", o: ["Sie wollen Geld sparen.", "Sie wollen etwas für die Gesellschaft tun.", "Sie müssen es für die Schule machen."], a: 1 },
    { q: "Welches Problem haben viele Vereine?", o: ["Sie haben zu viele Mitglieder.", "Junge Menschen engagieren sich selten langfristig.", "Sie bekommen kein Geld vom Staat."], a: 1 }
  ]
},
{
  id: "t21", level: "B1", title: "Das Bewerbungsgespräch",
  text: `Ein Vorstellungsgespräch ist für die meisten Menschen eine stressige Situation. Mit einer guten Vorbereitung kann man aber viel richtig machen.
Zuerst sollte man sich über die Firma informieren: Was produziert sie, wie viele Mitarbeiter hat sie, welche Werte sind ihr wichtig? Wer das weiß, kann zeigen, dass er sich wirklich für die Stelle interessiert.
Typische Fragen sind zum Beispiel: „Warum möchten Sie bei uns arbeiten?“ oder „Was sind Ihre Stärken und Schwächen?“. Es ist sinnvoll, die Antworten vorher laut zu üben, am besten mit einer anderen Person.
Pünktlichkeit spielt in Deutschland eine große Rolle. Man sollte etwa zehn Minuten vor dem Termin da sein.
Am Ende des Gesprächs darf man ruhig selbst Fragen stellen, zum Beispiel zur Einarbeitung oder zum Team. Das zeigt Interesse und Engagement.`,
  gloss: { "das Vorstellungsgespräch": "la entrevista de trabajo", "die Vorbereitung": "la preparación", "die Werte": "los valores", "die Stärken und Schwächen": "los puntos fuertes y débiles", "sinnvoll": "conveniente, sensato", "die Einarbeitung": "el periodo de formación inicial", "ruhig": "tranquilamente (aquí: sin problema)" },
  q: [
    { q: "Was sollte man vor dem Gespräch tun?", o: ["Sich über die Firma informieren", "Den Chef anrufen", "Das Gehalt verhandeln"], a: 0 },
    { q: "Wann sollte man ankommen?", o: ["Genau pünktlich", "Etwa zehn Minuten vorher", "Eine Stunde vorher"], a: 1 },
    { q: "Warum soll man am Ende Fragen stellen?", o: ["Weil es Pflicht ist.", "Weil es Interesse zeigt.", "Weil das Gespräch sonst zu kurz ist."], a: 1 }
  ]
},
{
  id: "t22", level: "B1", title: "Die Deutsche Bahn",
  text: `Die Deutsche Bahn bringt jeden Tag Millionen Menschen ans Ziel. Für viele ist der Zug eine bequeme und umweltfreundliche Alternative zum Auto oder zum Flugzeug.
Trotzdem ärgern sich viele Fahrgäste über Verspätungen. Besonders im Fernverkehr kommen viele Züge nicht pünktlich an, weil das Schienennetz alt ist und an vielen Stellen gebaut wird.
Wer eine größere Verspätung hat, kann einen Teil des Fahrpreises zurückbekommen. Den Antrag kann man heute einfach online stellen.
Für Pendler gibt es das Deutschlandticket. Damit kann man für einen festen Monatspreis den Nahverkehr in ganz Deutschland nutzen, also Busse, Straßenbahnen, U-Bahnen und Regionalzüge, aber keine ICE-Züge.
Ob die Bahn in Zukunft zuverlässiger wird, hängt vor allem davon ab, wie schnell das Netz modernisiert wird.`,
  gloss: { "ans Ziel": "a su destino", "der Fahrgast": "el pasajero", "der Fernverkehr": "los trenes de larga distancia", "das Schienennetz": "la red ferroviaria", "der Antrag": "la solicitud", "der Pendler": "quien se desplaza a diario al trabajo", "der Nahverkehr": "el transporte de cercanías", "zuverlässig": "fiable" },
  q: [
    { q: "Warum sind viele Züge verspätet?", o: ["Weil es zu wenig Personal gibt.", "Weil das Schienennetz alt ist und gebaut wird.", "Weil zu viele Menschen fahren."], a: 1 },
    { q: "Was kann man bei einer größeren Verspätung tun?", o: ["Einen Teil des Fahrpreises zurückverlangen", "Kostenlos ein Taxi nehmen", "Nichts"], a: 0 },
    { q: "Was kann man mit dem Deutschlandticket NICHT nutzen?", o: ["Busse", "Regionalzüge", "ICE-Züge"], a: 2 }
  ]
},
{
  id: "t23", level: "B1", title: "Wohnen auf dem Land oder in der Stadt?",
  text: `Immer mehr junge Familien überlegen, ob sie in der Stadt bleiben oder aufs Land ziehen sollen. Beide Möglichkeiten haben Vor- und Nachteile.
In der Stadt ist das Angebot an Schulen, Ärzten, Geschäften und Kultur groß. Man braucht oft kein Auto, weil die öffentlichen Verkehrsmittel gut ausgebaut sind. Dafür sind die Mieten hoch und die Wohnungen meistens klein.
Auf dem Land bekommt man für das gleiche Geld oft ein Haus mit Garten. Die Kinder können draußen spielen und die Luft ist sauberer. Allerdings sind die Wege weit: Zum Arbeitsplatz, zum Supermarkt oder zum Kinderarzt muss man häufig mit dem Auto fahren.
Seit viele Menschen zumindest teilweise von zu Hause arbeiten können, ist das Leben auf dem Land für manche attraktiver geworden. Entscheidend ist aber eine schnelle Internetverbindung, und die gibt es noch nicht überall.`,
  gloss: { "aufs Land ziehen": "mudarse al campo", "das Angebot": "la oferta", "gut ausgebaut": "bien desarrollado", "dafür": "en cambio", "häufig": "a menudo", "teilweise": "en parte", "entscheidend": "decisivo" },
  q: [
    { q: "Welcher Vorteil der Stadt wird genannt?", o: ["Niedrige Mieten", "Gute öffentliche Verkehrsmittel", "Große Gärten"], a: 1 },
    { q: "Welcher Nachteil des Landes wird genannt?", o: ["Die Luft ist schlecht.", "Die Wege sind weit.", "Häuser sind teuer."], a: 1 },
    { q: "Was ist für das Leben auf dem Land heute entscheidend?", o: ["Eine schnelle Internetverbindung", "Ein großer Garten", "Ein zweites Auto"], a: 0 }
  ]
},
{
  id: "t24", level: "B1", title: "Künstliche Intelligenz im Alltag",
  text: `Künstliche Intelligenz ist längst Teil unseres Alltags geworden, auch wenn wir es oft nicht bemerken. Sie schlägt uns Filme und Lieder vor, übersetzt Texte und hilft Ärzten, Krankheiten auf Röntgenbildern zu erkennen.
Viele Menschen nutzen inzwischen Chatprogramme, um E-Mails zu schreiben, Fragen zu beantworten oder eine Sprache zu üben. Das spart Zeit, aber es hat auch Grenzen: Die Programme machen Fehler und klingen dabei sehr überzeugend.
Kritiker warnen außerdem vor Problemen beim Datenschutz und befürchten, dass bestimmte Berufe verschwinden könnten. Andere Experten glauben dagegen, dass vor allem neue Aufgaben entstehen werden.
Klar ist: Wer solche Werkzeuge nutzt, sollte die Ergebnisse kritisch prüfen und nicht alles glauben, was auf dem Bildschirm steht.`,
  gloss: { "längst": "hace tiempo", "bemerken": "notar, darse cuenta", "vorschlagen": "proponer, sugerir", "das Röntgenbild": "la radiografía", "überzeugend": "convincente", "der Datenschutz": "la protección de datos", "verschwinden": "desaparecer", "das Werkzeug": "la herramienta", "prüfen": "comprobar" },
  q: [
    { q: "Wobei hilft KI laut Text Ärzten?", o: ["Beim Schreiben von Rezepten", "Beim Erkennen von Krankheiten auf Röntgenbildern", "Bei Operationen"], a: 1 },
    { q: "Welche Grenze von Chatprogrammen wird genannt?", o: ["Sie sind sehr teuer.", "Sie machen Fehler und klingen überzeugend.", "Sie verstehen kein Deutsch."], a: 1 },
    { q: "Was empfiehlt der Text?", o: ["KI nicht zu benutzen", "Die Ergebnisse kritisch zu prüfen", "Nur kostenlose Programme zu nutzen"], a: 1 }
  ]
}
]);
