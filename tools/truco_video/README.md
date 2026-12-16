# Truco del día

Óscar pidió (14/12/2026) que la web publique **un truco de inglés nuevo cada día**, con vídeo y ejercicio.

## Datos
`tools/trucos.json` es la lista de trucos. Un truco está **publicado** si tiene `slug` y `date` <= hoy;
sin `slug` sale como "Próximamente". Campos de un truco publicado:

- `slug`, `level` (A1-C2), `cat` (Gramática, Día a día, Viajes, Errores típicos, Vocabulario, Pronunciación),
  `title`, `short` (miga de pan), `hook` (gancho de la tarjeta), `date` (AAAA-MM-DD), `voice` (Charon o Sulafat, alternar)
- `seo_title`, `desc` (meta description), `intro` (subtítulo de la página)
- `rules`: 2-4 cajas `{h, t, ex}`
- `quiz`: 3-5 preguntas `{p, o:[opciones], a: índice correcto, w: explicación}`
- `cta`: `{h, t, btn, href, btn2, href2}`. Curso del nivel: `@/cursos-online/#a1`…`#c2`, «Curso A1 · 89 €».
- `video`: `{cta: "Domina el A2", scenes: [...]}`. Cada escena: `els` (lo que se ve) y `say` (lo que se dice).
  - `els[k].k`: `h` (título), `sub`, `num` (1, 2, 3), `note` (píldora blanca), `chip` (píldora azul), `ex` (ejemplo con altavoz),
    `tr` (traducción), `eq` (texto), `card` (tarjeta «EL TRUCO», con `kicker`), `box` (frase a traducir), `wrong` (tachado), `count` (cuenta atrás).
    `*texto*` = resaltado en menta. `at` = número de la frase de `say` en la que aparece.
  - `say`: frases (texto) u objetos `{t, cap, en}`: `en: true` = se dice en inglés británico; `cap` = subtítulo si difiere
    del texto leído (p. ej. leer «te» y mostrar «T»); `{pause: 3}` = pausa con la cuenta atrás (para el «Pruébate»).
  - Última escena: `{"type": "cta", "say": [...]}` (cierre azul «Enlace en el perfil»).
  - Estructura habitual (60-75 s): gancho → 2-3 reglas con ejemplo → «EL TRUCO» → «Pruébate» con pausa → cierre.

## Pasos
1. Elegir el truco: el siguiente «Próximamente» cuyo nivel no coincida con los dos últimos publicados (ir variando A1-C2).
   Si quedan menos de 5 «Próximamente», añadir ideas nuevas sin repetir temas.
2. Escribir su contenido completo en `trucos.json` (español de España; ejemplos en inglés correctos y naturales) con `date` = hoy.
3. `pip install playwright` si falta; `python3 tools/truco_video/make.py <slug> preview` y mirar
   `/tmp/truco_work/<slug>/preview.jpg`; después `python3 tools/truco_video/make.py <slug>`.
   Genera `assets/video/truco-<slug>.mp4`, `assets/img/truco-<slug>.jpg` y una copia en `/mnt/project-files/trucos/videos/`.
   Voz: Gemini TTS (`gemini-2.5-flash-preview-tts`, reserva `gemini-2.5-pro-preview-tts`), una llamada por frase (unas 15 al día).
   El acento TIENE que ser de España: comprueba el audio final con un modelo Gemini (p. ej. gemini-3-flash-preview: «¿acento de España o latinoamericano?»)
   y si sale latino, borra /tmp/truco_work/<slug> y repite. (gemini-3.1-flash-tts-preview tendía a sonar latinoamericano.)
4. `python3 tools/build.py`, revisar `trucos/<slug>/index.html`, commit y push a `main` (la web se actualiza en ~1 min).
5. Acento frase a frase: si el audio sale «latino», mira cada `/tmp/truco_work/<slug>/NN.wav` en español, borra solo el que
   falle (o reescribe esa frase) y vuelve a ejecutar `make.py` (reutiliza el resto).
6. **Muestra para estados de WhatsApp** (Óscar, 16/12/2026). Tiene que ser un GANCHO, nunca el truco entero (si lo ven
   entero no entran en la web): `python3 -I tools/truco_video/estado.py "$PWD" <slug>` (después de make.py) genera en
   `/mnt/project-files/trucos/estado/` la imagen `estado-<slug>.jpg` (la pregunta del «Pruébate», sin respuesta), el vídeo
   `estado-<slug>.mp4` (~20 s: gancho + pregunta con cuenta atrás, termina en la imagen) y `estado-<slug>.txt` (texto con
   el enlace). Revisa que no se vea la solución y, en la respuesta del día, adjunta el .jpg y el .mp4 y pega el texto
   en un bloque listo para copiar.
