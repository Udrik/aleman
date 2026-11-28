/* Lecturas graduadas con audio (síntesis de voz), glosario y preguntas.
   Textos originales escritos para esta app. */
window.DATA_TEXTS = [
{
  id: "t01", level: "A1", title: "Ich bin Rubén",
  text: `Hallo! Ich heiße Rubén und ich komme aus Spanien. Ich wohne in Madrid. Ich bin 34 Jahre alt.
Ich arbeite in einem Büro. Meine Arbeit ist interessant, aber manchmal anstrengend.
Ich lerne Deutsch, weil ich nächstes Jahr nach Berlin fahren möchte. Jeden Tag lerne ich eine Stunde.
Am Wochenende spiele ich Fußball oder ich gehe mit Freunden ins Kino. Ich koche auch gern.
Mein Lieblingsessen ist Paella. Und du? Was isst du gern?`,
  gloss: { "anstrengend": "agotador", "nächstes Jahr": "el año que viene", "Lieblingsessen": "comida favorita", "manchmal": "a veces", "jeden Tag": "cada día" },
  q: [
    { q: "Woher kommt Rubén?", o: ["Aus Deutschland", "Aus Spanien", "Aus Italien"], a: 1 },
    { q: "Warum lernt er Deutsch?", o: ["Er möchte nach Berlin fahren.", "Er hat eine deutsche Freundin.", "Er arbeitet in Deutschland."], a: 0 },
    { q: "Was macht er am Wochenende?", o: ["Er arbeitet.", "Er spielt Fußball oder geht ins Kino.", "Er lernt acht Stunden."], a: 1 }
  ]
},
{
  id: "t02", level: "A1", title: "Im Café",
  text: `Kellnerin: Guten Tag! Was möchten Sie trinken?
Anna: Ich hätte gern einen Kaffee mit Milch, bitte.
Kellnerin: Und Sie?
Paul: Für mich einen Tee, bitte. Haben Sie auch Kuchen?
Kellnerin: Ja, wir haben Apfelkuchen und Schokoladenkuchen.
Paul: Dann nehme ich ein Stück Apfelkuchen.
Anna: Ich nehme nichts, danke.
Kellnerin: Gern. Einen Kaffee, einen Tee und ein Stück Apfelkuchen.
Paul: Entschuldigung, wir möchten bitte zahlen.
Kellnerin: Zusammen oder getrennt?
Paul: Zusammen, bitte.
Kellnerin: Das macht zusammen 9,80 Euro.
Paul: Zehn Euro. Stimmt so.
Kellnerin: Vielen Dank! Einen schönen Tag noch!`,
  gloss: { "Kellnerin": "camarera", "Zusammen oder getrennt?": "¿Junto o por separado?", "Stimmt so.": "Quédese con el cambio.", "Apfelkuchen": "tarta de manzana", "zahlen": "pagar" },
  q: [
    { q: "Was trinkt Anna?", o: ["Tee", "Kaffee mit Milch", "Wasser"], a: 1 },
    { q: "Was isst Paul?", o: ["Schokoladenkuchen", "Apfelkuchen", "Nichts"], a: 1 },
    { q: "Wie viel bezahlt Paul?", o: ["9,80 Euro", "10 Euro", "8 Euro"], a: 1 }
  ]
},
{
  id: "t03", level: "A1", title: "Meine Wohnung",
  text: `Ich wohne in einer kleinen Wohnung in Köln. Die Wohnung hat zwei Zimmer, eine Küche und ein Bad.
Das Wohnzimmer ist groß und hell. Dort stehen ein Sofa, ein Tisch und vier Stühle.
Das Schlafzimmer ist klein, aber ruhig. Die Küche ist neu. Ich koche gern, also ist das sehr wichtig für mich.
Die Wohnung hat leider keinen Balkon. Aber in der Nähe gibt es einen schönen Park.
Die Miete ist 750 Euro im Monat. Das ist nicht billig, aber in Köln ist alles teuer.`,
  gloss: { "hell": "luminoso", "ruhig": "tranquilo", "in der Nähe": "cerca", "leider": "por desgracia", "also": "así que" },
  q: [
    { q: "Wie viele Zimmer hat die Wohnung?", o: ["Eins", "Zwei", "Drei"], a: 1 },
    { q: "Wie ist das Schlafzimmer?", o: ["Groß und hell", "Klein, aber ruhig", "Neu und laut"], a: 1 },
    { q: "Was hat die Wohnung nicht?", o: ["Eine Küche", "Einen Balkon", "Ein Bad"], a: 1 }
  ]
},
{
  id: "t04", level: "A2", title: "Ein Wochenende in Hamburg",
  text: `Letztes Wochenende bin ich mit meiner Freundin nach Hamburg gefahren. Wir sind am Freitagabend mit dem Zug angekommen und haben in einem kleinen Hotel am Hafen übernachtet.
Am Samstag hat es leider geregnet. Deshalb sind wir zuerst ins Museum gegangen. Danach haben wir in einem Restaurant Fischbrötchen gegessen. Das ist typisch für Hamburg.
Am Nachmittag hat endlich die Sonne geschienen. Wir haben eine Hafenrundfahrt gemacht und viele Fotos gemacht. Am Abend waren wir in einem Musical.
Am Sonntag sind wir lange im Bett geblieben. Dann haben wir noch einen Spaziergang an der Elbe gemacht. Um 18 Uhr ist unser Zug zurück nach München gefahren.
Es war ein tolles Wochenende! Nächstes Jahr wollen wir wieder nach Hamburg fahren.`,
  gloss: { "Hafen": "puerto", "Hafenrundfahrt": "paseo en barco por el puerto", "Fischbrötchen": "bocadillo de pescado", "geschienen": "brillado (scheinen)", "Spaziergang": "paseo", "die Elbe": "el río Elba" },
  q: [
    { q: "Wie sind sie nach Hamburg gefahren?", o: ["Mit dem Auto", "Mit dem Zug", "Mit dem Flugzeug"], a: 1 },
    { q: "Warum sind sie am Samstag ins Museum gegangen?", o: ["Weil es geregnet hat.", "Weil es kostenlos war.", "Weil die Freundin Kunst liebt."], a: 0 },
    { q: "Was haben sie am Samstagabend gemacht?", o: ["Sie waren im Kino.", "Sie waren in einem Musical.", "Sie sind früh ins Bett gegangen."], a: 1 },
    { q: "Wo wohnen sie wahrscheinlich?", o: ["In Hamburg", "In München", "In Berlin"], a: 1 }
  ]
},
{
  id: "t05", level: "A2", title: "Beim Arzt",
  text: `Ärztin: Guten Morgen, Herr García. Was fehlt Ihnen denn?
Herr García: Guten Morgen. Ich fühle mich seit drei Tagen nicht gut. Ich habe Halsschmerzen und Husten.
Ärztin: Haben Sie auch Fieber?
Herr García: Ja, gestern Abend hatte ich 38,5 Grad.
Ärztin: Machen Sie bitte den Mund auf … Ja, der Hals ist sehr rot. Sie haben eine starke Erkältung.
Herr García: Muss ich Medikamente nehmen?
Ärztin: Ich schreibe Ihnen ein Rezept für Tabletten gegen die Schmerzen. Nehmen Sie dreimal täglich eine Tablette nach dem Essen. Trinken Sie viel Tee und bleiben Sie zu Hause.
Herr García: Kann ich morgen arbeiten?
Ärztin: Nein, besser nicht. Ich schreibe Sie bis Freitag krank. Wenn es nicht besser wird, kommen Sie bitte nächste Woche wieder.
Herr García: Vielen Dank, Frau Doktor.
Ärztin: Gute Besserung!`,
  gloss: { "Was fehlt Ihnen?": "¿Qué le pasa?", "Halsschmerzen": "dolor de garganta", "dreimal täglich": "tres veces al día", "krankschreiben": "dar la baja médica", "Gute Besserung!": "¡Que se mejore!" },
  q: [
    { q: "Seit wann fühlt sich Herr García nicht gut?", o: ["Seit gestern", "Seit drei Tagen", "Seit einer Woche"], a: 1 },
    { q: "Wie oft soll er eine Tablette nehmen?", o: ["Einmal am Tag", "Zweimal am Tag", "Dreimal am Tag"], a: 2 },
    { q: "Was sagt die Ärztin zur Arbeit?", o: ["Er kann morgen arbeiten.", "Er soll bis Freitag zu Hause bleiben.", "Er muss ins Krankenhaus."], a: 1 }
  ]
},
{
  id: "t06", level: "A2", title: "Wohnungssuche in München",
  text: `Lucía ist vor zwei Monaten nach München gezogen, weil sie dort eine neue Stelle gefunden hat. Am Anfang hat sie bei einer Kollegin gewohnt. Jetzt sucht sie eine eigene Wohnung.
Das ist in München nicht einfach. Die Mieten sind sehr hoch und es gibt wenige freie Wohnungen. Für eine Besichtigung kommen oft dreißig oder vierzig Leute.
Lucía hat schon zehn Wohnungen besichtigt. Eine Wohnung war sehr schön, aber zu teuer. Eine andere war günstig, aber sehr weit vom Zentrum entfernt.
Gestern hat sie eine Anzeige für ein Zimmer in einer WG gesehen. Die WG liegt in der Nähe ihrer Firma und das Zimmer kostet 650 Euro warm. Morgen hat sie einen Termin.
Sie hofft, dass sie das Zimmer bekommt. Dann kann sie mit dem Fahrrad zur Arbeit fahren und muss nicht jeden Tag eine Stunde mit der U-Bahn fahren.`,
  gloss: { "die Besichtigung": "la visita (a un piso)", "besichtigen": "visitar, ver (un piso)", "warm": "con gastos incluidos (calefacción, agua)", "entfernt": "alejado", "die Anzeige": "el anuncio" },
  q: [
    { q: "Warum ist Lucía nach München gezogen?", o: ["Wegen einer neuen Stelle", "Wegen ihres Freundes", "Für ihr Studium"], a: 0 },
    { q: "Was ist das Problem in München?", o: ["Es gibt keine Arbeit.", "Die Mieten sind hoch und es gibt wenige Wohnungen.", "Die U-Bahn ist kaputt."], a: 1 },
    { q: "Warum gefällt ihr das WG-Zimmer?", o: ["Es ist sehr groß.", "Es ist in der Nähe ihrer Firma.", "Es ist kostenlos."], a: 1 }
  ]
},
{
  id: "t07", level: "B1", title: "Homeoffice: Fluch oder Segen?",
  text: `Seit einigen Jahren arbeiten in Deutschland viel mehr Menschen von zu Hause aus als früher. Für viele Arbeitnehmer hat das Homeoffice klare Vorteile: Sie sparen sich den Weg zur Arbeit, können ihre Zeit flexibler einteilen und Familie und Beruf besser miteinander verbinden.
Allerdings gibt es auch Nachteile. Manche Beschäftigte fühlen sich zu Hause einsam, weil der persönliche Kontakt zu den Kollegen fehlt. Andere haben Schwierigkeiten, Arbeit und Freizeit zu trennen: Wenn der Laptop immer auf dem Küchentisch steht, liest man E-Mails oft auch am Abend oder am Wochenende.
Auch für die Unternehmen ist die Situation nicht eindeutig. Einerseits können sie Bürofläche und damit Kosten sparen. Andererseits befürchten einige Chefs, dass die Zusammenarbeit im Team schlechter wird.
Viele Firmen haben deshalb ein Modell gewählt, bei dem die Mitarbeiter einige Tage im Büro und einige Tage zu Hause arbeiten. Ob dieses Modell langfristig die beste Lösung ist, wird sich noch zeigen.`,
  gloss: { "Fluch oder Segen": "maldición o bendición", "einteilen": "organizar, repartir", "Beschäftigte": "empleados", "eindeutig": "claro, inequívoco", "befürchten": "temer", "langfristig": "a largo plazo", "wird sich zeigen": "ya se verá" },
  q: [
    { q: "Welcher Vorteil wird im Text genannt?", o: ["Man verdient mehr Geld.", "Man spart sich den Weg zur Arbeit.", "Man hat mehr Urlaub."], a: 1 },
    { q: "Warum fühlen sich manche einsam?", o: ["Weil der Kontakt zu den Kollegen fehlt.", "Weil sie keine Familie haben.", "Weil sie zu viel reisen."], a: 0 },
    { q: "Was befürchten einige Chefs?", o: ["Dass die Büros zu klein sind.", "Dass die Zusammenarbeit schlechter wird.", "Dass die Mitarbeiter kündigen."], a: 1 },
    { q: "Welches Modell haben viele Firmen gewählt?", o: ["Nur Büro", "Nur Homeoffice", "Eine Mischung aus Büro und Homeoffice"], a: 2 }
  ]
},
{
  id: "t08", level: "B1", title: "Mülltrennung in Deutschland",
  text: `Wer zum ersten Mal in Deutschland wohnt, ist oft überrascht, wie viele verschiedene Mülltonnen es gibt. In den meisten Städten trennt man den Abfall in mindestens vier Kategorien.
In die gelbe Tonne oder den gelben Sack kommen Verpackungen aus Plastik und Metall, zum Beispiel Joghurtbecher oder Konservendosen. Die blaue Tonne ist für Papier und Karton. In die braune Tonne wirft man Bioabfall wie Obst- und Gemüsereste. Alles andere kommt in den Restmüll, meistens eine graue oder schwarze Tonne.
Glas wird extra gesammelt: Man bringt leere Flaschen und Gläser zu großen Containern, die nach Farben getrennt sind – weiß, grün und braun.
Viele Flaschen haben außerdem Pfand. Das bedeutet, dass man beim Kauf etwas mehr bezahlt und das Geld zurückbekommt, wenn man die leere Flasche im Supermarkt abgibt.
Die Regeln sind nicht überall gleich, deshalb sollte man sich bei der eigenen Stadt informieren.`,
  gloss: { "die Mülltonne": "el cubo de basura", "der Abfall": "los residuos", "die Verpackung": "el envase", "der Restmüll": "la basura general", "das Pfand": "el depósito (por envase retornable)", "abgeben": "entregar" },
  q: [
    { q: "Wohin kommt ein Joghurtbecher?", o: ["In die blaue Tonne", "In die gelbe Tonne", "In die braune Tonne"], a: 1 },
    { q: "Was ist Pfand?", o: ["Eine Strafe für falsche Mülltrennung", "Geld, das man für leere Flaschen zurückbekommt", "Eine Steuer auf Plastik"], a: 1 },
    { q: "Warum soll man sich bei der eigenen Stadt informieren?", o: ["Weil die Regeln nicht überall gleich sind.", "Weil man eine Tonne kaufen muss.", "Weil Glas verboten ist."], a: 0 }
  ]
},
{
  id: "t09", level: "B1", title: "Wie lernt man am besten eine Sprache?",
  text: `Viele Erwachsene glauben, dass sie zu alt sind, um eine neue Sprache zu lernen. Die Forschung zeigt jedoch, dass Erwachsene sehr gut lernen können, wenn sie die richtigen Methoden verwenden.
Besonders wirksam ist es, den Lernstoff über einen längeren Zeitraum zu verteilen, statt alles an einem Tag zu lernen. Wer Vokabeln heute, in drei Tagen und in einer Woche wiederholt, behält sie deutlich länger.
Genauso wichtig ist es, sich aktiv zu testen. Wenn man versucht, sich an ein Wort zu erinnern, bevor man die Lösung sieht, lernt man mehr als beim bloßen Wiederlesen.
Außerdem braucht man viel Kontakt mit der Sprache: Hören und Lesen von Texten, die man größtenteils versteht, erweitert den Wortschatz auf natürliche Weise.
Und schließlich muss man sprechen. Fehler sind dabei kein Problem, im Gegenteil: Wenn jemand uns korrigiert, merken wir uns die richtige Form besser.`,
  gloss: { "wirksam": "eficaz", "der Lernstoff": "la materia de estudio", "verteilen": "repartir", "behalten": "retener, recordar", "bloß": "mero, simple", "größtenteils": "en su mayor parte", "im Gegenteil": "al contrario" },
  q: [
    { q: "Was zeigt die Forschung über Erwachsene?", o: ["Sie sind zu alt zum Lernen.", "Sie können mit den richtigen Methoden gut lernen.", "Sie lernen nur mit Lehrern."], a: 1 },
    { q: "Was ist besser als Wiederlesen?", o: ["Sich aktiv testen", "Mehr schlafen", "Wörter abschreiben"], a: 0 },
    { q: "Welche Rolle spielen Fehler laut Text?", o: ["Man soll sie vermeiden.", "Mit Korrektur helfen sie beim Lernen.", "Sie sind nur für Kinder normal."], a: 1 }
  ]
}
];
