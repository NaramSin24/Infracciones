// =====================================================================
//  DATOS — Infracciones Valencia
//  Redactado a partir de los textos oficiales (ver NORMAS[].url).
//  Cada infracción tiene un id único. Campos:
//   id, mod (módulo), grupo, ambito (MUN | AUT | EST), norma (clave de NORMAS),
//   tit, hechos (texto base para la denuncia), infr (precepto infringido),
//   sanc (precepto sancionador), grav, importe, proc (tramitación),
//   medidas (inmovilización / retirada), prot (clave de PROTOCOLOS),
//   claves (palabras de la calle para el buscador), nota,
//   desde / hasta (vigencia, AAAA-MM-DD)
// =====================================================================

const ACTUALIZADO = "2026-12-08";

const NORMAS = {
  OMMOV: {
    nombre: "Ordenanza de Movilidad de València",
    ambito: "MUN",
    detalle: "Aprobada 25/04/2019 (BOP 17/05/2019). Modificaciones: BOP 05/01/2022, BOP 13/02/2024 y sentencias del TSJCV publicadas el 09/08/2024 y el 06/02/2025.",
    url: "https://www.valencia.es/es/-/ordenanza-de-movilidad-1"
  },
  LSV: {
    nombre: "Ley sobre Tráfico y Seguridad Vial (RDL 6/2015)",
    ambito: "EST",
    detalle: "Texto refundido. Cuantías: leve hasta 100 €, grave 200 €, muy grave 500 € (art. 80), salvo cuantías específicas.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722"
  },
  RGC: {
    nombre: "Reglamento General de Circulación (RD 1428/2003)",
    ambito: "EST",
    detalle: "Reformado en 2026 (Título VI de normas urbanas): casco y edad mínima de 15 años para VMP desde el 01/10/2026; luces de VMP desde el 01/10/2027.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514"
  },
  LRCSCVM: {
    nombre: "Ley de responsabilidad civil y seguro de vehículos a motor (RDL 8/2004), reformada por la Ley 5/2025",
    ambito: "EST",
    detalle: "Seguro obligatorio también para los VMP. Los VMP de más de 25 kg y más de 14 km/h cuentan como vehículo a motor. Registro de VMP en la DGT operativo desde enero de 2026.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-18911"
  },
  RGV: {
    nombre: "Reglamento General de Vehículos (RD 2822/1998)",
    ambito: "EST",
    detalle: "Requisitos técnicos, documentación e ITV de los vehículos, incluidos los VMP (certificado, inscripción y etiqueta).",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826"
  },
  RGCOND: {
    nombre: "Reglamento General de Conductores (RD 818/2009)",
    ambito: "EST",
    detalle: "Permisos y licencias de conducción.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481"
  },
  ARCI: {
    nombre: "Relación codificada de infracciones de la DGT",
    ambito: "EST",
    detalle: "Fichero ARCI oficial: hecho denunciado, código, calificación, importe y puntos de cada infracción de la LSV, el RGC, el RGV, el RGCond y la ley del seguro.",
    url: "https://sede.dgt.gob.es/es/multas/"
  },
  DGTVMP: {
    nombre: "Manual de características de los VMP (Resolución DGT 12/01/2022)",
    ambito: "EST",
    detalle: "Desde el 22/01/2024 solo se venden VMP certificados. Los anteriores sin certificado pueden circular hasta el 22/01/2027.",
    url: "https://www.dgt.es/nuestros-servicios/para-colaboradores-y-empresas/vehiculos-de-movilidad-personal-vmp/"
  }
};


// Procedencia del texto del hecho denunciado
const FUENTES = {
  PLV:   "Codificado PLV de infracciones de la Ordenanza de Movilidad (bicicletas y VMP, 2023)",
  DGT:   "Relación codificada de infracciones de tráfico (DGT, actualizada 2023)",
  TABLA: "Tabla de infracciones del RGC actualizada a 01/10/2026",
  RGC26: "Redacción adaptada a la reforma del RGC de 2026 (aún sin codificado oficial)",
  PROPIA:"Redacción propia en estilo codificado: no figura en los codificados consultados",
  ARCI:  "Relación codificada de infracciones de la DGT (fichero ARCI oficial)"
};

const MODULOS = {
  MOV: { nombre: "Movilidad (Ordenanza)", listo: true },
  TRA: { nombre: "Tráfico (codificado DGT)", listo: true },
  CON: { nombre: "Convivencia", listo: false },
  LIM: { nombre: "Limpieza y residuos", listo: false },
  RUI: { nombre: "Ruido", listo: false },
  ANI: { nombre: "Animales", listo: false },
  TER: { nombre: "Terrazas y ocupación", listo: false },
  PLA: { nombre: "Playas", listo: false },
  VEN: { nombre: "Venta no sedentaria", listo: false },
  PAR: { nombre: "Parques y jardines", listo: false },
  PUB: { nombre: "Publicidad", listo: false },
  OBR: { nombre: "Obras y actividades", listo: false },
  MER: { nombre: "Mercados", listo: false }
};

// Tramitación (texto corto reutilizable)
const T_TRAF = "Se tramita conforme a la legislación de tráfico (RDL 6/2015), por remisión de la ordenanza.";
const T_LOC = "Procedimiento de la Ley 39/2015 (art. 112.3 OM Movilidad). Cuantías del art. 141 Ley 7/1985.";

// Cuantías tipo
const BICI_L = "Hasta 100 €";
const BICI_G = "101 a 200 €";
const BICI_MG = "201 a 500 €";

