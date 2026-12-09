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

const ACTUALIZADO = "2026-12-09";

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

// =====================================================================
//  MÓDULO ESTABLECIMIENTOS PÚBLICOS — Ley 14/2010 GV (texto consolidado BOE, última actualización 02/07/2026)
//  Hechos: texto literal de los arts. 50, 51 y 52. Apoyo: Decreto 143/2015 y Orden 3/2025 (horarios 2026).
// =====================================================================
NORMAS.LEP14 = {
  nombre: "Ley 14/2010 de espectáculos públicos, actividades recreativas y establecimientos públicos (Generalitat Valenciana)",
  ambito: "AUT",
  detalle: "Modificada, entre otras, por las Leyes 6/2018, 5/2025 y 5/2026 (esta última añade el deber de llevar el rostro descubierto, art. 32.1 j y 51.35). Multas: leves hasta 600 €, graves 601-30.000 €, muy graves 30.001-60.000 € (art. 54). Desarrollo: Decreto 143/2015. Horarios 2026: Orden 3/2025.",
  url: "https://www.boe.es/buscar/act.php?id=BOE-A-2010-20014"
};
MODULOS.EEP = { nombre: "Establecimientos públicos (Ley 14/2010)", listo: true };
(function () {
const PROC = "Leves: sanciona el Ayuntamiento. Graves y muy graves: la Generalitat (conselleria competente en espectáculos), y el Ayuntamiento debe remitir copia o extracto del procedimiento en 10 días (art. 56). Levantar acta de inspección: entregar copia al interesado y remitir el original al órgano competente (art. 41). Si no hay riesgo para personas o bienes ni para el descanso vecinal, puede darse un plazo para subsanar (art. 42). Prescripción: leves 1 año, graves 2, muy graves 3 (art. 53).";
const ROWS = [
{
"id": "EP-50-1",
"grupo": "Leves (art. 50)",
"tit": "No comunicar el cambio de titularidad",
"hechos": "La no comunicación del cambio de titularidad a que se refiere el artículo 12 de la presente ley.",
"infr": "Art. 50.1 Ley 14/2010",
"sanc": "Art. 50.1 Ley 14/2010",
"grav": "LEVE",
"importe": "Apercibimiento o multa de hasta 600 € (art. 54.1).",
"prot": "INSPECCION",
"claves": "cambio titular traspaso",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-50-2",
"grupo": "Leves (art. 50)",
"tit": "Falta de limpieza en aseos y servicios",
"hechos": "La falta de limpieza en aseos y servicios.",
"infr": "Art. 50.2 Ley 14/2010",
"sanc": "Art. 50.2 Ley 14/2010",
"grav": "LEVE",
"importe": "Apercibimiento o multa de hasta 600 € (art. 54.1).",
"prot": "INSPECCION",
"claves": "aseos baños sucios limpieza",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-50-3",
"grupo": "Leves (art. 50)",
"tit": "Sin cartel u hojas de reclamaciones, o negarse a darlas",
"hechos": "La falta del cartel indicativo de la existencia de hojas de reclamaciones, la falta de las mismas o la negativa a facilitarlas.",
"infr": "Art. 50.3 Ley 14/2010",
"sanc": "Art. 50.3 Ley 14/2010",
"grav": "LEVE",
"importe": "Apercibimiento o multa de hasta 600 € (art. 54.1).",
"prot": "INSPECCION",
"claves": "hojas reclamaciones cartel queja",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-50-4",
"grupo": "Leves (art. 50)",
"tit": "Sin cartel de teléfono, dirección o correo del titular",
"hechos": "La falta del cartel indicativo sobre el número de teléfono, dirección postal, número de fax o dirección de correo electrónico o la negativa a facilitar tales datos al destinatario de los servicios.",
"infr": "Art. 50.4 Ley 14/2010",
"sanc": "Art. 50.4 Ley 14/2010",
"grav": "LEVE",
"importe": "Apercibimiento o multa de hasta 600 € (art. 54.1).",
"prot": "INSPECCION",
"claves": "cartel telefono direccion contacto",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-50-5",
"grupo": "Leves (art. 50)",
"tit": "Falta de respeto del público a los artistas",
"hechos": "La falta de respeto de los espectadores, asistentes o usuarios, a los artistas o actuantes.",
"infr": "Art. 50.5 Ley 14/2010",
"sanc": "Art. 50.5 Ley 14/2010",
"grav": "LEVE",
"importe": "Apercibimiento o multa de hasta 600 € (art. 54.1).",
"prot": "INSPECCION",
"claves": "publico artistas insultos",
"resp": "La persona que comete el hecho. El titular responde solidariamente si lo permite o tolera (art. 48.3)."
},
{
"id": "EP-50-6",
"grupo": "Leves (art. 50)",
"tit": "Mal estado del local que cause incomodidad manifiesta",
"hechos": "El mal estado de los locales o instalaciones que produzca incomodidad manifiesta.",
"infr": "Art. 50.6 Ley 14/2010",
"sanc": "Art. 50.6 Ley 14/2010",
"grav": "LEVE",
"importe": "Apercibimiento o multa de hasta 600 € (art. 54.1).",
"prot": "INSPECCION",
"claves": "mal estado local instalaciones",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-50-7",
"grupo": "Leves (art. 50)",
"tit": "Público en el escenario sin riesgo",
"hechos": "El acceso del público al escenario o lugar de actuación durante la celebración del espectáculo, salvo que esté previsto en su realización, cuando no suponga un riesgo para la seguridad de las personas y bienes.",
"infr": "Art. 50.7 Ley 14/2010",
"sanc": "Art. 50.7 Ley 14/2010",
"grav": "LEVE",
"importe": "Apercibimiento o multa de hasta 600 € (art. 54.1).",
"prot": "INSPECCION",
"claves": "escenario subir publico",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-50-8",
"grupo": "Leves (art. 50)",
"tit": "Licencia o autorización no expuesta en lugar visible",
"hechos": "La no exposición de la licencia o autorización en lugar visible.",
"infr": "Art. 50.8 Ley 14/2010",
"sanc": "Art. 50.8 Ley 14/2010",
"grav": "LEVE",
"importe": "Apercibimiento o multa de hasta 600 € (art. 54.1).",
"prot": "INSPECCION",
"claves": "licencia cartel visible declaracion responsable",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-50-9",
"grupo": "Leves (art. 50)",
"tit": "Sin cartel de prohibición de entrada a menores",
"hechos": "La falta de cartel en lugar claramente visible que prohiba la entrada de menores, cuando proceda.",
"infr": "Art. 50.9 Ley 14/2010",
"sanc": "Art. 50.9 Ley 14/2010",
"grav": "LEVE",
"importe": "Apercibimiento o multa de hasta 600 € (art. 54.1).",
"prot": "INSPECCION",
"claves": "cartel menores prohibido",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-50-10",
"grupo": "Leves (art. 50)",
"tit": "Sin cartel de horario de apertura y cierre",
"hechos": "La falta del cartel donde conste el horario de apertura y cierre del establecimiento.",
"infr": "Art. 50.10 Ley 14/2010",
"sanc": "Art. 50.10 Ley 14/2010",
"grav": "LEVE",
"importe": "Apercibimiento o multa de hasta 600 € (art. 54.1).",
"prot": "INSPECCION",
"claves": "cartel horario",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-50-11",
"grupo": "Leves (art. 50)",
"tit": "Espectáculo sin presentar carteles o programa",
"hechos": "La realización de espectáculos, actividades recreativas o actividades socioculturales sin la previa presentación de carteles o programa, cuando sea necesaria.",
"infr": "Art. 50.11 Ley 14/2010",
"sanc": "Art. 50.11 Ley 14/2010",
"grav": "LEVE",
"importe": "Apercibimiento o multa de hasta 600 € (art. 54.1).",
"prot": "INSPECCION",
"claves": "programa carteles espectaculo",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-50-12",
"grupo": "Leves (art. 50)",
"tit": "Rótulos que inducen a error sobre la actividad autorizada",
"hechos": "La utilización de indicadores o rótulos que indujeran a error, en cuanto a la actividad para la que está autorizado.",
"infr": "Art. 50.12 Ley 14/2010",
"sanc": "Art. 50.12 Ley 14/2010",
"grav": "LEVE",
"importe": "Apercibimiento o multa de hasta 600 € (art. 54.1).",
"prot": "INSPECCION",
"claves": "rotulo cartel enganoso actividad",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-50-13",
"grupo": "Leves (art. 50)",
"tit": "Incumplimiento leve residual de la ley",
"hechos": "Cualquier incumplimiento a lo establecido en la presente ley y a las previsiones reglamentarias a las que se remita, en relación con la exigencia de la realización de determinadas actuaciones ante la administración competente, plazos, condiciones o requisitos para el desarrollo de la actividad o del espectáculo, no tipificados como infracciones muy graves o graves.",
"infr": "Art. 50.13 Ley 14/2010",
"sanc": "Art. 50.13 Ley 14/2010",
"grav": "LEVE",
"importe": "Apercibimiento o multa de hasta 600 € (art. 54.1).",
"prot": "INSPECCION",
"claves": "incumplimiento requisitos plazos",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-1",
"grupo": "Graves (art. 51)",
"tit": "Abrir local o celebrar espectáculo sin licencia o autorización",
"hechos": "La celebración de espectáculos públicos, actividades recreativas o actividades socioculturales o la apertura de establecimientos públicos sin la correspondiente licencia o autorización.",
"infr": "Art. 51.1 Ley 14/2010",
"sanc": "Art. 51.1 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "sin licencia sin permiso abrir local bar pub discoteca fiesta establecimiento",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48).",
"medidas": "Clausura, suspensión o prohibición inmediata posible: falta de licencia o autorización, falta de seguro o riesgo grave (arts. 43 y 44). La acuerda el órgano competente, no el agente."
},
{
"id": "EP-51-2",
"grupo": "Graves (art. 51)",
"tit": "Modificaciones sustanciales sin nueva licencia",
"hechos": "Realizar modificaciones sustanciales en los establecimientos o instalaciones cuando dichas modificaciones presupongan el otorgamiento de una nueva licencia, certificado de OCA o la presentación de la oportuna declaración responsable ante el órgano competente.",
"infr": "Art. 51.2 Ley 14/2010",
"sanc": "Art. 51.2 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "reforma obras local licencia",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-3",
"grupo": "Graves (art. 51)",
"tit": "Actividad distinta de la autorizada",
"hechos": "La dedicación de los establecimientos e instalaciones a actividades distintas de las indicadas en la licencia, declaración responsable o documento certificado por el organismo de certificación administrativa (OCA).",
"infr": "Art. 51.3 Ley 14/2010",
"sanc": "Art. 51.3 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "actividad distinta bar discoteca licencia",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-4",
"grupo": "Graves (art. 51)",
"tit": "Puestos de venta o actividades sin procedimiento",
"hechos": "La instalación, dentro de los establecimientos o instalaciones de cualquier clase de puestos de venta o la ejecución de actividades recreativas o actividades socioculturales, sin seguir el procedimiento administrativo previsto para ello o cuando, habiéndose seguido, la realización o el desarrollo de tales actividades se efectúe al margen de las condiciones y requisitos normativamente establecidos.",
"infr": "Art. 51.4 Ley 14/2010",
"sanc": "Art. 51.4 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "puestos venta actividades",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-5",
"grupo": "Graves (art. 51)",
"tit": "Petardos, tracas o bengalas sin precauciones",
"hechos": "La explosión de petardos, tracas o luces de bengala, en la celebración de espectáculos o actividades, fuera de las ocasiones prevenidas o sin las precauciones necesarias.",
"infr": "Art. 51.5 Ley 14/2010",
"sanc": "Art. 51.5 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "petardos bengalas pirotecnia local",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-6",
"grupo": "Graves (art. 51)",
"tit": "Exceso de aforo sin grave riesgo",
"hechos": "El exceso de aforo permitido, cuando no suponga un grave riesgo para la seguridad de personas y bienes.",
"infr": "Art. 51.6 Ley 14/2010",
"sanc": "Art. 51.6 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "aforo exceso lleno gente",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48).",
"medidas": "Clausura, suspensión o prohibición inmediata posible: falta de licencia o autorización, falta de seguro o riesgo grave (arts. 43 y 44). La acuerda el órgano competente, no el agente."
},
{
"id": "EP-51-7",
"grupo": "Graves (art. 51)",
"tit": "Incumplir condiciones de seguridad y sanidad",
"hechos": "El incumplimiento de las condiciones de seguridad y sanidad establecidas en la normativa vigente y en las licencias o autorizaciones.",
"infr": "Art. 51.7 Ley 14/2010",
"sanc": "Art. 51.7 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "seguridad sanidad extintores",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48).",
"medidas": "Clausura, suspensión o prohibición inmediata posible: falta de licencia o autorización, falta de seguro o riesgo grave (arts. 43 y 44). La acuerda el órgano competente, no el agente."
},
{
"id": "EP-51-8",
"grupo": "Graves (art. 51)",
"tit": "Mal estado de instalaciones sin grave riesgo",
"hechos": "El mal estado en las instalaciones o servicios que no supongan un grave riesgo para la salud o seguridad del público o actuantes.",
"infr": "Art. 51.8 Ley 14/2010",
"sanc": "Art. 51.8 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "mal estado instalaciones",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-9",
"grupo": "Graves (art. 51)",
"tit": "Derecho de admisión arbitrario o discriminatorio",
"hechos": "El ejercicio del derecho de admisión de forma arbitraria, discriminatoria o abusiva o cuando se vulnere lo previsto en el artículo 14 de la Constitución española.",
"infr": "Art. 51.9 Ley 14/2010",
"sanc": "Art. 51.9 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "admision discriminacion portero racismo",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-10",
"grupo": "Graves (art. 51)",
"tit": "Sin servicio de admisión o con porteros no acreditados",
"hechos": "No establecer un servicio específico de admisión cuando se esté obligado a ello de acuerdo con la normativa vigente, o contratar, para este cometido, a personas que no hayan obtenido la correspondiente acreditación de acuerdo con lo previsto en la normativa vigente.",
"infr": "Art. 51.10 Ley 14/2010",
"sanc": "Art. 51.10 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "portero controlador acceso acreditacion seguridad",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-11",
"grupo": "Graves (art. 51)",
"tit": "Incumplir medidas o servicios de vigilancia obligatorios",
"hechos": "El incumplimiento de las medidas o servicios de vigilancia cuando sean obligatorios, de acuerdo con lo previsto en la normativa en vigor.",
"infr": "Art. 51.11 Ley 14/2010",
"sanc": "Art. 51.11 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "vigilancia seguridad privada",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-12",
"grupo": "Graves (art. 51)",
"tit": "Vender o servir alcohol a menores, o permitir su consumo",
"hechos": "La venta o suministro de bebidas alcohólicas a menores de 18 años, así como permitir su consumo en establecimiento público.",
"infr": "Art. 51.12 Ley 14/2010",
"sanc": "Art. 51.12 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "EEP_MENORES",
"claves": "alcohol menores servir vender copa",
"nota": "En sesiones de menores no se puede vender, servir, consumir ni exhibir ningún tipo de bebida alcohólica.",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-13",
"grupo": "Graves (art. 51)",
"tit": "Vender tabaco a menores",
"hechos": "La venta o suministro de tabaco a menores de 18 años.",
"infr": "Art. 51.13 Ley 14/2010",
"sanc": "Art. 51.13 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "EEP_MENORES",
"claves": "tabaco menores vender",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-14",
"grupo": "Graves (art. 51)",
"tit": "Admitir menores donde tienen prohibida la entrada",
"hechos": "La admisión o participación de menores en espectáculos públicos, actividades recreativas, actividades socioculturales y establecimientos públicos donde tengan prohibida su entrada, permanencia o intervención.",
"infr": "Art. 51.14 Ley 14/2010",
"sanc": "Art. 51.14 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "EEP_MENORES",
"claves": "menores discoteca entrada prohibida",
"nota": "Menores de 18: prohibidos en casinos, bingos y salones con máquinas de premio. Menores de 16: prohibidos en salas de fiesta, discotecas, salas de baile y pubs, salvo sesiones de menores autorizadas (de 14 a 18 años) (art. 34). El apartado 14.2 del texto consolidado repite este mismo hecho.",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-14.1",
"grupo": "Graves (art. 51)",
"tit": "Menores de 16 en conciertos sin seguridad ni autorización",
"hechos": "La admisión de menores de 16 años a salas de conciertos y espectáculos de música en directo cuando no se cumplan las medidas de seguridad adecuadas, sin la autorización del padre, madre, tutor o tutora legal, o no se dé cumplimiento a la normativa en lo referente a la protección del menor.",
"infr": "Art. 51.14.1 Ley 14/2010",
"sanc": "Art. 51.14.1 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "EEP_MENORES",
"claves": "menores concierto autorizacion padres",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-15",
"grupo": "Graves (art. 51)",
"tit": "Sesiones de menores sin cumplir requisitos",
"hechos": "El incumplimiento por parte de los establecimientos públicos que celebren sesiones para menores, de los requisitos relativos a horarios, publicidad y prohibiciones en materia de alcohol o tabaco, así como la dedicación del local a actividades distintas a dichas sesiones en el mismo o en diferente horario programado para ellas.",
"infr": "Art. 51.15 Ley 14/2010",
"sanc": "Art. 51.15 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "EEP_MENORES",
"claves": "sesion menores tardeo horario alcohol",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-16",
"grupo": "Graves (art. 51)",
"tit": "Publicidad que contraviene la ley (art. 34)",
"hechos": "La publicidad y promoción de los espectáculos públicos, actividades recreativas, actividades socioculturales y establecimientos públicos que contravengan lo dispuesto en esta ley y, en especial, lo indicado en el artículo 34.",
"infr": "Art. 51.16 Ley 14/2010",
"sanc": "Art. 51.16 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "publicidad promocion alcohol menores",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-17",
"grupo": "Graves (art. 51)",
"tit": "Suspender o alterar el espectáculo sin causa",
"hechos": "La suspensión o alteración del contenido de los espectáculos públicos, actividades, recreativas o actividades socioculturales sin causa justificada.",
"infr": "Art. 51.17 Ley 14/2010",
"sanc": "Art. 51.17 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "suspender cancelar espectaculo",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-18",
"grupo": "Graves (art. 51)",
"tit": "Incumplir el horario de apertura y cierre",
"hechos": "El incumplimiento del horario de apertura y cierre.",
"infr": "Art. 51.18 Ley 14/2010",
"sanc": "Art. 51.18 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "EEP_CIERRE",
"claves": "horario cierre fuera de hora abierto tarde",
"nota": "Horarios de 2026: Orden 3/2025 (ver pestaña Horarios). Tras la hora de cierre no puede entrar nadie ni servirse consumiciones, y deben apagarse la música y los rótulos exteriores.",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-19",
"grupo": "Graves (art. 51)",
"tit": "Publicidad engañosa",
"hechos": "La información, promoción o publicidad que pueda inducir a engaño o confusión en la capacidad electiva del público.",
"infr": "Art. 51.19 Ley 14/2010",
"sanc": "Art. 51.19 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "publicidad enganosa",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-20",
"grupo": "Graves (art. 51)",
"tit": "Público en el escenario con riesgo",
"hechos": "El acceso del público al escenario o lugar de actuación durante la celebración del espectáculo, salvo que esté previsto en la realización del mismo, cuando ello suponga un riesgo para la seguridad de las personas y bienes.",
"infr": "Art. 51.20 Ley 14/2010",
"sanc": "Art. 51.20 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "escenario publico riesgo",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-21",
"grupo": "Graves (art. 51)",
"tit": "Alteraciones del orden en el espectáculo o permitirlas",
"hechos": "Las alteraciones del orden que perturben el normal desarrollo del espectáculo o puedan producir situaciones de riesgo para el público, así como su permisividad.",
"infr": "Art. 51.21 Ley 14/2010",
"sanc": "Art. 51.21 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "peleas altercado orden local",
"resp": "Quien altera el orden y, si lo permite, el titular o prestador (art. 48.3)."
},
{
"id": "EP-51-22",
"grupo": "Graves (art. 51)",
"tit": "Negativa injustificada del artista a actuar",
"hechos": "La negativa a actuar por parte del artista sin causa justificada.",
"infr": "Art. 51.22 Ley 14/2010",
"sanc": "Art. 51.22 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "artista no actuar",
"resp": "El artista o actuante."
},
{
"id": "EP-51-23",
"grupo": "Graves (art. 51)",
"tit": "Provocación del artista al público",
"hechos": "La falta de respeto o provocación intencionada del artista hacia el público con riesgo de alterar el orden.",
"infr": "Art. 51.23 Ley 14/2010",
"sanc": "Art. 51.23 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "artista provocacion",
"resp": "El artista o actuante."
},
{
"id": "EP-51-24",
"grupo": "Graves (art. 51)",
"tit": "Portar armas u objetos peligrosos dentro del local",
"hechos": "Portar armas dentro de los establecimientos públicos sin la correspondiente autorización, u otros objetos que puedan usarse como tales.",
"infr": "Art. 51.24 Ley 14/2010",
"sanc": "Art. 51.24 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "armas navaja local discoteca",
"resp": "La persona que comete el hecho. El titular responde solidariamente si lo permite o tolera (art. 48.3)."
},
{
"id": "EP-51-25",
"grupo": "Graves (art. 51)",
"tit": "Reventa de entradas no autorizada",
"hechos": "La reventa de entradas no autorizada, la venta encubierta y el incumplimiento de las condiciones establecidas para su ejercicio.",
"infr": "Art. 51.25 Ley 14/2010",
"sanc": "Art. 51.25 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "reventa entradas",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-26",
"grupo": "Graves (art. 51)",
"tit": "Permitir el acceso con símbolos que inciten a la violencia o discriminación",
"hechos": "Permitir el acceso a los espectáculos públicos, actividades recreativas, actividades socioculturales y establecimientos públicos de personas que exhiban prendas, símbolos u objetos que inciten a realizar actividades contrarias a los derechos fundamentales reconocidos en la Constitución española y, en especial, que promuevan la violencia, la xenofobia o la discriminación de cualquier tipo.",
"infr": "Art. 51.26 Ley 14/2010",
"sanc": "Art. 51.26 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "simbolos nazis violencia ropa",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-27",
"grupo": "Graves (art. 51)",
"tit": "Ceder un local sin las medidas de seguridad",
"hechos": "El arrendamiento o cesión de establecimientos públicos para la celebración de espectáculos, actividades recreativas o actividades socioculturales sin que reúnan las medidas de seguridad exigidas por la legislación vigente.",
"infr": "Art. 51.27 Ley 14/2010",
"sanc": "Art. 51.27 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "alquiler local cesion fiesta privada",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-28",
"grupo": "Graves (art. 51)",
"tit": "Sin seguro de responsabilidad civil obligatorio",
"hechos": "El incumplimiento de la obligación de tener suscritos los contratos de seguro exigidos en la presente ley.",
"infr": "Art. 51.28 Ley 14/2010",
"sanc": "Art. 51.28 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "seguro responsabilidad civil poliza local bar discoteca establecimiento",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48).",
"medidas": "Clausura, suspensión o prohibición inmediata posible: falta de licencia o autorización, falta de seguro o riesgo grave (arts. 43 y 44). La acuerda el órgano competente, no el agente."
},
{
"id": "EP-51-29",
"grupo": "Graves (art. 51)",
"tit": "Incumplir la accesibilidad para personas con discapacidad",
"hechos": "El incumplimiento de las condiciones que garanticen la accesibilidad de las personas con discapacidad a los espectáculos públicos, actividades recreativas o actividades socioculturales y establecimientos públicos.",
"infr": "Art. 51.29 Ley 14/2010",
"sanc": "Art. 51.29 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "accesibilidad discapacidad",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-30",
"grupo": "Graves (art. 51)",
"tit": "Música o audiovisuales no contemplados en la licencia",
"hechos": "La utilización de medios sonoros o audiovisuales en los establecimientos públicos cuando no esté contemplado en la declaración responsable o en la licencia concedida.",
"infr": "Art. 51.30 Ley 14/2010",
"sanc": "Art. 51.30 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "EEP_CIERRE",
"claves": "musica television altavoces sin licencia bar",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-31",
"grupo": "Graves (art. 51)",
"tit": "Participar en bous al carrer sin condiciones físicas o psíquicas",
"hechos": "La participación en festejos taurinos tradicionales (bous al carrer) de personas que muestren falta de condiciones físicas o psíquicas. Se incluirá en este supuesto la manifiesta falta o disminución de las referidas condiciones provocada por motivo de ingestión de alcohol o de sustancias tóxicas.",
"infr": "Art. 51.31 Ley 14/2010",
"sanc": "Art. 51.31 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "bous al carrer toros borracho",
"resp": "La persona que comete el hecho. El titular responde solidariamente si lo permite o tolera (art. 48.3)."
},
{
"id": "EP-51-32",
"grupo": "Graves (art. 51)",
"tit": "Abrir sin declaración responsable o antes de un mes",
"hechos": "La celebración de espectáculos públicos, actividades recreativas o actividades socioculturales, o la apertura de establecimientos públicos, sin haber presentado ante el ayuntamiento la declaración responsable y toda o parte de la documentación exigida en el artículo 9 de esta ley, o iniciar la actividad antes de que transcurra el plazo de un mes desde la presentación de la declaración responsable.",
"infr": "Art. 51.32 Ley 14/2010",
"sanc": "Art. 51.32 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "declaracion responsable apertura",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48).",
"medidas": "Clausura, suspensión o prohibición inmediata posible: falta de licencia o autorización, falta de seguro o riesgo grave (arts. 43 y 44). La acuerda el órgano competente, no el agente."
},
{
"id": "EP-51-33",
"grupo": "Graves (art. 51)",
"tit": "Abrir sin certificado OCA o en contra de él",
"hechos": "La celebración de espectáculos públicos actividades recreativas, actividades socioculturales o la apertura de establecimientos públicos en contra o sin contar con el certificado emitido por un organismo de certificación administrativa (OCA), de acuerdo con lo indicado en esta ley.",
"infr": "Art. 51.33 Ley 14/2010",
"sanc": "Art. 51.33 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "oca certificado",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48).",
"medidas": "Clausura, suspensión o prohibición inmediata posible: falta de licencia o autorización, falta de seguro o riesgo grave (arts. 43 y 44). La acuerda el órgano competente, no el agente."
},
{
"id": "EP-51-34",
"grupo": "Graves (art. 51)",
"tit": "Actividad modificando las condiciones de la licencia, DR u OCA",
"hechos": "Prestar o efectuar actividades en contra o modificando las condiciones establecidas en la licencia de apertura, declaración responsable o certificación del OCA, cuando no supongan, en este último caso, una modificación sustancial.",
"infr": "Art. 51.34 Ley 14/2010",
"sanc": "Art. 51.34 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "condiciones licencia modificar",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-51-35",
"grupo": "Graves (art. 51)",
"tit": "Rostro cubierto en el local o permitirlo",
"hechos": "El incumplimiento de la obligación de mantener el rostro sustancialmente descubierto en los términos establecidos en la letra j del artículo 32.1 de esta ley, así como la permanencia en el establecimiento tras haber sido requerido para su desalojo por este motivo. Asimismo, constituirá infracción grave la permisividad, tolerancia o negligencia de los titulares o prestadores de la actividad a la hora de aplicar la reserva de admisión por esta misma causa, permitiendo el acceso o la estancia en el recinto de personas con el rostro sustancialmente cubierto.",
"infr": "Art. 51.35 Ley 14/2010",
"sanc": "Art. 51.35 Ley 14/2010",
"grav": "GRAVE",
"importe": "Multa de 601 a 30.000 € (acumulativamente hasta 300.000 €). Además, suspensión, clausura o inhabilitación de hasta 6 meses (art. 54.2).",
"prot": "INSPECCION",
"claves": "capucha pasamontanas mascara cara tapada rostro cubierto discoteca pub bar local",
"nota": "Añadido por la Ley 5/2026, de 31 de julio. Excepciones (art. 32.1 j): cobertura facial sanitaria, de prevención de riesgos laborales o en fiestas y actos culturales o tradicionales autorizados en que sea inherente el disfraz o la máscara.",
"resp": "La persona con el rostro cubierto y, por permitirlo, el titular o prestador (art. 51.35).",
"desde": "2026-08-11"
},
{
"id": "EP-52-1",
"grupo": "Muy graves (art. 52)",
"tit": "Permitir o tolerar actividades ilícitas (drogas)",
"hechos": "Permitir o tolerar actividades o acciones penalmente ilícitas o ilegales, especialmente en relación con el consumo o tráfico de drogas.",
"infr": "Art. 52.1 Ley 14/2010",
"sanc": "Art. 52.1 Ley 14/2010",
"grav": "MUY GRAVE",
"importe": "Multa de 30.001 a 60.000 € (acumulativamente hasta 600.000 €). Además, clausura, suspensión o inhabilitación de hasta 3 años, acumulativamente hasta 10 (art. 54.3).",
"prot": "INSPECCION",
"claves": "drogas trafico tolerar local",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-52-2",
"grupo": "Muy graves (art. 52)",
"tit": "Espectáculo sin licencia con grave riesgo",
"hechos": "La realización de espectáculos públicos, actividades recreativas o actividades socioculturales sin las preceptivas licencias o autorizaciones cuando se deriven situaciones de grave riesgo para las personas o bienes.",
"infr": "Art. 52.2 Ley 14/2010",
"sanc": "Art. 52.2 Ley 14/2010",
"grav": "MUY GRAVE",
"importe": "Multa de 30.001 a 60.000 € (acumulativamente hasta 600.000 €). Además, clausura, suspensión o inhabilitación de hasta 3 años, acumulativamente hasta 10 (art. 54.3).",
"prot": "INSPECCION",
"claves": "sin licencia riesgo grave",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48).",
"medidas": "Clausura, suspensión o prohibición inmediata posible: falta de licencia o autorización, falta de seguro o riesgo grave (arts. 43 y 44). La acuerda el órgano competente, no el agente."
},
{
"id": "EP-52-3",
"grupo": "Muy graves (art. 52)",
"tit": "Incumplir medidas de seguridad con grave riesgo",
"hechos": "El incumplimiento de las medidas de seguridad establecidas en la normativa vigente, o exigidas en la licencia, autorización e inspecciones, cuando ello suponga un grave riesgo para las personas o bienes.",
"infr": "Art. 52.3 Ley 14/2010",
"sanc": "Art. 52.3 Ley 14/2010",
"grav": "MUY GRAVE",
"importe": "Multa de 30.001 a 60.000 € (acumulativamente hasta 600.000 €). Además, clausura, suspensión o inhabilitación de hasta 3 años, acumulativamente hasta 10 (art. 54.3).",
"prot": "INSPECCION",
"claves": "seguridad grave riesgo",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48).",
"medidas": "Clausura, suspensión o prohibición inmediata posible: falta de licencia o autorización, falta de seguro o riesgo grave (arts. 43 y 44). La acuerda el órgano competente, no el agente."
},
{
"id": "EP-52-4",
"grupo": "Muy graves (art. 52)",
"tit": "Exceso de aforo con grave riesgo",
"hechos": "La superación del aforo máximo autorizado, cuando suponga un grave riesgo para la seguridad de las personas o bienes.",
"infr": "Art. 52.4 Ley 14/2010",
"sanc": "Art. 52.4 Ley 14/2010",
"grav": "MUY GRAVE",
"importe": "Multa de 30.001 a 60.000 € (acumulativamente hasta 600.000 €). Además, clausura, suspensión o inhabilitación de hasta 3 años, acumulativamente hasta 10 (art. 54.3).",
"prot": "INSPECCION",
"claves": "aforo exceso peligro",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48).",
"medidas": "Clausura, suspensión o prohibición inmediata posible: falta de licencia o autorización, falta de seguro o riesgo grave (arts. 43 y 44). La acuerda el órgano competente, no el agente."
},
{
"id": "EP-52-5",
"grupo": "Muy graves (art. 52)",
"tit": "Incumplir la prohibición de un espectáculo",
"hechos": "El incumplimiento de las resoluciones administrativas de prohibición de espectáculos públicos, actividades recreativas o actividades socioculturales.",
"infr": "Art. 52.5 Ley 14/2010",
"sanc": "Art. 52.5 Ley 14/2010",
"grav": "MUY GRAVE",
"importe": "Multa de 30.001 a 60.000 € (acumulativamente hasta 600.000 €). Además, clausura, suspensión o inhabilitación de hasta 3 años, acumulativamente hasta 10 (art. 54.3).",
"prot": "INSPECCION",
"claves": "prohibicion espectaculo",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-52-6",
"grupo": "Muy graves (art. 52)",
"tit": "Reabrir un local clausurado o suspendido",
"hechos": "La reapertura de establecimientos afectados por resolución firme en vía administrativa de clausura o suspensión, mientras perdure la vigencia de tales medidas.",
"infr": "Art. 52.6 Ley 14/2010",
"sanc": "Art. 52.6 Ley 14/2010",
"grav": "MUY GRAVE",
"importe": "Multa de 30.001 a 60.000 € (acumulativamente hasta 600.000 €). Además, clausura, suspensión o inhabilitación de hasta 3 años, acumulativamente hasta 10 (art. 54.3).",
"prot": "INSPECCION",
"claves": "precinto clausura reabrir",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48).",
"medidas": "Clausura, suspensión o prohibición inmediata posible: falta de licencia o autorización, falta de seguro o riesgo grave (arts. 43 y 44). La acuerda el órgano competente, no el agente."
},
{
"id": "EP-52-7",
"grupo": "Muy graves (art. 52)",
"tit": "Espectáculos prohibidos por el art. 3",
"hechos": "La celebración de los espectáculos y actividades expresamente prohibidos en el artículo 3 de la presente ley.",
"infr": "Art. 52.7 Ley 14/2010",
"sanc": "Art. 52.7 Ley 14/2010",
"grav": "MUY GRAVE",
"importe": "Multa de 30.001 a 60.000 € (acumulativamente hasta 600.000 €). Además, clausura, suspensión o inhabilitación de hasta 3 años, acumulativamente hasta 10 (art. 54.3).",
"prot": "INSPECCION",
"claves": "maltrato animal racismo violencia espectaculo prohibido",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48).",
"medidas": "Clausura, suspensión o prohibición inmediata posible: falta de licencia o autorización, falta de seguro o riesgo grave (arts. 43 y 44). La acuerda el órgano competente, no el agente."
},
{
"id": "EP-52-8",
"grupo": "Muy graves (art. 52)",
"tit": "Incumplir medidas de evacuación con grave riesgo",
"hechos": "El incumplimiento de las medidas de evacuación de las personas en los establecimientos públicos que disminuyan gravemente el grado de seguridad exigible para las personas y bienes.",
"infr": "Art. 52.8 Ley 14/2010",
"sanc": "Art. 52.8 Ley 14/2010",
"grav": "MUY GRAVE",
"importe": "Multa de 30.001 a 60.000 € (acumulativamente hasta 600.000 €). Además, clausura, suspensión o inhabilitación de hasta 3 años, acumulativamente hasta 10 (art. 54.3).",
"prot": "INSPECCION",
"claves": "salida emergencia evacuacion bloqueada",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48).",
"medidas": "Clausura, suspensión o prohibición inmediata posible: falta de licencia o autorización, falta de seguro o riesgo grave (arts. 43 y 44). La acuerda el órgano competente, no el agente."
},
{
"id": "EP-52-9",
"grupo": "Muy graves (art. 52)",
"tit": "Negar el acceso a agentes o inspectores o no colaborar",
"hechos": "Negar el acceso al establecimiento o recinto a los agentes de la autoridad o funcionarios inspectores que se encuentren en el ejercicio de su cargo, así como la negativa a colaborar con los mismos en el ejercicio de sus funciones.",
"infr": "Art. 52.9 Ley 14/2010",
"sanc": "Art. 52.9 Ley 14/2010",
"grav": "MUY GRAVE",
"importe": "Multa de 30.001 a 60.000 € (acumulativamente hasta 600.000 €). Además, clausura, suspensión o inhabilitación de hasta 3 años, acumulativamente hasta 10 (art. 54.3).",
"prot": "INSPECCION",
"claves": "inspeccion negar entrada no deja entrar policia agentes inspectores colaborar",
"nota": "Valorar además la infracción del art. 36.6 LO 4/2015 o delito de desobediencia.",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-52-10",
"grupo": "Muy graves (art. 52)",
"tit": "Obtener la licencia con documentos falsos",
"hechos": "Obtener la correspondiente licencia de apertura o autorización mediante la aportación de documentos o datos no conformes con la realidad.",
"infr": "Art. 52.10 Ley 14/2010",
"sanc": "Art. 52.10 Ley 14/2010",
"grav": "MUY GRAVE",
"importe": "Multa de 30.001 a 60.000 € (acumulativamente hasta 600.000 €). Además, clausura, suspensión o inhabilitación de hasta 3 años, acumulativamente hasta 10 (art. 54.3).",
"prot": "INSPECCION",
"claves": "licencia falsa documentos",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
},
{
"id": "EP-52-11",
"grupo": "Muy graves (art. 52)",
"tit": "Abrir tras comprobarse falsedad en la documentación",
"hechos": "La apertura de establecimientos públicos una vez comprobada la falsedad de los datos, manifestaciones o documentos de carácter esencial presentados al ayuntamiento de acuerdo con lo establecido en los artículos 9 y 10 de esta ley.",
"infr": "Art. 52.11 Ley 14/2010",
"sanc": "Art. 52.11 Ley 14/2010",
"grav": "MUY GRAVE",
"importe": "Multa de 30.001 a 60.000 € (acumulativamente hasta 600.000 €). Además, clausura, suspensión o inhabilitación de hasta 3 años, acumulativamente hasta 10 (art. 54.3).",
"prot": "INSPECCION",
"claves": "falsedad documentacion apertura",
"resp": "El titular o prestador de la actividad; responde también de lo que hagan sus empleados si no lo previene (art. 48)."
}
];
  for (const r of ROWS) INFRACCIONES.push(Object.assign({ mod:"EEP", ambito:"AUT", norma:"LEP14", fuente:"LEY", proc:PROC }, r));
})();

