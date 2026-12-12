# Infracciones València

App de consulta no oficial de infracciones aplicables en València capital: ordenanzas municipales, normativa autonómica y estatal.

- `index.html`: la app.
- `datos.js`: infracciones, protocolos, horarios, glosario y normas. Para añadir un módulo, se añaden entradas aquí y se marca el módulo como `listo: true`.
- `claves.js`: palabras clave extra de cada ficha para el buscador.
- `situaciones.js`: cómo se cuentan las situaciones en la calle («dos tíos peleándose») y qué fichas suelen aplicar. Para mejorar el buscador, añade expresiones aquí.
- Módulo «Limpieza»: Ordenanza municipal de limpieza urbana y recogida de residuos (texto consolidado en vigor desde el 15/06/2026), en `datos.js`.
- `test/pruebas.txt`: batería de búsquedas. Se ejecuta con `node test/correr.js . test/pruebas.txt`.
- Pestaña «Analizar»: describe una actuación y una IA (Cloudflare Workers AI) propone qué fichas de la app encajan, con pasos y dudas. Solo puede elegir fichas de `datos.js`; la app borra DNI, NIE, matrículas, teléfonos y correos antes de enviar el texto. Necesita el código de acceso que se pone en Ajustes. Servidor: `cloudflare/calle-worker.js`.
- `sw.js`: funcionamiento sin conexión. Cambia `VERSION` al actualizar los datos.

Ante cualquier duda manda el texto oficial publicado (BOE, DOGV, BOP).