const INFRACCIONES = [

  // ------------------------------------------------------------------
  //  PEATONES
  //  Textos del codificado DGT (RGC). Los municipales, redacción propia.
  // ------------------------------------------------------------------
  { id:"MOV-PEA-01", mod:"MOV", grupo:"Peatones", ambito:"MUN", norma:"OMMOV",
    tit:"Peatón circulando u ocupando el carril bici",
    hechos:"Transitar un peatón por el carril bici u ocuparlo, existiendo acera o zona peatonal.",
    infr:"Art. 26 OM Movilidad", sanc:"Art. 116.1 OM Movilidad", grav:"LEVE",
    importe:"Hasta 100 €. Grave (200 €) si genera peligro.", proc:T_TRAF, prot:"PEATON",
    claves:"andar caminar carril bici peaton paseando" },
  { id:"MOV-PEA-05", mod:"MOV", grupo:"Peatones", ambito:"MUN", norma:"OMMOV",
    tit:"Grupo en la acera que obliga a otros a bajar a la calzada",
    hechos:"Permanecer en grupo en la acera obligando a otros peatones a circular por la calzada.",
    infr:"Art. 26 OM Movilidad", sanc:"Art. 116.1 OM Movilidad", grav:"LEVE",
    importe:"Hasta 100 €. Grave (200 €) si genera peligro.", proc:T_TRAF, prot:"PEATON",
    claves:"grupo gente acera bloquear tapar paso" },
  { id:"MOV-PEA-06", mod:"MOV", grupo:"Peatones", ambito:"MUN", norma:"OMMOV",
    tit:"Objetos que obstaculizan el itinerario peatonal",
    hechos:"Colocar o mantener objetos que obstaculizan el itinerario peatonal.",
    infr:"Art. 27 OM Movilidad", sanc:"Art. 116.1 OM Movilidad", grav:"LEVE",
    importe:"Hasta 100 €. Grave (200 €) si genera peligro.", proc:T_TRAF, prot:"PEATON",
    claves:"obstaculo objeto acera tapar paso cajas" },

  // ------------------------------------------------------------------
  //  BICICLETAS — codificado PLV (Ordenanza de Movilidad)
  // ------------------------------------------------------------------
  { id:"MOV-BIC-01", mod:"MOV", grupo:"Bicicletas", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"Bicicleta circulando por la acera",
    hechos:"Circular en bicicleta por la acera.",
    infr:"Art. 33 c) 1 OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"GRAVE",
    importe:"101 €", proc:T_TRAF, prot:"BICI",
    claves:"bici bicicleta acera ciclista",
    nota:"Excepción: menores de 8 años acompañados de un adulto (art. 33)." },
  { id:"MOV-BIC-04", mod:"MOV", grupo:"Bicicletas", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"Bicicleta sobre una sola rueda",
    hechos:"Arrancar o circular en bicicleta sobre una sola rueda.",
    infr:"Art. 32.5 OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"GRAVE",
    importe:"101 €", proc:T_TRAF, prot:"BICI",
    claves:"caballito una rueda bici" },
  { id:"MOV-BIC-05", mod:"MOV", grupo:"Bicicletas", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"Bicicleta agarrada a otro vehículo en marcha",
    hechos:"Circular en bicicleta sujetándose a otro vehículo en marcha.",
    infr:"Art. 32.5 OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"GRAVE",
    importe:"101 €", proc:T_TRAF, prot:"BICI",
    claves:"agarrado remolcado coche camion bici" },
  { id:"MOV-BIC-06", mod:"MOV", grupo:"Bicicletas", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"Bicicleta con maniobras bruscas, frenadas o derrapes",
    hechos:"Circular en bicicleta efectuando maniobras bruscas, frenadas o derrapes que pongan en peligro la integridad física de sus ocupantes y resto de usuarios de la vía.",
    infr:"Art. 32.5 OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"MUY GRAVE",
    importe:"201 €", proc:T_TRAF, prot:"BICI",
    claves:"derrape frenazo zigzag bici peligro" },
  { id:"MOV-BIC-15", mod:"MOV", grupo:"Bicicletas", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"Bicicleta por la calzada a velocidad anormalmente reducida",
    hechos:"Circular en bicicleta por la calzada a velocidad anormalmente reducida.",
    infr:"Art. 33 b) 1 OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"LEVE",
    importe:"60 €", proc:T_TRAF, prot:"BICI",
    claves:"lento despacio calzada bici entorpecer" },
  { id:"MOV-BIC-07", mod:"MOV", grupo:"Bicicletas", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"Bicicleta por calle peatonal sin distancia de seguridad",
    hechos:"Circular en bicicleta por calle peatonal sin respetar distancia de seguridad con personas y/o fachadas.",
    infr:"Art. 33 d) 2 OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"LEVE",
    importe:"60 €", proc:T_TRAF, prot:"BICI",
    claves:"calle peatonal fachada peatones cerca bici" },
  { id:"MOV-BIC-16", mod:"MOV", grupo:"Bicicletas", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"Bicicleta por parques o jardines públicos",
    hechos:"Circular en bicicleta por parques o jardines públicos.",
    infr:"Art. 33 e) 1 OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"GRAVE",
    importe:"101 €", proc:T_TRAF, prot:"BICI",
    claves:"parque jardin turia cauce bici" },
  { id:"MOV-BIC-17", mod:"MOV", grupo:"Bicicletas", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"Bicicleta por el paseo marítimo peatonal",
    hechos:"Circular en bicicleta por paseo marítimo peatonal.",
    infr:"Art. 33 e) 1 OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"GRAVE",
    importe:"101 €", proc:T_TRAF, prot:"BICI",
    claves:"paseo maritimo playa malvarrosa bici" },
  { id:"MOV-BIC-13", mod:"MOV", grupo:"Bicicletas", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"Bicicleta sujeta a un árbol",
    hechos:"Sujetar bicicleta a árbol.",
    infr:"Art. 36.1 a) OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"LEVE",
    importe:"60 €", proc:T_TRAF, prot:"BICI_EST",
    claves:"atada amarrada arbol candado bici aparcada" },
  { id:"MOV-BIC-09", mod:"MOV", grupo:"Bicicletas", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"Bicicleta sin luces de noche o con baja visibilidad",
    hechos:"Circular en bicicleta sin luces delanteras y traseras durante la noche o en condiciones de baja visibilidad.",
    infr:"Art. 38.1 OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"LEVE",
    importe:"60 €", proc:T_TRAF, prot:"BICI",
    claves:"luces noche oscuras bici sin luz",
    medidas:"Inmovilización si falta el alumbrado obligatorio (art. 126 OM)." },
  { id:"MOV-BIC-18", mod:"MOV", grupo:"Bicicletas", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"Bicicleta sin timbre",
    hechos:"Circular en bicicleta sin timbre u otro dispositivo acústico.",
    infr:"Art. 38.2 OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"LEVE",
    importe:"60 €", proc:T_TRAF, prot:"BICI",
    claves:"timbre bocina bici" },
  { id:"MOV-BIC-19", mod:"MOV", grupo:"Bicicletas", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"Bicicleta poniendo en grave peligro a otros usuarios",
    hechos:"Circular en bicicleta poniendo en grave peligro o riesgo a las demás personas usuarias de la vía.",
    infr:"Art. 117.4 c) OM Movilidad", sanc:"Art. 117.4 c) OM Movilidad", grav:"GRAVE",
    importe:"101 €", proc:T_TRAF, prot:"BICI",
    claves:"atropello casi peligro peatones bici",
    nota:"Así figura en el codificado (G, 101 €), aunque el art. 117.4 de la ordenanza lo califica de muy grave (201 a 500 €). La versión para VMP aparece como MG, 201 €." },
  { id:"MOV-BIC-08", mod:"MOV", grupo:"Bicicletas", ambito:"MUN", norma:"OMMOV",
    tit:"Bicicleta por el carril bus o por túnel sin carril bici",
    hechos:"Circular en bicicleta por el carril bus fuera de los tramos señalizados, o por túnel sin carril bici segregado.",
    infr:"Art. 33 OM Movilidad", sanc:"Art. 117.3.f OM Movilidad", grav:"GRAVE",
    importe:"101 a 200 €", proc:T_TRAF, prot:"BICI",
    claves:"carril bus tunel bici" },
  { id:"MOV-BIC-12", mod:"MOV", grupo:"Bicicletas", ambito:"MUN", norma:"OMMOV",
    tit:"Llevar un animal atado circulando en bici",
    hechos:"Circular en bicicleta llevando un animal sujeto con correa.",
    infr:"Art. 39.1 OM Movilidad", sanc:"Art. 117.2 OM Movilidad", grav:"LEVE",
    importe:"Hasta 100 €", proc:T_TRAF, prot:"BICI",
    claves:"perro correa paseando bici animal" },
  { id:"MOV-BIC-14", mod:"MOV", grupo:"Bicicletas", ambito:"MUN", norma:"OMMOV",
    tit:"Bicicleta estacionada en acera estrecha o pavimento táctil",
    hechos:"Estacionar la bicicleta en acera de anchura inferior a 1,80 m o sobre pavimento táctil.",
    infr:"Art. 36 OM Movilidad", sanc:"Art. 117.2 OM Movilidad", grav:"LEVE",
    importe:"Hasta 100 €", proc:T_TRAF, prot:"BICI_EST",
    claves:"aparcada mal acera estrecha farola bici estacionada",
    nota:"Amarrada a mobiliario urbano solo si no hay aparcabicis a menos de 50 m y como máximo 72 h." },
  { id:"MOV-117-4E", mod:"MOV", grupo:"Bicicletas", ambito:"MUN", norma:"OMMOV",
    tit:"Ciclo o VMP de actividad económica sin seguro",
    hechos:"Circular con ciclo o VMP destinado a actividad económica careciendo del seguro de responsabilidad civil obligatorio.",
    infr:"Arts. 42.5, 48 y 50 OM Movilidad", sanc:"Art. 117.4 e) OM Movilidad", grav:"MUY GRAVE",
    importe:"201 a 500 €", proc:T_TRAF, prot:"VMP",
    claves:"seguro alquiler empresa reparto turistico bicitaxi" },

  // ------------------------------------------------------------------
  //  BICICLETAS — normativa estatal (codificado PLV y tablas RGC)
  // ------------------------------------------------------------------
  { id:"EST-BIC-AUR", mod:"MOV", grupo:"Bicicletas", ambito:"EST", norma:"LSV", fuente:"PLV",
    tit:"Bicicleta con cascos o auriculares",
    hechos:"Circular en bicicleta utilizando cascos o auriculares conectados a aparatos reproductores de sonido (Reglam. art. 18).",
    infr:"Art. 13.3 LSV · Art. 18 RGC", sanc:"LSV (grave)", grav:"GRAVE",
    importe:"200 € (100 € con pronto pago)", proc:T_TRAF, prot:"BICI",
    claves:"cascos musica auriculares bici ciclista" },
  { id:"EST-BIC-MOV", mod:"MOV", grupo:"Bicicletas", ambito:"EST", norma:"LSV", fuente:"PLV",
    tit:"Bicicleta usando el móvil",
    hechos:"Circular en bicicleta haciendo uso de teléfono móvil u otros sistemas de comunicación de uso manual (Reglam. art. 18).",
    infr:"Art. 13.3 LSV · Art. 18 RGC", sanc:"LSV (grave)", grav:"GRAVE",
    importe:"200 € (100 € con pronto pago)", proc:T_TRAF, prot:"BICI",
    claves:"movil telefono whatsapp mano bici ciclista" },
  { id:"EST-BIC-VEL", mod:"MOV", grupo:"Bicicletas", ambito:"EST", norma:"LSV", fuente:"PLV",
    tit:"Bicicleta superando la velocidad máxima",
    hechos:"Circular en bicicleta superando la velocidad máxima permitida (Reglam. art. 50).",
    infr:"Art. 21 LSV · Art. 50 RGC", sanc:"LSV (Anexo IV)", grav:"GRAVE / MUY GRAVE",
    importe:"Según exceso de velocidad (Anexo IV LSV)", proc:T_TRAF, prot:"BICI",
    claves:"velocidad rapido carril bici calle peatonal bici",
    nota:"Indicar en las circunstancias la velocidad y el límite de la vía (p. ej. calle peatonal 10 km/h, carril bici 20 km/h)." },
  { id:"EST-BIC-NEG", mod:"MOV", grupo:"Bicicletas", ambito:"EST", norma:"LSV", fuente:"PLV",
    tit:"Circulación negligente en bici o VMP",
    hechos:"Circulación negligente en bicicletas y vehículos de movilidad personal (Reglam. art. 3.2).",
    infr:"Art. 10.2 LSV · Art. 3.2 RGC", sanc:"LSV (grave)", grav:"GRAVE",
    importe:"200 € (100 € con pronto pago)", proc:T_TRAF, prot:"BICI",
    claves:"negligente despistado imprudente patinete bici" },
  { id:"EST-BIC-TEM", mod:"MOV", grupo:"Bicicletas", ambito:"EST", norma:"LSV", fuente:"PLV",
    tit:"Circulación temeraria en bici o VMP",
    hechos:"Circulación temeraria en bicicletas y vehículos de movilidad personal (Reglam. art. 3.2).",
    infr:"Art. 10.2 LSV · Art. 3.2 RGC", sanc:"LSV (muy grave)", grav:"MUY GRAVE",
    importe:"500 €", proc:T_TRAF, prot:"BICI",
    claves:"temerario loco carreras patinete bici" },
  { id:"EST-BIC-ALC", mod:"MOV", grupo:"Bicicletas", ambito:"EST", norma:"LSV", fuente:"PLV",
    tit:"Bicicleta con alcohol por encima de la tasa",
    hechos:"Circular en bicicleta con tasas de alcohol superiores a las establecidas reglamentariamente (Reglam. art. 20).",
    infr:"Art. 14.1 LSV · Art. 20 RGC", sanc:"LSV (muy grave)", grav:"MUY GRAVE",
    importe:"500 € o 1.000 € según la tasa", proc:T_TRAF, prot:"ALCOHOL",
    claves:"borracho bebido alcohol alcoholemia bici",
    medidas:"Inmovilización (art. 126 OM)." },
  { id:"EST-BIC-DRO", mod:"MOV", grupo:"Bicicletas", ambito:"EST", norma:"LSV", fuente:"PLV",
    tit:"Bicicleta con drogas en el organismo",
    hechos:"Circular en bicicleta habiendo ingerido o incorporado a su organismo estupefacientes, psicotrópicos, estimulantes u otras sustancias de efectos análogos (Reglam. art. 27.1).",
    infr:"Art. 14.1 LSV · Art. 27.1 RGC", sanc:"LSV (muy grave)", grav:"MUY GRAVE",
    importe:"1.000 €", proc:T_TRAF, prot:"ALCOHOL",
    claves:"drogas porro positivo saliva bici",
    medidas:"Inmovilización (art. 126 OM)." },
  { id:"EST-BIC-PRA", mod:"MOV", grupo:"Bicicletas", ambito:"EST", norma:"LSV", fuente:"PLV",
    tit:"Ciclista que no se somete a la prueba de alcohol",
    hechos:"No someterse el/la conductor/a de una bicicleta a las pruebas de detección de alcohol establecidas reglamentariamente (Reglam. art. 21).",
    infr:"Art. 14.2 LSV · Art. 21 RGC", sanc:"LSV (muy grave)", grav:"MUY GRAVE",
    importe:"1.000 €", proc:T_TRAF, prot:"ALCOHOL",
    claves:"negativa soplar prueba alcohol bici",
    medidas:"Inmovilización (art. 126 OM)." },
  { id:"EST-BIC-PRD", mod:"MOV", grupo:"Bicicletas", ambito:"EST", norma:"LSV", fuente:"PLV",
    tit:"Ciclista que no se somete a la prueba de drogas",
    hechos:"No someterse el/la conductor/a de una bicicleta a las pruebas de detección de la posible presencia de drogas establecidas reglamentariamente.",
    infr:"Art. 14.2 LSV · Art. 28 RGC", sanc:"LSV (muy grave)", grav:"MUY GRAVE",
    importe:"1.000 €", proc:T_TRAF, prot:"ALCOHOL",
    claves:"negativa prueba drogas saliva bici",
    medidas:"Inmovilización (art. 126 OM)." },
  { id:"EST-BIC-TRA", mod:"MOV", grupo:"Bicicletas", ambito:"EST", norma:"RGC", fuente:"PLV",
    tit:"Ciclo de transporte profesional con más de tres pasajeros",
    hechos:"Circular en ciclo de más de dos ruedas dedicado al transporte profesional de personas con más de tres pasajeros.",
    infr:"Art. 9.1 RGC", sanc:"LSV", grav:"LEVE / GRAVE",
    importe:"100 € o 200 € según el exceso de ocupantes", proc:T_TRAF, prot:"BICI",
    claves:"bicitaxi trixi turistas pasajeros ciclo" },

  // ------------------------------------------------------------------
  //  VMP — codificado PLV (Ordenanza de Movilidad)
  // ------------------------------------------------------------------
  { id:"MOV-VMP-01", mod:"MOV", grupo:"VMP (patinetes)", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"VMP circulando por la acera",
    hechos:"Circular en vehículo de movilidad personal (VMP) por la acera.",
    infr:"Art. 45.2 c) OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"GRAVE",
    importe:"101 €", proc:T_TRAF, prot:"VMP",
    claves:"patinete electrico acera vmp" },
  { id:"MOV-VMP-02", mod:"MOV", grupo:"VMP (patinetes)", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"VMP tipo B por calle peatonal",
    hechos:"Circular en vehículo de movilidad personal (VMP) de tipo B por calle peatonal.",
    infr:"Art. 45.2 c) OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"GRAVE",
    importe:"101 €", proc:T_TRAF, prot:"VMP",
    claves:"patinete grande calle peatonal vmp tipo b" },
  { id:"MOV-VMP-11", mod:"MOV", grupo:"VMP (patinetes)", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"VMP por calzada sin límite de 30 km/h",
    hechos:"Circular vehículo de movilidad personal (VMP) de tipo A/B por calzada no señalizada con límite 30 km/h.",
    infr:"Art. 45 OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"GRAVE",
    importe:"101 €", proc:T_TRAF, prot:"VMP",
    claves:"patinete calzada avenida carretera vmp" },
  { id:"MOV-VMP-04", mod:"MOV", grupo:"VMP (patinetes)", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"Menor de 16 años conduciendo un VMP",
    hechos:"Circular menor de 16 años en vehículo de movilidad personal (VMP) por vías y espacios públicos.",
    infr:"Art. 44.2 OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"GRAVE",
    importe:"101 €", proc:T_TRAF, prot:"MENOR",
    claves:"niño nino menor chaval crio patinete vmp edad",
    nota:"El RGC fija desde el 01/10/2026 una edad mínima estatal de 15 años (ver módulo Tráfico DGT). La ordenanza sigue exigiendo 16." },
  { id:"MOV-VMP-05", mod:"MOV", grupo:"VMP (patinetes)", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"VMP tipo B sin casco",
    hechos:"Circular en vehículo de movilidad personal (VMP) del tipo B sin casco.",
    infr:"Art. 43.2 b) OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"LEVE",
    importe:"60 €", proc:T_TRAF, prot:"VMP",
    claves:"sin casco patinete vmp",
    medidas:"Inmovilización hasta subsanar (art. 126 OM).",
    nota:"Desde el 01/10/2026 el casco es obligatorio en todo VMP por el RGC (200 €): ver módulo Tráfico DGT." },
  { id:"MOV-VMP-06", mod:"MOV", grupo:"VMP (patinetes)", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"VMP sin freno",
    hechos:"Circular en vehículo de movilidad personal (VMP) sin disponer de freno.",
    infr:"Art. 43.2 OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"LEVE",
    importe:"60 €", proc:T_TRAF, prot:"VMP",
    claves:"freno frenos patinete vmp" },
  { id:"MOV-VMP-15", mod:"MOV", grupo:"VMP (patinetes)", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"VMP tipo B sin timbre",
    hechos:"Circular en vehículo de movilidad personal (VMP) del tipo B, sin disponer de timbre.",
    infr:"Art. 43.2 b) OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"LEVE",
    importe:"60 €", proc:T_TRAF, prot:"VMP",
    claves:"timbre patinete vmp" },
  { id:"MOV-VMP-16", mod:"MOV", grupo:"VMP (patinetes)", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"VMP tipo B sin luces",
    hechos:"Circular en vehículo de movilidad personal (VMP) del tipo B, sin disponer de luces (delantera y/o trasera).",
    infr:"Art. 43 OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"LEVE",
    importe:"60 €", proc:T_TRAF, prot:"VMP",
    claves:"luces noche patinete vmp",
    medidas:"Inmovilización si falta el alumbrado (art. 126 OM)." },
  { id:"MOV-VMP-17", mod:"MOV", grupo:"VMP (patinetes)", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"VMP tipo B sin catadióptricos",
    hechos:"Circular en vehículo de movilidad personal (VMP) del tipo B, sin disponer de catadióptricos.",
    infr:"Art. 43.2 b) OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"LEVE",
    importe:"60 €", proc:T_TRAF, prot:"VMP",
    claves:"reflectante catadioptrico patinete vmp" },
  { id:"MOV-VMP-07", mod:"MOV", grupo:"VMP (patinetes)", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"VMP con más ocupantes que plazas",
    hechos:"Circular en vehículo de movilidad personal (VMP) con más ocupantes que plazas autorizadas.",
    infr:"Art. 44.6 OM Movilidad", sanc:"Art. 117 OM Movilidad", grav:"LEVE",
    importe:"60 €", proc:T_TRAF, prot:"VMP",
    claves:"dos personas patinete pasajero vmp",
    medidas:"Inmovilización si el exceso alcanza el 50 % (art. 126 OM).",
    nota:"Leve si no supera el 50 % de las plazas; si lo supera, grave por la ley de tráfico." },
  { id:"MOV-VMP-12", mod:"MOV", grupo:"VMP (patinetes)", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"VMP que no cumple los requisitos técnicos o de circulación",
    hechos:"Circular en vehículo de movilidad personal (VMP) que no cumpla los requisitos técnicos y/o de circulación.",
    infr:"Art. 117.3 d) OM Movilidad", sanc:"Art. 117.3 d) OM Movilidad", grav:"GRAVE",
    importe:"101 €", proc:T_TRAF, prot:"VMP",
    claves:"requisitos tecnicos patinete vmp" },
  { id:"MOV-VMP-09", mod:"MOV", grupo:"VMP (patinetes)", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"VMP que excede las características del Anexo I",
    hechos:"Circular en vehículo de movilidad personal (VMP) que exceda de las características técnicas establecidas en el Anexo I de la Ordenanza.",
    infr:"Art. 117.3 e) OM Movilidad", sanc:"Art. 117.3 e) OM Movilidad", grav:"GRAVE",
    importe:"101 €", proc:T_TRAF, prot:"VMP",
    claves:"trucado rapido potente patinete vmp",
    medidas:"Retirada si supone riesgo grave (art. 130.2.v OM)." },
  { id:"MOV-VMP-13", mod:"MOV", grupo:"VMP (patinetes)", ambito:"MUN", norma:"OMMOV", fuente:"PLV",
    tit:"VMP poniendo en grave peligro a otros usuarios",
    hechos:"Circular en vehículo de movilidad personal (VMP) poniendo en grave peligro o riesgo a los demás usuarios de la vía.",
    infr:"Art. 117.4 c) OM Movilidad", sanc:"Art. 117.4 c) OM Movilidad", grav:"MUY GRAVE",
    importe:"201 €", proc:T_TRAF, prot:"VMP",
    claves:"atropello casi peligro peatones patinete vmp" },
  { id:"MOV-VMP-10", mod:"MOV", grupo:"VMP (patinetes)", ambito:"MUN", norma:"OMMOV",
    tit:"VMP que no cede el paso a peatones",
    hechos:"Circular en vehículo de movilidad personal (VMP) sin respetar la prioridad de los peatones.",
    infr:"Art. 44 OM Movilidad", sanc:"Art. 117.2 OM Movilidad", grav:"LEVE",
    importe:"Hasta 100 €", proc:T_TRAF, prot:"VMP",
    claves:"prioridad peaton paso cebra patinete vmp" },

  // ------------------------------------------------------------------
  //  VMP — normativa estatal
  // ------------------------------------------------------------------
  { id:"EST-VMP-AUR", mod:"MOV", grupo:"VMP (patinetes)", ambito:"EST", norma:"LSV", fuente:"PLV",
    tit:"VMP con cascos o auriculares",
    hechos:"Circular en vehículo de movilidad personal (VMP) con cascos o auriculares conectados a aparatos reproductores de sonido, teléfonos móviles u otros sistemas de comunicación (Reglam. art. 18).",
    infr:"Art. 13.3 LSV · Art. 18 RGC", sanc:"LSV (grave)", grav:"GRAVE",
    importe:"200 € (100 € con pronto pago)", proc:T_TRAF, prot:"VMP",
    claves:"cascos musica auriculares patinete vmp" },
  { id:"EST-VMP-VEL", mod:"MOV", grupo:"VMP (patinetes)", ambito:"EST", norma:"LSV", fuente:"PLV",
    tit:"VMP superando la velocidad máxima",
    hechos:"Circular en vehículo de movilidad personal (VMP) superando la velocidad máxima permitida (Reglam. art. 50).",
    infr:"Art. 21 LSV · Art. 50 RGC", sanc:"LSV (Anexo IV)", grav:"GRAVE / MUY GRAVE",
    importe:"Según exceso de velocidad (Anexo IV LSV)", proc:T_TRAF, prot:"VMP",
    claves:"velocidad rapido calle peatonal carril bici patinete vmp",
    nota:"Indicar en las circunstancias la velocidad y el límite (p. ej. calle peatonal 10 km/h para tipo A)." },
  { id:"EST-VMP-BUS", mod:"MOV", grupo:"VMP (patinetes)", ambito:"EST", norma:"RGC", fuente:"PLV",
    tit:"VMP por el carril bus o taxi",
    hechos:"Circular vehículo de movilidad personal (VMP) por carril bus/taxi.",
    infr:"Art. 18 LSV · Art. 37.2 RGC", sanc:"LSV (grave)", grav:"GRAVE",
    importe:"200 € (100 € con pronto pago)", proc:T_TRAF, prot:"VMP",
    claves:"carril bus taxi patinete vmp" },
  { id:"EST-VMP-ALC", mod:"MOV", grupo:"VMP (patinetes)", ambito:"EST", norma:"LSV", fuente:"PLV",
    tit:"VMP con alcohol por encima de la tasa",
    hechos:"Circular en vehículo de movilidad personal (VMP) con tasas de alcohol superiores a las establecidas reglamentariamente (Reglam. art. 20).",
    infr:"Art. 14.1 LSV · Art. 20 RGC", sanc:"LSV (muy grave)", grav:"MUY GRAVE",
    importe:"500 € o 1.000 € según la tasa", proc:T_TRAF, prot:"ALCOHOL",
    claves:"borracho bebido alcohol alcoholemia patinete vmp",
    medidas:"Inmovilización (art. 126 OM)." },
  { id:"EST-VMP-DRO", mod:"MOV", grupo:"VMP (patinetes)", ambito:"EST", norma:"LSV", fuente:"PLV",
    tit:"VMP con drogas en el organismo",
    hechos:"Circular en VMP habiendo ingerido o incorporado a su organismo estupefacientes, psicotrópicos, estimulantes u otras sustancias de efectos análogos (Reglam. art. 27.1).",
    infr:"Art. 14.1 LSV · Art. 27.1 RGC", sanc:"LSV (muy grave)", grav:"MUY GRAVE",
    importe:"1.000 €", proc:T_TRAF, prot:"ALCOHOL",
    claves:"drogas porro positivo saliva patinete vmp",
    medidas:"Inmovilización (art. 126 OM)." },
  { id:"EST-VMP-PRA", mod:"MOV", grupo:"VMP (patinetes)", ambito:"EST", norma:"LSV", fuente:"PLV",
    tit:"Conductor de VMP que no se somete a la prueba de alcohol",
    hechos:"No someterse el/la conductor/a de un VMP a las pruebas de detección de alcohol establecidas reglamentariamente (Reglam. art. 21).",
    infr:"Art. 14.2 LSV · Art. 21 RGC", sanc:"LSV (muy grave)", grav:"MUY GRAVE",
    importe:"1.000 €", proc:T_TRAF, prot:"ALCOHOL",
    claves:"negativa soplar prueba alcohol patinete vmp",
    medidas:"Inmovilización (art. 126 OM)." },
  { id:"EST-VMP-PRD", mod:"MOV", grupo:"VMP (patinetes)", ambito:"EST", norma:"LSV", fuente:"PLV",
    tit:"Conductor de VMP que no se somete a la prueba de drogas",
    hechos:"No someterse el/la conductor/a de un VMP a las pruebas de detección de la posible presencia de drogas establecidas reglamentariamente.",
    infr:"Art. 14.2 LSV · Art. 28 RGC", sanc:"LSV (muy grave)", grav:"MUY GRAVE",
    importe:"1.000 €", proc:T_TRAF, prot:"ALCOHOL",
    claves:"negativa prueba drogas saliva patinete vmp",
    medidas:"Inmovilización (art. 126 OM)." },

  // ------------------------------------------------------------------
  //  PATINES Y MONOPATINES (art. 118 OM)
  // ------------------------------------------------------------------
  { id:"MOV-PAT-01", mod:"MOV", grupo:"Patines y monopatines", ambito:"MUN", norma:"OMMOV",
    tit:"Patines o monopatín por la calzada",
    hechos:"Circular por la calzada con monopatín, patines u otros aparatos similares.",
    infr:"Art. 47 OM Movilidad", sanc:"Art. 118.2 OM Movilidad", grav:"LEVE",
    importe:"Hasta 100 €", proc:T_TRAF, prot:"BICI",
    claves:"skate monopatin patines calzada" },
  { id:"MOV-PAT-02", mod:"MOV", grupo:"Patines y monopatines", ambito:"MUN", norma:"OMMOV",
    tit:"Patines en la acera perturbando gravemente a peatones",
    hechos:"Circular con patines, monopatín o aparato similar por la acera o zona peatonal perturbando gravemente la convivencia y dificultando el uso a los peatones.",
    infr:"Art. 47 OM Movilidad", sanc:"Art. 118.3 a) OM Movilidad", grav:"GRAVE",
    importe:"101 a 200 €", proc:T_TRAF, prot:"BICI",
    claves:"skate monopatin acera molestar peatones" },
  { id:"MOV-PAT-03", mod:"MOV", grupo:"Patines y monopatines", ambito:"MUN", norma:"OMMOV",
    tit:"Patines remolcados por otro vehículo",
    hechos:"Circular utilizando monopatín, patines o aparato similar siendo arrastrado por otro vehículo.",
    infr:"Art. 47 OM Movilidad", sanc:"Art. 118.4 a) OM Movilidad", grav:"MUY GRAVE",
    importe:"201 a 500 €", proc:T_TRAF, prot:"BICI",
    claves:"skate agarrado coche remolcado monopatin" },
  // ------------------------------------------------------------------
  //  ESTACIONAMIENTO REGULADO (ORA) — art. 119
  // ------------------------------------------------------------------
  { id:"MOV-ORA-01", mod:"MOV", grupo:"Zona azul y ORA", ambito:"MUN", norma:"OMMOV",
    tit:"Zona azul o mixta sin ticket",
    hechos:"Estacionar en zona azul o mixta sin ticket ni pago telemático, no siendo residente autorizado ni titular de tarjeta PMR.",
    infr:"Art. 119.1.a OM Movilidad", sanc:"Art. 119.2 OM Movilidad", grav:"—",
    importe:"60 €", proc:T_LOC, prot:"ORA",
    claves:"zona azul ora sin ticket parquimetro aparcar",
    medidas:"Inmovilización hasta identificar al conductor (art. 126 OM). Retirada si no hay título válido (art. 130.2.b)." },
  { id:"MOV-ORA-02", mod:"MOV", grupo:"Zona azul y ORA", ambito:"MUN", norma:"OMMOV",
    tit:"Exceso del tiempo pagado en zona azul",
    hechos:"Rebasar el tiempo abonado o autorizado en zona de estacionamiento regulado.",
    infr:"Art. 119.1.c OM Movilidad", sanc:"Art. 119.2 OM Movilidad", grav:"—",
    importe:"30 €. Anulable pagando un ticket de 4 € dentro de la hora siguiente al fin del tiempo (art. 119.4).",
    proc:T_LOC, prot:"ORA",
    claves:"zona azul tiempo pasado exceso ticket caducado ora",
    medidas:"Inmovilización si excede más de 1 hora, hasta identificar al conductor (art. 126 OM). Retirada si supera el triple del tiempo pagado (art. 130.2.b)." },
  { id:"MOV-ORA-03", mod:"MOV", grupo:"Zona azul y ORA", ambito:"MUN", norma:"OMMOV",
    tit:"Uso indebido del ticket de estacionamiento",
    hechos:"Utilizar de forma indebida el ticket de estacionamiento.",
    infr:"Art. 119.1.b OM Movilidad", sanc:"Art. 119.2 OM Movilidad", grav:"—",
    importe:"60 €", proc:T_LOC, prot:"ORA",
    claves:"ticket otro coche reutilizar ora zona azul" },
  { id:"MOV-ORA-04", mod:"MOV", grupo:"Zona azul y ORA", ambito:"MUN", norma:"OMMOV",
    tit:"Distintivo de residente en otro vehículo o fuera de su zona",
    hechos:"Utilizar el distintivo de residente en un vehículo distinto del autorizado o fuera de la zona asignada.",
    infr:"Art. 119.1.d / 119.1.e OM Movilidad", sanc:"Art. 119.2 OM Movilidad", grav:"—",
    importe:"60 €. Tres infracciones en un año natural anulan el distintivo (art. 119.6).",
    proc:T_LOC, prot:"ORA",
    claves:"residente distintivo tarjeta otra zona ora" },
  { id:"MOV-ORA-05", mod:"MOV", grupo:"Zona azul y ORA", ambito:"MUN", norma:"OMMOV",
    tit:"Ticket o distintivo falsificado",
    hechos:"Utilizar ticket o distintivo de estacionamiento falsificado.",
    infr:"Art. 119.1.f OM Movilidad", sanc:"Art. 119.2 OM Movilidad", grav:"—",
    importe:"60 €. Anulación del distintivo y 2 años sin poder obtenerlo (art. 119.6).",
    proc:T_LOC, prot:"ORA",
    claves:"falso fotocopia falsificado distintivo ticket ora",
    nota:"Valorar si los hechos pueden constituir delito de falsedad." },
  { id:"MOV-ORA-06", mod:"MOV", grupo:"Zona azul y ORA", ambito:"MUN", norma:"OMMOV",
    tit:"Zona verde, o naranja en horario de residentes, sin distintivo",
    hechos:"Estacionar en zona verde, o en zona naranja durante el horario reservado a residentes, sin distintivo de residente ni tarjeta PMR.",
    infr:"Art. 119.1.g OM Movilidad", sanc:"Art. 119.2 OM Movilidad", grav:"—",
    importe:"60 €", proc:T_LOC, prot:"ORA",
    claves:"zona verde naranja residentes aparcar ora" },

  // ------------------------------------------------------------------
  //  ESTACIONAMIENTO, CARGA Y DESCARGA, MUDANZAS — art. 123
  // ------------------------------------------------------------------
  { id:"MOV-123-3", mod:"MOV", grupo:"Estacionamiento y mudanzas", ambito:"MUN", norma:"OMMOV",
    tit:"Incumplimiento leve en estacionamiento, carga y descarga o mudanzas",
    hechos:"Incumplir las normas de estacionamiento, carga y descarga o mudanzas de la Ordenanza de Movilidad.",
    infr:"Arts. 66-71 y 72-80 OM Movilidad", sanc:"Art. 123.3 OM Movilidad", grav:"LEVE",
    importe:"Hasta 100 €", proc:T_TRAF, prot:"ESTAC",
    claves:"carga descarga tiempo mercancia acera furgoneta" },
  { id:"MOV-123-4A", mod:"MOV", grupo:"Estacionamiento y mudanzas", ambito:"MUN", norma:"OMMOV",
    tit:"Remolque estacionado separado del vehículo tractor",
    hechos:"Estacionar remolque o semirremolque separado del vehículo tractor.",
    infr:"Art. 123.4.a OM Movilidad", sanc:"Art. 123.4.a OM Movilidad", grav:"GRAVE",
    importe:"101 a 200 €", proc:T_TRAF, prot:"ESTAC",
    claves:"remolque carro separado aparcado",
    nota:"Muy grave (201 a 500 €) si tiene efectos graves o dura más de un mes (art. 123.5.a y b)." },
  { id:"MOV-123-4B", mod:"MOV", grupo:"Estacionamiento y mudanzas", ambito:"MUN", norma:"OMMOV",
    tit:"Autocaravana o caravana usada como vivienda",
    hechos:"Estacionar autocaravana o caravana utilizándola como espacio habitable (toldo, calzos, enseres en la vía, etc.).",
    infr:"Art. 123.4.b OM Movilidad", sanc:"Art. 123.4.b OM Movilidad", grav:"GRAVE",
    importe:"101 a 200 €", proc:T_TRAF, prot:"ESTAC",
    claves:"autocaravana caravana camper vivir acampar toldo",
    nota:"Muy grave (201 a 500 €) si tiene efectos graves o dura más de un mes (art. 123.5.c y d)." },
  { id:"MOV-123-4C", mod:"MOV", grupo:"Estacionamiento y mudanzas", ambito:"MUN", norma:"OMMOV",
    tit:"Vehículo usado como almacén",
    hechos:"Estacionar en la vía un vehículo cuya finalidad principal es servir de almacén.",
    infr:"Art. 123.4.c OM Movilidad", sanc:"Art. 123.4.c OM Movilidad", grav:"GRAVE",
    importe:"101 a 200 €", proc:T_TRAF, prot:"ESTAC",
    claves:"furgoneta almacen trastero mercancia",
    nota:"Muy grave si tiene efectos graves o dura más de un mes (art. 123.5.e y f)." },
  { id:"MOV-123-4D", mod:"MOV", grupo:"Estacionamiento y mudanzas", ambito:"MUN", norma:"OMMOV",
    tit:"Moto estacionada junto a fachada",
    hechos:"Estacionar motocicleta o ciclomotor junto a la fachada sin obstaculizar accesos.",
    infr:"Arts. 80 y 123.4.d OM Movilidad", sanc:"Art. 123.4.d OM Movilidad", grav:"GRAVE",
    importe:"101 a 200 €", proc:T_TRAF, prot:"ESTAC",
    claves:"moto ciclomotor fachada pared acera aparcada",
    nota:"Muy grave si obstaculiza la fachada, tiene efectos graves o dura más de un mes (art. 123.5.g y h)." },
  { id:"MOV-123-4E", mod:"MOV", grupo:"Estacionamiento y mudanzas", ambito:"MUN", norma:"OMMOV",
    tit:"Moto encadenada a mobiliario urbano",
    hechos:"Encadenar motocicleta o ciclomotor a mobiliario urbano no destinado a ello.",
    infr:"Arts. 80 y 123.4.e OM Movilidad", sanc:"Art. 123.4.e OM Movilidad", grav:"GRAVE",
    importe:"101 a 200 €", proc:T_TRAF, prot:"ESTAC",
    claves:"moto cadena farola arbol banco candado",
    nota:"Muy grave si dura más de un mes o tiene efectos graves (art. 123.5.i y j)." },
  { id:"MOV-123-4F", mod:"MOV", grupo:"Estacionamiento y mudanzas", ambito:"MUN", norma:"OMMOV",
    tit:"Mudanza sin solicitar la autorización a tiempo",
    hechos:"No solicitar con la antelación exigida la autorización para realizar la mudanza.",
    infr:"Art. 123.4.f OM Movilidad", sanc:"Art. 123.4.f OM Movilidad", grav:"GRAVE",
    importe:"101 a 200 €", proc:T_TRAF, prot:"MUDANZA",
    claves:"mudanza permiso camion muebles" },
  { id:"MOV-123-4G", mod:"MOV", grupo:"Estacionamiento y mudanzas", ambito:"MUN", norma:"OMMOV",
    tit:"Empresa de mudanzas registrada que no comunica a tiempo",
    hechos:"No comunicar en plazo la empresa de mudanzas registrada la realización del servicio.",
    infr:"Art. 123.4.g OM Movilidad", sanc:"Art. 123.4.g OM Movilidad", grav:"GRAVE",
    importe:"101 a 200 €", proc:T_TRAF, prot:"MUDANZA",
    claves:"empresa mudanza comunicar aviso" },
  { id:"MOV-123-4H", mod:"MOV", grupo:"Estacionamiento y mudanzas", ambito:"MUN", norma:"OMMOV",
    tit:"Sin placas de prohibición 48 h antes (obras, mudanzas, servicios)",
    hechos:"No colocar con 48 horas de antelación las placas de prohibición de estacionamiento para obras, mudanzas u otros servicios.",
    infr:"Art. 123.4.h OM Movilidad", sanc:"Art. 123.4.h OM Movilidad", grav:"GRAVE",
    importe:"101 a 200 €", proc:T_TRAF, prot:"MUDANZA",
    claves:"placas señal reserva 48 horas mudanza obra" },
  { id:"MOV-123-4I", mod:"MOV", grupo:"Estacionamiento y mudanzas", ambito:"MUN", norma:"OMMOV",
    tit:"Vehículo de mudanza en doble fila",
    hechos:"Estacionar en doble fila el vehículo del servicio de mudanza.",
    infr:"Art. 123.4.i OM Movilidad", sanc:"Art. 123.4.i OM Movilidad", grav:"GRAVE",
    importe:"101 a 200 €", proc:T_TRAF, prot:"MUDANZA",
    claves:"mudanza doble fila camion",
    medidas:"Retirada por doble fila (art. 130.2.a OM)." },
  { id:"MOV-123-5K", mod:"MOV", grupo:"Estacionamiento y mudanzas", ambito:"MUN", norma:"OMMOV",
    tit:"Carga y descarga desde dominio público sin autorización",
    hechos:"Realizar operaciones de carga y descarga desde el dominio público careciendo de la autorización municipal necesaria.",
    infr:"Art. 123.5.k OM Movilidad", sanc:"Art. 123.5.k OM Movilidad", grav:"MUY GRAVE",
    importe:"201 a 500 €", proc:T_TRAF, prot:"MUDANZA",
    claves:"carga descarga sin permiso grua obra" },
  { id:"MOV-123-5L", mod:"MOV", grupo:"Estacionamiento y mudanzas", ambito:"MUN", norma:"OMMOV",
    tit:"Mudanza sin la autorización exigida",
    hechos:"Realizar el servicio de mudanza sin la autorización municipal exigida.",
    infr:"Art. 123.5.l OM Movilidad", sanc:"Art. 123.5.l OM Movilidad", grav:"MUY GRAVE",
    importe:"201 a 500 €", proc:T_TRAF, prot:"MUDANZA",
    claves:"mudanza sin permiso camion muebles" },
  { id:"MOV-123-5M", mod:"MOV", grupo:"Estacionamiento y mudanzas", ambito:"MUN", norma:"OMMOV",
    tit:"Sin paso seguro para peatones, ciclistas o VMP",
    hechos:"No habilitar un paso seguro para peatones, ciclistas o VMP durante la mudanza u operación, obligándoles a desviarse sin protección.",
    infr:"Art. 123.5.m OM Movilidad", sanc:"Art. 123.5.m OM Movilidad", grav:"MUY GRAVE",
    importe:"201 a 500 €", proc:T_TRAF, prot:"MUDANZA",
    claves:"mudanza paso peatones carril bici cortado grua" },
  { id:"MOV-123-5N", mod:"MOV", grupo:"Estacionamiento y mudanzas", ambito:"MUN", norma:"OMMOV",
    tit:"Elevación de materiales de forma peligrosa",
    hechos:"Elevar materiales o enseres de forma que genera peligro para las personas usuarias de la vía.",
    infr:"Art. 123.5.n OM Movilidad", sanc:"Art. 123.5.n OM Movilidad", grav:"MUY GRAVE",
    importe:"201 a 500 €", proc:T_TRAF, prot:"MUDANZA",
    claves:"elevador montacargas grua subir muebles balcon peligro" },
  { id:"MOV-123-5O", mod:"MOV", grupo:"Estacionamiento y mudanzas", ambito:"MUN", norma:"OMMOV",
    tit:"Vehículo de mudanza o carga en parada, vado o carril bus-taxi",
    hechos:"Estacionar el vehículo de mudanza o carga en parada de transporte público, vado, carril bus-taxi o tapando señales.",
    infr:"Art. 123.5.o OM Movilidad", sanc:"Art. 123.5.o OM Movilidad", grav:"MUY GRAVE",
    importe:"201 a 500 €", proc:T_TRAF, prot:"MUDANZA",
    claves:"mudanza parada autobus vado carril bus taxi",
    medidas:"Retirada (art. 130.2 OM)." },

  // ------------------------------------------------------------------
  //  VADOS — art. 122
  // ------------------------------------------------------------------
  { id:"MOV-VAD-01", mod:"MOV", grupo:"Vados y reservas", ambito:"MUN", norma:"OMMOV",
    tit:"Cruzar zona peatonal para acceder a un inmueble sin vado",
    hechos:"Circular con vehículo por la acera o zona peatonal para acceder a un inmueble o aparcamiento sin autorización de vado.",
    infr:"Art. 122.1 OM Movilidad", sanc:"Legislación de tráfico (art. 122.1 OM)", grav:"Según LSV",
    importe:"Según LSV", proc:T_TRAF, prot:"VADO",
    claves:"acera garaje entrar coche sin vado rampa" },
  { id:"MOV-VAD-02", mod:"MOV", grupo:"Vados y reservas", ambito:"MUN", norma:"OMMOV",
    tit:"Señalización del vado ausente, excesiva o irregular",
    hechos:"Carecer de señalización del vado, o tenerla excesiva, defectuosa o irregular, horizontal o vertical.",
    infr:"Art. 122.2.a OM Movilidad", sanc:"Art. 122.2.a OM Movilidad", grav:"LEVE",
    importe:"Hasta 750 € (art. 112.2)", proc:T_LOC, prot:"VADO",
    claves:"vado placa pintura amarilla señal" },
  { id:"MOV-VAD-03", mod:"MOV", grupo:"Vados y reservas", ambito:"MUN", norma:"OMMOV",
    tit:"Hitos, rampas o elementos no autorizados en el vado",
    hechos:"Instalar en el vado hitos, rampas u otros elementos no contemplados en la autorización.",
    infr:"Art. 122.2.b OM Movilidad", sanc:"Art. 122.2.b OM Movilidad", grav:"LEVE",
    importe:"Hasta 750 € (art. 112.2)", proc:T_LOC, prot:"VADO",
    claves:"rampa bordillo hito pivote vado" },
  { id:"MOV-VAD-04", mod:"MOV", grupo:"Vados y reservas", ambito:"MUN", norma:"OMMOV",
    tit:"Placa de vado falsa o de otro inmueble",
    hechos:"Instalar placa de vado falsa o que no corresponde al inmueble.",
    infr:"Art. 122.3 OM Movilidad", sanc:"Art. 122.3 OM Movilidad", grav:"GRAVE",
    importe:"751 a 1.500 € (art. 112.2)", proc:T_LOC, prot:"VADO",
    claves:"vado falso placa falsa cochera" },
  { id:"MOV-124-1", mod:"MOV", grupo:"Vados y reservas", ambito:"MUN", norma:"OMMOV",
    tit:"Particulares que ordenan el aparcamiento o cortan calles (gorrillas)",
    hechos:"Ordenar el estacionamiento, reservar espacio o cortar la circulación sin autorización municipal expresa.",
    infr:"Art. 124.1 OM Movilidad", sanc:"Art. 124.1 OM Movilidad", grav:"GRAVE",
    importe:"Grave: hasta 1.500 € (art. 112.2). Puede rebajarse de grado (art. 124.2).",
    proc:T_LOC, prot:"GORRILLA",
    claves:"gorrilla aparcacoches pedir dinero aparcar reservar sitio cortar calle conos",
    nota:"Cuando entre en vigor la Ordenanza de Convivencia, revisar su tipo específico sobre aparcacoches." },
  { id:"MOV-SEN-01", mod:"MOV", grupo:"Vados y reservas", ambito:"MUN", norma:"OMMOV",
    tit:"Señales privadas sin autorización (menos de 1 mes)",
    hechos:"Instalar o mantener señales de uso privativo del dominio público sin autorización vigente, durante menos de un mes.",
    infr:"Art. 113.1 OM Movilidad", sanc:"Art. 113.1 OM Movilidad", grav:"LEVE",
    importe:"Hasta 750 €", proc:T_LOC, prot:"VADO",
    claves:"señal privada reservado prohibido aparcar cartel" },
  { id:"MOV-SEN-02", mod:"MOV", grupo:"Vados y reservas", ambito:"MUN", norma:"OMMOV",
    tit:"Señales privadas sin autorización (más de 1 mes)",
    hechos:"Instalar o mantener señales de uso privativo del dominio público sin autorización vigente, durante más de un mes.",
    infr:"Art. 114.1 OM Movilidad", sanc:"Art. 114.1 OM Movilidad", grav:"GRAVE",
    importe:"751 a 1.500 €", proc:T_LOC, prot:"VADO",
    claves:"señal privada reservado cartel",
    nota:"Muy grave (1.501 a 3.000 €) si afecta gravemente a la seguridad o a servicios públicos (art. 115.1)." },
  { id:"MOV-SEN-03", mod:"MOV", grupo:"Vados y reservas", ambito:"MUN", norma:"OMMOV",
    tit:"Señalización que simula una reserva de aparcamiento",
    hechos:"Señalizar espacios sin autorización induciendo a creer que existe una reserva de estacionamiento.",
    infr:"Art. 114.2 OM Movilidad", sanc:"Art. 114.2 OM Movilidad", grav:"GRAVE",
    importe:"751 a 1.500 €", proc:T_LOC, prot:"VADO",
    claves:"reservado falso pintura cono señal aparcamiento" },
  { id:"MOV-113-2", mod:"MOV", grupo:"Vados y reservas", ambito:"MUN", norma:"OMMOV",
    tit:"Vehículo más de 72 h en el mismo sitio para venderlo o alquilarlo",
    hechos:"Mantener estacionado un vehículo más de 72 horas en el mismo lugar con fines de venta, alquiler, negocio o publicidad, impidiendo el uso libre del estacionamiento.",
    infr:"Art. 113.2 OM Movilidad", sanc:"Art. 113.2 OM Movilidad", grav:"LEVE",
    importe:"Hasta 750 €", proc:T_LOC, prot:"ESTAC",
    claves:"se vende cartel venta coche 72 horas alquiler",
    medidas:"Inmovilización (art. 126 OM)." },
  { id:"MOV-REC-01", mod:"MOV", grupo:"Vados y reservas", ambito:"MUN", norma:"OMMOV",
    tit:"Daños en punto de recarga eléctrica",
    hechos:"Deteriorar una estación de recarga de vehículos eléctricos dificultando su uso (grave) o impidiéndolo (muy grave).",
    infr:"Arts. 114.3 y 115.2 OM Movilidad", sanc:"Art. 114.3 / 115.2 OM Movilidad", grav:"GRAVE / MUY GRAVE",
    importe:"751 a 1.500 € (dificulta) · 1.501 a 3.000 € (impide)", proc:T_LOC, prot:"DANOS",
    claves:"cargador electrico recarga roto vandalismo" },
  { id:"MOV-113-3", mod:"MOV", grupo:"Vados y reservas", ambito:"MUN", norma:"OMMOV",
    tit:"VMP o ciclos turísticos sin autorización municipal",
    hechos:"Ejercer actividad turística o de ocio con VMP o ciclos de varias ruedas sin autorización municipal.",
    infr:"Arts. 48 y 113.3 OM Movilidad", sanc:"Art. 113.3 OM Movilidad", grav:"LEVE",
    importe:"Hasta 750 €", proc:T_LOC, prot:"VMP",
    claves:"turistas grupo tour segway bicitaxi alquiler ruta" },

  // ------------------------------------------------------------------
  //  ACCESOS RESTRINGIDOS Y CAMIONES — arts. 120-121
  // ------------------------------------------------------------------
  { id:"MOV-APR-01", mod:"MOV", grupo:"Accesos restringidos y camiones", ambito:"MUN", norma:"OMMOV",
    tit:"Acceso sin autorización a zona restringida o APR",
    hechos:"Circular sin autorización por zona de tránsito restringido o área de prioridad residencial, o incumpliendo las condiciones de la autorización.",
    infr:"Art. 120 OM Movilidad", sanc:"Legislación de tráfico (art. 120.1 OM)", grav:"Según LSV",
    importe:"Según LSV", proc:T_TRAF, prot:"ACCESO",
    claves:"zona restringida apr ciutat vella camara acceso residentes" },
  { id:"MOV-CAM-01", mod:"MOV", grupo:"Accesos restringidos y camiones", ambito:"MUN", norma:"OMMOV",
    tit:"Camión de más de 12 t en la zona prohibida",
    hechos:"Circular con camión de más de 12 toneladas dentro del ámbito del Anexo II en horario prohibido, o de noche sin origen ni destino en la zona.",
    infr:"Arts. 61 y 121 OM Movilidad", sanc:"Legislación de tráfico (art. 121.1 OM)", grav:"Según LSV",
    importe:"Según LSV", proc:T_TRAF, prot:"ACCESO",
    claves:"camion pesado trailer 12 toneladas centro",
    nota:"De 7 a 22 h, prohibido en el ámbito del Anexo II. De 22 a 7 h, solo con origen o destino en la zona (con albarán)." },

];