PROTOCOLOS.INSPECCION = [
  "Identificarse como agentes y pedir la presencia del titular o encargado. Negar el acceso o no colaborar es muy grave (art. 52.9).",
  "Licencia, declaración responsable o certificado OCA: comprobar que existe, que está expuesta en lugar visible y que la actividad real coincide con la autorizada.",
  "Seguro de responsabilidad civil: póliza y recibo en vigor, con el capital mínimo que corresponde al aforo (art. 60 Decreto 143/2015).",
  "Carteles: horario de apertura y cierre, aforo, prohibición de entrada a menores cuando proceda, hojas de reclamaciones, datos de contacto del titular y condiciones de admisión.",
  "Hojas de reclamaciones: que existan y se faciliten al pedirlas.",
  "Aforo: contar o estimar el público y compararlo con el autorizado. Si el exceso supone grave riesgo, es muy grave (art. 52.4).",
  "Seguridad: salidas de emergencia libres y señalizadas, alumbrado de emergencia y extintores.",
  "Menores: comprobar edades (DNI) y la venta de alcohol o tabaco.",
  "Música: si la licencia no contempla equipo de sonido o audiovisual (art. 51.30); limitador-registrador cuando lo exija la Ordenanza de contaminación acústica.",
  "Servicio de admisión: si es obligatorio, que el personal esté acreditado (art. 51.10).",
  "Horario: comparar con el de la Orden de horarios del año (pestaña Horarios).",
  "Levantar acta con los hechos, entregar copia y recoger las manifestaciones del interesado (art. 41).",
  "Si hay posible delito (drogas, armas, lesiones), diligencias penales aparte (art. 57)."
];
PROTOCOLOS.EEP_MENORES = [
  "Identificar a los menores (DNI) y anotar la edad de cada uno.",
  "Menores de 18: prohibidos en casinos, bingos y salones con máquinas de premio (art. 34.1 a).",
  "Menores de 16: prohibidos en discotecas, salas de fiesta, salas de baile y pubs en su actividad ordinaria (art. 34.1 d).",
  "Sesiones de menores (14 a 18 años): autorizadas por la conselleria, de 17:00 a 22:00, con al menos 1 hora antes de la sesión de adultos, sin alcohol ni tabaco y con cartel visible desde fuera (arts. 150 y 151 Decreto 143/2015).",
  "Alcohol a menores: anotar qué se sirvió, quién lo sirvió y cómo se pagó. Intervenir la bebida si procede.",
  "Avisar a padres o tutores para que recojan a los menores."
];
PROTOCOLOS.EEP_CIERRE = [
  "Anotar la hora exacta de la comprobación y la hora de cierre que corresponde (Orden de horarios del año).",
  "Desde la hora de cierre: no puede entrar nadie ni servirse consumiciones; la música y las máquinas deben estar apagadas y los rótulos exteriores también (art. 156 Decreto 143/2015).",
  "Desalojo: luces generales encendidas y puertas abiertas; el local debe quedar vacío en 30 minutos como máximo (art. 156).",
  "Describir lo observado: público dentro, consumiciones, música, persianas a medio bajar, etc.",
  "Valorar también la Ordenanza de contaminación acústica si hay ruido hacia el exterior."
];

HORARIOS.push(
  { tema:"Establecimientos públicos 2026 (Orden 3/2025)", items:[
    ["Bares, cafeterías y restaurantes (grupo J)", "06:00 a 01:30."],
    ["Bares en tiendas de conveniencia (grupo K)", "08:00 a 03:00."],
    ["Pubs, karaokes y cafés concierto (grupo B)", "12:00 a 03:30 en municipios de más de 50.000 habitantes; el Ayuntamiento puede ampliarlo a 04:00. Locales de contenido erótico: siempre 03:30."],
    ["Discotecas, salas de baile y de fiesta (grupo I)", "17:00 a 07:30."],
    ["Salones de banquetes (grupo L)", "10:00 a 03:30."],
    ["Salas polivalentes (N) / salón-lounge (O)", "09:00 a 02:30 / 12:00 a 02:30."],
    ["Cines, teatros y salas de conciertos (grupo A)", "Desde las 10:00; la última sesión empieza como máximo a las 01:05."],
    ["Salones recreativos (C) / boleras y billares (G)", "08:00 a 01:00 / 10:00 a 01:00."],
    ["Gimnasios e instalaciones deportivas (grupo H)", "06:30 a 01:00. Gimnasios insonorizados: desde las 06:00."],
    ["Cibers (F) / ludotecas y parques acuáticos (E)", "10:00 a 24:00 / 09:00 a 24:00."],
    ["Museos, escape rooms y salas socioculturales (grupo D)", "09:00 a 01:00. Música en directo en salas socioculturales solo hasta las 22:00."],
    ["Nochevieja", "+90 minutos sobre el cierre (art. 2.4)."],
    ["5 enero, 8 octubre, 31 octubre y 24 diciembre", "+60 minutos sobre el cierre (art. 2.5)."],
    ["Ampliación municipal", "El Ayuntamiento puede añadir 1 hora por resolución motivada, salvo en las fechas anteriores (art. 10)."],
    ["Terrazas", "Nunca más allá del horario del local; el horario concreto lo fija el Ayuntamiento (art. 18)."],
    ["Sesiones de menores", "17:00 a 22:00, con al menos 1 hora de separación de la sesión de adultos (art. 151 Decreto 143/2015; art. 4 Orden)."],
    ["Después del cierre", "Nadie entra, no se sirve nada, música y rótulos apagados. Desalojo en 30 minutos como máximo. Entre cierre y apertura, 4 horas como mínimo (arts. 156 y 157 Decreto 143/2015)."]
  ]}
);

GLOSARIO.push(
  ["Declaración responsable (DR)", "Documento con el que el titular declara que cumple los requisitos para abrir. Con ella puede abrir sin esperar a la licencia, en los casos que prevé la ley (Ley 14/2010)."],
  ["OCA", "Organismo de certificación administrativa: entidad privada acreditada que certifica que el local cumple la normativa, para abrir por la vía de la DR."],
  ["Reserva de admisión", "Facultad del titular de impedir la entrada o permanencia por razones objetivas, por ejemplo llevar el rostro tapado (art. 33.1)."],
  ["Derecho de admisión", "Condiciones de acceso que fija el titular. Si difieren de las reglamentarias, deben estar visadas por la Generalitat y expuestas a la entrada (art. 33.2)."],
  ["Servicio específico de admisión", "Personal acreditado (porteros o controladores) que el local debe tener cuando lo exige el reglamento (art. 33.5)."],
  ["Sesión de menores", "Sesión autorizada para jóvenes de 14 a 18 años en pubs, discotecas o salas de baile, de 17:00 a 22:00 y sin alcohol ni tabaco."],
  ["Hora de cierre", "Momento en que cesa toda actividad y empieza el desalojo, que debe terminar en 30 minutos como máximo (art. 156 Decreto 143/2015)."],
  ["Aforo", "Número máximo de personas autorizado. Figura en la licencia o en la DR y determina el capital mínimo del seguro."]
);

// =====================================================================
//  MÓDULO OCUPACIÓN DE INMUEBLES — Código Penal y LECrim (textos consolidados BOE)
//  Tipos: texto literal de los arts. 202, 203, 245, 255 y 172 CP.
// =====================================================================
NORMAS.CP = {
  nombre: "Código Penal (LO 10/1995)",
  ambito: "EST",
  detalle: "Allanamiento de morada (art. 202), de domicilio de persona jurídica o local (art. 203), usurpación (art. 245), defraudación de fluidos (art. 255, modificado por la LO 1/2026) y coacciones (art. 172). La reforma antiokupación que se tramita en el Congreso (2026) no está aprobada.",
  url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444"
};
NORMAS.LECRIM = {
  nombre: "Ley de Enjuiciamiento Criminal",
  ambito: "EST",
  detalle: "Detención (arts. 490, 492 y 495), entrada y registro (arts. 545 a 554) y juicio rápido (art. 795). Desde el 03/04/2025 el allanamiento y la usurpación pueden ir por juicio rápido (LO 1/2025).",
  url: "https://www.boe.es/buscar/act.php?id=BOE-A-1882-6036"
};
FUENTES.CP = "Texto literal del Código Penal (BOE, texto consolidado)";
MODULOS.OCU = { nombre: "Ocupación de inmuebles (Código Penal)", listo: true };
(function () {
const PROC = "Atestado al Juzgado de guardia. Puede tramitarse por juicio rápido (art. 795 LECrim) si hay detenido o persona citada ante el Juzgado de guardia y la instrucción es sencilla.";
const DET_MG = "Delito menos grave. En flagrancia es obligado detener (arts. 490.2 y 492.1 LECrim) y se puede entrar en el lugar para hacerlo sin orden judicial, dando cuenta inmediata al juez (art. 553 LECrim).";
const DET_L = "Delito leve: no se detiene, salvo que la persona no tenga domicilio conocido ni dé fianza bastante (art. 495 LECrim). Identificar y citar ante el Juzgado de guardia.";
const ROWS = [
{ id:"OCU-202-1", grupo:"Allanamiento de morada", tit:"Allanamiento de morada: entrar o quedarse en una vivienda ajena habitada",
  hechos:"El particular que, sin habitar en ella, entrare en morada ajena o se mantuviere en la misma contra la voluntad de su morador.",
  infr:"Art. 202.1 CP", sanc:"Art. 202.1 CP", grav:"DELITO MENOS GRAVE", importe:"Prisión de 6 meses a 2 años.",
  resp:"Quien entra o se mantiene en la morada.", medidas:DET_MG, prot:"OCU_ENTRADA",
  claves:"okupa okupas ocupacion ocupada allanamiento morada vivienda casa piso entrar segunda residencia vacaciones",
  nota:"Morada es el lugar donde su titular desarrolla su vida privada, aunque sea de forma ocasional: también la segunda residencia, la vivienda de vacaciones, una caravana o una habitación de hotel mientras está ocupada (STC 10/2002; STS 852/2014). Cuenta que haya vida privada (enseres, intención de volver), no cuánto tiempo lleva fuera el titular.\nEl delito se sigue cometiendo mientras los ocupantes permanecen dentro." },
{ id:"OCU-202-2", grupo:"Allanamiento de morada", tit:"Allanamiento de morada con violencia o intimidación",
  hechos:"Si el hecho se ejecutare con violencia o intimidación la pena será de prisión de uno a cuatro años y multa de seis a doce meses.",
  infr:"Art. 202.2 CP", sanc:"Art. 202.2 CP", grav:"DELITO MENOS GRAVE", importe:"Prisión de 1 a 4 años y multa de 6 a 12 meses.",
  resp:"Quien entra o se mantiene en la morada.", medidas:DET_MG, prot:"OCU_ENTRADA",
  claves:"okupa allanamiento morada violencia intimidacion amenazas fuerza vivienda" },
{ id:"OCU-203-1", grupo:"Allanamiento de local o domicilio de empresa", tit:"Entrar en oficina, despacho, sede de empresa o local fuera de horario",
  hechos:"El que entrare contra la voluntad de su titular en el domicilio de una persona jurídica pública o privada, despacho profesional u oficina, o en establecimiento mercantil o local abierto al público fuera de las horas de apertura.",
  infr:"Art. 203.1 CP", sanc:"Art. 203.1 CP", grav:"DELITO MENOS GRAVE", importe:"Prisión de 6 meses a 1 año y multa de 6 a 10 meses.",
  resp:"Quien entra contra la voluntad del titular.", medidas:DET_MG, prot:"OCUPACION",
  claves:"local comercio tienda oficina despacho empresa entrar cerrado fuera de horario ocupacion" },
{ id:"OCU-203-2", grupo:"Allanamiento de local o domicilio de empresa", tit:"Quedarse en oficina, despacho, sede de empresa o local fuera de horario",
  hechos:"El que se mantuviere contra la voluntad de su titular, fuera de las horas de apertura, en el domicilio de una persona jurídica pública o privada, despacho profesional u oficina, o en establecimiento mercantil o local abierto al público.",
  infr:"Art. 203.2 CP", sanc:"Art. 203.2 CP", grav:"DELITO LEVE", importe:"Multa de 1 a 3 meses.",
  resp:"Quien se mantiene contra la voluntad del titular.", medidas:DET_L, prot:"OCUPACION",
  claves:"local comercio tienda oficina quedarse permanecer cierre no quiere salir" },
{ id:"OCU-203-3", grupo:"Allanamiento de local o domicilio de empresa", tit:"Entrar o quedarse con violencia en oficina, despacho, empresa o local",
  hechos:"El que con violencia o intimidación entrare o se mantuviere contra la voluntad de su titular en el domicilio de una persona jurídica pública o privada, despacho profesional u oficina, o en establecimiento mercantil o local abierto al público.",
  infr:"Art. 203.3 CP", sanc:"Art. 203.3 CP", grav:"DELITO MENOS GRAVE", importe:"Prisión de 6 meses a 3 años.",
  resp:"Quien entra o se mantiene con violencia o intimidación.", medidas:DET_MG, prot:"OCUPACION",
  claves:"local oficina empresa violencia intimidacion entrar" },
{ id:"OCU-245-1", grupo:"Usurpación de inmuebles", tit:"Usurpación con violencia o intimidación",
  hechos:"Al que con violencia o intimidación en las personas ocupare una cosa inmueble o usurpare un derecho real inmobiliario de pertenencia ajena.",
  infr:"Art. 245.1 CP", sanc:"Art. 245.1 CP", grav:"DELITO MENOS GRAVE", importe:"Prisión de 1 a 2 años, según la utilidad obtenida y el daño causado, además de las penas por las violencias.",
  resp:"Quien ocupa el inmueble.", medidas:DET_MG, prot:"OCUPACION",
  claves:"okupa okupas usurpacion ocupacion violencia intimidacion inmueble vivienda vacia" },
{ id:"OCU-245-2", grupo:"Usurpación de inmuebles", tit:"Usurpación pacífica de vivienda o inmueble vacío (no morada)",
  hechos:"El que ocupare, sin autorización debida, un inmueble, vivienda o edificio ajenos que no constituyan morada, o se mantuviere en ellos contra la voluntad de su titular.",
  infr:"Art. 245.2 CP", sanc:"Art. 245.2 CP", grav:"DELITO LEVE", importe:"Multa de 3 a 6 meses.",
  resp:"Quien ocupa o se mantiene en el inmueble.", medidas:DET_L, prot:"OCUPACION",
  claves:"okupa okupas okupada usurpacion ocupacion pacifica vivienda vacia piso banco edificio nave solar",
  nota:"Delito leve por la pena (art. 13.4 CP).\nPara que sea delito, el Tribunal Supremo exige (STS 800/2014): ocupación con cierta vocación de permanencia, sin ningún título (si se le autorizó, aunque fuera temporalmente, es vía civil), voluntad contraria del titular (antes o después de ocupar) y que el ocupante sepa que el inmueble es ajeno.\nSi falta alguno de estos elementos: infracción leve del art. 37.7 LO 4/2015 (pestaña Seguridad ciudadana)." },
{ id:"OCU-255", grupo:"Otros delitos frecuentes", tit:"Enganche ilegal a la luz, el agua o el gas (defraudación de fluidos)",
  hechos:"El que cometiere defraudación utilizando energía eléctrica, gas, agua, telecomunicaciones u otro elemento, energía o fluido ajenos, valiéndose de mecanismos instalados para realizar la defraudación, alterando maliciosamente las indicaciones o aparatos contadores, o empleando cualesquiera otros medios clandestinos.",
  infr:"Art. 255 CP", sanc:"Art. 255 CP", grav:"DELITO MENOS GRAVE / DELITO LEVE", importe:"Multa de 3 a 12 meses. Si lo defraudado no pasa de 400 €: multa de 1 a 3 meses. Para abastecer un cultivo o laboratorio de droga: prisión de 6 a 18 meses o multa de 12 a 24 meses (art. 255.3, LO 1/2026).",
  resp:"Quien se beneficia del enganche o lo instala.", prot:"OCUPACION",
  claves:"enganche enganchado luz electricidad agua gas contador pinchar fraude suministro marihuana cultivo",
  nota:"Pedir a la compañía suministradora que compruebe la instalación y valore lo defraudado." },
{ id:"OCU-172", grupo:"Otros delitos frecuentes", tit:"Coacciones para impedir el disfrute de la vivienda",
  hechos:"El que, sin estar legítimamente autorizado, impidiere a otro con violencia hacer lo que la ley no prohíbe, o le compeliere a efectuar lo que no quiere, sea justo o injusto, cuando la coacción ejercida tuviera por objeto impedir el legítimo disfrute de la vivienda.",
  infr:"Art. 172.1 CP (párrafo tercero)", sanc:"Art. 172.1 CP", grav:"DELITO MENOS GRAVE", importe:"Prisión de 6 meses a 3 años o multa de 12 a 24 meses, en su mitad superior.",
  resp:"Quien coacciona (también puede ser el propietario o una empresa de desalojos).", medidas:DET_MG, prot:"OCUPACION",
  claves:"coacciones desokupa empresa desalojo echar inquilino cambiar cerradura cortar luz agua propietario acoso inmobiliario",
  nota:"Puede cometerlo el propietario que, en vez de acudir al juez, cambia la cerradura, corta los suministros o echa por la fuerza a quien vive en la vivienda, o la empresa que contrata para ello." }
];
  for (const r of ROWS) INFRACCIONES.push(Object.assign({ mod:"OCU", ambito:"EST", norma:"CP", fuente:"CP", proc:PROC, penal:true }, r));
})();

