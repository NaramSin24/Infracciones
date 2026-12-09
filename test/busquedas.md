# Búsquedas de prueba del buscador

Comprobadas el 09/12/2026 en la app servida en local, llamando a `buscar()` desde la consola del navegador.
«¿Arriba?» = la ficha esperada sale entre las 3 primeras. Resultado: **33 de 33**, y las 2 búsquedas sin ficha no sacan nada relevante.

Para repetirlas: abre la app, abre la consola y ejecuta `buscar("…")` y `motivoDe(id)`.

## Resultados

| ¿Arriba? | Búsqueda | Ficha esperada | Antes (n.º · 1.º) | Después (n.º) | 3 primeras ahora | Motivo de la 1.ª |
|---|---|---|---|---|---|---|
| Sí | hombre amenazando con un bate | SC-36-10 / SC-37-2 | **0** | 2 | SC-36-10, SC-37-2 | amenazando → intimidatorio (sinónimo, título) · bate (palabra clave) |
| Sí | tio con un palo amenazando | SC-36-10 / SC-37-2 | — | 2 | SC-36-10, SC-37-2 | palo (palabra clave) · amenazando → intimidatorio (sinónimo, título) |
| Sí | amenasando con una navaja | SC-36-10 / SC-37-2 | — | 2 | SC-36-10, SC-37-2 | amenasando → amenaza (corregida, palabra clave) · navaja (palabra clave) |
| Sí | botellon | SC-37-17 | 4 · SC-37-17 | 4 | SC-37-17, ACU-71J, ACU-71B | botellon (título) |
| Sí | botelon | SC-37-17 | — | 4 | SC-37-17, ACU-71J, ACU-71B | botelon → botellon (corregida, título) |
| Sí | perros sin correa | ANI-42-2-l | 143 · ANI-42-2-l | 5 | ANI-42-2-l, PPP-8-3b, MOV-BIC-12 | perros (título) · correa (título) |
| Sí | perro sin bozal | PPP-13-2d | — | 1 | PPP-13-2d | perro (palabra clave) · bozal (título) |
| Sí | perro muerde | ANI-42-3-bb | — | 1 | ANI-42-3-bb | perro (palabra clave) · muerde (palabra clave) |
| Sí | patinete por la acera | MOV-VMP-01 | 102 · MOV-VMP-01 | 1 | MOV-VMP-01 | patinete (palabra clave) · acera (título) |
| Sí | bici por la acera | MOV-BIC-01 | — | 4 | MOV-BIC-01, MOV-BIC-14, MOV-PEA-01 | bici → bicicleta (sinónimo, título) · acera (título) |
| Sí | musica alta de madrugada | ACU-71M1 | 90 · ACU-71M1 | 3 | ACU-71M1, ACU-71B, ACU-72H | musica (título) · alta · madrugada (palabras clave) |
| Sí | ruido de moto | ACU-71H1 / ACU-71G / ACU-72J | — | 4 | ACU-71H1, ACU-71G, ACU-72J | ruido (título) · moto (palabra clave) |
| Sí | conductor borracho | alcohol (DGT o VMP/bici) | 292 · EST-VMP-PRA | 18 | EST-VMP-PRA, DGT-CIR-20-1-5E, DGT-CIR-20-1-5F | conductor (título) · borracho → alcohol (sinónimo, título) |
| Sí | movil conduciendo | DGT-CIR-18-2-5B | 173 · DGT-CIR-18-2-5B | 5 | DGT-CIR-18-2-5B, DGT-LSV-76--5A, DGT-LSV-76--5B | movil (título) · conduciendo (título) |
| Sí | aparcado en carga y descarga | DGT-CIR-91-2-5G / MOV-123-3 | 135 · DGT-CIR-91-2-5G | 11 | DGT-CIR-91-2-5G, DGT-CIR-94-2-C-5U, MOV-123-3 | aparcado → estacionar (sinónimo, título) · carga · descarga (título) |
| Sí | pelea en la calle | SC-36-1 / SC-36-3 / EP-51-21 / BOU-99-13 | 45 · MOV-BIC-07 (bici por calle peatonal) | 8 | SC-36-3, SC-36-1, PPP-13-1f | pelea → desordenes (sinónimo, título) |
| Sí | grafiti en pared | SC-37-13 | 2 · MOV-123-4D (moto junto a fachada) | 1 | SC-37-13 | grafiti · pared (palabras clave) |
| Sí | pintadas | SC-37-13 | — | 3 | SC-37-13, DGT-CIR-100-1-5A, DGT-CIR-101-1-5A | pintadas (palabra clave) |
| Sí | vendedor ambulante | SC-37-7-VEN / SC-37-7 | 4 · DGT-VEH-33-1-5B | 3 | SC-37-7, SC-37-7-VEN, ANI-42-3-jj | vendedor → venta (sinónimo, título) · ambulante (título) |
| Sí | mantero | SC-37-7-VEN / SC-37-7 | — | 17 | SC-37-7, SC-37-7-VEN, ANI-42-3-jj | mantero → venta (sinónimo, título) |
| Sí | okupas en un piso | OCU-245-1 / OCU-245-2 / OCU-202-1 | — | 3 | OCU-245-1, OCU-245-2, OCU-202-1 | okupas → usurpacion (sinónimo, título) · piso (palabra clave) |
| Sí | cinturom | DGT-CIR-117-1-5E | — | 7 | DGT-CIR-117-1-5E, DGT-CIR-117-1-5F, DGT-VEH-11--5Q | cinturom → cinturon (corregida, título) |
| Sí | semaforo en rojo | DGT-CIR-143-1-B-5A | — | 22 | DGT-CIR-96-3-5A, DGT-CIR-143-1-A-5A, DGT-CIR-143-1-B-5A | semaforo (título) · rojo (palabra clave) |
| Sí | casco moto | DGT-CIR-118-1-5E | — | 5 | DGT-CIR-118-1-5E, DGT-CIR-118-1-5F, DGT-CIR-118-2-5A | casco (título) · moto (palabra clave) |
| Sí | no se identifica | SC-36-6-ID | — | 112 | SC-36-6, SC-36-6-ID, TMR-16-4-e | identifica (título) |
| Sí | insultar a los agentes | SC-37-4 | — | 1 | SC-37-4 | insultar (palabra clave) · agentes (título) |
| Sí | fumando porros en el parque | SC-36-16 | — | 1 | SC-36-16 | fumando · porros · parque (palabras clave) |
| Sí | gorrilla | MOV-124-1 | — | 1 | MOV-124-1 | gorrilla (título) |
| Sí | dron sobre la gente | DRO-45T-C1-CONC | — | 5 | DRO-45T-C1-CONC, DRO-45T-C1-VLOS, DRO-45T-C1-OBJ | dron · gente (palabras clave) |
| Sí | taxi pirata | TX-31-a | — | 1 | TX-31-a | taxi · pirata (título) |
| Sí | menor bebiendo alcohol en bar | EP-51-12 | — | 9 | EP-51-12, DGT-LSV-14-1-5B, DGT-LSV-14-1-5C | menor · alcohol (título) · bebiendo · bar (palabras clave) |
| Sí | sin seguro | fichas DGT de seguro | — | 21 | MOV-117-4E, MOV-123-5M, DGT-CIR-130-5-5C | seguro (título) |
| Sí | art. 94 | DGT-CIR-94-… | — | 54 | DGT-CIR-94-1-A-5A, -5B, -5C | 94 (artículo) |
| — | orinando en la calle | ninguna (no hay ficha) | 19 · bicis por calle peatonal | **0** | — | — |
| — | tirar basura al suelo | ninguna (no hay ficha) | 14 · DRO-45T-C1-OBJ | 4 | DGT-CIR-7-4-5A, DRO-45T-C1-OBJ, DGT-CIR-128--5D | basura (título) |