// ---------------------------------------------------------------------
//  PROTOCOLOS (pasos de actuación, orientativos)
// ---------------------------------------------------------------------
const PROTOCOLOS = {
  PEATON: [
    "Advertir al peatón del riesgo y de la norma infringida.",
    "Identificar a la persona (DNI, NIE o pasaporte).",
    "Si hay peligro para terceros, calificar como grave (art. 116.1)."
  ],
  BICI: [
    "Detener con seguridad, fuera del carril bici o de la calzada.",
    "Identificar al conductor. Si es menor, datos de padres o tutores.",
    "Comprobar estado de la bici o vehículo: luces, timbre, frenos.",
    "Elegir norma: ordenanza (art. 117/118) o estatal (RGC/LSV) para el mismo hecho, sin duplicar.",
    "Si hay riesgo grave, valorar inmovilización (art. 125-126 OM)."
  ],
  BICI_EST: [
    "Fotografiar la bici y su ubicación.",
    "Si lleva más de 72 h o está abandonada, aviso y posible retirada (art. 37 OM).",
    "Dejar aviso en la bici si se retira."
  ],
  VMP: [
    "Detener con seguridad y apagar el VMP.",
    "Identificar al conductor. Si es menor, datos de padres o tutores.",
    "Tipo de VMP (A o B) y si supera el Anexo I (velocidad, masa, dimensiones).",
    "Certificado DGT y etiqueta del Registro de VMP.",
    "Seguro obligatorio (Ley 5/2025).",
    "Casco, chaleco de noche, luces, timbre y freno.",
    "Medidas: inmovilización (art. 126 OM) o retirada (art. 130.2.v OM) si procede."
  ],
  MENOR: [
    "Detener con seguridad y retener el vehículo si no puede continuar.",
    "Identificar al menor y contactar con padres o tutores.",
    "Hacer constar los datos de los responsables (responden solidariamente).",
    "No dejar al menor en situación de desamparo: esperar a un adulto responsable."
  ],
  ALCOHOL: [
    "Requerir la prueba de detección (etilómetro o saliva).",
    "Informar del derecho a contraste y de las consecuencias de la negativa.",
    "Si es positiva o hay negativa: inmovilizar el vehículo (art. 126 OM).",
    "Si hay accidente o síntomas evidentes, valorar el posible delito."
  ],
  ORA: [
    "Comprobar ticket, pago telemático, distintivo de residente o tarjeta PMR.",
    "Exceso de tiempo: recordar la anulación con ticket de 4 € en 1 hora (azul) o 24 h (residentes en naranja o verde).",
    "Sin título válido: inmovilización o retirada si procede (arts. 126 y 130.2.b)."
  ],
  ESTAC: [
    "Fotografiar el vehículo, su situación y la señalización.",
    "Anotar matrícula, marca, modelo y color.",
    "Comprobar si hay supuesto de retirada (art. 130.2 OM)."
  ],
  MUDANZA: [
    "Pedir la autorización de mudanza o de ocupación.",
    "Comprobar placas de prohibición colocadas con 48 h de antelación.",
    "Comprobar el paso seguro para peatones, ciclistas y VMP.",
    "Si hay peligro, ordenar la paralización de la operación."
  ],
  VADO: [
    "Fotografiar placa, señalización y elementos instalados.",
    "Comprobar en el sistema la autorización de vado del inmueble.",
    "Identificar al titular de la autorización o del inmueble."
  ],
  GORRILLA: [
    "Identificar a la persona.",
    "Anotar si pide dinero, reserva plazas o corta la circulación.",
    "Comprobar posible reincidencia (art. 114.5: dos leves firmes en un año)."
  ],
  DANOS: [
    "Fotografiar los daños.",
    "Identificar al autor y a testigos.",
    "Comunicar a la empresa o servicio responsable de la instalación."
  ],
  ACCESO: [
    "Comprobar la autorización de acceso o de carga.",
    "Pedir albarán o carta de porte (camiones de noche).",
    "Anotar matrícula, hora y punto de acceso."
  ]
};

