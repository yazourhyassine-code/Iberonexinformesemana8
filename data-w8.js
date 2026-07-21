// Iberonex — Semana 8 (14 – 21 julio 2026)
// Dashboard de vigilancia estratégica · Veille Semana 8 — Mercados francófonos y LATAM
// Institución 100% online · Cobertura: 21/21 países (12 LATAM + 9 África) · 39 filas
// Fuentes: PDF interno + investigación web · Filtro: impacto operativo, pagos y conectividad.
// Estructura idéntica a las semanas anteriores. Cada fila del informe se conserva
//   como una entrada independiente, verbatim, sin fusionar ni resumir.
//   Esta edición no trae columna de "sugerencia estratégica" explícita; se deja en blanco
//   para no inventar contenido (comportamiento ya soportado por la tarjeta de entrada).

window.IBERONEX_addWeek({
  key: "w8-2026",
  weekNumber: 8,
  year: 2026,
  label: "Semana 8",
  range: "14 – 21 jul 2026",
  weekLabel: "Semana 8 · 14 – 21 julio 2026",
  publishedAt: "2026-07-21",
  format: "tables",

  signals: [],

  tables: {
    LATAM: {
      title: "Latinoamérica",
      subtitle: "General · Chile · Colombia · Costa Rica · Ecuador · El Salvador · Guatemala · Honduras · Panamá · Paraguay · Perú · Puerto Rico · Uruguay",
      countries: 12,
      rows: [
        {
          country: "LATAM · General", region: "Regional",
          info: "CEPAL proyecta 2,2% de crecimiento para la región en 2026 y el Banco Mundial 2,1%, con debilidad inversora y bajo dinamismo productivo. Persiste la necesidad urgente de empleo de calidad.",
          impact: "Contexto de bajo crecimiento y presión por empleo que sostiene la demanda de programas de empleabilidad y competencias.",
          suggestion: "",
          priority: "MEDIA", source: "", origin: "PDF"
        },
        {
          country: "Chile", region: "Cono Sur",
          info: "La reforma económica de José Antonio Kast avanzó en el Senado por margen mínimo, con rebaja del impuesto corporativo del 27% al 23% y estímulos a la inversión. La estrechez de la votación anticipa tensión legislativa y judicial.",
          impact: "Escenario de incertidumbre regulatoria y polarización que puede afectar el entorno operativo y de captación.",
          suggestion: "",
          priority: "MEDIA", source: "", origin: "PDF"
        },
        {
          country: "Chile", region: "Cono Sur",
          info: "Especialistas alertan que la seguridad de los pagos digitales y la protección de datos son el desafío pendiente de 2026 ante el alza del fraude.",
          impact: "Refuerza la exigencia de antifraude en los canales de cobro online usados con estudiantes chilenos.",
          suggestion: "",
          priority: "ALTA", source: "ebizlatam.com", origin: "WEB"
        },
        {
          country: "Colombia", region: "Andina",
          info: "Colombia avanza hacia una transición presidencial polarizada, con la posesión de Abelardo de la Espriella prevista para el 7 de agosto. Anticipa cambios en seguridad, paz y arquitectura institucional.",
          impact: "Abre incertidumbre regulatoria y operativa para universidades, empresas y gobiernos locales.",
          suggestion: "",
          priority: "ALTA", source: "", origin: "PDF"
        },
        {
          country: "Colombia", region: "Andina",
          info: "El sistema de pagos inmediatos interoperable Bre-B opera plenamente desde octubre de 2025 y amplía funcionalidades en 2026-2028.",
          impact: "Facilita el cobro de matrículas en tiempo real y reduce la fricción entre entidades financieras.",
          suggestion: "",
          priority: "BAJA", source: "colombiafintech.co", origin: "WEB"
        },
        {
          country: "Costa Rica", region: "Centroamérica y Caribe",
          info: "SINPE Móvil se consolida como piedra angular del ecosistema, con inclusión financiera cercana al 85% y mayor interoperabilidad.",
          impact: "Ofrece un canal de cobro instantáneo y confiable para estudiantes costarricenses.",
          suggestion: "",
          priority: "BAJA", source: "thefintechtimes.com", origin: "WEB"
        },
        {
          country: "Ecuador", region: "Andina",
          info: "Ecuador combina fragilidad institucional, presión por empleo juvenil y deterioro de seguridad urbana. El programa Jóvenes en Acción 2026 avanza con 150.000 cupos para pasantías pagadas.",
          impact: "Prioridad alta para programas de empleabilidad juvenil, competencias digitales e IA aplicada.",
          suggestion: "",
          priority: "ALTA", source: "", origin: "PDF"
        },
        {
          country: "Ecuador", region: "Andina",
          info: "Pese a las promesas oficiales, en 2026 se registran cortes eléctricos de hasta 15 horas en la Costa y se proyecta un déficit de ~1.440 MW.",
          impact: "Los apagones interrumpen la conectividad y la continuidad del estudio online.",
          suggestion: "",
          priority: "ALTA", source: "expreso.ec", origin: "WEB"
        },
        {
          country: "El Salvador", region: "Centroamérica y Caribe",
          info: "Nuevas Ideas ratificó la candidatura de Nayib Bukele para las presidenciales de febrero de 2027, abriendo la vía a un tercer mandato tras los cambios constitucionales que permiten la reelección indefinida.",
          impact: "Consolida continuidad política y un entorno institucional previsible.",
          suggestion: "",
          priority: "BAJA", source: "", origin: "PDF"
        },
        {
          country: "El Salvador", region: "Centroamérica y Caribe",
          info: "Las remesas enviadas con Bitcoin/stablecoins crecieron 44,3% en el primer cuatrimestre de 2026; Bitcoin perdió su curso legal en 2025 tras el acuerdo con el FMI.",
          impact: "Consolida un canal digital alternativo para transferencias internacionales, aún marginal frente a la banca.",
          suggestion: "",
          priority: "MEDIA", source: "iproup.com", origin: "WEB"
        },
        {
          country: "Guatemala", region: "Centroamérica y Caribe",
          info: "La encuesta ENIFH 2026 confirma que 9 de cada 10 hogares usan efectivo; se propone una \"red de pagos compartida\" para impulsar las finanzas digitales.",
          impact: "El predominio del efectivo limita la conversión de pagos online y añade fricción al cobro de matrículas.",
          suggestion: "",
          priority: "ALTA", source: "prensalibre.com", origin: "WEB"
        },
        {
          country: "Honduras", region: "Centroamérica y Caribe",
          info: "El ecosistema fintech crece en torno a billeteras y remesas (p. ej. TENGO con Visa y Ficohsa), facilitando la transición del efectivo al pago digital.",
          impact: "Amplía gradualmente los canales de pago digital para cobrar a estudiantes hondureños.",
          suggestion: "",
          priority: "MEDIA", source: "thefintechtimes.com", origin: "WEB"
        },
        {
          country: "Panamá", region: "Centroamérica y Caribe",
          info: "El IFARHU digitaliza los pagos estudiantiles del PASE-U 2026 mediante la app PUNCH by Caja de Ahorros y tarjeta, con despliegue por provincias en julio de 2026.",
          impact: "Normaliza los cobros y pagos educativos digitales entre las familias panameñas.",
          suggestion: "",
          priority: "BAJA", source: "ifarhu.gob.pa", origin: "WEB"
        },
        {
          country: "Paraguay", region: "Cono Sur",
          info: "Paraguay mantiene estabilidad macroeconómica junto a malestar social por el coste de vida; el Banco Mundial destaca crecimiento y reducción de pobreza, pero advierte vulnerabilidad climática.",
          impact: "Estabilidad macro favorable con presión social que condiciona el poder adquisitivo de las familias.",
          suggestion: "",
          priority: "MEDIA", source: "", origin: "PDF"
        },
        {
          country: "Paraguay", region: "Cono Sur",
          info: "El BCP fijó topes de comisiones para servicios de pago del SIPAP (resoluciones del 13 de julio de 2026), reglamentando la Ley 7.503/2025.",
          impact: "Define costos máximos de procesamiento (QR/PISP hasta 1,5%; transferencias P2P gratuitas) para el cobro.",
          suggestion: "",
          priority: "BAJA", source: "lanacion.com.py", origin: "WEB"
        },
        {
          country: "Perú", region: "Andina",
          info: "Perú afronta la toma de posesión de Keiko Fujimori (28 de julio) y un sismo de magnitud 5,1 en Junín que dejó al menos cinco muertos y daños en viviendas y patrimonio.",
          impact: "Transición política y emergencia territorial elevan la relevancia de gestión de desastres e infraestructura resiliente.",
          suggestion: "",
          priority: "MEDIA", source: "", origin: "PDF"
        },
        {
          country: "Perú", region: "Andina",
          info: "El BCRP desarrolla la plataforma pública de pagos TAPP (fase de pruebas junio-julio 2026), sobre la interoperabilidad Yape/Plin.",
          impact: "Prepara una nueva vía pública de pago instantáneo para el cobro de matrículas.",
          suggestion: "",
          priority: "BAJA", source: "infobae.com", origin: "WEB"
        },
        {
          country: "Puerto Rico", region: "Centroamérica y Caribe",
          info: "LUMA Energy advirtió apagones selectivos por déficit de generación entre el 16 y el 20 de julio de 2026, en horario pico nocturno (6:30-9:30 p.m.).",
          impact: "Los cortes en horas de estudio nocturno afectan la conectividad de los estudiantes puertorriqueños.",
          suggestion: "",
          priority: "ALTA", source: "primerahora.com", origin: "WEB"
        },
        {
          country: "Uruguay", region: "Cono Sur",
          info: "El Gobierno prevé destinar 81 millones de dólares adicionales a infancia, seguridad, educación y personas en situación de calle, financiados mediante reasignaciones y eficiencia tributaria.",
          impact: "Refuerzo del gasto educativo público dentro de un marco de disciplina fiscal.",
          suggestion: "",
          priority: "BAJA", source: "", origin: "PDF"
        },
        {
          country: "Uruguay", region: "Cono Sur",
          info: "El BCU presentó en junio de 2026 un anteproyecto de Sistema de Finanzas Abiertas, dentro de la Hoja de Ruta del Sistema de Pagos 2026-2030.",
          impact: "Anticipa mayor competencia e infraestructura moderna para los servicios de cobro.",
          suggestion: "",
          priority: "BAJA", source: "mobilemoneylatam.com", origin: "WEB"
        }
      ]
    },

    AFRICA: {
      title: "África",
      subtitle: "General · Benín · Camerún · Costa de Marfil · Gabón · Ghana · Guinea · Kenia · Nigeria · Senegal",
      countries: 9,
      rows: [
        {
          country: "África · General", region: "Regional",
          info: "El petróleo no se disparó pese al riesgo logístico abierto en el estrecho de Ormuz; en el Sahel, Reuters reporta una emboscada contra un convoy maliense con más de 50 muertos. ECOWAS firmó el respaldo al gasoducto atlántico Nigeria–Marruecos.",
          impact: "Riesgo logístico-energético y de seguridad regional que puede afectar la estabilidad operativa en África Occidental.",
          suggestion: "",
          priority: "MEDIA", source: "", origin: "PDF"
        },
        {
          country: "Benín", region: "África Occidental",
          info: "Romuald Wadagni asumió la presidencia en mayo con perfil de exministro de Finanzas y agenda reformista de empleo, servicios básicos y protección social. Las zonas urbanas siguen siendo las más estables.",
          impact: "Continuidad reformista y estabilidad urbana favorables para operar y captar en Benín.",
          suggestion: "",
          priority: "BAJA", source: "", origin: "PDF"
        },
        {
          country: "Benín", region: "África Occidental",
          info: "La ARCEP-Bénin cierra su Plan 2022-2026 e inicia un nuevo ciclo con trabajo prospectivo sobre la regulación de la IA y el IoT.",
          impact: "El futuro marco de IA podría afectar los servicios digitales y educativos ofrecidos en Benín.",
          suggestion: "",
          priority: "MEDIA", source: "lanation.bj", origin: "WEB"
        },
        {
          country: "Camerún", region: "África Central",
          info: "Orange Money y MTN MoMo lanzan tarjetas virtuales Mastercard para pagos internacionales, bajo regulación BEAC y con doble conversión de divisa.",
          impact: "Habilita un nuevo canal para pagos internacionales de estudiantes cameruneses, con comisiones asociadas.",
          suggestion: "",
          priority: "MEDIA", source: "kamer-android.com", origin: "WEB"
        },
        {
          country: "Costa de Marfil", region: "África Occidental",
          info: "La escalada en Mali aumenta el riesgo indirecto en zonas fronterizas, mientras el riesgo operativo inmediato es rural-económico (clima, cacao, pagos, cooperativas). Abiyán sigue siendo el polo más estable.",
          impact: "Posible tensión en regiones cacaoteras por ingresos/pagos; Abiyán concentra la estabilidad para la actividad.",
          suggestion: "",
          priority: "MEDIA", source: "", origin: "PDF"
        },
        {
          country: "Costa de Marfil", region: "África Occidental",
          info: "La BCEAO amplió al público la Plataforma Interoperable de Pago Instantáneo (PI-SPI), con 15 entidades habilitadas, incluida Orange Money.",
          impact: "La interoperabilidad reduce la fricción del cobro local en francos CFA.",
          suggestion: "",
          priority: "BAJA", source: "sikafinance.com", origin: "WEB"
        },
        {
          country: "Gabón", region: "África Central",
          info: "El riesgo principal es financiero-institucional: la auditoría de deuda pública puede mejorar la transparencia pero también revelar pasivos no registrados y ralentizar la contratación pública.",
          impact: "Mayores exigencias de trazabilidad y formalización en las relaciones con contrapartes públicas.",
          suggestion: "",
          priority: "MEDIA", source: "", origin: "PDF"
        },
        {
          country: "Gabón", region: "África Central",
          info: "El programa MADIGIPAIE (QR interoperable, respaldado por GIMAC) se lanzó el 15 de julio de 2026, con ambición transfronteriza en África Central.",
          impact: "Aporta un nuevo riel de pago interoperable para el cobro y, a futuro, integración regional.",
          suggestion: "",
          priority: "BAJA", source: "gabonreview.com", origin: "WEB"
        },
        {
          country: "Ghana", region: "África Occidental",
          info: "El Bank of Ghana lleva el e-Cedi a la fase de liquidación transfronteriza y pagos mayoristas; la Ley de Activos Virtuales 2025 se está operacionalizando.",
          impact: "Perfila una futura vía de pago transfronterizo para el cobro desde Ghana.",
          suggestion: "",
          priority: "BAJA", source: "thebftonline.com", origin: "WEB"
        },
        {
          country: "Guinea", region: "África Occidental",
          info: "La coalición del presidente Mamady Doumbouya obtuvo mayoría legislativa, con al menos 100 de 147 escaños, tras un proceso del que quedaron fuera los principales partidos opositores.",
          impact: "Concentración de poder y oposición debilitada elevan el riesgo de permisos discrecionales y vigilancia sobre actos públicos.",
          suggestion: "",
          priority: "MEDIA", source: "", origin: "PDF"
        },
        {
          country: "Guinea", region: "África Occidental",
          info: "El 9 de julio de 2026 se lanzó el taller nacional para la Política y Estrategia de Telecomunicaciones 2026-2030 (proyecto WARDIP, Banco Mundial).",
          impact: "La futura política de telecom podría mejorar la conectividad de los estudiantes guineanos.",
          suggestion: "",
          priority: "BAJA", source: "agpguinee.com", origin: "WEB"
        },
        {
          country: "Kenia", region: "África Oriental",
          info: "La Finance Act 2026 aplica un IVA del 16% a las comisiones de los proveedores de pago digital (M-Pesa, Airtel Money, Pesapal) desde el 1 de julio de 2026.",
          impact: "Encarece el procesamiento de los pagos digitales usados para cobrar a estudiantes kenianos.",
          suggestion: "",
          priority: "ALTA", source: "streamlinefeed.co.ke", origin: "WEB"
        },
        {
          country: "Kenia", region: "África Oriental",
          info: "La misma reforma amplía la definición de \"royalty\" a esquemas de tarjetas y servicios de software transfronterizos.",
          impact: "Podría encarecer los servicios tecnológicos y de cloud transfronterizos que utiliza una institución digital.",
          suggestion: "",
          priority: "ALTA", source: "techcabal.com", origin: "WEB"
        },
        {
          country: "Nigeria", region: "África Occidental",
          info: "El respaldo de ECOWAS al gasoducto Nigeria–Marruecos refuerza la posición del país como plataforma energética de África Occidental, con efecto de medio/largo plazo.",
          impact: "Mejora la relevancia económica regional de Nigeria en el mediano plazo.",
          suggestion: "",
          priority: "BAJA", source: "", origin: "PDF"
        },
        {
          country: "Nigeria", region: "África Occidental",
          info: "El Manual de Divisas del CBN (4.ª edición, mayo 2026) fija que las matrículas al extranjero se remitan directo a la institución, con tope de 25.000 USD por semestre.",
          impact: "Define y limita cómo los estudiantes nigerianos pueden remitir el pago internacional de matrículas.",
          suggestion: "",
          priority: "ALTA", source: "legit.ng", origin: "WEB"
        },
        {
          country: "Senegal", region: "África Occidental",
          info: "Senegal busca ordenar su crisis de deuda y prevé contratar a Lazard como asesor financiero, en un contexto de financiación bajo presión y búsqueda de un nuevo marco con el FMI. El riesgo social sigue ligado a deuda, subsidios, coste de vida y empleo.",
          impact: "El sector público y las universidades públicas son contrapartes sensibles ante el ajuste fiscal.",
          suggestion: "",
          priority: "ALTA", source: "", origin: "PDF"
        },
        {
          country: "Senegal", region: "África Occidental",
          info: "Se elimina el timbre fiscal físico: desde el 20 de julio de 2026 es obligatorio el e-timbre vía la plataforma SenTimbre, con QR seguro.",
          impact: "Los trámites y documentos oficiales locales pasan a formato digital, afectando la gestión administrativa.",
          suggestion: "",
          priority: "MEDIA", source: "wearetech.africa", origin: "WEB"
        },
        {
          country: "Senegal", region: "África Occidental",
          info: "La BCEAO otorgó agréments a varias fintech de pago en la UMOA, incluidas Flutterwave Sénégal, Mikaty, DUNYA y Bictorys.",
          impact: "Amplía los proveedores autorizados para procesar cobros en francos CFA.",
          suggestion: "",
          priority: "BAJA", source: "agenceecofin.com", origin: "WEB"
        }
      ]
    }
  },

  briefs: {
    LATAM: {
      headline: "La región combina bajo crecimiento estructural (CEPAL 2,2% / Banco Mundial 2,1% para 2026) con dos transiciones presidenciales sensibles (Colombia el 7 de agosto, Perú el 28 de julio) y una fragilidad eléctrica persistente en Ecuador y Puerto Rico. En paralelo, avanzan con fuerza los rieles de pago instantáneo interoperables (Bre-B en Colombia, SINPE Móvil en Costa Rica, TAPP en Perú, SIPAP en Paraguay), que abaratan y agilizan el cobro de matrículas.",
      facts: [
        "CEPAL proyecta 2,2% de crecimiento regional para 2026 (Banco Mundial 2,1%), con debilidad inversora y necesidad urgente de empleo de calidad.",
        "Colombia: transición presidencial polarizada, con la posesión de Abelardo de la Espriella prevista para el 7 de agosto.",
        "Perú: toma de posesión de Keiko Fujimori el 28 de julio, en paralelo a un sismo de magnitud 5,1 en Junín con al menos cinco muertos.",
        "Ecuador: cortes eléctricos de hasta 15 horas en la Costa y déficit proyectado de ~1.440 MW, pese a las promesas oficiales.",
        "Puerto Rico: LUMA Energy advirtió apagones selectivos por déficit de generación entre el 16 y el 20 de julio, en horario nocturno de estudio.",
        "Pagos instantáneos en expansión: Bre-B (Colombia), SINPE Móvil (~85% de inclusión en Costa Rica), TAPP (Perú, en pruebas) y los nuevos topes de comisión del SIPAP (Paraguay, desde el 13 de julio)."
      ],
      alerts: [
        "Ecuador y Puerto Rico: los cortes eléctricos recurrentes amenazan directamente la continuidad del estudio online.",
        "Chile: reforzar el antifraude en los canales de cobro ante la alerta de especialistas sobre seguridad de pagos digitales y protección de datos.",
        "Guatemala: el predominio del efectivo (9 de cada 10 hogares) añade fricción a la conversión de pagos online.",
        "Colombia y Perú: doble transición presidencial (7 y 28 de agosto/julio) que abre incertidumbre regulatoria y operativa."
      ],
      opportunities: [
        "Ecuador: el programa Jóvenes en Acción 2026 (150.000 cupos de pasantías pagadas) abre prioridad para empleabilidad juvenil, competencias digitales e IA aplicada.",
        "Colombia, Costa Rica, Perú y Paraguay: aprovechar los nuevos rieles de pago instantáneo (Bre-B, SINPE Móvil, TAPP, SIPAP) para agilizar y abaratar el cobro de matrículas.",
        "El Salvador: la continuidad política y el crecimiento del canal Bitcoin/stablecoin (+44,3%) sostienen un entorno institucional previsible.",
        "Panamá: la digitalización del PASE-U 2026 (app PUNCH) normaliza los pagos educativos digitales entre las familias."
      ],
      risks: [
        "Fragilidad eléctrica en Ecuador y Puerto Rico que interrumpe la conectividad y la continuidad de los estudiantes.",
        "Guatemala: la baja bancarización (predominio del efectivo) limita la conversión de pagos online.",
        "Colombia y Perú: incertidumbre regulatoria y operativa derivada de las transiciones presidenciales.",
        "Bajo crecimiento estructural regional (2,1-2,2%) con debilidad inversora que puede moderar la demanda agregada."
      ]
    },
    AFRICA: {
      headline: "La semana confirma la expansión de rieles de pago interoperables (PI-SPI en Costa de Marfil, MADIGIPAIE en Gabón, e-Cedi en Ghana, nuevas fintech autorizadas en Senegal), en paralelo a un endurecimiento fiscal digital marcado en Kenia (IVA 16% + ampliación de \"royalty\") y a riesgos de seguridad regional (emboscada en Mali, tensión fronteriza con Costa de Marfil). Senegal concentra el mayor riesgo institucional por su crisis de deuda, mientras Guinea consolida el control político tras su mayoría legislativa.",
      facts: [
        "Riesgo logístico-energético regional: el petróleo no se disparó pese al riesgo en el estrecho de Ormuz; emboscada en el Sahel contra un convoy maliense con más de 50 muertos; ECOWAS respaldó el gasoducto Nigeria–Marruecos.",
        "Kenia: la Finance Act 2026 aplica IVA del 16% a las comisiones de pago digital (M-Pesa, Airtel Money, Pesapal) desde el 1 de julio y amplía la definición de \"royalty\" a tarjetas y software transfronterizo.",
        "Nigeria: el Manual de Divisas del CBN (4.ª edición, mayo 2026) fija un tope de 25.000 USD por semestre para matrículas al extranjero, remitidas directo a la institución.",
        "Senegal: busca ordenar su crisis de deuda contratando a Lazard como asesor financiero, en un contexto de financiación bajo presión y búsqueda de un nuevo marco con el FMI.",
        "Guinea: la coalición de Doumbouya obtuvo al menos 100 de 147 escaños, dejando fuera a los principales partidos opositores.",
        "Nuevos rieles de pago: PI-SPI (Costa de Marfil, 15 entidades), MADIGIPAIE (Gabón, 15 jul), e-Cedi en fase mayorista (Ghana) y nuevas fintech autorizadas en la UMOA (Senegal: Flutterwave, Mikaty, DUNYA, Bictorys)."
      ],
      alerts: [
        "Kenia: el IVA del 16% y la ampliación de \"royalty\" encarecen tanto el procesamiento de pagos como los servicios tecnológicos/cloud transfronterizos.",
        "Senegal: el sector público y las universidades públicas son contrapartes sensibles ante el ajuste fiscal derivado de la crisis de deuda.",
        "Guinea: la concentración de poder y la oposición debilitada elevan el riesgo de permisos discrecionales y vigilancia sobre actos públicos.",
        "Costa de Marfil: posible tensión en regiones cacaoteras por ingresos/pagos ante la escalada en Mali; Abiyán concentra la estabilidad."
      ],
      opportunities: [
        "Costa de Marfil, Gabón, Ghana y Senegal: aprovechar la expansión de rieles de pago interoperables (PI-SPI, MADIGIPAIE, e-Cedi, nuevas fintech UMOA) para agilizar el cobro en la región.",
        "Camerún: el lanzamiento de tarjetas virtuales Mastercard por Orange Money y MTN MoMo habilita un nuevo canal de pago internacional para los estudiantes.",
        "Benín: la continuidad reformista de Wadagni y la estabilidad de las zonas urbanas favorecen operar y captar en el país.",
        "Guinea: el taller nacional para la Política y Estrategia de Telecomunicaciones 2026-2030 (proyecto WARDIP) podría mejorar la conectividad de los estudiantes."
      ],
      risks: [
        "Kenia: doble presión fiscal (IVA 16% + ampliación de \"royalty\") sobre el procesamiento de pagos y los servicios tecnológicos.",
        "Senegal: crisis de deuda que exige un nuevo marco con el FMI y compromete la fiabilidad de los pagos desde el sector público.",
        "Nigeria: el tope de 25.000 USD/semestre y la remisión directa a la institución condicionan la estructura de cobro de matrículas.",
        "Riesgo de seguridad regional en el Sahel (emboscada en Mali) con posible efecto de contagio en zonas fronterizas de Costa de Marfil."
      ]
    }
  },

  recommendations: [
    {
      rank: 1,
      title: "Kenia — evaluar el impacto del IVA del 16% y la ampliación de \"royalty\" en la estructura de costes",
      note: "Convendría evaluar el impacto del IVA del 16% sobre comisiones de pago digital y de la ampliación de \"royalty\" a software/tarjetas transfronterizas en la estructura de costes del mercado keniano."
    },
    {
      rank: 2,
      title: "Ecuador y Puerto Rico — reforzar la continuidad pedagógica ante el riesgo eléctrico",
      note: "Sería interesante reforzar los planes de continuidad (contenidos asíncronos, soporte remoto) en Ecuador y Puerto Rico ante los cortes eléctricos recurrentes."
    },
    {
      rank: 3,
      title: "Aprovechar los nuevos rieles de pago instantáneo en LATAM y África",
      note: "Podría representar una oportunidad integrar los nuevos rieles de pago interoperables (Bre-B, SINPE Móvil, TAPP, SIPAP, PI-SPI, MADIGIPAIE, e-Cedi) para agilizar y abaratar el cobro de matrículas."
    }
  ]
});