PROTOCOLOS.OCUPACION = [
  "Lo primero: ¿es MORADA? Es decir, ¿vive alguien allí o desarrolla allí su vida privada, aunque sea una segunda residencia? Preguntar al requirente y a los vecinos, y buscar enseres, suministros o empadronamiento.",
  "Si es morada y los ocupantes siguen dentro: allanamiento (art. 202 CP) flagrante. Es obligado detener y se puede entrar para hacerlo sin orden judicial (arts. 492 y 553 LECrim).",
  "Si no es morada (vivienda vacía, de un banco, en venta): usurpación (art. 245 CP). Comprobar los requisitos de la ficha (permanencia, sin título, oposición del titular, sabe que es ajena).",
  "Pedir al requirente la documentación de titularidad (escritura, nota simple, contrato de alquiler) y a los ocupantes cualquier título que aleguen (contrato, recibos). Describirlo en el atestado sin valorar si es válido: eso lo decide el juez.",
  "Identificar a todos los ocupantes (art. 16 LO 4/2015). Si hay menores o personas vulnerables, comunicarlo a servicios sociales.",
  "Usurpación sin violencia: no se detiene salvo que falte domicilio conocido y fianza (art. 495 LECrim). Atestado y citación ante el Juzgado de guardia para juicio rápido (art. 795 LECrim).",
  "Fuera de flagrancia, sin consentimiento ni orden judicial no se entra: la vivienda puede ser también domicilio de quien vive en ella. Una entrada ilegal es delito (art. 534 CP) y anula las pruebas.",
  "Valorar otros delitos: daños en puerta o cerradura (art. 263 CP), enganche a suministros (art. 255), amenazas o coacciones.",
  "Si no es delito: denuncia por la infracción leve del art. 37.7 LO 4/2015 e informar al titular de la vía civil (desahucio por precario o recuperación de la posesión, art. 250.1 LEC).",
  "No permitir desalojos por la fuerza por parte del propietario o de empresas: pueden ser coacciones (art. 172 CP)."
];
PROTOCOLOS.OCU_ENTRADA = [
  "Confirmar que es morada: alguien vive o desarrolla allí su vida privada, aunque sea una segunda residencia (enseres, suministros, empadronamiento, vecinos).",
  "Si los ocupantes siguen dentro, el allanamiento es flagrante: es obligado detener (art. 492 LECrim).",
  "Solo se entra en un domicilio con consentimiento del titular, con resolución judicial o en flagrante delito (art. 18.2 CE). También para evitar daños inminentes y graves en catástrofe, ruina o casos de extrema urgencia (art. 15.2 LO 4/2015).",
  "Consentimiento: de quien vive allí, libre, expreso y antes de entrar. Con varios moradores basta uno si los demás no se oponen. Si quien consiente está detenido, la jurisprudencia exige asistencia de abogado.",
  "Flagrancia: el delito se está cometiendo o se acaba de cometer, el autor está allí con pruebas de su participación y la intervención es urgente.",
  "Identificar a todos los ocupantes y, si hay menores o personas vulnerables, avisar a servicios sociales.",
  "Tras entrar por flagrancia, dar cuenta inmediata al juez de los motivos, el resultado y las personas detenidas (art. 553 LECrim).",
  "Si se entra por necesidad (art. 15.2 LO 4/2015), remitir el acta o atestado al juez sin dilación (art. 15.4)."
];

HORARIOS.push(
  { tema:"Ocupación de inmuebles: plazos", items:[
    ["Desalojo civil exprés (Ley 5/2018)", "Admitida la demanda, los ocupantes tienen 5 días para aportar un título. Si no lo hacen, el juez ordena la entrega inmediata de la vivienda (art. 441.1 bis LEC)."],
    ["Juicio rápido (LO 1/2025)", "Allanamiento (art. 202) y usurpación (art. 245) pueden tramitarse por juicio rápido desde el 03/04/2025 (art. 795 LECrim)."]
  ]}
);

GLOSARIO.push(
  ["Morada / domicilio", "Lugar donde una persona desarrolla su vida privada, aunque sea de forma ocasional: vivienda habitual, segunda residencia, caravana o habitación de hotel ocupada. No lo es el vehículo como medio de transporte."],
  ["Allanamiento / usurpación", "Allanamiento (art. 202 CP): la vivienda es morada de alguien, y se protege su intimidad. Usurpación (art. 245 CP): inmueble que no es morada de nadie, y se protege la propiedad."],
  ["Delito flagrante", "Se está cometiendo o se acaba de cometer y el autor es sorprendido en el acto, o perseguido o hallado justo después con efectos o vestigios del delito (art. 795.1.1.ª LECrim)."],
  ["Juicio rápido", "Procedimiento del art. 795 LECrim para delitos con atestado y persona detenida o citada ante el Juzgado de guardia. Incluye allanamiento y usurpación desde abril de 2025."],
  ["Desahucio por precario", "Vía civil para recuperar una vivienda ocupada sin título ni renta (art. 250.1.2.º LEC). La Ley 5/2018 añadió una vía rápida para personas físicas, entidades sin ánimo de lucro y vivienda social (art. 250.1.4.º LEC)."]
);

