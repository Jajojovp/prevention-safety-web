// ============================================================================
// CATÁLOGO CENTRAL DE CONOCIMIENTO — Prevention & Safety
// Cada objeto es un artículo independiente: página propia, SEO propio.
// Alimenta /conocimiento (home editorial) y /conocimiento/articulos/[slug].
// El campo `body` es un array de bloques { type, text|items } que la
// plantilla renderiza como HTML semántico (ver ArticleBody.jsx).
// ============================================================================

export const KNOWLEDGE_CATEGORIES = [
  {
    slug: "sst",
    name: "Seguridad y Salud Ocupacional",
    short: "SST",
    description: "Prevención de riesgos, Ley 16.744, DS 44 y gestión de incidentes.",
  },
  {
    slug: "iso",
    name: "Sistemas de Gestión ISO",
    short: "ISO",
    description: "ISO 45001, 14001, 9001 y 27001: implementación, auditoría y certificación.",
  },
  {
    slug: "personas",
    name: "Personas y Cultura Preventiva",
    short: "Personas",
    description: "Riesgo psicosocial, ausentismo, comité paritario y clima organizacional.",
  },
  {
    slug: "ambiental",
    name: "Medio Ambiente y ESG",
    short: "Ambiental",
    description: "Huella de carbono, gestión de residuos e indicadores ESG.",
  },
  {
    slug: "tecnologia",
    name: "Tecnología e IA aplicada",
    short: "Tecnología",
    description: "Automatización, IA predictiva y digitalización de la gestión SST.",
  },
];