// ---------------------------------------------------------------------
//  CHULETA DE HORARIOS (solo datos comprobados)
// ---------------------------------------------------------------------
const HORARIOS = [
  { tema:"Carga y descarga", items:[
    ["Reservas de carga y descarga", "8:00 a 20:00, salvo otra señalización (art. 67.3 OM Movilidad)."],
    ["Calles peatonales", "Lunes a sábado no festivos, 8:00 a 11:00, salvo otra señalización (art. 67.4)."],
    ["Tiempo máximo", "30 minutos en reservas y calles peatonales, salvo otra señalización (art. 67.5)."],
    ["Turismos de comercios", "Pueden usar reservas comerciales un máximo de 10 minutos (art. 69)."]
  ]},
  { tema:"Camiones de más de 12 t", items:[
    ["Prohibición diurna", "7:00 a 22:00 dentro del ámbito del Anexo II, incluidas las vías que lo delimitan (art. 61.1)."],
    ["De noche", "22:00 a 7:00: solo con origen o destino en la zona, con albarán o carta de porte (art. 61.3)."],
    ["Obras", "Camiones al servicio de obras: 9:30 a 17:00 sin autorización (art. 62.2)."],
    ["Estacionar", "Prohibido en todo momento dentro de la zona (art. 64)."]
  ]},
  { tema:"Estacionamiento", items:[
    ["Parada", "Menos de 2 minutos con el conductor presente (art. 72)."],
    ["Bici amarrada a mobiliario", "Máximo 72 h y solo si no hay aparcabicis a menos de 50 m (art. 36)."],
    ["Vehículo en venta o alquiler", "Infracción si pasa más de 72 h en el mismo sitio (art. 113.2)."],
    ["Zona azul: pago inmediato", "Ticket de 4 € dentro de la hora siguiente al fin del tiempo (art. 119.4)."],
    ["Residentes en naranja o verde", "Pago inmediato dentro de las 24 h (art. 119.5)."],
    ["Mudanzas y obras", "Placas de prohibición con 48 h de antelación (art. 123.4.h)."]
  ]},
  { tema:"Fechas de entrada en vigor", items:[
    ["VMP: casco, chaleco y 15 años (RGC)", "Desde el 01/10/2026."],
    ["VMP: luces siempre encendidas (RGC)", "Desde el 01/10/2027."],
    ["VMP sin certificado DGT", "No pueden circular desde el 22/01/2027."],
    ["Seguro obligatorio VMP", "Exigible con el Registro de VMP de la DGT, operativo desde enero de 2026."]
  ]}
];

