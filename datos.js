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
  LOPSC: {
    nombre: "Ley Orgánica 4/2015 de protección de la seguridad ciudadana",
    ambito: "EST",
    detalle: "Vigente sin reformas desde 2021 (texto consolidado: última actualización 23/02/2021, tras las SSTC 172/2020 y 13/2021). Multas: leves 100-600 €, graves 601-30.000 €, muy graves 30.001-600.000 € (art. 39). Pronto pago: 50 % en 15 días, salvo muy graves (art. 54).",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2015-3442"
  },
  OMACU: {
    nombre: "Ordenanza municipal de protección contra la contaminación acústica de València",
    ambito: "MUN",
    detalle: "Aprobada 28/02/2023 (BOP 16/05/2023). Modificada en 2025 (art. 42, actuaciones musicales en Fallas, y art. 44, fan zones). Las infracciones se sancionan según la Ley 7/2002 GV y la Ley 37/2003 del Ruido.",
    url: "https://sede.valencia.es/sede/ordenanzas/detalle/MTI4.AvOvTok?lang=1"
  },
  LCA7: {
    nombre: "Ley 7/2002 de protección contra la contaminación acústica (Generalitat Valenciana)",
    ambito: "AUT",
    detalle: "Tipifica las infracciones (art. 55) y fija las cuantías (art. 58): leves 60-600 €, graves 601-6.000 €, muy graves 6.001-60.000 €.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-613"
  },
  LRUIDO: {
    nombre: "Ley 37/2003 del Ruido (estatal)",
    ambito: "EST",
    detalle: "Norma básica estatal a la que también remite la ordenanza (art. 28, infracciones).",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-20976"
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
  LEY:   "Texto literal del artículo de la ley (BOE, texto consolidado)",
  PROPIA:"Redacción propia en estilo codificado: no figura en los codificados consultados",
  ARCI:  "Relación codificada de infracciones de la DGT (fichero ARCI oficial)"
};

