// Iberonex — Semana 3 (22 mayo – 4 junio 2026)
// Dashboard de vigilancia estratégica (DOCX, junio 2026)
// Estructura idéntica a la Semana 2: tablas LATAM + ÁFRICA con columnas
//   país · información clave · impacto · sugerencia · prioridad · fuente
// info puede ser un array de viñetas fechadas (se renderiza como lista).
// Más resúmenes ejecutivos (hechos · alertas · oportunidades · riesgos) y recomendaciones.

window.IBERONEX_addWeek({
  key: "w3-2026",
  weekNumber: 3,
  year: 2026,
  label: "Semana 3",
  range: "22 may – 4 jun 2026",
  weekLabel: "Semana 3 · 22 mayo – 4 junio 2026",
  publishedAt: "2026-06-04",
  format: "tables",

  signals: [],

  tables: {
    LATAM: {
      title: "Latinoamérica",
      subtitle: "Chile · Colombia · Ecuador · Perú · Costa Rica · El Salvador · Guatemala · Honduras · Panamá · Paraguay · Puerto Rico · Uruguay",
      countries: 12,
      rows: [
        {
          country: "Chile", region: "Cono Sur",
          info: [
            "(1 jun) Primera Cuenta Pública de Kast: foco en seguridad y control migratorio; reconoció preocupación por economía y desempleo.",
            "(1 jun) Anunció ~US$2.000M para modernizar los puertos de Valparaíso y San Antonio y reducir la burocracia que frena la inversión.",
            "(28 may) Reunión regional de cancilleres en Santiago y refuerzo del discurso de control migratorio."
          ],
          impact: "El endurecimiento migratorio podría afectar la movilidad y matrícula de estudiantes extranjeros; el giro pro-inversión favorece el clima de negocios.",
          suggestion: "Convendría seguir los anuncios migratorios y de empleo por su efecto en la captación internacional.",
          priority: "MEDIA", source: "Diario Financiero · BioBioChile", origin: "WEB"
        },
        {
          country: "Colombia", region: "Andina",
          info: [
            "(31 may) Primera vuelta presidencial: De la Espriella (derecha) 43,7 % vs. Cepeda (Pacto Histórico) 40,9 %; balotaje el 21 de junio.",
            "(31 may) Petro denuncia «fraude» sin que los observadores detecten irregularidades; alta polarización.",
            "(1 jun) Uribe llama a votar por De la Espriella tras la derrota del Centro Democrático."
          ],
          impact: "La incertidumbre electoral y posibles protestas podrían alterar campañas comerciales y el consumo digital en uno de los mayores mercados.",
          suggestion: "Sería interesante moderar la exposición publicitaria hasta pasado el balotaje del 21 de junio.",
          priority: "ALTA", source: "CNN Español · Yahoo Noticias", origin: "WEB"
        },
        {
          country: "Ecuador", region: "Andina",
          info: [
            "(1 jun) Entró en vigor la eliminación de la tasa del 100 % a importaciones colombianas (Noboa la anunció el 29 de mayo).",
            "(30 may) Continúa el toque de queda en nueve provincias y las operaciones de seguridad con apoyo de EE.UU."
          ],
          impact: "Los toques de queda y la inseguridad podrían interrumpir la actividad comercial y la experiencia del estudiante en zonas afectadas.",
          suggestion: "Podría ser útil contar con planes de contingencia para el soporte académico en provincias bajo toque de queda.",
          priority: "ALTA", source: "El Universo · CNN Español", origin: "WEB"
        },
        {
          country: "Perú", region: "Andina",
          info: [
            "(jun) Camino al balotaje del 7 de junio: Fujimori (pro-mercado) ~38 % vs. Sánchez (intervencionista) ~35 %.",
            "(28 may) Inversiones y empresas en «compás de espera»; la inversión privada crecería solo ~1 % en 2026 por la incertidumbre.",
            "(29 may) La OMM estima 80 % de probabilidad de El Niño entre junio y agosto de 2026."
          ],
          impact: "La incertidumbre política y el riesgo climático podrían enfriar las decisiones de gasto en educación de familias y empresas.",
          suggestion: "Convendría anticipar mensajes de valor centrados en estabilidad y empleabilidad ante el clima preelectoral.",
          priority: "MEDIA", source: "La República (CO) · Perú21", origin: "WEB"
        },
        {
          country: "Costa Rica", region: "Centroamérica y Caribe",
          info: [
            "(3 jun) El FMI concluyó el Artículo IV: crecimiento de 3,6 % en 2026 y línea precautoria de US$1.500M; recomienda crear espacio fiscal.",
            "(may) Exportaciones +7 % en el primer cuatrimestre (US$7.463M); Asia y Europa compensan el menor dinamismo en Norteamérica.",
            "(may) Nuevas alzas de combustibles por el conflicto en Oriente Medio."
          ],
          impact: "Un entorno estable y una clase media con poder adquisitivo sostienen la demanda de formación; el alza de costos podría presionar el gasto familiar.",
          suggestion: "Sería interesante mantener o ampliar la presencia comercial dada la estabilidad y previsibilidad del mercado.",
          priority: "BAJA", source: "El Financiero · Crecex", origin: "WEB"
        },
        {
          country: "El Salvador", region: "Centroamérica y Caribe",
          info: [
            "(1 jun) Bukele cierra su 2.º año de mandato: crecimiento ~3,9 % (2025), reservas récord y turismo +35 %.",
            "(2 jun) Su aprobación se sitúa en 85,5 %, pero la economía es la principal preocupación ciudadana.",
            "(3 jun) El déficit fiscal se redujo de 2,5 % a 0,5 % del PIB; remesas récord (92 % desde EE.UU.)."
          ],
          impact: "Las remesas sostienen la capacidad de pago de matrículas, aunque dependen de la política migratoria estadounidense.",
          suggestion: "Podría representar una oportunidad ofrecer planes de pago flexibles alineados con el ciclo de remesas.",
          priority: "MEDIA", source: "Infobae (1) · Infobae (2)", origin: "WEB"
        },
        {
          country: "Guatemala", region: "Centroamérica y Caribe",
          info: [
            "(27 may – 5 jun) Misión del FMI (Artículo IV) evalúa la economía; crecimiento ~4,1 % y nueva ley antilavado para buscar el grado de inversión.",
            "(2 jun) Las expectativas de inflación suben (3,14 % en mayo hacia 4,13 % a diciembre), presionadas por los combustibles."
          ],
          impact: "El dinamismo y la mejora crediticia favorecen el consumo y la inversión en formación; la inflación al alza podría moderar el gasto.",
          suggestion: "Sería interesante reforzar la propuesta de valor aprovechando el buen momento macroeconómico del país.",
          priority: "MEDIA", source: "Infobae · N. El Vigilante", origin: "WEB"
        },
        {
          country: "Honduras", region: "Centroamérica y Caribe",
          info: [
            "(30 may) El BCH modera la depreciación del lempira tras flexibilizar el acceso a divisas desde febrero.",
            "(31 may – 4 jun) La estatal ENEE, en serias dificultades financieras, aplica cortes eléctricos programados; Asfura descarta privatizarla.",
            "(may) Expertos advierten que el impuesto a remesas y la política migratoria de EE.UU. podrían reducir las divisas (>25 % del PIB)."
          ],
          impact: "La baja legitimidad del Gobierno, los cortes eléctricos y el riesgo sobre remesas podrían afectar la continuidad operativa y la capacidad de pago.",
          suggestion: "Convendría observar la estabilización política y energética antes de intensificar la inversión comercial.",
          priority: "MEDIA", source: "El Heraldo · La Tribuna · Banco Mundial", origin: "WEB"
        },
        {
          country: "Panamá", region: "Centroamérica y Caribe",
          info: [
            "(27 may) Mulino sancionó una ley que grava rentas de capital de fuente extranjera (dividendos, intereses, regalías, ganancias).",
            "(may) El MEF emitió una circular de racionalización del gasto por la crisis energética; el Banco Mundial proyecta desaceleración a 3,9 %.",
            "(may) Aumentan las detenciones de buques con bandera panameña; riesgo de sequía sobre los ingresos del Canal."
          ],
          impact: "El nuevo impuesto, el ajuste fiscal y los riesgos del Canal podrían moderar el gasto y la confianza del consumidor.",
          suggestion: "Podría ser útil monitorear el clima fiscal y regulatorio por su efecto en la confianza del consumidor.",
          priority: "MEDIA", source: "La Estrella · Banco Mundial", origin: "WEB"
        },
        {
          country: "Paraguay", region: "Cono Sur",
          info: [
            "(3 jun) La economía creció 4,7 % en el primer trimestre (8,2 % interanual), impulsada por agro, servicios y energía.",
            "(29 may) 76 proyectos aprobados en 2026 (US$280M, +1.300 empleos); interés internacional en energía, IA y logística.",
            "(2026) Segundo grado de inversión (S&P BBB-) y guaraní estable."
          ],
          impact: "La estabilidad y el dinamismo posicionan al país como mercado emergente atractivo para formación y partnerships.",
          suggestion: "Podría representar una oportunidad explorar mayor presencia ante el ascenso del país como hub de inversión.",
          priority: "MEDIA", source: "La República (CO) · El Nacional", origin: "WEB"
        },
        {
          country: "Puerto Rico", region: "Centroamérica y Caribe",
          info: [
            "(1 jun) LUMA prevé ~37 días de relevos de carga y ~196 horas de interrupciones por cliente en 2025-2026, con reservas mínimas en verano.",
            "(2 jun) La AEE tiene ~5.948 MW instalados pero solo ~3.041 MW disponibles; margen de reserva de apenas ~124 MW."
          ],
          impact: "Los apagones recurrentes podrían interrumpir clases en línea, la continuidad operativa y la experiencia del estudiante.",
          suggestion: "Sería interesante prever soporte asíncrono y flexibilidad horaria durante los meses de mayor riesgo eléctrico.",
          priority: "ALTA", source: "NotiCel (1) · NotiCel (2)", origin: "WEB"
        },
        {
          country: "Uruguay", region: "Cono Sur",
          info: [
            "(28 may) Rendición de Cuentas: el MEF recortó el crecimiento de 2,2 % a 1,6 % para 2026 y mantuvo las metas fiscales.",
            "(31 may) Nuevo ajuste al alza de los precios de los combustibles.",
            "(may) Desempleo en 7,8 % y déficit fiscal hacia 4 % del PIB; nuevos impuestos a importaciones de minimis."
          ],
          impact: "El enfriamiento económico y la mayor carga tributaria podrían presionar el gasto familiar en formación.",
          suggestion: "Convendría destacar el valor de empleabilidad de la oferta ante un mercado laboral más débil.",
          priority: "MEDIA", source: "Infobae · Uruguay País", origin: "WEB"
        }
      ]
    },

    AFRICA: {
      title: "África",
      subtitle: "Benín · Camerún · Costa de Marfil · Ghana · Gabón · Kenia · Guinea · Nigeria · Senegal",
      countries: 9,
      rows: [
        {
          country: "Benín", region: "África Occidental",
          info: [
            "(24 may) Investidura de Romuald Wadagni (continuidad de Talon); fija 4 prioridades para el septenio y vuelve mensual el Consejo de Ministros.",
            "(28 may) Nuevo gobierno con un ministerio dedicado a la estrategia nacional de IA y una cartera de PYMES y empleo.",
            "(may) Yihadistas del JNIM matan a 12 soldados en el norte; crecimiento ~7 % en 2026 (el mayor de la UEMOA)."
          ],
          impact: "La continuidad de reformas, el foco en empleo/PYMES y el alto crecimiento favorecen la formación, pese al riesgo de seguridad en el norte.",
          suggestion: "Sería interesante alinear la oferta con las nuevas carteras de empleo, PYMES e IA.",
          priority: "MEDIA", source: "Banouto · La Nation · Le Moci", origin: "WEB"
        },
        {
          country: "Camerún", region: "África Central",
          info: [
            "(29 may) El Primer Ministro prorrogó dos meses el 4.º Censo General de Población; legislativas y municipales aún pendientes.",
            "(2 jun) El sector de aceite de palma alerta por la caída de producción y el país prepara importaciones.",
            "(2026) Pese al mayor PIB de África Central (~US$53.000M), figura entre los menos industrializados; persisten crisis de seguridad."
          ],
          impact: "La incertidumbre institucional post-electoral y la debilidad estructural podrían afectar la continuidad operativa y la captación.",
          suggestion: "Podría ser útil concentrar los esfuerzos comerciales en zonas estables y con conectividad fiable.",
          priority: "MEDIA", source: "Camer.be · Actu Cameroun · Banco Mundial", origin: "WEB"
        },
        {
          country: "Costa de Marfil", region: "África Occidental",
          info: [
            "(27 may) En las Asambleas del BAD (Brazzaville), moviliza a Canadá para financiar el PND 2026-2030 con capital privado.",
            "(3 jun) Consejo de Ministros; el país busca elevar la presión fiscal para sostener un crecimiento proyectado de 6,7 %.",
            "(2026) Continuidad tras la reelección de Ouattara, con foco en formación e inserción de jóvenes y mujeres."
          ],
          impact: "El liderazgo económico regional y la prioridad a la formación juvenil favorecen la demanda de programas.",
          suggestion: "Sería interesante posicionar la oferta en torno a la empleabilidad juvenil, eje de la política pública.",
          priority: "MEDIA", source: "Min. du Plan · AfrikSoir · HILI Conseil", origin: "WEB"
        },
        {
          country: "Ghana", region: "África Occidental",
          info: [
            "(3 jun) La inflación sube por 2.º mes a 3,7 % en mayo; alquiler, alimentos y matrículas escolares entre los factores principales.",
            "(3-4 jun) El cedi vuelve a presionarse y el BoG eleva su apoyo al mercado a US$1.200M en junio, con la revisión del FMI en foco.",
            "(3-4 jun) Mahama corteja inversores en Londres («open for business»): reservas ~US$14.000M y crecimiento ~6 % en 2025."
          ],
          impact: "La presión cambiaria y las matrículas encarecen los pagos en divisas; el discurso pro-inversión abre oportunidades.",
          suggestion: "Convendría seguir el cedi y la revisión del FMI por su impacto en costos y métodos de pago.",
          priority: "MEDIA", source: "GhanaWeb · GBC · The Ghana Report", origin: "WEB"
        },
        {
          country: "Gabón", region: "África Central",
          info: [
            "(24 may) El PLFR 2026 recorta ~862,9B FCFA y retira ~1 billón FCFA de inversiones mal preparadas antes de acudir al FMI.",
            "(3 jun) Lanza el PNCD 2026-2030 apoyado en inversión privada (meta de 27.000B FCFA) y reactiva el Alto Consejo para la Inversión.",
            "(20 may) Oligui Nguema combate el «racket» parafiscal (38 gravámenes) y simplifica trámites; tensiones sociales del 1 de mayo."
          ],
          impact: "El ajuste fiscal podría limitar el gasto público en formación, mientras la apertura a la inversión privada genera oportunidades.",
          suggestion: "Podría representar una oportunidad explorar partnerships privados alineados con el plan nacional.",
          priority: "MEDIA", source: "Info241 · Gabonreview", origin: "WEB"
        },
        {
          country: "Kenia", region: "África Oriental",
          info: [
            "(25 may) Protestas por el alza de combustibles y huelga de transporte que paralizó parte de la economía.",
            "(jun) Tensión por el Finance Bill 2026 y el aniversario de las protestas Gen Z; la oposición denuncia represión.",
            "(30 may) Ruto insiste en la refinería regional con Dangote pese a la resistencia de los importadores de combustible."
          ],
          impact: "La inestabilidad y los paros podrían interrumpir operaciones, campañas y reputación, además de afectar a estudiantes.",
          suggestion: "Sería interesante moderar la exposición publicitaria y reforzar el soporte remoto durante el periodo de protestas.",
          priority: "ALTA", source: "Daily Nation · People Daily · The Star", origin: "WEB"
        },
        {
          country: "Guinea", region: "África Occidental",
          info: [
            "(31 may) Legislativas y municipales (retorno al orden constitucional tras la elección de Doumbouya); observadores de CEDEAO/UA dan sus conclusiones.",
            "(3 jun) La HAC sanciona a un medio privado; señales de control sobre la prensa.",
            "(2026) Primera nota soberana S&P B+ (perspectiva positiva) y auge de bauxita (Simandou 2040), pese a un clima de negocios difícil."
          ],
          impact: "La mejora crediticia y el auge minero abren oportunidades, pese a la fragilidad institucional y de infraestructura.",
          suggestion: "Convendría observar la consolidación institucional antes de ampliar la exposición comercial.",
          priority: "MEDIA", source: "Africa Guinee · Banco Mundial · Coface", origin: "WEB"
        },
        {
          country: "Nigeria", region: "África Occidental",
          info: [
            "(29 may – 3 jun) A 3 años de Tinubu: reservas ~US$49.000M, repunte bursátil (NGX ~₦160 bn) y PIB +3,89 % en el 1T; inflación ~15,7 %.",
            "(2-3 jun) La pobreza sube a ~63 % (141M de personas) y la gasolina acumula +600 %; el costo de vida sigue tensionado.",
            "(may) La brecha cambiaria oficial/paralelo se estrecha, pero el pago de matrículas en divisas sigue presionando."
          ],
          impact: "La mejora cambiaria facilita los pagos internacionales, pero el deterioro del poder adquisitivo afecta la capacidad de pago de matrículas.",
          suggestion: "Podría ser útil diversificar métodos de pago y considerar cobros en moneda local ante la presión sobre divisas.",
          priority: "ALTA", source: "Blueprint · Economy Post · Vanguard", origin: "WEB"
        },
        {
          country: "Senegal", region: "África Occidental",
          info: [
            "(26 may) Ousmane Sonko deja la Primatura y es elegido presidente de la Asamblea Nacional.",
            "(25 may) Ahmadou Al Aminou Lô (ex-BCEAO) nombrado Primer Ministro; presenta un gobierno de 30 miembros para relanzar la economía.",
            "(jun) Se espera la reanudación de las negociaciones con el FMI; deuda pública heredada muy elevada (~132 % del PIB a fin de 2024)."
          ],
          impact: "El reordenamiento político y un eventual acuerdo con el FMI podrían restaurar la confianza; la prioridad al empleo favorece la formación.",
          suggestion: "Podría representar una oportunidad alinear la oferta con la agenda pública de empleo y formación digital.",
          priority: "MEDIA", source: "Africa24 · Camer.be · France Diplomatie", origin: "WEB"
        }
      ]
    }
  },

  briefs: {
    LATAM: {
      headline: "La región andina sigue marcada por los ciclos electorales: balotaje en Colombia (21 jun) y Perú (7 jun), mientras Centroamérica oscila entre estabilidad (Costa Rica, El Salvador) y presión energética (Honduras, Puerto Rico).",
      facts: [
        "Colombia: primera vuelta el 31/05 con De la Espriella (43,7 %) por delante de Cepeda (40,9 %); balotaje el 21 de junio.",
        "Perú: balotaje el 7 de junio entre Fujimori (~38 %) y Sánchez (~35 %); inversión privada crecería solo ~1 % por la incertidumbre.",
        "Costa Rica: el FMI cierra el Artículo IV con crecimiento de 3,6 % y línea precautoria de US$1.500M.",
        "El Salvador: Bukele cierra su 2.º año con crecimiento ~3,9 %, reservas récord y déficit reducido a 0,5 % del PIB.",
        "Puerto Rico: LUMA y la AEE anticipan apagones recurrentes en verano por márgenes de reserva mínimos.",
        "Paraguay: PIB +4,7 % en el primer trimestre y segundo grado de inversión (S&P BBB-)."
      ],
      alerts: [
        "Colombia: moderar la exposición publicitaria hasta pasado el balotaje del 21 de junio para evitar el ruido de la polarización.",
        "Perú: anticipar mensajes de estabilidad y empleabilidad ante el clima preelectoral del balotaje del 7 de junio.",
        "Ecuador: preparar planes de contingencia para el soporte académico en las nueve provincias bajo toque de queda.",
        "Puerto Rico: prever soporte asíncrono y flexibilidad horaria durante los meses de mayor riesgo eléctrico."
      ],
      opportunities: [
        "Paraguay: explorar mayor presencia ante el ascenso del país como hub de inversión (energía, IA, logística).",
        "El Salvador: ofrecer planes de pago flexibles alineados con el ciclo récord de remesas.",
        "Guatemala: reforzar la propuesta de valor aprovechando el buen momento macroeconómico y la mejora crediticia.",
        "Costa Rica: mantener o ampliar la presencia comercial dada la estabilidad y previsibilidad del mercado."
      ],
      risks: [
        "Doble balotaje Colombia–Perú: parálisis de decisiones de inversión educativa hasta finales de junio.",
        "Honduras: cortes eléctricos de la ENEE y riesgo sobre remesas (>25 % del PIB) presionan la continuidad operativa.",
        "Puerto Rico: apagones recurrentes amenazan la continuidad de las clases en línea durante el verano.",
        "Uruguay: enfriamiento económico (crecimiento recortado a 1,6 %) y mayor carga tributaria sobre el gasto familiar."
      ]
    },
    AFRICA: {
      headline: "África Occidental combina transiciones políticas ordenadas (Benín, Senegal, Guinea) con presión cambiaria sobre los pagos (Nigeria, Ghana); Kenia es el foco de riesgo por la ola de protestas.",
      facts: [
        "Benín: investidura de Wadagni con foco en empleo, PYMES e IA; crecimiento ~7 %, el mayor de la UEMOA.",
        "Senegal: Sonko preside la Asamblea y Al Aminou Lô asume como Primer Ministro; se espera reanudar las negociaciones con el FMI.",
        "Nigeria: a 3 años de Tinubu, reservas ~US$49.000M y mejora cambiaria, pero pobreza al ~63 % e inflación ~15,7 %.",
        "Ghana: inflación al 3,7 % y presión sobre el cedi; el BoG eleva su apoyo al mercado a US$1.200M.",
        "Costa de Marfil: moviliza financiación privada para el PND 2026-2030 con foco en empleabilidad juvenil (crecimiento 6,7 %).",
        "Kenia: protestas por combustibles y tensión en torno al Finance Bill 2026 y al aniversario de las protestas Gen Z."
      ],
      alerts: [
        "Kenia: moderar la exposición publicitaria y reforzar el soporte remoto durante el periodo de protestas.",
        "Nigeria: diversificar métodos de pago y considerar cobros en moneda local ante la presión sobre divisas.",
        "Ghana: seguir el cedi y la revisión del FMI por su impacto directo en costos y métodos de pago.",
        "Camerún: concentrar los esfuerzos comerciales en zonas estables y con conectividad fiable ante la incertidumbre institucional."
      ],
      opportunities: [
        "Benín: alinear la oferta con las nuevas carteras públicas de empleo, PYMES e inteligencia artificial.",
        "Costa de Marfil: posicionar la oferta en torno a la empleabilidad juvenil, eje de la política pública.",
        "Senegal: alinear la oferta con la agenda pública de empleo y formación digital del nuevo gobierno.",
        "Gabón: explorar partnerships privados alineados con el plan nacional de desarrollo (PNCD 2026-2030)."
      ],
      risks: [
        "Kenia: la ola de protestas y los paros de transporte amenazan operaciones, campañas y reputación.",
        "Nigeria: el deterioro del poder adquisitivo (pobreza ~63 %) limita la capacidad de pago de matrículas.",
        "Benín / Costa de Marfil / Ghana: presión yihadista del JNIM en las zonas fronterizas del norte.",
        "Camerún: incertidumbre institucional post-electoral y debilidad estructural ralentizan los partnerships B2B."
      ]
    }
  },

  recommendations: [
    {
      rank: 1,
      title: "Diversificar métodos de pago en Nigeria y Ghana ante la presión cambiaria",
      note: "Convendría diversificar métodos de pago e incorporar cobros en moneda local en Nigeria y Ghana, donde la presión sobre las divisas encarece las matrículas internacionales."
    },
    {
      rank: 2,
      title: "Moderar la exposición publicitaria en Colombia y Kenia durante la inestabilidad",
      note: "Sería interesante moderar la inversión publicitaria en Colombia (hasta el balotaje del 21 de junio) y en Kenia (durante la ola de protestas), reforzando el soporte remoto."
    },
    {
      rank: 3,
      title: "Alinear la oferta con las agendas de empleo juvenil en Senegal y Costa de Marfil",
      note: "Podría representar una oportunidad alinear la propuesta de valor con las agendas públicas de empleo y formación juvenil que impulsan Senegal y Costa de Marfil."
    }
  ]
});