export const ARTICLES = [
  // ------------------------------------------------------------------
  // BLOQUE SST / NORMATIVA (5 artículos)
  // ------------------------------------------------------------------
  {
    slug: "como-calcular-tasa-accidentabilidad",
    title: "Cómo calcular la tasa de accidentabilidad en una empresa",
    dek: "La fórmula exacta, un ejemplo paso a paso y los errores más comunes al reportarla en Chile.",
    category: "sst",
    date: "2026-07-01",
    readMinutes: 6,
    keywords: ["tasa de accidentabilidad", "cómo calcular la tasa de accidentabilidad", "índice de accidentabilidad Chile"],
    relatedTool: "calculadora-accidentabilidad",
    body: [
      { type: "p", text: "La tasa de accidentabilidad es el indicador más citado —y más mal calculado— en los reportes mensuales de prevención. Mide qué porcentaje de la dotación promedio sufrió al menos un accidente con tiempo perdido en un período determinado." },
      { type: "h2", text: "La fórmula" },
      { type: "formula", text: "Tasa de accidentabilidad = (N° de accidentes con tiempo perdido / N° promedio de trabajadores) × 100" },
      { type: "p", text: "El resultado se expresa como un porcentaje. Una tasa de 5% significa que, de cada 100 trabajadores promedio en el período, 5 sufrieron un accidente con baja laboral." },
      { type: "h2", text: "Ejemplo paso a paso" },
      { type: "p", text: "Una empresa con una dotación promedio mensual de 240 trabajadores registró 6 accidentes con tiempo perdido durante julio. El cálculo es: (6 / 240) × 100 = 2,5%." },
      { type: "h2", text: "Errores comunes al reportarla" },
      { type: "list", items: [
        "Mezclar accidentes con y sin tiempo perdido en el numerador, lo que infla el indicador.",
        "Usar la dotación al cierre del mes en lugar del promedio del período.",
        "Confundirla con el índice de frecuencia, que se basa en horas hombre trabajadas, no en dotación.",
        "No segmentar por planta o turno cuando la empresa tiene múltiples centros de trabajo.",
      ] },
      { type: "h2", text: "Por qué importa además de reportarla" },
      { type: "p", text: "Las mutualidades usan la accidentabilidad efectiva, junto con la gravedad de los accidentes, para determinar la tasa de cotización adicional de cada empresa bajo la Ley 16.744. Un valor sostenidamente alto no solo es un problema de gestión: tiene un costo financiero directo." },
    ],
  },
  {
    slug: "diferencia-trir-ltifr",
    title: "TRIR y LTIFR: cuál es la diferencia y cuándo usar cada uno",
    dek: "Dos indicadores internacionales que miden cosas distintas y que las empresas suelen confundir en sus reportes a casa matriz.",
    category: "sst",
    date: "2026-07-03",
    readMinutes: 7,
    keywords: ["diferencia entre TRIR y LTIFR", "qué es LTIFR", "fórmula TRIR ejemplo"],
    relatedTool: "calculadora-trir",
    body: [
      { type: "p", text: "TRIR y LTIFR son primos, no gemelos. Ambos usan horas hombre trabajadas como denominador, pero cuentan cosas distintas en el numerador — y eso cambia completamente lo que cada uno le dice a la gerencia." },
      { type: "h2", text: "TRIR (Total Recordable Incident Rate)" },
      { type: "p", text: "Cuenta todos los incidentes registrables: los que requirieron tratamiento médico más allá de primeros auxilios, aunque el trabajador no haya perdido días de trabajo." },
      { type: "formula", text: "TRIR = (N° de incidentes registrables × 200.000) / Horas hombre trabajadas" },
      { type: "p", text: "El factor 200.000 representa las horas trabajadas por 100 personas en un año estándar (40 horas/semana, 50 semanas), lo que permite comparar empresas de distinto tamaño." },
      { type: "h2", text: "LTIFR (Lost Time Injury Frequency Rate)" },
      { type: "p", text: "Solo cuenta los accidentes que generaron al menos un día de ausencia laboral posterior al día del accidente." },
      { type: "formula", text: "LTIFR = (N° de accidentes con tiempo perdido × 1.000.000) / Horas hombre trabajadas" },
      { type: "p", text: "Aquí el factor suele ser 1.000.000, siguiendo el estándar usado por minería y petróleo a nivel internacional." },
      { type: "h2", text: "¿Cuál usar?" },
      { type: "list", items: [
        "TRIR da una foto más amplia: incluye casi-accidentes con atención médica que no llegaron a generar ausentismo.",
        "LTIFR es más estricto y comparable internacionalmente en industrias de alto riesgo (minería, construcción, oil & gas).",
        "Si reportas a una casa matriz extranjera, revisa cuál de los dos exige su estándar corporativo antes de fijar tu formato de reporte.",
      ] },
    ],
  },
  {
    slug: "que-cambio-ds44-2025",
    title: "Qué cambió con el DS 44 desde febrero de 2025",
    dek: "El nuevo reglamento sobre gestión preventiva en Chile, explicado sin el lenguaje legal.",
    category: "sst",
    date: "2026-07-05",
    readMinutes: 8,
    keywords: ["DS 44 2025", "requisitos DS 44", "reglamento gestión preventiva Chile"],
    relatedTool: "verificador-obligaciones-ds44",
    body: [
      { type: "p", text: "El Decreto Supremo N° 44 del Ministerio del Trabajo y Previsión Social, vigente desde febrero de 2025, reordenó las obligaciones preventivas que antes estaban dispersas en distintos reglamentos, entre ellos el antiguo DS 40." },
      { type: "h2", text: "Qué exige según el tamaño de la empresa" },
      { type: "list", items: [
        "Todas las empresas: un encargado de prevención capacitado, sin importar la dotación.",
        "Entre 10 y 25 trabajadores sin comité paritario: un delegado de seguridad y salud en el trabajo, elegido por los propios trabajadores.",
        "Más de 25 trabajadores: comité paritario de higiene y seguridad (CPHS), con representantes de la empresa y de los trabajadores.",
        "Más de 100 trabajadores: departamento de prevención de riesgos, a cargo de un experto en prevención con la categoría que corresponda al tamaño y riesgo de la empresa.",
      ] },
      { type: "h2", text: "El curso base obligatorio" },
      { type: "p", text: "El DS 44 exige que todo trabajador reciba un curso base de inducción en seguridad y salud en el trabajo, con un mínimo de horas definido reglamentariamente, independiente del tamaño de la empresa o del cargo." },
      { type: "h2", text: "Qué revisar primero si aún no te has adaptado" },
      { type: "p", text: "Antes de rehacer toda tu documentación, verifica en qué tramo de dotación cae tu empresa: eso determina qué estructura preventiva es obligatoria y cuál todavía no aplica. Muchas PyMEs invierten en un departamento de prevención completo cuando legalmente solo necesitan un delegado." },
    ],
  },
  {
    slug: "modelo-heinrich-4-1-costo-accidentes",
    title: "Qué es el modelo Heinrich 4:1 y cómo justifica la inversión en prevención",
    dek: "Por qué el costo real de un accidente laboral suele ser cuatro veces mayor de lo que aparece en la liquidación de la mutualidad.",
    category: "sst",
    date: "2026-07-07",
    readMinutes: 6,
    keywords: ["modelo Heinrich 4:1", "costo de accidentes laborales", "costos ocultos accidente de trabajo"],
    relatedTool: "calculadora-costo-accidentes",
    body: [
      { type: "p", text: "Herbert William Heinrich propuso en los años 30 que, por cada peso de costo directo de un accidente (atención médica, indemnizaciones, subsidios), existen aproximadamente cuatro pesos de costos indirectos que casi nunca se contabilizan." },
      { type: "h2", text: "Costos directos vs. indirectos" },
      { type: "list", items: [
        "Directos: atención médica, subsidios pagados por la mutualidad, indemnizaciones, primas adicionales.",
        "Indirectos: tiempo perdido de otros trabajadores que asisten al accidentado, investigación del accidente, daño a equipos, tiempo de reposición del puesto, capacitación de reemplazo, pérdida de productividad de todo el equipo, posible daño reputacional frente a clientes.",
      ] },
      { type: "h2", text: "Por qué esto importa para pedir presupuesto" },
      { type: "p", text: "Cuando un prevencionista presenta el costo de un accidente solo con la cifra que entregó la mutualidad, subestima el argumento frente a gerencia. Multiplicar por cuatro el costo directo da una cifra mucho más realista del impacto total — y es exactamente el modelo que usan calculadoras de ROI de prevención y de costo-beneficio de EPP." },
      { type: "h2", text: "Una cifra referencial, no una ley física" },
      { type: "p", text: "La proporción 4:1 es un promedio histórico de la industria de Heinrich, no una constante universal. Sirve como argumento de orden de magnitud, no como cifra exacta para un caso judicial o una auditoría financiera." },
    ],
  },
  {
    slug: "como-hacer-ast-paso-a-paso",
    title: "Cómo hacer un Análisis de Seguridad en el Trabajo (AST) paso a paso",
    dek: "La estructura mínima que debe tener un AST antes de autorizar una tarea de riesgo.",
    category: "sst",
    date: "2026-07-09",
    readMinutes: 7,
    keywords: ["cómo hacer un AST paso a paso", "análisis de seguridad en el trabajo", "AST plantilla"],
    relatedTool: "generador-ast",
    body: [
      { type: "p", text: "Un AST (también llamado JSA, Job Safety Analysis) descompone una tarea en pasos secuenciales para identificar en qué momento exacto puede ocurrir un incidente y qué control aplica antes de empezar." },
      { type: "h2", text: "Los cuatro bloques de un AST completo" },
      { type: "list", items: [
        "Descripción de la tarea: qué se va a hacer, dónde y quién la ejecuta.",
        "Secuencia de pasos: cada paso de la tarea en orden, sin saltarse ninguno, aunque parezca obvio.",
        "Peligros por paso: qué puede salir mal en ese paso específico (no en la tarea completa).",
        "Controles por peligro: qué medida elimina o reduce ese riesgo puntual — jerarquía de controles primero, EPP al final.",
      ] },
      { type: "h2", text: "Error frecuente: peligros genéricos" },
      { type: "p", text: "Un AST que dice \"riesgo de caída\" para toda la tarea no sirve de mucho. Un AST útil dice en qué paso específico existe riesgo de caída (por ejemplo, al subir al andamio en el paso 3) y qué control aplica ahí (anclaje de arnés antes de soltar las manos)." },
      { type: "h2", text: "Cuándo actualizarlo" },
      { type: "p", text: "El AST no es un documento de una sola vez: debe revisarse cada vez que cambian las herramientas, el entorno de trabajo o después de un incidente relacionado con esa tarea." },
    ],
  },

  // ------------------------------------------------------------------
  // BLOQUE ISO / GESTIÓN (2 artículos, dentro del cupo de 10)
  // ------------------------------------------------------------------
  {
    slug: "como-certificar-iso-45001-chile",
    title: "Cómo se certifica una empresa en ISO 45001 en Chile",
    dek: "Las etapas reales del proceso de certificación, desde la brecha inicial hasta la auditoría de la entidad certificadora.",
    category: "iso",
    date: "2026-07-11",
    readMinutes: 8,
    keywords: ["cómo implementar ISO 45001 paso a paso", "certificación ISO 45001 Chile", "auditoría de certificación"],
    relatedTool: "simulador-auditoria-iso45001",
    body: [
      { type: "p", text: "ISO 45001 certifica el sistema de gestión de seguridad y salud en el trabajo (SGSST), no un producto. El proceso completo suele tomar entre 6 y 12 meses en una PyME, dependiendo de qué tan formalizada esté la gestión previa." },
      { type: "h2", text: "Las etapas del proceso" },
      { type: "list", items: [
        "Diagnóstico de brecha: comparar la gestión actual contra las 10 cláusulas de la norma (contexto, liderazgo, planificación, apoyo, operación, evaluación, mejora).",
        "Implementación: cerrar las brechas detectadas — política SST, matriz IPER, objetivos medibles, procedimientos documentados.",
        "Auditoría interna: una revisión propia (o de un consultor) antes de invitar a la certificadora.",
        "Auditoría de certificación Etapa 1: la certificadora revisa que la documentación exista y esté completa.",
        "Auditoría de certificación Etapa 2: la certificadora verifica en terreno que lo documentado efectivamente se cumple.",
        "Mantención: auditorías de seguimiento anuales y recertificación cada tres años.",
      ] },
      { type: "h2", text: "El error más común" },
      { type: "p", text: "Preparar solo la documentación y no la evidencia de que se aplica en terreno. La Etapa 2 de la auditoría entrevista trabajadores y revisa registros reales — un procedimiento bien escrito que nadie sigue en la práctica no pasa esa etapa." },
    ],
  },
  {
    slug: "diferencia-incidente-accidente-laboral",
    title: "Cuál es la diferencia entre incidente y accidente laboral",
    dek: "Una distinción que cambia cómo se investiga, se reporta y se clasifica un evento en el sistema de gestión.",
    category: "iso",
    date: "2026-07-13",
    readMinutes: 5,
    keywords: ["diferencia entre incidente y accidente laboral", "qué es un incidente laboral", "clasificación de eventos SST"],
    relatedTool: "investigador-accidentes-ia",
    body: [
      { type: "p", text: "En gestión SST, la diferencia no es de gravedad sino de resultado: un incidente es un evento no planificado que tuvo el potencial de causar daño, mientras que un accidente es un incidente que efectivamente causó daño a una persona." },
      { type: "h2", text: "Por qué la distinción importa" },
      { type: "p", text: "Un sistema de gestión maduro investiga tanto los accidentes como los incidentes (casi-accidentes, near miss) porque ambos revelan las mismas fallas de control — solo que en el incidente nadie salió herido esta vez." },
      { type: "h2", text: "Ejemplo práctico" },
      { type: "p", text: "Si un andamio mal anclado se mueve pero el trabajador logra sostenerse sin caer, es un incidente. Si el mismo andamio falla y el trabajador cae, es un accidente. La causa raíz —el anclaje mal ejecutado— es idéntica en ambos casos." },
      { type: "h2", text: "El problema de solo reportar accidentes" },
      { type: "p", text: "Las empresas que solo investigan cuando ya hay una persona lesionada están, en la práctica, esperando a que el sistema falle del todo para actuar. Los indicadores adelantados (leading indicators) como el reporte de incidentes suelen anticipar accidentes graves con semanas o meses de anticipación." },
    ],
  },

  // ------------------------------------------------------------------
  // BLOQUE PERSONAS Y CULTURA (1 artículo)
  // ------------------------------------------------------------------
  {
    slug: "que-es-riesgo-psicosocial-protocolo-suseso-istas21",
    title: "Qué es un riesgo psicosocial y cómo se mide (protocolo SUSESO/ISTAS21)",
    dek: "El instrumento oficial chileno para evaluar riesgo psicosocial en el trabajo, explicado sin tecnicismos.",
    category: "personas",
    date: "2026-07-14",
    readMinutes: 7,
    keywords: ["riesgo psicosocial", "protocolo SUSESO ISTAS21", "cómo prevenir riesgos psicosociales en la empresa"],
    relatedTool: "calculadora-ausentismo",
    body: [
      { type: "p", text: "El riesgo psicosocial laboral se refiere a condiciones del trabajo —no rasgos de personalidad— que pueden afectar la salud física o mental de los trabajadores: exigencias psicológicas excesivas, falta de control sobre el propio trabajo, apoyo social insuficiente, o inseguridad laboral, entre otras." },
      { type: "h2", text: "El protocolo SUSESO/ISTAS21" },
      { type: "p", text: "Es el instrumento oficial en Chile para medir estas dimensiones mediante un cuestionario aplicado a los trabajadores. Clasifica los resultados por dimensión en niveles de riesgo bajo, medio o alto, y es obligatorio aplicarlo periódicamente según el tamaño de la empresa." },
      { type: "h2", text: "Las dimensiones que mide" },
      { type: "list", items: [
        "Exigencias psicológicas: carga de trabajo, ritmo, exigencias emocionales.",
        "Trabajo activo y desarrollo de habilidades: cuánto control tiene el trabajador sobre su propia tarea.",
        "Apoyo social y calidad de liderazgo: relación con jefaturas y compañeros.",
        "Compensaciones: reconocimiento, estabilidad laboral, trato justo.",
        "Doble presencia: la carga combinada del trabajo remunerado y el trabajo doméstico/familiar.",
      ] },
      { type: "h2", text: "Qué hacer después de aplicar el protocolo" },
      { type: "p", text: "Medir sin intervenir no cumple el objetivo del protocolo. Los niveles de riesgo alto detectados exigen un plan de intervención por dimensión, no solo quedar registrados en un informe archivado." },
    ],
  },

  // ------------------------------------------------------------------
  // BLOQUE AMBIENTAL (1 artículo)
  // ------------------------------------------------------------------
  {
    slug: "como-calcular-huella-de-carbono-empresa",
    title: "Cómo calcular la huella de carbono de una empresa (Scope 1, 2 y 3)",
    dek: "La diferencia entre los tres alcances del GHG Protocol y por dónde empezar si nunca has medido emisiones.",
    category: "ambiental",
    date: "2026-07-15",
    readMinutes: 8,
    keywords: ["huella de carbono empresa", "Scope 1 2 3", "GHG Protocol Chile"],
    relatedTool: "calculadora-huella-carbono",
    body: [
      { type: "p", text: "El GHG Protocol es el estándar internacional más usado para medir emisiones de gases de efecto invernadero de una organización. Divide las emisiones en tres alcances (scopes) según qué tan directo es el control de la empresa sobre la fuente." },
      { type: "h2", text: "Los tres alcances" },
      { type: "list", items: [
        "Scope 1 — Emisiones directas: combustión de la flota propia, calderas, procesos industriales que queman combustible directamente.",
        "Scope 2 — Emisiones indirectas por energía comprada: electricidad y calor que la empresa compra a un tercero.",
        "Scope 3 — Todas las demás emisiones indirectas de la cadena de valor: proveedores, transporte de terceros, viajes de negocio, disposición final de residuos.",
      ] },
      { type: "h2", text: "Por dónde empezar" },
      { type: "p", text: "La mayoría de las empresas comienza midiendo Scope 1 y 2, que son más fáciles de calcular con datos internos (litros de combustible, kWh facturados) multiplicados por factores de emisión estandarizados. Scope 3 es más complejo porque depende de datos de terceros, pero suele representar la mayor parte de la huella total en empresas de servicios." },
      { type: "h2", text: "Factores de emisión de referencia" },
      { type: "p", text: "Para combustibles de transporte, el GHG Protocol usa referencias como 2,68 kg CO₂ por litro de diésel y 2,24 kg CO₂ por litro de gasolina — la base que usan las calculadoras de huella de transporte para dar una primera estimación sin necesidad de un inventario completo." },
    ],
  },

  // ------------------------------------------------------------------
  // BLOQUE TECNOLOGÍA / IA (1 artículo)
  // ------------------------------------------------------------------
  {
    slug: "rol-ia-prevencion-predictiva-accidentes",
    title: "Qué rol cumple la IA en la prevención predictiva de accidentes",
    dek: "Más allá del chatbot: cómo un sistema puede anticipar un incidente antes de que ocurra, y qué datos necesita para lograrlo.",
    category: "tecnologia",
    date: "2026-07-16",
    readMinutes: 7,
    keywords: ["IA predictiva de accidentes", "prevención predictiva SST", "inteligencia artificial seguridad laboral"],
    relatedTool: "auditor-iso-ia",
    body: [
      { type: "p", text: "La prevención predictiva no se trata de un chat que responde preguntas de normativa, sino de un sistema que cruza datos históricos —incidentes, casi-accidentes, ausentismo, rotación, condiciones ambientales— para identificar patrones que anteceden a un accidente." },
      { type: "h2", text: "Qué datos alimenta un modelo predictivo real" },
      { type: "list", items: [
        "Historial de incidentes y casi-accidentes, no solo accidentes con baja laboral.",
        "Indicadores de fatiga: horas extra, rotación de turnos, ausentismo previo del equipo.",
        "Condiciones ambientales del área: ruido, iluminación, temperatura, cuando están instrumentadas.",
        "Antigüedad y capacitación del personal asignado a la tarea.",
      ] },
      { type: "h2", text: "La diferencia entre indicador adelantado y modelo predictivo" },
      { type: "p", text: "Un indicador adelantado (leading indicator) como el número de inspecciones atrasadas es útil, pero sigue siendo descriptivo: dice qué está pasando ahora. Un modelo predictivo va un paso más allá y estima la probabilidad de que ocurra un incidente en una combinación específica de condiciones, antes de que suceda." },
      { type: "h2", text: "Los límites reales de la tecnología hoy" },
      { type: "p", text: "La IA predictiva es tan buena como los datos históricos disponibles. Una empresa que recién empieza a registrar incidentes de forma sistemática no tiene aún la base de datos necesaria para un modelo confiable — el primer paso siempre es mejorar el registro, no comprar un modelo predictivo." },
    ],
  },
];

export function getArticleBySlug(slug) {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getKnowledgeCategoryBySlug(slug) {
  return KNOWLEDGE_CATEGORIES.find((c) => c.slug === slug);
}

export function getArticlesByCategory(categorySlug) {
  return ARTICLES.filter((a) => a.category === categorySlug);
}
