import SimuladorISOGenerico from "@/components/tools/SimuladorISOGenerico";

const PREGUNTAS = [
  "Existe una política de seguridad de la información aprobada por la dirección y comunicada.",
  "Se ha realizado una evaluación de riesgos de seguridad de la información en el último año.",
  "Existe un inventario actualizado de activos de información críticos.",
  "Se han definido roles y responsabilidades claras en materia de seguridad de la información.",
  "El personal recibe capacitación periódica en seguridad de la información y buenas prácticas.",
  "Existen controles de acceso lógico (gestión de usuarios, contraseñas, privilegios) documentados.",
  "Existen controles de acceso físico a instalaciones y equipos críticos.",
  "Se realizan copias de respaldo (backup) periódicas y se prueba su restauración.",
  "Existe un procedimiento de gestión de incidentes de seguridad de la información.",
  "Se gestionan adecuadamente las vulnerabilidades técnicas (parches, actualizaciones).",
  "Existen controles criptográficos definidos para la protección de información sensible.",
  "Se controla la seguridad en las relaciones con proveedores y terceros.",
  "Existe un plan de continuidad de negocio que contempla la seguridad de la información.",
  "Se han realizado auditorías internas del SGSI en el último año.",
  "La alta dirección realiza revisiones periódicas del sistema de gestión de seguridad de la información.",
  "Existen registros de no conformidades de seguridad con acciones correctivas asociadas.",
  "Se gestiona adecuadamente el ciclo de vida seguro del desarrollo de software (si aplica).",
  "Existen controles para dispositivos móviles y trabajo remoto.",
  "Se clasifica la información según su nivel de confidencialidad.",
  "Existe evidencia de mejora continua del sistema de gestión de seguridad de la información.",
];

export default function SimuladorISO27001() {
  return <SimuladorISOGenerico preguntas={PREGUNTAS} />;
}