// ---------------------------------------------------------------------
//  GLOSARIO
// ---------------------------------------------------------------------
const GLOSARIO = [
  ["VMP", "Vehículo de movilidad personal: dispositivo motorizado ligero de una plaza para desplazamientos urbanos (patinetes eléctricos y autoequilibrados). No es vehículo a motor a efectos de la ordenanza."],
  ["VMP tipo A", "Autoequilibrados y patinetes eléctricos ligeros. Freno obligatorio; timbre y casco recomendados por la ordenanza. Pueden circular por calle peatonal a paso de peatón (máx. 10 km/h)."],
  ["VMP tipo B", "Patinetes eléctricos de mayor tamaño. Timbre, freno, luces, catadióptricos y casco obligatorios. No pueden circular por calles peatonales."],
  ["Vehículo personal ligero (VPL)", "Categoría de la Ley 5/2025 para VMP que no son vehículo a motor. Los VMP de más de 25 kg y más de 14 km/h cuentan como vehículo a motor a efectos del seguro."],
  ["Ciclo de pedaleo asistido", "Bicicleta con motor auxiliar de hasta 250 W que deja de asistir a 25 km/h o al dejar de pedalear."],
  ["Ciclocalle", "Calle limitada a 30 km/h donde la bicicleta tiene prioridad sobre el resto de vehículos."],
  ["Calle de un carril por sentido", "Límite general de 30 km/h en València salvo señalización (art. 13 OM)."],
  ["Calle peatonal", "Bicis y VMP tipo A a un máximo de 10 km/h y respetando 1,2 m junto a fachadas. VMP tipo B, prohibidos."],
  ["APR / ZTR", "Área de prioridad residencial / zona de tránsito restringido: acceso solo con autorización. Su incumplimiento se sanciona por la legislación de tráfico."],
  ["Parada / estacionamiento", "Parada: menos de 2 minutos con el conductor presente. Estacionamiento: más de 2 minutos o sin el conductor."],
  ["Reincidencia (OM Movilidad)", "Dos infracciones leves firmes en un año = grave (art. 114.5). Dos graves firmes en un año = muy grave (art. 115.4)."],
  ["Precepto infringido / sancionador", "Infringido: la norma de conducta que se incumple. Sancionador: el artículo que tipifica la infracción y fija su sanción."],
  ["Inmovilización", "Medida provisional, no sanción, que impide seguir circulando. Supuestos del art. 126 OM (alcohol, sin seguro, sin casco, sin luces, exceso de ocupantes, etc.)."],
  ["Retirada", "Traslado del vehículo al depósito. Supuestos del art. 130.2 OM (doble fila, reservas, paradas de bus, obstáculos, etc.)."],
  ["Certificado VMP", "Documento de la DGT que acredita que el modelo cumple el Manual de características. Obligatorio para circular desde el 22/01/2027."],
  ["Ámbito de la norma", "Municipal (ordenanzas de València), autonómica (leyes de la Comunitat Valenciana) o estatal (leyes y reglamentos del Estado)."]
];

