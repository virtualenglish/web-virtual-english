# Guía para escribir fichas

Cada ficha es un JSON en `fichas/`. `generar.ps1` lo convierte en página web. Modelos aprobados por Óscar (profesor): los cinco `fichas/b1-01` a `b1-05`. Iguala su longitud, tono y calidad.

## Campos
- `slug` (URL, sin tildes), `nivel`, `destreza` (`Gramática` o `Vocabulario`), `h1`, `gancho` (una frase para la tarjeta), `titulo` (para Google, máx. 60 caracteres, sin el nombre de la academia), `desc` (120-155 caracteres), `claves` (sinónimos para el buscador, en español e inglés), `intro` (1-2 frases), `truco` (opcional, solo si se indica), `examenes` (lista).
- `examenes`: A1 `[]`; A2 `["A2 Key","Aptis"]`; B1 `["B1 Preliminary","Aptis"]`; B2 `["B2 First","Aptis"]`; C1 `["C1 Advanced"]`.
- `reglas`: exactamente 4 recuadros `{"t","d"}`; el último suele ser «Ojo», con el error típico del hispanohablante.
- `actividades`: 4 o 5, de 25 a 35 respuestas en total, con al menos 3 tipos distintos, de más guiada a más libre. Una debe ser de tipo `texto`.

## Tipos de actividad
- `huecos`: `items` con `p` (frase con `[[respuesta|alternativa]]`), `w` (explicación) y `orig` opcional (frase original, para transformaciones). Con `banco` (lista) el hueco es un desplegable; sin él, se escribe. `"inicial": true` muestra la primera letra.
- `opcion`: `items` con `p` (hueco como `___`), `o` (3 opciones; 2 si el contraste es binario), `a` (índice desde 0 de la correcta; reparte las posiciones) y `w`.
- `texto`: `texto` (lista de párrafos con huecos `[[ ]]`) y `porque` (una explicación por hueco, en orden). Admite `banco`, o bien opciones propias por hueco: `[[ever::never/ever/always]]`.
- `parejas`: `opciones` (lista; se rotulan A, B, C…) e `items` cuyo hueco es la letra: `"p":"If it rains, [[A]]"`. Desordena las letras.

## Reglas de calidad
1. **Una sola respuesta defendible.** Prueba cada distractor: si un nativo podría decirlo en ese contexto, cambia la frase o el distractor. Es el fallo más grave.
2. En los huecos de escribir, lista **todas** las respuestas válidas: forma plena y contraída, variantes reales. La primera es la modelo. Si quedan demasiadas, da el verbo entre paréntesis, una inicial o un banco.
3. La instrucción debe decir todo lo necesario (qué banco, qué tiempo, si se usa una vez, cuántas palabras). Si dice «una vez» o «dos veces», que sea exacto.
4. El vocabulario de las frases no supera el nivel de la ficha. Inglés británico (ortografía y uso).
5. Contenido original. No copies de libros, webs ni exámenes. Nombres variados, situaciones cotidianas actuales. Sin marcas, sin datos reales dudosos.
6. Títulos, instrucciones y explicaciones en español de España, tuteando. Explicación de una frase (máx. unas 18 palabras) que diga **por qué**, no solo la traducción. Palabras inglesas en `<i>`. Nada de relleno ni de exclamaciones.
7. Un hueco que empieza frase se escribe con mayúscula en la respuesta; en un `banco` evita ponerlo al principio de la frase.
8. Las actividades de una misma ficha no repiten las mismas frases, y ninguna regala la respuesta de otra.

## Formato
- JSON válido en UTF-8 sin BOM. Comillas dobles solo como sintaxis: dentro del texto usa «» o “ ”. Apóstrofo recto `'`. Única etiqueta HTML: `<i>` y `<br>` (esta, solo en `reglas`). No uses `&`, `<` sueltos, `{{` ni `/` dentro de las opciones por hueco.
- Comprobar sin generar páginas: `powershell -NoProfile -ExecutionPolicy Bypass -File .\generar.ps1 -Comprobar -Nivel A1`