// =====================================================================
//  MÓDULO ANIMALES — PPP (Ley 50/1999 y RD 287/2002), Ley 2/2023 GV y delitos (arts. 340 bis y ter CP)
//  Hechos: texto literal (BOE consolidado), salvo las leves del RD 287/2002 (redacción propia).
// =====================================================================
NORMAS.L50 = {
  nombre: "Ley 50/1999 de animales potencialmente peligrosos y RD 287/2002",
  ambito: "EST",
  detalle: "Sigue vigente pese a la Ley 7/2023 de bienestar animal. Licencia municipal de 5 años, seguro de 120.000 €, microchip, registro, bozal y correa no extensible de menos de 2 m, un PPP por persona (arts. 3, 8 y 9 RD 287/2002). Multas: leves 150,25-300,51 €, graves 300,52-2.404,05 €, muy graves 2.404,06-15.025,30 € (art. 13). En la Comunitat Valenciana, el Decreto 145/2000 amplía la lista a 15 razas.",
  url: "https://www.boe.es/buscar/act.php?id=BOE-A-1999-24419"
};
NORMAS.LANI23 = {
  nombre: "Ley 2/2023 de protección, bienestar y tenencia de animales de compañía (Generalitat Valenciana)",
  ambito: "AUT",
  detalle: "Sustituye a la Ley 4/1994 (derogada el 15/03/2023). Multas: leves 100-3.000 € (o advertencia), graves 3.001-9.000 €, muy graves 9.001-45.000 € (art. 43). Sanciona el Ayuntamiento del lugar de los hechos (art. 51). Convive con la Ley estatal 7/2023 de bienestar animal. València aún aplica su ordenanza de 1990 y prepara una nueva (2026).",
  url: "https://www.boe.es/buscar/act.php?id=BOE-A-2023-7421"
};
MODULOS.ANI = { nombre: "Animales y perros peligrosos", listo: true };
(function () {
const ROWS = [
{
"id": "PPP-13-1a",
"mod": "ANI",
"ambito": "EST",
"norma": "L50",
"fuente": "LEY",
"grupo": "Perros potencialmente peligrosos (Ley 50/1999)",
"tit": "Abandonar un PPP o cualquier perro",
"hechos": "Abandonar un animal potencialmente peligroso, de cualquier especie y cualquier perro, entendiéndose por animal abandonado, tanto aquél que vaya preceptivamente identificado, como los que no lleven ninguna identificación sobre su origen o propietario, siempre que no vayan acompañados de persona alguna.",
"infr": "Art. 13.1 a) Ley 50/1999",
"sanc": "Art. 13.1 a) Ley 50/1999",
"grav": "MUY GRAVE",
"importe": "De 2.404,06 a 15.025,30 € (art. 13.5 Ley 50/1999). Posibles sanciones accesorias: confiscación, decomiso, esterilización o sacrificio del animal y suspensión de la licencia (art. 13.3).",
"resp": "Propietario o tenedor del animal y quien participe en el hecho (art. 13.8 Ley 50/1999).",
"prot": "MALTRATO",
"claves": "ppp perro potencialmente peligroso abandono abandonar perro suelto sin dueño",
"nota": "Si el abandono pone en peligro la vida o integridad del animal, puede ser delito (art. 340 ter CP). El abandono de animales de compañía también es infracción de la Ley 2/2023 de la Comunitat Valenciana (art. 42.3 e)."
},
{
"id": "PPP-13-1b",
"mod": "ANI",
"ambito": "EST",
"norma": "L50",
"fuente": "LEY",
"grupo": "Perros potencialmente peligrosos (Ley 50/1999)",
"tit": "Tener un perro potencialmente peligroso sin licencia",
"hechos": "Tener perros o animales potencialmente peligrosos sin licencia.",
"infr": "Art. 13.1 b) Ley 50/1999",
"sanc": "Art. 13.1 b) Ley 50/1999",
"grav": "MUY GRAVE",
"importe": "De 2.404,06 a 15.025,30 € (art. 13.5 Ley 50/1999). Posibles sanciones accesorias: confiscación, decomiso, esterilización o sacrificio del animal y suspensión de la licencia (art. 13.3).",
"resp": "Propietario o tenedor del animal y quien participe en el hecho (art. 13.8 Ley 50/1999).",
"prot": "PPP_CONTROL",
"claves": "ppp perro potencialmente peligroso sin licencia licencia caducada pitbull rottweiler",
"nota": "La licencia la da el Ayuntamiento de residencia y vale 5 años (art. 3 RD 287/2002). Si ha caducado, se tiene el perro sin licencia."
},
{
"id": "PPP-13-1c",
"mod": "ANI",
"ambito": "EST",
"norma": "L50",
"fuente": "LEY",
"grupo": "Perros potencialmente peligrosos (Ley 50/1999)",
"tit": "Vender o ceder un PPP a quien no tiene licencia",
"hechos": "Vender o transmitir por cualquier título un perro o animal potencialmente peligroso a quien carezca de licencia.",
"infr": "Art. 13.1 c) Ley 50/1999",
"sanc": "Art. 13.1 c) Ley 50/1999",
"grav": "MUY GRAVE",
"importe": "De 2.404,06 a 15.025,30 € (art. 13.5 Ley 50/1999). Posibles sanciones accesorias: confiscación, decomiso, esterilización o sacrificio del animal y suspensión de la licencia (art. 13.3).",
"resp": "Propietario o tenedor del animal y quien participe en el hecho (art. 13.8 Ley 50/1999).",
"prot": "PPP_CONTROL",
"claves": "ppp perro potencialmente peligroso vender regalar ceder traspasar venta"
},
{
"id": "PPP-13-1d",
"mod": "ANI",
"ambito": "EST",
"norma": "L50",
"fuente": "LEY",
"grupo": "Perros potencialmente peligrosos (Ley 50/1999)",
"tit": "Adiestrar animales para activar su agresividad",
"hechos": "Adiestrar animales para activar su agresividad o para finalidades prohibidas.",
"infr": "Art. 13.1 d) Ley 50/1999",
"sanc": "Art. 13.1 d) Ley 50/1999",
"grav": "MUY GRAVE",
"importe": "De 2.404,06 a 15.025,30 € (art. 13.5 Ley 50/1999). Posibles sanciones accesorias: confiscación, decomiso, esterilización o sacrificio del animal y suspensión de la licencia (art. 13.3).",
"resp": "Propietario o tenedor del animal y quien participe en el hecho (art. 13.8 Ley 50/1999).",
"prot": "PPP_CONTROL",
"claves": "ppp perro potencialmente peligroso adiestrar agresividad entrenar ataque pelea"
},
{
"id": "PPP-13-1e",
"mod": "ANI",
"ambito": "EST",
"norma": "L50",
"fuente": "LEY",
"grupo": "Perros potencialmente peligrosos (Ley 50/1999)",
"tit": "Adiestrar PPP sin certificado de capacitación",
"hechos": "Adiestrar animales potencialmente peligrosos por quien carezca del certificado de capacitación.",
"infr": "Art. 13.1 e) Ley 50/1999",
"sanc": "Art. 13.1 e) Ley 50/1999",
"grav": "MUY GRAVE",
"importe": "De 2.404,06 a 15.025,30 € (art. 13.5 Ley 50/1999). Posibles sanciones accesorias: confiscación, decomiso, esterilización o sacrificio del animal y suspensión de la licencia (art. 13.3).",
"resp": "Propietario o tenedor del animal y quien participe en el hecho (art. 13.8 Ley 50/1999).",
"prot": "PPP_CONTROL",
"claves": "ppp perro potencialmente peligroso adiestrador certificado capacitacion"
},
{
"id": "PPP-13-1f",
"mod": "ANI",
"ambito": "EST",
"norma": "L50",
"fuente": "LEY",
"grupo": "Perros potencialmente peligrosos (Ley 50/1999)",
"tit": "Peleas o exhibiciones para demostrar la agresividad",
"hechos": "La organización o celebración de concursos, ejercicios, exhibiciones o espectáculos de animales potencialmente peligrosos, o su participación en ellos, destinados a demostrar la agresividad de los animales.",
"infr": "Art. 13.1 f) Ley 50/1999",
"sanc": "Art. 13.1 f) Ley 50/1999",
"grav": "MUY GRAVE",
"importe": "De 2.404,06 a 15.025,30 € (art. 13.5 Ley 50/1999). Posibles sanciones accesorias: confiscación, decomiso, esterilización o sacrificio del animal y suspensión de la licencia (art. 13.3).",
"resp": "Propietario o tenedor del animal y quien participe en el hecho (art. 13.8 Ley 50/1999).",
"prot": "MALTRATO",
"claves": "ppp perro potencialmente peligroso peleas de perros exhibicion concurso",
"nota": "Las peleas pueden ser además delito de maltrato (art. 340 bis CP)."
},
{
"id": "PPP-13-2a",
"mod": "ANI",
"ambito": "EST",
"norma": "L50",
"fuente": "LEY",
"grupo": "Perros potencialmente peligrosos (Ley 50/1999)",
"tit": "PPP suelto o sin medidas para evitar que escape",
"hechos": "Dejar suelto un animal potencialmente peligroso o no haber adoptado las medidas necesarias para evitar su escapada o extravío.",
"infr": "Art. 13.2 a) Ley 50/1999",
"sanc": "Art. 13.2 a) Ley 50/1999",
"grav": "GRAVE",
"importe": "De 300,52 a 2.404,05 € (art. 13.5 Ley 50/1999). Posibles sanciones accesorias: confiscación, decomiso, esterilización o sacrificio del animal y suspensión de la licencia (art. 13.3).",
"resp": "Propietario o tenedor del animal y quien participe en el hecho (art. 13.8 Ley 50/1999).",
"prot": "PPP_CONTROL",
"claves": "ppp perro potencialmente peligroso suelto escapado sin correa jardin parcela",
"nota": "En finca, chalet, parcela, terraza o patio debe estar atado, salvo que haya un recinto con superficie, altura y cerramiento adecuados (art. 8.4 RD 287/2002)."
},
{
"id": "PPP-13-2b",
"mod": "ANI",
"ambito": "EST",
"norma": "L50",
"fuente": "LEY",
"grupo": "Perros potencialmente peligrosos (Ley 50/1999)",
"tit": "PPP sin identificar (sin microchip)",
"hechos": "Incumplir la obligación de identificar el animal.",
"infr": "Art. 13.2 b) Ley 50/1999",
"sanc": "Art. 13.2 b) Ley 50/1999",
"grav": "GRAVE",
"importe": "De 300,52 a 2.404,05 € (art. 13.5 Ley 50/1999). Posibles sanciones accesorias: confiscación, decomiso, esterilización o sacrificio del animal y suspensión de la licencia (art. 13.3).",
"resp": "Propietario o tenedor del animal y quien participe en el hecho (art. 13.8 Ley 50/1999).",
"prot": "PPP_CONTROL",
"claves": "ppp perro potencialmente peligroso sin microchip chip identificar identificacion",
"nota": "Los PPP de la especie canina deben llevar microchip (art. 9 RD 287/2002)."
},
{
"id": "PPP-13-2c",
"mod": "ANI",
"ambito": "EST",
"norma": "L50",
"fuente": "LEY",
"grupo": "Perros potencialmente peligrosos (Ley 50/1999)",
"tit": "PPP sin inscribir en el Registro",
"hechos": "Omitir la inscripción en el Registro.",
"infr": "Art. 13.2 c) Ley 50/1999",
"sanc": "Art. 13.2 c) Ley 50/1999",
"grav": "GRAVE",
"importe": "De 300,52 a 2.404,05 € (art. 13.5 Ley 50/1999). Posibles sanciones accesorias: confiscación, decomiso, esterilización o sacrificio del animal y suspensión de la licencia (art. 13.3).",
"resp": "Propietario o tenedor del animal y quien participe en el hecho (art. 13.8 Ley 50/1999).",
"prot": "PPP_CONTROL",
"claves": "ppp perro potencialmente peligroso registro inscripcion rivia",
"nota": "El titular de la licencia debe pedir la inscripción en los 15 días siguientes a obtenerla (art. 6.2 Ley 50/1999)."
},
{
"id": "PPP-13-2d",
"mod": "ANI",
"ambito": "EST",
"norma": "L50",
"fuente": "LEY",
"grupo": "Perros potencialmente peligrosos (Ley 50/1999)",
"tit": "PPP en lugar público sin bozal o sin sujetar",
"hechos": "Hallarse el perro potencialmente peligroso en lugares públicos sin bozal o no sujeto con cadena.",
"infr": "Art. 13.2 d) Ley 50/1999",
"sanc": "Art. 13.2 d) Ley 50/1999",
"grav": "GRAVE",
"importe": "De 300,52 a 2.404,05 € (art. 13.5 Ley 50/1999). Posibles sanciones accesorias: confiscación, decomiso, esterilización o sacrificio del animal y suspensión de la licencia (art. 13.3).",
"resp": "Propietario o tenedor del animal y quien participe en el hecho (art. 13.8 Ley 50/1999).",
"prot": "PPP_CONTROL",
"claves": "ppp perro potencialmente peligroso sin bozal bozal suelto parque calle sin correa",
"nota": "El bozal es obligatorio siempre en la vía pública, aunque tenga test de socialización: el Decreto 16/2015 suprimió esa exención en la Comunitat Valenciana."
},
{
"id": "PPP-13-2e",
"mod": "ANI",
"ambito": "EST",
"norma": "L50",
"fuente": "LEY",
"grupo": "Perros potencialmente peligrosos (Ley 50/1999)",
"tit": "Transportar un PPP sin las precauciones debidas",
"hechos": "El transporte de animales potencialmente peligrosos con vulneración de lo dispuesto en el artículo 10 de esta Ley.",
"infr": "Art. 13.2 e) Ley 50/1999",
"sanc": "Art. 13.2 e) Ley 50/1999",
"grav": "GRAVE",
"importe": "De 300,52 a 2.404,05 € (art. 13.5 Ley 50/1999). Posibles sanciones accesorias: confiscación, decomiso, esterilización o sacrificio del animal y suspensión de la licencia (art. 13.3).",
"resp": "Propietario o tenedor del animal y quien participe en el hecho (art. 13.8 Ley 50/1999).",
"prot": "PPP_CONTROL",
"claves": "ppp perro potencialmente peligroso transporte coche vehiculo maletero"
},
{
"id": "PPP-13-2f",
"mod": "ANI",
"ambito": "EST",
"norma": "L50",
"fuente": "LEY",
"grupo": "Perros potencialmente peligrosos (Ley 50/1999)",
"tit": "Negarse a dar datos o dar documentación falsa sobre un PPP",
"hechos": "La negativa o resistencia a suministrar datos o facilitar la información requerida por las autoridades competentes o sus agentes, en orden al cumplimiento de funciones establecidas en esta Ley, así como el suministro de información inexacta o de documentación falsa.",
"infr": "Art. 13.2 f) Ley 50/1999",
"sanc": "Art. 13.2 f) Ley 50/1999",
"grav": "GRAVE",
"importe": "De 300,52 a 2.404,05 € (art. 13.5 Ley 50/1999). Posibles sanciones accesorias: confiscación, decomiso, esterilización o sacrificio del animal y suspensión de la licencia (art. 13.3).",
"resp": "Propietario o tenedor del animal y quien participe en el hecho (art. 13.8 Ley 50/1999).",
"prot": "PPP_CONTROL",
"claves": "ppp perro potencialmente peligroso negarse datos documentacion falsa no colabora"
},
{
"id": "PPP-8-1",
"mod": "ANI",
"ambito": "EST",
"norma": "L50",
"fuente": "PROPIA",
"grupo": "Perros potencialmente peligrosos (Ley 50/1999)",
"tit": "Conducir un PPP sin llevar la licencia ni el certificado del Registro",
"hechos": "Conducir por la vía pública un perro potencialmente peligroso sin llevar consigo la licencia administrativa ni la certificación de inscripción del animal en el Registro Municipal.",
"infr": "Art. 8.1 RD 287/2002",
"sanc": "Art. 13.4 Ley 50/1999",
"grav": "LEVE",
"importe": "De 150,25 a 300,51 € (art. 13.5 Ley 50/1999).",
"resp": "Propietario o tenedor del animal y quien participe en el hecho (art. 13.8 Ley 50/1999).",
"prot": "PPP_CONTROL",
"claves": "ppp perro potencialmente peligroso no lleva licencia papeles documentacion certificado registro",
"nota": "Redacción propia sobre el art. 8 RD 287/2002; se sanciona como leve por el art. 13.4 Ley 50/1999. Si en realidad no tiene licencia: muy grave (art. 13.1 b)."
},
{
"id": "PPP-8-3a",
"mod": "ANI",
"ambito": "EST",
"norma": "L50",
"fuente": "PROPIA",
"grupo": "Perros potencialmente peligrosos (Ley 50/1999)",
"tit": "Llevar más de un PPP a la vez",
"hechos": "Conducir por la vía pública más de un perro potencialmente peligroso por persona.",
"infr": "Art. 8.3 RD 287/2002",
"sanc": "Art. 13.4 Ley 50/1999",
"grav": "LEVE",
"importe": "De 150,25 a 300,51 € (art. 13.5 Ley 50/1999).",
"resp": "Propietario o tenedor del animal y quien participe en el hecho (art. 13.8 Ley 50/1999).",
"prot": "PPP_CONTROL",
"claves": "ppp perro potencialmente peligroso dos perros varios perros mas de uno",
"nota": "Redacción propia sobre el art. 8 RD 287/2002; se sanciona como leve por el art. 13.4 Ley 50/1999."
},
{
"id": "PPP-8-3b",
"mod": "ANI",
"ambito": "EST",
"norma": "L50",
"fuente": "PROPIA",
"grupo": "Perros potencialmente peligrosos (Ley 50/1999)",
"tit": "PPP con correa extensible o de 2 metros o más",
"hechos": "Conducir un perro potencialmente peligroso con correa o cadena extensible o de longitud igual o superior a dos metros.",
"infr": "Art. 8.3 RD 287/2002",
"sanc": "Art. 13.4 Ley 50/1999",
"grav": "LEVE",
"importe": "De 150,25 a 300,51 € (art. 13.5 Ley 50/1999).",
"resp": "Propietario o tenedor del animal y quien participe en el hecho (art. 13.8 Ley 50/1999).",
"prot": "PPP_CONTROL",
"claves": "ppp perro potencialmente peligroso correa extensible larga flexi",
"nota": "Redacción propia sobre el art. 8 RD 287/2002; se sanciona como leve por el art. 13.4 Ley 50/1999. Si el perro va sin sujetar: grave (art. 13.2 d)."
},
{
"id": "PPP-8-6",
"mod": "ANI",
"ambito": "EST",
"norma": "L50",
"fuente": "PROPIA",
"grupo": "Perros potencialmente peligrosos (Ley 50/1999)",
"tit": "No comunicar en 48 horas la pérdida o robo de un PPP",
"hechos": "No comunicar al Registro Municipal la sustracción o pérdida del animal en el plazo de cuarenta y ocho horas desde que se tuvo conocimiento.",
"infr": "Art. 8.6 RD 287/2002",
"sanc": "Art. 13.4 Ley 50/1999",
"grav": "LEVE",
"importe": "De 150,25 a 300,51 € (art. 13.5 Ley 50/1999).",
"resp": "Propietario o tenedor del animal y quien participe en el hecho (art. 13.8 Ley 50/1999).",
"prot": "PPP_CONTROL",
"claves": "ppp perro potencialmente peligroso perdida robo extravio comunicar",
"nota": "Redacción propia sobre el art. 8 RD 287/2002; se sanciona como leve por el art. 13.4 Ley 50/1999."
},
{
"id": "ANI-42-2-b",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: leves (Ley 2/2023)",
"tit": "No recoger los excrementos del perro",
"hechos": "No retirar los excrementos ni hacer la limpieza inmediata de aceras, paseos, jardines y, en general, espacios públicos o privados de uso común, de forma que se deje la vía pública en iguales condiciones en las que se encontraba antes del depósito de los excrementos.",
"infr": "Art. 42.2 b) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "LEVE",
"importe": "De 100 a 3.000 € (grado mínimo de 100 a 500 € o advertencia si no hubo dolo ni sanción en 3 años) (art. 43.2 a Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "CONTROL_ANI",
"claves": "animal perro gato mascota excrementos cacas heces recoger perro limpiar"
},
{
"id": "ANI-42-2-e",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: leves (Ley 2/2023)",
"tit": "No comunicar al registro el extravío o la muerte del animal",
"hechos": "No comunicar el extravío o la muerte de los animales al Registro Supramunicipal de Identificación de Animales de Compañía de la Comunitat Valenciana en los plazos establecidos en la presente ley.",
"infr": "Art. 42.2 e) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "LEVE",
"importe": "De 100 a 3.000 € (grado mínimo de 100 a 500 € o advertencia si no hubo dolo ni sanción en 3 años) (art. 43.2 a Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "CONTROL_ANI",
"claves": "animal perro gato mascota extravio perdida muerte comunicar registro rivia"
},
{
"id": "ANI-42-2-j",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: leves (Ley 2/2023)",
"tit": "No evitar que el animal intimide o suponga peligro",
"hechos": "No adoptar las medidas necesarias para evitar que la presencia, tenencia o circulación de los animales pueda intimidar o suponer peligro, amenaza, daños o perjuicios a personas, animales o cosas.",
"infr": "Art. 42.2 j) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "LEVE",
"importe": "De 100 a 3.000 € (grado mínimo de 100 a 500 € o advertencia si no hubo dolo ni sanción en 3 años) (art. 43.2 a Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "CONTROL_ANI",
"claves": "animal perro gato mascota peligro intimidar asustar perro agresivo ladra amenaza"
},
{
"id": "ANI-42-2-k",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: leves (Ley 2/2023)",
"tit": "No hacer las pruebas de sociabilidad requeridas",
"hechos": "No llevar a cabo pruebas de sociabilidad y educación cuando el carácter y comportamiento del animal así lo aconseje y sea requerido por las autoridades competentes.",
"infr": "Art. 42.2 k) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "LEVE",
"importe": "De 100 a 3.000 € (grado mínimo de 100 a 500 € o advertencia si no hubo dolo ni sanción en 3 años) (art. 43.2 a Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "CONTROL_ANI",
"claves": "animal perro gato mascota sociabilidad prueba educacion perro agresivo"
},
{
"id": "ANI-42-2-l",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: leves (Ley 2/2023)",
"tit": "Perro sin correa o con correa de 2 metros o más",
"hechos": "No llevar a cabo un acompañamiento adecuado de los animales por las vías públicas. Se desplazarán en todo momento por medio de una correa o similar, inferior a dos metros de longitud, para evitar daños o molestias, excepto los animales que hacen tareas o actividades específicas en el ejercicio de las mismas.",
"infr": "Art. 42.2 l) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "LEVE",
"importe": "De 100 a 3.000 € (grado mínimo de 100 a 500 € o advertencia si no hubo dolo ni sanción en 3 años) (art. 43.2 a Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "CONTROL_ANI",
"claves": "animal perro gato mascota sin correa suelto perro paseo correa larga"
},
{
"id": "ANI-42-2-m",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: leves (Ley 2/2023)",
"tit": "No mostrar la documentación del animal a los agentes",
"hechos": "No poner a disposición de la autoridad competente o de sus agentes la documentación de identificación de los animales que sea requerida y resulte obligatoria en cada caso.",
"infr": "Art. 42.2 m) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "LEVE",
"importe": "De 100 a 3.000 € (grado mínimo de 100 a 500 € o advertencia si no hubo dolo ni sanción en 3 años) (art. 43.2 a Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "CONTROL_ANI",
"claves": "animal perro gato mascota documentacion pasaporte cartilla papeles perro"
},
{
"id": "ANI-42-2-q",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: leves (Ley 2/2023)",
"tit": "No avisar de un animal herido o atropellado en la vía pública",
"hechos": "No comunicar al ayuntamiento o a las fuerzas y cuerpos de seguridad o protección civil la presencia de animales de compañía accidentados o heridos en la vía pública que sigan con vida.",
"infr": "Art. 42.2 q) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "LEVE",
"importe": "De 100 a 3.000 € (grado mínimo de 100 a 500 € o advertencia si no hubo dolo ni sanción en 3 años) (art. 43.2 a Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota atropellado herido animal aviso"
},
{
"id": "ANI-42-2-r",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: leves (Ley 2/2023)",
"tit": "Dejar un animal en un vehículo sin protección del sol o sin ventilación",
"hechos": "Dejar animales en vehículos estacionados o en cualquier otro lugar sin la protección adecuada frente a la exposición solar y/o sin la ventilación y temperatura adecuadas.",
"infr": "Art. 42.2 r) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "LEVE",
"importe": "De 100 a 3.000 € (grado mínimo de 100 a 500 € o advertencia si no hubo dolo ni sanción en 3 años) (art. 43.2 a Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota perro coche calor vehiculo encerrado sol"
},
{
"id": "ANI-42-2-h",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: leves (Ley 2/2023)",
"tit": "Tener más animales en casa de los que permite la ordenanza",
"hechos": "Mantener en el mismo domicilio un total de animales superior al que se determine a través de ordenanzas municipales.",
"infr": "Art. 42.2 h) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "LEVE",
"importe": "De 100 a 3.000 € (grado mínimo de 100 a 500 € o advertencia si no hubo dolo ni sanción en 3 años) (art. 43.2 a Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "CONTROL_ANI",
"claves": "animal perro gato mascota numero animales vivienda muchos perros"
},
{
"id": "ANI-42-2-t",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: leves (Ley 2/2023)",
"tit": "Otros incumplimientos leves de la ley de animales",
"hechos": "Cualquier otra actuación que suponga un incumplimiento de las obligaciones establecidas en esta ley, así como en cualquier otra disposición aplicable en materia de bienestar animal de los animales de compañía y que no esté calificada de grave o muy grave.",
"infr": "Art. 42.2 t) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "LEVE",
"importe": "De 100 a 3.000 € (grado mínimo de 100 a 500 € o advertencia si no hubo dolo ni sanción en 3 años) (art. 43.2 a Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "CONTROL_ANI",
"claves": "animal perro gato mascota incumplimiento obligacion animal"
},
{
"id": "ANI-42-3-c",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "Animal enfermo o herido sin asistencia veterinaria",
"hechos": "La tenencia de animales enfermos o heridos sin la asistencia o tratamientos veterinarios oportunos.",
"infr": "Art. 42.3 c) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota enfermo herido veterinario sin tratar"
},
{
"id": "ANI-42-3-d",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "Maltratar a un animal sin causarle lesiones invalidantes",
"hechos": "El maltrato de los animales siempre que no les cause daños o lesiones invalidantes o irreversibles.",
"infr": "Art. 42.3 d) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota maltrato pegar golpear patada perro gato"
},
{
"id": "ANI-42-3-e",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "Abandonar un animal de compañía",
"hechos": "El abandono de los animales de compañía.",
"infr": "Art. 42.3 e) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota abandono abandonar perro gato"
},
{
"id": "ANI-42-3-f",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "Tener un animal atado permanentemente",
"hechos": "Mantener animales de compañía atados permanentemente.",
"infr": "Art. 42.3 f) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota atado permanente cadena siempre todo el dia"
},
{
"id": "ANI-42-3-g",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "Tener un animal en instalaciones indebidas que afectan gravemente a su salud",
"hechos": "Mantenerlos en instalaciones indebidas desde el punto de vista higiénico-sanitario o inadecuadas para la práctica de los cuidados y la atención necesaria según sus necesidades físicas y etológicas, según raza y especie cuando esto afecte gravemente a su salud.",
"infr": "Art. 42.3 g) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota suciedad excrementos terraza balcon instalaciones"
},
{
"id": "ANI-42-3-h",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "No dar al animal comida ni agua suficientes",
"hechos": "No proporcionarles la alimentación y agua necesaria para su desarrollo normal cuando esto afecte gravemente a su salud.",
"infr": "Art. 42.3 h) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota sin comida sin agua desnutrido delgado"
},
{
"id": "ANI-42-3-m",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "Llevar un animal atado a un vehículo en marcha",
"hechos": "Llevar animales atados a vehículos de motor en marcha, o a cualquier otro medio de transporte que exceda de sus capacidades fisiológicas de desplazamiento y que perjudique su salud.",
"infr": "Art. 42.3 m) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota atado coche moto bici arrastrar"
},
{
"id": "ANI-42-3-n",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "Usar collares de estrangulamiento, de pinchos o eléctricos",
"hechos": "La utilización de collares de estrangulamiento, con pinchos o eléctricos que resulten dañinos a nivel físico o etológico para los animales de compañía (según 7.q).",
"infr": "Art. 42.3 n) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota collar pinchos electrico estrangulamiento"
},
{
"id": "ANI-42-3-r",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "Animal en vehículo al sol o sin ventilación con daño grave a su salud",
"hechos": "Dejar animales en vehículos estacionados o lugares con exposición solar sin protección o sin la ventilación y temperatura adecuada, de forma que afecte gravemente a su salud.",
"infr": "Art. 42.3 r) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota perro coche calor golpe de calor"
},
{
"id": "ANI-42-3-s",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "Tener un animal sin la licencia o permiso exigido",
"hechos": "La tenencia de animales de compañía sin las licencias y los permisos correspondientes en aquellos casos que sea requerida normativamente.",
"infr": "Art. 42.3 s) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "PPP_CONTROL",
"claves": "animal perro gato mascota sin licencia permiso ppp"
},
{
"id": "ANI-42-3-w",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "No identificar al animal tras el requerimiento",
"hechos": "El incumplimiento del requerimiento de obligación de identificación por parte del responsable legal de aquellos animales de compañía cuya identificación sea de carácter obligatorio.",
"infr": "Art. 42.3 w) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "CONTROL_ANI",
"claves": "animal perro gato mascota sin microchip chip requerimiento identificar"
},
{
"id": "ANI-42-3-mm",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "No identificar al animal (sin microchip)",
"hechos": "No identificar a los animales según el procedimiento establecido en la normativa aplicable.",
"infr": "Art. 42.3 mm) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "CONTROL_ANI",
"claves": "animal perro gato mascota sin microchip chip identificar perro gato"
},
{
"id": "ANI-42-3-x",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "Obstruir o no colaborar con la inspección o los agentes",
"hechos": "La oposición, obstrucción o resistencia a colaborar con la actuación inspectora o de control de las administraciones públicas o fuerzas y cuerpos de seguridad.",
"infr": "Art. 42.3 x) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "CONTROL_ANI",
"claves": "animal perro gato mascota obstruccion no colabora inspeccion agentes"
},
{
"id": "ANI-42-3-aa",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "Dar documentación o información falsa a los agentes",
"hechos": "Suministrar documentación o información falsa a los inspectores, a la administración pública o a las fuerzas y cuerpos de seguridad.",
"infr": "Art. 42.3 aa) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "CONTROL_ANI",
"claves": "animal perro gato mascota documentacion falsa datos falsos"
},
{
"id": "ANI-42-3-bb",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "Animal sin control en la vía pública que causa lesiones a personas",
"hechos": "Acceder y conducir animales a espacios y vías públicos sin el control adecuado conforme a la normativa y que ocasione daños y lesiones a las personas.",
"infr": "Art. 42.3 bb) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MORDEDURA",
"claves": "animal perro gato mascota mordedura mordisco muerde perro suelto lesiones persona"
},
{
"id": "ANI-42-3-ii",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "Vender o regalar animales a menores sin autorización",
"hechos": "La venta o donación a menores de dieciocho años sin la autorización de quienes tengan su patria potestad o custodia.",
"infr": "Art. 42.3 ii) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "CONTROL_ANI",
"claves": "animal perro gato mascota menores venta regalar"
},
{
"id": "ANI-42-3-jj",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "Venta ambulante de animales",
"hechos": "La venta ambulante de animales, excepto en concentraciones autorizadas para ello.",
"infr": "Art. 42.3 jj) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "CONTROL_ANI",
"claves": "animal perro gato mascota venta ambulante cachorros calle mercadillo"
},
{
"id": "ANI-42-3-ll",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: graves (Ley 2/2023)",
"tit": "No dar al animal atención, supervisión o compañía",
"hechos": "No proporcionar a los animales atención, supervisión, control y/o compañía, en especial a los animales gregarios, que en ningún caso podrán mantenerse aislados del ser humano u otros animales, y en general, no proporcionar una atención adecuada a las necesidades etológicas y físicas de la especie y de cada individuo.",
"infr": "Art. 42.3 ll) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "GRAVE",
"importe": "De 3.001 a 9.000 € (art. 43.2 b Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota solo aislado sin compania abandonado en casa"
},
{
"id": "ANI-42-4-e",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: muy graves (Ley 2/2023)",
"tit": "Maltrato con resultado de muerte o lesiones irreversibles",
"hechos": "El maltrato y agresiones a los animales cuando esto les ocasione la muerte o daños irreversibles o lesiones invalidantes.",
"infr": "Art. 42.4 e) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "MUY GRAVE",
"importe": "De 9.001 a 45.000 € (art. 43.2 c Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota maltrato muerte matar lesiones graves"
},
{
"id": "ANI-42-4-f",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: muy graves (Ley 2/2023)",
"tit": "Abandono con resultado de muerte o lesiones irreversibles",
"hechos": "El abandono de los animales cuando esto les ocasione la muerte o daños irreversibles o lesiones invalidantes.",
"infr": "Art. 42.4 f) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "MUY GRAVE",
"importe": "De 9.001 a 45.000 € (art. 43.2 c Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota abandono muerte"
},
{
"id": "ANI-42-4-g",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: muy graves (Ley 2/2023)",
"tit": "Manipular o falsear la identificación del animal",
"hechos": "La manipulación o el uso fraudulento de la identificación obligatoria, en cualquiera de sus elementos.",
"infr": "Art. 42.4 g) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "MUY GRAVE",
"importe": "De 9.001 a 45.000 € (art. 43.2 c Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "CONTROL_ANI",
"claves": "animal perro gato mascota microchip manipular falsear identificacion"
},
{
"id": "ANI-42-4-o",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: muy graves (Ley 2/2023)",
"tit": "Dar al animal drogas o sustancias que le causen sufrimiento",
"hechos": "Suministrar a los animales drogas, medicamentos o alimentos que puedan ocasionarles sufrimiento, trastornos graves que alteren su desarrollo físico natural o la muerte, excepto prescripción veterinaria en caso de necesidad.",
"infr": "Art. 42.4 o) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "MUY GRAVE",
"importe": "De 9.001 a 45.000 € (art. 43.2 c Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota drogas envenenar sustancias"
},
{
"id": "ANI-42-4-p",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: muy graves (Ley 2/2023)",
"tit": "Usar animales en peleas o espectáculos con crueldad",
"hechos": "La utilización de animales de compañía en espectáculos, peleas, fiestas populares y otras actividades que impliquen crueldad o maltrato o que puedan ocasionarles la muerte o daños irreversibles.",
"infr": "Art. 42.4 p) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "MUY GRAVE",
"importe": "De 9.001 a 45.000 € (art. 43.2 c Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota peleas de perros espectaculo crueldad"
},
{
"id": "ANI-42-4-q",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: muy graves (Ley 2/2023)",
"tit": "Incitar a un animal a atacar a personas u otros animales",
"hechos": "Incitar a los animales a acometer contra personas u otros animales, excepto los animales de la especie canina con funciones específicas.",
"infr": "Art. 42.4 q) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "MUY GRAVE",
"importe": "De 9.001 a 45.000 € (art. 43.2 c Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MORDEDURA",
"claves": "animal perro gato mascota azuzar incitar atacar perro ataque"
},
{
"id": "ANI-42-4-u",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: muy graves (Ley 2/2023)",
"tit": "Obstrucción grave a la inspección o a los agentes",
"hechos": "La oposición, obstrucción o falta de colaboración con la actuación inspectora o de control de las administraciones públicas o fuerzas y cuerpos de seguridad, cuando impida o dificulte gravemente su realización.",
"infr": "Art. 42.4 u) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "MUY GRAVE",
"importe": "De 9.001 a 45.000 € (art. 43.2 c Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "CONTROL_ANI",
"claves": "animal perro gato mascota obstruccion grave impide inspeccion"
},
{
"id": "ANI-42-4-aa",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: muy graves (Ley 2/2023)",
"tit": "Animal muerto por dejarlo en un vehículo al sol o sin ventilación",
"hechos": "Dejar animales en vehículos estacionados o lugares con exposición solar sin protección o sin la ventilación y temperatura adecuada, de forma que provoque la muerte del animal.",
"infr": "Art. 42.4 aa) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "MUY GRAVE",
"importe": "De 9.001 a 45.000 € (art. 43.2 c Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota perro muerto coche calor"
},
{
"id": "ANI-42-4-cc",
"mod": "ANI",
"ambito": "AUT",
"norma": "LANI23",
"fuente": "LEY",
"grupo": "Animales de compañía: muy graves (Ley 2/2023)",
"tit": "Adiestrar animales para la violencia o para peleas",
"hechos": "El adiestramiento de animales para su comportamiento violento o agresivo o su preparación para peleas.",
"infr": "Art. 42.4 cc) Ley 2/2023",
"sanc": "Art. 43.2 Ley 2/2023",
"grav": "MUY GRAVE",
"importe": "De 9.001 a 45.000 € (art. 43.2 c Ley 2/2023).",
"resp": "Responsable legal (propietario) o temporal del animal. Varios obligados responden solidariamente (art. 49.3 Ley 2/2023).",
"prot": "MALTRATO",
"claves": "animal perro gato mascota adiestrar peleas agresividad violento"
},
{
"id": "CP-340BIS-1",
"mod": "ANI",
"ambito": "EST",
"norma": "CP",
"fuente": "CP",
"penal": true,
"proc": "Atestado al Juzgado de guardia; informe veterinario (o de necropsia) y reportaje fotográfico. El Ayuntamiento suspende el expediente administrativo mientras haya procedimiento penal (art. 49.5 Ley 2/2023).",
"grupo": "Delitos de maltrato y abandono (Código Penal)",
"tit": "Maltrato animal con lesión que requiere tratamiento veterinario",
"hechos": "El que fuera de las actividades legalmente reguladas y por cualquier medio o procedimiento, incluyendo los actos de carácter sexual, cause a un animal doméstico, amansado, domesticado o que viva temporal o permanentemente bajo el control humano lesión que requiera tratamiento veterinario para el restablecimiento de su salud.",
"infr": "Art. 340 bis.1 CP",
"sanc": "Art. 340 bis.1 CP",
"grav": "DELITO MENOS GRAVE",
"importe": "Prisión de 3 a 18 meses o multa de 6 a 12 meses, e inhabilitación especial de 1 a 3 años para profesión relacionada con animales y para la tenencia de animales. En su mitad superior con agravantes (art. 340 bis.2): armas o medios peligrosos, ensañamiento, pérdida de un sentido u órgano, propietario o cuidador, ante menores, ánimo de lucro, para coaccionar a la pareja o expareja, en público o difundido por redes, veneno o explosivos.",
"resp": "Autor del hecho.",
"prot": "MALTRATO",
"claves": "maltrato animal delito pegar golpear lesiones herido veterinario",
"nota": "Sustituye al antiguo art. 337 CP, suprimido por la LO 3/2023 (en vigor desde el 18/04/2023).",
"medidas": "Delito menos grave: en flagrancia, detención (arts. 490 y 492 LECrim). Intervenir el animal y ponerlo a salvo (decomiso cautelar)."
},
{
"id": "CP-340BIS-3",
"mod": "ANI",
"ambito": "EST",
"norma": "CP",
"fuente": "CP",
"penal": true,
"proc": "Atestado al Juzgado de guardia; informe veterinario (o de necropsia) y reportaje fotográfico. El Ayuntamiento suspende el expediente administrativo mientras haya procedimiento penal (art. 49.5 Ley 2/2023).",
"grupo": "Delitos de maltrato y abandono (Código Penal)",
"tit": "Maltrato animal con resultado de muerte",
"hechos": "Cuando, con ocasión de los hechos previstos en el apartado primero de este artículo, se cause la muerte de un animal doméstico, amansado, domesticado o que viva temporal o permanentemente bajo el control humano.",
"infr": "Art. 340 bis.3 CP",
"sanc": "Art. 340 bis.3 CP",
"grav": "DELITO MENOS GRAVE",
"importe": "Prisión de 12 a 24 meses e inhabilitación especial de 2 a 4 años para profesión relacionada con animales y para la tenencia de animales. En su mitad superior con las agravantes del art. 340 bis.2.",
"resp": "Autor del hecho.",
"prot": "MALTRATO",
"claves": "maltrato animal delito muerte matar mata muerto envenenado perro gato",
"nota": "Si el animal ha muerto, pedir necropsia al centro veterinario municipal y unirla al atestado.",
"medidas": "Delito menos grave: en flagrancia, detención (arts. 490 y 492 LECrim). Intervenir el animal y ponerlo a salvo (decomiso cautelar)."
},
{
"id": "CP-340BIS-4",
"mod": "ANI",
"ambito": "EST",
"norma": "CP",
"fuente": "CP",
"penal": true,
"proc": "Atestado al Juzgado de guardia; informe veterinario (o de necropsia) y reportaje fotográfico. El Ayuntamiento suspende el expediente administrativo mientras haya procedimiento penal (art. 49.5 Ley 2/2023).",
"grupo": "Delitos de maltrato y abandono (Código Penal)",
"tit": "Maltrato animal sin lesiones que requieran tratamiento veterinario",
"hechos": "Si las lesiones producidas no requiriesen tratamiento veterinario o se hubiere maltratado gravemente al animal sin causarle lesiones.",
"infr": "Art. 340 bis.4 CP",
"sanc": "Art. 340 bis.4 CP",
"grav": "DELITO LEVE",
"importe": "Multa de 1 a 2 meses o trabajos en beneficio de la comunidad de 1 a 30 días, e inhabilitación especial de 3 meses a 1 año.",
"resp": "Autor del hecho.",
"prot": "MALTRATO",
"claves": "maltrato animal delito maltrato grave sin lesiones patada golpe",
"nota": "Delito leve: todas sus penas son leves según el art. 33.4 CP (multa de hasta 3 meses, trabajos en beneficio de la comunidad de 1 a 30 días e inhabilitación para animales de 3 meses a 1 año)."
,
"medidas": "Delito leve: no se detiene, salvo que la persona no tenga domicilio conocido ni dé fianza bastante (art. 495 LECrim). Identificar, citar ante el juzgado y, si hay urgencia, decomisar el animal (art. 46.2 Ley 2/2023)."},
{
"id": "CP-340TER",
"mod": "ANI",
"ambito": "EST",
"norma": "CP",
"fuente": "CP",
"penal": true,
"proc": "Atestado al Juzgado de guardia; informe veterinario (o de necropsia) y reportaje fotográfico. El Ayuntamiento suspende el expediente administrativo mientras haya procedimiento penal (art. 49.5 Ley 2/2023).",
"grupo": "Delitos de maltrato y abandono (Código Penal)",
"tit": "Abandono de un animal poniendo en peligro su vida",
"hechos": "Quien abandone a un animal vertebrado que se encuentre bajo su responsabilidad en condiciones en que pueda peligrar su vida o integridad.",
"infr": "Art. 340 ter CP",
"sanc": "Art. 340 ter CP",
"grav": "DELITO MENOS GRAVE",
"importe": "Multa de 1 a 6 meses o trabajos en beneficio de la comunidad de 31 a 90 días, e inhabilitación especial de 1 a 3 años.",
"resp": "Autor del hecho.",
"prot": "MALTRATO",
"claves": "maltrato animal delito abandono abandonar carretera atado contenedor",
"nota": "Delito menos grave: la pena alternativa de trabajos en beneficio de la comunidad de 31 a 90 días es menos grave (art. 33.3 l CP) y la inhabilitación de 1 a 3 años supera la leve (máximo 1 año, art. 33.4 c). Con penas alternativas se califica por la más grave.\nSustituye al antiguo art. 337 bis CP. Si el abandono no pone en peligro su vida o integridad: infracción administrativa (art. 42.3 e Ley 2/2023 o art. 13.1 a Ley 50/1999)."
,
"medidas": "Delito menos grave: en flagrancia, detención (arts. 490 y 492 LECrim). Poner a salvo al animal (decomiso, art. 46.2 Ley 2/2023)."}
];
const PROC50 = "Sanciona el Ayuntamiento (art. 13.7 Ley 50/1999 y art. 10 Decreto 145/2000). Si puede ser delito, se puede incautar el animal hasta que decida el juez, con traslado inmediato al juzgado (art. 13.10).";
const PROC23 = "Sanciona el Ayuntamiento donde se cometen los hechos (art. 51.1 Ley 2/2023). Si los hechos pueden ser delito, se pasan al juzgado o a la fiscalía y se suspende el expediente (art. 49.5).";
const MED23 = "Decomiso inmediato posible en caso de urgencia: maltrato activo o pasivo, lesiones, desnutrición, instalaciones con deficiencias muy graves o abandono (art. 46.2 Ley 2/2023). El Ayuntamiento debe confirmarlo en 15 días.";
const URG = /^ANI-42-(3-(c|d|e|f|g|h|m|r|ll)|4-(e|f|o|p|aa))$/;
  for (const r of ROWS) {
    const d = { mod:"ANI" };
    if (r.norma === "L50") d.proc = PROC50;
    if (r.norma === "LANI23") { d.proc = PROC23; if (URG.test(r.id)) d.medidas = MED23; }
    INFRACCIONES.push(Object.assign(d, r));
  }
})();

PROTOCOLOS.PPP_CONTROL = [
  "Comprobar si es PPP: una de las 15 razas del Decreto 145/2000 o sus cruces, un perro con todas las características físicas del anexo II, o un perro que haya protagonizado agresiones acreditadas.",
  "Pedir la licencia (municipal, 5 años) y el certificado de inscripción en el Registro: deben llevarse encima (art. 8.1 RD 287/2002).",
  "Comprobar bozal adecuado a la raza, correa o cadena no extensible de menos de 2 m y un solo PPP por persona (art. 8.2 y 8.3).",
  "Leer el microchip y consultarlo en RIVIA. Si no aparece, en REIAC (red nacional) y después en Europetnet o Petmaxx.",
  "Comprobar el seguro de responsabilidad civil (mínimo 120.000 €) y que la persona que lo conduce es mayor de edad.",
  "Si no hay licencia ni nadie con licencia que se haga cargo, contactar con los servicios municipales de recogida de animales para el depósito del perro.",
  "Excepciones: perros de FFCCSS, Policía Local, Fuerzas Armadas y seguridad privada autorizada (art. 1.2 Ley 50/1999), perros guía o de asistencia acreditados y rehalas de caza autorizadas."
];
PROTOCOLOS.CONTROL_ANI = [
  "Identificar a la persona responsable del animal (DNI).",
  "Leer el microchip y consultar RIVIA (o REIAC si no aparece). Pedir el pasaporte o la cartilla sanitaria y comprobar las vacunas.",
  "Correa o similar de menos de 2 m en la vía pública (art. 6.1 d Ley 2/2023).",
  "Valorar si el perro es PPP: entonces se aplica también la Ley 50/1999.",
  "Describir el hecho con precisión (lugar, animal, raza, color, número de chip) y aportar fotografías."
];
PROTOCOLOS.MORDEDURA = [
  "Seguridad primero: no acorralar al perro, movimientos lentos, no mirarlo fijamente, perfil lateral. Pedir que el dueño lo ate y le ponga el bozal. Si no hay dueño, avisar al servicio municipal de recogida.",
  "Atender a la persona o animal herido: lavar la herida con agua y jabón y trasladar al centro sanitario o veterinario si hace falta. Informar del derecho a denunciar.",
  "Identificar al perro (microchip, raza, fotografía o vídeo) y a su propietario. Comprobar vacunas y documentación.",
  "Identificar a los testigos y tomar manifestaciones a víctima, propietario y testigos.",
  "Levantar acta de mordedura y entregar copia al propietario. Advertirle de que el perro debe pasar una observación veterinaria de 14 días y de que tiene que entregar el informe en el Ayuntamiento en los 15 días siguientes (art. 9 Decreto 145/2000).",
  "Comunicar el hecho a Sanidad y pedir que el perro conste en RIVIA como PPP: los perros que han agredido pasan a ser PPP (art. 2.2 RD 287/2002; anexo II.5 Decreto 145/2000).",
  "Si el dueño azuzó al perro: lesiones dolosas (arts. 147 y siguientes CP). Si fue por descuido grave: valorar lesiones por imprudencia (art. 152 CP)."
];
PROTOCOLOS.MALTRATO = [
  "Acudir de inmediato. Identificar a quien avisa y recoger su manifestación por escrito.",
  "Inspección ocular: fotografías y vídeo del animal y del lugar (comida, agua, suciedad, sombra, cadena) y acta detallada.",
  "Si el animal está en mal estado, pedir un veterinario (municipal o de urgencias) y trasladarlo si hace falta.",
  "Leer el microchip y pedir la documentación sanitaria al responsable.",
  "Decomiso inmediato si hay urgencia: maltrato, lesiones, desnutrición, instalaciones muy deficientes o abandono (art. 46.2 Ley 2/2023).",
  "Domicilio: entrar solo con consentimiento, orden judicial, flagrante delito o para evitar daños inminentes y graves (art. 15.2 LO 4/2015). Si no, solicitar orden al juzgado de guardia.",
  "Si hay lesión que requiere veterinario o muerte: delito (art. 340 bis CP). Atestado con informe veterinario o necropsia, y remisión a la Fiscalía de Medio Ambiente.",
  "Animal muerto: trasladarlo al centro veterinario municipal para la necropsia y conservarlo refrigerado si no hay servicio en ese momento.",
  "Si no es delito: denuncia por la Ley 2/2023 (o Ley 50/1999 si es PPP)."
];