«—» en «Antes» = no se midió antes del cambio.

## Puntos débiles conocidos

- **Orinar en la calle y tirar basura** no tienen ficha: la app no incluye la ordenanza de limpieza. No se han inventado fichas. «tirar basura al suelo» saca 4 resultados de tráfico y drones que no corresponden.
- **«pelea en la calle»**: salen primero los desórdenes públicos (SC-36-3, SC-36-1), pero en tercer lugar aparece la ficha de peleas de perros, porque su título oficial dice «Peleas».
- **«sin seguro»**: la 2.ª es «Sin paso seguro para peatones» (MOV-123-5M). Es la misma palabra con otro sentido.
- **«no se identifica»** acierta arriba, pero arrastra 112 fichas en total (muchas DGT con «identificación»). Las útiles están al principio.
- **«conductor borracho»**: la 1.ª es la negativa a la prueba de alcohol en VMP. Las de tasa de alcohol DGT salen 2.ª y 3.ª.

## Situaciones de calle (09/12/2026)

Nuevo archivo `situaciones.js`: 120 situaciones con unas 1.600 expresiones de calle («dos tíos peleándose», «va pedo», «top manta», «en pelotas», «le saca una navaja»…), cada una apuntando a las fichas que suelen aplicar, de más a menos habitual. Además:

