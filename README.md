# Deutsch täglich

App web para aprender alemán (A1–B1) con un plan diario basado en los principios con más evidencia científica:

1. **Vocabulario con repetición espaciada y recuperación activa.** Usa el algoritmo FSRS-4.5, el mismo que integra Anki desde la versión 23.10. Primero reconoces la palabra (alemán → español). Al día siguiente la escribes en alemán, con su artículo. La app corrige artículo, erratas, mayúsculas y diéresis.
2. **Mucho input a tu nivel.** Lecturas graduadas con audio frase a frase, glosario y preguntas, más recursos externos seleccionados por nivel y un temporizador.
3. **Gramática explícita con producción.** 29 lecciones de A1 a B1 con 301 ejercicios en los que escribes la respuesta. Al terminar una lección, sus ejercicios pasan al repaso espaciado.
4. **Hablar con corrección.** Tutor de conversación con IA que corrige cada frase (12 situaciones), corrección de textos, práctica de sombra con dictado y registro de clases.

## Contenido

- 1.384 palabras (A1 560, A2 434, B1 390) con artículo, plural o formas verbales (presente, Präteritum, Perfekt), traducción y frase de ejemplo.
- 29 lecciones de gramática con 301 ejercicios.
- 9 lecturas graduadas (3 por nivel).
- Recursos externos y bibliografía con DOI (sección «Método»).

## Uso

- **En claude.ai:** como artefacto. Ahí funcionan el tutor con IA, la voz de Claude, el dictado y el guardado en tu cuenta (sincroniza entre dispositivos).
- **En cualquier navegador:** abre `index.html` o publica la carpeta en GitHub Pages. El progreso se guarda en el navegador (exporta copias desde Ajustes). La voz usa la síntesis del sistema si tiene una voz alemana. El tutor con IA no está disponible fuera de Claude: la app te da un guion para usarlo en otro asistente.

## Estructura

```
index.html            entrada
css/app.css           estilos
js/fsrs.js            algoritmo FSRS-4.5
js/store.js           estado (localStorage + base de datos de claude.ai)
js/speech.js          voz, dictado y llamadas al tutor
js/deck.js            mazo y cola diaria
js/app.js             navegación, Hoy, Progreso, Recursos, Método, Ajustes
js/study.js           repaso y vocabulario
js/lessons.js         gramática y lecturas
js/speak.js           hablar
js/data/              vocabulario, gramática, textos y recursos
```