HORARIOS.push(
  { tema:"Animales: plazos", items:[
    ["Mordedura: observación veterinaria", "14 días tras la agresión; informe al Ayuntamiento en los 15 días siguientes (art. 9 Decreto 145/2000)."],
    ["PPP perdido o robado", "Comunicarlo al Registro Municipal en 48 horas (art. 8.6 RD 287/2002)."],
    ["Animal perdido o robado (general)", "Al veterinario o al registro en 72 horas y al Ayuntamiento en 48 horas; además, denuncia ante la policía (arts. 6.2 b y 13.5 Ley 2/2023)."],
    ["Licencia PPP", "Vale 5 años. Inscripción en el Registro en los 15 días siguientes a obtenerla (art. 6.2 Ley 50/1999)."],
    ["PPP de otra comunidad", "Debe inscribirse aquí si se queda más de 3 meses (art. 6.6 Ley 50/1999)."],
    ["Decomiso urgente", "El Ayuntamiento debe confirmarlo en 15 días (art. 46.3 Ley 2/2023)."]
  ]}
);

GLOSARIO.push(
  ["PPP", "Perro potencialmente peligroso. Necesita licencia municipal, seguro de 120.000 €, microchip, registro, bozal y correa no extensible de menos de 2 m, y una persona por perro."],
  ["Razas PPP en la Comunitat Valenciana", "American Staffordshire terrier, Staffordshire bull terrier, American pitbull terrier, Rottweiler, Dogo argentino, Fila brasileño, Tosa inu, Akita inu (también en la lista estatal), y además Bullmastiff, Bull terrier, Doberman, Mastín napolitano, Dogo de Burdeos, Presa canario y Presa mallorquín, y sus cruces (anexo II Decreto 145/2000)."],
  ["PPP por características", "Perro sin raza de la lista que reúne todas las características del anexo II: musculatura fuerte, pelo corto, perímetro torácico de 60 a 80 cm, altura de 50 a 70 cm, más de 20 kg, cabeza voluminosa y mandíbulas fuertes, etc."],
  ["PPP por agresión", "Cualquier perro que haya mordido o agredido a personas o animales de forma acreditada. En la Comunitat Valenciana puede perder esa condición tras adiestramiento e informe veterinario, si no es de raza PPP."],
  ["RIVIA / REIAC", "RIVIA: registro valenciano de identificación animal. REIAC: red española que indica en qué registro autonómico está un microchip. Para chips extranjeros: Europetnet o Petmaxx."],
  ["Microchip", "Cápsula del tamaño de un grano de arroz, normalmente en el lado izquierdo del cuello, con un código de 15 dígitos que se lee con lector."]
);

// =====================================================================
//  MÓDULO TARJETA PMR — Ordenanza de València (BOP 16/04/2019) y CP
//  Hechos: texto literal de la Ordenanza TMR (sede.valencia.es) y del Código Penal (BOE).
// =====================================================================
NORMAS.ORDTMR = {
  nombre: "Ordenanza de la tarjeta de estacionamiento para personas con movilidad reducida de València (Ordenanza TMR)",
  ambito: "MUN",
  detalle: "Aprobada el 28/03/2019, BOP n.º 74 de 16/04/2019, en vigor desde el 13/05/2019. Desarrolla el RD 1056/2014 y el Decreto 72/2016 del Consell (que sustituyó a la Orden de 2001). Multas: leves hasta 100 €, graves 101-200 €, muy graves 201-500 € (art. 20). Los incumplimientos del titular llevan además suspensión (hasta 3 o 6 meses) o cancelación de la tarjeta (art. 17).",
  url: "https://sede.valencia.es/sede/descarga/doc/DOCUMENT_1_20190001078166"
};
MODULOS.PMR = { nombre: "Tarjeta de estacionamiento PMR", listo: true };
(function () {
const PROC = "Sanciona la Junta de Gobierno Local; procedimiento de oficio, 6 meses para notificar (art. 22 Ordenanza TMR). La suspensión o cancelación de la tarjeta va por procedimiento contradictorio aparte (art. 18). Las infracciones de estacionamiento se denuncian por la normativa de tráfico (art. 20.4).";
const ROWS = [
{
"id": "TMR-19-3-e",
"mod": "PMR",
"ambito": "MUN",
"norma": "ORDTMR",
"fuente": "LEY",
"grupo": "Sanciones: infracciones (multa)",
"tit": "Usar la tarjeta sin llevar a la persona titular",
"hechos": "Utilización de una tarjeta de estacionamiento sin transportar efectivamente a persona con movilidad reducida titular de la misma.",
"infr": "Art. 19.3 e) Ordenanza TMR",
"sanc": "Art. 20.2 Ordenanza TMR",
"grav": "MUY GRAVE",
"importe": "Multa de 201 a 500 € (art. 20.2 Ordenanza TMR). Además, cancelación de la tarjeta (art. 17.7).",
"prot": "TMR",
"claves": "tarjeta pmr tmr minusvalido discapacidad movilidad reducida estacionamiento sin titular familiar abuelo padre no va prestada uso indebido",
"resp": "Quien utiliza la tarjeta; si es un incumplimiento de la persona titular, ella (art. 19.1 Ordenanza TMR).",
"nota": "Es también incumplimiento muy grave (art. 16.5 c): cancelación.\nSi el vehículo está en una plaza reservada sin la persona titular presente, la Policía Local debe hacer las comprobaciones para ver si el uso es correcto (art. 13.2).",
"medidas": "Vehículo no autorizado (art. 15.3): denunciar también el estacionamiento en plaza PMR o en zona regulada según corresponda (pestaña Tráfico o Movilidad)."
},
{
"id": "TMR-19-3-b",
"mod": "PMR",
"ambito": "MUN",
"norma": "ORDTMR",
"fuente": "LEY",
"grupo": "Sanciones: infracciones (multa)",
"tit": "Usar una tarjeta manipulada o falsificada",
"hechos": "Utilización de una tarjeta de estacionamiento manipulada o falsificada, sin perjuicio de lo establecido en el Código Penal en materia de falsificación de documento público.",
"infr": "Art. 19.3 b) Ordenanza TMR",
"sanc": "Art. 20.2 Ordenanza TMR",
"grav": "MUY GRAVE",
"importe": "Multa de 201 a 500 € (art. 20.2 Ordenanza TMR). Además, cancelación de la tarjeta (art. 17.7).",
"prot": "TMR",
"claves": "tarjeta pmr tmr minusvalido discapacidad movilidad reducida estacionamiento falsa falsificada manipulada alterada fecha",
"resp": "Quien utiliza la tarjeta; si es un incumplimiento de la persona titular, ella (art. 19.1 Ordenanza TMR).",
"nota": "Puede ser delito de falsedad en documento oficial (art. 392 CP): ver la ficha del delito.",
"medidas": "Retirada inmediata de la tarjeta por la Policía Local como prueba de la infracción (art. 23.1 Ordenanza TMR). Si el vehículo está en plaza PMR, además denuncia por estacionar en plaza reservada (pestaña Tráfico) y posible grúa."
},
{
"id": "TMR-19-3-c",
"mod": "PMR",
"ambito": "MUN",
"norma": "ORDTMR",
"fuente": "LEY",
"grupo": "Sanciones: infracciones (multa)",
"tit": "Usar una tarjeta anulada por pérdida, robo o destrucción",
"hechos": "Hacer uso de una tarjeta anulada por haberse declarado previamente como perdida, sustraída o destruida.",
"infr": "Art. 19.3 c) Ordenanza TMR",
"sanc": "Art. 20.2 Ordenanza TMR",
"grav": "MUY GRAVE",
"importe": "Multa de 201 a 500 € (art. 20.2 Ordenanza TMR). Además, cancelación de la tarjeta (art. 17.7).",
"prot": "TMR",
"claves": "tarjeta pmr tmr minusvalido discapacidad movilidad reducida estacionamiento anulada perdida robada sustraida",
"resp": "Quien utiliza la tarjeta; si es un incumplimiento de la persona titular, ella (art. 19.1 Ordenanza TMR).",
"medidas": "Retirada inmediata de la tarjeta por la Policía Local como prueba de la infracción (art. 23.1 Ordenanza TMR). Si el vehículo está en plaza PMR, además denuncia por estacionar en plaza reservada (pestaña Tráfico) y posible grúa."
},
{
"id": "TMR-19-3-d",
"mod": "PMR",
"ambito": "MUN",
"norma": "ORDTMR",
"fuente": "LEY",
"grupo": "Sanciones: infracciones (multa)",
"tit": "Usar una tarjeta suspendida o cancelada",
"hechos": "Utilización de tarjetas de estacionamiento mientras se encuentran suspendidas o cancelado su uso por incumplimiento de esta Ordenanza.",
"infr": "Art. 19.3 d) Ordenanza TMR",
"sanc": "Art. 20.2 Ordenanza TMR",
"grav": "MUY GRAVE",
"importe": "Multa de 201 a 500 € (art. 20.2 Ordenanza TMR). Además, cancelación de la tarjeta (art. 17.7).",
"prot": "TMR",
"claves": "tarjeta pmr tmr minusvalido discapacidad movilidad reducida estacionamiento suspendida cancelada",
"resp": "Quien utiliza la tarjeta; si es un incumplimiento de la persona titular, ella (art. 19.1 Ordenanza TMR).",
"medidas": "Retirada inmediata de la tarjeta por la Policía Local como prueba de la infracción (art. 23.1 Ordenanza TMR). Si el vehículo está en plaza PMR, además denuncia por estacionar en plaza reservada (pestaña Tráfico) y posible grúa."
},
{
"id": "TMR-19-3-f",
"mod": "PMR",
"ambito": "MUN",
"norma": "ORDTMR",
"fuente": "LEY",
"grupo": "Sanciones: infracciones (multa)",
"tit": "Usar la tarjeta de una persona fallecida",
"hechos": "Utilización de una tarjeta de estacionamiento extinguida por defunción de la persona titular.",
"infr": "Art. 19.3 f) Ordenanza TMR",
"sanc": "Art. 20.2 Ordenanza TMR",
"grav": "MUY GRAVE",
"importe": "Multa de 201 a 500 € (art. 20.2 Ordenanza TMR). Además, cancelación de la tarjeta (art. 17.7).",
"prot": "TMR",
"claves": "tarjeta pmr tmr minusvalido discapacidad movilidad reducida estacionamiento fallecido muerto difunto herederos",
"resp": "Quien utiliza la tarjeta; si es un incumplimiento de la persona titular, ella (art. 19.1 Ordenanza TMR).",
"nota": "Los herederos deben devolverla a la OMAD en el plazo de un mes desde la defunción (art. 13.5).",
"medidas": "Retirada inmediata de la tarjeta por la Policía Local como prueba de la infracción (art. 23.1 Ordenanza TMR). Si el vehículo está en plaza PMR, además denuncia por estacionar en plaza reservada (pestaña Tráfico) y posible grúa."
},
{
"id": "TMR-19-4-a",
"mod": "PMR",
"ambito": "MUN",
"norma": "ORDTMR",
"fuente": "LEY",
"grupo": "Sanciones: infracciones (multa)",
"tit": "Usar una tarjeta caducada",
"hechos": "El uso de una tarjeta de estacionamiento caducada sin que se haya presentado solicitud de renovación o bien si, presentada dicha solicitud, la resolución hubiera sido denegatoria.",
"infr": "Art. 19.4 a) Ordenanza TMR",
"sanc": "Art. 20.2 Ordenanza TMR",
"grav": "GRAVE",
"importe": "Multa de 101 a 200 € (art. 20.2 Ordenanza TMR). Además, suspensión de la tarjeta hasta 6 meses (art. 17.6).",
"prot": "TMR",
"claves": "tarjeta pmr tmr minusvalido discapacidad movilidad reducida estacionamiento caducada vencida fecha validez",
"resp": "Quien utiliza la tarjeta; si es un incumplimiento de la persona titular, ella (art. 19.1 Ordenanza TMR).",
"nota": "Si la renovación se pidió en plazo, la tarjeta sigue siendo válida hasta que se resuelva (art. 10 RD 1056/2014). Preguntar y comprobar antes de denunciar.",
"medidas": "Retirada inmediata de la tarjeta por la Policía Local como prueba de la infracción (art. 23.1 Ordenanza TMR). Si el vehículo está en plaza PMR, además denuncia por estacionar en plaza reservada (pestaña Tráfico) y posible grúa."
},
{
"id": "TMR-16-3-a",
"mod": "PMR",
"ambito": "MUN",
"norma": "ORDTMR",
"fuente": "LEY",
"grupo": "Incumplimientos (suspensión o cancelación de la tarjeta)",
"tit": "Tarjeta no visible desde el exterior o no exhibida al agente",
"hechos": "No situar adecuadamente la tarjeta de estacionamiento para que sea completamente visible y legible desde el exterior tal como se establece en el artículo 15.1.b) así como su no exhibición cuando sea requerido por la autoridad competente.",
"infr": "Art. 16.3 a) Ordenanza TMR",
"sanc": "Art. 17.5 Ordenanza TMR",
"grav": "LEVE",
"importe": "Suspensión de la tarjeta hasta 3 meses (art. 17.5). Multa de hasta 100 € solo si afecta a los derechos de otros titulares (art. 19.5).",
"prot": "TMR",
"claves": "tarjeta pmr tmr minusvalido discapacidad movilidad reducida estacionamiento no visible boca abajo tapada salpicadero",
"resp": "Quien utiliza la tarjeta; si es un incumplimiento de la persona titular, ella (art. 19.1 Ordenanza TMR)."
},
{
"id": "TMR-16-3-b",
"mod": "PMR",
"ambito": "MUN",
"norma": "ORDTMR",
"fuente": "LEY",
"grupo": "Incumplimientos (suspensión o cancelación de la tarjeta)",
"tit": "Usar una fotocopia de la tarjeta",
"hechos": "La utilización de una fotocopia de la tarjeta de estacionamiento, incumpliendo la condición de uso establecida en el artículo 13.1.",
"infr": "Art. 16.3 b) Ordenanza TMR",
"sanc": "Art. 17.5 Ordenanza TMR",
"grav": "LEVE",
"importe": "Suspensión de la tarjeta hasta 3 meses (art. 17.5). Multa de hasta 100 € solo si afecta a los derechos de otros titulares (art. 19.5).",
"prot": "TMR",
"claves": "tarjeta pmr tmr minusvalido discapacidad movilidad reducida estacionamiento fotocopia copia escaneada plastificada color",
"resp": "Quien utiliza la tarjeta; si es un incumplimiento de la persona titular, ella (art. 19.1 Ordenanza TMR).",
"nota": "Si la fotocopia está hecha para pasar por original (en color, plastificada), puede ser delito de falsedad en documento oficial (arts. 392.1 y 390.1.2.º CP; SAP Navarra, Sección 2.ª, 242/2014). Ver la ficha del delito.",
"medidas": "Retirada inmediata de la tarjeta por la Policía Local como prueba de la infracción (art. 23.1 Ordenanza TMR). Si el vehículo está en plaza PMR, además denuncia por estacionar en plaza reservada (pestaña Tráfico) y posible grúa."
},
{
"id": "TMR-16-4-e",
"mod": "PMR",
"ambito": "MUN",
"norma": "ORDTMR",
"fuente": "LEY",
"grupo": "Incumplimientos (suspensión o cancelación de la tarjeta)",
"tit": "No colaborar con los agentes o no identificarse con la tarjeta",
"hechos": "No colaborar o no permitir a los agentes de la autoridad realizar las comprobaciones pertinentes para el control y vigilancia de las tarjetas y de las reservas de estacionamiento, tal y como establece el artículo 15.1.c.",
"infr": "Art. 16.4 e) Ordenanza TMR",
"sanc": "Art. 17.6 Ordenanza TMR",
"grav": "GRAVE",
"importe": "Suspensión de la tarjeta hasta 6 meses (art. 17.6 Ordenanza TMR).",
"prot": "TMR",
"claves": "tarjeta pmr tmr minusvalido discapacidad movilidad reducida estacionamiento no colabora identificarse dni negarse",
"resp": "Quien utiliza la tarjeta; si es un incumplimiento de la persona titular, ella (art. 19.1 Ordenanza TMR).",
"nota": "Sin documento de identidad no se puede usar la tarjeta (art. 15.1 c). Los menores de 14 años pueden identificarse con el certificado de discapacidad."
},
{
"id": "TMR-16-4-b",
"mod": "PMR",
"ambito": "MUN",
"norma": "ORDTMR",
"fuente": "LEY",
"grupo": "Incumplimientos (suspensión o cancelación de la tarjeta)",
"tit": "Usar una tarjeta deteriorada que no permite identificarla",
"hechos": "Uso de una tarjeta de estacionamiento deteriorada, siempre que impida la identificación de ésta, así como su titularidad, tal como viene establecido en el artículo 13.1.",
"infr": "Art. 16.4 b) Ordenanza TMR",
"sanc": "Art. 17.6 Ordenanza TMR",
"grav": "GRAVE",
"importe": "Suspensión de la tarjeta hasta 6 meses (art. 17.6 Ordenanza TMR).",
"prot": "TMR",
"claves": "tarjeta pmr tmr minusvalido discapacidad movilidad reducida estacionamiento deteriorada rota borrosa ilegible",
"resp": "Quien utiliza la tarjeta; si es un incumplimiento de la persona titular, ella (art. 19.1 Ordenanza TMR)."
},
{
"id": "TMR-16-5-a",
"mod": "PMR",
"ambito": "MUN",
"norma": "ORDTMR",
"fuente": "LEY",
"grupo": "Incumplimientos (suspensión o cancelación de la tarjeta)",
"tit": "Ceder la tarjeta a otra persona",
"hechos": "La cesión de la tarjeta de estacionamiento a un tercero, por parte de la persona titular, bien sea de manera gratuita u onerosa, incumpliendo lo previsto en el artículo 15.1.a) al no haber custodiado la tarjeta de estacionamiento, velando por su correcta utilización, conforme a las condiciones de uso previstas en el artículo 13 de esta Ordenanza.",
"infr": "Art. 16.5 a) Ordenanza TMR",
"sanc": "Art. 17.7 Ordenanza TMR",
"grav": "MUY GRAVE",
"importe": "Cancelación de la tarjeta; podrá pedir otra pasado un año (art. 17.7 Ordenanza TMR).",
"prot": "TMR",
"claves": "tarjeta pmr tmr minusvalido discapacidad movilidad reducida estacionamiento ceder prestar vender familiar",
"resp": "Quien utiliza la tarjeta; si es un incumplimiento de la persona titular, ella (art. 19.1 Ordenanza TMR)."
},
{
"id": "TMR-CP-392",
"mod": "PMR",
"ambito": "EST",
"norma": "CP",
"fuente": "CP",
"penal": true,
"grupo": "Delito de falsedad",
"tit": "Falsificar o usar como original una tarjeta PMR falsa (fotocopia en color plastificada)",
"hechos": "El particular que cometiere en documento público, oficial o mercantil, alguna de las falsedades descritas en los tres primeros números del apartado 1 del artículo 390 [entre ellas, simulando un documento en todo o en parte, de manera que induzca a error sobre su autenticidad].",
"infr": "Arts. 392.1 y 390.1.2.º CP",
"sanc": "Art. 392.1 CP",
"grav": "DELITO MENOS GRAVE",
"importe": "Prisión de 6 meses a 3 años y multa de 6 a 12 meses.",
"resp": "Quien hace o encarga la falsificación. Quien solo la usa sabiendo que es falsa: art. 393 CP (pena inferior en grado, exige uso para perjudicar a otro).",
"medidas": "Delito menos grave: en flagrancia, detención (arts. 490 y 492 LECrim). Intervenir la tarjeta como prueba (art. 23 Ordenanza TMR) y enviar copia de lo actuado a la OMAD (art. 23.2).",
"proc": "Atestado al Juzgado de guardia, con la tarjeta intervenida y, si es posible, una tarjeta original para comparar. Copia a la OMAD.",
"prot": "TMR",
"claves": "tarjeta pmr tmr falsa falsificada fotocopia color plastificada falsedad documento oficial minusvalido",
"nota": "La Audiencia Provincial de Navarra (Sección 2.ª, sentencia 242/2014, de 22/12/2014) confirmó la condena por falsedad en documento oficial (arts. 392.1 y 390.1.2.º CP) a quien usaba una fotocopia en color plastificada de la tarjeta de su abuelo: lo que cuenta es el documento que se simula (oficial), no el medio usado.\nUna fotocopia evidente, que no simula ser el original, es un incumplimiento leve de la Ordenanza (art. 16.3 b)."
}
];
  for (const r of ROWS) INFRACCIONES.push(Object.assign({ proc: PROC }, r));
})();

// Mejorar la búsqueda de las infracciones de tráfico sobre plazas PMR
for (const i of INFRACCIONES) if (i.mod === "TRA" && /PERSONAS CON (DISCAPACIDAD|MOVILIDAD REDUCIDA)/i.test(i.hechos)) { i.claves = (i.claves || "") + " plaza plazas minusvalidos pmr reservada movilidad reducida"; i.prot = i.prot || "TMR"; }

PROTOCOLOS.TMR = [
  "Comprobar que la tarjeta es el original (no fotocopia), que está vigente (fecha de caducidad), que es legible y que está colocada en el salpicadero o el parabrisas, visible desde fuera (arts. 13.1 y 15.1 b).",
  "Revisar el anverso (símbolo de silla de ruedas, número, caducidad, entidad que la expide) y el reverso (foto, nombre y firma de la persona titular).",
  "Si la persona titular no está: hacer las comprobaciones (art. 13.2). Preguntar al conductor quién es el titular y dónde está, identificar a ambos y anotar sus manifestaciones. La tarjeta solo vale si la persona titular va en el vehículo o lo conduce.",
  "Consultar con la central si la tarjeta consta como anulada, suspendida, cancelada o de una persona fallecida.",
  "Retirar en el acto las tarjetas falsas, fotocopiadas, manipuladas, anuladas, suspendidas, caducadas o de personas fallecidas, levantar acta de intervención y enviarla a la OMAD (art. 23).",
  "Vehículo no autorizado (art. 15.3) en plaza PMR: denunciar además el estacionamiento en plaza reservada (art. 94.2 A RGC, pestaña Tráfico) y valorar la grúa.",
  "Fotocopia en color o plastificada que simula el original, o tarjeta falsificada: valorar delito de falsedad (art. 392 CP) y hacer atestado.",
  "Las tarjetas de otros ayuntamientos, comunidades o países de la UE son válidas en València con los mismos derechos y obligaciones (art. 12)."
];

HORARIOS.push(
  { tema:"Tarjeta PMR", items:[
    ["Plaza PMR en zona regulada (azul, naranja o verde)", "Hasta 8 horas y gratis con la tarjeta (art. 85 OM Movilidad, texto de 2019)."],
    ["Plaza PMR fuera de zona regulada", "Sin límite de tiempo (art. 85 OM Movilidad)."],
    ["Pérdida o robo de la tarjeta", "Comunicarlo de inmediato y como máximo en 1 mes; la tarjeta queda anulada (art. 15.2 Ordenanza TMR)."],
    ["Cambio de circunstancias", "Comunicarlo al Ayuntamiento en 15 días (art. 13.4)."],
    ["Fallecimiento de la persona titular", "Los herederos la devuelven a la OMAD en 1 mes (art. 13.5)."],
    ["Renovación en trámite", "Si se pidió en plazo, la tarjeta antigua sigue valiendo hasta que se resuelva (art. 10 RD 1056/2014)."]
  ]}
);

GLOSARIO.push(
  ["Tarjeta PMR (TMR)", "Tarjeta de estacionamiento para personas con movilidad reducida. Es personal e intransferible y solo vale si la persona titular va en el vehículo o lo conduce. Las de entidades de transporte colectivo van vinculadas a una matrícula."],
  ["Derechos con la tarjeta", "Estacionar en plazas PMR y en zona regulada, parar en cualquier lugar por el tiempo indispensable sin perjudicar a peatones ni al tráfico, y acceder a zonas restringidas a residentes si el destino está dentro (art. 14 Ordenanza TMR)."],
  ["Lo que la tarjeta no permite", "Estacionar en zonas o pasos peatonales, donde está prohibido parar, delante de vados o salidas de emergencia, en zonas acotadas por seguridad o reduciendo carriles (art. 14.2)."],
  ["Vehículo no autorizado", "El que no tiene tarjeta, la tiene suspendida o cancelada, usa la de una persona fallecida o hace un uso indebido de ella (art. 15.3 Ordenanza TMR)."],
  ["OMAD", "Oficina Municipal de Atención a la Diversidad Funcional: gestiona las tarjetas PMR en València."]
);

// =====================================================================
//  Nombres y orden de las secciones principales
// =====================================================================
MODULOS.TRA.nombre = "Tráfico";
MODULOS.SEC.nombre = "Seguridad ciudadana";
MODULOS.ACU.nombre = "Contaminación acústica (Ordenanza València)";
MODULOS.MOV.nombre = "Movilidad (Ordenanza València)";
MODULOS.EEP.nombre = "Establecimientos públicos";
MODULOS.ANI.nombre = "PPP y animales";
MODULOS.OCU.nombre = "Ocupación";
MODULOS.PMR.nombre = "TMR";