- Se reconocen las formas del verbo con pronombre pegado («peleándose», «pegándose», «fumándose»).
- «dos», «tres», «tíos», «tipos», «chicos»… ya no cuentan como palabras de búsqueda.
- Un número que es una hora o una edad («a las 4», «15 años», «3 de la mañana») ya no se toma por un artículo.

Batería completa en `test/pruebas.txt` (formato `búsqueda | fichas esperadas`). Para repetirla: `node test/correr.js . test/pruebas.txt` (con `V=1` delante muestra el motivo de la 1.ª ficha).

| Batería | Antes | Ahora |
|---|---|---|
| Búsquedas de la tabla anterior | 33/33 | 33/33 |
| Frases de calle usadas para ajustar el vocabulario | 60/76 | 76/76 |
| Frases nuevas, escritas sin mirar el vocabulario | — | 54/58 antes del último ajuste, 58/58 después |
| Búsquedas corrientes de control | 15/19 | 19/19 |

Ejemplos: «dos tios peleandose» → 36.3, 36.1 LO 4/2015 y 51.21 Ley 14/2010 (antes salían fichas DGT por la palabra «dos»). «se estan pegando a la salida del bar» → 51.21 Ley 14/2010 y 36.3. «va pedo conduciendo» → tasa de alcohol (DGT, VMP y bici).

Siguen sin ficha (no se ha inventado ninguna): orinar en la calle y tirar basura (ordenanza de limpieza), lesiones u omisión de socorro (Código Penal).

## Módulo Limpieza y vocabulario de limpieza (09/12/2026)

- Nuevo módulo «Limpieza» con 33 fichas de los arts. 79, 80 y 81 de la Ordenanza de limpieza urbana y recogida de residuos (las que se ven en la calle), con horarios y glosario.
- `situaciones.js`: 146 situaciones y unas 2.100 expresiones. Nuevas: mear, echar una meada, miccionar, hacer pis, plantar un pino, escupir, lapo, colillas, chicles, pipas, bolsas junto al contenedor, colchón, sofá, escombros, cuba, chatarrero, palomas, pegatinas, lavar el coche, vertidos, quemar cables, coche abandonado…
- En las expresiones de varias palabras ya no cuentan los artículos («vuelca el contenedor» encuentra «vuelcan los contenedores»).
- Una palabra que aparece en muchísimas fichas («coche», «aparcado») pesa menos que una que aparece en pocas («meando»).
- «da», «dan», «dar» no cuentan como palabras de búsqueda (chocaban con «daños»).

Batería completa: **259/259**. «orinando en la calle» y «tirar basura al suelo», que antes no tenían ficha, salen ahora con las de la Ordenanza de limpieza.
