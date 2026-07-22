// ============================================================================
// Motor de reglas para los generadores "IA" del ecosistema Prevention & Safety.
// No es un modelo de lenguaje: es un motor basado en palabras clave y reglas
// normativas que analiza el texto libre ingresado por el usuario y arma un
// documento estructurado real, en vez de devolver un texto de ejemplo fijo.
// Pensado para dar una primera versión útil y editable, no para reemplazar
// el criterio de un prevencionista.
// ============================================================================

// Cada regla: si el texto contiene alguna de las `match`, se agrega el peligro
// con su control sugerido. Case-insensitive, sin acentos.
const REGLAS_PELIGRO = [
  {
    match: ["altura", "andamio", "techo", "escalera", "cubierta"],
    peligro: "Caída de altura",
    control: "Uso de arnés con doble cola de vida anclado a punto certificado; línea de vida horizontal si aplica; inspección previa del andamio.",
  },
  {
    match: ["electric", "tablero", "cable", "energiz"],
    peligro: "Contacto con energía eléctrica",
    control: "Bloqueo y etiquetado (LOTO) antes de intervenir; verificación de ausencia de tensión; uso de EPP dieléctrico.",
  },
  {
    match: ["confinad", "estanque", "silo", "poza", "camara"],
    peligro: "Atmósfera peligrosa en espacio confinado",
    control: "Permiso de trabajo en espacio confinado, medición de gases previa y continua, vigía permanente, plan de rescate.",
  },
  {
    match: ["quimic", "solvente", "acido", "sustancia", "gas t\u00f3xico", "toxico"],
    peligro: "Exposición a sustancias químicas",
    control: "Hoja de datos de seguridad (HDS) disponible en el lugar; EPP específico (guantes, respirador); ventilación adecuada.",
  },
  {
    match: ["grua", "izaje", "carga suspendida", "polipasto", "montacarga", "gr\u00faa"],
    peligro: "Caída de carga suspendida / golpeado por carga",
    control: "Delimitación de zona de izaje, rigger/señalero certificado, inspección de eslingas y accesorios antes de operar.",
  },
  {
    match: ["corte", "esmeril", "soldadura", "sierra", "amoladora"],
    peligro: "Corte, proyección de partículas o quemadura",
    control: "Protección facial y ocular certificada, guantes anticorte, permiso de trabajo en caliente si aplica, extintor cercano.",
  },
  {
    match: ["vehiculo", "camion", "transporte", "conduc", "veh\u00edculo"],
    peligro: "Atropello o colisión vehicular",
    control: "Check-list pre-uso del vehículo, respeto de rutas y velocidades máximas del sitio, chaleco reflectante para personal en tránsito.",
  },
  {
    match: ["manual", "levantar", "carga pesada", "manipulacion"],
    peligro: "Sobreesfuerzo por manejo manual de carga",
    control: "Evaluación ergonómica (método NIOSH o similar), ayudas mecánicas cuando sea posible, capacitación en técnica de levantamiento.",
  },
  {
    match: ["ruido", "compresor", "martillo", "perforacion"],
    peligro: "Exposición a ruido excesivo",
    control: "Protección auditiva certificada según nivel de exposición, señalización de zona de alto ruido, rotación de personal si aplica.",
  },
  {
    match: ["altura de caida", "excavacion", "zanja", "movimiento de tierra"],
    peligro: "Derrumbe o caída en excavación",
    control: "Entibación o talud según tipo de suelo, inspección diaria de la excavación, prohibido el acopio de material en el borde.",
  },
];

const CONTROL_GENERICO = {
  peligro: "Golpes, cortes o caídas al mismo nivel durante la tarea",
  control: "Orden y aseo del área de trabajo, señalización de la zona, uso de EPP básico (casco, zapato de seguridad, lentes).",
};

function normalizar(texto) {
  return (texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function detectarPeligros(textoLibre) {
  const texto = normalizar(textoLibre);
  const encontrados = REGLAS_PELIGRO.filter((r) => r.match.some((m) => texto.includes(normalizar(m))));
  return encontrados.length > 0 ? encontrados : [CONTROL_GENERICO];
}

// Palabras que sugieren gravedad alta, usadas por el investigador de accidentes
// y el auditor ISO para priorizar recomendaciones.
const SEÑALES_GRAVEDAD_ALTA = ["fatal", "muerte", "amputa", "fractura", "grave", "hospitaliza", "perdida de conciencia"];

export function estimarGravedad(textoLibre) {
  const texto = normalizar(textoLibre);
  return SEÑALES_GRAVEDAD_ALTA.some((s) => texto.includes(normalizar(s))) ? "alta" : "a evaluar por el equipo médico y el comité paritario";
}
