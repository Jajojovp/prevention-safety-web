import SimuladorISOGenerico from "@/components/tools/SimuladorISOGenerico";

const PREGUNTAS = [
  "El plan identifica los tipos de emergencia posibles (incendio, sismo, derrame, fuga, etc.).",
  "Existen vías de evacuación señalizadas y despejadas en todo momento.",
  "Existen puntos de encuentro definidos y conocidos por todo el personal.",
  "Se ha constituido una brigada de emergencia con roles asignados.",
  "La brigada de emergencia ha recibido capacitación práctica (no solo teórica).",
  "Se realizan simulacros de evacuación al menos una vez al año.",
  "Existe un procedimiento de aviso y alarma ante una emergencia.",
  "Se cuenta con extintores vigentes, señalizados y de fácil acceso.",
  "Existe un procedimiento específico para personas con movilidad reducida.",
  "El plan considera un punto de reunión seguro fuera de la zona de riesgo.",
  "Existen números de emergencia visibles (bomberos, ambulancia, carabineros).",
  "Se ha coordinado el plan con organismos externos de emergencia (bomberos, municipalidad).",
  "El plan se revisa y actualiza al menos una vez al año.",
  "Existe registro de los simulacros realizados con observaciones y mejoras.",
  "El plan está disponible y accesible para todo el personal (no solo para la jefatura).",
];

export default function ChecklistPlanEmergencia() {
  return <SimuladorISOGenerico preguntas={PREGUNTAS} />;
}
