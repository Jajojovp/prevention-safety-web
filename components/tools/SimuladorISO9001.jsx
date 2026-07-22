import SimuladorISOGenerico from "@/components/tools/SimuladorISOGenerico";

const PREGUNTAS = [
  "La organización ha determinado el contexto externo e interno relevante para su sistema de gestión de calidad.",
  "Existe una política de calidad documentada, comunicada y disponible para las partes interesadas.",
  "Se han definido los procesos del sistema de gestión de calidad y sus interacciones.",
  "Existen objetivos de calidad medibles, coherentes con la política de calidad.",
  "La alta dirección demuestra liderazgo y compromiso visible con el sistema de gestión de calidad.",
  "Se gestionan adecuadamente los riesgos y oportunidades identificados para el sistema.",
  "El personal relevante cuenta con las competencias necesarias para sus funciones (evidenciadas).",
  "Existe control de la información documentada (versiones, aprobación, disponibilidad).",
  "Se controla adecuadamente el diseño y desarrollo de productos o servicios (si aplica).",
  "Existe un proceso de evaluación y selección de proveedores externos.",
  "Se realiza control de producción y prestación del servicio bajo condiciones controladas.",
  "Existe trazabilidad de productos o servicios cuando es requerida.",
  "Se gestionan adecuadamente las salidas no conformes (productos o servicios defectuosos).",
  "Se realiza seguimiento de la satisfacción del cliente de forma sistemática.",
  "Se han realizado auditorías internas del sistema de gestión de calidad en el último año.",
  "La alta dirección realiza revisiones periódicas del sistema de gestión de calidad.",
  "Existen registros de no conformidades con acciones correctivas y análisis de causa raíz.",
  "Existe evidencia de mejora continua del sistema de gestión de calidad.",
  "Se gestionan adecuadamente los equipos de medición y su calibración (si aplica).",
  "Los procesos externalizados están controlados dentro del sistema de gestión de calidad.",
];

export default function SimuladorISO9001() {
  return <SimuladorISOGenerico preguntas={PREGUNTAS} />;
}
