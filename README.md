# Deutsch täglich

App web para aprender alemán (A1–B1) con un plan diario basado en los principios con más evidencia científica.

## Los cuatro bloques diarios

1. **Vocabulario con repetición espaciada y recuperación activa.** Algoritmo FSRS-4.5 (el que integra Anki desde la versión 23.10). Primero reconoces la palabra; al día siguiente la escribes con su artículo. La app detecta artículo incorrecto, erratas, mayúsculas y diéresis y sugiere la nota. Botón «Ya la sé» para saltar lo conocido. Si se acumulan demasiados repasos, pausa las palabras nuevas ese día. Modo oído opcional (solo audio).
2. **Escuchar y leer.** 24 lecturas graduadas (8 por nivel) con audio frase a frase y preguntas. Cualquier palabra se puede tocar para ver su significado (reconoce formas flexionadas: fährt → fahren, Häusern → Haus) y guardar la frase como tarjeta con hueco. Dictados. Recursos externos por nivel y temporizador.
3. **Gramática.** 29 lecciones con 301 ejercicios de producción que pasan al repaso espaciado. Entrenadores rápidos de der/die/das, plurales y formas verbales.
4. **Hablar.** Tutor de conversación con IA en 12 situaciones que corrige cada frase (y permite guardar las correcciones como tarjetas), corrección de textos, pronunciación con 11 contrastes de pares mínimos y prueba de oído, sombra con dictado y registro de clases.

## Contenido

- 1.722 palabras (A1 560, A2 434, B1 728) con artículo, plural o formas verbales, traducción y ejemplo.
- 29 lecciones y 301 ejercicios de gramática.
- 24 lecturas graduadas.
- 11 contrastes de pronunciación con 52 pares mínimos.
- Bibliografía en la sección «Método».

## Uso

- **En claude.ai** (artefacto): tutor con IA, voz de Claude, dictado y progreso guardado en tu cuenta.
- **En cualquier navegador**: abre `index.html` o publica la carpeta en GitHub Pages. El progreso se guarda en el navegador (exporta copias desde Ajustes). Sin tutor con IA.

## Estructura

```
index.html            entrada
css/app.css           estilos
js/fsrs.js            algoritmo FSRS-4.5
js/store.js           estado (localStorage + base de datos de claude.ai)
js/speech.js          voz, dictado y llamadas al tutor
js/deck.js            mazo, cola diaria y diccionario de formas
js/app.js             navegación, Hoy, Progreso, Recursos, Método, Ajustes
js/study.js           repaso, vocabulario, frases guardadas
js/lessons.js         gramática, lecturas y dictado
js/speak.js           hablar
js/practice.js        pronunciación y entrenadores
js/data/              vocabulario, gramática, textos, pronunciación y recursos
```

## Audio

Todas las palabras, ejemplos, lecturas, ejercicios y pares de pronunciación tienen audio grabado (4.289 clips, 32 MB en `audio/`), generado con [Piper](https://github.com/rhasspy/piper): voz masculina Thorsten (calidad alta) y, para los personajes femeninos de los diálogos y las cartas, voz femenina Kerstin (ambas con licencia CC0). Así suena en cualquier dispositivo, sin depender de las voces del sistema. Lo que no está grabado (respuestas del tutor, frases propias) usa la voz de Claude o la del navegador.

Para regenerarlo tras cambiar el contenido:

```
node tools/extract_audio_lines.js lines.json
python3 tools/gen_audio.py lines.json de_DE-thorsten-high.onnx de_DE-kerstin-low.onnx audio 1.45 s-   # normal
python3 tools/gen_audio.py lines.json de_DE-thorsten-high.onnx de_DE-kerstin-low.onnx audio 2.0 x-    # lenta
```
