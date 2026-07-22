import ComparadorMutualidades from "@/components/tools/ComparadorMutualidades";
import ComparadorOtec from "@/components/tools/ComparadorOtec";
import SimuladorISO45001 from "@/components/tools/SimuladorISO45001";
import VerificadorDS44 from "@/components/tools/VerificadorDS44";
import BolsaLaboralSst from "@/components/tools/BolsaLaboralSst";
import BolsaLicitacionesSst from "@/components/tools/BolsaLicitacionesSst";
import SimuladorISO14001 from "@/components/tools/SimuladorISO14001";
import SimuladorISO9001 from "@/components/tools/SimuladorISO9001";
import SimuladorISO27001 from "@/components/tools/SimuladorISO27001";
import ParetoDefectos from "@/components/tools/ParetoDefectos";
import ComparadorSoftwareSst from "@/components/tools/ComparadorSoftwareSst";
import ChecklistPlanEmergencia from "@/components/tools/ChecklistPlanEmergencia";
import MatrizCompetenciasSst from "@/components/tools/MatrizCompetenciasSst";
import WidgetCalculadoraTrir from "@/components/tools/WidgetCalculadoraTrir";
import ComparadorMutualidadesV2 from "@/components/tools/ComparadorMutualidadesV2";

// Cada herramienta cuyo objeto en lib/tools.js tenga `component: "Nombre"`
// se renderiza usando el componente registrado aquí, en lugar del ToolRunner
// genérico. Esto se usa para herramientas con interacción propia: checklists
// dinámicos, directorios filtrables, sliders, gráficos, etc.
export const CUSTOM_TOOL_COMPONENTS = {
  ComparadorMutualidades,
  ComparadorOtec,
  SimuladorISO45001,
  VerificadorDS44,
  BolsaLaboralSst,
  BolsaLicitacionesSst,
  SimuladorISO14001,
  SimuladorISO9001,
  SimuladorISO27001,
  ParetoDefectos,
  ComparadorSoftwareSst,
  ChecklistPlanEmergencia,
  MatrizCompetenciasSst,
  WidgetCalculadoraTrir,
  ComparadorMutualidadesV2,
};
