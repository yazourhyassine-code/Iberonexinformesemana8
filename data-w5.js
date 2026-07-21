// Iberonex — Semana 5 (19 junio – 2 julio 2026)
// Dashboard de vigilancia estratégica · Corte: 2 de julio de 2026
// Institución 100% online · Mercados francófonos LATAM & África
// Fuente: "Veille Estratégica IBERONEX" (Dashboard de Inteligencia Estratégica).
// Estructura idéntica a las semanas anteriores. Cada fila del PDF se conserva
//   como una entrada independiente, con sus columnas verbatim:
//   País · Información clave · Impacto para Iberonex (100% online) · Sugerencia estratégica · Fuente/Origen.

window.IBERONEX_addWeek({
  key: "w5-2026",
  weekNumber: 5,
  year: 2026,
  label: "Semana 5",
  range: "19 jun – 2 jul 2026",
  weekLabel: "Semana 5 · 19 junio – 2 julio 2026",
  publishedAt: "2026-07-02",
  format: "tables",

  signals: [],

  tables: {
    LATAM: {
      title: "Latinoamérica",
      subtitle: "Colombia · Costa Rica · Ecuador · El Salvador · Paraguay · Perú · Panamá · Uruguay",
      countries: 8,
      rows: [
        {
          country: "Colombia", region: "Andina",
          info: "Demanda educativa señalada por el nuevo gobierno en gobernabilidad pública y empleabilidad en IA, ciberseguridad y gestión territorial.",
          impact: "Oportunidad directa de captación en programas online de IA, ciberseguridad y gestión pública.",
          suggestion: "Podría representar una oportunidad ajustar la oferta francófona/hispana a esos verticales.",
          priority: "MEDIA", source: "PDF", origin: "WEB"
        },
        {
          country: "Colombia", region: "Andina",
          info: "IVA del 19% aplicable a servicios digitales del exterior consumidos en el país.",
          impact: "La matrícula online transfronteriza puede soportar IVA, elevando el precio efectivo al alumno.",
          suggestion: "Convendría revisar cómo se factura la matrícula para evitar sorpresas de precio final.",
          priority: "ALTA", source: "CIAT", origin: "WEB"
        },
        {
          country: "Costa Rica", region: "Centroamérica y Caribe",
          info: "IVA general del 13% a servicios digitales del exterior; educación privada con tasa reducida del 4%; retención de IVA vía emisores de tarjetas.",
          impact: "Educación online relativamente favorecida (4%), pero la retención en tarjetas afecta el flujo de cobros internacionales.",
          suggestion: "Sería interesante confirmar la calificación de «educación» para acceder a la tasa reducida.",
          priority: "MEDIA", source: "Holafly", origin: "WEB"
        },
        {
          country: "Ecuador", region: "Andina",
          info: "Según reportes, Colombia suspendió la venta de electricidad a Ecuador (ene 2026), restando hasta ~450 MW y evidenciando fragilidad eléctrica.",
          impact: "Cortes eléctricos amenazan directamente el acceso y la continuidad de los alumnos online.",
          suggestion: "Merecería atención comunicar a alumnos opciones asíncronas ante posibles cortes.",
          priority: "ALTA", source: "SolidarioGB", origin: "WEB"
        },
        {
          country: "El Salvador", region: "Centroamérica y Caribe",
          info: "Canasta básica alimentaria subió 3,55% (urbana) y 4,11% (rural) en el 1T 2026.",
          impact: "Presión sobre el ingreso disponible reduce la capacidad de pago de matrículas.",
          suggestion: "Podría ser útil ofrecer planes de pago fraccionado en este mercado.",
          priority: "MEDIA", source: "PDF", origin: "WEB"
        },
        {
          country: "Paraguay", region: "Cono Sur",
          info: "Desde el 1 de julio de 2026 el BCP redujo los topes de comisión de tarjetas a 3% (crédito) y 2% (débito).",
          impact: "Menor coste de procesamiento y mayor aceptación de tarjetas facilitan el cobro de matrículas.",
          suggestion: "Sería interesante renegociar condiciones con la pasarela local aprovechando el nuevo tope.",
          priority: "BAJA", source: "PDF + ABC", origin: "WEB"
        },
        {
          country: "Paraguay", region: "Cono Sur",
          info: "El BCP puso en producción el «QR Hub» (29 jun 2026): pagos con QR ligados a transferencias bancarias, más baratos que el 2% de débito.",
          impact: "Nuevo canal de cobro de bajo coste para matrículas y cuotas.",
          suggestion: "Podría representar una vía de cobro más económica que las tarjetas.",
          priority: "BAJA", source: "ABC", origin: "WEB"
        },
        {
          country: "Perú", region: "Andina",
          info: "Fujimori asume el 28 de julio; el mercado lee el resultado como pro-inversión privada y su plan educativo incluye formación técnica y digital.",
          impact: "Entorno potencialmente favorable a la formación técnica y digital online.",
          suggestion: "Sería interesante posicionar la oferta técnica/digital ante el nuevo ciclo.",
          priority: "MEDIA", source: "PDF + RPP", origin: "WEB"
        },
        {
          country: "Panamá", region: "Centroamérica y Caribe",
          info: "ITBMS del 7% (bajo en la región); impuesto a servicios digitales aún en debate (proyecto Ley 229).",
          impact: "Carga fiscal digital hoy ligera y favorable; posible tributación futura merece seguimiento.",
          suggestion: "Merecería atención monitorear el avance legislativo antes de fijar precios.",
          priority: "BAJA", source: "Legal Solutions PA", origin: "WEB"
        },
        {
          country: "Uruguay", region: "Cono Sur",
          info: "IVA del 22% a compras vía plataformas digitales del exterior, más IRNR a proveedores no residentes.",
          impact: "La matrícula online transfronteriza puede soportar carga fiscal alta, elevando el precio final.",
          suggestion: "Convendría analizar la estructura de facturación para este mercado.",
          priority: "ALTA", source: "CIAT", origin: "WEB"
        }
      ]
    },

    AFRICA: {
      title: "África",
      subtitle: "Nigeria · Senegal · Ghana · Costa de Marfil · Camerún · Gabón · Guinea · Kenia",
      countries: 8,
      rows: [
        {
          country: "Nigeria", region: "África Occidental",
          info: "El 4.º Manual de Cambios de la CBN (may 2026) mantiene el pago de matrículas al exterior con tope de 25.000 $/semestre, remitidas directamente a la institución.",
          impact: "Existe canal legal para cobrar matrículas online, pero el pago directo y el tope condicionan la estructura de cobro.",
          suggestion: "Convendría anticipar circuitos de cobro directos a la institución conforme a esa norma.",
          priority: "ALTA", source: "Legit.ng", origin: "WEB"
        },
        {
          country: "Nigeria", region: "África Occidental",
          info: "La CBN presentó el Payment System Vision (PSV) 2028: +50 M al sistema formal, 10 M+ puntos de pago digital y antifraude con IA.",
          impact: "Ampliación progresiva de rieles de pago digital facilitará el cobro de cuotas.",
          suggestion: "Podría representar una mejora futura del entorno de pagos a monitorear.",
          priority: "BAJA", source: "CBN", origin: "WEB"
        },
        {
          country: "Nigeria", region: "África Occidental",
          info: "Presión de coste de vida persistente; costes de seguridad, energía y movilidad condicionan la operación.",
          impact: "Reduce ingreso disponible y la fiabilidad de conectividad y de agenda de los participantes.",
          suggestion: "Podría ser útil ofrecer contenidos asíncronos y planes de pago flexibles.",
          priority: "MEDIA", source: "PDF", origin: "WEB"
        },
        {
          country: "Nigeria", region: "África Occidental",
          info: "Entró en vigor el marco de conformidad de IA 2026; NITDA puede bloquear sistemas no conformes (jun 2026).",
          impact: "Herramientas de IA para marketing/edtech dirigidas a Nigeria deberán cumplir el marco.",
          suggestion: "Merecería atención verificar la conformidad de las herramientas de IA usadas en captación.",
          priority: "MEDIA", source: "Ecofin / Scoop Afrique", origin: "WEB"
        },
        {
          country: "Senegal", region: "África Occidental",
          info: "Deuda pública ~119–132% del PIB, programa FMI suspendido y muro de eurobonos (mar 2026); el mercado descuenta default/reestructuración.",
          impact: "Los pagos desde el sector público/universidades pueden retrasarse (riesgo financiero-institucional).",
          suggestion: "Merecería atención vigilar de cerca los cobros provenientes de Senegal.",
          priority: "ALTA", source: "PDF + Financial Afrik", origin: "WEB"
        },
        {
          country: "Senegal", region: "África Occidental",
          info: "El presupuesto 2026 (PRES) prevé nuevos impuestos, incl. ~76,5 mil M CFA del mobile money.",
          impact: "El gravamen al mobile money encarece un canal de pago clave en el mercado.",
          suggestion: "Convendría diversificar los medios de cobro más allá del mobile money.",
          priority: "ALTA", source: "Financial Afrik", origin: "WEB"
        },
        {
          country: "Ghana", region: "África Occidental",
          info: "PIB creció 6,4% en el 1T 2026, sostenido por servicios; recuperación consolidada.",
          impact: "Mayor poder adquisitivo y demanda educativa; mercado en expansión.",
          suggestion: "Sería interesante elevar la inversión de captación en este mercado.",
          priority: "BAJA", source: "PDF + Discovery Alert", origin: "WEB"
        },
        {
          country: "Ghana", region: "África Occidental",
          info: "El cedi ganó ~40% en 2025 (primer alza anual en 30 años) e inflación ~3,7%; estrategia GoldBod.",
          impact: "Moneda fuerte y estable abarata la matrícula en euros/dólares y reduce el riesgo de cobro.",
          suggestion: "Podría ser útil fijar precios aprovechando la apreciación del cedi.",
          priority: "BAJA", source: "PDF + Voice of Africa", origin: "WEB"
        },
        {
          country: "Costa de Marfil", region: "África Occidental",
          info: "Starlink inicia operación comercial en julio de 2026 y Orange/MTN despliegan 5G; penetración de internet ~40,7% a fin de 2025.",
          impact: "Mejora de conectividad amplía la base potencial de alumnos online.",
          suggestion: "Podría representar una ventana para intensificar la captación digital.",
          priority: "BAJA", source: "CIO Africa", origin: "WEB"
        },
        {
          country: "Camerún", region: "África Central",
          info: "Yaundé autoriza Starlink solo para profesionales y frena el uso masivo, invocando soberanía y seguridad.",
          impact: "Expansión de banda ancha al público lenta; conectividad limitada.",
          suggestion: "Sería interesante apoyar la captación en operadores móviles/fibra existentes.",
          priority: "MEDIA", source: "Jeune Afrique", origin: "WEB"
        },
        {
          country: "Gabón", region: "África Central",
          info: "Gabón prohíbe la venta/uso de equipos Starlink no autorizados (soberanía digital); aún sin licencia.",
          impact: "Conectividad satelital restringida; dependencia de redes existentes.",
          suggestion: "Convendría apoyar la captación en la conectividad móvil disponible.",
          priority: "MEDIA", source: "Le360", origin: "WEB"
        },
        {
          country: "Guinea", region: "África Occidental",
          info: "Starlink figura como «disponible desde 2026» pero sin licencia concedida; brechas de conectividad persisten.",
          impact: "Acceso de alta velocidad limitado restringe el alcance de la oferta online.",
          suggestion: "Podría ser útil calibrar expectativas de captación a la conectividad real.",
          priority: "MEDIA", source: "Le360", origin: "WEB"
        },
        {
          country: "Kenia", region: "África Oriental",
          info: "Finance Bill 2026 amplía la fiscalidad digital: 5% a ingresos por contenido, retención sobre pagos digitales y gravamen a plataformas/software.",
          impact: "Mayor coste de transacciones y publicidad digital; la retención puede complicar el cobro.",
          suggestion: "Merecería atención revisar el impacto fiscal en los canales de cobro y marketing.",
          priority: "ALTA", source: "Daily Nation", origin: "WEB"
        }
      ]
    }
  },

  briefs: {
    LATAM: {
      headline: "El bloque combina oportunidades de pago y riesgos fiscales. Paraguay abarata los cobros (comisiones a 3%/2% + QR Hub), mientras Colombia (19%), Uruguay (22%) y la retención en tarjetas de Costa Rica elevan el precio efectivo de la matrícula online. Perú abre una ventana pro-formación técnica/digital y Colombia demanda IA/ciberseguridad. Los principales riesgos operativos son la fragilidad eléctrica de Ecuador y la presión de coste de vida en El Salvador.",
      facts: [
        "Paraguay: el BCP reduce los topes de comisión de tarjetas a 3% (crédito) y 2% (débito) desde el 1 de julio y pone en producción el «QR Hub» (29 jun), un canal de cobro más barato que el débito.",
        "Colombia: IVA del 19% a servicios digitales del exterior y demanda del nuevo gobierno en IA, ciberseguridad y gestión pública.",
        "Uruguay: IVA del 22% a compras vía plataformas digitales del exterior, más IRNR a proveedores no residentes.",
        "Costa Rica: educación privada con tasa reducida de IVA del 4%, pero con retención de IVA vía emisores de tarjetas.",
        "Perú: Fujimori asume el 28 de julio con un plan educativo pro-formación técnica y digital, leído como pro-inversión privada.",
        "Panamá: ITBMS del 7% (bajo en la región); impuesto a servicios digitales aún en debate (Ley 229)."
      ],
      alerts: [
        "Colombia: revisar cómo se factura la matrícula para evitar sorpresas de precio final por el IVA del 19%.",
        "Uruguay: analizar la estructura de facturación ante la alta carga fiscal (IVA 22% + IRNR).",
        "Ecuador: comunicar opciones asíncronas a los alumnos ante los cortes eléctricos.",
        "El Salvador: ofrecer planes de pago fraccionado ante la presión del coste de vida."
      ],
      opportunities: [
        "Paraguay: renegociar condiciones con la pasarela local y adoptar el «QR Hub» para abaratar los cobros.",
        "Colombia: ajustar la oferta a los verticales de IA, ciberseguridad y gestión pública señalados por el nuevo gobierno.",
        "Perú: posicionar la oferta técnica/digital ante el nuevo ciclo político favorable.",
        "Costa Rica: confirmar la calificación de «educación» para acceder a la tasa reducida de IVA del 4%."
      ],
      risks: [
        "Presión fiscal sobre el precio de la matrícula online: Colombia (19%), Uruguay (22%) y la retención en tarjetas de Costa Rica.",
        "Ecuador: la fragilidad eléctrica (suspensión de venta de electricidad desde Colombia, ~450 MW) amenaza la continuidad de los alumnos online.",
        "El Salvador: el alza de la canasta básica (3,55% urbana / 4,11% rural) reduce la capacidad de pago.",
        "Panamá: posible tributación futura a servicios digitales (Ley 229) a monitorear antes de fijar precios."
      ]
    },
    AFRICA: {
      headline: "El continente se divide entre mercados en expansión y riesgos de pago/conectividad. Ghana destaca (PIB +6,4%, cedi fuerte) abaratando la matrícula, y Costa de Marfil mejora conectividad (Starlink + 5G). En contraste, Senegal concentra el mayor riesgo de cobro (posible default + tasa al mobile money), Nigeria condiciona los pagos al tope de 25.000 $/semestre directo a la institución, y Camerún, Gabón y Guinea mantienen conectividad satelital restringida.",
      facts: [
        "Ghana: el PIB creció 6,4% en el 1T 2026 y el cedi ganó ~40% en 2025 (primer alza anual en 30 años), con inflación ~3,7%.",
        "Costa de Marfil: Starlink inicia operación comercial en julio y Orange/MTN despliegan 5G (penetración de internet ~40,7%).",
        "Nigeria: el 4.º Manual de Cambios de la CBN mantiene el pago de matrículas al exterior con tope de 25.000 $/semestre directo a la institución; PSV 2028 ampliará los rieles de pago digital.",
        "Senegal: deuda pública ~119–132% del PIB, programa FMI suspendido y muro de eurobonos; el presupuesto 2026 grava el mobile money (~76,5 mil M CFA).",
        "Kenia: el Finance Bill 2026 amplía la fiscalidad digital (5% a contenido, retención sobre pagos digitales, gravamen a plataformas/software).",
        "Camerún y Gabón: restricciones a Starlink (autorizado solo a profesionales / prohibido sin licencia) por soberanía digital."
      ],
      alerts: [
        "Senegal: vigilar de cerca los cobros ante el posible default y diversificar los medios de pago más allá del mobile money.",
        "Nigeria: anticipar circuitos de cobro directos a la institución conforme al tope de 25.000 $/semestre y verificar la conformidad de las herramientas de IA (marco NITDA).",
        "Kenia: revisar el impacto fiscal del Finance Bill 2026 en los canales de cobro y marketing.",
        "Camerún / Gabón / Guinea: calibrar la captación a la conectividad real y apoyarse en operadores móviles/fibra existentes."
      ],
      opportunities: [
        "Ghana: elevar la inversión de captación y fijar precios aprovechando la apreciación del cedi y la moneda estable.",
        "Costa de Marfil: intensificar la captación digital aprovechando la mejora de conectividad (Starlink + 5G).",
        "Nigeria: la demanda juvenil y la expansión de rieles de pago digital (PSV 2028) sostienen el potencial del mercado.",
        "Perú regional / francófono: adaptar la oferta a los mercados con conectividad y moneda favorables."
      ],
      risks: [
        "Senegal: crisis de deuda (~119–132% del PIB) y programa FMI suspendido con riesgo de retraso en los cobros institucionales.",
        "Nigeria: el tope de 25.000 $/semestre y el pago directo condicionan la estructura de cobro.",
        "Conectividad restringida en Camerún, Gabón y Guinea (Starlink sin licencia o limitado) que limita el alcance de la oferta online.",
        "Fiscalidad digital creciente: Kenia (Finance Bill) y Senegal (tasa al mobile money) encarecen los canales de cobro y marketing."
      ]
    }
  },

  recommendations: [
    {
      rank: 1,
      title: "Nigeria — anticipar cobros directos a la institución bajo el nuevo tope de matrícula",
      note: "Convendría anticipar circuitos de cobro directos a la institución, alineados al nuevo tope de matrícula de 25.000 $/semestre del 4.º Manual de Cambios de la CBN."
    },
    {
      rank: 2,
      title: "Ghana y Costa de Marfil — priorizar por moneda fuerte y mejor conectividad",
      note: "Sería interesante priorizar estos mercados: la moneda fuerte (cedi +40%) y la mejor conectividad (Starlink + 5G) amplían la captación digital."
    },
    {
      rank: 3,
      title: "Senegal — vigilar el riesgo de cobros ante el posible default y la nueva tasa al mobile money",
      note: "Merecería atención el riesgo de cobros ante el posible default y la nueva tasa al mobile money del presupuesto 2026."
    }
  ]
});
