// =====================================================================
//  SITUACIONES DE CALLE PARA EL BUSCADOR
//  Cómo se cuenta una situación en la calle → fichas que suelen aplicar.
//  No crea fichas ni cambia textos oficiales: solo ayuda a encontrarlas.
//
//  - nombre: lo que se muestra en «Coincide: …».
//  - dice: expresiones separadas por comas. Pueden ser de varias palabras
//    («se estan pegando»). Sin tildes ni mayúsculas no hace falta.
//    Las formas del verbo se reconocen solas: «pega» vale también para
//    pegan, pegaba, pegando, pegándose… Los irregulares hay que ponerlos
//    (muerde / mordido).
//  - fichas: ids de datos.js, de más a menos habitual. Un * al final vale
//    para todas las que empiezan así (DGT-CIR-20*).
//
//  Para añadir vocabulario: busca la situación y añade la expresión a «dice».
//  Si una expresión sirve para dos situaciones, ponla en las dos.
// =====================================================================

const SITUACIONES = [

  // ---------- Seguridad ciudadana: peleas y desórdenes ----------
  { nombre: "pelea / reyerta", fichas: "SC-36-3 SC-36-1 EP-51-21 BOU-99-13",
    dice: "pelea, peleas, pelear, peleandose, se pelean, se estan peleando, reyerta, riña, rina, bronca, tangana, trifulca, " +
          "follon, altercado, disturbio, pegarse, pegandose, se pegan, se estan pegando, se pegaban, se lian, se lian a hostias, " +
          "liarse a hostias, a hostias, hostias, ostias, hostiazo, a ostias, a palos, a puñetazos, puñetazo, punetazo, " +
          "guantazo, guantazos, tortazo, tortas, hostion, ostion, bofetada, bofeton, mamporro, leñazo, piña, piñas, " +
          "paliza, darse de leches, darse de hostias, zurrarse, zurrandose, se zurran, se estan zurrando, rina tumultuaria, " +
          "agresion, agreden, agrede, agredido, se agreden, golpes, golpeandose, se golpean, empujones, a empujones, " +
          "se enganchan, se encaran, encarandose, baralla, barallant, se barallen" },

  { nombre: "incidentes en partido, concierto o acto público", fichas: "SC-36-1 EP-51-21",
    dice: "ultras, hinchas, hinchada, aficionados, aficion, grada, estadio, mestalla, ciutat de valencia, partido de futbol, " +
          "a la salida del partido, en el campo de futbol, concierto, festival, procesion, cabalgata, mascleta, desfile, " +
          "bengala, bengalas, invasion de campo, saltan al campo, lanzan objetos al campo" },

  { nombre: "arma u objeto peligroso / amenaza", fichas: "SC-36-10 SC-37-2 EP-51-24",
    dice: "navaja, navajas, cuchillo, cuchillos, machete, catana, katana, espada, sable, bate, bate de beisbol, palo, " +
          "palos, barra de hierro, tubo de hierro, con una cadena, botella rota, cristal roto, vidrio roto, casco de botella, " +
          "puño americano, puno americano, nunchaku, porra, porra extensible, defensa extensible, pistola, revolver, " +
          "pistola simulada, pistola de bolas, pistola de aire, replica de pistola, arma, armas, arma blanca, armado, " +
          "va armado, amenaza, amenazar, amenazando, amenazo, intimida, intimidando, saca una navaja, saca un cuchillo, " +
          "enseña la navaja, enseña el cuchillo, blandiendo, esgrimiendo, empuñando, apunta con una pistola, punzon, " +
          "destornillador, tijeras, hacha, cuter, cutter, jeringuilla como arma, spray de pimienta, taser, pistola electrica" },

  { nombre: "barricadas, quema y lanzamiento de objetos", fichas: "SC-36-3 SC-37-13",
    dice: "quemar contenedores, quemando contenedores, contenedor ardiendo, contenedores, contenedor, barricada, barricadas, " +
          "cortan la calle, cortar la calle, cortando la calle, cortan el trafico, cruzan contenedores, " +
          "tiran piedras, tirar piedras, lanzan piedras, lanzar piedras, tiran botellas, lanzan botellas, lanzan objetos, " +
          "tiran objetos, prenden fuego, prender fuego, incendian, neumaticos ardiendo, quemar neumaticos, disturbios, " +
          "destrozos, kale borroka, cocteles molotov" },

  // ---------- Seguridad ciudadana: frente a los agentes ----------
  { nombre: "no se identifica / datos falsos", fichas: "SC-36-6-ID SC-36-6",
    dice: "no se identifica, no quiere identificarse, se niega a identificarse, negarse a identificarse, no da el dni, " +
          "no quiere dar el dni, se niega a dar el dni, negarse a dar el dni, no quiere dar sus datos, no da sus datos, " +
          "se niega a dar sus datos, no dice su nombre, no quiere decir su nombre, nombre falso, da un nombre falso, " +
          "datos falsos, da datos falsos, miente sobre su nombre, se inventa el nombre, identidad falsa, indocumentado, " +
          "no se quiere identificar, no da su nombre, no da el nombre, no quiere dar su nombre, sin documentacion, " +
          "no lleva documentacion, no lleva el dni, no tiene documentacion, no lleva nada encima" },

  { nombre: "sin DNI / pérdida del DNI", fichas: "SC-37-10 SC-37-11 SC-37-12",
    dice: "no tiene dni, nunca ha tenido dni, sin dni, no se ha sacado el dni, perdio el dni, ha perdido el dni, " +
          "pierde el dni, dni perdido, tercera vez que pierde el dni, no denuncio la perdida, no entrega el dni, dni caducado" },

  { nombre: "desobediencia / resistencia", fichas: "SC-36-6-DES SC-36-6",
    dice: "no hace caso, no hace caso a los agentes, no obedece, desobedece, desobediencia, desobedeciendo, " +
          "se resiste, resistencia, se resistia, forcejea, forcejeo, forcejeando, se zafa, zafarse, empuja al agente, " +
          "empuja a los agentes, empujones a los agentes, se tira al suelo, no se deja esposar, no se deja cachear, " +
          "se niega a ser cacheado, se encara con los agentes, se encara, encarandose, sigue a pesar de la orden, " +
          "no se va, se niega a irse, no quiere irse, vuelve otra vez, ignora las ordenes, hace caso omiso, sale corriendo, huye" },

  { nombre: "obstruir la actuación policial", fichas: "SC-36-4 SC-36-6",
    dice: "se mete en medio, se interpone, interponerse, no deja trabajar, impide la detencion, impide la actuacion, " +
          "entorpece la actuacion, rodean a los agentes, rodean el coche patrulla, intentan liberar al detenido, " +
          "cadena humana, impiden el desahucio, impiden el paso de los agentes" },

  { nombre: "insultos / faltas de respeto a agentes", fichas: "SC-37-4",
    dice: "insulta, insultar, insultos, insultando, nos insulta, insulta a los agentes, falta de respeto, faltas de respeto, " +
          "hijo de puta, hijos de puta, cabron, cabrones, maricon, gilipollas, subnormal, payaso, payasos, maderos, madero, " +
          "pitufos, picoletos, polis de mierda, policias de mierda, se burla, burlandose, vacila, vacilando, " +
          "nos escupe, escupe al agente, escupe a los agentes, escupe a la policia, nos ha escupido, peineta, corte de manga, gesto obsceno, nos llama, nos dice de todo" },

  { nombre: "grabar y difundir a agentes", fichas: "SC-36-23",
    dice: "nos graba, graba a los agentes, grabando a la policia, grabar a la policia, lo sube a redes, subirlo a redes, " +
          "sube a instagram, sube a tiktok, instagram, tiktok, twitter, redes sociales, difunde, difundir, " +
          "foto a los agentes, fotos de los agentes, cara de los agentes, publica la matricula del coche patrulla" },

  { nombre: "uniforme o placa falsa", fichas: "SC-36-14",
    dice: "se hace pasar por policia, hacerse pasar por policia, falso policia, placa falsa, uniforme de policia, " +
          "chaleco de policia, gorra de policia, se identifica como policia, luces azules en su coche" },

  { nombre: "no colaborar con los agentes", fichas: "SC-36-15 SC-36-6",
    dice: "no colabora, no quiere colaborar, se niega a colaborar, no quiere ayudar, no presta ayuda" },

  { nombre: "cinta o perímetro policial", fichas: "SC-37-15",
    dice: "quita la cinta, quitar la cinta, rompe la cinta, rompe el precinto, pasa por debajo de la cinta, salta el cordon, " +
          "salta el perimetro, se mete en el perimetro, mueve las vallas, quita las vallas, cinta policial" },

  { nombre: "obstaculizar a emergencias", fichas: "SC-36-5 SC-36-4",
    dice: "no deja pasar a la ambulancia, impide el paso a la ambulancia, impide el paso a los bomberos, " +
          "tapa la salida de bomberos, bloquea a la ambulancia, no deja trabajar a los sanitarios, no deja pasar a los bomberos" },

  { nombre: "láser contra agentes, conductores o pilotos", fichas: "SC-35-4 SC-37-6",
    dice: "laser, puntero laser, apunta con un laser, apuntando con un laser, deslumbra con un laser, luz verde, " +
          "laser al helicoptero, laser a los agentes, laser a un conductor" },

  // ---------- Seguridad ciudadana: drogas y alcohol en la calle ----------
  { nombre: "consumo o tenencia de drogas", fichas: "SC-36-16",
    dice: "porro, porros, canuto, canutos, peta, petas, piti de maria, fumando, fumandose, fumar, fumaba, hierba, maria, " +
          "marihuana, hachis, costo, chocolate, coca, cocaina, farlopa, perico, metiendose una raya, una raya de coca, " +
          "rayas de coca, esnifando una raya, " +
          "esnifar, esnifando, speed, mdma, extasis, pastillas, pastis, pirulas, papelina, papelinas, bolsita, bellota, " +
          "jeringuilla, jeringuillas, pincharse, pinchandose, chutarse, chutandose, heroina, crack, ketamina, keta, tusi, " +
          "cocaina rosa, setas, lsd, tripi, consumiendo, consumo de droga, droga, drogas, colocado, colocados, " +
          "fumeta, grinder, picadora, cogollos, cogollo, lleva droga, pillado con droga, lleva encima droga" },

  { nombre: "venta o tráfico de droga", fichas: "SC-36-16 SC-36-19 EP-52-1",
    dice: "vende droga, vendiendo droga, venta de droga, pasando droga, pasar droga, trapicheo, trapicheando, trapichea, " +
          "camello, camellos, punto de venta, narcopiso, menudeo, dosis, bolsitas, papelinas preparadas, balanza de precision, " +
          "trafico de drogas" },

  { nombre: "cultivo de marihuana visible", fichas: "SC-36-18",
    dice: "plantas de maria, plantas de marihuana, planta de maria, maceta de maria, cultivo, cultivando, plantacion, " +
          "marihuana en el balcon, maria en el balcon, plantas en la terraza, indoor" },

  { nombre: "llevar a comprar droga", fichas: "SC-36-17",
    dice: "lleva a comprar droga, llevar a comprar droga, le lleva al punto de venta, taxi de la droga, " +
          "lleva clientes al narcopiso" },

  { nombre: "botellón / beber en la calle", fichas: "SC-37-17",
    dice: "botellon, botello, beber en la calle, bebiendo en la calle, beben en la calle, bebiendo alcohol, " +
          "bebiendo cerveza, beben cerveza, bebiendo cervezas, litrona, litronas, litros, cubata, cubatas, calimocho, " +
          "kalimotxo, chupitos, latas de cerveza, botella de vodka, botella de ron, botella de whisky, garrafa, " +
          "bolsa del chino, cerveza en la calle, alcohol en la calle, borrachos en la plaza, grupo bebiendo" },

  // ---------- Seguridad ciudadana: daños, conductas en la vía pública ----------
  { nombre: "daños, pintadas o vandalismo", fichas: "SC-37-13",
    dice: "rompe, rompiendo, romper, roto, destroza, destrozando, " +
          "destrozo, vandalismo, vandalo, vandalos, papelera, papeleras, farola, farolas, banco del parque, rompe un banco, " +
          "arranca una señal, arrancar una señal, arrancando una señal, dobla una señal, tumba una moto, tumbando motos, " +
          "rayar un coche, rayando un coche, raya coches, pinchar ruedas, pinchando ruedas, rompe un retrovisor, " +
          "patea un coche, pateando coches, mobiliario urbano, deslucir, ensuciar la fachada, rompe un cristal, " +
          "rompe un escaparate, rompe la marquesina, marquesina, quema una papelera, arranca plantas, destroza el jardin" },

  { nombre: "pintadas y grafitis", fichas: "LIM-80-11 SC-37-13 LIM-81-4",
    dice: "pintada, pintadas, grafiti, grafitis, graffiti, grafitero, grafiteros, spray, aerosol, bote de pintura, tag, tags, " +
          "firmas, firmando, pintando la pared, pintar la pared, pinta la pared, pintando una pared, pintando la persiana, " +
          "pintando un vagon, pintando el metro, pintando un tren, pintarrajeando, rotulador en la pared, escribiendo en la pared, " +
          "pintando la fachada, pinta la fachada, pintando una farola, pintada en un monumento" },

  { nombre: "escalar edificios o monumentos", fichas: "SC-37-14",
    dice: "trepa, trepar, trepando, escala, escalar, escalando, encaramado, subido a una estatua, subido a la estatua, " +
          "subido a un monumento, subido al monumento, subiendo por la fachada, trepa por la fachada, subido a la farola, " +
          "subido a la falla, subido al tejado" },

  { nombre: "exhibicionismo / actos obscenos", fichas: "SC-37-5",
    dice: "en pelotas, en bolas, desnudo, desnuda, desnudos, desnudandose, desnudo integral, exhibicionista, " +
          "exhibicionismo, enseña sus partes, enseñando sus partes, enseña el pene, enseña los genitales, enseña la polla, " +
          "se saca el pene, se saca la polla, masturbandose, masturbarse, se masturba, se esta tocando, tocandose, " +
          "pajeandose, haciendose una paja, sexo en la calle, sexo en la playa, follando en la calle, follando en el coche, " +
          "manteniendo relaciones sexuales" },

  { nombre: "prostitución con riesgo", fichas: "SC-36-11",
    dice: "prostituta, prostitutas, prostitucion, cliente de prostitucion, servicios sexuales, pide servicios sexuales, " +
          "negociando con una prostituta, sexo por dinero, chapero, putero, trabajadora sexual, cerca del colegio" },

  { nombre: "venta ambulante / top manta", fichas: "SC-37-7-VEN SC-37-7",
    dice: "top manta, mantero, manteros, manta, vendiendo en la calle, venta ambulante, vendedor ambulante, ambulante, " +
          "latero, lateros, vendiendo latas, vende latas, vendiendo cerveza, vende cerveza, vendiendo agua, vendiendo gafas, " +
          "vende gafas, bolsos falsos, falsificaciones, imitaciones, ropa falsa, vendiendo rosas, vende pañuelos, " +
          "puesto ilegal, puesto sin licencia, chiringuito ilegal, vendiendo comida en la calle, vende mazorcas, vende kleenex" },

  { nombre: "manifestación o concentración", fichas: "SC-37-1 SC-36-7 SC-36-8 SC-37-3",
    dice: "manifestacion, manifestaciones, manifestantes, mani, concentracion, concentrados, protesta, protestando, sentada, " +
          "pancarta, pancartas, cacerolada, convocatoria, sin comunicar, no comunicada, no se disuelven, no se quieren ir, " +
          "contramanifestacion, boicot, revientan la manifestacion" },

  { nombre: "armas, petardos o explosivos sin licencia", fichas: "SC-36-12 SC-35-2 SC-37-8",
    dice: "escopeta, carabina, rifle, sin licencia de armas, sin guia, arma sin licencia, venta de petardos, " +
          "vende petardos, petardos ilegales, pirotecnia ilegal, cohetes ilegales, bomba casera, polvora, explosivo, " +
          "explosivos, artefacto" },

  { nombre: "fiesta o espectáculo prohibido", fichas: "SC-35-3 EP-51-1 EP-52-5",
    dice: "fiesta ilegal, rave, after ilegal, fiesta clandestina, local clandestino, local precintado, fiesta en un bajo, " +
          "cobran entrada, evento prohibido, concierto prohibido" },

  // ---------- Limpieza urbana y residuos (Ordenanza de limpieza) ----------
  { nombre: "orinar, defecar o escupir en la calle", fichas: "LIM-80-14 LIM-81-6",
    dice: "mear, meando, mea, mean, meas, meo, meaba, meaban, meara, meo, meado, meados, meandose, meon, meones, una meada, echando una meada, echar una meada, meada, meadas, " +
          "orinar, orinando, orina en la calle, orinando en la calle, miccionar, miccionando, miccion, haciendo pis, hacer pis, " +
          "haciendo pipi, hacer pipi, pis en la calle, pipi en la calle, haciendo aguas, aguas menores, aguas mayores, " +
          "haciendo sus necesidades, hacer sus necesidades, necesidades fisiologicas, cagar, cagando, caga, " +
          "cagandose, cagada humana, defecar, defecando, defeca, plantando un pino, plantar un pino, mierda en el portal, " +
          "mear en el portal, meando en el portal, meando en la pared, meando en un arbol, meando en la esquina, meando en un coche, " +
          "meando contra la pared, meando entre dos coches, escupir, escupe, escupiendo, escupio, escupitajo, escupitajos, " +
          "gargajo, gargajos, lapo, lapos, echar un lapo, pixar, pixant, pixa, fer pipi, cagar al carrer" },

  { nombre: "orinar o escupir en un monumento", fichas: "LIM-81-6 LIM-81-4",
    dice: "en un monumento, en el monumento, en la iglesia, en la catedral, en la basilica, en la lonja, en las torres de serranos, " +
          "en las torres de quart, en el micalet, en el miguelete, en el mercado central, edificio protegido, fachada protegida, " +
          "elemento protegido, patrimonio, bien de interes cultural, edificio historico, fachada historica, en una estatua, " +
          "en la estatua, en la fachada de la iglesia, en la puerta de la iglesia" },

  { nombre: "tirar basura o papeles al suelo", fichas: "LIM-79-16 LIM-80-1 LIM-79-15",
    dice: "tirar basura, tira basura, tirando basura, tirar basura al suelo, basura al suelo, basura en el suelo, " +
          "tira papeles, tira un papel, papel al suelo, papeles al suelo, chicle, chicles, tira un chicle, chicle al suelo, " +
          "cascaras, cascaras de pipas, pipas, comiendo pipas, colilla, colillas, tira la colilla, colilla al suelo, " +
          "envoltorio, envoltorios, tira la lata, lata al suelo, botella al suelo, tira la botella, kleenex al suelo, " +
          "pañuelo al suelo, ticket al suelo, ensuciando, ensucia la calle, ensuciar la calle, guarro, guarros, cerdo, " +
          "dejan la plaza llena de basura, dejan todo sucio, basura del botellon, restos del botellon, deixalles" },

  { nombre: "basura o residuos en general", fichas: "LIM-80-1 LIM-79-9 LIM-79-16",
    dice: "basura, basuras, residuos, residuo, desperdicios, desechos, porqueria, suciedad, sucio, sucia" },

  { nombre: "colilla o materia encendida", fichas: "LIM-79-15 LIM-80-28",
    dice: "colilla encendida, cigarro encendido, cigarrillo encendido, puro encendido, tira el cigarro, tira el cigarro encendido, " +
          "colilla en la papelera, colilla en el contenedor, cigarro en la papelera, petardo en la papelera, petardo en el contenedor, " +
          "papelera ardiendo, papelera quemandose, contenedor quemandose, fuego en la papelera, brasas, petardos a los contenedores, tira petardos a los contenedores, tiran petardos a los contenedores, " +
          "petardo al contenedor, petardos en los contenedores, petardo a la papelera, petardos en las papeleras, mete un petardo" },

  { nombre: "tirar cosas por el balcón o la ventana", fichas: "LIM-79-14 LIM-79-1",
    dice: "por el balcon, por la ventana, desde el balcon, desde la ventana, desde la terraza, tira cosas por el balcon, " +
          "tira basura por la ventana, tira colillas por el balcon, arroja desde la ventana, tira agua por el balcon, " +
          "tira la ceniza por el balcon, basura por el balcon, basura por la ventana, tira por el balcon, tirando por el balcon, " +
          "tira por la ventana, tirando cosas por la ventana" },

  { nombre: "sacudir, regar o asear animales en la calle", fichas: "LIM-79-1",
    dice: "sacude la alfombra, sacudiendo la alfombra, sacudiendo alfombras, sacudir la alfombra, sacude el mantel, " +
          "sacude la ropa, sacudiendo la ropa, sacude las sabanas, riega las plantas, regando las plantas, gotea el balcon, " +
          "agua del balcon, chorrea, moja a la gente, cae agua del balcon, cortando el pelo al perro, cepillando al perro, " +
          "lavando al perro, bañando al perro en la calle, peluqueria canina en la calle, hojas de la poda, restos de poda" },

  { nombre: "bolsas de basura fuera del contenedor o fuera de hora", fichas: "LIM-79-9 LIM-80-1 LIM-79-10",
    dice: "bolsa de basura, bolsas de basura, bolsa fuera del contenedor, bolsas fuera del contenedor, bolsa junto al contenedor, " +
          "bolsas junto al contenedor, basura junto al contenedor, basura al lado del contenedor, basura fuera del contenedor, " +
          "deja la basura en el suelo, deja la bolsa en el suelo, saca la basura, sacar la basura, saca la basura por la mañana, " +
          "basura fuera de hora, basura a deshora, antes de las ocho, de la tarde, a mediodia, al mediodia, contenedor lleno, contenedor a rebosar, rebosando, " +
          "bolsa en la papelera, basura de casa en la papelera, sin cerrar la bolsa, bolsa abierta" },

  { nombre: "reciclar mal (contenedor equivocado)", fichas: "LIM-79-10 LIM-80-1",
    dice: "contenedor equivocado, en el contenedor que no es, no recicla, no separa la basura, sin separar, carton en el contenedor gris, " +
          "vidrio en el amarillo, carton sin plegar, cajas sin plegar, cajas de carton junto al contenedor, residuos peligrosos en el contenedor" },

  { nombre: "muebles y enseres abandonados", fichas: "LIM-80-37 LIM-80-1",
    dice: "colchon, colchones, sofa, sofas, sillon, sillones, mueble, muebles, enseres, trastos, armario, somier, " +
          "nevera, frigorifico, lavadora, televisor, tele vieja, electrodomestico, electrodomesticos, puerta vieja, " +
          "muebles en la calle, muebles junto al contenedor, muebles al lado del contenedor, sofa en la calle, colchon en la calle, " +
          "abandona un colchon, abandona un sofa, deja un sofa, deja un colchon, vaciando un piso, mudanza dejando muebles, " +
          "trastos viejos, mobles, matalaf" },

  { nombre: "palets, escombros y restos de obra", fichas: "LIM-80-17 LIM-80-1 LIM-79-17",
    dice: "escombros, escombro, sacos de escombros, saco de escombro, restos de obra, cascotes, palets, palet, azulejos rotos, " +
          "obra sin limpiar, obra sucia, polvo de la obra, arena en la calle, deja los escombros, restos de la reforma, " +
          "residuos de una reforma, escombros de la reforma, restos de obra en la acera, runa" },

  { nombre: "contenedor de obra (cuba)", fichas: "LIM-79-17 LIM-80-17",
    dice: "contenedor de obra, cuba, cuba de obra, cuba de escombros, contenedor de escombros, cuba llena, cuba sin tapar, " +
          "cuba sin identificar, contenedor de obra lleno, contenedor de obra sin lona, saco de obra, big bag" },

  { nombre: "camión u hormigonera ensuciando", fichas: "LIM-80-18",
    dice: "hormigonera, hormigon en la calle, limpiando la hormigonera, lava la hormigonera, camion perdiendo carga, " +
          "camion tirando tierra, camion sin lona, carga sin cubrir, camion de escombros, barro en la calzada, tierra en la calzada, " +
          "rastro de barro" },

  { nombre: "volcar, mover o dañar contenedores y papeleras", fichas: "LIM-80-33 LIM-80-26 SC-37-13",
    dice: "vuelca el contenedor, volcar el contenedor, volcando contenedores, contenedor volcado, contenedores volcados, " +
          "mueve el contenedor, mover el contenedor, desplaza el contenedor, se lleva el contenedor, roba el contenedor, " +
          "arranca la papelera, papelera arrancada, patea la papelera, rompe la papelera, rompe el contenedor, tapa del contenedor, " +
          "pegatinas en el contenedor, cartel en el contenedor, pintando el contenedor" },

  { nombre: "rebuscar en la basura", fichas: "LIM-79-3",
    dice: "rebusca, rebuscando, rebuscar, rebusca en la basura, rebuscando en la basura, rebuscando en el contenedor, " +
          "hurgando, hurgando en la basura, buscando en la basura, metido en el contenedor, dentro del contenedor, " +
          "saca cosas del contenedor, chatarrero, chatarreros, chatarra, buscando chatarra, carro de la compra con chatarra, " +
          "recogiendo carton, se lleva el carton, cartonero, triando basura" },

  { nombre: "dar de comer a palomas o gatos", fichas: "LIM-79-4",
    dice: "da de comer a las palomas, dando de comer a las palomas, palomas, echa pan, echando pan, migas, migas de pan, " +
          "alimenta a los gatos, alimentando gatos, comida para gatos, pienso en la calle, deja comida en la calle, " +
          "comida para animales, gatos callejeros, colonia de gatos, platos de comida en la acera" },

  { nombre: "orina del perro sin limpiar", fichas: "LIM-79-6",
    dice: "el perro mea, perro meando, perro mea en el portal, pis del perro, orina del perro, meado de perro, " +
          "no echa agua, sin botella de agua, no limpia el pis, no limpia la orina, perro meando en la puerta, perro meando en el arenero" },

  { nombre: "carteles y pegatinas", fichas: "LIM-79-8",
    dice: "carteles, cartel, pegando carteles, pega carteles, pegatinas, pegatina, anuncios pegados, pegando anuncios, " +
          "cartel en la farola, carteles en la pared, carteles en las farolas, publicidad pegada, se alquila pegado, cartelista, engrudo" },

  { nombre: "lavar o reparar el coche en la calle", fichas: "LIM-79-7",
    dice: "lavando el coche, lava el coche, lavar el coche, lavando la moto, reparando el coche, arreglando el coche, " +
          "arreglando la moto, reparando la moto, arreglando un coche, reparando un coche, reparando en la calle, " +
          "arreglando en la calle, en plena calle, cambiando el aceite, cambia el aceite, mecanico en la calle, taller en la calle, " +
          "cambiando una rueda en la calle, desmontando un coche, pintando el coche en la calle" },

  { nombre: "vertidos en la calle", fichas: "LIM-80-12 LIM-79-1",
    dice: "vertido, vertidos, verter, vierte, vertiendo, derrame, derrama, aceite en la calle, mancha de aceite, gasoil, " +
          "combustible derramado, pintura en la calle, tira pintura, cemento en la calle, agua sucia, agua de fregar, " +
          "fregona, cubo de fregar, lejia en la calle, disolvente, aceite de cocina, alcantarilla, imbornal" },

  { nombre: "quemar basura", fichas: "LIM-80-34",
    dice: "quemando basura, quema basura, quemar basura, quemando residuos, hoguera, hogueras, fuego con basura, " +
          "quemando cables, quemar cables, quema cables, quemando plasticos, quemando rastrojos, fogata" },

  { nombre: "animal muerto abandonado", fichas: "LIM-80-30",
    dice: "animal muerto, perro muerto en la calle, gato muerto, gato muerto en la calle, pajaro muerto, cadaver de animal, " +
          "tira un animal muerto, animal muerto en el contenedor, rata muerta" },

  { nombre: "vehículo abandonado", fichas: "LIM-81-15",
    dice: "coche abandonado, coches abandonados, vehiculo abandonado, moto abandonada, furgoneta abandonada, caravana abandonada, " +
          "coche sin ruedas, coche quemado, coche desguazado, coche lleno de polvo, coche sin matricula abandonado, " +
          "lleva meses aparcado, coche chatarra" },

  { nombre: "bar o terraza que no limpia", fichas: "LIM-79-5",
    dice: "terraza sucia, terraza llena de servilletas, bar no limpia, no barre la terraza, puerta del bar sucia, quiosco sucio, " +
          "puesto sucio, chiringuito sucio, restos de comida en la terraza, servilletas en el suelo, comercio no limpia" },

  { nombre: "cubos del puerta a puerta", fichas: "LIM-79-13",
    dice: "cubos en la calle, cubo en la calle, cubos del comercio, cubos del bar, no recoge los cubos, no retira los cubos, " +
          "cubo de basura del restaurante, carton del comercio en la calle, puerta a puerta" },

  // ---------- Okupación y suministros ----------
  { nombre: "okupación de vivienda vacía", fichas: "OCU-245-2 OCU-245-1 SC-37-7",
    dice: "okupa, okupas, ocupa, ocupas, okupado, okupada, piso okupado, casa okupada, han okupado, han ocupado, " +
          "han entrado en un piso, han entrado en el piso, se han metido en un piso, se meten en un piso, piso vacio, " +
          "vivienda vacia, casa vacia, piso del banco, patada en la puerta, patada a la puerta, reventado la puerta, " +
          "puerta forzada, entrado a vivir, han entrado a vivir, se han metido a vivir, casa del banco, piso del banco, " +
          "vivienda de un banco, han cambiado la cerradura, cambiar la cerradura, bombin cambiado, ocupacion" },

  { nombre: "allanamiento de morada", fichas: "OCU-202-1 OCU-202-2",
    dice: "casa habitada, vivienda habitada, piso habitado, con gente dentro, con los dueños dentro, con los dueños, " +
          "estaba el dueño, mientras dormian, segunda residencia, entra en casa ajena, se cuela en una casa, " +
          "se cuela en un piso, se mete en casa de, morada, allanamiento" },

  { nombre: "entrar en local u oficina", fichas: "OCU-203-1 OCU-203-2 OCU-203-3",
    dice: "se cuela en un local, se mete en una oficina, dentro de la oficina, en el local de noche, local cerrado, " +
          "se queda dentro de la tienda, se esconde en el local" },

  { nombre: "enganche de luz, agua o gas", fichas: "OCU-255",
    dice: "enganche, enganchado, enganchados, enganchados a la luz, pinchar la luz, luz pinchada, pinchado a la luz, " +
          "puente en el contador, contador manipulado, enganche ilegal, robando luz, robar luz, enganchados al agua, " +
          "cable a la farola, cables por la fachada" },

  { nombre: "echar okupas por la fuerza (desokupa)", fichas: "OCU-172",
    dice: "desokupa, desokupar, empresa de desokupacion, cortarle la luz, cortarle el agua, echarlos por la fuerza, " +
          "amenazar a los okupas, matones" },

  // ---------- Ruido ----------
  { nombre: "ruido vecinal (música, fiesta, gritos en casa)", fichas: "ACU-71M1 ACU-71D",
    dice: "fiesta, fiesta en un piso, fiesta en casa, fiesta en el piso, juerga, musica en el piso, vecino ruidoso, vecinos ruidosos, " +
          "molestias vecinales, molesta a los vecinos, no deja dormir, ruido en el piso, ruido en la vivienda, " +
          "tele alta, television alta, tele a todo volumen, gritos en el piso, discuten a gritos, quejas de los vecinos, " +
          "llaman los vecinos, piso de turistas, piso turistico" },

  { nombre: "música alta", fichas: "ACU-71M1 ACU-71B ACU-71J ACU-72H",
    dice: "musica alta, musica a tope, musica a todo volumen, a todo volumen, volumen alto, a todo trapo, altavoz, " +
          "altavoces, bafle, bafles, equipo de musica, reggaeton, bajos, subwoofer, musica" },

  { nombre: "música o instrumentos en la calle", fichas: "ACU-71B ACU-72I ACU-71E",
    dice: "musica en la calle, altavoz en la calle, altavoz en la playa, altavoz en el parque, altavoz en la plaza, " +
          "musico callejero, musicos, tocando la guitarra, tocando el tambor, tambores, batucada, acordeon, " +
          "tocando en la calle, cantando en la calle, megafonia, megafono, coche con megafonia" },

  { nombre: "gritos y jaleo en la calle", fichas: "ACU-71M2 ACU-71M1",
    dice: "gritos, gritando, grita, voces, dando voces, berreando, chillando, chillidos, cantando, canticos, jaleo, " +
          "escandalo, alboroto, armando jaleo, bulla, cantando a las tantas, gritos de madrugada, voces de madrugada" },

  { nombre: "moto o coche ruidoso", fichas: "ACU-72J ACU-71G ACU-71H1 ACU-L55-GV",
    dice: "escape libre, escape ruidoso, escape trucado, tubo de escape, sin silenciador, silenciador, moto trucada, moto ruidosa, ciclomotor trucado, " +
          "petardeo, petardeando, acelerones, acelerando, dando gas, dar gas, dando acelerones, revolucionando, " +
          "quemando rueda, quemar rueda, haciendo ruido con la moto, ruido de moto, moto haciendo ruido" },

  { nombre: "claxon", fichas: "ACU-71H2",
    dice: "pita, pitando, pitar, pitada, claxon, bocina, tocando el claxon, toca el claxon, dando bocinazos, bocinazo" },

  { nombre: "música en el coche", fichas: "ACU-71J",
    dice: "musica en el coche, coche con musica, coche con la musica, maletero abierto, puertas abiertas, " +
          "ventanillas abiertas, con las puertas del coche abiertas, musica desde el coche" },

  { nombre: "petardos y pirotecnia", fichas: "ACU-71C EP-51-5 BOU-99-5",
    dice: "petardo, petardos, tirando petardos, tiran petardos, cohete, cohetes, traca, tracas, masclet, masclets, " +
          "bombetas, piula, piulas, trons, fuegos artificiales, pirotecnia" },

  { nombre: "animales que molestan por ruido", fichas: "ACU-ANI ANI-42-2-j",
    dice: "ladra, ladrando, ladridos, ladra toda la noche, aulla, aullando, aullidos, gallo, gallo cantando, loro" },

  { nombre: "obras y trabajos ruidosos", fichas: "ACU-OBR ACU-71D ACU-MAQ",
    dice: "obras de noche, obra de madrugada, obras en domingo, radial, martillo neumatico, taladro, taladrando, " +
          "martillazos, arrastrando muebles, maquinaria, hormigonera, compresor, picando la pared" },

  { nombre: "bar o pub ruidoso", fichas: "ACU-72A ACU-72H EP-51-30",
    dice: "bar con musica, pub con musica, musica del bar, musica del pub, puertas del bar abiertas, ventanas abiertas, " +
          "limitador, sin limitador, limitador manipulado, terraza ruidosa, dj en el bar, musica en directo" },

  { nombre: "alarma que no para", fichas: "ACU-71F1 ACU-71F2",
    dice: "alarma, alarma sonando, alarma del coche, alarma de un local, alarma que no para, alarma de una tienda" },

  { nombre: "motor en marcha de noche", fichas: "ACU-71I",
    dice: "motor en marcha, motor encendido, con el motor encendido, coche encendido, camion encendido de noche" },

  // ---------- Bares, discotecas y espectáculos ----------
  { nombre: "alcohol o tabaco a menores", fichas: "EP-51-12 EP-51-14 EP-51-13",
    dice: "menores bebiendo, menor bebiendo, sirven alcohol a menores, venden alcohol a menores, alcohol a menores, " +
          "chupitos a menores, crios bebiendo, chavales bebiendo, niños bebiendo, menor con una copa, menores en la discoteca, " +
          "menores dentro, copas a menores, copas a crios, copas a niños, sirven copas, ponen copas, tabaco a menores, vende tabaco a un menor, menores de edad" },

  { nombre: "fuera de horario", fichas: "EP-51-18",
    dice: "fuera de hora, fuera de horario, horario de cierre, sigue abierto, abierto a las, abierto de madrugada, " +
          "no cierra, cierra tarde, a puerta cerrada, persiana bajada con gente dentro, con la persiana bajada, after, " +
          "afterhours, after hours" },

  { nombre: "aforo superado", fichas: "EP-51-6 EP-52-4",
    dice: "aforo, exceso de aforo, lleno, hasta arriba, hasta arriba de gente, petado, abarrotado, demasiada gente, " +
          "no cabe un alfiler, no se puede ni andar" },

  { nombre: "derecho de admisión discriminatorio", fichas: "EP-51-9 EP-51-10",
    dice: "no le dejan entrar, no les dejan entrar, no deja entrar, portero no deja entrar, el portero, por ser negro, " +
          "por ser gitano, por ser extranjero, por ser moro, por ser gay, por su raza, racismo, racista, discriminacion" },

  { nombre: "porteros sin acreditar", fichas: "EP-51-10 EP-51-11",
    dice: "portero sin acreditar, porteros sin acreditar, portero sin tip, sin seguridad, sin porteros, vigilantes sin licencia" },

  { nombre: "salida de emergencia o seguridad del local", fichas: "EP-52-8 EP-51-7 EP-52-3",
    dice: "salida de emergencia, salida de emergencia cerrada, salida de emergencia bloqueada, salida bloqueada, " +
          "con candado, extintor, extintores, sin extintores, extintores caducados, luces de emergencia" },

  { nombre: "local sin licencia", fichas: "EP-51-1 EP-51-32 EP-51-3",
    dice: "sin licencia, local sin licencia, bar sin licencia, garito, club ilegal, abierto sin licencia, " +
          "sin declaracion responsable, actividad distinta" },

  { nombre: "pelea o desorden dentro del local", fichas: "EP-51-21 SC-36-3",
    dice: "pelea en el bar, pelea en la discoteca, pelea dentro del bar, pelea dentro del local, bronca en el bar, " +
          "bronca en la discoteca, dentro de la discoteca, dentro del bar, dentro del pub, a la salida del bar, " +
          "a la salida de la discoteca, en la puerta del bar, en la puerta de la discoteca" },

  { nombre: "cara tapada en el local", fichas: "EP-51-35",
    dice: "pasamontañas, pasamontanas, capucha, cara tapada, rostro cubierto, braga en la cara, encapuchado" },

  { nombre: "símbolos violentos o nazis", fichas: "EP-51-26",
    dice: "esvastica, nazi, nazis, simbolos nazis, simbolo nazi, cruz gamada, simbolos ultras, bandera nazi" },

  { nombre: "reventa de entradas", fichas: "EP-51-25",
    dice: "reventa, revendedor, revende entradas, entradas falsas, vendiendo entradas" },

  { nombre: "hojas de reclamaciones", fichas: "EP-50-3 TX-32-b",
    dice: "hoja de reclamaciones, hojas de reclamaciones, no le dan la hoja, se niega a dar la hoja, no tiene hojas" },

  { nombre: "droga en el local", fichas: "EP-52-1 SC-36-19",
    dice: "droga en el bar, droga en la discoteca, venden droga en el bar, trapicheo en el bar, rayas en el baño, " +
          "consumen en el baño, el dueño lo permite, el dueño lo tolera" },

  { nombre: "no dejan entrar a la inspección", fichas: "EP-52-9 SC-36-13 ACU-72C LIM-80-2",
    dice: "no nos deja entrar, no deja entrar a los agentes, no deja pasar a la inspeccion, cierra la puerta a los agentes, " +
          "impide la inspeccion, no colabora con la inspeccion" },

  // ---------- Animales ----------
  { nombre: "excrementos del perro", fichas: "LIM-80-13 ANI-42-2-b",
    dice: "caca, cacas, mierda de perro, excrementos, heces, no recoge, no la recoge, no recoge la caca, deposiciones, " +
          "cagada, cagadas, el perro caga, el perro esta cagando, no lleva bolsa, sin bolsa para la caca, mierda en la acera, " +
          "zurullo, cagarro, plasta" },

  { nombre: "perro suelto o sin correa", fichas: "ANI-42-2-l SC-37-16 PPP-13-2a",
    dice: "perro suelto, perros sueltos, sin correa, sin atar, suelto en el parque, correa larga, correa extensible, " +
          "va suelto, corriendo suelto" },

  { nombre: "perro potencialmente peligroso", fichas: "PPP-13-2d PPP-13-1b PPP-8-1",
    dice: "pitbull, pit bull, pitbulls, rottweiler, dogo, dogo argentino, staffordshire, amstaff, american staffordshire, " +
          "presa canario, akita, tosa, fila brasileiro, ppp, perro peligroso, perro de raza peligrosa, raza peligrosa, " +
          "bozal, sin bozal, sin licencia de ppp" },

  { nombre: "mordedura o ataque de perro", fichas: "ANI-42-3-bb ANI-42-2-j PPP-13-2d",
    dice: "muerde, mordido, mordio, morder, mordisco, mordedura, mordiendo, ha mordido, le muerde, le ha mordido, " +
          "atacado por un perro, le ataca un perro, le ataco el perro, ataque de perro, perro atacando" },

  { nombre: "perro que intimida", fichas: "ANI-42-2-j ANI-42-4-q",
    dice: "perro agresivo, perro asustando, asusta a la gente, se abalanza, se tira encima, enseña los dientes, gruñe" },

  { nombre: "maltrato animal", fichas: "ANI-42-3-d CP-340BIS-4 CP-340BIS-1 ANI-42-4-e",
    dice: "maltrata, maltrato, maltratando, maltratar, pega al perro, pegando al perro, patadas al perro, patea al perro, " +
          "golpea al perro, golpeando al perro, le pega al perro, arrastra al perro, arrastrando al perro, tirones al perro, " +
          "ahorcando al perro, apaleado, perro herido" },

  { nombre: "matar o envenenar un animal", fichas: "CP-340BIS-3 ANI-42-4-e",
    dice: "ha matado al perro, mata al perro, mato al perro, mato a un gato, perro muerto a golpes, envenenar, envenenado, veneno, cebos envenenados" },

  { nombre: "abandono de animal", fichas: "ANI-42-3-e CP-340TER PPP-13-1a",
    dice: "abandona, abandonado, abandonada, abandono, dejado tirado, lo ha dejado tirado, atado a un arbol, " +
          "en una caja, camada abandonada, gatitos abandonados, cachorros abandonados" },

  { nombre: "animal en coche al sol", fichas: "ANI-42-2-r ANI-42-3-r ANI-42-4-aa",
    dice: "perro en el coche, encerrado en el coche, al sol, con calor, ventanillas cerradas, " +
          "asfixiandose, jadeando, golpe de calor" },

  { nombre: "animal sin cuidados", fichas: "ANI-42-3-h ANI-42-3-g ANI-42-3-c ANI-42-3-ll",
    dice: "sin agua, sin comida, desnutrido, en los huesos, flaco, famelico, lleno de pulgas, sarna, " +
          "en la terraza todo el dia, solo todo el dia, animal enfermo, perro enfermo, sin veterinario" },

  { nombre: "animal atado siempre", fichas: "ANI-42-3-f",
    dice: "siempre atado, atado todo el dia, encadenado, cadena corta, atado en el balcon, atado en la terraza" },

  { nombre: "collar de castigo", fichas: "ANI-42-3-n",
    dice: "collar de pinchos, collar electrico, collar de castigo, collar de ahogo, collar estrangulador" },

  { nombre: "peleas de perros", fichas: "PPP-13-1f ANI-42-4-p ANI-42-4-cc",
    dice: "peleas de perros, pelea de perros, perros peleando, perros peleandose, apuestas con perros, entrena perros para pelear" },

  { nombre: "azuzar al perro", fichas: "ANI-42-4-q",
    dice: "azuza, azuzando, azuzar, echa el perro, le echa el perro, le suelta el perro, incita al perro" },

  { nombre: "venta de animales en la calle", fichas: "ANI-42-3-jj ANI-42-3-ii",
    dice: "vendiendo cachorros, venta de cachorros, vende cachorros, vende gatitos, vendiendo gatitos, vende un perro, " +
          "regala cachorros" },

  { nombre: "animal atado a un vehículo en marcha", fichas: "ANI-42-3-m MOV-BIC-12",
    dice: "perro atado a la bici, perro atado a la moto, perro corriendo atado, lleva al perro atado a la bici, " +
          "perro atado al patinete" },

  { nombre: "documentación del animal", fichas: "ANI-42-2-m ANI-42-3-mm PPP-13-2b",
    dice: "sin chip, sin microchip, no tiene chip, sin cartilla, sin documentacion del perro, no lleva la documentacion del perro" },

  // ---------- Movilidad (bici, patinete, aparcamiento) ----------
  { nombre: "patinete con dos personas", fichas: "MOV-VMP-07",
    dice: "dos en el patinete, van dos en el patinete, patinete con dos personas, dos personas en el patinete, " +
          "pasajero en el patinete, con un niño en el patinete, con un crio en el patinete, " +
          "crio detras, niño detras, alguien detras, de paquete, lleva a alguien detras" },

  { nombre: "menor en patinete", fichas: "MOV-VMP-04 DGT-CIR-155-3-5A",
    dice: "niño en patinete, crio en patinete, chaval en patinete, menor en patinete, menor con patinete" },

  { nombre: "patinete trucado", fichas: "MOV-VMP-09 MOV-VMP-12",
    dice: "patinete trucado, patinete modificado, patinete muy rapido, patinete con asiento" },

  { nombre: "patinetes o bicis turísticas sin autorización", fichas: "MOV-113-3",
    dice: "patinete de alquiler, patinetes de alquiler, bicis de alquiler, bicicletas turisticas, tour en patinete, " +
          "tour en bici, ruta turistica en bici, segway, grupo de turistas en patinete" },

  { nombre: "gorrilla", fichas: "MOV-124-1",
    dice: "gorrilla, gorrillas, aparcacoches, pide dinero por aparcar, pidiendo dinero por aparcar, te indica donde aparcar, " +
          "vigila los coches, cuida los coches, pide la voluntad" },

  { nombre: "vivir en la furgoneta o caravana", fichas: "MOV-123-4B",
    dice: "vive en la furgoneta, vive en la furgo, durmiendo en la furgoneta, durmiendo en el coche, vive en el coche, " +
          "camper, autocaravana, caravana, acampada, acampando, toldo, sillas fuera" },

  { nombre: "coche a la venta en la calle", fichas: "MOV-113-2",
    dice: "se vende, cartel de se vende, coche en venta, coche a la venta, vende el coche en la calle" },

  { nombre: "zona azul sin ticket", fichas: "MOV-ORA-01 MOV-ORA-02",
    dice: "zona azul, ora, sin ticket, no ha pagado el aparcamiento, ticket caducado, se le ha pasado el ticket, parquimetro" },

  { nombre: "moto aparcada en fachada o atada", fichas: "MOV-123-4D MOV-123-4E",
    dice: "moto en la fachada, moto pegada a la fachada, moto atada a una farola, moto encadenada, moto atada" },

  { nombre: "bici atada a un árbol", fichas: "MOV-BIC-13",
    dice: "bici atada a un arbol, bicicleta atada a un arbol, bici en el arbol" },

  // ---------- Tráfico (codificado DGT y VMP/bici) ----------
  { nombre: "conducir con alcohol", fichas: "DGT-CIR-20* EST-VMP-ALC EST-BIC-ALC",
    dice: "pedo, va pedo, borracho, bebido, ebrio, ciego, va ciego, mamado, va mamado, va fino, va tocado, " +
          "ha bebido, alcoholemia, positivo en alcohol, da positivo, tasa de alcohol, sopla, soplando, aliento a alcohol, " +
          "huele a alcohol, olor a alcohol, haciendo eses, conduce borracho, conducia bebido" },

  { nombre: "no hacer la prueba de alcohol o drogas", fichas: "DGT-CIR-21-1-5F DGT-LSV-14-2-5A DGT-LSV-14-2-5B EST-VMP-PRA EST-BIC-PRA",
    dice: "no quiere soplar, se niega a soplar, no sopla, negarse a soplar, no quiere hacer la prueba, " +
          "se niega a hacer la prueba, negativa a la prueba, no quiere hacer el test, se niega al test de drogas, " +
          "finge soplar, no sopla bien" },

  { nombre: "conducir con drogas", fichas: "DGT-LSV-14-1-5A EST-VMP-DRO EST-BIC-DRO",
    dice: "positivo en drogas, positivo en cocaina, positivo en thc, test de saliva, drogado, colocado conduciendo, " +
          "conduce drogado, fumado al volante" },

  { nombre: "móvil al volante", fichas: "DGT-CIR-18-2-5B DGT-LSV-76--5A EST-BIC-MOV",
    dice: "hablando por el movil, con el movil, mirando el movil, movil en la mano, escribiendo mensajes, " +
          "whatsapp, wasap, mensajeando, telefono en la mano, grabando con el movil mientras conduce" },

  { nombre: "saltarse el semáforo", fichas: "DGT-CIR-143-1-B-5A DGT-CIR-143-1-A-5A DGT-CIR-143-1-B-5D",
    dice: "se salta el semaforo, saltarse el semaforo, se salta el rojo, pasa en rojo, cruza en rojo, en rojo, " +
          "semaforo en rojo, semaforo rojo, en ambar" },

  { nombre: "carreras, trompos y derrapes", fichas: "DGT-CIR-55-2-5A DGT-CIR-3-1-5A ACU-71H1",
    dice: "carreras de coches, carreras ilegales, echando carreras, hacen carreras, carrera ilegal, pique, piques, picandose, trompo, trompos, haciendo trompos, derrape, " +
          "derrapes, derrapando, drift, haciendo el cabra, haciendo caballitos, caballito, rueda trasera, " +
          "quemando rueda, rally urbano" },

  { nombre: "saltarse el stop", fichas: "DGT-CIR-145-2-A-5B DGT-CIR-147-2-E-5B",
    dice: "stop, se salta el stop, no respeta el stop, no para en el stop, no se detiene en el stop, se come el stop" },

  { nombre: "bici o patinete sin luces", fichas: "MOV-BIC-09 MOV-VMP-16 DGT-CIR-155-5-5A",
    dice: "bici sin luces, bicicleta sin luces, patinete sin luces, sin luces de noche, sin luz de noche, a oscuras" },

  { nombre: "conducción temeraria o negligente", fichas: "DGT-CIR-3-1-5A DGT-CIR-3-1-5D DGT-CIR-3-1-5C",
    dice: "temerario, temeraria, a toda leche, a toda pastilla, a toda hostia, como un loco, zigzag, haciendo zigzag, " +
          "casi atropella, casi arrolla, se mete entre los coches, adelantando por la derecha, despistado, distraido" },

  { nombre: "conducir sin carnet", fichas: "DGT-CON-1-1-5A DGT-CON-1-1-5C DGT-CON-39-3-5A DGT-CON-12-4-5B",
    dice: "sin carnet, sin carne, no tiene carnet, no tiene carne, nunca ha tenido carnet, sin permiso de conducir, " +
          "carnet retirado, carnet suspendido, sin puntos, carnet caducado, carnet extranjero" },

  { nombre: "sin seguro", fichas: "DGT-SOA-2-1-5F DGT-SOA-2-1-5G DGT-SDA-DA-1-5A MOV-117-4E",
    dice: "sin seguro, no tiene seguro, seguro caducado, seguro impagado, no consta seguro" },

  { nombre: "sin ITV", fichas: "DGT-VEH-10-1-5A DGT-VEH-10-1-5C",
    dice: "sin itv, itv caducada, no ha pasado la itv, itv desfavorable, itv negativa" },

  { nombre: "aparcado en la acera", fichas: "DGT-CIR-94-2-E-5X MOV-123-3",
    dice: "aparcado en la acera, aparca en la acera, encima de la acera, subido a la acera, coche en la acera, " +
          "estacionado en la acera" },

  { nombre: "doble fila", fichas: "DGT-CIR-94-2-G-5Z DGT-CIR-91-2-5H",
    dice: "doble fila, en doble fila, aparcado en doble fila, en segunda fila" },

  { nombre: "tapando un vado", fichas: "DGT-CIR-91-2-5C DGT-CIR-91-2-5B",
    dice: "vado, en un vado, tapando un vado, tapa el vado, delante del garaje, tapa la salida del garaje, " +
          "no deja salir del garaje, en la puerta del garaje" },

  { nombre: "plaza de discapacidad", fichas: "DGT-CIR-94-2-A-5Q TMR-19-3-e TMR-16-3-a",
    dice: "plaza de minusvalidos, plaza de discapacitados, plaza de discapacidad, plaza pmr, plaza reservada, " +
          "aparcado en minusvalidos, en la plaza de minusvalidos" },

  { nombre: "aparcado en paso de peatones", fichas: "DGT-CIR-94-2-A-5R DGT-CIR-94-1-B-5G DGT-CIR-91-2-5E",
    dice: "paso de peatones, paso de cebra, encima del paso de cebra, en el paso de peatones, rebaje, en el rebaje, " +
          "tapando el rebaje" },

  { nombre: "carril bus", fichas: "DGT-CIR-146-2-B-5A EST-VMP-BUS MOV-BIC-08",
    dice: "carril bus, por el carril bus, en el carril bus, carril taxi, carril bus taxi" },

  { nombre: "dirección prohibida", fichas: "DGT-CIR-29-2-5A DGT-CIR-30-1-A-5C",
    dice: "direccion prohibida, contradireccion, en sentido contrario, sentido contrario, kamikaze, en contra direccion" },

  { nombre: "cinturón y sillita", fichas: "DGT-CIR-117-1-5E DGT-CIR-117-1-5F",
    dice: "sin cinturon, no lleva el cinturon, sin el cinturon, niño suelto en el coche, crio suelto, sin silla, " +
          "sin sillita, niño sin silla, bebe en brazos" },

  { nombre: "sin casco", fichas: "DGT-CIR-118-1-5E DGT-CIR-118-1-5F MOV-VMP-05 DGT-CIR-118-3-5D",
    dice: "sin casco, no lleva casco, casco sin abrochar, casco desabrochado, casco en el brazo" },

  { nombre: "no parar ante el agente", fichas: "DGT-CIR-141-1-5A SC-36-6-DES",
    dice: "no para en el control, se salta el control, no se detiene, ignora al agente, no respeta al agente, " +
          "huye del control, se da a la fuga" },

  // ---------- Tarjeta de aparcamiento PMR ----------
  { nombre: "uso indebido de tarjeta PMR", fichas: "TMR-19-3-e TMR-19-3-f TMR-16-5-a TMR-19-3-b",
    dice: "tarjeta de minusvalido, tarjeta de discapacidad, tarjeta pmr, tarjeta de su madre, tarjeta de su padre, " +
          "tarjeta del abuelo, tarjeta de un familiar, sin el titular, el titular no esta, titular fallecido, " +
          "madre fallecida, padre fallecido, tarjeta de un muerto, fotocopia de la tarjeta, tarjeta falsa" },

  // ---------- Taxi y VTC ----------
  { nombre: "taxi pirata", fichas: "TX-31-a TX-32-n",
    dice: "taxi pirata, taxi ilegal, coche particular cobrando, cobra por llevar, llevando gente por dinero, " +
          "transporte ilegal, sin licencia de taxi, cobra el viaje" },

  { nombre: "VTC captando clientes", fichas: "VTC-12-d VTC-11-h VTC-11-g",
    dice: "uber, cabify, bolt, vtc, esperando clientes, captando clientes, buscando clientes, recoge sin reserva, " +
          "sin contrato previo, a la caza de clientes" },

  { nombre: "cliente que no paga o da problemas en el taxi", fichas: "TX-33-e TX-32-q",
    dice: "no paga el taxi, se va sin pagar, no quiere pagar el taxi, se niega a pagar el taxi, sin pagar la carrera, no paga la carrera, fuma en el taxi, " +
          "vomita en el taxi, rompe el taxi" },

  { nombre: "taxista que cobra de más", fichas: "TX-31-l TX-32-d TX-32-f TX-32-l",
    dice: "cobra de mas, le ha timado, tarifa abusiva, timo, cobra un suplemento, da vueltas, da rodeos, rodeo, " +
          "cobra por persona" },

  { nombre: "taxímetro", fichas: "TX-31-n TX-32-m",
    dice: "sin taximetro, taxi sin taximetro, taximetro trucado, taximetro manipulado, taximetro apagado, " +
          "taximetro tapado, taximetro averiado, no pone el taximetro" },

  { nombre: "taxista que no hace el servicio", fichas: "TX-32-c TX-32-j",
    dice: "no quiere llevar, rechaza la carrera, se niega a llevar, no acepta el servicio, no lleva perros, " +
          "no quiere llevar la maleta, no quiere el equipaje" },

  // ---------- Drones ----------
  { nombre: "dron sobre gente", fichas: "DRO-45T-C1-CONC DRO-45T-C6-URB",
    dice: "sobre la gente, encima de la gente, volando sobre la gente, vuela sobre la gente, sobrevolando, sobrevuela, sobrevolar, sobre una multitud, sobre la multitud, dron en un concierto, " +
          "dron en la mascleta, dron en la playa, dron sobre la playa, dron en fallas, dron en la manifestacion" },

  { nombre: "dron en la ciudad o sobre edificios", fichas: "DRO-45T-C6-URB DRO-45T-C6-EDIF",
    dice: "dron en la ciudad, dron sobre los edificios, dron sobre las casas, dron en el barrio, dron por las ventanas, " +
          "dron mirando por las ventanas" },

  // ---------- Bous al carrer ----------
  { nombre: "bous al carrer: participante no apto", fichas: "BOU-99-15 BOU-99-14 BOU-99-16",
    dice: "borracho en los bous, borracho delante del toro, drogado en los bous, menor en los bous, niño en el recinto, " +
          "corre delante del toro borracho" },

  { nombre: "bous al carrer: maltrato a la res", fichas: "BOU-99-21",
    dice: "pega al toro, palos al toro, pinchan al toro, tiran cosas al toro, maltratan al toro, cohetes al toro, " +
          "tirandole de la cola" }
];