// Ficha de consulta: razas y características de los PPP
MODULOS.ANI.info = [{
  titulo: "Razas y características de los PPP",
  sub: "Qué perros son potencialmente peligrosos",
  bloques: [
    { t: "Razas PPP en la Comunitat Valenciana (anexo II.1 Decreto 145/2000)",
      p: "Son PPP los perros de estas razas y los cruces entre ellos o con otras razas que den una tipología similar:",
      l: ["American Staffordshire terrier", "Staffordshire bull terrier", "American pitbull terrier", "Rottweiler", "Dogo argentino", "Fila brasileño", "Tosa inu (japonés)", "Akita inu",
          "Bullmastiff", "Bull terrier", "Doberman", "Mastín napolitano", "Dogo de Burdeos", "Perro de presa canario", "Perro de presa mallorquín"],
      n: "Las 8 primeras son también las de la lista estatal (anexo I RD 287/2002). Las 7 últimas solo son PPP en la Comunitat Valenciana." },
    { t: "Perros mestizos o sin raza (anexo II.2 Decreto 145/2000)",
      p: "Son PPP los perros que, sin ser de esas razas ni sus cruces, reúnan TODAS estas características:",
      l: ["Fuerte musculatura, aspecto poderoso, robusto, configuración atlética, agilidad, vigor y resistencia.",
          "Marcado carácter y gran valor.",
          "Pelo corto.",
          "Perímetro torácico entre 60 y 80 cm, altura a la cruz entre 50 y 70 cm y peso superior a 20 kg.",
          "Cabeza voluminosa, cuboide, robusta, con cráneo ancho y grande y mejillas musculosas y abombadas. Mandíbulas grandes y fuertes, boca robusta, ancha y profunda.",
          "Cuello ancho, musculoso y corto.",
          "Pecho macizo, ancho, grande, profundo, costillas arqueadas y lomo musculado y corto.",
          "Extremidades anteriores paralelas, rectas y robustas y extremidades posteriores muy musculosas, con patas relativamente largas formando un ángulo moderado."],
      n: "La norma estatal (art. 2.1 b RD 287/2002) habla de «todas o la mayoría» de estas características; el Decreto valenciano exige la totalidad. Un perro de una raza que no está en la lista no es PPP aunque tenga alguna de estas características (anexo II.3)." },
    { t: "Perros que han agredido (anexo II.5 Decreto 145/2000; art. 2.2 RD 287/2002)",
      p: "Cualquier perro, sea de la raza que sea, es PPP si tiene una conducta marcadamente agresiva o ha mordido o agredido a personas o animales y la agresión se ha comunicado o puede acreditarse.",
      n: "Si no es de raza PPP ni reúne las características, puede perder esa condición tras un periodo de adiestramiento y un informe veterinario comunicados al Ayuntamiento (anexo II.6)." },
    { t: "No son PPP",
      l: ["Perros de las Fuerzas Armadas, FFCCSS, policías autonómicas, Policía Local y empresas de seguridad autorizadas (art. 1.2 Ley 50/1999).",
          "Perros guía o de asistencia acreditados, y los que están en formación (anexo II.4 Decreto 145/2000).",
          "Perros de rehalas de caza autorizadas como núcleo zoológico, con seguro de 120.000 €; no pueden circular por la vía pública (disposición adicional Decreto 145/2000)."] },
    { t: "Obligaciones en la vía pública (art. 8 RD 287/2002)",
      l: ["Llevar encima la licencia y el certificado de inscripción en el Registro.",
          "Bozal adecuado a la raza.",
          "Correa o cadena no extensible de menos de 2 metros.",
          "Un solo PPP por persona.",
          "Microchip (art. 9) y seguro de responsabilidad civil de 120.000 € como mínimo (art. 3.1 e)."] }
  ]
}];

