// Iberonex — Semana 4 (5 – 18 junio 2026)
// Dashboard de vigilancia estratégica (junio 2026)
// Estructura idéntica a las semanas anteriores: tablas LATAM + ÁFRICA con
//   país · información clave · impacto · sugerencia · prioridad · fuente
// Fuentes integradas: "LATAM.pdf" (eventos y recomendaciones) +
//   "Dashboard de Inteligencia Estratégica IBERONEX v2" (información clave + fuentes oficiales).
// info se renderiza como lista de viñetas; se integra la totalidad de los puntos sin resumir.

window.IBERONEX_addWeek({
  key: "w4-2026",
  weekNumber: 4,
  year: 2026,
  label: "Semana 4",
  range: "5 – 18 jun 2026",
  weekLabel: "Semana 4 · 5 – 18 junio 2026",
  publishedAt: "2026-06-18",
  format: "tables",

  signals: [],

  tables: {
    LATAM: {
      title: "Latinoamérica",
      subtitle: "Chile · Colombia · Costa Rica · Ecuador · El Salvador · Guatemala · Honduras · Panamá · Paraguay · Perú · Puerto Rico · Uruguay",
      countries: 12,
      rows: [
        {
          country: "Chile", region: "Cono Sur",
          info: [
            "Política económica: la Cámara aprobó en general el «Plan de Reconstrucción Nacional» (megarreforma) y pasó al Senado, abriendo un ciclo de negociación legislativa.",
            "El Banco Central endurece las normativas de ciberseguridad y fiscalización para pasarelas de pago y remesas transfronterizas.",
            "El Ministerio de Educación incrementa las partidas presupuestarias destinadas a la reconversión tecnológica laboral de perfiles técnicos."
          ],
          impact: "El refuerzo regulatorio sobre pasarelas de pago podría añadir requisitos de cumplimiento a los cobros internacionales, mientras el mayor presupuesto en reconversión técnica abre demanda de formación.",
          suggestion: "Sería interesante alinear la oferta con la reconversión tecnológica laboral impulsada por el MINEDUC y revisar los métodos de cobro ante la nueva normativa del Banco Central.",
          priority: "MEDIA", source: "Banco Central de Chile · MINEDUC Chile", origin: "WEB"
        },
        {
          country: "Colombia", region: "Andina",
          info: [
            "Política/elecciones: cierre de campaña con actos masivos en Bogotá y otras ciudades; la contienda llega con alta polarización y expectativa de segunda vuelta.",
            "Seguridad electoral: el ELN y disidencias de las FARC anunciaron un alto el fuego de tres días alrededor de la elección presidencial (31/05), presentado como gesto para reducir la violencia durante la votación.",
            "La reforma fiscal introduce umbrales de retención en la fuente más severos sobre la compra de servicios de educación desde el exterior.",
            "La alta volatilidad cambiaria del peso colombiano genera resistencia en la adquisición de programas cotizados exclusivamente en dólares o euros."
          ],
          impact: "La polarización electoral, las nuevas retenciones fiscales y la volatilidad del peso encarecen y complican los pagos en divisas, afectando la conversión en uno de los mayores mercados.",
          suggestion: "Educación continua (financiación/empleabilidad): convendría aprovechar la alianza Icetex–Sena —ruta de formación complementaria + educación financiera + conexión a empleabilidad (agencia pública de empleo y bolsas)— y moderar la exposición publicitaria hasta superar el ciclo electoral.",
          priority: "ALTA", source: "DIAN Colombia · Banco de la República", origin: "WEB"
        },
        {
          country: "Costa Rica", region: "Centroamérica y Caribe",
          info: [
            "El Plan Nacional de Telecomunicaciones acelera el despliegue de infraestructura de conectividad 5G en centros periféricos y nodos logísticos.",
            "Incremento masivo en la demanda corporativa de profesionales técnicos cualificados en analítica avanzada de datos, ciberseguridad e IA."
          ],
          impact: "La mejora de conectividad y la fuerte demanda corporativa de perfiles técnicos consolidan al país como mercado atractivo para formación especializada y partnerships B2B.",
          suggestion: "Podría representar una oportunidad capitalizar la demanda corporativa de formación en analítica, ciberseguridad e IA, apoyándose en el despliegue 5G hacia regiones periféricas.",
          priority: "BAJA", source: "MICITT · CINDE", origin: "WEB"
        },
        {
          country: "Ecuador", region: "Andina",
          info: [
            "Política/seguridad: Noboa reforzó el relato de «guerra interna» en su discurso ante la Asamblea (extradiciones, incautación de drogas y cooperación con EE. UU.); el país viene de una tasa de homicidios récord (2025) y sostiene una estrategia militarizada.",
            "La prolongación de racionamientos eléctricos intermitentes y programados afecta la estabilidad de las redes de internet residenciales.",
            "El Servicio de Rentas Internas aplica nuevos controles y costes administrativos sobre la salida de divisas con propósitos educativos."
          ],
          impact: "La inseguridad, los racionamientos eléctricos y los nuevos costes a la salida de divisas presionan la continuidad de las clases en línea y la capacidad de pago internacional.",
          suggestion: "Educación continua (oferta pública masiva): SECAP abrió 30.000 cupos de cursos gratuitos canalizados vía «Encuentra Empleo» del Ministerio de Trabajo (presencial/virtual); convendría prever soporte asíncrono ante los racionamientos y revisar los costes de divisas.",
          priority: "ALTA", source: "Min. Energía · SRI Ecuador", origin: "WEB"
        },
        {
          country: "El Salvador", region: "Centroamérica y Caribe",
          info: [
            "La modernización digital gubernamental exige capacitación masiva en habilidades de gestión en la nube para empleados de la administración pública.",
            "El ecosistema fintech agiliza las transferencias mediante canales digitales alternativos validados por el sistema financiero nacional."
          ],
          impact: "La agenda de modernización digital del Estado y un ecosistema fintech maduro facilitan tanto la demanda de capacitación cloud como los métodos de cobro alternativos.",
          suggestion: "Sería interesante posicionar programas de gestión en la nube para el sector público y aprovechar los canales fintech para simplificar los cobros.",
          priority: "MEDIA", source: "Gob. El Salvador · Banco Central", origin: "WEB"
        },
        {
          country: "Guatemala", region: "Centroamérica y Caribe",
          info: [
            "El aumento continuo en el volumen de remesas familiares dinamiza el consumo general en educación privada superior de la clase media baja.",
            "La debilidad en la oferta académica local de postgrados tecnológicos oficiales e internacionales fomenta la migración hacia opciones virtuales europeas."
          ],
          impact: "Las remesas sostienen el gasto en educación privada y la débil oferta local de postgrados tecnológicos abre un espacio directo para programas virtuales europeos.",
          suggestion: "Podría representar una oportunidad posicionar postgrados tecnológicos virtuales europeos ante la debilidad de la oferta local, con planes de pago alineados al ciclo de remesas.",
          priority: "MEDIA", source: "BANGUAT · Min. Educación", origin: "WEB"
        },
        {
          country: "Honduras", region: "Centroamérica y Caribe",
          info: [
            "La baja disponibilidad puntual de divisas extranjeras en el sistema bancario nacional genera retrasos en las autorizaciones de transferencias externas.",
            "Las iniciativas públicas prioritarias se enfocan en otorgar becas de capacitación digital y empleabilidad para jóvenes profesionales."
          ],
          impact: "La escasez de divisas retrasa las transferencias internacionales, mientras el foco público en becas de capacitación digital abre vías de alianza institucional.",
          suggestion: "Convendría diversificar métodos de cobro ante los retrasos en divisas y explorar alianzas con los programas públicos de becas de capacitación digital.",
          priority: "MEDIA", source: "BCH Honduras · Secretaría de Educación", origin: "WEB"
        },
        {
          country: "Panamá", region: "Centroamérica y Caribe",
          info: [
            "Reordenamiento geopolítico en el istmo: Panamá se consolida como punto de fricción EE. UU.–China por el caso de los puertos y por la presión sobre buques de bandera panameña; China elevó el tono y pidió «proteger» los intereses de firmas chinas.",
            "La autoridad fiscal implementa retenciones impositivas directas a los servicios prestados por plataformas del exterior no domiciliadas.",
            "La consolidación de Panamá como centro corporativo regional eleva las exigencias profesionales de certificaciones técnicas de alta gama."
          ],
          impact: "Las retenciones a plataformas extranjeras pueden afectar la fiscalidad de la oferta digital, mientras el rol de hub corporativo eleva la demanda de certificaciones técnicas premium.",
          suggestion: "Podría ser útil revisar la estructura fiscal de los servicios digitales ante las nuevas retenciones y posicionar certificaciones de alta gama para el ecosistema corporativo regional.",
          priority: "MEDIA", source: "DGI Panamá · PROPANAMA", origin: "WEB"
        },
        {
          country: "Paraguay", region: "Cono Sur",
          info: [
            "La notable estabilidad macroeconómica y el control de la inflación blindan la capacidad de gasto familiar dirigida a la educación superior continua.",
            "La Agenda Digital Nacional acelera significativamente la conectividad en instituciones académicas de regiones periféricas del país."
          ],
          impact: "La estabilidad macro y la mejora de conectividad académica sostienen el gasto familiar en formación y amplían el alcance hacia regiones periféricas.",
          suggestion: "Podría representar una oportunidad ampliar la presencia comercial aprovechando la estabilidad macro y la mayor conectividad académica de la Agenda Digital Nacional.",
          priority: "BAJA", source: "BCP Paraguay · MITIC", origin: "WEB"
        },
        {
          country: "Perú", region: "Andina",
          info: [
            "Política (runoff): las encuestas recientes dan ventaja estrecha a Fujimori (39 %) sobre Sánchez (35 %) y mantienen un bloque relevante de indecisos/voto en blanco; el clima político sigue condicionado por el alto rechazo a ambas candidaturas.",
            "El debate regulatorio recurrente en el Congreso respecto a las exigencias de presencialidad en títulos externos confunde al usuario final.",
            "La masificación definitiva de los métodos de pago inmediato digital transforma de raíz los hábitos de consumo locales."
          ],
          impact: "La incertidumbre del balotaje y el debate sobre presencialidad de títulos externos enfrían las decisiones, aunque la masificación del pago digital facilita la conversión.",
          suggestion: "Convendría anticipar mensajes de estabilidad y empleabilidad ante el runoff, clarificar la validez de los títulos a distancia y apalancar los métodos de pago inmediato digital.",
          priority: "ALTA", source: "SUNEDU · BCRP", origin: "WEB"
        },
        {
          country: "Puerto Rico", region: "Centroamérica y Caribe",
          info: [
            "La estricta alineación regulatoria con los estándares federales de EE. UU. restringe la convalidación directa de ciertos títulos oficiales foráneos.",
            "Liberación de subsidios federales específicos destinados al perfeccionamiento y actualización de competencias del capital humano tecnológico."
          ],
          impact: "Las restricciones de convalidación limitan ciertos títulos foráneos, pero los subsidios federales a la actualización tecnológica abren una vía de financiación para la formación.",
          suggestion: "Sería interesante priorizar programas de actualización tecnológica elegibles para subsidios federales y verificar la convalidación regulatoria de cada título ofertado.",
          priority: "MEDIA", source: "Dept. de Educación · PRITS", origin: "WEB"
        },
        {
          country: "Uruguay", region: "Cono Sur",
          info: [
            "Política económica (agenda): el gobierno prevé enviar el 31/05 un proyecto de competitividad e innovación (comercio exterior, competencia, innovación, simplificación), abriendo un ciclo legislativo.",
            "La ampliación de incentivos fiscales corporativos para la industria del software sostiene la alta demanda de perfiles TI cualificados.",
            "El alto coste relativo de adquisición de leads calificados, debido a la madurez competitiva, satura las redes tradicionales de captación."
          ],
          impact: "Los incentivos al software sostienen la demanda de perfiles TI, pero la madurez del mercado encarece la captación y exige canales más eficientes.",
          suggestion: "Educación continua (política pública): INEFOP lanzó la Agenda Estratégica 2026–2030 como marco rector de formación para el empleo; convendría alinear la oferta TI con ese marco y diversificar los canales de captación ante el alto coste de leads.",
          priority: "MEDIA", source: "MEF Uruguay · CEDU", origin: "WEB"
        }
      ]
    },

    AFRICA: {
      title: "África",
      subtitle: "Benín · Camerún · Costa de Marfil · Gabón · Ghana · Guinea · Kenia · Nigeria · Senegal",
      countries: 9,
      rows: [
        {
          country: "Benín", region: "África Occidental",
          info: [
            "Romuald Wadagni tomó posesión el 24 de mayo y prometió mejorar el nivel de vida, el empleo, los servicios básicos y la seguridad; su perfil como exministro de Finanzas sugiere continuidad de la agenda económica de Talon.",
            "La expansión de la red de fibra óptica nacional incrementa de forma sustancial las conexiones estables de alta velocidad en zonas urbanas.",
            "Las directrices estatales promueven el bilingüismo formal y la internacionalización académica en carreras de proyección corporativa."
          ],
          impact: "La continuidad de la agenda económica, la expansión de fibra óptica y el impulso al bilingüismo e internacionalización favorecen directamente la formación digital de proyección corporativa.",
          suggestion: "Sería interesante aprovechar la expansión de fibra óptica y las directrices de bilingüismo e internacionalización para posicionar programas alineados con las nuevas prioridades de empleo.",
          priority: "MEDIA", source: "Numérique Bénin · Ministère de l'Éducation", origin: "WEB"
        },
        {
          country: "Camerún", region: "África Central",
          info: [
            "No hay un hito normativo nuevo relevante esta semana, pero Camerún mantiene un entorno político de larga duración, con Paul Biya en el poder y un sistema institucional centralizado; la variable regulatoria se expresa más en permisos, coordinación institucional y seguridad territorial que en cambios legales de corto plazo.",
            "El país enfrenta doble exposición de seguridad: conflicto anglófono en el oeste y presión de Boko Haram en el norte (Reuters recordó en abril que el conflicto anglófono ha dejado miles de muertos desde 2017 y que el norte arrastra ataques desde Nigeria).",
            "Complejidades coyunturales de seguridad regional provocan cierres temporales e impredecibles en centros de formación presencial tradicionales.",
            "Las nuevas directrices financieras regionales de la zona CEMAC dilatan los plazos regulatorios para autorizar transferencias de divisas externas."
          ],
          impact: "La doble exposición de seguridad y los retrasos CEMAC a las divisas amenazan la continuidad de la formación presencial y los pagos internacionales.",
          suggestion: "Podría ser útil concentrar los esfuerzos comerciales en zonas estables y con conectividad fiable, priorizar la modalidad virtual y anticipar los plazos de transferencias por la zona CEMAC.",
          priority: "ALTA", source: "MINESUP · BEAC · Reuters", origin: "WEB"
        },
        {
          country: "Costa de Marfil", region: "África Occidental",
          info: [
            "La tensión en el cacao sigue siendo el principal factor: en mayo Reuters reportó protestas de productores por impagos y stock deteriorándose, con envío de funcionarios para contener el malestar.",
            "La inversión gubernamental focalizada dentro del Plan de Desarrollo Digital extiende la conectividad móvil de banda ancha a nivel nacional.",
            "La adopción masiva del dinero móvil para transacciones de volumen medio sustituye de forma progresiva a los medios bancarios tradicionales."
          ],
          impact: "El Plan de Desarrollo Digital y la adopción del dinero móvil amplían el alcance y facilitan los cobros, pese a la tensión social en el sector del cacao.",
          suggestion: "Sería interesante apoyarse en el Plan de Desarrollo Digital y en el dinero móvil para ampliar alcance y simplificar los pagos de matrículas.",
          priority: "MEDIA", source: "Minist. Transition Numérique · ARTCI · Reuters", origin: "WEB"
        },
        {
          country: "Gabón", region: "África Central",
          info: [
            "Gabón continúa bajo una agenda de transparencia fiscal y retorno a marcos de financiamiento internacional: Reuters informó que firmó un programa adicional de US$150M con el Banco Mundial y anunció una auditoría de deuda pública, elevando el compromiso total del Banco Mundial a US$600M.",
            "El riesgo no es la violencia masiva, sino el control político, el control digital y la fragilidad institucional: en febrero el país suspendió las redes sociales citando amenazas a la seguridad y la estabilidad, lo que muestra la sensibilidad del espacio digital y comunicacional.",
            "La reestructuración profunda del sistema nacional de becas internacionales prioriza esquemas de educación virtual de costes optimizados.",
            "Los esfuerzos de modernización y automatización de la banca comercial local reducen los tiempos de liquidación para pagos transfronterizos."
          ],
          impact: "El giro de las becas hacia la educación virtual de bajo coste y la modernización bancaria favorecen la oferta a distancia, pero el control digital añade riesgo a las campañas en línea.",
          suggestion: "Podría representar una oportunidad alinear esquemas virtuales de coste optimizado con la reforma de becas, manteniendo planes de contingencia ante posibles restricciones del espacio digital.",
          priority: "MEDIA", source: "ANBG Gabón · Cobac · Reuters", origin: "WEB"
        },
        {
          country: "Ghana", region: "África Occidental",
          info: [
            "Ghana consolida una narrativa de estabilización: el FMI alcanzó en mayo un acuerdo a nivel técnico sobre la sexta y última revisión de su programa de apoyo, y el país solicitó un Instrumento de Coordinación de Políticas sin financiación para sostener las reformas tras el programa.",
            "La economía ghanesa creció un 6,4 % en el primer trimestre de 2026, impulsada principalmente por los servicios, lo que mejora la narrativa de recuperación y tracción empresarial.",
            "El Banco de Ghana intensifica las restricciones sobre la liquidación de divisas fuertes para tratar de frenar la depreciación cambiaria del cedi.",
            "Crece la demanda de credenciales y postgrados de escuelas europeas por parte de ejecutivos vinculados al ecosistema de innovación local."
          ],
          impact: "El crecimiento del 6,4 % y la demanda ejecutiva de credenciales europeas abren oportunidades, pero las restricciones cambiarias del cedi complican los pagos en divisas fuertes.",
          suggestion: "Convendría capitalizar la demanda ejecutiva de postgrados europeos mientras se diversifican los métodos de cobro ante las restricciones sobre divisas fuertes.",
          priority: "MEDIA", source: "Bank of Ghana · Ministry of Comms · Reuters", origin: "WEB"
        },
        {
          country: "Guinea", region: "África Occidental",
          info: [
            "La coalición del presidente Mamady Doumbouya ganó la mayoría legislativa: Reuters reportó que la coalición GMD y aliados obtuvieron al menos 100 de 147 escaños, consolidando el control institucional del presidente (participación del 52,87 % en legislativas y 58,51 % en municipales, según resultados provisionales).",
            "El riesgo central es político-institucional: consolidación de poder, oposición excluida, posible protesta, restricciones de facto y vigilancia sobre actividades públicas; no es un mercado para eventos visibles ni campañas masivas.",
            "Las reformas impulsadas por el Ministerio de Educación Superior buscan la actualización curricular mediante alianzas internacionales estructuradas.",
            "Inestabilidades persistentes en la red eléctrica central afectan intermitentemente la regularidad del servicio de datos en ciertas provincias."
          ],
          impact: "La apertura a alianzas curriculares internacionales contrasta con un entorno de consolidación de poder y cortes eléctricos que desaconseja las campañas visibles.",
          suggestion: "Convendría priorizar alianzas institucionales discretas para la actualización curricular y evitar eventos visibles o campañas masivas dado el clima político.",
          priority: "MEDIA", source: "MESRSI Guinea · EDG · Reuters", origin: "WEB"
        },
        {
          country: "Kenia", region: "África Oriental",
          info: [
            "Kenia se consolida como plataforma geopolítica regional y de cooperación externa: el reposicionamiento de Francia hacia el África anglófona, con Nairobi como sede de encuentro, refuerza el papel del país como hub político, comercial, tecnológico y de seguridad.",
            "Los ajustes fiscales sobre la prestación de servicios en el mercado digital impactan directamente a la provisión de formación internacional.",
            "La total madurez de los sistemas de cobros móviles permite la integración inmediata de cobros institucionales mediante integraciones directas de API."
          ],
          impact: "El rol de Kenia como hub regional y la madurez de los cobros móviles favorecen la expansión, aunque los nuevos ajustes fiscales digitales presionan la oferta internacional.",
          suggestion: "Sería interesante integrar los cobros institucionales vía API móvil y revisar el impacto de los ajustes fiscales digitales sobre la estructura de precios.",
          priority: "MEDIA", source: "KRA Kenia · Central Bank of Kenya", origin: "WEB"
        },
        {
          country: "Nigeria", region: "África Occidental",
          info: [
            "La variable crítica sigue siendo el noreste: la presión de ISWAP/Boko Haram continúa en Borno y el corredor del Lago Chad, y la cooperación militar EE. UU.–Nigeria se intensificó con operaciones conjuntas contra objetivos de ISIS, confirmando la prioridad estratégica del teatro Borno–Lago Chad.",
            "La profunda devaluación del naira por la unificación de tipos de cambio reduce drásticamente el poder adquisitivo real de la clase media alta.",
            "Aumento exponencial de la población profesional joven que busca activamente credenciales extranjeras que faciliten su empleabilidad global."
          ],
          impact: "La devaluación del naira recorta el poder adquisitivo y complica los pagos en divisas, pero la demanda exponencial de credenciales extranjeras entre jóvenes profesionales mantiene un mercado potente.",
          suggestion: "Podría ser útil diversificar métodos de pago y considerar cobros en moneda local ante la devaluación, capitalizando a la vez la fuerte demanda juvenil de credenciales internacionales.",
          priority: "ALTA", source: "Central Bank of Nigeria · National Univ. Commission", origin: "WEB"
        },
        {
          country: "Senegal", region: "África Occidental",
          info: [
            "Senegal entra en una semana decisiva por su relación con el FMI: Reuters informó el 15 de junio que Ousmane Sonko suavizó su posición sobre una posible reestructuración de deuda, señalando que no mantiene posturas rígidas y que se opone solo a una reestructuración «imprudente», lo que abre margen político para negociar sin eliminar el conflicto de fondo.",
            "La crisis de deuda sigue siendo el centro: Reuters situó la deuda total en torno al 119 % del PIB a finales de 2024, tras descubrirse más de US$11.000M en deuda no reportada, lo que llevó a la suspensión del programa de US$1.800M del FMI.",
            "La normalización política e institucional consolida los desembolsos de cooperación europea enfocados a potenciar cuadros técnicos.",
            "El dinámico crecimiento del ecosistema digital en Dakar incrementa las necesidades corporativas de formación avanzada en tecnologías."
          ],
          impact: "La cooperación europea y el auge digital de Dakar abren oportunidades de formación técnica, aunque la crisis de deuda y la negociación con el FMI mantienen la incertidumbre macro.",
          suggestion: "Podría representar una oportunidad alinear la oferta con la cooperación europea y el ecosistema digital de Dakar, vigilando la evolución de las negociaciones con el FMI.",
          priority: "MEDIA", source: "Gov. Sénégal · ADIE Senegal · Reuters", origin: "WEB"
        }
      ]
    }
  },

  briefs: {
    LATAM: {
      headline: "La región queda marcada por los ciclos electorales (cierre de campaña en Colombia el 31/05 y runoff en Perú el 07/06), la fricción geopolítica EE. UU.–China en Panamá por los puertos y la inflación importada por el conflicto EE. UU.–Irán, junto a una presión cambiaria y fiscal creciente sobre los pagos de educación en el exterior.",
      facts: [
        "Colombia: cierre de campaña presidencial (31/05) con alta polarización; el ELN y disidencias de las FARC anuncian un alto el fuego de 3 días; la reforma fiscal endurece las retenciones sobre educación en el exterior.",
        "Perú: runoff con Fujimori (39 %) por delante de Sánchez (35 %) y un alto rechazo a ambas candidaturas.",
        "Panamá: punto de fricción EE. UU.–China por el caso de los puertos y la presión sobre buques de bandera panameña.",
        "Chile: la Cámara aprueba en general el «Plan de Reconstrucción Nacional» (megarreforma), ahora en el Senado.",
        "Costa Rica: despliegue 5G en nodos periféricos y fuerte demanda corporativa de perfiles en datos, ciberseguridad e IA.",
        "Ecuador: Noboa refuerza el relato de «guerra interna» y el SECAP abre 30.000 cupos de cursos gratuitos."
      ],
      alerts: [
        "Colombia: moderar la exposición publicitaria por la polarización y vigilar las nuevas retenciones fiscales sobre la educación en el exterior.",
        "Perú: anticipar mensajes de estabilidad y empleabilidad ante el runoff y el alto rechazo a ambas candidaturas.",
        "Ecuador: prever soporte asíncrono ante los racionamientos eléctricos y revisar los nuevos controles a la salida de divisas educativas.",
        "Región: vigilar el alza de costos logísticos e inflación importada por el conflicto EE. UU.–Irán y la fricción en el Canal de Panamá."
      ],
      opportunities: [
        "Costa Rica: capitalizar la demanda corporativa de formación en analítica, ciberseguridad e IA, apoyada en el despliegue 5G.",
        "Guatemala: las remesas dinamizan el consumo en educación privada y la débil oferta local de postgrados tecnológicos abre espacio a programas virtuales europeos.",
        "Paraguay: la estabilidad macro y la Agenda Digital Nacional blindan el gasto familiar y mejoran la conectividad académica.",
        "Colombia: alinear la oferta con la alianza Icetex–Sena (formación complementaria + educación financiera + empleabilidad)."
      ],
      risks: [
        "Doble ciclo electoral Colombia–Perú: parálisis de decisiones y riesgo reputacional por la polarización.",
        "Presión cambiaria y fiscal sobre los pagos: Colombia (volatilidad del peso + retenciones), Ecuador (controles a divisas) y Panamá (retenciones a plataformas del exterior).",
        "Ecuador: los racionamientos eléctricos afectan la estabilidad del internet residencial y de las clases en línea.",
        "Honduras: la baja disponibilidad de divisas retrasa las transferencias externas."
      ]
    },
    AFRICA: {
      headline: "África Occidental y Central combinan un riesgo de seguridad estructural en la franja Sahel–Golfo de Guinea (deterioro en Mali, operaciones contra ISWAP/Boko Haram en Borno–Lago Chad) con consolidaciones institucionales (Guinea, Senegal) y fuertes restricciones cambiarias (naira, cedi, zona CEMAC), en paralelo a ecosistemas digitales en expansión y una demanda creciente de credenciales europeas.",
      facts: [
        "Seguridad Sahel–Golfo de Guinea: deterioro en Mali y operaciones conjuntas EE. UU.–Nigeria contra ISIS en Borno (eliminación de Abu-Bilal al-Minuki, segundo mando global de ISIS).",
        "Guinea: la coalición de Doumbouya gana la mayoría legislativa (≥100 de 147 escaños), consolidando el control institucional.",
        "Senegal: Sonko suaviza su postura sobre la reestructuración de deuda (15/06); deuda ~119 % del PIB y programa del FMI suspendido.",
        "Ghana: acuerdo técnico con el FMI (6.ª revisión) y crecimiento del 6,4 % en el 1T de 2026.",
        "Gabón: programa adicional de US$150M con el Banco Mundial (total US$600M) y auditoría de deuda pública.",
        "Nigeria: presión de ISWAP/Boko Haram en Borno–Lago Chad y devaluación del naira que reduce el poder adquisitivo."
      ],
      alerts: [
        "Nigeria: diversificar los métodos de pago y considerar cobros en moneda local ante la devaluación del naira.",
        "Ghana: seguir las restricciones sobre divisas fuertes y la depreciación del cedi por su impacto en los pagos.",
        "Camerún: concentrar los esfuerzos en zonas estables ante el doble frente de seguridad (anglófono + Boko Haram) y los retrasos CEMAC a las divisas.",
        "Guinea: evitar eventos visibles y campañas masivas ante la consolidación de poder y las restricciones de facto."
      ],
      opportunities: [
        "Nigeria: capitalizar la demanda exponencial de credenciales extranjeras entre los jóvenes profesionales.",
        "Senegal: alinear la oferta con la cooperación europea y el crecimiento del ecosistema digital de Dakar.",
        "Benín: aprovechar la expansión de la fibra óptica y las directrices de bilingüismo e internacionalización académica.",
        "Costa de Marfil: apoyarse en el Plan de Desarrollo Digital y la adopción del dinero móvil para los pagos."
      ],
      risks: [
        "Seguridad estructural en la franja Sahel–Golfo de Guinea (JNIM, ISWAP/Boko Haram) sobre operaciones y reputación.",
        "Restricciones cambiarias: Nigeria (naira), Ghana (cedi) y zona CEMAC (Camerún, Gabón) sobre los pagos de matrículas.",
        "Senegal: la crisis de deuda (~119 % del PIB) y la suspensión del programa del FMI mantienen la incertidumbre macro.",
        "Guinea / Gabón: el control político y digital (riesgo de cortes de redes sociales) limita las campañas visibles."
      ]
    }
  },

  recommendations: [
    {
      rank: 1,
      title: "Diversificar métodos de pago y cobros en moneda local ante la presión cambiaria",
      note: "Convendría diversificar los métodos de pago e incorporar cobros en moneda local en Nigeria, Ghana, Colombia y Ecuador, donde la devaluación, las restricciones a divisas y los nuevos controles encarecen y retrasan las matrículas internacionales."
    },
    {
      rank: 2,
      title: "Moderar la exposición publicitaria durante los ciclos electorales de Colombia y Perú",
      note: "Sería interesante moderar la inversión publicitaria en Colombia (polarización y segunda vuelta) y en Perú (runoff del 07/06), reforzando el soporte remoto y los mensajes centrados en estabilidad y empleabilidad."
    },
    {
      rank: 3,
      title: "Capitalizar la demanda de formación tecnológica alineándose con las agendas digitales",
      note: "Podría representar una oportunidad capitalizar la demanda corporativa y juvenil de formación tecnológica (datos, ciberseguridad, IA y credenciales europeas) en Costa Rica, Nigeria y Dakar, alineando la oferta con las agendas digitales y de empleabilidad."
    }
  ]
});