const MODULOS = {
  MOV: { nombre: "Movilidad (Ordenanza)", listo: true },
  TRA: { nombre: "Tráfico (codificado DGT)", listo: true },
  ACU: { nombre: "Contaminación acústica", listo: true },
  SEC: { nombre: "Seguridad ciudadana (LO 4/2015)", listo: true },
  CON: { nombre: "Convivencia", listo: false },
  LIM: { nombre: "Limpieza y residuos", listo: false },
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

// =====================================================================
//  MÓDULO CONTAMINACIÓN ACÚSTICA
//  OM de protección contra la contaminación acústica (BOP 16/05/2023) y Ley 7/2002 GV.
//  Cuantías: art. 58 Ley 7/2002 (leves 60-600 €, graves 601-6.000 €, muy graves 6.001-60.000 €).
// =====================================================================
(function () {
  const L = "60 a 600 € (art. 58 Ley 7/2002)";
  const G = "601 a 6.000 € (art. 58 Ley 7/2002)";
  const MG = "6.001 a 60.000 € (art. 58 Ley 7/2002) y posible retirada definitiva de licencias";
  const P = "Ley 7/2002 GV y Ley 39/2015. Graduación del art. 74 OM: la nocturnidad es agravante.";
  const base = { mod:"ACU", ambito:"MUN", norma:"OMACU", proc:P };
  const add = o => INFRACCIONES.push(Object.assign({}, base, o));

  // ---------- Vehículos ----------
  add({ id:"ACU-71G", grupo:"Vehículos", tit:"Vehículo con silenciador inadecuado o deteriorado",
    hechos:"Circular con el vehículo reseñado con el silenciador inadecuado o deteriorado.",
    infr:"Art. 37.1 OM Contaminación Acústica", sanc:"Art. 71 g) OM · art. 55 Ley 7/2002", grav:"LEVE", importe:L, prot:"RUIDO_VEH",
    claves:"moto tubo escape ruido silenciador roto coche",
    medidas:"Denuncia e inmovilización del vehículo por silenciador deficiente (art. 38.2 OM).",
    nota:"Si la manipulación es deliberada o lleva escape libre, es grave: art. 72 j)." });
  add({ id:"ACU-72J", grupo:"Vehículos", tit:"Escape libre o silenciador manipulado",
    hechos:"Circular con el vehículo reseñado con el silenciador manipulado deliberadamente superando el nivel sonoro permitido, o con escape libre.",
    infr:"Art. 37.2 a) OM Contaminación Acústica", sanc:"Art. 72 j) OM · art. 55 Ley 7/2002", grav:"GRAVE", importe:G, prot:"RUIDO_VEH",
    claves:"moto escape libre trucado tubo petardeo ruido",
    medidas:"Inmovilización del vehículo (art. 38 OM). Si supera el límite en más de 6 dBA, inmovilización (art. 38.5)." });
  add({ id:"ACU-71H1", grupo:"Vehículos", tit:"Aceleraciones injustificadas que generan ruido",
    hechos:"Conducir el vehículo reseñado generando ruidos innecesarios mediante aceleraciones injustificadas en el casco urbano.",
    infr:"Art. 37.2 b) OM Contaminación Acústica", sanc:"Art. 71 h) OM", grav:"LEVE", importe:L, prot:"RUIDO_VEH",
    claves:"acelerones acelerar moto coche ruido quemar rueda" });
  add({ id:"ACU-71H2", grupo:"Vehículos", tit:"Uso injustificado del claxon",
    hechos:"Utilizar injustificadamente la bocina u otras señales acústicas del vehículo en el casco urbano.",
    infr:"Art. 37.2 c) OM Contaminación Acústica", sanc:"Art. 71 h) OM", grav:"LEVE", importe:L, prot:"RUIDO_VEH",
    claves:"claxon bocina pitar pitidos coche" });
  add({ id:"ACU-71I", grupo:"Vehículos", tit:"Vehículo parado con el motor en marcha de noche",
    hechos:"Mantener el vehículo reseñado parado con el motor en marcha durante más de dos minutos entre las 22:00 y las 08:00 horas, sin tratarse de una salida inmediata.",
    infr:"Art. 37.2 d) OM Contaminación Acústica", sanc:"Art. 71 i) OM", grav:"LEVE", importe:L, prot:"RUIDO_VEH",
    claves:"motor encendido parado noche ralenti furgoneta camion" });
  add({ id:"ACU-71J", grupo:"Vehículos", tit:"Música en vehículo estacionado con puertas o ventanillas abiertas",
    hechos:"Utilizar el equipo de música del vehículo reseñado, estacionado en la vía pública, con las puertas o ventanillas abiertas.",
    infr:"Art. 41.2 OM Contaminación Acústica", sanc:"Art. 71 j) OM", grav:"LEVE", importe:L, prot:"RUIDO",
    claves:"musica coche aparcado altavoz puertas abiertas botellon" });
  add({ id:"ACU-71F1", grupo:"Vehículos", tit:"Alarma de vehículo con funcionamiento anormal",
    hechos:"Mantener el vehículo reseñado con el sistema de alarma con funcionamiento anormal o sin el debido mantenimiento.",
    infr:"Arts. 24 y 39 OM Contaminación Acústica", sanc:"Art. 71 f) OM", grav:"LEVE", importe:L, prot:"RUIDO_VEH",
    claves:"alarma coche sonando pitando",
    medidas:"Si la alarma sigue sonando más de 5 minutos tras constatarlo los agentes, puede retirarse el vehículo a costa del titular (art. 39 OM)." });

  // ---------- Vía pública ----------
  add({ id:"ACU-71B", grupo:"Vía pública", tit:"Música, altavoces o instrumentos en la vía pública sin autorización",
    hechos:"Utilizar en la vía pública, sin la preceptiva autorización, aparatos reproductores de voz, amplificadores, radios, televisores, instrumentos musicales o actuaciones vocales.",
    infr:"Art. 41.2 OM Contaminación Acústica", sanc:"Art. 71 b) OM", grav:"LEVE", importe:L, prot:"RUIDO",
    claves:"musica altavoz bafle radio guitarra cantar calle botellon" });
  add({ id:"ACU-71M2", grupo:"Vía pública", tit:"Gritos y voces en la vía pública",
    hechos:"Gritar, vociferar o producir ruidos en la vía pública que superan los límites tolerables de la convivencia, en horario nocturno.",
    infr:"Art. 41.1 OM Contaminación Acústica", sanc:"Art. 71 m) OM", grav:"LEVE", importe:L, prot:"RUIDO",
    claves:"gritos voces jaleo gente calle noche borrachos botellon",
    nota:"Horario especialmente protegido: domingo a viernes de 22:00 a 08:00; sábados y vísperas de festivo de 22:00 a 09:30." });
  add({ id:"ACU-71C", grupo:"Vía pública", tit:"Pirotecnia fuera de horas, lugares o actos autorizados",
    hechos:"Disparar productos pirotécnicos fuera de las horas, lugares o actos autorizados.",
    infr:"Art. 41.3 OM Contaminación Acústica", sanc:"Art. 71 c) OM", grav:"LEVE", importe:L, prot:"RUIDO",
    claves:"petardos cohetes pirotecnia tracas fuegos",
    nota:"Quedan fuera las amparadas por el Decreto 19/2011. En Fallas rige lo que fije el Bando." });
  add({ id:"ACU-71E", grupo:"Vía pública", tit:"Megafonía o avisos sonoros publicitarios sin autorización",
    hechos:"Utilizar dispositivos sonoros con fines de propaganda, publicidad o reclamo en espacios públicos sin autorización.",
    infr:"Art. 40 OM Contaminación Acústica", sanc:"Art. 71 e) OM", grav:"LEVE", importe:L, prot:"RUIDO",
    claves:"megafonia altavoz furgoneta publicidad chatarrero anuncio" });
  add({ id:"ACU-72I", grupo:"Vía pública", tit:"Actuación musical sin autorización",
    hechos:"Realizar una actuación musical u otro acto con sonoridad sin la correspondiente autorización.",
    infr:"Art. 42 OM Contaminación Acústica", sanc:"Art. 72 i) OM", grav:"GRAVE", importe:G, prot:"RUIDO",
    claves:"concierto verbena dj musica en directo fiesta calle escenario" });
  add({ id:"ACU-OBR", grupo:"Vía pública", tit:"Obras o trabajos en la vía pública fuera de horario",
    hechos:"Realizar obras o trabajos en la vía pública fuera del horario permitido sin autorización.",
    infr:"Art. 31.1 OM Contaminación Acústica", sanc:"Art. 71 n) OM", grav:"LEVE", importe:L, prot:"RUIDO",
    claves:"obras martillo radial noche domingo calle trabajos",
    nota:"Horario: lunes a sábado de 08:00 a 22:00; domingos y festivos de 09:30 a 22:00. Las excepciones las autoriza el servicio municipal (art. 31.3)." });
  add({ id:"ACU-MAQ", grupo:"Vía pública", tit:"Maquinaria de obra de más de 90 dBA sin autorización",
    hechos:"Utilizar maquinaria de obra que supera los 90 dBA (LAmax medido a 5 m del perímetro) sin la autorización excepcional.",
    infr:"Art. 32 OM Contaminación Acústica", sanc:"Art. 71 n) OM", grav:"LEVE", importe:L, prot:"RUIDO",
    claves:"maquinaria obra compresor martillo neumatico",
    nota:"Con autorización previa, solo de 10:00 a 18:00 (art. 32.2)." });
  add({ id:"ACU-CYD", grupo:"Vía pública", tit:"Carga y descarga ruidosa fuera de horario",
    hechos:"Realizar operaciones de carga y descarga fuera del horario permitido produciendo molestias por ruido.",
    infr:"Art. 31.2 y 31.6 OM Contaminación Acústica", sanc:"Art. 71 n) OM", grav:"LEVE", importe:L, prot:"RUIDO",
    claves:"carga descarga camion noche ruido persianas",
    nota:"Se rige por el horario de trabajos del art. 31.1. En calles peatonales, lunes a sábado no festivos de 08:00 a 11:00." });

  // ---------- Viviendas ----------
  add({ id:"ACU-71M1", grupo:"Viviendas", tit:"Ruidos vecinales no tolerables (gritos, música, TV)",
    hechos:"Producir en el interior de la vivienda ruidos que superan los límites tolerables de la convivencia vecinal (gritos, música, televisión o aparatos a volumen excesivo).",
    infr:"Art. 29 OM Contaminación Acústica", sanc:"Art. 71 m) OM", grav:"LEVE", importe:L, prot:"VECINAL",
    claves:"vecino fiesta musica alta tele gritos piso casa noche",
    nota:"Especialmente graves entre las 22:00 y las 08:00 (art. 29.3). La primera actuación ante denuncias por instrumentos es la mediación policial (art. 29.4)." });
  add({ id:"ACU-71D", grupo:"Viviendas", tit:"Trabajos domésticos ruidosos en horario nocturno",
    hechos:"Realizar en horario nocturno trabajos, reparaciones, traslado de muebles u otras actividades domésticas que producen ruidos o vibraciones molestas.",
    infr:"Art. 30 OM Contaminación Acústica", sanc:"Art. 71 d) OM", grav:"LEVE", importe:L, prot:"VECINAL",
    claves:"taladro obras casa muebles arrastrar martillo noche vecino",
    nota:"Prohibido de domingo a jueves de 22:00 a 08:00, y viernes, sábados y vísperas de festivo de 22:00 a 09:30, salvo urgencia justificada." });
  add({ id:"ACU-ANI", grupo:"Viviendas", tit:"Animales que molestan a los vecinos por sus ruidos",
    hechos:"Mantener animales en la vivienda o sus dependencias sin adoptar las medidas necesarias para evitar molestias al vecindario por sus ruidos.",
    infr:"Art. 29.2 d) OM Contaminación Acústica", sanc:"Art. 71 m) OM", grav:"LEVE", importe:L, prot:"VECINAL",
    claves:"perro ladra ladridos terraza gallo animales vecino" });
  add({ id:"ACU-71F2", grupo:"Viviendas", tit:"Alarma de inmueble con funcionamiento anormal",
    hechos:"Mantener el sistema de alarma del inmueble con funcionamiento anormal o sin el debido mantenimiento, sonando más tiempo del permitido.",
    infr:"Arts. 24 y 25.3 OM Contaminación Acústica", sanc:"Art. 71 f) OM", grav:"LEVE", importe:L, prot:"RUIDO",
    claves:"alarma casa local comercio sonando",
    medidas:"Las fuerzas de seguridad pueden interrumpir la emisión de alarmas con funcionamiento anormal (art. 26.2).",
    nota:"Duración máxima 10 minutos. Pruebas solo de 10:00 a 18:00 y de 5 minutos (art. 27)." });
  add({ id:"ACU-72G", grupo:"Viviendas", tit:"Aire acondicionado instalado en patio de luces",
    hechos:"Ubicar máquinas condensadoras o refrigeradoras contraviniendo la ordenanza (en patio interior de luces o ventilación).",
    infr:"Art. 23 OM Contaminación Acústica", sanc:"Art. 72 g) OM", grav:"GRAVE", importe:G, prot:"VECINAL",
    claves:"aire acondicionado maquina condensadora patio luces vecino" });

  // ---------- Locales y actividades ----------
  add({ id:"ACU-72H", grupo:"Locales y actividades", tit:"Manipular el limitador o emitir sonido no autorizado",
    hechos:"Incumplir las condiciones de emisión sonora del título habilitante, manipulando el limitador-registrador o potenciómetro o utilizando equipos de reproducción sonora no amparados.",
    infr:"Art. 72 h) OM Contaminación Acústica", sanc:"Art. 72 h) OM", grav:"GRAVE", importe:G, prot:"RUIDO",
    claves:"bar pub discoteca limitador musica alta local" });
  add({ id:"ACU-72A", grupo:"Locales y actividades", tit:"Incumplir las condiciones acústicas de la licencia",
    hechos:"Incumplir las condiciones acústicas establecidas en el título habilitante de la actividad.",
    infr:"Art. 72 a) OM Contaminación Acústica", sanc:"Art. 72 a) OM", grav:"GRAVE", importe:G, prot:"RUIDO",
    claves:"bar local licencia puertas abiertas ventanas musica" });
  add({ id:"ACU-72D", grupo:"Locales y actividades", tit:"No adoptar las medidas correctoras requeridas",
    hechos:"No adoptar las medidas correctoras, cautelares o definitivas, requeridas por el Ayuntamiento por incumplimiento de los límites de la ordenanza.",
    infr:"Art. 72 d) OM Contaminación Acústica", sanc:"Art. 72 d) OM", grav:"GRAVE", importe:G, prot:"RUIDO",
    claves:"requerimiento medidas correctoras local" });
  add({ id:"ACU-71K", grupo:"Locales y actividades", tit:"Sin auditoría acústica quinquenal",
    hechos:"Incumplir la obligación de disponer de la auditoría acústica preceptiva cada 5 años.",
    infr:"Art. 71 k) OM Contaminación Acústica", sanc:"Art. 71 k) OM", grav:"LEVE", importe:L, prot:"RUIDO",
    claves:"auditoria acustica local actividad" });
  add({ id:"ACU-71A", grupo:"Locales y actividades", tit:"No comunicar en plazo los datos requeridos",
    hechos:"No comunicar al Ayuntamiento, dentro del plazo establecido, los datos requeridos.",
    infr:"Art. 71 a) OM Contaminación Acústica", sanc:"Art. 71 a) OM", grav:"LEVE", importe:L, prot:"RUIDO",
    claves:"datos requerimiento comunicar" });
  add({ id:"ACU-72B", grupo:"Locales y actividades", tit:"Ocultar o alterar datos de contaminación acústica",
    hechos:"Ocultar o alterar maliciosamente datos relativos a la contaminación acústica, o los de certificados de verificación de ensayos acústicos.",
    infr:"Art. 72 b) y f) OM Contaminación Acústica", sanc:"Art. 72 b) / f) OM", grav:"GRAVE", importe:G, prot:"RUIDO",
    claves:"falsear datos certificado ensayo" });
  add({ id:"ACU-72C", grupo:"Locales y actividades", tit:"Obstruir la inspección o el control",
    hechos:"Impedir, retrasar u obstruir la actividad inspectora o de control de la Administración.",
    infr:"Art. 72 c) OM · art. 55 Ley 7/2002", sanc:"Art. 72 c) OM", grav:"GRAVE", importe:G, prot:"RUIDO",
    claves:"no dejar entrar inspeccion medir obstruir policia" });

  // ---------- Superación de niveles (Ley 7/2002, autonómica) ----------
  const N = { ambito:"AUT", norma:"LCA7", grupo:"Superación de niveles" };
  add(Object.assign({}, N, { id:"ACU-L55-L", tit:"Superar los límites sonoros en menos de 6 dBA",
    hechos:"Superar los límites sonoros establecidos en menos de 6 dB(A).",
    infr:"Art. 55 Ley 7/2002 GV · art. 71 l) OM", sanc:"Art. 55 Ley 7/2002 (leve)", grav:"LEVE", importe:L, prot:"MEDICION",
    claves:"medicion sonometro decibelios nivel superar limite" }));
  add(Object.assign({}, N, { id:"ACU-L55-G", tit:"Superar los límites sonoros entre 6 y 15 dBA",
    hechos:"Superar los límites sonoros establecidos entre 6 y 15 dB(A).",
    infr:"Art. 55 Ley 7/2002 GV · art. 72 e) OM", sanc:"Art. 55 Ley 7/2002 (grave)", grav:"GRAVE", importe:G, prot:"MEDICION",
    claves:"medicion sonometro decibelios nivel superar limite" }));
  add(Object.assign({}, N, { id:"ACU-L55-GV", tit:"Vehículo a motor que supera en más de 6 dBA el nivel permitido",
    hechos:"Superar el vehículo a motor reseñado en más de 6 dB(A) los niveles sonoros permitidos.",
    infr:"Art. 55 Ley 7/2002 GV · Anexo V OM", sanc:"Art. 55 Ley 7/2002 (grave)", grav:"GRAVE", importe:G, prot:"RUIDO_VEH",
    claves:"moto coche ruido medicion sonometro escape decibelios",
    medidas:"Inmovilización del vehículo (art. 38.5 OM)." }));
  add(Object.assign({}, N, { id:"ACU-L55-MG", tit:"Superar los límites sonoros en más de 15 dBA",
    hechos:"Superar los límites sonoros establecidos en más de 15 dB(A).",
    infr:"Art. 55 Ley 7/2002 GV · art. 73 OM", sanc:"Art. 55 Ley 7/2002 (muy grave)", grav:"MUY GRAVE", importe:MG, prot:"MEDICION",
    claves:"medicion sonometro decibelios nivel superar limite" }));
  add(Object.assign({}, N, { id:"ACU-L55-REI", tit:"Reincidencia o no corregir tras una infracción",
    hechos:"Reincidir en la comisión de una infracción, o no realizar en plazo, o hacerlo de forma insuficiente, las medidas correctoras impuestas por una infracción anterior.",
    infr:"Art. 55 Ley 7/2002 GV", sanc:"Art. 55 Ley 7/2002", grav:"GRAVE / MUY GRAVE", importe:"Grave si la anterior era leve (601 a 6.000 €); muy grave si era grave (6.001 a 60.000 €)", prot:"RUIDO",
    claves:"reincidencia reincidente otra vez" }));
})();

PROTOCOLOS.RUIDO = [
  "Identificar la fuente del ruido y a la persona responsable (titular de la actividad, del vehículo o del inmueble).",
  "Requerir el cese inmediato de la actividad molesta.",
  "Si procede, medir con sonómetro homologado y verificado (Anexo III OM).",
  "En la denuncia: lugar exacto desde el que se genera el ruido y descripción precisa de los hechos constatados.",
  "Anotar si es horario nocturno: es circunstancia agravante (art. 74 OM)."
];
PROTOCOLOS.RUIDO_VEH = [
  "Detener el vehículo e identificar a conductor y titular.",
  "Comprobar silenciador y escape (homologación, manipulación, escape libre).",
  "Si procede, medición en parado según el Anexo V OM.",
  "Silenciador deficiente o más de 6 dBA por encima del límite: inmovilización (art. 38 OM).",
  "Alarmas: si suena más de 5 minutos tras constatarlo, posible retirada (art. 39 OM)."
];
PROTOCOLOS.VECINAL = [
  "Contactar con el denunciante y comprobar las molestias desde su vivienda.",
  "Identificar la vivienda de origen y a sus ocupantes.",
  "Mediación policial como primera actuación (art. 29.4 OM) y requerimiento de cese.",
  "Si persiste, denuncia describiendo el tipo de ruido, la hora y las molestias constatadas.",
  "El titular del inmueble responde solidariamente por sus ocupantes (art. 69 OM)."
];
PROTOCOLOS.MEDICION = [
  "Medir con sonómetro homologado y verificado, siguiendo el Anexo III OM.",
  "Medir en el recinto afectado, con ventanas cerradas (interior) o en el punto indicado (exterior).",
  "Restar el ruido de fondo y anotar el valor resultante.",
  "Determinar la superación respecto al límite aplicable para calificar: menos de 6, de 6 a 15 o más de 15 dBA."
];

HORARIOS.push(
  { tema:"Ruido en viviendas (OM Contaminación Acústica)", items:[
    ["Descanso vecinal", "Conductas no tolerables especialmente graves de 22:00 a 08:00 (art. 29.3)."],
    ["Trabajos y mudanzas domésticas", "Prohibidos domingo a jueves de 22:00 a 08:00, y viernes, sábados y vísperas de festivo de 22:00 a 09:30 (art. 30)."],
    ["Alarmas", "Máximo 10 minutos (art. 25.3). Pruebas solo de 10:00 a 18:00 y de 5 minutos (art. 27)."]
  ]},
  { tema:"Ruido en la vía pública (OM Contaminación Acústica)", items:[
    ["Gritos y voces", "Domingo a viernes de 22:00 a 08:00; sábados y vísperas de festivo de 22:00 a 09:30 (art. 41.1)."],
    ["Obras y trabajos", "Lunes a sábado de 08:00 a 22:00; domingos y festivos de 09:30 a 22:00 (art. 31.1)."],
    ["Maquinaria de más de 90 dBA", "Solo con autorización y de 10:00 a 18:00 (art. 32.2)."],
    ["Recogida de vidrio", "En zonas residenciales, solo laborables y nunca de 23:00 a 08:00 (art. 33.1)."],
    ["Motor en marcha parado", "Prohibido más de 2 minutos de 22:00 a 08:00, salvo salida inmediata (art. 37.2 d)."],
    ["Alarma de vehículo", "Si suena más de 5 minutos tras constatarlo, posible retirada (art. 39)."],
    ["Actuaciones musicales", "Hasta las 02:00; hasta las 03:00 en San Juan, Nochevieja vecinal, Orgullo y otros casos del art. 42. Fallas: según el art. 42 (modificado en 2025) y el Bando."],
    ["Pistas deportivas y patios escolares al aire libre", "Lunes a viernes de 08:00 a 22:00; sábados de 09:30 a 22:00; domingos y festivos de 11:00 a 22:00 (art. 41.4)."],
    ["Sirenas de urgencia", "De 22:00 a 08:00, solo señal luminosa si la sirena no es necesaria (art. 35)."]
  ]}
);

GLOSARIO.push(
  ["dBA / dB(A)", "Decibelios con ponderación A, la escala que se usa para medir el ruido percibido por el oído."],
  ["LAeq / LAmax", "LAeq: nivel sonoro continuo equivalente durante la medición. LAmax: nivel máximo registrado."],
  ["Limitador-registrador", "Aparato obligatorio en locales con música que limita el volumen y guarda un registro de los niveles (Anexo VII OM)."],
  ["Zona acústicamente saturada (ZAS)", "Zona declarada por el Ayuntamiento por exceso de ruido de ocio, con medidas especiales (horarios, terrazas, licencias)."],
  ["Escape libre", "Circular sin silenciador o con uno manipulado para hacer más ruido. Infracción grave (art. 72 j) OM)."]
);

// =====================================================================
//  MÓDULO SEGURIDAD CIUDADANA — LO 4/2015 (texto consolidado BOE, última actualización 23/02/2021)
//  Hechos: texto literal de los arts. 35, 36 y 37.
// =====================================================================
(function () {
  const PROC = "LO 4/2015 y Ley 39/2015. Competencia: Delegación del Gobierno (graves y leves) o el Alcalde cuando la infracción se comete en espacios públicos municipales o afecta a bienes locales y tiene competencia sobre la materia (art. 32.3).";
  const ROWS = [
{
"id": "SC-35-1",
"grupo": "Muy graves (art. 35)",
"tit": "Reunión o intrusión en infraestructuras básicas con riesgo para la vida",
"hechos": "Las reuniones o manifestaciones no comunicadas o prohibidas en infraestructuras o instalaciones en las que se prestan servicios básicos para la comunidad o en sus inmediaciones, así como la intrusión en los recintos de éstas, incluido su sobrevuelo, cuando, en cualquiera de estos supuestos, se haya generado un riesgo para la vida o la integridad física de las personas.",
"infr": "Art. 35.1 LO 4/2015",
"sanc": "Art. 35.1 LO 4/2015",
"grav": "MUY GRAVE",
"importe": "30.001 a 600.000 € (grado mínimo 30.001 a 220.000 €). Sin reducción por pronto pago (art. 54.2).",
"prot": "SC",
"claves": "manifestacion infraestructura dron sobrevuelo intrusion",
"nota": "En reuniones y manifestaciones son responsables los organizadores o promotores."
},
{
"id": "SC-35-2",
"grupo": "Muy graves (art. 35)",
"tit": "Armas, explosivos o pirotecnia sin cumplir la normativa, con perjuicios muy graves",
"hechos": "La fabricación, reparación, almacenamiento, circulación, comercio, transporte, distribución, adquisición, certificación, enajenación o utilización de armas reglamentarias, explosivos catalogados, cartuchería o artículos pirotécnicos, incumpliendo la normativa de aplicación, careciendo de la documentación o autorización requeridas o excediendo los límites autorizados cuando tales conductas no sean constitutivas de delito así como la omisión, insuficiencia, o falta de eficacia de las medidas de seguridad o precauciones que resulten obligatorias, siempre que en tales actuaciones se causen perjuicios muy graves.",
"infr": "Art. 35.2 LO 4/2015",
"sanc": "Art. 35.2 LO 4/2015",
"grav": "MUY GRAVE",
"importe": "30.001 a 600.000 € (grado mínimo 30.001 a 220.000 €). Sin reducción por pronto pago (art. 54.2).",
"prot": "SC_ARMAS",
"claves": "armas explosivos pirotecnia petardos venta",
"nota": ""
},
{
"id": "SC-35-3",
"grupo": "Muy graves (art. 35)",
"tit": "Espectáculo o actividad recreativa pese a prohibición o suspensión",
"hechos": "La celebración de espectáculos públicos o actividades recreativas quebrantando la prohibición o suspensión ordenada por la autoridad correspondiente por razones de seguridad pública.",
"infr": "Art. 35.3 LO 4/2015",
"sanc": "Art. 35.3 LO 4/2015",
"grav": "MUY GRAVE",
"importe": "30.001 a 600.000 € (grado mínimo 30.001 a 220.000 €). Sin reducción por pronto pago (art. 54.2).",
"prot": "SC",
"claves": "fiesta concierto evento prohibido suspendido local",
"nota": ""
},
{
"id": "SC-35-4",
"grupo": "Muy graves (art. 35)",
"tit": "Láser o haces de luz contra conductores o pilotos",
"hechos": "La proyección de haces de luz, mediante cualquier tipo de dispositivo, sobre los pilotos o conductores de medios de transporte que puedan deslumbrarles o distraer su atención y provocar accidentes.",
"infr": "Art. 35.4 LO 4/2015",
"sanc": "Art. 35.4 LO 4/2015",
"grav": "MUY GRAVE",
"importe": "30.001 a 600.000 € (grado mínimo 30.001 a 220.000 €). Sin reducción por pronto pago (art. 54.2).",
"prot": "SC",
"claves": "laser puntero luz deslumbrar conductor piloto helicoptero",
"nota": ""
},
{
"id": "SC-36-1",
"grupo": "Graves (art. 36)",
"tit": "Perturbar la seguridad ciudadana en actos públicos o espectáculos",
"hechos": "La perturbación de la seguridad ciudadana en actos públicos, espectáculos deportivos o culturales, solemnidades y oficios religiosos u otras reuniones a las que asistan numerosas personas, cuando no sean constitutivas de infracción penal.",
"infr": "Art. 36.1 LO 4/2015",
"sanc": "Art. 36.1 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "altercado futbol partido estadio concierto procesion",
"nota": ""
},
{
"id": "SC-36-2",
"grupo": "Graves (art. 36)",
"tit": "Perturbación grave en manifestación ante Congreso, Senado o Corts",
"hechos": "La perturbación grave de la seguridad ciudadana que se produzca con ocasión de reuniones o manifestaciones frente a las sedes del Congreso de los Diputados, el Senado y las asambleas legislativas de las comunidades autónomas, aunque no estuvieran reunidas, cuando no constituya infracción penal.",
"infr": "Art. 36.2 LO 4/2015",
"sanc": "Art. 36.2 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "manifestacion corts parlamento",
"nota": ""
},
{
"id": "SC-36-3",
"grupo": "Graves (art. 36)",
"tit": "Desórdenes u obstaculizar la vía pública con objetos",
"hechos": "Causar desórdenes en las vías, espacios o establecimientos públicos, u obstaculizar la vía pública con mobiliario urbano, vehículos, contenedores, neumáticos u otros objetos, cuando en ambos casos se ocasione una alteración grave de la seguridad ciudadana.",
"infr": "Art. 36.3 LO 4/2015",
"sanc": "Art. 36.3 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "barricada contenedores quemar cortar calle desordenes",
"nota": ""
},
{
"id": "SC-36-4",
"grupo": "Graves (art. 36)",
"tit": "Obstruir a la autoridad en el ejercicio de sus funciones",
"hechos": "Los actos de obstrucción que pretendan impedir a cualquier autoridad, empleado público o corporación oficial el ejercicio legítimo de sus funciones, el cumplimiento o la ejecución de acuerdos o resoluciones administrativas o judiciales, siempre que se produzcan al margen de los procedimientos legalmente establecidos y no sean constitutivos de delito.",
"infr": "Art. 36.4 LO 4/2015",
"sanc": "Art. 36.4 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "obstruir impedir desahucio autoridad",
"nota": ""
},
{
"id": "SC-36-5",
"grupo": "Graves (art. 36)",
"tit": "Obstaculizar a los servicios de emergencia",
"hechos": "Las acciones y omisiones que impidan u obstaculicen el funcionamiento de los servicios de emergencia, provocando o incrementando un riesgo para la vida o integridad de las personas o de daños en los bienes, o agravando las consecuencias del suceso que motive la actuación de aquéllos.",
"infr": "Art. 36.5 LO 4/2015",
"sanc": "Art. 36.5 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "ambulancia bomberos emergencias impedir",
"nota": ""
},
{
"id": "SC-36-6",
"grupo": "Graves (art. 36)",
"tit": "Desobediencia o resistencia a la autoridad / negativa a identificarse",
"hechos": "La desobediencia o la resistencia a la autoridad o a sus agentes en el ejercicio de sus funciones, cuando no sean constitutivas de delito, así como la negativa a identificarse a requerimiento de la autoridad o de sus agentes o la alegación de datos falsos o inexactos en los procesos de identificación.",
"infr": "Art. 36.6 LO 4/2015",
"sanc": "Art. 36.6 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC_IDENT",
"claves": "desobedecer resistencia no identificarse dni datos falsos",
"nota": "Si los hechos son constitutivos de delito (atentado, resistencia grave o desobediencia grave), se instruyen diligencias penales."
},
{
"id": "SC-36-7",
"grupo": "Graves (art. 36)",
"tit": "Negarse a disolver una reunión o manifestación",
"hechos": "La negativa a la disolución de reuniones y manifestaciones en lugares de tránsito público ordenada por la autoridad competente cuando concurran los supuestos del artículo 5 de la Ley Orgánica 9/1983, de 15 de julio.",
"infr": "Art. 36.7 LO 4/2015",
"sanc": "Art. 36.7 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "manifestacion disolver concentracion",
"nota": ""
},
{
"id": "SC-36-8",
"grupo": "Graves (art. 36)",
"tit": "Perturbar una reunión o manifestación lícita",
"hechos": "La perturbación del desarrollo de una reunión o manifestación lícita, cuando no constituya infracción penal.",
"infr": "Art. 36.8 LO 4/2015",
"sanc": "Art. 36.8 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "manifestacion boicot reventar",
"nota": ""
},
{
"id": "SC-36-9",
"grupo": "Graves (art. 36)",
"tit": "Intrusión en infraestructuras básicas con interferencia grave",
"hechos": "La intrusión en infraestructuras o instalaciones en las que se prestan servicios básicos para la comunidad, incluyendo su sobrevuelo, cuando se haya producido una interferencia grave en su funcionamiento.",
"infr": "Art. 36.9 LO 4/2015",
"sanc": "Art. 36.9 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "intrusion infraestructura dron",
"nota": ""
},
{
"id": "SC-36-10",
"grupo": "Graves (art. 36)",
"tit": "Portar, exhibir o usar armas prohibidas o de forma intimidatoria",
"hechos": "Portar, exhibir o usar armas prohibidas, así como portar, exhibir o usar armas de modo negligente, temerario o intimidatorio, o fuera de los lugares habilitados para su uso, aún cuando en este último caso se tuviera licencia, siempre que dichas conductas no constituyan infracción penal.",
"infr": "Art. 36.10 LO 4/2015",
"sanc": "Art. 36.10 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC_ARMAS",
"claves": "navaja cuchillo arma blanca pistola machete exhibir",
"nota": ""
},
{
"id": "SC-36-11",
"grupo": "Graves (art. 36)",
"tit": "Solicitar o aceptar servicios sexuales cerca de menores o con riesgo vial",
"hechos": "La solicitud o aceptación por el demandante de servicios sexuales retribuidos en zonas de tránsito público en las proximidades de lugares destinados a su uso por menores, como centros educativos, parques infantiles o espacios de ocio accesibles a menores de edad, o cuando estas conductas, por el lugar en que se realicen, puedan generar un riesgo para la seguridad vial.",
"infr": "Art. 36.11 LO 4/2015",
"sanc": "Art. 36.11 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "prostitucion cliente servicios sexuales colegio",
"nota": "Antes, los agentes requerirán a quienes ofrezcan estos servicios que se abstengan, informándoles de que no atender el requerimiento puede ser infracción del art. 36.6."
},
{
"id": "SC-36-12",
"grupo": "Graves (art. 36)",
"tit": "Armas, explosivos o pirotecnia sin documentación o autorización",
"hechos": "La fabricación, reparación, almacenamiento, circulación, comercio, transporte, distribución, adquisición, certificación, enajenación o utilización de armas reglamentarias, explosivos catalogados, cartuchería o artículos pirotécnicos, incumpliendo la normativa de aplicación, careciendo de la documentación o autorización requeridas o excediendo los límites autorizados cuando tales conductas no sean constitutivas de delito, así como la omisión, insuficiencia, o falta de eficacia de las medidas de seguridad o precauciones que resulten obligatorias.",
"infr": "Art. 36.12 LO 4/2015",
"sanc": "Art. 36.12 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC_ARMAS",
"claves": "armas explosivos pirotecnia petardos venta sin licencia",
"nota": ""
},
{
"id": "SC-36-13",
"grupo": "Graves (art. 36)",
"tit": "Negar el acceso u obstruir inspecciones reglamentarias",
"hechos": "La negativa de acceso o la obstrucción deliberada de las inspecciones o controles reglamentarios, establecidos conforme a lo dispuesto en esta Ley, en fábricas, locales, establecimientos, embarcaciones y aeronaves.",
"infr": "Art. 36.13 LO 4/2015",
"sanc": "Art. 36.13 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "inspeccion local negar entrada",
"nota": ""
},
{
"id": "SC-36-14",
"grupo": "Graves (art. 36)",
"tit": "Uso indebido de uniformes, insignias o placas policiales",
"hechos": "El uso público e indebido de uniformes, insignias o condecoraciones oficiales, o réplicas de los mismos, así como otros elementos del equipamiento de los cuerpos policiales o de los servicios de emergencia que puedan generar engaño acerca de la condición de quien los use, cuando no sea constitutivo de infracción penal.",
"infr": "Art. 36.14 LO 4/2015",
"sanc": "Art. 36.14 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "uniforme placa insignia falso policia",
"nota": ""
},
{
"id": "SC-36-15",
"grupo": "Graves (art. 36)",
"tit": "Falta de colaboración con las Fuerzas y Cuerpos de Seguridad",
"hechos": "La falta de colaboración con las Fuerzas y Cuerpos de Seguridad en la averiguación de delitos o en la prevención de acciones que puedan poner en riesgo la seguridad ciudadana en los supuestos previstos en el artículo 7.",
"infr": "Art. 36.15 LO 4/2015",
"sanc": "Art. 36.15 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "colaboracion no colaborar",
"nota": ""
},
{
"id": "SC-36-16",
"grupo": "Graves (art. 36)",
"tit": "Consumo o tenencia de drogas en la vía pública",
"hechos": "El consumo o la tenencia ilícitos de drogas tóxicas, estupefacientes o sustancias psicotrópicas, aunque no estuvieran destinadas al tráfico, en lugares, vías, establecimientos públicos o transportes colectivos, así como el abandono de los instrumentos u otros efectos empleados para ello en los citados lugares.",
"infr": "Art. 36.16 LO 4/2015",
"sanc": "Art. 36.16 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC_DROGAS",
"claves": "porro droga hachis marihuana cocaina fumar tenencia consumo calle jeringuilla",
"nota": "Levantar acta de aprehensión y remitir la sustancia para su análisis."
},
{
"id": "SC-36-17",
"grupo": "Graves (art. 36)",
"tit": "Trasladar personas en vehículo para facilitarles el acceso a drogas",
"hechos": "El traslado de personas, con cualquier tipo de vehículo, con el objeto de facilitar a éstas el acceso a drogas tóxicas, estupefacientes o sustancias psicotrópicas, siempre que no constituya delito.",
"infr": "Art. 36.17 LO 4/2015",
"sanc": "Art. 36.17 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC_DROGAS",
"claves": "taxi coche llevar comprar droga",
"nota": ""
},
{
"id": "SC-36-18",
"grupo": "Graves (art. 36)",
"tit": "Plantación o cultivo de drogas visible al público",
"hechos": "La ejecución de actos de plantación y cultivo ilícitos de drogas tóxicas, estupefacientes o sustancias psicotrópicas en lugares visibles al público, cuando no sean constitutivos de infracción penal.",
"infr": "Art. 36.18 LO 4/2015",
"sanc": "Art. 36.18 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC_DROGAS",
"claves": "plantas marihuana balcon terraza cultivo",
"nota": ""
},
{
"id": "SC-36-19",
"grupo": "Graves (art. 36)",
"tit": "Tolerar consumo o tráfico de drogas en un local",
"hechos": "La tolerancia del consumo ilegal o el tráfico de drogas tóxicas, estupefacientes o sustancias psicotrópicas en locales o establecimientos públicos o la falta de diligencia en orden a impedirlos por parte de los propietarios, administradores o encargados de los mismos.",
"infr": "Art. 36.19 LO 4/2015",
"sanc": "Art. 36.19 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC_DROGAS",
"claves": "bar local droga consumo tolerar",
"nota": ""
},
{
"id": "SC-36-20",
"grupo": "Graves (art. 36)",
"tit": "Carecer de los registros obligatorios u omitir comunicaciones",
"hechos": "La carencia de los registros previstos en esta Ley para las actividades con trascendencia para la seguridad ciudadana o la omisión de comunicaciones obligatorias.",
"infr": "Art. 36.20 LO 4/2015",
"sanc": "Art. 36.20 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "libro registro compraventa joyeria desguace hospedaje",
"nota": ""
},
{
"id": "SC-36-21",
"grupo": "Graves (art. 36)",
"tit": "Datos falsos para obtener documentación",
"hechos": "La alegación de datos o circunstancias falsos para la obtención de las documentaciones previstas en esta Ley, siempre que no constituya infracción penal.",
"infr": "Art. 36.21 LO 4/2015",
"sanc": "Art. 36.21 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "datos falsos documentacion",
"nota": ""
},
{
"id": "SC-36-22",
"grupo": "Graves (art. 36)",
"tit": "Incumplir restricciones de navegación (embarcaciones o aeronaves ligeras)",
"hechos": "El incumplimiento de las restricciones a la navegación reglamentariamente impuestas a las embarcaciones de alta velocidad y aeronaves ligeras.",
"infr": "Art. 36.22 LO 4/2015",
"sanc": "Art. 36.22 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "embarcacion lancha dron aeronave",
"nota": "Interpretación conforme a la STC 13/2021: solo si hay perjuicio real o amenaza concreta para la seguridad ciudadana."
},
{
"id": "SC-36-23",
"grupo": "Graves (art. 36)",
"tit": "Uso de imágenes o datos de agentes que ponga en peligro su seguridad",
"hechos": "El uso de imágenes o datos personales o profesionales de autoridades o miembros de las Fuerzas y Cuerpos de Seguridad que pueda poner en peligro la seguridad personal o familiar de los agentes, de las instalaciones protegidas o en riesgo el éxito de una operación, con respeto al derecho fundamental a la información.",
"infr": "Art. 36.23 LO 4/2015",
"sanc": "Art. 36.23 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "grabar fotos agentes redes difundir",
"nota": "La STC 172/2020 anuló el inciso «no autorizado». Debe interpretarse según el FJ 7 C) de esa sentencia: no se sanciona la mera captación o difusión de imágenes, sino el uso que ponga en peligro a los agentes o la operación."
},
{
"id": "SC-37-1",
"grupo": "Leves (art. 37)",
"tit": "Reunión o manifestación sin cumplir la Ley 9/1983 (organizadores)",
"hechos": "La celebración de reuniones en lugares de tránsito público o de manifestaciones, incumpliendo lo preceptuado en los artículos 4.2, 8, 9, 10 y 11 de la Ley Orgánica 9/1983, de 15 de julio, cuya responsabilidad corresponderá a los organizadores o promotores.",
"infr": "Art. 37.1 LO 4/2015",
"sanc": "Art. 37.1 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "manifestacion sin comunicar organizador",
"nota": ""
},
{
"id": "SC-37-2",
"grupo": "Leves (art. 37)",
"tit": "Exhibir objetos peligrosos con ánimo intimidatorio",
"hechos": "La exhibición de objetos peligrosos para la vida e integridad física de las personas con ánimo intimidatorio, siempre que no constituya delito o infracción grave.",
"infr": "Art. 37.2 LO 4/2015",
"sanc": "Art. 37.2 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "navaja exhibir amenazar objeto peligroso",
"nota": ""
},
{
"id": "SC-37-3",
"grupo": "Leves (art. 37)",
"tit": "Incumplir restricciones de paso o itinerario en actos públicos",
"hechos": "El incumplimiento de las restricciones de circulación peatonal o itinerario con ocasión de un acto público, reunión o manifestación, cuando provoquen alteraciones menores en el normal desarrollo de los mismos.",
"infr": "Art. 37.3 LO 4/2015",
"sanc": "Art. 37.3 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "itinerario manifestacion vallas paso",
"nota": "Interpretación conforme a la STC 172/2020 (FJ 6 E)."
},
{
"id": "SC-37-4",
"grupo": "Leves (art. 37)",
"tit": "Faltas de respeto a agentes",
"hechos": "Las faltas de respeto y consideración cuyo destinatario sea un miembro de las Fuerzas y Cuerpos de Seguridad en el ejercicio de sus funciones de protección de la seguridad, cuando estas conductas no sean constitutivas de infracción penal.",
"infr": "Art. 37.4 LO 4/2015",
"sanc": "Art. 37.4 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC_IDENT",
"claves": "insultos faltas respeto agentes policia",
"nota": ""
},
{
"id": "SC-37-5",
"grupo": "Leves (art. 37)",
"tit": "Actos contra la libertad sexual o exhibición obscena",
"hechos": "La realización o incitación a la realización de actos que atenten contra la libertad e indemnidad sexual, o ejecutar actos de exhibición obscena, cuando no constituya infracción penal.",
"infr": "Art. 37.5 LO 4/2015",
"sanc": "Art. 37.5 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "exhibicionismo desnudo obsceno masturbarse",
"nota": ""
},
{
"id": "SC-37-6",
"grupo": "Leves (art. 37)",
"tit": "Láser o haces de luz contra agentes",
"hechos": "La proyección de haces de luz, mediante cualquier tipo de dispositivo, sobre miembros de las Fuerzas y Cuerpos de Seguridad para impedir o dificultar el ejercicio de sus funciones.",
"infr": "Art. 37.6 LO 4/2015",
"sanc": "Art. 37.6 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "laser puntero luz agentes policia",
"nota": ""
},
{
"id": "SC-37-7",
"grupo": "Leves (art. 37)",
"tit": "Ocupación de inmueble ajeno o de la vía pública (incluida venta ambulante)",
"hechos": "La ocupación de cualquier inmueble, vivienda o edificio ajenos, o la permanencia en ellos, en ambos casos contra la voluntad de su propietario, arrendatario o titular de otro derecho sobre el mismo, cuando no sean constitutivas de infracción penal. Asimismo la ocupación de la vía pública con infracción de lo dispuesto por la Ley o contra la decisión adoptada en aplicación de aquella por la autoridad competente. Se entenderá incluida en este supuesto la ocupación de la vía pública para la venta ambulante no autorizada.",
"infr": "Art. 37.7 LO 4/2015",
"sanc": "Art. 37.7 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "okupa ocupacion vivienda venta ambulante manta mantero top manta",
"nota": "Interpretación conforme a las SSTC 172/2020 (FJ 6 F) y 13/2021. La ocupación de la vía pública incluye la venta ambulante no autorizada."
},
{
"id": "SC-37-8",
"grupo": "Leves (art. 37)",
"tit": "Mala custodia de la documentación de armas o explosivos",
"hechos": "La omisión o la insuficiencia de medidas para garantizar la conservación de la documentación de armas y explosivos, así como la falta de denuncia de la pérdida o sustracción de la misma.",
"infr": "Art. 37.8 LO 4/2015",
"sanc": "Art. 37.8 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC_ARMAS",
"claves": "documentacion armas perdida",
"nota": ""
},
{
"id": "SC-37-9",
"grupo": "Leves (art. 37)",
"tit": "Irregularidades en los registros obligatorios",
"hechos": "Las irregularidades en la cumplimentación de los registros previstos en esta Ley con trascendencia para la seguridad ciudadana, incluyendo la alegación de datos o circunstancias falsos o la omisión de comunicaciones obligatorias dentro de los plazos establecidos, siempre que no constituya infracción penal.",
"infr": "Art. 37.9 LO 4/2015",
"sanc": "Art. 37.9 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "libro registro irregularidad",
"nota": ""
},
{
"id": "SC-37-10",
"grupo": "Leves (art. 37)",
"tit": "No obtener el DNI o no denunciar su pérdida o sustracción",
"hechos": "El incumplimiento de la obligación de obtener la documentación personal legalmente exigida, así como la omisión negligente de la denuncia de su sustracción o extravío.",
"infr": "Art. 37.10 LO 4/2015",
"sanc": "Art. 37.10 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC_IDENT",
"claves": "dni sin dni documentacion personal",
"nota": ""
},
{
"id": "SC-37-11",
"grupo": "Leves (art. 37)",
"tit": "Tercera pérdida de la documentación personal en un año",
"hechos": "La negligencia en la custodia y conservación de la documentación personal legalmente exigida, considerándose como tal la tercera y posteriores pérdidas o extravíos en el plazo de un año.",
"infr": "Art. 37.11 LO 4/2015",
"sanc": "Art. 37.11 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC_IDENT",
"claves": "dni perdido extravio",
"nota": ""
},
{
"id": "SC-37-12",
"grupo": "Leves (art. 37)",
"tit": "Negarse a entregar la documentación personal retenida",
"hechos": "La negativa a entregar la documentación personal legalmente exigida cuando se hubiese acordado su retirada o retención.",
"infr": "Art. 37.12 LO 4/2015",
"sanc": "Art. 37.12 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC_IDENT",
"claves": "dni entregar retirada",
"nota": ""
},
{
"id": "SC-37-13",
"grupo": "Leves (art. 37)",
"tit": "Daños o deslucimiento de bienes públicos o privados en la vía pública",
"hechos": "Los daños o el deslucimiento de bienes muebles o inmuebles de uso o servicio público, así como de bienes muebles o inmuebles privados en la vía pública, cuando no constituyan infracción penal.",
"infr": "Art. 37.13 LO 4/2015",
"sanc": "Art. 37.13 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "pintadas grafiti romper mobiliario danos vandalismo",
"nota": ""
},
{
"id": "SC-37-14",
"grupo": "Leves (art. 37)",
"tit": "Escalar edificios o monumentos sin autorización",
"hechos": "El escalamiento de edificios o monumentos sin autorización cuando exista un riesgo cierto de que se ocasionen daños a las personas o a los bienes.",
"infr": "Art. 37.14 LO 4/2015",
"sanc": "Art. 37.14 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "escalar trepar monumento edificio fachada",
"nota": ""
},
{
"id": "SC-37-15",
"grupo": "Leves (art. 37)",
"tit": "Retirar vallas o cintas policiales",
"hechos": "La remoción de vallas, encintados u otros elementos fijos o móviles colocados por las Fuerzas y Cuerpos de Seguridad para delimitar perímetros de seguridad, aun con carácter preventivo, cuando no constituya infracción grave.",
"infr": "Art. 37.15 LO 4/2015",
"sanc": "Art. 37.15 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "vallas cinta balizamiento quitar perimetro",
"nota": ""
},
{
"id": "SC-37-16",
"grupo": "Leves (art. 37)",
"tit": "Animales sueltos peligrosos o abandono de animales domésticos",
"hechos": "Dejar sueltos o en condiciones de causar daños animales feroces o dañinos, así como abandonar animales domésticos en condiciones en que pueda peligrar su vida.",
"infr": "Art. 37.16 LO 4/2015",
"sanc": "Art. 37.16 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "perro suelto peligroso abandono animal",
"nota": ""
},
{
"id": "SC-37-17",
"grupo": "Leves (art. 37)",
"tit": "Consumo de alcohol en la vía pública (botellón) que perturbe gravemente la tranquilidad",
"hechos": "El consumo de bebidas alcohólicas en lugares, vías, establecimientos o transportes públicos cuando perturbe gravemente la tranquilidad ciudadana.",
"infr": "Art. 37.17 LO 4/2015",
"sanc": "Art. 37.17 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "botellon beber alcohol calle cerveza",
"nota": "En València, valorar también la ordenanza municipal aplicable cuando la perturbación no sea grave."
},
{
"id": "SC-36-6-ID",
"grupo": "Graves (art. 36)",
"tit": "Negarse a identificarse o dar datos falsos",
"hechos": "La negativa a identificarse a requerimiento de la autoridad o de sus agentes o la alegación de datos falsos o inexactos en los procesos de identificación.",
"infr": "Art. 36.6 LO 4/2015",
"sanc": "Art. 36.6 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC_IDENT",
"claves": "no identificarse dni negarse dar datos falsos nombre",
"nota": "Si los hechos son constitutivos de delito (atentado, resistencia grave o desobediencia grave), se instruyen diligencias penales."
},
{
"id": "SC-36-6-DES",
"grupo": "Graves (art. 36)",
"tit": "Desobediencia o resistencia a los agentes (no delictiva)",
"hechos": "La desobediencia o la resistencia a la autoridad o a sus agentes en el ejercicio de sus funciones, cuando no sean constitutivas de delito.",
"infr": "Art. 36.6 LO 4/2015",
"sanc": "Art. 36.6 LO 4/2015",
"grav": "GRAVE",
"importe": "601 a 30.000 € (grado mínimo 601 a 10.400 €). Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC_IDENT",
"claves": "desobedecer no hacer caso resistencia orden agentes",
"nota": "Si los hechos son constitutivos de delito (atentado, resistencia grave o desobediencia grave), se instruyen diligencias penales."
},
{
"id": "SC-37-7-VEN",
"grupo": "Leves (art. 37)",
"tit": "Venta ambulante no autorizada (ocupación de la vía pública)",
"hechos": "La ocupación de la vía pública con infracción de lo dispuesto por la Ley o contra la decisión adoptada en aplicación de aquella por la autoridad competente. Se entenderá incluida en este supuesto la ocupación de la vía pública para la venta ambulante no autorizada.",
"infr": "Art. 37.7 LO 4/2015",
"sanc": "Art. 37.7 LO 4/2015",
"grav": "LEVE",
"importe": "100 a 600 €. Reducción del 50 % si se paga en 15 días (art. 54).",
"prot": "SC",
"claves": "venta ambulante manta mantero top manta vender calle",
"nota": "Interpretación conforme a las SSTC 172/2020 (FJ 6 F) y 13/2021. La ocupación de la vía pública incluye la venta ambulante no autorizada."
}
];
  for (const r of ROWS) INFRACCIONES.push(Object.assign({ mod:"SEC", ambito:"EST", norma:"LOPSC", fuente:"LEY", proc:PROC }, r));
})();

PROTOCOLOS.SC = [
  "Valorar primero si los hechos pueden ser delito: en ese caso, diligencias penales y no denuncia administrativa.",
  "Identificar a la persona responsable (art. 16 LO 4/2015).",
  "Describir con precisión los hechos, el lugar y las circunstancias.",
  "Anotar testigos y aportar fotografías si las hay.",
  "Indicar si hay sanciones accesorias posibles: comiso, retirada de armas o licencias (art. 39.2)."
];
PROTOCOLOS.SC_IDENT = [
  "Requerir la identificación informando del motivo y de la finalidad (art. 16.1).",
  "Si no puede identificarse o se niega: requerir que acompañe a dependencias, el tiempo imprescindible y como máximo 6 horas, informando del motivo (art. 16.2).",
  "Anotar en el libro-registro de identificaciones las diligencias practicadas.",
  "Advertir de que la negativa o los datos falsos son infracción grave (art. 36.6).",
  "Si la conducta es grave, valorar delito de desobediencia o resistencia (arts. 550 a 556 CP)."
];
PROTOCOLOS.SC_DROGAS = [
  "Intervenir la sustancia y levantar acta de aprehensión, con descripción, peso aproximado y precinto.",
  "Identificar a la persona y anotar el lugar exacto (vía o establecimiento público).",
  "Remitir la sustancia para su análisis.",
  "Valorar si por cantidad, distribución en dosis o dinero puede ser delito de tráfico (art. 368 CP).",
  "Menores: comunicar a padres o tutores. La multa puede suspenderse si aceptan tratamiento, rehabilitación o actividades de reeducación (disp. adic. 5.ª LO 4/2015)."
];
PROTOCOLOS.SC_ARMAS = [
  "Intervenir el arma u objeto y levantar acta de intervención.",
  "Comprobar si es arma prohibida o si tiene guía y licencia.",
  "Valorar si hay delito de tenencia ilícita de armas (art. 563 y siguientes CP).",
  "Remitir el arma a la Intervención de Armas de la Guardia Civil."
];