// =====================================================================
//  GUÍA PROCESAL (sin infracciones: fichas de consulta). Fuente: LECrim, LO 6/1984 y Ley 4/2015 (BOE).
// =====================================================================
NORMAS.LECRIM.detalle = "Denuncia (arts. 259-269), atestado (arts. 284 y 292-297), detención y derechos del detenido (arts. 490-496 y 520), entrada y registro (arts. 545-554), juicio rápido (arts. 795-803) y juicio por delito leve (arts. 962-966). Desde el 03/04/2025 el allanamiento y la usurpación pueden ir por juicio rápido (LO 1/2025).";
NORMAS.HC = { nombre: "Ley Orgánica 6/1984, reguladora del procedimiento de «Habeas Corpus»", ambito: "EST",
  detalle: "Permite a cualquier persona detenida ilegalmente ser llevada de inmediato ante el juez. Resolución en 24 horas.", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1984-11620" };
NORMAS.EVD = { nombre: "Ley 4/2015, del Estatuto de la víctima del delito", ambito: "EST",
  detalle: "Derechos de toda víctima desde el primer contacto con las autoridades: entender y ser entendida, información, protección y participación en el proceso.", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2015-4606" };
MODULOS.PRO = { nombre: "Guía procesal", listo: true, info: [
 { titulo: "Detención y derechos del detenido", sub: "Art. 520 LECrim", bloques: [
   { t: "Plazos", l: ["Solo el tiempo estrictamente necesario para averiguar los hechos; como máximo 72 horas hasta la libertad o la puesta a disposición judicial (art. 520.1).",
      "En el atestado: lugar y hora de la detención y de la puesta a disposición judicial o en libertad.",
      "Delito leve: no se detiene, salvo que la persona no tenga domicilio conocido ni dé fianza bastante (art. 495)."] },
   { t: "Información de derechos (art. 520.2)", p: "Por escrito, de inmediato, en lenguaje sencillo y en una lengua que comprenda: hechos que se le atribuyen, motivos de la detención y estos derechos:",
     l: ["Guardar silencio, no contestar a alguna pregunta o declarar solo ante el juez.", "No declarar contra sí mismo ni confesarse culpable.",
         "Designar abogado y ser asistido sin demora (si no lo designa, de oficio).", "Acceder a lo esencial de las actuaciones para impugnar la detención.",
         "Que se comunique a un familiar o persona que elija la detención y el lugar de custodia (extranjeros: también al consulado).",
         "Llamar por teléfono a un tercero, en presencia de un agente.", "Visita y comunicación con las autoridades consulares.",
         "Intérprete gratuito (extranjeros, personas sordas o con dificultades del lenguaje).", "Reconocimiento por el médico forense.", "Solicitar asistencia jurídica gratuita."],
     n: "También se le informa del plazo máximo de detención y de cómo impugnarla (habeas corpus). Puede conservar la hoja de derechos todo el tiempo de la detención." },
   { t: "Abogado (art. 520.5 a 520.8)", l: ["Ningún agente puede recomendarle un abogado concreto.", "Se comunica de inmediato al Colegio de Abogados. El abogado debe llegar en un máximo de 3 horas desde el encargo.",
      "Puede entrevistarse en privado con el detenido antes de la declaración.", "Solo se puede renunciar al abogado si la detención es exclusivamente por delitos contra la seguridad del tráfico; la renuncia se puede revocar."] },
   { t: "Casos especiales", l: ["Menores: a disposición de la Sección de Menores de la Fiscalía y aviso a padres o tutores (art. 520.4).",
      "Personas con capacidad modificada judicialmente: información a su tutor o guardador y al Ministerio Fiscal.", "Extranjeros: comunicación al cónsul (art. 520.3)."] } ] },
 { titulo: "Habeas corpus", sub: "LO 6/1984", bloques: [
   { p: "Procedimiento para que una persona detenida ilegalmente sea llevada de inmediato ante el juez: detención sin causa legal o sin formalidades, por más tiempo del permitido o sin respetar sus derechos (art. 1)." },
   { t: "Quién puede pedirlo (art. 3)", l: ["La persona detenida, su cónyuge o pareja, descendientes, ascendientes o hermanos, y los representantes legales de menores.", "Su abogado.", "El Ministerio Fiscal y el Defensor del Pueblo.", "El juez, de oficio."] },
   { t: "Qué hacer si lo pide un detenido", l: ["Comunicarlo de inmediato al juez de guardia, sin valorar si procede o no (art. 5). No hacerlo puede acarrear responsabilidad penal y disciplinaria.",
      "La petición puede ser por escrito o de palabra y no necesita abogado (art. 4).", "Si el juez lo admite, hay que presentar al detenido ante él sin demora (art. 7). El juez resuelve en 24 horas."] } ] },
 { titulo: "Atestado", sub: "Arts. 284 y 292-297 LECrim", bloques: [
   { t: "Contenido (art. 292)", l: ["Los hechos averiguados, con la mayor exactitud.", "Las declaraciones e informes recibidos.", "Todas las circunstancias observadas que puedan ser prueba o indicio del delito.", "Informe de detenciones anteriores y requisitorias que consten en las bases de datos."] },
   { t: "Formalidades", l: ["Lo firma quien lo extiende; los testigos, peritos y presentes firman su parte o se hace constar por qué no (art. 293).",
      "No pueden pasar más de 24 horas sin dar conocimiento al juez o al fiscal de las diligencias practicadas (art. 295)."] },
   { t: "Autor desconocido (art. 284.2)", p: "El atestado se conserva a disposición del fiscal y del juez, sin enviarlo, salvo que:",
     l: ["Sean delitos contra la vida, la integridad física, la libertad o indemnidad sexuales, o relacionados con la corrupción.", "Se practique alguna diligencia pasadas 72 horas y tenga resultado.", "El fiscal o el juez pidan que se remita."],
     n: "Hay que informar al denunciante de que, si en 72 horas no se identifica al autor, no se remitirá al juzgado, aunque puede volver a denunciar ante la fiscalía o el juzgado." },
   { t: "Valor (art. 297)", p: "El atestado vale como denuncia. Las declaraciones firmadas de los agentes valen como testificales sobre hechos de conocimiento propio. Para que sirva de prueba hay que ratificarlo en el juicio, salvo los datos objetivos (planos, fotografías) y las pruebas técnicas como la alcoholemia." } ] },
 { titulo: "Juicio rápido", sub: "Arts. 795-796 LECrim", bloques: [
   { t: "Requisitos (art. 795.1)", l: ["Delito con prisión de hasta 5 años u otras penas de hasta 10 años.", "Atestado policial con la persona detenida y puesta a disposición del juzgado de guardia, o citada ante él.",
      "Y además: delito flagrante, o uno de estos delitos (violencia contra la pareja o familiares del art. 173.2 CP, hurto, robo, hurto y robo de uso de vehículos, seguridad vial, daños del art. 263, tráfico de drogas de menor gravedad del art. 368, propiedad intelectual flagrante, allanamiento de morada y usurpación), o un hecho de instrucción sencilla."] },
   { t: "Diligencias de la policía (art. 796.1)", l: ["Pedir el parte de asistencia médica del ofendido.", "Informar al denunciado de su derecho a comparecer con abogado (si no lo elige, se pide uno de oficio).",
      "Citar al denunciado no detenido ante el juzgado de guardia, con apercibimiento de las consecuencias de no ir.", "Citar a los testigos (los agentes que constan en el atestado no hace falta citarlos).",
      "Citar a la aseguradora o responsable civil si se conoce.", "Remitir al laboratorio las sustancias intervenidas.", "Alcoholemia y drogas según la normativa de seguridad vial.", "Pedir perito si un objeto no se puede llevar al juzgado para tasarlo."] },
   { t: "Citaciones", l: ["Día y hora coordinados con el juzgado de guardia (art. 796.2). Si es urgente, por cualquier medio, incluso verbal, dejando constancia (art. 796.3).",
      "Si el autor no está detenido pero se le puede identificar pronto, el atestado se envía en cuanto se le detenga o cite y, como máximo, en 5 días (art. 796.4)."] } ] },
 { titulo: "Juicio por delito leve", sub: "Arts. 962-966 LECrim", bloques: [
   { t: "Lesiones o maltrato de obra, hurto flagrante, amenazas, coacciones o injurias leves (art. 962)", l: ["Citar de inmediato ante el juzgado de guardia a ofendido, denunciante, denunciado y testigos, en la hora coordinada con el juzgado.",
      "Advertirles de que el juicio puede celebrarse en ese momento aunque no vayan y de que deben llevar sus pruebas.", "Pedirles correo electrónico y teléfono para las notificaciones.",
      "Al denunciado: informarle por escrito de los hechos y de su derecho a ir con abogado.", "Entregar el atestado al juzgado de guardia con las citaciones hechas."] },
   { t: "Otros delitos leves (art. 964)", p: "Atestado inmediato y envío sin demora al juzgado de guardia (salvo autor desconocido, art. 284.2), con el ofrecimiento de acciones al perjudicado y sus datos de contacto." },
   { t: "Recuerda", l: ["No hay detención por delito leve, salvo sin domicilio conocido ni fianza (art. 495).", "El juez puede archivar si es de muy escasa gravedad y no hay interés público; en los patrimoniales, si se reparó el daño y no hay denuncia (art. 963).",
      "Si no se celebra en la guardia, se señala en un máximo de 7 días (art. 965)."] } ] },
 { titulo: "Denuncia", sub: "Arts. 259-269 y 297 LECrim", bloques: [
   { l: ["Quien presencia un delito público debe denunciarlo de inmediato (art. 259).", "Quien conoce un delito por su cargo u oficio también está obligado (art. 262); en los empleados públicos, la omisión se comunica además a su superior.",
      "No están obligados: menores sin juicio suficiente o quien no goza de pleno uso de razón (art. 260), el cónyuge o pareja y los parientes cercanos del autor (art. 261), y abogados o religiosos por lo que conocen en su ejercicio (art. 263). Los familiares sí deben denunciar los delitos graves contra la vida, lesiones graves, maltrato habitual, delitos sexuales o trata cuando la víctima es menor o persona con discapacidad necesitada de especial protección (art. 261).",
      "El denunciante no tiene que probar los hechos ni querellarse (art. 264).", "La denuncia puede ser verbal o escrita y debe identificar al denunciante y narrar el hecho con detalle; si se conocen, también a los autores y testigos (art. 265).", "El atestado policial tiene valor de denuncia (art. 297)."] } ] },
 { titulo: "El policía como testigo", sub: "Arts. 410, 420 y 437 LECrim", bloques: [
   { l: ["Obligación de comparecer y declarar lo que se sepa cuando se cita en forma (art. 410).",
      "No ir sin causa o negarse a declarar: multa de 200 a 5.000 €; si persiste, conducción ante el juez y delito de obstrucción a la justicia o desobediencia grave (art. 420).",
      "Obligación de decir la verdad: faltar a ella es falso testimonio (art. 458 CP).",
      "No se puede leer la declaración, pero sí consultar algún apunte con datos difíciles de recordar (art. 437).",
      "La declaración por videoconferencia la acuerda el juez; el testigo no puede pedirla (art. 325)."] },
   { t: "Consejos prácticos (curso de referencia)", l: ["Si no puedes ir, avisa al juzgado con antelación y aporta justificante.", "No repases el atestado en la puerta de la sala; si no recuerdas un dato, dilo.", "Cuida la imagen y evita efusividades en los pasillos: la víctima o el acusado pueden estar cerca."] } ] },
 { titulo: "Derechos de la víctima", sub: "Ley 4/2015, Estatuto de la víctima", bloques: [
   { l: ["Derecho a entender y ser entendida: lenguaje claro y acompañamiento de una persona de su elección desde el primer contacto (art. 4).",
      "Información desde el primer contacto: asistencia y apoyo, cómo denunciar, asistencia jurídica, protección, indemnización, intérprete, y notificación de resoluciones si da un correo o dirección (art. 5).",
      "Si denuncia, se le entrega copia de la denuncia (art. 6).", "Puede ejercer la acción penal y civil.", "Derecho a protección de su vida, integridad, libertad, intimidad y dignidad, sobre todo al declarar."] } ] }
] };

// =====================================================================
//  MÓDULO DRONES — Ley 21/2003 de Seguridad Aérea (art. 45 ter, añadido por la Ley 8/2025),
//  RD 517/2024 y Reglamento de Ejecución (UE) 2019/947.
//  Hechos: redacción propia en estilo codificado a partir de esos textos.
// =====================================================================
NORMAS.LSA = {
  nombre: "Ley 21/2003 de Seguridad Aérea (infracciones con drones: art. 45 ter)",
  ambito: "EST",
  detalle: "La Ley 8/2025 (BOE 30/09/2025, en vigor desde el 20/10/2025) añadió el art. 45 ter, con infracciones propias de los drones (UAS): registro del operador, identificación de la aeronave, operaciones, formación y coordinación. Son leves, salvo que haya incidente grave, lesiones o daños (art. 44.2 y 44.3). Responde el operador (art. 52.1 k). Sanciona AESA (arts. 62 a 65). Multas (art. 55): leve, apercibimiento o 60 a 45.000 €; grave, 45.001 a 90.000 €; muy grave, 90.001 a 225.000 €. Prescripción de las infracciones: leves 1 año, graves 2, muy graves 3 (art. 60).",
  url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-13616"
};
NORMAS.RDUAS = {
  nombre: "Real Decreto 517/2024, régimen jurídico de los drones (UAS)",
  ambito: "EST",
  detalle: "En vigor desde el 25/06/2024. Seguro obligatorio (art. 8), zonas geográficas: prohibidas y restringidas (art. 37), militares y de seguridad del Estado (art. 38), infraestructuras críticas (art. 39), entornos urbanos (art. 40), aeródromos y helipuertos (art. 41) y espacio aéreo controlado (art. 42). Completa el Reglamento de Ejecución (UE) 2019/947, que fija las categorías abierta, específica y certificada.",
  url: "https://www.boe.es/buscar/act.php?id=BOE-A-2024-11377"
};
MODULOS.DRO = { nombre: "Drones", listo: true };
(function () {
const PROC = "Denuncia a AESA (Agencia Estatal de Seguridad Aérea), que incoa, instruye y sanciona (arts. 62 a 64 Ley 21/2003). Responde el OPERADOR del dron, que no siempre es quien lo pilota (art. 52.1 k). Plazo para resolver: 9 meses las leves, 12 las graves y 18 las muy graves (art. 65).";
const IMP = "Apercibimiento o multa de 60 a 45.000 € (art. 55.1 Ley 21/2003). Grave (45.001 a 90.000 €) o muy grave (90.001 a 225.000 €) si hay incidente, lesiones o daños (art. 44.2 y 44.3).";
const MED = "Ordenar el aterrizaje inmediato. Fotografiar el dron (número de operador, clase C0-C4, peso), el mando y la pantalla del vuelo. Las medidas cautelares sobre el dron las acuerda la Dirección de AESA (art. 63); solo se interviene en el acto si los hechos pueden ser delito.";
const NOTA_AGRAV = "Es leve por defecto. Pasa a GRAVE si causa un incidente grave, lesiones con baja de más de 7 días o daños de 5.000 a 15.000 € por perjudicado (art. 44.2), y a MUY GRAVE si causa un accidente, una muerte o daños de más de 15.000 € (art. 44.3). Describir siempre en la denuncia la gente, edificios y tráfico que había debajo.";
const ROWS = [
// --- Registro e identificación ---
{ id:"DRO-45T-A1", grupo:"Registro e identificación", tit:"Volar sin estar registrado como operador en AESA",
  hechos:"Operar un dron sin estar registrado como operador de UAS, estando obligado a ello.",
  infr:"Art. 14 Reglamento (UE) 2019/947", sanc:"Art. 45 ter.1 a) 1.º Ley 21/2003",
  claves:"dron drone registro aesa operador sin registrar numero de operador matricula 250 gramos camara",
  nota:"Debe registrarse quien vuela en categoría abierta un dron de 250 g o más, uno que pueda transmitir más de 80 julios en un impacto, o uno de cualquier peso con cámara o micrófono, salvo que sea un juguete. Siempre en categoría específica. El registro es gratuito en la sede de AESA y la edad mínima para registrarse es 16 años.\n" + "Los certificados de operador emitidos antes del 25/06/2024 caducan el 25/06/2027." },
{ id:"DRO-45T-B3", grupo:"Registro e identificación", tit:"Dron sin el número de operador visible",
  hechos:"Operar un dron sin llevar exhibido el número de registro de operador de UAS, estando obligado a registrarse.",
  infr:"Art. 14.8 Reglamento (UE) 2019/947", sanc:"Art. 45 ter.1 b) 3.º Ley 21/2003",
  claves:"dron numero de operador pegatina etiqueta sin numero identificacion visible",
  nota:"El número de operador debe ir en todos los drones del operador, también en los de menos de 250 g con cámara." },
{ id:"DRO-45T-B2", grupo:"Registro e identificación", tit:"Dron sin la identificación a distancia (Remote ID) activa",
  hechos:"Operar un dron sin tener activa y actualizada la función de identificación a distancia directa, siendo obligatoria para esa operación.",
  infr:"Reglamento (UE) 2019/947 (UAS.OPEN.050 y UAS.SPEC.050)", sanc:"Art. 45 ter.1 b) 2.º Ley 21/2003",
  claves:"dron remote id identificacion a distancia directa apagada desactivada señal",
  nota:"Afecta sobre todo a los drones de clase C1, C2 y C3 y a la categoría específica. Se comprueba con aplicaciones o receptores de Remote ID." },
// --- Categoría abierta ---
{ id:"DRO-45T-C1-CONC", grupo:"Límites de la categoría abierta", tit:"Sobrevolar concentraciones de personas",
  hechos:"Operar un dron en categoría abierta sobrevolando una concentración de personas.",
  infr:"Art. 4.1 c) Reglamento (UE) 2019/947", sanc:"Art. 45 ter.1 c) 1.º Ley 21/2003",
  claves:"dron sobrevolar gente multitud publico concierto fallas mascleta manifestacion procesion partido playa llena evento masivo",
  nota:"Una concentración de personas es una reunión tan densa que las personas no pueden alejarse para evitar el dron: conciertos, mascletàs, manifestaciones, procesiones, playas llenas.\n" + "Además es una zona del art. 40 RD 517/2024: exige comunicación previa al Ministerio del Interior.\n" + NOTA_AGRAV },
{ id:"DRO-45T-C1-ALT", grupo:"Límites de la categoría abierta", tit:"Volar a más de 120 metros de altura",
  hechos:"Operar un dron en categoría abierta a una distancia superior a 120 metros del punto más próximo de la superficie terrestre.",
  infr:"Art. 4.1 e) Reglamento (UE) 2019/947", sanc:"Art. 45 ter.1 c) 1.º Ley 21/2003",
  claves:"dron altura alto 120 metros muy alto techo",
  nota:"La altura se puede comprobar en la pantalla del mando del piloto: hacer una foto como prueba.\n" + NOTA_AGRAV },
{ id:"DRO-45T-C1-VLOS", grupo:"Límites de la categoría abierta", tit:"Volar sin ver el dron (fuera del alcance visual)",
  hechos:"Operar un dron en categoría abierta sin mantenerlo en todo momento dentro del alcance visual del piloto a distancia (VLOS).",
  infr:"Art. 4.1 d) Reglamento (UE) 2019/947", sanc:"Art. 45 ter.1 c) 1.º Ley 21/2003",
  claves:"dron vlos alcance visual lejos no lo ve gafas fpv pantalla detras edificio",
  nota:"Con gafas FPV hace falta un observador al lado del piloto que mantenga el contacto visual con el dron. Volar por detrás de edificios o a cientos de metros suele ser fuera del alcance visual.\n" + NOTA_AGRAV },
{ id:"DRO-45T-C1-FORM", grupo:"Límites de la categoría abierta", tit:"Piloto sin la formación obligatoria (A1/A3 o A2)",
  hechos:"Pilotar un dron en categoría abierta sin disponer de la prueba de formación en línea A1/A3 o del certificado A2 exigidos para la subcategoría en que opera.",
  infr:"UAS.OPEN.020, 030 y 040 Reglamento (UE) 2019/947", sanc:"Art. 45 ter.1 c) 1.º Ley 21/2003",
  claves:"dron piloto sin formacion sin titulo sin curso examen a1 a3 a2 certificado licencia carnet",
  nota:"La prueba A1/A3 la expide AESA tras el curso y examen en línea (40 preguntas). El A2 exige además un segundo examen y autoformación práctica.\n" + "Los drones de clase C0 o de menos de 250 g en A1 no exigen formación oficial, solo leer el manual del fabricante." },
{ id:"DRO-45T-C1-EDAD", grupo:"Límites de la categoría abierta", tit:"Piloto menor de la edad mínima",
  hechos:"Pilotar un dron en categoría abierta sin tener la edad mínima exigida y sin la supervisión prevista en la normativa.",
  infr:"Art. 9 Reglamento (UE) 2019/947 y RD 517/2024", sanc:"Art. 45 ter.1 c) 1.º Ley 21/2003",
  claves:"dron niño menor edad chaval adolescente pilotando",
  nota:"Edad mínima: 16 años. En categoría abierta se reduce a 12 años con drones C0 o de menos de 250 g en A1, y hay otros supuestos a los 14. Responde el operador (normalmente el padre o la madre si el dron está registrado a su nombre)." },
{ id:"DRO-45T-C1-OBJ", grupo:"Límites de la categoría abierta", tit:"Arrojar objetos o transportar mercancías peligrosas con el dron",
  hechos:"Operar un dron en categoría abierta arrojando material o transportando mercancías peligrosas.",
  infr:"Art. 4.1 f) Reglamento (UE) 2019/947", sanc:"Art. 45 ter.1 c) 1.º Ley 21/2003",
  claves:"dron lanzar tirar soltar objetos paquete pirotecnia petardo bengala carga mercancias peligrosas",
  nota:"Si se arroja algo sobre personas o bienes, valorar además delito de lesiones, daños o de riesgo (atestado).\n" + NOTA_AGRAV },
{ id:"DRO-45T-C1-SEG", grupo:"Límites de la categoría abierta", tit:"Volar en A2 o con dron de 20 kg o más sin seguro",
  hechos:"Operar un dron sin disponer de póliza de seguro o garantía financiera que cubra la responsabilidad civil frente a terceros, siendo obligatoria para esa operación.",
  infr:"Art. 8 RD 517/2024", sanc:"Art. 45 ter.1 c) Ley 21/2003",
  claves:"dron seguro poliza responsabilidad civil sin seguro",
  nota:"El seguro es obligatorio con drones de 20 kg o más, en la subcategoría A2 y en las categorías específica y certificada. En A1 y A3 con drones de menos de 20 kg no es obligatorio (art. 8 RD 517/2024), aunque es recomendable.\n" + "El art. 45 ter no tiene un apartado propio para el seguro: citar el ordinal de la letra c) que corresponda a la categoría (1.º abierta, 2.º específica)." },
// --- Zonas ---
{ id:"DRO-45T-C6-URB", grupo:"Zonas: ciudad y personas", tit:"Volar en la ciudad sin comunicarlo al Ministerio del Interior",
  hechos:"Operar un dron en entorno urbano o sobre una concentración de personas sin haberlo comunicado al Ministerio del Interior con una antelación mínima de cinco días naturales.",
  infr:"Art. 40.3 a) RD 517/2024", sanc:"Art. 45 ter.1 c) 6.º Ley 21/2003",
  claves:"dron ciudad urbano calle plaza parque jardin playa interior comunicacion permiso aviso cinco dias valencia casco urbano",
  nota:"Afecta a los operadores obligados a registrarse. No es un permiso, sino un aviso: una sola comunicación puede incluir varias operaciones en un periodo de 5 días.\n" + "Entorno urbano: núcleos de población con edificación consolidada, zonas residenciales, comerciales e industriales urbanizadas, y áreas recreativas públicas, como parques, jardines y playas con instalaciones.\n" + "No afecta a las actividades no EASA (policía, emergencias) (art. 40.5)." },
{ id:"DRO-45T-C6-EDIF", grupo:"Zonas: ciudad y personas", tit:"Sobrevolar edificios o viviendas, o no guardar la distancia en la ciudad",
  hechos:"Operar un dron en categoría abierta en entorno urbano sobrevolando edificios, viviendas o sus patios y zonas de recreo, o sin respetar la distancia horizontal mínima exigida.",
  infr:"Art. 40.3 RD 517/2024", sanc:"Art. 45 ter.1 c) 6.º Ley 21/2003",
  claves:"dron sobrevolar edificio casa vivienda terraza patio piscina balcon ventana fachada tejado distancia",
  nota:"Distancias horizontales a edificios en categoría abierta: A1 con C0, C1 o dron de menos de 250 g, sin distancia; A1 con C1 de 250 g o más, 5 m; A2 (C2), 30 m, o 5 m en modo de baja velocidad; A3, 150 m de zonas residenciales, comerciales, industriales o recreativas.\n" + "El titular del edificio puede autorizarlo previamente (art. 40.4).\n" + "Si graba el interior de viviendas: valorar delito de descubrimiento y revelación de secretos (art. 197 CP) y la protección de datos." },
{ id:"DRO-45T-C6-INF", grupo:"Zonas restringidas", tit:"Volar junto a un hospital, cuartel, puerto, estación u otra infraestructura crítica sin permiso",
  hechos:"Operar un dron en la zona geográfica de UAS de una infraestructura crítica sin el permiso expreso de su titular o gestor.",
  infr:"Art. 39 RD 517/2024", sanc:"Art. 45 ter.1 c) 6.º Ley 21/2003",
  claves:"dron hospital cuartel comisaria jefatura puerto estacion tren metro autopista central electrica gasolinera depuradora infraestructura critica",
  nota:"Incluye instalaciones de energía, petroquímicas y de combustible, puertos, ferrocarril, carreteras, suministro de agua, gas y electricidad, telecomunicaciones, cuarteles e instalaciones policiales, hospitales y centros de salud públicos.\n" + "La zona abarca 10 m alrededor de las instalaciones (25 m en las lineales, como vías o carreteras), medidos desde el vallado, y hasta 50 m por encima de su punto más alto." },
{ id:"DRO-45T-C6-MIL", grupo:"Zonas restringidas", tit:"Volar sobre instalaciones militares o de seguridad del Estado sin permiso",
  hechos:"Operar un dron en la zona geográfica de UAS de una instalación militar o de seguridad del Estado sin el permiso expreso de su titular o de la autoridad designada.",
  infr:"Art. 38 RD 517/2024", sanc:"Art. 45 ter.1 c) 6.º Ley 21/2003",
  claves:"dron militar cuartel ejercito base defensa guardia civil policia nacional seguridad del estado",
  nota:"Avisar al responsable de la instalación. Si hay grabación de instalaciones de defensa, valorar posibles delitos." },
{ id:"DRO-45T-C6-AER", grupo:"Zonas restringidas", tit:"Volar cerca del aeropuerto o de un helipuerto sin coordinación",
  hechos:"Operar un dron en la zona geográfica de UAS de un aeródromo o helipuerto sin la coordinación previa con su gestor y con el proveedor de servicios de tránsito aéreo.",
  infr:"Art. 41 RD 517/2024", sanc:"Art. 45 ter.1 c) 6.º Ley 21/2003",
  claves:"dron aeropuerto manises aviones helipuerto helicoptero hospital aerodromo torre control trafico aereo",
  nota:"Aeródromos de uso público: hasta 45 m de altura, una zona de 6 km de largo y 5 km a cada lado del eje de la pista; de 45 a 900 m, 10 km de largo y 7,5 km a cada lado. Helipuertos de uso público: 2,5 km hasta 90 m de altura y 3,3 km de 90 a 900 m.\n" + "Comprobar en el mapa de ENAIRE Drones (drones.enaire.es) si el punto está en zona del aeropuerto de València o de un helipuerto hospitalario.\n" + NOTA_AGRAV },
{ id:"DRO-45T-C6-NAT", grupo:"Zonas restringidas", tit:"Volar en un espacio natural protegido sin coordinación (Albufera, Devesa)",
  hechos:"Operar un dron en una zona geográfica de UAS restringida por razones medioambientales sin la coordinación previa con el gestor del espacio protegido.",
  infr:"Art. 37 RD 517/2024", sanc:"Art. 45 ter.1 c) 6.º Ley 21/2003",
  claves:"dron albufera devesa saler parque natural espacio protegido aves fauna medio ambiente",
  nota:"Comprobar la zona en el mapa de ENAIRE Drones. Si molesta o persigue fauna protegida, valorar además la normativa de espacios naturales." },
// --- Categoría específica ---
{ id:"DRO-45T-C2", grupo:"Trabajos profesionales (categoría específica)", tit:"Vuelo profesional sin declaración o autorización, o fuera de sus límites",
  hechos:"Operar un dron en categoría específica incumpliendo sus requisitos o limitaciones, o fuera del alcance de la declaración operacional, del escenario estándar o de la autorización operacional.",
  infr:"Arts. 5 y 12 Reglamento (UE) 2019/947", sanc:"Art. 45 ter.1 c) 2.º Ley 21/2003",
  claves:"dron profesional trabajo empresa rodaje grabacion boda inmobiliaria inspeccion declaracion autorizacion sts especifica",
  nota:"Es categoría específica la que no cabe en la abierta: por ejemplo, sobrevolar personas, volar fuera del alcance visual o con drones de 25 kg o más. Pedir la declaración o la autorización de AESA y comprobar que el vuelo se ajusta a ellas.\n" + "Usar un dron que no figura en la declaración o autorización es el ordinal 3.º de la misma letra." }
];
  for (const r of ROWS) INFRACCIONES.push(Object.assign({ mod:"DRO", ambito:"EST", norma:"LSA", fuente:"PROPIA", grav:"LEVE", importe:IMP, proc:PROC, medidas:MED, prot:"DRONES", resp:"El operador del dron (art. 52.1 k Ley 21/2003)." }, r));
})();

PROTOCOLOS.DRONES = [
  "Localizar al piloto: suele estar cerca, con el mando o el móvil en la mano y mirando al cielo. Ordenarle que aterrice el dron de forma segura.",
  "Identificar al piloto y al OPERADOR (quien tiene registrado el dron). Pueden ser personas distintas; responde el operador.",
  "Pedir: número de operador (va en el dron), prueba de formación A1/A3 o certificado A2, seguro si vuela en A2 o en categoría específica, y la comunicación al Ministerio del Interior si vuela en la ciudad.",
  "Fotografiar el dron (número de operador, clase C0-C4, peso), el mando y la pantalla con la altura y la distancia. Anotar la hora, el lugar exacto y lo que había debajo (gente, edificios, tráfico).",
  "Comprobar la zona en el mapa de ENAIRE Drones (drones.enaire.es): aeropuerto, helipuertos, infraestructuras críticas o espacios protegidos.",
  "Si se niega a aterrizar o a identificarse: valorar desobediencia (art. 36.6 LO 4/2015, pestaña Seguridad ciudadana) o el delito de desobediencia grave.",
  "Si ha grabado el interior de viviendas o a personas en su intimidad, o ha causado lesiones o daños: valorar delito (arts. 197, 147 o 263 CP) y atestado. Entonces sí se puede intervenir el dron y la tarjeta de memoria como efectos del delito.",
  "Remitir la denuncia a AESA (Agencia Estatal de Seguridad Aérea), que es quien sanciona."
];

HORARIOS.push(
  { tema:"Drones: plazos y límites", items:[
    ["Comunicación al Ministerio del Interior", "Al menos 5 días naturales antes de volar en ciudad o sobre concentraciones de personas (art. 40.3 RD 517/2024). Una comunicación puede incluir varias operaciones en 5 días."],
    ["Altura máxima en categoría abierta", "120 m sobre el punto más próximo del suelo (art. 4 Reglamento UE 2019/947)."],
    ["Espacio aéreo controlado", "Se puede volar sin autorización del control aéreo dentro del alcance visual, por debajo de 60 m y fuera de las zonas de aeródromos (art. 42 RD 517/2024)."],
    ["Certificado de operador", "Válido 3 años. Los emitidos antes del 25/06/2024 caducan el 25/06/2027."],
    ["Prescripción de las infracciones", "Leves 1 año, graves 2 y muy graves 3 (art. 60 Ley 21/2003)."]
  ]}
);

GLOSARIO.push(
  ["Operador de UAS", "Persona o empresa que tiene o explota el dron y lo registra en AESA. Es la responsable de las infracciones, aunque sea otra persona quien lo pilote (art. 52.1 k Ley 21/2003)."],
  ["Piloto a distancia", "Quien maneja el dron con el mando. Debe tener la formación que exige la subcategoría (A1/A3 o A2) y la edad mínima."],
  ["MTOM", "Masa máxima al despegue del dron, con la carga. La frontera de 250 g decide el registro y la formación; la de 25 kg, si se puede volar en categoría abierta."],
  ["Clases C0 a C4", "Etiqueta de clase que llevan los drones vendidos desde 2024. C0: menos de 250 g. C1: menos de 900 g. C2: menos de 4 kg. C3 y C4: menos de 25 kg. Los anteriores sin etiqueta se llaman «legacy»."],
  ["Categoría abierta", "Vuelos de bajo riesgo sin autorización previa: dron de menos de 25 kg, dentro del alcance visual, a menos de 120 m y sin sobrevolar concentraciones de personas. Se divide en A1, A2 y A3 según lo cerca que se vuela de la gente."],
  ["Categoría específica", "Vuelos de más riesgo, sobre todo profesionales: necesitan declaración operacional (escenario estándar) o autorización de AESA."],
  ["VLOS", "Alcance visual: el piloto ve el dron a simple vista en todo momento, sin prismáticos ni pantalla."],
  ["Concentración de personas", "Reunión tan densa que las personas no pueden apartarse para evitar el dron: conciertos, mascletàs, manifestaciones, procesiones."],
  ["ENAIRE Drones", "Mapa oficial (drones.enaire.es) que muestra las zonas geográficas de UAS: aeropuertos, helipuertos, zonas restringidas y espacios protegidos."]
);

MODULOS.DRO.info = [{
  titulo: "Chuleta: qué pedir y cuándo",
  sub: "Registro, formación, seguro y comunicación",
  bloques: [
    { t: "Registro como operador en AESA", p: "Obligatorio si el dron:",
      l: ["Pesa 250 g o más, o puede transmitir más de 80 julios en un impacto.", "Lleva cámara o micrófono, aunque pese menos de 250 g, salvo que sea un juguete.", "Vuela en categoría específica."],
      n: "El número de operador debe ir visible en todos los drones del operador." },
    { t: "Formación del piloto",
      l: ["A1/A3: curso y examen en línea de AESA (40 preguntas). Lo necesitan casi todos los drones de 250 g o más y los de clase C1, C2, C3 y C4.", "A2: segundo examen y autoformación práctica. Para volar más cerca de personas con un C2.", "C0 o menos de 250 g en A1: basta con leer el manual del fabricante."] },
    { t: "Edad mínima",
      l: ["16 años con carácter general.", "En categoría abierta puede bajar a 12 años con drones C0 o de menos de 250 g en A1, y a 14 en otros supuestos."] },
    { t: "Seguro (art. 8 RD 517/2024)",
      l: ["Obligatorio con drones de 20 kg o más, en A2 y en las categorías específica y certificada.", "No obligatorio en A1 y A3 con drones de menos de 20 kg."] },
    { t: "Volar en la ciudad (art. 40 RD 517/2024)",
      l: ["Si el operador está obligado a registrarse: comunicarlo al Ministerio del Interior con al menos 5 días naturales de antelación.", "No sobrevolar edificios, viviendas ni sus patios.", "Distancia a edificios: A1 con C1 de 250 g o más, 5 m; A2, 30 m (5 m en baja velocidad); A3, 150 m de zonas residenciales, comerciales, industriales o recreativas."] },
    { t: "Siempre en categoría abierta",
      l: ["Menos de 25 kg.", "Dentro del alcance visual del piloto.", "Máximo 120 m de altura.", "Sin sobrevolar concentraciones de personas.", "Sin arrojar objetos ni llevar mercancías peligrosas."] }
  ]
}];

// =====================================================================
//  MÓDULO BOUS AL CARRER — Decreto 91/2026 del Consell (DOGV 23/06/2026), en vigor el 01/01/2027.
//  Sustituye al Decreto 31/2015. Sanciones: Ley 14/2010 GV (arts. 95-96 del Reglamento).
//  Hechos: texto del Decreto 31/2015 (curso PLV 2022) con los cambios del nuevo reglamento.
// =====================================================================
NORMAS.DEC91 = {
  nombre: "Decreto 91/2026, Reglamento de festejos tradicionales de bous al carrer de la Comunitat Valenciana",
  ambito: "AUT",
  detalle: "Aprobado el 12/06/2026 (DOGV 23/06/2026). En vigor desde el 01/01/2027; deroga el Decreto 31/2015. Infracciones: leves (art. 98), graves (art. 99) y muy graves (art. 100). Se sancionan según la Ley 14/2010 de espectáculos (arts. 95 y 96), con la ley estatal de espectáculos taurinos como supletoria. Las autorizaciones pedidas antes del 01/01/2027 siguen la norma anterior (disposición transitoria primera).",
  url: "https://laadministracionaldia.inap.es/noticia.asp?id=1267019"
};
FUENTES.DEC91 = "Texto del Decreto 31/2015 actualizado con los cambios del Decreto 91/2026. Puede haber pequeñas diferencias de redacción: comprobar con el DOGV";
MODULOS.BOU = { nombre: "Bous al carrer", sub: "Decreto 91/2026", listo: true };
(function () {
const PROC = "Leves: sanciona el Ayuntamiento. Graves y muy graves: la Generalitat (conselleria competente en espectáculos) (art. 96 del Reglamento y Ley 14/2010). Levantar acta: copia al interesado y original al órgano competente (art. 41 Ley 14/2010). Prescripción: leves 1 año, graves 2, muy graves 3 (art. 53 Ley 14/2010).";
const L = "Hasta 600 € (art. 54 Ley 14/2010).", G = "De 601 a 30.000 € (art. 54 Ley 14/2010).", MG = "De 30.001 a 60.000 € (art. 54 Ley 14/2010).";
const DESDE = "2027-01-01";
const ANT = "Hasta el 31/12/2026 rige el Decreto 31/2015: las leves estaban en su art. 90 y las muy graves en el 92. Su art. 91 (graves) lo anuló el TSJCV en 2016, así que las graves se denunciaban directamente por el art. 51 de la Ley 14/2010.";
const R = (id, art, n, grupo, tit, hechos, extra) => Object.assign({
  id, grupo, tit, hechos, infr: `Art. ${art}.${n} Decreto 91/2026`, sanc: `Art. ${art}.${n} Decreto 91/2026 y art. 54 Ley 14/2010`,
  grav: art === 98 ? "LEVE" : art === 99 ? "GRAVE" : "MUY GRAVE", importe: art === 98 ? L : art === 99 ? G : MG
}, extra || {});
const ROWS = [
// --- Participantes y público ---
R("BOU-99-14", 99, 14, "Participantes y público", "Menor de 16 años participando en el festejo",
  "La participación de menores de 16 años en festejos taurinos.",
  { claves:"menor niño chaval 16 años corriendo toro vaquilla bous participar edad",
    resp:"El menor responde con sus padres o tutores, que asumen además el coste de los daños que cause (art. 45.2).",
    nota:"Los menores de 16 años solo pueden estar como espectadores (art. 45.1 a). Sacarlo del recorrido, identificarlo y avisar a sus padres o tutores." }),
R("BOU-99-15", 99, 15, "Participantes y público", "Participar borracho, drogado o sin condiciones físicas (o en condiciones prohibidas)",
  "La participación en los festejos taurinos de personas que muestren falta de condiciones físicas o psíquicas para intervenir en los mismos, o que participen en las condiciones prohibidas por el reglamento.",
  { claves:"borracho ebrio alcohol drogas colocado participante no apto condiciones fisicas chanclas zuecos movil grabar selfie toro",
    nota:"Incluye la falta de condiciones por alcohol o drogas (art. 45.1 b).\nTambién está prohibido en el festejo (art. 45.1): usar palos, garrotes o pinchos y lanzar objetos o petardos a las reses; grabar con el móvil u otros aparatos cuando haya riesgo cierto; llevar chanclas, pantuflas, zuecos o calzado parecido; y llevar elementos que aparenten daño a la res.\nQuien participa sin estar apto asume el coste de los daños que cause (art. 45.2).\nLa Ley 14/2010 también lo tipifica directamente como grave (art. 51.31, pestaña Establecimientos públicos), que es lo que se aplica hasta el 31/12/2026." }),
R("BOU-99-16", 99, 16, "Participantes y público", "Permitir participar a menores de 16 años o a personas no aptas",
  "Permitir la participación en festejos de bous al carrer de menores de 16 años o de personas que muestren falta de condiciones físicas o psíquicas para intervenir en los mismos.",
  { claves:"permitir dejar participar menor borracho organizador director colaboradores",
    resp:"La organización del festejo (art. 48 Ley 14/2010)." }),
R("BOU-99-13", 99, 13, "Participantes y público", "Alteraciones del orden durante el festejo (o permitirlas)",
  "Las alteraciones del orden que perturben el normal desarrollo del festejo o puedan producir situaciones de riesgo para el público o participantes, así como su permisividad.",
  { claves:"peleas desorden altercado riña alteracion orden publico riesgo bous" }),
R("BOU-99-5", 99, 5, "Participantes y público", "Petardos, tracas o bengalas durante el festejo",
  "La explosión de petardos, tracas o luces de bengala durante la celebración de festejos taurinos.",
  { claves:"petardos tracas bengalas pirotecnia cohetes durante festejo toro",
    nota:"El inicio y el final del festejo se anuncian con un artículo pirotécnico por orden del director (art. 50): ese no es infracción.\nSi se lanzan contra la res, ver también la ficha de maltrato (art. 99.21)." }),
R("BOU-98-2", 98, 2, "Participantes y público", "Público en zonas donde no debe estar",
  "El acceso del público al lugar de desarrollo del festejo taurino cuando, por la naturaleza de la actividad, el público no deba tener acceso al mismo.",
  { claves:"publico zona prohibida acceso recorrido callejon chiqueros" }),
// --- Reses ---
R("BOU-99-21", 99, 21, "Reses", "Maltrato a las reses: palos, pinchos, objetos o cohetes",
  "La práctica o la tolerancia de actividades que supongan crueldad y maltrato de las reses, tales como el uso de palos, garrotes, pinchos, lanzamiento de objetos y cohetes contra estas, así como cualquier otra práctica que suponga tortura para los animales.",
  { claves:"maltrato toro vaquilla res palos garrote pincho lanzar objetos botellas cohetes tortura crueldad",
    nota:"Si el maltrato causa lesiones graves o la muerte de la res, valorar el delito de maltrato animal (art. 340 bis CP; pestaña PPP y animales)." }),
R("BOU-99-19", 99, 19, "Reses", "Res con los cuernos íntegros fuera de los casos permitidos",
  "La participación de reses con los cuernos íntegros, fuera de los supuestos previstos en el reglamento.",
  { claves:"cuernos astas integros puntas sin despuntar fundas res toro" }),
R("BOU-99-20", 99, 20, "Reses", "Administrar productos a la res para alterar su fuerza o comportamiento",
  "La administración a las reses de productos tendentes a modificar su fuerza o integridad física, su comportamiento o aptitudes.",
  { claves:"drogar toro sustancias res medicamentos alterar comportamiento" }),
// --- Organización y seguridad ---
R("BOU-99-11", 99, 11, "Organización y seguridad", "Seguir con el festejo sin ambulancia",
  "La continuación del festejo cuando se produzca la ausencia, aunque sea momentánea, de la ambulancia.",
  { claves:"ambulancia ausente sin ambulancia se va traslado herido continuar festejo",
    nota:"La ambulancia (clase B o C) debe estar desde una hora antes del inicio hasta el final. Si se ausenta, aunque sea un momento, el festejo se suspende (art. 26.2)." }),
R("BOU-99-12", 99, 12, "Organización y seguridad", "Sin director, sin experto taurino o con menos colaboradores de los exigidos",
  "La ausencia del director del festejo, del experto taurino o de los colaboradores voluntarios por debajo del mínimo exigido.",
  { claves:"director festejo experto taurino colaboradores voluntarios ausencia falta numero minimo brazalete",
    nota:"Mínimo 10 colaboradores voluntarios (6 en municipios de menos de 500 habitantes), identificados con brazalete, peto o camiseta azul con el texto «colaborador voluntario taurino», presentes durante todo el festejo (arts. 19 y 48). El director debe estar presente todo el festejo (art. 44.2)." }),
R("BOU-99-22-MED", 99, 22, "Organización y seguridad", "Festejo sin médico o sin enfermero",
  "La ausencia en el festejo del servicio médico exigido (profesional médico y profesional de enfermería), o la presencia de profesionales que no se correspondan con los declarados en la documentación de la autorización.",
  { claves:"medico enfermero enfermera servicio medico ausente falta",
    infr:"Art. 25 Decreto 91/2026", sanc:"Art. 99.22 Decreto 91/2026 y art. 51 Ley 14/2010",
    nota:"Servicio médico mínimo: un profesional médico, que lo dirige, y un profesional de enfermería, con el material listo una hora antes (art. 25).\nEl nuevo reglamento no recoge este caso en un apartado propio (en el de 2015 era el art. 91.22): se denuncia por la remisión al art. 51 de la Ley 14/2010 (art. 99.22). Comprobar el ordinal con el DOGV." }),
R("BOU-99-10", 99, 10, "Organización y seguridad", "No cumplir las medidas de vigilancia obligatorias",
  "El incumplimiento de las medidas o servicios de vigilancia obligatorios, de acuerdo con lo previsto en el reglamento.",
  { claves:"vigilancia seguridad cierre vias recorrido abierto calles sin cerrar" }),
R("BOU-99-7", 99, 7, "Organización y seguridad", "No cumplir las condiciones de seguridad o sanidad",
  "El incumplimiento de las condiciones de seguridad o sanidad establecidas en la normativa vigente y en las licencias o autorizaciones.",
  { claves:"seguridad sanidad condiciones barreras vallado recorrido autorizacion incumplir" }),
R("BOU-99-9", 99, 9, "Organización y seguridad", "Suspender o alterar el festejo sin causa justificada",
  "La suspensión o alteración del festejo taurino sin causa justificada.",
  { claves:"suspender alterar festejo cambiar horario recorrido sin causa",
    nota:"Causas justificadas de suspensión (art. 47.1): falta de certificado de montaje o informe sanitario negativo, ausencia del experto taurino o de los colaboradores, lluvia, calor extremo u otras circunstancias sobrevenidas, ausencia de la ambulancia y documentación incorrecta o falsa." }),
R("BOU-99-17", 99, 17, "Organización y seguridad", "Festejo sin los seguros obligatorios",
  "El incumplimiento de la obligación de tener suscritos los contratos de seguro exigidos en el reglamento.",
  { claves:"seguro poliza responsabilidad civil accidentes festejo" }),
// --- Autorización ---
R("BOU-99-1", 99, 1, "Autorización e instalaciones", "Festejo sin autorización (o plaza portátil sin declaración responsable)",
  "La celebración de festejos de bous al carrer sin la correspondiente autorización, o la apertura y utilización de plazas de toros portátiles sin la declaración responsable.",
  { claves:"sin autorizacion ilegal festejo no autorizado plaza portatil declaracion responsable",
    nota:"Si además hay grave riesgo para personas o bienes, es muy grave (art. 100.1)." }),
R("BOU-99-2", 99, 2, "Autorización e instalaciones", "Modificar barreras, cadafals o plaza portátil sin autorización",
  "Realizar, sin autorización, modificaciones sustanciales en las plazas de toros portátiles, barreras, cadafals y demás instalaciones recogidas en el reglamento que supongan alteración de las condiciones de la autorización.",
  { claves:"cadafal cadafals barreras tijera modificar instalaciones gradas" }),
R("BOU-99-8", 99, 8, "Autorización e instalaciones", "Instalaciones o servicios en mal estado (sin grave riesgo)",
  "El mal estado en las instalaciones o servicios que no suponga un grave riesgo para la salud o seguridad del público, participantes o actuantes.",
  { claves:"mal estado barreras cadafal roto deteriorado instalaciones" }),
R("BOU-99-6", 99, 6, "Autorización e instalaciones", "Exceso de aforo en plaza portátil (sin grave riesgo)",
  "El exceso de aforo permitido en las plazas de toros portátiles, cuando no suponga un grave riesgo para la seguridad de las personas y bienes.",
  { claves:"aforo exceso plaza portatil lleno" }),
R("BOU-99-4", 99, 4, "Autorización e instalaciones", "Puestos de venta o actividades en la plaza portátil sin autorización",
  "La instalación dentro de las plazas de toros portátiles de cualquier clase de puestos de venta o la realización de otras actividades recreativas sin obtener la previa autorización, cuando sea necesaria, o al margen de sus condiciones.",
  { claves:"puesto venta barra bar plaza portatil actividad" }),
R("BOU-99-3", 99, 3, "Autorización e instalaciones", "Usar la plaza portátil para otras actividades",
  "La dedicación de las plazas de toros portátiles a actividades distintas de aquellas para las que estuviesen autorizadas.",
  { claves:"plaza portatil otra actividad uso distinto" }),
R("BOU-99-18", 99, 18, "Autorización e instalaciones", "Plaza portátil sin la fianza obligatoria",
  "El incumplimiento de la obligación de constituir fianza para la instalación de plazas de toros portátiles, en los supuestos previstos en el reglamento.",
  { claves:"fianza plaza portatil" }),
R("BOU-98-1", 98, 1, "Autorización e instalaciones", "Instalaciones sucias o deterioradas que causan incomodidad",
  "El mal estado de las instalaciones, la falta de limpieza o higiene, o su deterioro, cuando produzca incomodidad manifiesta al público o a los participantes.",
  { claves:"suciedad limpieza higiene aseos instalaciones incomodidad" }),
R("BOU-98-3", 98, 3, "Autorización e instalaciones", "Festejo sin carteles o programas previos",
  "La celebración de festejos taurinos sin la previa presentación de carteles o programas, cuando sea necesaria.",
  { claves:"carteles programa festejo publicidad" }),
R("BOU-98-4", 98, 4, "Autorización e instalaciones", "Rótulos o carteles que inducen a error",
  "La utilización de indicadores o rótulos que induzcan a error en cuanto a la actividad para la que está autorizado.",
  { claves:"rotulos carteles engaño error actividad" }),
R("BOU-98-5", 98, 5, "Autorización e instalaciones", "Otros incumplimientos de trámites, plazos o requisitos",
  "Cualquier incumplimiento de lo establecido en la Ley 14/2010, en la legislación estatal de espectáculos taurinos o en el reglamento sobre plazos, condiciones o requisitos ante la Administración, no tipificado como infracción grave o muy grave.",
  { claves:"tramites plazos requisitos documentacion comunicacion" }),
// --- Muy graves ---
R("BOU-100-9", 100, 9, "Muy graves", "Impedir la entrada o negarse a colaborar con los agentes",
  "La negación del acceso a las plazas de toros portátiles o recintos en que se celebren festejos taurinos a los agentes de la autoridad o funcionarios inspectores, autonómicos y locales, en el ejercicio de su cargo, así como la negativa a colaborar con los mismos en el ejercicio de sus funciones.",
  { claves:"impedir entrada agentes policia inspeccion negativa colaborar obstruccion" }),
R("BOU-100-1", 100, 1, "Muy graves", "Festejo sin autorización con grave riesgo",
  "La celebración de festejos taurinos o la apertura y utilización de plazas de toros portátiles sin autorización, cuando se deriven situaciones de grave riesgo para las personas o bienes.",
  { claves:"sin autorizacion grave riesgo festejo ilegal" }),
R("BOU-100-3", 100, 3, "Muy graves", "Incumplir medidas sanitarias o de seguridad con grave riesgo",
  "El incumplimiento de las medidas sanitarias y de seguridad establecidas en la normativa vigente o exigidas en la autorización e inspecciones, cuando ello suponga un grave riesgo para las personas o bienes.",
  { claves:"grave riesgo seguridad sanidad barreras caidas" }),
R("BOU-100-5", 100, 5, "Muy graves", "Celebrar un festejo prohibido o denegado",
  "El incumplimiento de las resoluciones de prohibición o de denegación de autorización para la celebración de festejos taurinos.",
  { claves:"prohibido denegado festejo resolucion incumplir" }),
R("BOU-100-2", 100, 2, "Muy graves", "Permitir delitos en el festejo (consumo o tráfico de drogas)",
  "La permisión o tolerancia de actividades o acciones penalmente ilícitas, particularmente en relación con el consumo o tráfico de drogas.",
  { claves:"drogas trafico consumo tolerar delito" }),
R("BOU-100-4", 100, 4, "Muy graves", "Exceso de aforo en plaza portátil con grave riesgo",
  "La superación del aforo máximo autorizado en las plazas de toros portátiles, cuando suponga un grave riesgo para la seguridad de las personas o bienes.",
  { claves:"aforo exceso grave riesgo plaza portatil" }),
R("BOU-100-8", 100, 8, "Muy graves", "Incumplir las medidas de evacuación de la plaza portátil",
  "El incumplimiento de las medidas de evacuación de las personas en las plazas de toros portátiles que disminuyan gravemente el grado de seguridad exigible para las personas y bienes.",
  { claves:"evacuacion salidas emergencia plaza portatil" }),
R("BOU-100-6", 100, 6, "Muy graves", "Reabrir una plaza portátil clausurada o suspendida",
  "La reapertura de plazas de toros portátiles afectadas por resolución firme en vía administrativa de clausura o suspensión, mientras perdure la vigencia de tales medidas.",
  { claves:"reabrir clausurada suspendida plaza portatil" }),
R("BOU-100-7", 100, 7, "Muy graves", "Celebrar espectáculos prohibidos por el art. 3 de la Ley 14/2010",
  "La celebración de los espectáculos y actividades expresamente prohibidos en el artículo 3 de la Ley 14/2010.",
  { claves:"espectaculo prohibido maltrato animales ley 14/2010" }),
R("BOU-100-10", 100, 10, "Muy graves", "Obtener la autorización con documentos o datos falsos",
  "La obtención de las correspondientes autorizaciones mediante la aportación de documentos o datos no conformes con la realidad.",
  { claves:"documentos falsos datos falsos autorizacion",
    nota:"Valorar además el delito de falsedad documental." })
];
  for (const r of ROWS) INFRACCIONES.push(Object.assign({ mod:"BOU", ambito:"AUT", norma:"DEC91", fuente:"DEC91", proc:PROC, prot:"BOUS", desde:DESDE,
    resp: r.resp || "La organización del festejo o la persona que comete el hecho (art. 48 Ley 14/2010)." }, r,
    { nota: (r.nota ? r.nota + "\n" : "") + ANT }));
})();

PROTOCOLOS.BOUS = [
  "Antes del inicio: comprobar con el director del festejo la resolución de autorización (horario, recorrido, modalidad) y que las vías del recorrido están cerradas (art. 46.3).",
  "Comprobar que están presentes: director del festejo, experto taurino, colaboradores voluntarios identificados (mínimo 10, o 6 en municipios de menos de 500 habitantes), servicio médico (médico y enfermero) y ambulancia desde una hora antes.",
  "Durante el festejo: sacar del recorrido a los menores de 16 años y a quienes estén ebrios, drogados o sin condiciones, lleven chanclas o zuecos, o graben con el móvil en situación de riesgo (art. 45.1).",
  "Impedir y denunciar el maltrato a las reses (palos, pinchos, lanzamiento de objetos o petardos) y los petardos o tracas durante el festejo.",
  "Si la ambulancia se ausenta, aunque sea un momento, el festejo se debe suspender (art. 26.2). Avisar al director.",
  "Las causas de suspensión las decide el director (art. 47): si no lo hace ante un riesgo, dejar constancia en el acta.",
  "El director del festejo es el alcalde o en quien delegue (un concejal o un funcionario de la Policía Local) (art. 44). La Policía Local asiste cuando hay resistencia a cumplir la norma.",
  "Levantar acta o denuncia: copia al interesado y remisión al Ayuntamiento (leves) o a la Generalitat (graves y muy graves).",
  "Si hay heridos, peleas, maltrato animal grave o drogas, valorar delito y hacer atestado."
];

HORARIOS.push(
  { tema:"Bous al carrer", items:[
    ["Horario del festejo", "El que fije la resolución de autorización. El director da la orden de inicio y final, que se anuncia con un artículo pirotécnico (arts. 49 y 50)."],
    ["Servicio médico y ambulancia", "Desde una hora antes del inicio hasta el final del festejo (arts. 25 y 26)."],
    ["Entrada en vigor del Decreto 91/2026", "01/01/2027. Hasta el 31/12/2026, Decreto 31/2015."],
    ["Barreras y cadafals", "Seis años para adaptar la altura de 2 m y para la inspección técnica de cadafals y gradas por arquitecto o aparejador (disposición transitoria segunda)."]
  ]}
);

GLOSARIO.push(
  ["Bous al carrer", "Festejos taurinos tradicionales en la vía pública o en recintos abiertos de la Comunitat Valenciana: bous al carrer o sueltas, bous embolats, bous en corda, encierros y otros reconocidos."],
  ["Director del festejo", "Responsable de la dirección y el control del festejo: el alcalde o en quien delegue (un concejal o un funcionario de la Policía Local). Debe estar presente durante todo el festejo (art. 44)."],
  ["Colaborador voluntario", "Persona que ayuda al experto taurino en el festejo. Va identificada con brazalete, peto o camiseta azul con el texto «colaborador voluntario taurino» (art. 48)."],
  ["Experto taurino", "Persona con experiencia acreditada que asesora sobre el manejo de las reses durante el festejo."],
  ["Cadafal", "Plataforma o tablado para el público que se instala en el recorrido del festejo."],
  ["Bou embolat", "Toro al que se le colocan en las astas bolas de material combustible encendidas."],
  ["Bou en corda", "Toro ensogado: atado con una cuerda que sujetan los participantes durante el recorrido."]
);

MODULOS.BOU.info = [{
  titulo: "Chuleta: qué comprobar en un festejo",
  sub: "Decreto 91/2026, desde el 01/01/2027",
  bloques: [
    { t: "Personas que deben estar", l: ["Director del festejo: el alcalde o en quien delegue (concejal o funcionario de la Policía Local), durante todo el festejo (art. 44).",
        "Experto taurino.", "Colaboradores voluntarios: mínimo 10 (6 en municipios de menos de 500 habitantes), con brazalete, peto o camiseta azul (art. 48).",
        "Servicio médico: un médico, que lo dirige, y un profesional de enfermería, con el material listo una hora antes (art. 25).", "Ambulancia clase B o C, desde una hora antes hasta el final (art. 26)."] },
    { t: "Prohibido a los participantes (art. 45.1)", l: ["Menores de 16 años: solo como espectadores.", "Participar sin condiciones físicas o psíquicas, también por alcohol o drogas.",
        "Palos, garrotes, pinchos y lanzar objetos o petardos a las reses.", "Grabar con el móvil u otros aparatos cuando haya riesgo cierto.", "Chanclas, pantuflas, zuecos o calzado parecido.", "Elementos que aparenten daño a la res."],
      n: "Quien participa sin estar apto, y los padres o tutores del menor que participa, asumen el coste de los daños que causen (art. 45.2)." },
    { t: "Causas de suspensión (art. 47.1)", l: ["Falta de certificado de montaje o informe sanitario negativo.", "Ausencia del experto taurino o de los colaboradores.", "Lluvia, calor extremo u otras circunstancias sobrevenidas.", "Ausencia de la ambulancia, aunque sea momentánea.", "Documentación incorrecta o falsa."] },
    { t: "Hasta el 31/12/2026", p: "Rige el Decreto 31/2015: leves en el art. 90 y muy graves en el 92. Su art. 91 (graves) lo anuló el TSJCV (sentencia de 5/10/2016), por lo que las graves se denunciaban directamente por el art. 51 de la Ley 14/2010." }
  ]
}];

// Ley de cada sección, en una segunda línea del botón
MODULOS.SEC.sub = "LO 4/2015";
MODULOS.EEP.sub = "Ley 14/2010";
MODULOS.DRO.sub = "Ley 21/2003";

// =====================================================================
//  SEGURIDAD CIUDADANA — textos de denuncia por conducta (redacción propia, estilo codificado).
//  Cada apartado de los arts. 35-37 LO 4/2015 se desglosa en las conductas más habituales.
//  Revisado frente a la STC 172/2020 (36.23 sin el inciso «no autorizado») y la Ley 2/2023 GV.
// =====================================================================
(function () {
const T = {
"SC-35-1": [
  "Realizar una reunión o manifestación no comunicada en una infraestructura o instalación que presta servicios básicos a la comunidad, o en sus inmediaciones, generando un riesgo para la vida o la integridad física de las personas.",
  "Realizar una reunión o manifestación prohibida en una infraestructura o instalación que presta servicios básicos a la comunidad, o en sus inmediaciones, generando un riesgo para la vida o la integridad física de las personas.",
  "Introducirse en el recinto de una infraestructura o instalación que presta servicios básicos a la comunidad, generando un riesgo para la vida o la integridad física de las personas.",
  "Sobrevolar una infraestructura o instalación que presta servicios básicos a la comunidad, generando un riesgo para la vida o la integridad física de las personas."],
"SC-35-2": [
  "Utilizar artículos pirotécnicos incumpliendo la normativa de aplicación, causando perjuicios muy graves.",
  "Utilizar artículos pirotécnicos sin adoptar las medidas de seguridad o precauciones obligatorias, causando perjuicios muy graves.",
  "Vender o distribuir artículos pirotécnicos careciendo de la autorización requerida, causando perjuicios muy graves.",
  "Almacenar artículos pirotécnicos o cartuchería incumpliendo la normativa de aplicación, causando perjuicios muy graves.",
  "Transportar armas reglamentarias, explosivos o cartuchería incumpliendo la normativa de aplicación, causando perjuicios muy graves.",
  "Utilizar armas reglamentarias excediendo los límites de la autorización concedida, causando perjuicios muy graves."],
"SC-35-3": [
  "Celebrar un espectáculo público pese a la prohibición acordada por la autoridad competente por razones de seguridad pública.",
  "Celebrar un espectáculo público pese a la suspensión acordada por la autoridad competente por razones de seguridad pública.",
  "Celebrar una actividad recreativa pese a la prohibición acordada por la autoridad competente por razones de seguridad pública.",
  "Celebrar una actividad recreativa pese a la suspensión acordada por la autoridad competente por razones de seguridad pública."],
"SC-35-4": [
  "Proyectar un haz de luz con un dispositivo sobre el conductor de un medio de transporte, pudiendo deslumbrarle.",
  "Proyectar un haz de luz con un dispositivo sobre el conductor de un medio de transporte, pudiendo distraer su atención.",
  "Proyectar un haz de luz con un dispositivo sobre el conductor o piloto de un medio de transporte, con riesgo de provocar un accidente."],
"SC-36-1": [
  "Perturbar gravemente la seguridad ciudadana durante un acto público.",
  "Perturbar gravemente la seguridad ciudadana durante un espectáculo deportivo.",
  "Perturbar gravemente la seguridad ciudadana durante un espectáculo cultural.",
  "Perturbar gravemente la seguridad ciudadana durante una solemnidad u oficio religioso.",
  "Perturbar gravemente la seguridad ciudadana durante una reunión a la que asisten numerosas personas."],
"SC-36-2": [
  "Perturbar gravemente la seguridad ciudadana con ocasión de una reunión o manifestación frente a la sede del Congreso de los Diputados o del Senado.",
  "Perturbar gravemente la seguridad ciudadana con ocasión de una reunión o manifestación frente a la sede de Les Corts Valencianes."],
"SC-36-3": [
  "Causar desórdenes en la vía o espacio público, alterando gravemente la seguridad ciudadana.",
  "Causar desórdenes en un establecimiento público, alterando gravemente la seguridad ciudadana.",
  "Obstaculizar la vía pública con contenedores, alterando gravemente la seguridad ciudadana.",
  "Obstaculizar la vía pública con mobiliario urbano, alterando gravemente la seguridad ciudadana.",
  "Obstaculizar la vía pública con vehículos, alterando gravemente la seguridad ciudadana.",
  "Obstaculizar la vía pública con neumáticos u otros objetos, alterando gravemente la seguridad ciudadana."],
"SC-36-4": [
  "Realizar actos de obstrucción para impedir a una autoridad el ejercicio legítimo de sus funciones.",
  "Realizar actos de obstrucción para impedir a un empleado público el ejercicio legítimo de sus funciones.",
  "Realizar actos de obstrucción para impedir el cumplimiento o la ejecución de un acuerdo o resolución administrativa o judicial."],
"SC-36-5": [
  "Obstaculizar el funcionamiento de los servicios de emergencia, provocando o incrementando un riesgo para la vida o la integridad de las personas.",
  "Impedir el funcionamiento de los servicios de emergencia, provocando o incrementando un riesgo para la vida o la integridad de las personas.",
  "Obstaculizar el funcionamiento de los servicios de emergencia, provocando o incrementando el riesgo de daños en los bienes.",
  "Obstaculizar el funcionamiento de los servicios de emergencia, agravando las consecuencias del suceso."],
"SC-36-6-DES": [
  "Desobedecer a los agentes de la autoridad en el ejercicio de sus funciones.",
  "Resistirse a los agentes de la autoridad en el ejercicio de sus funciones.",
  "Desobedecer a la autoridad en el ejercicio de sus funciones.",
  "Resistirse a la autoridad en el ejercicio de sus funciones."],
"SC-36-6-ID": [
  "Negarse a identificarse a requerimiento de los agentes de la autoridad.",
  "Facilitar datos falsos a los agentes de la autoridad ante un requerimiento de identificación.",
  "Facilitar datos inexactos a los agentes de la autoridad ante un requerimiento de identificación."],
"SC-36-7": [
  "Negarse a disolver una reunión en lugar de tránsito público ordenada por la autoridad competente, concurriendo los supuestos del artículo 5 de la Ley Orgánica 9/1983.",
  "Negarse a disolver una manifestación ordenada por la autoridad competente, concurriendo los supuestos del artículo 5 de la Ley Orgánica 9/1983."],
"SC-36-8": [
  "Perturbar el desarrollo de una reunión lícita.",
  "Perturbar el desarrollo de una manifestación lícita."],
"SC-36-9": [
  "Introducirse en una infraestructura o instalación que presta servicios básicos a la comunidad, produciendo una interferencia grave en su funcionamiento.",
  "Sobrevolar una infraestructura o instalación que presta servicios básicos a la comunidad, produciendo una interferencia grave en su funcionamiento."],
"SC-36-10": [
  "Portar armas prohibidas.",
  "Exhibir armas prohibidas.",
  "Usar armas prohibidas.",
  "Portar o exhibir armas de modo negligente, temerario o intimidatorio.",
  "Usar armas de modo negligente, temerario o intimidatorio.",
  "Portar, exhibir o usar armas, aun con licencia, fuera de los lugares habilitados para su uso."],
"SC-36-11": [
  "Solicitar servicios sexuales retribuidos en zona de tránsito público próxima a un centro educativo.",
  "Solicitar servicios sexuales retribuidos en zona de tránsito público próxima a un parque infantil o espacio de ocio accesible a menores.",
  "Aceptar servicios sexuales retribuidos en zona de tránsito público próxima a un centro educativo.",
  "Aceptar servicios sexuales retribuidos en zona de tránsito público próxima a un parque infantil o espacio de ocio accesible a menores.",
  "Solicitar o aceptar servicios sexuales retribuidos en zona de tránsito público, generando un riesgo para la seguridad vial."],
"SC-36-12": [
  "Utilizar artículos pirotécnicos incumpliendo la normativa de aplicación.",
  "Utilizar artículos pirotécnicos sin adoptar las medidas de seguridad o precauciones obligatorias.",
  "Vender artículos pirotécnicos careciendo de la autorización requerida.",
  "Adquirir o utilizar artículos pirotécnicos de una categoría no permitida por su edad o sin la habilitación requerida.",
  "Portar un arma reglamentaria careciendo de la licencia o de la guía de pertenencia.",
  "Transportar armas, explosivos o cartuchería incumpliendo la normativa de aplicación.",
  "Almacenar armas, explosivos, cartuchería o artículos pirotécnicos sin las medidas de seguridad obligatorias."],
"SC-36-13": [
  "Negar el acceso de los agentes de la autoridad a un establecimiento público con motivo de una inspección o control reglamentario.",
  "Negar el acceso de los agentes de la autoridad a un local o fábrica con motivo de una inspección o control reglamentario.",
  "Obstruir deliberadamente la actuación de los agentes de la autoridad durante una inspección o control reglamentario."],
"SC-36-14": [
  "Usar públicamente y de forma indebida uniformes de los cuerpos policiales o de los servicios de emergencia, pudiendo generar engaño sobre la condición de quien los usa.",
  "Usar públicamente y de forma indebida insignias o condecoraciones oficiales, o réplicas de ellas, pudiendo generar engaño sobre la condición de quien las usa.",
  "Usar públicamente y de forma indebida placas, emblemas u otros elementos del equipamiento policial o de emergencias, pudiendo generar engaño sobre la condición de quien los usa."],
"SC-36-15": [
  "Negarse a colaborar con las Fuerzas y Cuerpos de Seguridad en la averiguación de delitos, en los supuestos del artículo 7 de la Ley Orgánica 4/2015.",
  "Negarse a colaborar con las Fuerzas y Cuerpos de Seguridad en la prevención de acciones que puedan poner en riesgo la seguridad ciudadana, en los supuestos del artículo 7 de la Ley Orgánica 4/2015."],
"SC-36-16": [
  "Consumir drogas tóxicas, estupefacientes o sustancias psicotrópicas en la vía pública.",
  "Consumir drogas tóxicas, estupefacientes o sustancias psicotrópicas en un establecimiento público.",
  "Consumir drogas tóxicas, estupefacientes o sustancias psicotrópicas en un transporte colectivo.",
  "Tener ilícitamente drogas tóxicas, estupefacientes o sustancias psicotrópicas en la vía pública, no destinadas al tráfico.",
  "Tener ilícitamente drogas tóxicas, estupefacientes o sustancias psicotrópicas en un establecimiento público o transporte colectivo, no destinadas al tráfico.",
  "Abandonar en la vía pública, establecimiento público o transporte colectivo instrumentos u otros efectos empleados para el consumo de drogas."],
"SC-36-17": [
  "Trasladar en un vehículo a una o varias personas con el fin de facilitarles el acceso a drogas tóxicas, estupefacientes o sustancias psicotrópicas."],
"SC-36-18": [
  "Plantar o cultivar ilícitamente drogas tóxicas, estupefacientes o sustancias psicotrópicas en un lugar visible al público."],
"SC-36-19": [
  "Tolerar el propietario, administrador o encargado de un local o establecimiento público el consumo ilegal de drogas en el mismo.",
  "Tolerar el propietario, administrador o encargado de un local o establecimiento público el tráfico de drogas en el mismo.",
  "No adoptar el propietario, administrador o encargado de un local o establecimiento público las medidas necesarias para impedir el consumo o tráfico de drogas en el mismo."],
"SC-36-20": [
  "Carecer de los registros obligatorios para una actividad con trascendencia para la seguridad ciudadana.",
  "Omitir las comunicaciones obligatorias de una actividad con trascendencia para la seguridad ciudadana."],
"SC-36-21": [
  "Alegar datos o circunstancias falsos para obtener la documentación prevista en la Ley Orgánica 4/2015."],
"SC-36-22": [
  "Incumplir las restricciones a la navegación impuestas a las embarcaciones de alta velocidad.",
  "Incumplir las restricciones a la navegación impuestas a las aeronaves ligeras."],
"SC-36-23": [
  "Usar imágenes de autoridades o miembros de las Fuerzas y Cuerpos de Seguridad que puedan poner en peligro su seguridad personal o familiar.",
  "Usar datos personales o profesionales de autoridades o miembros de las Fuerzas y Cuerpos de Seguridad que puedan poner en peligro su seguridad personal o familiar.",
  "Usar imágenes o datos personales o profesionales de autoridades o miembros de las Fuerzas y Cuerpos de Seguridad que puedan poner en peligro la seguridad de las instalaciones protegidas.",
  "Usar imágenes o datos personales o profesionales de autoridades o miembros de las Fuerzas y Cuerpos de Seguridad con riesgo para el éxito de una operación."],
"SC-37-1": [
  "Celebrar, como organizador o promotor, una reunión en lugar de tránsito público o una manifestación sin la comunicación previa a la autoridad (arts. 8 y 9 Ley Orgánica 9/1983).",
  "Celebrar, como organizador o promotor, una reunión o manifestación sin respetar las modificaciones o la prohibición acordadas por la autoridad (arts. 10 y 11 Ley Orgánica 9/1983).",
  "No adoptar el organizador o promotor de una reunión o manifestación las medidas para su buen orden (art. 4.2 Ley Orgánica 9/1983)."],
"SC-37-2": [
  "Exhibir con ánimo intimidatorio un objeto peligroso para la vida o la integridad física de las personas."],
"SC-37-3": [
  "Incumplir la restricción de paso o de itinerario establecida con ocasión de un acto público, provocando alteraciones menores en su desarrollo.",
  "Incumplir la restricción de paso o de itinerario establecida con ocasión de una reunión o manifestación, provocando alteraciones menores en su desarrollo."],
"SC-37-4": [
  "Faltar al respeto y consideración a un miembro de las Fuerzas y Cuerpos de Seguridad en el ejercicio de sus funciones de protección de la seguridad."],
"SC-37-5": [
  "Ejecutar actos de exhibición obscena.",
  "Realizar actos que atentan contra la libertad e indemnidad sexual.",
  "Incitar a la realización de actos que atentan contra la libertad e indemnidad sexual."],
"SC-37-6": [
  "Proyectar un haz de luz con un dispositivo sobre miembros de las Fuerzas y Cuerpos de Seguridad para impedir o dificultar el ejercicio de sus funciones."],
"SC-37-7": [
  "Ocupar un inmueble, vivienda o edificio ajeno contra la voluntad de su propietario, arrendatario o titular de otro derecho sobre él, cuando no constituya delito.",
  "Permanecer en un inmueble, vivienda o edificio ajeno contra la voluntad de su propietario, arrendatario o titular de otro derecho sobre él, cuando no constituya delito.",
  "Ocupar la vía pública contra lo dispuesto por la ley o contra la decisión adoptada por la autoridad competente."],
"SC-37-7-VEN": [
  "Ocupar la vía pública para la venta ambulante no autorizada."],
"SC-37-8": [
  "No denunciar la pérdida de la documentación de un arma.",
  "No denunciar la sustracción de la documentación de un arma.",
  "No adoptar las medidas necesarias para la conservación de la documentación de un arma.",
  "No denunciar la pérdida o sustracción de explosivos, cartuchería o artículos pirotécnicos o de su documentación."],
"SC-37-9": [
  "Cumplimentar de forma irregular los registros obligatorios de una actividad con trascendencia para la seguridad ciudadana.",
  "Anotar datos o circunstancias falsos en los registros obligatorios de una actividad con trascendencia para la seguridad ciudadana.",
  "Omitir dentro de plazo las comunicaciones obligatorias de una actividad con trascendencia para la seguridad ciudadana."],
"SC-37-10": [
  "No obtener la documentación personal legalmente exigida (DNI obligatorio a partir de los 14 años).",
  "No denunciar la pérdida o extravío de la documentación personal legalmente exigida.",
  "No denunciar la sustracción de la documentación personal legalmente exigida."],
"SC-37-11": [
  "No custodiar ni conservar con la diligencia debida la documentación personal legalmente exigida, al tratarse de la tercera o posterior pérdida o extravío en el plazo de un año."],
"SC-37-12": [
  "Negarse a entregar la documentación personal legalmente exigida, habiéndose acordado su retirada o retención."],
"SC-37-13": [
  "Causar daños en bienes muebles o inmuebles de uso o servicio público, cuando no constituya infracción penal.",
  "Deslucir bienes muebles o inmuebles de uso o servicio público.",
  "Causar daños en bienes muebles o inmuebles privados situados en la vía pública, cuando no constituya infracción penal.",
  "Deslucir bienes muebles o inmuebles privados situados en la vía pública."],
"SC-37-14": [
  "Escalar un edificio sin autorización, con riesgo cierto de causar daños a las personas o a los bienes.",
  "Escalar un monumento sin autorización, con riesgo cierto de causar daños a las personas o a los bienes."],
"SC-37-15": [
  "Retirar las vallas colocadas por las Fuerzas y Cuerpos de Seguridad para delimitar un perímetro de seguridad.",
  "Retirar el encintado colocado por las Fuerzas y Cuerpos de Seguridad para delimitar un perímetro de seguridad.",
  "Retirar o mover los elementos fijos o móviles colocados por las Fuerzas y Cuerpos de Seguridad para delimitar un perímetro de seguridad."],
"SC-37-16": [
  "Dejar sueltos animales feroces o dañinos.",
  "Dejar animales feroces o dañinos en condiciones de causar daño.",
  "Abandonar animales domésticos en condiciones en que pueda peligrar su vida."],
"SC-37-17": [
  "Consumir bebidas alcohólicas en la vía o lugar público, perturbando gravemente la tranquilidad ciudadana.",
  "Consumir bebidas alcohólicas en un transporte público, perturbando gravemente la tranquilidad ciudadana.",
  "Consumir bebidas alcohólicas en un establecimiento público, perturbando gravemente la tranquilidad ciudadana."]
};
T["SC-36-6"] = [...T["SC-36-6-DES"], ...T["SC-36-6-ID"]];
for (const i of INFRACCIONES) if (T[i.id]) i.textos = T[i.id];
const n37_16 = INFRACCIONES.find(i => i.id === "SC-37-16");
if (n37_16 && !/Ley 2\/2023/.test(n37_16.nota || "")) n37_16.nota = (n37_16.nota ? n37_16.nota + "\n" : "") + "Si el abandono no pone en peligro la vida del animal, se denuncia por la Ley 2/2023 GV de protección animal (pestaña PPP y animales), no por la Ley 4/1994, que está derogada.";
})();

// Quitar las secciones sin contenido
for (const k of Object.keys(MODULOS)) if (!MODULOS[k].listo) delete MODULOS[k];

// Orden de las secciones: el que se muestra en la app
(function () {
  const orden = ["TRA", "SEC", "ACU", "MOV", "EEP", "ANI", "OCU", "PMR", "DRO", "BOU", "PRO"];
  const e = Object.entries(MODULOS).sort((a, b) => {
    const ia = orden.indexOf(a[0]), ib = orden.indexOf(b[0]);
    return (ia < 0 ? 99 + (a[1].listo ? 0 : 50) : ia) - (ib < 0 ? 99 + (b[1].listo ? 0 : 50) : ib);
  });
  for (const [k] of e) delete MODULOS[k];
  for (const [k, v] of e) MODULOS[k] = v;
})();
