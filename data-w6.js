// Iberonex — Semana 6 (1 – 7 julio 2026)
// Dashboard de vigilancia estratégica · Edición del 7 de julio de 2026
// Institución 100% online (full distanciel) · Fuentes: investigación web propia (sin PDF de base)
// Cobertura: 21 mercados (12 LATAM + 9 África) · Enfoque: decisiones de inversión y marketing (B2C directo)
// Estructura idéntica a las semanas anteriores. Cada fila del informe se conserva
//   como una entrada independiente, verbatim, sin fusionar ni resumir.
//   Las celdas en blanco (impacto/sugerencia) corresponden a filas de contexto/vigilancia sin arbitraje accionable.

window.IBERONEX_addWeek({
  key: "w6-2026",
  weekNumber: 6,
  year: 2026,
  label: "Semana 6",
  range: "1 – 7 jul 2026",
  weekLabel: "Semana 6 · 1 – 7 julio 2026",
  publishedAt: "2026-07-07",
  format: "tables",

  signals: [],

  tables: {
    LATAM: {
      title: "Latinoamérica",
      subtitle: "Ecuador · Perú · Colombia · Chile · Puerto Rico · El Salvador · Panamá · Costa Rica · Regional LATAM",
      countries: 8,
      rows: [
        {
          country: "Ecuador", region: "Andina",
          info: "Apagones recurrentes en 2026 (hasta 15-17h en Guayaquil) y apagón nacional el 21 de mayo; el sistema opera \"cerca de los límites de inestabilidad\".",
          impact: "Los cortes prolongados golpean la continuidad del alumno y la eficacia de la inversión de captación.",
          suggestion: "Convendría moderar o ajustar la inversión de marketing en Ecuador ante los cortes recurrentes que afectan la continuidad del alumno.",
          priority: "ALTA", source: "Expreso · El Mercurio", origin: "WEB"
        },
        {
          country: "Ecuador", region: "Andina",
          info: "Colombia suspendió la venta de electricidad a Ecuador el 22 de enero 2026, en respuesta a la tasa de seguridad de Noboa a las importaciones colombianas.",
          impact: "La pérdida de importación eléctrica agrava el riesgo de cortes que golpean la continuidad online.",
          suggestion: "",
          priority: "ALTA", source: "Expreso", origin: "WEB"
        },
        {
          country: "Perú", region: "Andina",
          info: "Fuerte inestabilidad política (destitución de Jerí en feb 2026, elecciones del 12 abril, transición hasta el 28 de julio), pero economía y sol estables con inflación baja (~1,7%).",
          impact: "La estabilidad monetaria mantiene fiable el cobro B2C; el ruido político no afecta la operación online.",
          suggestion: "Podría ser interesante alinear campañas en Perú con la estabilidad monetaria y la toma de posesión de julio.",
          priority: "BAJA", source: "El Tiempo", origin: "WEB"
        },
        {
          country: "Perú", region: "Andina",
          info: "Creciente inseguridad ciudadana (sicariato, extorsión) como principal preocupación nacional.",
          impact: "Sin impacto operativo online directo, pero la inquietud por el empleo puede elevar la demanda de reciclaje profesional.",
          suggestion: "",
          priority: "MEDIA", source: "Gestión", origin: "WEB"
        },
        {
          country: "Colombia", region: "Andina",
          info: "Paquete fiscal de emergencia (ene 2026): los servicios digitales prestados desde el exterior a residentes están gravados con IVA del 19%, y la \"enseñanza a distancia\" figura entre los gravables.",
          impact: "IVA del 19% directo sobre el precio B2C a residentes colombianos, con registro ante la DIAN.",
          suggestion: "Convendría integrar el IVA del 19% y el registro ante la DIAN en la evaluación de rentabilidad del mercado colombiano.",
          priority: "ALTA", source: "Sectorial · Uninorte", origin: "WEB"
        },
        {
          country: "Colombia", region: "Andina",
          info: "Régimen de Presencia Económica Significativa (PES) para plataformas extranjeras con ingresos >31.300 UVT o >300.000 usuarios colombianos.",
          impact: "Superados los umbrales, IBERONEX podría tener obligación de declarar renta o pagar un impuesto simplificado.",
          suggestion: "Merecería atención evaluar el umbral del régimen PES a medida que crece el volumen de alumnos colombianos.",
          priority: "MEDIA", source: "La República · Gob.cl", origin: "WEB"
        },
        {
          country: "Chile", region: "Cono Sur",
          info: "Nuevo gobierno de Kast (desde el 11 mar 2026) con fuerte apuesta por la \"economía de la IA\" (cómputo, energía, data centers, talento) y rebaja del impuesto a empresas.",
          impact: "Entorno pro-tecnología favorable, con posible mayor demanda de formación en competencias digitales e IA.",
          suggestion: "",
          priority: "MEDIA", source: "", origin: "WEB"
        },
        {
          country: "Chile", region: "Cono Sur",
          info: "Economía en desaceleración (Imacec negativo 4 meses, desempleo al alza, PIB revisado al 3,5%).",
          impact: "El aumento del desempleo suele elevar la demanda de reciclaje y formación online.",
          suggestion: "Podría representar una oportunidad de captación en Chile el aumento del desempleo y la mayor demanda de reciclaje profesional.",
          priority: "MEDIA", source: "Yahoo/AFP", origin: "WEB"
        },
        {
          country: "Puerto Rico", region: "Centroamérica y Caribe",
          info: "Inestabilidad crónica de la red eléctrica (apagones a nivel isla, fiabilidad \"pobre\", gobierno evaluando prescindir de LUMA) y alza tarifaria (cargo fijo de $4 a $8 y luego $16).",
          impact: "Los cortes recurrentes golpean la continuidad del alumno y la eficacia de la captación.",
          suggestion: "Convendría ponderar la fragilidad eléctrica al dimensionar la inversión de marketing en Puerto Rico.",
          priority: "ALTA", source: "Utility Dive", origin: "WEB"
        },
        {
          country: "El Salvador", region: "Centroamérica y Caribe",
          info: "Fuerte digitalización estatal bajo Bukele (Simple.sv, +200 trámites en línea, firma electrónica); economía dolarizada y estable (~3,3% PIB, inflación 2,5%).",
          impact: "Entorno digital y de pagos maduro y estable, favorable al cobro B2C y a la adopción de servicios online.",
          suggestion: "Podría representar un mercado prioritario de captación por su estabilidad y baja fricción digital.",
          priority: "BAJA", source: "Infobae", origin: "WEB"
        },
        {
          country: "Panamá", region: "Centroamérica y Caribe",
          info: "Lidera el crecimiento centroamericano 2026 (~4,1% PIB), dolarizado y con buena inclusión financiera.",
          impact: "Mercado estable y con capacidad de pago fiable para el cobro B2C de servicios online.",
          suggestion: "Convendría considerar Panamá como mercado prioritario de inversión por su estabilidad y bancarización.",
          priority: "BAJA", source: "El Capital Financiero", origin: "WEB"
        },
        {
          country: "Costa Rica", region: "Centroamérica y Caribe",
          info: "Aplica IVA a servicios digitales de no residentes desde 2020 (tarjetas como agentes de cobro) y evalúa retención en fuente sobre pagos digitales al exterior.",
          impact: "IVA ya aplicable al cobro B2C de alumnos costarricenses vía emisores de tarjeta.",
          suggestion: "Convendría integrar el IVA ya aplicable en Costa Rica en el cálculo de rentabilidad del mercado.",
          priority: "MEDIA", source: "Lexology", origin: "WEB"
        },
        {
          country: "Regional LATAM", region: "Regional",
          info: "Los pagos en tiempo real y sin contacto crecen en Centroamérica (83% contactless); los ingresos por transacciones electrónicas en LATAM podrían triplicarse para 2027.",
          impact: "Mejora progresiva de la infraestructura de cobro digital en la región.",
          suggestion: "",
          priority: "BAJA", source: "Infobae", origin: "WEB"
        }
      ]
    },

    AFRICA: {
      title: "África",
      subtitle: "Nigeria · Senegal · Kenia · Ghana · Camerún · Benín · Costa de Marfil",
      countries: 7,
      rows: [
        {
          country: "Nigeria", region: "África Occidental",
          info: "El nuevo Manual de Divisas del banco central (4ª ed., mayo 2026) limita el pago de matrículas al exterior a US$25.000/semestre y exige remesa directa a la institución educativa.",
          impact: "Fricción de pago transfronterizo directa sobre el cobro B2C a estudiantes nigerianos.",
          suggestion: "",
          priority: "ALTA", source: "Legit.ng · CBN", origin: "WEB"
        },
        {
          country: "Nigeria", region: "África Occidental",
          info: "Depreciación persistente del naira en el mercado paralelo y obligación de desembolsar ≥75% de la asignación de viajes por canales digitales/tarjeta.",
          impact: "El encarecimiento del dólar informal reduce el poder adquisitivo para servicios educativos en divisa.",
          suggestion: "",
          priority: "ALTA", source: "FXC Intelligence", origin: "WEB"
        },
        {
          country: "Senegal", region: "África Occidental",
          info: "Nueva tasa del 3% sobre servicios digitales dirigida a actores tech no residentes activos en el territorio (plan fiscal DGID 2027-2029).",
          impact: "Coste fiscal directo sobre los ingresos B2C generados en Senegal.",
          suggestion: "Convendría integrar el coste de la tasa del 3% en la evaluación de rentabilidad e inversión en el mercado senegalés.",
          priority: "ALTA", source: "Afrimag", origin: "WEB"
        },
        {
          country: "Senegal", region: "África Occidental",
          info: "La tasa sobre pagos electrónicos rinde muy por debajo de lo previsto (57% del objetivo del T1 2026), pero encarece el mobile money.",
          impact: "Encarece el mobile money del estudiante, aunque afecta un canal fuera del control directo de IBERONEX.",
          suggestion: "",
          priority: "MEDIA", source: "OSIRIS · APAnews", origin: "WEB"
        },
        {
          country: "Senegal", region: "África Occidental",
          info: "\"New Deal technologique\": conexión gratuita de 1 millón de personas y formación de 100.000 jóvenes en digital; 60% del presupuesto numérico 2026 a inversión.",
          impact: "La expansión de conectividad y la demanda de formación digital amplían el mercado potencial de alumnos.",
          suggestion: "Podría ser interesante priorizar la inversión de marketing en Senegal por el fuerte impulso público de conectividad y formación digital.",
          priority: "BAJA", source: "Agence Ecofin", origin: "WEB"
        },
        {
          country: "Kenia", region: "África Oriental",
          info: "El impuesto de Presencia Económica Significativa (SEP, ~3% s/ ingresos brutos) grava a proveedores digitales no residentes sin umbral, con registro y declaración mensuales; sumado al IVA del 16%.",
          impact: "Carga fiscal directa (SEP + IVA) sobre el cobro B2C y obligación de registro ante la KRA.",
          suggestion: "Convendría ponderar la carga fiscal (SEP ~3% + IVA 16%) y el registro obligatorio al decidir el nivel de inversión en Kenia.",
          priority: "ALTA", source: "ClearTax · CDH", origin: "WEB"
        },
        {
          country: "Kenia", region: "África Oriental",
          info: "La KRA puede ordenar a la Autoridad de Comunicaciones bloquear el acceso a los sitios de proveedores no conformes.",
          impact: "El incumplimiento fiscal podría derivar en bloqueo del sitio y pérdida total de acceso al mercado keniano.",
          suggestion: "Merecería una decisión de dirección la regularización fiscal en Kenia, dado el riesgo de bloqueo de acceso al mercado.",
          priority: "ALTA", source: "ClearTax", origin: "WEB"
        },
        {
          country: "Ghana", region: "África Occidental",
          info: "El gobierno abolió el e-levy (1% sobre transferencias electrónicas) en 2025, abaratando los pagos móviles.",
          impact: "Menor coste de las transacciones digitales facilita el pago B2C de estudiantes ghaneses.",
          suggestion: "Podría representar un argumento a favor de sostener o ampliar la inversión de marketing en Ghana.",
          priority: "BAJA", source: "The Conversation", origin: "WEB"
        },
        {
          country: "Ghana", region: "África Occidental",
          info: "El e-Cedi completó su piloto y se orienta a pagos transfronterizos; se aprobó la Ley de Activos Virtuales 2025.",
          impact: "Entorno de pagos digitales cada vez más maduro y favorable a cobros internacionales.",
          suggestion: "",
          priority: "BAJA", source: "Ghana News Agency", origin: "WEB"
        },
        {
          country: "Camerún", region: "África Central",
          info: "Fuerte perturbación de internet tras la presidencial de octubre 2025 (reelección contestada de Biya); legislativas y municipales pendientes en 2026.",
          impact: "El riesgo de cortes amenaza la continuidad del alumno y, por tanto, el retorno de la inversión de captación.",
          suggestion: "Convendría moderar la inversión de marketing en Camerún ante la fragilidad de conectividad y el riesgo político.",
          priority: "ALTA", source: "Africanews", origin: "WEB"
        },
        {
          country: "Camerún", region: "África Central",
          info: "Crisis anglófona persistente, con antecedentes de cortes de internet de hasta 3 meses en las regiones NO/SO.",
          impact: "Los alumnos de zonas anglófonas afrontan riesgo elevado de desconexión prolongada.",
          suggestion: "",
          priority: "ALTA", source: "Jeune Afrique", origin: "WEB"
        },
        {
          country: "Benín", region: "África Occidental",
          info: "Romuald Wadagni (exministro de Finanzas) ganó la presidencial de abril 2026 (>94%), en comicios calificados como poco libres; precedido de un intento de golpe fallido en diciembre 2025.",
          impact: "Estabilidad institucional relativa con un presidente tecnócrata económico, pese al retroceso democrático.",
          suggestion: "",
          priority: "MEDIA", source: "Africa Center", origin: "WEB"
        },
        {
          country: "Costa de Marfil", region: "África Occidental",
          info: "La presidencial de octubre 2025 (4º mandato de Ouattara) transcurrió en clima tenso, con fuerte desinformación y tensiones con vecinos del Sahel.",
          impact: "Riesgo residual de inestabilidad y de perturbaciones digitales puntuales en el mayor mercado francófono de la región.",
          suggestion: "",
          priority: "MEDIA", source: "Crisis Group", origin: "WEB"
        }
      ]
    }
  },

  briefs: {
    LATAM: {
      headline: "La región combina fragilidad eléctrica (Ecuador, Puerto Rico) con presión fiscal digital (Colombia, Costa Rica) y bolsones de estabilidad muy favorables al cobro B2C (Perú, El Salvador, Panamá, Chile). El impulso pro-IA de Chile y la digitalización de El Salvador abren oportunidades de captación, mientras Ecuador y Puerto Rico exigen moderar la inversión de marketing por riesgo de continuidad del alumno.",
      facts: [
        "Ecuador: apagones recurrentes en 2026 (hasta 15-17h en Guayaquil) y apagón nacional el 21 de mayo; el sistema opera \"cerca de los límites de inestabilidad\", agravado por el corte de importación eléctrica desde Colombia (22 ene 2026).",
        "Colombia: paquete fiscal de emergencia grava con IVA del 19% los servicios digitales del exterior, incluida la \"enseñanza a distancia\"; régimen PES aplicable sobre 31.300 UVT o 300.000 usuarios.",
        "Chile: nuevo gobierno de Kast apuesta por la \"economía de la IA\" y rebaja el impuesto a empresas, en paralelo a una desaceleración económica (Imacec negativo, desempleo al alza).",
        "Perú: fuerte inestabilidad política (destitución de Jerí, transición hasta el 28 de julio) conviviendo con estabilidad monetaria e inflación baja (~1,7%).",
        "El Salvador y Panamá: entornos digitales y económicos maduros y estables (dolarización, +200 trámites en línea en El Salvador; ~4,1% de crecimiento en Panamá).",
        "Puerto Rico: inestabilidad crónica de la red eléctrica y alza tarifaria (cargo fijo de $4 a $16)."
      ],
      alerts: [
        "Ecuador: moderar o ajustar la inversión de marketing ante los cortes eléctricos recurrentes que afectan la continuidad del alumno.",
        "Puerto Rico: ponderar la fragilidad eléctrica al dimensionar la inversión de marketing.",
        "Colombia: integrar el IVA del 19% y el registro ante la DIAN en la evaluación de rentabilidad, y vigilar el umbral del régimen PES.",
        "Costa Rica: integrar el IVA ya aplicable a servicios digitales en el cálculo de rentabilidad del mercado."
      ],
      opportunities: [
        "Chile: el aumento del desempleo y la apuesta pro-IA del nuevo gobierno abren demanda de reciclaje y formación en competencias digitales.",
        "El Salvador: mercado prioritario de captación por su estabilidad y baja fricción digital.",
        "Panamá: mercado prioritario de inversión por su estabilidad y buena bancarización.",
        "Perú: alinear campañas con la estabilidad monetaria y la toma de posesión de julio."
      ],
      risks: [
        "Ecuador y Puerto Rico: cortes eléctricos recurrentes que golpean la continuidad del alumno y la eficacia de la captación.",
        "Colombia: presión fiscal creciente (IVA 19% + régimen PES) sobre el cobro B2C.",
        "Regional: pese a la mejora de infraestructura de pago digital (83% contactless en Centroamérica), persisten riesgos de conectividad puntuales.",
        "Perú: el ruido político (transición hasta el 28 de julio) exige monitoreo aunque no afecte hoy la operación online."
      ]
    },
    AFRICA: {
      headline: "El continente concentra el mayor riesgo fiscal digital de la edición: Kenia (SEP + IVA, con riesgo de bloqueo de sitio), Senegal (nueva tasa del 3%) y la fricción cambiaria de Nigeria (tope de 25.000 $/semestre + naira paralelo depreciado) exigen decisiones de inversión cuidadosas. En contraste, Ghana (fin del e-levy, e-Cedi) y el impulso de conectividad de Senegal abren oportunidades, mientras Camerún mantiene el mayor riesgo de continuidad por fragilidad de conectividad y clima político.",
      facts: [
        "Nigeria: el Manual de Divisas del banco central (4ª ed., mayo 2026) limita el pago de matrículas al exterior a 25.000 $/semestre con remesa directa a la institución; el naira paralelo sigue depreciándose.",
        "Kenia: el impuesto SEP (~3% sobre ingresos brutos) sin umbral, sumado al IVA del 16%, obliga a registro y declaración mensual ante la KRA, que puede ordenar el bloqueo de sitios no conformes.",
        "Senegal: nueva tasa del 3% sobre servicios digitales de actores tech no residentes (plan fiscal DGID 2027-2029), en paralelo al \"New Deal technologique\" (conexión gratuita para 1 millón de personas, formación digital para 100.000 jóvenes).",
        "Ghana: abolición del e-levy (1%) en 2025 y consolidación del e-Cedi para pagos transfronterizos bajo la Ley de Activos Virtuales 2025.",
        "Camerún: fuerte perturbación de internet tras la presidencial de octubre 2025 y crisis anglófona persistente, con cortes históricos de hasta 3 meses en las regiones NO/SO.",
        "Benín y Costa de Marfil: estabilidad institucional relativa (Wadagni, >94% en abril 2026; 4º mandato de Ouattara) con riesgos residuales de desinformación y tensión política."
      ],
      alerts: [
        "Kenia: ponderar la carga fiscal (SEP ~3% + IVA 16%) y el registro obligatorio; la regularización fiscal merece una decisión de dirección ante el riesgo de bloqueo de acceso al mercado.",
        "Senegal: integrar el coste de la nueva tasa del 3% en la evaluación de rentabilidad e inversión.",
        "Camerún: moderar la inversión de marketing ante la fragilidad de conectividad y el riesgo político (crisis anglófona + legislativas/municipales 2026).",
        "Nigeria: anticipar el impacto del tope de 25.000 $/semestre y la depreciación del naira paralelo sobre el poder adquisitivo."
      ],
      opportunities: [
        "Senegal: priorizar la inversión de marketing por el fuerte impulso público de conectividad y formación digital del \"New Deal technologique\".",
        "Ghana: sostener o ampliar la inversión de marketing aprovechando el fin del e-levy y la maduración del entorno de pagos digitales (e-Cedi).",
        "Benín y Costa de Marfil: estabilidad institucional relativa que sostiene la continuidad operativa, con vigilancia sobre riesgos residuales."
      ],
      risks: [
        "Kenia: riesgo de bloqueo de sitio por incumplimiento fiscal, con pérdida total de acceso al mercado.",
        "Senegal: encarecimiento del mobile money del estudiante por la tasa sobre pagos electrónicos (pese a rendir solo el 57% del objetivo del T1 2026).",
        "Nigeria: fricción de pago transfronterizo y encarecimiento del dólar informal que reduce el poder adquisitivo para servicios educativos.",
        "Camerún: riesgo elevado de desconexión prolongada para los alumnos de zonas anglófonas."
      ]
    }
  },

  recommendations: [
    {
      rank: 1,
      title: "Integrar la carga fiscal digital de Kenia, Senegal y Colombia en las decisiones de inversión por mercado",
      note: "Convendría integrar la carga fiscal digital de Kenia, Senegal y Colombia en las decisiones de inversión por mercado."
    },
    {
      rank: 2,
      title: "Moderar la inversión de marketing en mercados con conectividad frágil",
      note: "Podría ser útil moderar la inversión de marketing en mercados con conectividad frágil: Ecuador, Puerto Rico y Camerún."
    },
    {
      rank: 3,
      title: "Concentrar la inversión de marketing en mercados estables y digitalizados",
      note: "Sería interesante concentrar la inversión de marketing en mercados estables y digitalizados: El Salvador, Panamá y Chile."
    }
  ]
});
