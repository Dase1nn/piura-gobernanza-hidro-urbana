/* ==========================================================================
   LÓGICA INTERACTIVA, REVEAL.JS, ANIME.JS V4, NOTAS Y MODO DEFENSA Q&A
   Pulido con Anime.js v4.5 + Emil Kowalski Design Engineering + Impeccable
   Grupo 5 · Gobernanza Hidro-Urbana en Piura Metropolitana (2026–2036)
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const A = window.anime || null;

  /* ------------------------------------------------------------------------
     1. DATOS ESTRUCTURADOS (100 % ALINEADOS AL DOCUMENTO VERIFICADO)
     ------------------------------------------------------------------------ */

  const MAP_NODES = {
    1: {
      theme: 'alert',
      badge: 'Incumplimiento inmobiliario',
      title: 'Corredor Los Ejidos – Av. Chulucanas y Ciudad del Sol',
      metric: '>4 años sin pozo exigido desde 2017',
      desc: 'El Condominio Ciudad del Sol entregó 6 torres (500 familias, rumbo a 22) sin construir su fuente propia, generando agua turbia, racionamiento y una sanción apelada de INDECOPI Piura (Res. N.° 710-2025).',
      source: 'Fuente: Norte Sostenible (2026); Zapata Ruiz (2024).'
    },
    2: {
      theme: 'alert',
      badge: 'Exclusión periférica',
      title: 'Los Ejidos de Huan (Medio Piura)',
      metric: '>1,200 usuarios con 1 solo pilón público',
      desc: 'Familias que pagan más de S/ 12,000 mensuales sin deudas siguen excluidas de redes domiciliarias y exigen su inclusión en el megaproyecto estatal (CUI N.° 2302373).',
      source: 'Fuente: Ramos Culquicondor, Diario La Hora (2026).'
    },
    3: {
      theme: 'alert',
      badge: 'Conflicto por sobrecarga',
      title: 'Asentamiento Humano Ollanta Humala Tasso',
      metric: 'Caso Defensoría 1438-0925',
      desc: 'Colapso y despresurización de redes vecinales tras factibilidades otorgadas a proyectos inmobiliarios colindantes (Mar Verde y Corales II) sin ampliación de fuentes.',
      source: 'Fuente: Defensoría del Pueblo, Reporte N.° 270 (2026a).'
    },
    4: {
      theme: 'wetland',
      badge: 'Riesgo pluvial y amortiguamiento',
      title: '78 cuencas ciegas y Humedal Santa Julia',
      metric: '37 infraestructuras críticas (>150,000 conexiones)',
      desc: 'La urbanización sobre depresiones y el borde del Humedal Santa Julia elimina la retención natural frente al Fenómeno El Niño; SUNASS habilitó más de S/ 32.2 millones preventivos.',
      source: 'Fuente: SUNASS (2026c); Rodríguez Mogollón & Pasache Prieto (2026).'
    }
  };

  const POWER_ACTORS = {
    distritos: {
      theme: 'bloqueador',
      role: 'Fricción · Arbitraje regulatorio',
      name: 'Municipalidades de Castilla y Veintiséis de Octubre',
      interest: 'Captar inversión inmobiliaria, recaudar licencias y diferenciarse políticamente de la municipalidad provincial.',
      power: 'Otorgan licencias de habilitación y Recepción Municipal de Obras bajo la Ley N.° 29090.',
      position: 'Ambivalentes: un convenio voluntario por sí solo incentiva flexibilizar requisitos locales.',
      takeaway: '<strong>Respuesta de diseño:</strong> Plan Metropolitano vinculante + filtro sanitario único de EPS Grau con OTASS + control concurrente de Contraloría.'
    },
    inmobiliarias: {
      theme: 'bloqueador',
      role: 'Veto legal · Capital privado',
      name: 'Empresas desarrolladoras inmobiliarias',
      interest: 'Maximizar renta del suelo, acortar plazos de licencia e independización y reducir costos de pozos y drenaje.',
      power: 'Capital financiero, influencia local y capacidad de impugnar normas ante INDECOPI por barreras burocráticas.',
      position: 'Opositoras activas ante arbitrariedad municipal; cooperadoras pragmáticas ante reglas estables con respaldo legal.',
      takeaway: '<strong>Respuesta de diseño:</strong> Cierre estricto en la Ley N.° 29090 y directiva nacional de saneamiento, con plazos transparentes y cero cargas atípicas.'
    },
    asentamientos: {
      theme: 'bloqueador',
      role: 'Tensión social condicional',
      name: '40 Asentamientos Humanos y sectores periféricos',
      interest: 'Agua continua y segura, fin de cobros abusivos, alivio de redes y destrabe físico-legal (Caso 1382-0924).',
      power: 'Movilización territorial, reclamos masivos ante SUNASS y Defensoría, y alto peso electoral local.',
      position: 'Aliados vigilantes si ven mejoras, pero resistentes si se imponen medidores antes de mejorar el servicio o se aplica la O.M. N.° 387 sin alternativa.',
      takeaway: '<strong>Respuesta de diseño:</strong> Regla «servicio primero en asentamientos», revisión técnica de zonas de riesgo y mesa vecinal con Defensoría.'
    },
    mpp: {
      theme: 'impulsor',
      role: 'Coalición impulsora · Rectoría urbana',
      name: 'Municipalidad Provincial de Piura (MPP)',
      interest: 'Ejecutar el Plan Metropolitano 2020–2040 aprobado por unanimidad en marzo 2026 y contener la conflictividad.',
      power: 'Ordenanzas metropolitanas vinculantes sobre zonificación, drenaje sostenible y protección de humedales (Ley N.° 27972 y Ley N.° 31313).',
      position: 'Impulsora principal; enfrenta el riesgo de transición de autoridades en enero de 2027.',
      takeaway: '<strong>Respuesta de diseño:</strong> Acta de transferencia en diciembre 2026 y aprobación de normas en los primeros 120 días de 2027.'
    },
    eps: {
      theme: 'impulsor',
      role: 'Palanca técnica decisiva',
      name: 'EPS Grau S.A. bajo tutela del OTASS',
      interest: 'Contener la deuda concursal (~S/ 300 M), frenar sobrecargas sin pozo y reducir gasto reactivo en cisternas.',
      power: 'Cuello de botella único metropolitano para factibilidades y conformidades sanitarias bajo tutela nacional.',
      position: 'Impulsora técnica (ya pidió fuentes propias), pero cautelosa frente a recibir pozos sin sustento operativo.',
      takeaway: '<strong>Respuesta de diseño:</strong> S/ 0 a la caja concursal, fideicomiso tarifario intangible y medidores al nacer en proyectos nuevos.'
    },
    sunass: {
      theme: 'impulsor',
      role: 'Aliado regulador clave',
      name: 'SUNASS (Oficina Desconcentrada Piura)',
      interest: 'Reducir pérdidas de agua (>60 %), proteger usuarios (7,384 orientaciones) y prevenir colapsos ante El Niño.',
      power: 'Regulación tarifaria, evaluación anual de metas y autorización de más de S/ 32.2 millones preventivos.',
      position: 'Aliado técnico firme dentro de sus competencias regulatorias.',
      takeaway: '<strong>Respuesta de diseño:</strong> Integrar metas de micromedición en el plan maestro de inversiones y auditar el avance de las 37 infraestructuras.'
    },
    defensoria: {
      theme: 'impulsor',
      role: 'Mediación y legitimidad social',
      name: 'Defensoría del Pueblo (Piura)',
      interest: 'Tutelar el derecho humano al agua y prevenir el escalamiento de los 14 conflictos registrados en la región.',
      power: 'Requerimientos institucionales, alertas tempranas y legitimidad aceptada por vecinos y autoridades.',
      position: 'Aliado clave para garantizar transparencia y credibilidad en la periferia.',
      takeaway: '<strong>Respuesta de diseño:</strong> Coconducción permanente de la mesa vecinal de vigilancia y reportes trimestrales públicos.'
    },
    ana: {
      theme: 'arbitro',
      role: 'Árbitro técnico del recurso hídrico',
      name: 'Autoridad Nacional del Agua (ANA)',
      interest: 'Evitar el agotamiento y salinización del acuífero del Medio y Bajo Piura.',
      power: 'Otorga acreditación de disponibilidad hídrica y licencias de uso subterráneo (Ley N.° 29338).',
      position: 'Aliado técnico sujeto a dotación local y cumplimiento estricto de procedimientos nacionales.',
      takeaway: '<strong>Respuesta de diseño:</strong> Respetar el trámite regular ante la ANA y cofinanciar la red base de monitoreo piezométrico.'
    },
    sunarp: {
      theme: 'arbitro',
      role: 'Árbitro de legalidad registral',
      name: 'SUNARP (Zona Registral Piura)',
      interest: 'Aplicar calificación registral estricta conforme a la normativa nacional vigente.',
      power: 'Tacha de plano cualquier carga u obligación municipal que no esté tipificada en ley nacional.',
      position: 'Neutral y estrictamente reglada; no negocia excepciones locales.',
      takeaway: '<strong>Respuesta de diseño:</strong> Cierre en Recepción Municipal bajo la Ley N.° 29090 y cero cargas atípicas fuera de norma nacional.'
    },
    contraloria: {
      theme: 'arbitro',
      role: 'Control externo preventivo',
      name: 'Contraloría General de la República',
      interest: 'Prevenir daño patrimonial y asegurar legalidad en licencias municipales y obras de saneamiento.',
      power: 'Control concurrente y auditorías sobre comisiones técnicas distritales y convenios.',
      position: 'Garante institucional que disciplina a los municipios sin intervenir en la gestión política.',
      takeaway: '<strong>Respuesta de diseño:</strong> Control concurrente en comisiones distritales y auditoría de la directiva excepcional de 2023.'
    },
    mvcs: {
      theme: 'arbitro',
      role: 'Financista de obras estructurales',
      name: 'Ministerio de Vivienda (MVCS)',
      interest: 'Cerrar brechas estructurales de saneamiento y sustituir subsidios repetitivos de emergencia.',
      power: 'Financia y ejecuta el megaproyecto estatal (CUI N.° 2302373) y la ampliación de Curumuy.',
      position: 'Condiciona la expansión estructural de oferta según los plazos de inversión nacional.',
      takeaway: '<strong>Respuesta de diseño:</strong> Atribución honesta (Nivel A vs. Nivel B) y enlaces modulares de última milla para no paralizar resultados.'
    }
  };

  const SCENARIOS = {
    tendencial: {
      theme: 'tendencial',
      anfVal: '>50 % pérdidas',
      anfScale: 0.76,
      anfColor: '#52606D',
      anfSub: 'EPS Grau sigue sin caja propia para renovar redes y depende de auxilios en cisternas.',
      fenVal: '78 cuencas vulnerables',
      fenScale: 0.28,
      fenColor: '#52606D',
      fenSub: 'Atención solo con bombeos reactivos tras cada lluvia intensa; drenaje urbano sin reforma.',
      socVal: 'Racionamiento 12 h',
      socScale: 0.32,
      socColor: '#52606D',
      socSub: 'Nuevos casos tipo Ciudad del Sol y litigios permanentes en SUNASS e INDECOPI.',
      driver: 'Expansión periférica dispersa, arbitraje regulatorio entre distritos y subsidios reactivos para camiones cisterna.',
      decision: 'Plan Metropolitano sin reglamento hídrico operativo y factibilidades temporales sin seguimiento posterior.',
      outcome: 'Pozos más agotados, demoras en Curumuy y racionamiento de medio día normalizado en toda la metrópoli.'
    },
    critico: {
      theme: 'critico',
      anfVal: 'Colapso financiero',
      anfScale: 0.96,
      anfColor: '#C84B31',
      anfSub: 'Caída de cobranza impide cumplir el plan concursal al 2034 y dispara la crisis operativa.',
      fenVal: 'Colapso 37 activos',
      fenScale: 0.14,
      fenColor: '#C84B31',
      fenSub: 'Inundación de estaciones de bombeo obliga a cortar el agua potable para evitar desbordes.',
      socVal: 'Crisis gobernabilidad',
      socScale: 0.16,
      socColor: '#C84B31',
      socSub: 'Escalamiento de conflictos en los 40 asentamientos y desvalorización del suelo periférico.',
      driver: 'Fenómeno El Niño severo seguido de sequía prolongada sobre 78 cuencas ciegas y un Poechos aún más colmatado.',
      decision: 'Inacción preventiva en drenaje sostenible, ocupación del Humedal Santa Julia y gasto exclusivo de emergencia.',
      outcome: 'Salinización aguda del acuífero, cortes masivos prolongados y crisis sanitaria simultánea en agua y desagüe.'
    },
    deseado: {
      theme: 'deseado',
      anfVal: '40 % o menos',
      anfScale: 0.38,
      anfColor: '#2D6A4F',
      anfSub: 'Baja realista de 20 puntos: mitad control local y medición, mitad renovación estatal.',
      fenVal: '37/37 protegidas',
      fenScale: 1.0,
      fenColor: '#2D6A4F',
      fenSub: '15 % de drenaje sostenible (SUDS), piezómetros y Humedal Santa Julia blindado.',
      socVal: 'Reclamos −50 %',
      socScale: 0.88,
      socColor: '#0E7490',
      socSub: 'Fin del pilón único en Ejidos de Huan (2031) e integración formal al 2036 tras curva J.',
      driver: 'Reforma del Plan Metropolitano, filtro único de EPS Grau con el OTASS, ley de habilitaciones e inversión nacional.',
      decision: 'Convenio tripartito en dos fases digitales, directiva permanente de fuentes propias y trámite regular ante la ANA.',
      outcome: '95 % a 100 % de nuevas habilitaciones controladas, salida concursal tras 2034 y resiliencia pluvial gradual.'
    }
  };

  const TIMELINE_HITS = [
    {
      title: 'Diciembre 2026: Expediente y acta de transferencia municipal',
      text: 'Entrega formal del expediente técnico, la línea base verificada y la recomendación vinculante dentro del acta de transferencia para evitar la pérdida de continuidad en el cambio de gestión.',
      resp: 'MPP saliente y equipo técnico del Plan de Desarrollo Metropolitano.'
    },
    {
      title: 'Primeros 120 días de 2027: Arranque normativo y blindaje',
      text: 'Firma del convenio marco tripartito, reforma del reglamento del PDM (15 % SUDS y Humedal Santa Julia), directiva permanente de fuentes propias, medidores al nacer e instalación de la mesa vecinal.',
      resp: 'Nueva MPP, EPS Grau con OTASS, ANA y Defensoría del Pueblo.'
    },
    {
      title: 'Año 2028: Evidencia base, control concurrente y primeras 15 obras',
      text: 'Catastro metropolitano de pozos y auditoría de la directiva de 2023 con Contraloría, protocolo digital estatal en operación, saneamiento técnico de Ejidos de Huan, alivio en Ollanta Humala y protección de las primeras 15 infraestructuras ante El Niño.',
      resp: 'MPP, distritos, EPS Grau con OTASS, ANA, Contraloría y SUNASS.'
    },
    {
      title: 'Mediano plazo (2029–2031): Ventanilla única y fin del pilón único',
      text: 'Consolidación de la ventanilla única digital (70 % habilitaciones controladas y 65 % con SUDS), 22 infraestructuras protegidas, enlaces operando en Ejidos de Huan (fin del pilón único), medición gradual tras mejorar servicio y pérdidas en 50 % o menos.',
      resp: 'MPP, EPS Grau con OTASS, MVCS, ANA, SUNASS e inmobiliarias.'
    },
    {
      title: 'Largo plazo (2032–2036): Resiliencia plena y salida concursal',
      text: 'Control en 95 % a 100 % de habilitaciones, 37 de 37 infraestructuras protegidas, conexión formal en sectores trazadores (16–18 h/día sujeta al megaproyecto nacional), agua no facturada en 40 % o menos, reclamos −50 % y salida concursal post-2034.',
      resp: 'MPP, EPS Grau, ANA, SUNASS, MVCS y comités vecinales.'
    }
  ];

  const BUDGET_ITEMS = [
    {
      title: 'S/ 0 de carga a la caja concursal de EPS Grau · Rubro 1 (29.1 %)',
      text: 'Preinversión y enlaces de última milla (S/ 1.15 M): financiado con aportes de saneamiento, Obras por Impuestos y transferencias MVCS/OTASS. Pozos privados (S/ 0.85–1.4 M) los paga cada inmobiliaria.'
    },
    {
      title: 'S/ 0 de carga a la caja concursal de EPS Grau · Rubro 2 (22.8 %)',
      text: 'Micromedición focalizada y catastro comercial (S/ 0.90 M): financiado mediante transferencias OTASS y MVCS junto con reservas autorizadas por SUNASS, iniciando en proyectos nuevos y grandes usuarios.'
    },
    {
      title: 'S/ 0 de carga a la caja concursal de EPS Grau · Rubro 3 (21.5 %)',
      text: 'Mapa de cuencas, red base del acuífero y estudios de riesgo (S/ 0.85 M): financiado con presupuesto MPP, fondo preventivo de SUNASS (>S/ 32.2 M disponibles) y cooperación técnica.'
    },
    {
      title: 'S/ 0 de carga a la caja concursal de EPS Grau · Rubro 4 (16.5 %)',
      text: 'Catastro de pozos, auditoría 2023 y protocolo digital estatal (S/ 0.65 M): financiado con presupuesto MPP y asistencia técnica directa del OTASS y la ANA.'
    },
    {
      title: 'S/ 0 de carga a la caja concursal de EPS Grau · Rubro 5 (10.1 %)',
      text: 'Gobernanza, soporte legal registral y mesa vecinal (S/ 0.40 M): financiado con recursos ordinarios MPP y articulación con Defensoría del Pueblo y Contraloría.'
    }
  ];

  const RISKS_DATA = {
    R1: {
      title: 'R1 · Judicialización o denuncia ante INDECOPI',
      pill: 'Impacto Alto · Prob. Alta',
      body: 'Promotoras impugnan la reforma del Plan Metropolitano o la directiva sanitaria como supuesta barrera burocrática.',
      mit: '<strong>Mitigación concreta:</strong> Anclar cargas únicamente en la Ley N.° 29090, respetar el trámite regular ante la ANA y publicar sustento técnico con plazos transparentes.'
    },
    R2: {
      title: 'R2 · Gasto operativo y mantenimiento insostenible',
      pill: 'Impacto Muy Alto · Prob. Alta',
      body: 'EPS Grau recibe pozos inmobiliarios sin caja para energía y mantenimiento, agravando su pasivo concursal (~S/ 300 M).',
      mit: '<strong>Mitigación concreta:</strong> Fideicomiso tarifario intangible, medidores al nacer en condominios y grandes usuarios, más soporte técnico del OTASS.'
    },
    R3: {
      title: 'R3 · Salinización o contaminación de fuentes',
      pill: 'Impacto Alto · Prob. Media-Alta',
      body: 'La sobreextracción eleva cloruros y sulfatos, o colapsos de desagües contaminan pozos urbanos operativos.',
      mit: '<strong>Mitigación concreta:</strong> Red base de monitoreo del acuífero, límites con la ANA, análisis sanitarios previos y blindaje de las 37 infraestructuras.'
    },
    R4: {
      title: 'R4 · Rotación política y arbitraje distrital (2027 y 2031)',
      pill: 'Impacto Alto · Prob. Alta',
      body: 'Cambio de gestión municipal en enero de 2027 o flexibilización unilateral de licencias en Castilla y Veintiséis de Octubre.',
      mit: '<strong>Mitigación concreta:</strong> Acta de transferencia en diciembre 2026, ordenanza vinculante del PDM, filtro único de EPS Grau con OTASS y control concurrente.'
    },
    R5: {
      title: 'R5 · Retraso en megaproyectos nacionales del MVCS',
      pill: 'Impacto Alto · Prob. Alta',
      body: 'Demoras de licitación o arbitrajes en Invierte.pe postergan el megaproyecto estatal (CUI N.° 2302373) y Curumuy.',
      mit: '<strong>Mitigación concreta:</strong> Paquetes modulares de enlace de última milla vía Obras por Impuestos y priorización de pozos validados para entregar resultados intermedios.'
    }
  };

  /* Notas de presentador para 2 expositores (suma exacta = 10:00) */
  const PRESENTER_NOTES = {
    1: {
      speaker: 'Expositor 1',
      window: '0:00 – 1:05 (65 s)',
      bullets: [
        'Salude al Concejo y a la Gerencia de la MPP: esta asesoría plantea que la crisis de Piura no es solo física, sino una desconexión entre cómo se aprueba la ciudad y quién cuida el agua.',
        'Delimite rápido el alcance: intervenimos en Piura, Castilla y Veintiséis de Octubre, donde se concentra la presión sobre el acuífero.',
        'Resalte los cuatro números clave de la derecha y cierre con la promesa de factibilidad: S/ 3.95 millones estrictamente de gestión, sin tocar la caja concursal de EPS Grau.'
      ],
      cue: null
    },
    2: {
      speaker: 'Expositor 1',
      window: '1:05 – 2:25 (80 s)',
      bullets: [
        'En la Pestaña A, haga clic en dos nodos clave: el Condominio Ciudad del Sol (vivienda formal entregada sin el pozo exigido desde 2017) y Ejidos de Huan (más de 1,200 vecinos con un solo pilón pese a pagar al día).',
        'Pase a la Pestaña B (Radiografía): muestre la doble presión entre un Poechos con 651 millones de m³ de sedimentos y pozos que rinden menos de la mitad con 89 % de cloruros fuera de norma.',
        'Conecte con la insolvencia de EPS Grau: perder más del 60 % del agua equivale a S/ 4–5 millones al mes y explica las 7,384 orientaciones en SUNASS solo en el primer semestre de 2026.'
      ],
      cue: null
    },
    3: {
      speaker: 'Expositor 1',
      window: '2:25 – 3:40 (75 s)',
      bullets: [
        'Explique el mapa de poder sin leer cada etiqueta: enfóquese en el cuadrante superior izquierdo, donde viven los bloqueos reales de la gestión pública peruana.',
        'Haga clic en Distritos e Inmobiliarias: un convenio voluntario fracasa por arbitraje regulatorio en Castilla o Veintiséis de Octubre, y una norma municipal sin base legal cae en INDECOPI.',
        'Señale a los árbitros azules (ANA, SUNARP y Contraloría): el diseño no pelea contra sus límites, sino que usa la ley nacional a nuestro favor.'
      ],
      cue: null
    },
    4: {
      speaker: 'Expositor 1',
      window: '3:40 – 4:45 (65 s)',
      bullets: [
        'Alterne rápidamente el selector de escenarios: muestre primero «Crítico · El Niño» para evidenciar el riesgo de colapso simultáneo de 37 activos y 78 cuencas ciegas.',
        'Cambie a «Deseado · Factible»: destaque cómo las tres barras cambian hacia pérdidas de 40 % o menos, 37/37 infraestructuras protegidas y reclamos a la mitad.',
        'Cierre el Bloque 1 dando el pase limpio al Expositor 2.'
      ],
      cue: 'Frase de pase al Expositor 2: «Con el diagnóstico y los tres escenarios sobre la mesa, doy pase a mi compañero para presentar la propuesta concreta, cómo sobrevivir a la transición de 2027 y los indicadores de control».'
    },
    5: {
      speaker: 'Expositor 2',
      window: '4:45 – 6:00 (75 s)',
      bullets: [
        'Retome con el Objetivo General en una sola frase: articular a los tres distritos y al Estado usando palancas que ya existen en la ley peruana.',
        'Recorra las 3 tarjetas Bento: en el Frente 1 enfatice la regla de oro «medidor al nacer en inmobiliarias, servicio primero en asentamientos» y el cierre en Recepción Municipal respetando SUNARP.',
        'En el Frente 2 destaque el 15 % de drenaje sostenible y el fondo ya habilitado por SUNASS (>S/ 32.2 M); en el Frente 3, el paquete de S/ 1.15 M para última milla y los 40 asentamientos.'
      ],
      cue: null
    },
    6: {
      speaker: 'Expositor 2',
      window: '6:00 – 7:10 (70 s)',
      bullets: [
        'Ataque la pregunta más difícil del jurado: ¿qué pasa cuando cambien los alcaldes en enero de 2027?',
        'Explique los 3 candados superiores: PDM vinculante + filtro sanitario único de EPS Grau bajo OTASS (que no depende del alcalde distrital) + control concurrente de Contraloría.',
        'Haga clic en los hitos «Dic 2026», «120 días 2027» y «2029–2031» para mostrar una interoperabilidad digital realista en dos fases.'
      ],
      cue: null
    },
    7: {
      speaker: 'Expositor 2',
      window: '7:10 – 8:15 (65 s)',
      bullets: [
        'Muestre la barra apilada de S/ 3.95 millones y aclare qué compra y qué NO compra: es un presupuesto honesto de gestión, catastro, medición focalizada y última milla.',
        'Enfatice la caja verde: S/ 0 a la caja concursal de EPS Grau; el pozo privado lo paga la inmobiliaria y las obras troncales las financia el MVCS.',
        'Haga clic en R4 y R5 en la matriz de riesgos para demostrar prevención frente al cambio municipal y frente a los retrasos de Invierte.pe.'
      ],
      cue: null
    },
    8: {
      speaker: 'Expositor 2',
      window: '8:15 – 9:15 (60 s)',
      bullets: [
        'Explique por qué dividimos los indicadores en Nivel A y Nivel B: rigor y honestidad causal ante el Concejo.',
        'En Nivel A somos 100 % responsables de controlar habilitaciones, exigir SUDS, proteger las 37 infraestructuras y eliminar el pilón único de Ejidos de Huan al 2031.',
        'En Nivel B señale el gráfico de la «Curva J»: advertimos desde hoy un repunte temporal de reclamos en 2027–2028 por auditorías y sinceramiento, antes de caer 50 % al 2036.'
      ],
      cue: null
    },
    9: {
      speaker: 'Expositor 2',
      window: '9:15 – 10:00 (45 s)',
      bullets: [
        'Sintetice en una sola idea los 3 límites del Estado que esta propuesta resuelve sin utopías.',
        'Enumere con ritmo ejecutivo las 4 decisiones inmediatas (01 transferencia dic. 2026, 02 candados normativos 2027, 03 catastro y 15 obras 2028, 04 justicia territorial en la periferia).',
        'Cierre agradeciendo al Concejo e indicando que tienen los anexos legales, de riesgos y presupuesto listos en pantalla (tecla Q) para los 5 minutos de preguntas.'
      ],
      cue: 'Cierre: «Muchas gracias. Quedamos a disposición del Concejo y del jurado para sus preguntas».'
    }
  };

  /* ------------------------------------------------------------------------
     2. MOTOR DE COREOGRAFÍA ANIME.JS V4 (CANCELABLE + REDUCED-MOTION SAFE)
     ------------------------------------------------------------------------ */

  let activeTimeline = null;

  function cancelSlideTimeline() {
    if (activeTimeline) {
      try { activeTimeline.cancel(); } catch (_) {}
      activeTimeline = null;
    }
  }

  /* Enmascarado suave con blur(2px) al cambiar texto/contenido dinámico (Emil Kowalski) */
  function swapWithBlur(el, applyUpdate) {
    if (!el || prefersReducedMotion) {
      applyUpdate();
      return;
    }
    el.classList.add('swap-surface', 'is-swapping');
    window.setTimeout(() => {
      applyUpdate();
      requestAnimationFrame(() => {
        el.classList.remove('is-swapping');
      });
    }, 85);
  }

  function animateSvgFlows(selector, durationMs) {
    if (!A || prefersReducedMotion || !A.svg || !A.svg.createDrawable) return;
    const els = document.querySelectorAll(selector);
    if (!els.length) return;
    try {
      A.animate(A.svg.createDrawable(selector), {
        draw: ['0 0', '0 1'],
        duration: durationMs || 720,
        ease: 'outQuart',
        delay: A.stagger(80)
      });
    } catch (_) {}
  }

  function runSlideChoreography(slideIndex) {
    cancelSlideTimeline();
    const sections = document.querySelectorAll('.reveal .slides > section');
    const sec = sections[slideIndex];
    if (!sec || !A || prefersReducedMotion) return;

    const num = slideIndex + 1;
    const animItems = sec.querySelectorAll('.anim-item');

    const tl = A.createTimeline({
      defaults: { ease: 'outExpo', duration: 460 }
    });
    activeTimeline = tl;

    // Entrada escalonada no uniforme (gaps se comprimen orgánicamente con outQuad)
    if (animItems.length) {
      tl.add(animItems, {
        translateY: [14, 0],
        opacity: [0, 1],
        scale: [0.985, 1],
        delay: A.stagger(52, { from: 'first', ease: 'outQuad' })
      }, 0);
    }

    // Coreografías específicas por diapositiva
    if (num === 1) {
      sec.querySelectorAll('.kpi-count').forEach((el, idx) => {
        const target = parseInt(el.dataset.target, 10);
        if (isNaN(target)) return;
        const state = { val: 0 };
        A.animate(state, {
          val: target,
          duration: 680,
          delay: 140 + idx * 65,
          ease: 'outExpo',
          onUpdate: () => { el.textContent = String(Math.round(state.val)); }
        });
      });
    } else if (num === 2) {
      if (document.getElementById('s2-pane-map').classList.contains('active')) {
        animateSvgFlows('.draw-river, .draw-corridor', 780);
      } else {
        animateSvgFlows('.draw-flow', 680);
      }
    } else if (num === 3) {
      const bubbles = sec.querySelectorAll('.actor-bubble');
      if (bubbles.length) {
        tl.add(bubbles, {
          opacity: [0, 1],
          scale: [0.92, 1],
          ease: A.spring({ bounce: 0.14, duration: 420 }),
          delay: A.stagger(32, { from: 'center', ease: 'outQuad' })
        }, 120);
      }
    } else if (num === 4) {
      const activeBtn = sec.querySelector('.scen-btn.active');
      const key = activeBtn ? activeBtn.dataset.scen : 'deseado';
      const s = SCENARIOS[key];
      if (s) {
        ['m-anf-bar', 'm-fen-bar', 'm-soc-bar'].forEach((id, i) => {
          const bar = document.getElementById(id);
          const sc = [s.anfScale, s.fenScale, s.socScale][i];
          if (bar) {
            tl.add(bar, {
              scaleX: [0.05, sc],
              duration: 520,
              ease: 'outExpo'
            }, 140 + i * 55);
          }
        });
      }
    } else if (num === 6) {
      animateSvgFlows('.draw-lock-arrow', 540);
    } else if (num === 7) {
      const segs = sec.querySelectorAll('.sb-seg');
      if (segs.length) {
        tl.add(segs, {
          scaleX: [0.04, 1],
          opacity: [0.4, 1],
          duration: 460,
          delay: A.stagger(48, { from: 'first', ease: 'outQuad' })
        }, 140);
      }
    } else if (num === 8) {
      // Barras GPU scaleX en Nivel A y Nivel B
      const fills = sec.querySelectorAll('.ind-bar-fill');
      fills.forEach((bar, i) => {
        const sc = parseFloat(bar.dataset.scale || '0.95');
        tl.add(bar, {
          scaleX: [0.03, sc],
          duration: 620,
          ease: 'outExpo'
        }, 130 + i * 55);
      });
      // Trazado real de la «Curva J» con anime.svg.createDrawable + puntos secuenciales
      try {
        if (A.svg && A.svg.createDrawable) {
          tl.add(A.svg.createDrawable('.jcurve-path'), {
            draw: ['0 0', '0 1'],
            duration: 900,
            ease: 'outQuart'
          }, 220);
        }
      } catch (_) {}
      const dots = sec.querySelectorAll('.jcurve-dot');
      if (dots.length) {
        tl.add(dots, {
          opacity: [0, 1],
          scale: [0.88, 1],
          ease: A.spring({ bounce: 0.16, duration: 360 }),
          delay: A.stagger(110, { from: 'first', ease: 'outQuad' })
        }, 420);
      }
    }
  }

  /* ------------------------------------------------------------------------
     3. INICIALIZACIÓN DE REVEAL.JS (1280×720 RESPONSIVO)
     ------------------------------------------------------------------------ */

  const deck = new Reveal({
    width: 1280,
    height: 720,
    margin: 0.02,
    minScale: 0.2,
    maxScale: 2.5,
    center: false,
    hash: true,
    controls: false,
    progress: false,
    slideNumber: false,
    overview: true,
    transition: 'slide',
    transitionSpeed: 'default',
    backgroundTransition: 'fade',
    keyboard: {
      83: null, // S
      81: null, // Q
      70: null  // F
    }
  });

  /* ------------------------------------------------------------------------
     4. HUD, NOTAS DE PRESENTADOR Y CRONÓMETRO 10:00
     ------------------------------------------------------------------------ */

  const hudNum = document.getElementById('hud-slide-num');
  const hudBlock = document.getElementById('hud-block-tag');
  const hudFill = document.getElementById('hud-progress-fill');

  const notesDrawer = document.getElementById('notes-drawer');
  const notesSpeaker = document.getElementById('notes-speaker');
  const notesWindow = document.getElementById('notes-window');
  const notesSlideLbl = document.getElementById('notes-slide-lbl');
  const notesBullets = document.getElementById('notes-bullets');
  const notesCue = document.getElementById('notes-cue');

  const qaOverlay = document.getElementById('qa-overlay');

  function updateHudAndNotes(slideIndex) {
    const num = slideIndex + 1;
    const total = 9;
    const section = document.querySelectorAll('.reveal .slides > section')[slideIndex];
    const block = section ? section.dataset.block : 'Bloque 1 · Diagnóstico';
    const speaker = section ? section.dataset.speaker : 'Expositor 1';

    hudNum.textContent = `${String(num).padStart(2, '0')} / 0${total}`;
    hudBlock.textContent = `${block} · ${speaker}`;
    hudFill.style.transform = `scaleX(${(num / total).toFixed(4)})`;

    const note = PRESENTER_NOTES[num];
    if (note) {
      notesSpeaker.textContent = note.speaker;
      notesWindow.textContent = note.window;
      notesSlideLbl.textContent = `Slide ${num} de ${total}`;
      notesBullets.innerHTML = note.bullets.map((b) => `<li>${b}</li>`).join('');
      if (note.cue) {
        notesCue.textContent = note.cue;
        notesCue.style.display = 'block';
      } else {
        notesCue.style.display = 'none';
      }
    }
  }

  /* Cronómetro 10:00 en panel de notas */
  let remainingSeconds = 600;
  let timerInterval = null;
  const timerDisplay = document.getElementById('timer-display');
  const btnTimerToggle = document.getElementById('btn-timer-toggle');
  const btnTimerReset = document.getElementById('btn-timer-reset');

  function renderTimer() {
    const abs = Math.abs(remainingSeconds);
    const mm = String(Math.floor(abs / 60)).padStart(2, '0');
    const ss = String(abs % 60).padStart(2, '0');
    timerDisplay.textContent = remainingSeconds < 0 ? `-${mm}:${ss}` : `${mm}:${ss}`;
    timerDisplay.classList.toggle('overtime', remainingSeconds < 0);
  }

  btnTimerToggle.addEventListener('click', () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      btnTimerToggle.textContent = 'Reanudar';
    } else {
      timerInterval = setInterval(() => {
        remainingSeconds -= 1;
        renderTimer();
      }, 1000);
      btnTimerToggle.textContent = 'Pausar';
    }
  });

  btnTimerReset.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    remainingSeconds = 600;
    btnTimerToggle.textContent = 'Iniciar';
    renderTimer();
  });

  function toggleNotes() {
    notesDrawer.classList.toggle('open');
  }

  function setQaOpen(isOpen) {
    qaOverlay.classList.toggle('open', isOpen);
    deck.configure({ keyboard: !isOpen ? { 83: null, 81: null, 70: null } : false });
  }

  function selectQaTab(tabNum) {
    document.querySelectorAll('.qa-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.qaTab === String(tabNum));
    });
    document.querySelectorAll('.qa-pane').forEach((pane) => {
      pane.classList.toggle('active', pane.id === `qa-pane-${tabNum}`);
    });
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  /* ------------------------------------------------------------------------
     5. INTERACCIONES INTERNAS POR SLIDE (CON FÍSICA Y BLUR SWAP)
     ------------------------------------------------------------------------ */

  // Slide 2: Pestañas A / B
  document.querySelectorAll('[data-s2-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.s2Tab;
      document.querySelectorAll('[data-s2-tab]').forEach((b) => {
        const isActive = b.dataset.s2Tab === target;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      const mapPane = document.getElementById('s2-pane-map');
      const xrayPane = document.getElementById('s2-pane-xray');
      mapPane.classList.toggle('active', target === 'map');
      xrayPane.classList.toggle('active', target === 'xray');

      if (A && !prefersReducedMotion) {
        const activePane = target === 'map' ? mapPane : xrayPane;
        A.animate(activePane, {
          opacity: [0, 1],
          translateY: [8, 0],
          duration: 280,
          ease: 'outExpo'
        });
        if (target === 'xray') {
          animateSvgFlows('.draw-flow', 680);
        } else {
          animateSvgFlows('.draw-river, .draw-corridor', 720);
        }
      }
    });
  });

  // Slide 2: Nodos del mapa interactivo
  function selectMapNode(nodeId) {
    const data = MAP_NODES[nodeId];
    if (!data) return;
    document.querySelectorAll('[data-map-node]').forEach((el) => {
      el.classList.toggle('active', el.dataset.mapNode === String(nodeId));
    });
    const card = document.getElementById('map-node-detail');
    swapWithBlur(card, () => {
      card.classList.toggle('wetland', data.theme === 'wetland');
      document.getElementById('nd-badge').textContent = data.badge;
      document.getElementById('nd-title').textContent = data.title;
      document.getElementById('nd-metric').textContent = data.metric;
      document.getElementById('nd-desc').textContent = data.desc;
      document.getElementById('nd-source').textContent = data.source;
    });
  }

  document.querySelectorAll('[data-map-node]').forEach((el) => {
    el.addEventListener('click', () => selectMapNode(el.dataset.mapNode));
  });

  // Slide 3: Mapa de poder 2×2
  function selectActor(actorKey) {
    const a = POWER_ACTORS[actorKey];
    if (!a) return;
    document.querySelectorAll('.actor-bubble').forEach((b) => {
      b.classList.toggle('active', b.dataset.actor === actorKey);
    });
    const panel = document.getElementById('actor-inspector');
    swapWithBlur(panel, () => {
      panel.classList.remove('impulsor', 'arbitro', 'bloqueador');
      panel.classList.add(a.theme);
      document.getElementById('ai-role').textContent = a.role;
      document.getElementById('ai-name').textContent = a.name;
      document.getElementById('ai-interest').textContent = a.interest;
      document.getElementById('ai-power').textContent = a.power;
      document.getElementById('ai-position').textContent = a.position;
      document.getElementById('ai-takeaway').innerHTML = a.takeaway;
    });
  }

  document.querySelectorAll('.actor-bubble').forEach((btn) => {
    btn.addEventListener('click', () => selectActor(btn.dataset.actor));
  });

  // Slide 4: Selector de 3 escenarios (medidores GPU scaleX con spring)
  function selectScenario(key) {
    const s = SCENARIOS[key];
    if (!s) return;
    document.querySelectorAll('.scen-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.scen === key);
    });
    const stage = document.getElementById('scenario-stage');
    stage.dataset.theme = s.theme;

    swapWithBlur(stage, () => {
      document.getElementById('m-anf-val').textContent = s.anfVal;
      document.getElementById('m-anf-sub').textContent = s.anfSub;
      document.getElementById('m-fen-val').textContent = s.fenVal;
      document.getElementById('m-fen-sub').textContent = s.fenSub;
      document.getElementById('m-soc-val').textContent = s.socVal;
      document.getElementById('m-soc-sub').textContent = s.socSub;
      document.getElementById('sb-driver').textContent = s.driver;
      document.getElementById('sb-decision').textContent = s.decision;
      document.getElementById('sb-outcome').textContent = s.outcome;
    });

    const bars = [
      { id: 'm-anf-bar', sc: s.anfScale, col: s.anfColor },
      { id: 'm-fen-bar', sc: s.fenScale, col: s.fenColor },
      { id: 'm-soc-bar', sc: s.socScale, col: s.socColor }
    ];
    bars.forEach((b) => {
      const el = document.getElementById(b.id);
      if (!el) return;
      el.style.backgroundColor = b.col;
      if (A && !prefersReducedMotion) {
        A.animate(el, {
          scaleX: b.sc,
          ease: A.spring({ bounce: 0.08, duration: 420 })
        });
      } else {
        el.style.transform = `scaleX(${b.sc})`;
      }
    });
  }

  document.querySelectorAll('.scen-btn').forEach((btn) => {
    btn.addEventListener('click', () => selectScenario(btn.dataset.scen));
  });

  // Slide 5: Tarjetas Bento clicables con micro-spring focal
  document.querySelectorAll('[data-bento]').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('[data-bento]').forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      if (A && !prefersReducedMotion) {
        A.animate(card, {
          scale: [0.985, 1],
          ease: A.spring({ bounce: 0.12, duration: 340 })
        });
      }
    });
  });

  // Slide 6: Línea de tiempo (5 hitos)
  function selectTimeline(idx) {
    const hit = TIMELINE_HITS[idx];
    if (!hit) return;
    document.querySelectorAll('[data-tl]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.tl) === idx);
    });
    const detail = document.getElementById('tl-detail');
    swapWithBlur(detail, () => {
      document.getElementById('tl-title').textContent = hit.title;
      document.getElementById('tl-text').textContent = hit.text;
      document.getElementById('tl-resp').textContent = hit.resp;
    });
  }

  document.querySelectorAll('[data-tl]').forEach((btn) => {
    btn.addEventListener('click', () => selectTimeline(Number(btn.dataset.tl)));
  });

  // Slide 7: Presupuesto apilado y 5 riesgos
  function selectBudget(idx) {
    const item = BUDGET_ITEMS[idx];
    if (!item) return;
    document.querySelectorAll('[data-budget]').forEach((el) => {
      el.classList.toggle('active', Number(el.dataset.budget) === idx);
    });
    const box = document.querySelector('.budget-source-box');
    swapWithBlur(box, () => {
      document.getElementById('bs-title').textContent = item.title;
      document.getElementById('bs-text').textContent = item.text;
    });
  }

  document.querySelectorAll('[data-budget]').forEach((el) => {
    el.addEventListener('click', () => selectBudget(Number(el.dataset.budget)));
  });

  function selectRisk(key) {
    const r = RISKS_DATA[key];
    if (!r) return;
    document.querySelectorAll('[data-risk]').forEach((b) => {
      b.classList.toggle('active', b.dataset.risk === key);
    });
    const detail = document.getElementById('risk-detail');
    swapWithBlur(detail, () => {
      document.getElementById('rd-title').textContent = r.title;
      document.getElementById('rd-pill').textContent = r.pill;
      document.getElementById('rd-body').textContent = r.body;
      document.getElementById('rd-mit').innerHTML = r.mit;
    });
  }

  document.querySelectorAll('[data-risk]').forEach((btn) => {
    btn.addEventListener('click', () => selectRisk(btn.dataset.risk));
  });

  /* ------------------------------------------------------------------------
     6. BOTONES HUD, MODAL Y ATAJOS DE TECLADO GLOBALES
     ------------------------------------------------------------------------ */

  document.getElementById('btn-prev').addEventListener('click', () => deck.prev());
  document.getElementById('btn-next').addEventListener('click', () => deck.next());
  document.getElementById('btn-notes').addEventListener('click', toggleNotes);
  document.getElementById('btn-close-notes').addEventListener('click', toggleNotes);
  document.getElementById('btn-qa').addEventListener('click', () => setQaOpen(!qaOverlay.classList.contains('open')));
  document.getElementById('btn-open-qa-cta').addEventListener('click', () => setQaOpen(true));
  document.getElementById('btn-close-qa').addEventListener('click', () => setQaOpen(false));
  document.getElementById('btn-fs').addEventListener('click', toggleFullscreen);

  qaOverlay.addEventListener('click', (e) => {
    if (e.target === qaOverlay) setQaOpen(false);
  });

  document.querySelectorAll('.qa-tab').forEach((btn) => {
    btn.addEventListener('click', () => selectQaTab(btn.dataset.qaTab));
  });

  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const key = e.key.toLowerCase();

    if (key === 'q') {
      e.preventDefault();
      setQaOpen(!qaOverlay.classList.contains('open'));
      return;
    }

    if (qaOverlay.classList.contains('open')) {
      if (e.key === 'Escape') {
        e.preventDefault();
        setQaOpen(false);
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        selectQaTab(e.key);
      }
      return;
    }

    if (key === 's') {
      e.preventDefault();
      toggleNotes();
    } else if (key === 'f') {
      e.preventDefault();
      toggleFullscreen();
    }
  });

  /* ------------------------------------------------------------------------
     7. ARRANQUE DEL DECK
     ------------------------------------------------------------------------ */

  deck.initialize().then(() => {
    const startIdx = deck.getIndices().h;
    updateHudAndNotes(startIdx);
    runSlideChoreography(startIdx);

    deck.on('slidechanged', (event) => {
      updateHudAndNotes(event.indexh);
      runSlideChoreography(event.indexh);
    });
  });
})();
