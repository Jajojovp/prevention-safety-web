import SimuladorISOGenerico from "@/components/tools/SimuladorISOGenerico";

const PREGUNTAS = [
  "La organización ha determinado el contexto externo e interno relevante para su sistema de gestión ambiental.",
  "Existe una política ambiental documentada, comunicada y disponible para las partes interesadas.",
  "Se identifican y evalúan los aspectos ambientales significativos de las actividades, productos y servicios.",
  "Existe un procedimiento para identificar requisitos legales y otros requisitos ambientales aplicables.",
  "Se han definido objetivos ambientales medibles y coherentes con la política ambiental.",
  "Existen planes de acción para alcanzar los objetivos ambientales definidos.",
  "El personal relevante ha recibido capacitación en conciencia ambiental y sus responsabilidades.",
  "Existen controles operacionales documentados para los aspectos ambientales significativos.",
  "Se cuenta con un procedimiento de preparación y respuesta ante emergencias ambientales.",
  "Se realiza seguimiento y medición periódica del desempeño ambiental (indicadores).",
  "Se han realizado auditorías internas del sistema de gestión ambiental en el último año.",
  "La alta dirección realiza revisiones periódicas del sistema de gestión ambiental.",
  "Existen registros de no conformidades ambientales con acciones correctivas asociadas.",
  "Se gestiona adecuadamente el registro y disposición final de residuos generados.",
  "Existe evidencia de mejora continua del desempeño ambiental a lo largo del tiempo.",
  "Se han identificado las partes interesadas relevantes y sus expectativas ambientales.",
  "Los proveedores y contratistas relevantes están informados de los requisitos ambientales aplicables.",
  "Existe un procedimiento de comunicación interna y externa en materia ambiental.",
  "Se controla el consumo de recursos naturales (agua, energía) como parte de la gestión ambiental.",
  "La documentación del sistema de gestión ambiental está actualizada y controlada.",
];

export default function SimuladorISO14001() {
  return <SimuladorISOGenerico preguntas={PREGUNTAS} />;
}