// =====================================================================
//  MÓDULO TRÁFICO: se construye a partir del codificado oficial de la DGT (dgt.js)
// =====================================================================
(function () {
  if (typeof DGT_ROWS === "undefined") return;
  const NORMA = { CIR:["RGC","RGC"], VEH:["RGV","RGV"], CON:["RGCond","RGCOND"], LSV:["LSV","LSV"], SOA:["RDL 8/2004","LRCSCVM"], SDA:["Ley 5/2025","LRCSCVM"] };
  const CLAVES = {
    "SEMÁFOROS":"semaforo rojo ambar saltarse", "CINTURON - SIST. R.":"cinturon sin cinturon silla niño sri retencion",
    "CASCO PROTECTOR":"casco moto sin casco", "USO DE DISPOSITIVOS":"movil telefono auriculares cascos whatsapp pantalla",
    "ALCOHOL":"borracho alcoholemia bebido soplar alcohol", "DROGAS":"drogas porro positivo saliva",
    "VELOCIDAD":"velocidad rapido exceso radar", "ESTACIONAMIENTO":"aparcado aparcar mal estacionado coche",
    "PARADA":"parado parar coche", "STOP":"stop", "CEDA EL PASO":"ceda paso preferencia",
    "PEATONES - ZONA PEATONAL":"peaton", "DOCUMENTACIÓN":"papeles documentacion permiso circulacion",
    "CARENCIA PERMISO CONDUCIR":"carnet sin carnet permiso conducir", "PERMISO INVALIDO":"carnet permiso retirado suspendido",
    "SEGURO":"seguro sin seguro", "ADELANTAMIENTO":"adelantar", "SENTIDO CONTRARIO":"contradireccion direccion prohibida sentido contrario",
    "MARCAS VIALES":"linea continua", "CAMBIO DE SENTIDO":"cambio sentido media vuelta", "ALUMBRADO":"luces faros",
    "V.M.P.":"patinete vmp", "VEHÍCULOS PRIORITARIOS":"ambulancia policia bomberos sirena",
    "CHALECO REFLECTANTE":"chaleco", "CARGA Y DESCARGA":"carga descarga furgoneta", "MARCHA ATRÁS":"marcha atras",
    "EMISIONES":"humo ruido escape", "ITV":"itv inspeccion", "UTILIZACIÓN CARRILES":"carril bus bici"
  };
  const miles = n => n ? Number(n).toLocaleString("es-ES") : "";
  const frase = t => {
    let s = t.toLowerCase();
    s = s.charAt(0).toUpperCase() + s.slice(1);
    s = s.replace(/\b(vmp|itv|sri|vao|adr|dgt|lsv|rgc|abs|gps|mma)\b/g, m => m.toUpperCase())
         .replace(/\b([srptv])-(\d+)/g, (m, a, b) => a.toUpperCase() + "-" + b)
         .replace(/\bbus-vao\b/g, "BUS-VAO");
    return s;
  };
  const grupoDe = m => { const s = m.toLowerCase(); return s.charAt(0).toUpperCase() + s.slice(1); };
  const GRAV = { "Leve":"LEVE", "Grave":"GRAVE", "Muy grave":"MUY GRAVE" };
  for (const r of DGT_ROWS) {
    const [norma, art, apt, inc, opc, grav, cArt, cApt, cInc, hecho, obs, multa, red, ptos, resp, com, materia, abrev] = r;
    const nm = NORMA[norma] || [norma, "ARCI"];
    const ref = norma === "SDA" ? `Disp. adic. 1.ª Ley 5/2025, ap. ${apt}` :
      `Art. ${art}${apt ? "." + apt : ""}${inc ? "." + inc : ""} ${nm[0]}`;
    const sanc = cArt ? `Art. ${cArt}${cApt ? "." + cApt : ""}${cInc ? "." + cInc : ""} ${["SOA","SDA"].includes(norma) ? "RDL 8/2004" : "LSV"}` : "—";
    let importe = multa ? `${miles(multa)} €` : "Según el exceso de velocidad (tabla del Anexo IV de la LSV)";
    if (multa) importe += abrev === "Sí" && red ? ` (${miles(red)} € con pronto pago)` : abrev === "No" ? " (sin reducción por pronto pago)" : "";
    const notas = [obs && `Observaciones del codificado: ${obs}`, com && `Comentario DGT: ${com}`].filter(Boolean).join("\n");
    INFRACCIONES.push({
      id: `DGT-${norma}-${art || "DA"}-${apt}${inc ? "-" + inc : ""}-${opc}`,
      mod: "TRA", grupo: grupoDe(materia), ambito: "EST", norma: nm[1], fuente: "ARCI",
      tit: frase(hecho), hechos: hecho,
      infr: `${ref} · opc. ${opc}`, sanc, grav: GRAV[grav] || grav.toUpperCase(),
      importe, puntos: Number(ptos) || 0, resp, proc: "Legislación de tráfico (RDL 6/2015).",
      prot: "", claves: (CLAVES[materia] || "") + " " + materia.toLowerCase(),
      nota: notas
    });
  }
})();
