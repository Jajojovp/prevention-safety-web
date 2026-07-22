// ============================================================================
// LÓGICA DE CÁLCULO POR HERRAMIENTA
// Separado de tools.js a propósito: tools.js se importa tanto en Server como
// en Client Components, y las funciones no son serializables al cruzar esa
// frontera. Este archivo solo se importa desde ToolRunner (Client Component).
// ============================================================================

import { detectarPeligros, estimarGravedad } from "@/lib/riskRules";

// ============================================================================
// Algunas herramientas (migradas de los Lotes HTML) requieren más de un
// resultado o un mensaje de alerta condicional. Para esos casos la función
// puede devolver un objeto { main, extra?: [{label, value}], alert?: {type, text} }
// en lugar de un string simple. ToolRunner distingue el tipo de retorno.
// ============================================================================

export const COMPUTE_MAP = {
  "calculadora-accidentabilidad": (v) =>
    ((Number(v.accidentes || 0) / Number(v.trabajadores || 1)) * 100).toFixed(2) + " %",

  "calculadora-trir": (v) =>
    ((Number(v.incidentes || 0) * 200000) / Number(v.horasHombre || 1)).toFixed(2),

  "calculadora-ltifr": (v) =>
    ((Number(v.lesiones || 0) * 1000000) / Number(v.horasHombre || 1)).toFixed(2),

  "calculadora-frecuencia": (v) =>
    ((Number(v.accidentes || 0) * 1000000) / Number(v.horasHombre || 1)).toFixed(2),

  "calculadora-gravedad": (v) =>
    ((Number(v.diasPerdidos || 0) * 1000000) / Number(v.horasHombre || 1)).toFixed(2),

  "calculadora-ausentismo": (v) =>
    ((Number(v.diasAusentes || 0) / Number(v.diasProgramados || 1)) * 100).toFixed(2) + " %",

  "calculadora-dotacion-brigadas": (v) =>
    Math.ceil((Number(v.trabajadores || 0) / 10) * Number(v.factorRiesgo || 1)) + " brigadistas",

  "calculadora-extintores": (v) =>
    Math.ceil(Number(v.superficie || 0) / Number(v.cobertura || 200)) + " extintores",

  "calculadora-carga-ocupacional": (v) =>
    Math.floor(Number(v.superficie || 0) / Number(v.factorOcupacion || 1)) + " personas",

  "calculadora-ruido": (v) => {
    const nivel = Number(v.nivelDb || 85);
    const horas = Number(v.horasExposicion || 8);
    const tiempoMax = 8 / Math.pow(2, (nivel - 85) / 3);
    const dosis = (horas / tiempoMax) * 100;
    return dosis.toFixed(1) + " % de la dosis diaria permitida";
  },

  "calculadora-iluminacion": (v) => {
    const pct = (Number(v.luxMedido || 0) / Number(v.luxRequerido || 1)) * 100;
    return pct.toFixed(0) + "% del nivel requerido" + (pct < 100 ? " — bajo el mínimo" : " — cumple");
  },

  "calculadora-epp": (v) =>
    "$" + (Number(v.trabajadores || 0) * Number(v.costoPorTrabajador || 0)).toLocaleString("es-CL") + " CLP/año",

  "calculadora-costo-accidentes": (v) =>
    "$" + (Number(v.costoDirecto || 0) * 5).toLocaleString("es-CL") + " CLP (costo total estimado)",

  "calculadora-roi-prevencion": (v) => {
    const roi = ((Number(v.ahorroEstimado || 0) - Number(v.inversion || 1)) / Number(v.inversion || 1)) * 100;
    return roi.toFixed(1) + " %";
  },

  "calculadora-multas-laborales": (v) => {
    const utm = Number(v.trabajadoresAfectados || 1) * Number(v.gravedad || 1) * 2;
    return `${utm} UTM aprox. (referencial, no reemplaza asesoría legal)`;
  },

  "conversor-unidades-sst": (v) => (Number(v.valor || 0) * Number(v.factor || 1)).toFixed(4),

  "checklist-inspeccion-epp": () => "Checklist listo para descargar",

  "checklist-orden-limpieza": () => "Checklist listo para descargar",

  "calculadora-huella-carbono": (v) =>
    ((Number(v.combustible || 0) * 2.68 + Number(v.electricidad || 0) * 0.4) / 1000).toFixed(2) + " ton CO₂e/mes",

  "calculadora-gestion-residuos": (v) =>
    ((Number(v.valorizados || 0) / Number(v.totalGenerado || 1)) * 100).toFixed(1) + " %",

  "investigador-accidentes-ia": (v) => {
    const hecho = (v.descripcionHecho || "").trim();
    const lesion = (v.tipoLesion || "").trim();
    if (!hecho) return { main: "—", alert: { type: "warn", text: "Describe brevemente qué ocurrió para generar el informe." } };
    const peligros = detectarPeligros(hecho);
    const gravedad = estimarGravedad(hecho + " " + lesion);
    const causaInmediata = peligros[0].peligro;
    const causaBasica =
      gravedad === "alta"
        ? "Falta de control crítico verificado en terreno antes de iniciar la tarea (posible falla del sistema de gestión, no solo del acto individual)."
        : "Procedimiento de trabajo no seguido en su totalidad o control existente insuficiente para el riesgo real de la tarea.";
    return {
      main: `Causa inmediata detectada: ${causaInmediata}`,
      extra: [
        { label: "5 porqués (borrador)", value: `1) ¿Por qué ocurrió? → ${causaInmediata}. 2) ¿Por qué existía ese peligro sin control? → ${causaBasica} 3-5) Completar con el equipo investigador en terreno.` },
        { label: "Plan CAPA sugerido", value: peligros.map((p) => `• ${p.control}`).join(" ") },
        { label: "Gravedad estimada", value: gravedad === "alta" ? "Alta — investigar con plazo prioritario y notificar según protocolo interno." : "Definir con mutualidad/comité paritario según evolución clínica." },
      ],
    };
  },

  "generador-ast": (v) => {
    const trabajo = (v.trabajo || "").trim();
    const herramientas = (v.herramientas || "").trim();
    if (!trabajo) return { main: "—", alert: { type: "warn", text: "Describe el trabajo a realizar para generar el AST." } };
    const peligros = detectarPeligros(trabajo + " " + herramientas);
    return {
      main: `AST generado con ${peligros.length} peligro(s) identificado(s)`,
      extra: peligros.map((p) => ({ label: p.peligro, value: p.control })),
      alert: { type: "ok", text: "Borrador generado a partir de tu descripción. Revísalo y complétalo con el equipo de terreno antes de autorizar el trabajo." },
    };
  },

  "generador-procedimientos": (v) => {
    const proceso = (v.proceso || "").trim();
    if (!proceso) return { main: "—", alert: { type: "warn", text: "Describe el proceso o actividad para generar el procedimiento." } };
    const peligros = detectarPeligros(proceso);
    return {
      main: "Procedimiento generado",
      extra: [
        { label: "Objetivo", value: `Establecer los controles mínimos para ejecutar de forma segura: ${proceso.slice(0, 140)}${proceso.length > 140 ? "…" : ""}` },
        { label: "Alcance", value: "Aplica a todo el personal propio y contratista que ejecute esta actividad." },
        { label: "Riesgos y controles identificados", value: peligros.map((p) => `${p.peligro}: ${p.control}`).join(" · ") },
      ],
    };
  },

  "generador-matriz-iper": (v) => {
    const procesosTexto = (v.procesos || "").trim();
    if (!procesosTexto) return { main: "—", alert: { type: "warn", text: "Lista al menos un proceso para generar la matriz." } };
    const procesos = procesosTexto.split(/\n|,|;/).map((p) => p.trim()).filter(Boolean);
    const filas = procesos.slice(0, 8).map((proceso) => {
      const peligros = detectarPeligros(proceso);
      return `${proceso} → ${peligros[0].peligro} (control: ${peligros[0].control.slice(0, 60)}…)`;
    });
    return {
      main: `Matriz IPER generada para ${procesos.length} proceso(s)`,
      extra: filas.map((f, i) => ({ label: `Proceso ${i + 1}`, value: f })),
    };
  },

  "generador-rihs": (v) => {
    const rubro = (v.rubro || "tu empresa").trim();
    const trabajadores = Number(v.trabajadores || 0);
    const estructura =
      trabajadores > 100
        ? "Departamento de Prevención de Riesgos (obligatorio sobre 100 trabajadores, Ley 16.744 art. 66)."
        : trabajadores > 25
        ? "Comité Paritario de Higiene y Seguridad (obligatorio sobre 25 trabajadores, DS 44)."
        : trabajadores >= 10
        ? "Delegado de Seguridad y Salud en el Trabajo (obligatorio entre 10 y 25 trabajadores sin comité, DS 44)."
        : "Encargado de prevención (obligatorio en toda empresa, sin importar la dotación).";
    return {
      main: `Borrador de RIHS para ${rubro}`,
      extra: [
        { label: "Estructura preventiva a incluir", value: estructura },
        { label: "Capítulos mínimos del reglamento", value: "Disposiciones generales, obligaciones y prohibiciones, procedimiento de reclamos, sanciones, prestaciones Ley 16.744, y el capítulo de riesgos específicos del rubro." },
      ],
      alert: { type: "ok", text: "Este borrador requiere siempre revisión legal antes de su publicación e inscripción." },
    };
  },

  "generador-pise": (v) => {
    const tipo = (v.tipoInstalacion || "instalación").trim();
    const ocupantes = Number(v.ocupantes || 0);
    const brigadistas = Math.max(1, Math.ceil(ocupantes / 25));
    return {
      main: `Plan de emergencia generado para ${tipo}`,
      extra: [
        { label: "Brigadistas sugeridos", value: `${brigadistas} (referencia: 1 brigadista cada 25 ocupantes aprox.)` },
        { label: "Elementos del plan", value: "Vías de evacuación señalizadas, punto de encuentro, procedimiento de aviso y alarma, coordinación con bomberos/municipalidad." },
        { label: "Calendario de simulacros sugerido", value: "Al menos 1 simulacro general al año, más simulacros parciales por turno o área si la operación es continua." },
      ],
    };
  },

  "auditor-iso-ia": (v) => {
    const documento = (v.documento || "").trim();
    if (!documento) return { main: "—", alert: { type: "warn", text: "Pega el contenido del documento a revisar." } };
    const texto = documento.toLowerCase();
    const hallazgos = [];
    if (!/(objetivo|prop[oó]sito)/.test(texto)) hallazgos.push("No se identifica un objetivo claro del documento.");
    if (!/(responsab)/.test(texto)) hallazgos.push("No se identifican responsabilidades asignadas.");
    if (!/(revisi[oó]n|versi[oó]n|fecha)/.test(texto)) hallazgos.push("No se identifica control de versión ni fecha de vigencia.");
    if (!/(riesgo|peligro)/.test(texto)) hallazgos.push("No se mencionan riesgos o peligros asociados a la actividad.");
    if (hallazgos.length === 0) hallazgos.push("No se detectaron ausencias evidentes en los elementos básicos revisados.");
    return {
      main: `${hallazgos.length} hallazgo(s) detectado(s)`,
      extra: hallazgos.map((h, i) => ({ label: `Hallazgo ${i + 1}`, value: h })),
      alert: { type: "warn", text: "Esta es una revisión automatizada de elementos básicos, no reemplaza una auditoría de certificación." },
    };
  },

  // --------------------------------------------------------------------
  // LOTE 1 — migradas desde HTML estático, misma fórmula/lógica original
  // --------------------------------------------------------------------
  "calculadora-aforo-evacuacion": (v) => {
    const area = Number(v.area || 0);
    const factor = Number(v.tipo || 1);
    const ancho = Number(v.ancho || 0);
    const aforo = Math.floor(area / factor);
    const capacidad = Math.floor((ancho / 45) * 75);
    const ok = capacidad >= aforo;
    return {
      main: `${aforo.toLocaleString("es-CL")} personas de aforo`,
      extra: [{ label: "Capacidad de las vías de evacuación", value: `${capacidad.toLocaleString("es-CL")} personas` }],
      alert: ok
        ? { type: "ok", text: "El ancho de las vías de evacuación cubre el aforo estimado." }
        : { type: "danger", text: "El ancho de las vías de evacuación NO cubre el aforo estimado. Revisa el diseño de las rutas de escape." },
    };
  },

  "calculadora-costo-beneficio-epp": (v) => {
    const inversion = Number(v.inversion || 0);
    const directo = Number(v.directo || 0);
    const evitados = Number(v.evitados || 0);
    const costoTotalPorAccidente = directo * 5;
    const ahorro = costoTotalPorAccidente * evitados;
    const roi = inversion > 0 ? ((ahorro - inversion) / inversion) * 100 : 0;
    return {
      main: `${Math.round(roi).toLocaleString("es-CL")}% ROI`,
      extra: [{ label: "Ahorro estimado (modelo Heinrich 4:1)", value: "$" + Math.round(ahorro).toLocaleString("es-CL") }],
    };
  },

  "calculadora-dilucion-quimica": (v) => {
    const c1 = Number(v.c1 || 0);
    const c2 = Number(v.c2 || 0);
    const v2 = Number(v.v2 || 0);
    if (c1 <= c2) {
      return {
        main: "—",
        alert: { type: "danger", text: "Revisa los valores: la concentración inicial debe superar a la final para diluir." },
      };
    }
    const v1 = (c2 * v2) / c1;
    const agua = v2 - v1;
    return {
      main: `${(Math.round(v1 * 1000) / 1000).toLocaleString("es-CL")} litros de concentrado`,
      extra: [{ label: "Agua o diluyente a agregar", value: `+ ${(Math.round(agua * 1000) / 1000).toLocaleString("es-CL")} litros` }],
    };
  },

  "calculadora-huella-carbono-transporte": (v) => {
    const metodo = v.metodo || "litros";
    const factor = v.combustible === "diesel" ? 2.68 : 2.24;
    let litrosUsados = 0;
    let detalle = "";
    if (metodo === "litros") {
      litrosUsados = Number(v.litros || 0);
      detalle = `${litrosUsados} litros x ${factor} kg CO2/litro (${v.combustible || "diésel"}).`;
    } else {
      const km = Number(v.km || 0);
      const rendimiento = Number(v.rendimiento || 1);
      litrosUsados = km / rendimiento;
      detalle = `${km} km / ${rendimiento} km por litro = ${Math.round(litrosUsados * 10) / 10} litros estimados x ${factor} kg CO2/litro.`;
    }
    const resultado = litrosUsados * factor;
    return {
      main: `${Math.round(resultado).toLocaleString("es-CL")} kg CO2`,
      extra: [{ label: "Detalle del cálculo", value: detalle }],
    };
  },

  "calculadora-indemnizacion-laboral": (v) => {
    const sueldo = Number(v.sueldo || 0);
    const incap = Number(v.incap || 0);
    const hijos = Number(v.hijos || 0);
    const recargoHijos = Math.max(0, hijos) * 0.05;
    let resultado = 0, detalle = "", tipoLabel = "";
    if (incap < 40) {
      tipoLabel = "Indemnización global (15% a 39,9%)";
      const factor = Math.min(incap / 40, 1);
      resultado = sueldo * 15 * factor;
      detalle = "Pago único aproximado, proporcional al grado de incapacidad dentro del tramo 15%-39,9%, con tope legal de 15 sueldos base (Art. 35, Ley 16.744). El monto exacto depende de una tabla reglamentaria de valoración que determina la Comisión Médica — esta es una estimación referencial, no el cálculo oficial.";
    } else if (incap < 70) {
      tipoLabel = "Pensión mensual — incapacidad parcial (40% a 69,9%)";
      const tasa = Math.min(0.35 + recargoHijos, 0.5);
      resultado = sueldo * tasa;
      detalle = "Pensión mensual: 35% del sueldo base + 5% por hijo causante sobre 2, tope 50% del sueldo base.";
    } else {
      tipoLabel = "Pensión mensual — incapacidad total (70% o más)";
      const tasaTotal = Math.min(0.7 + recargoHijos, 1.0);
      resultado = sueldo * tasaTotal;
      detalle = "Pensión mensual: 70% del sueldo base + 5% por hijo causante sobre 2, tope 100% del sueldo base.";
    }
    return {
      main: "$" + Math.round(resultado).toLocaleString("es-CL") + (incap < 40 ? " (pago único)" : " /mes"),
      extra: [
        { label: "Tipo", value: tipoLabel },
        { label: "Detalle normativo", value: detalle },
      ],
    };
  },

  "calculadora-subsidio-incapacidad": (v) => {
    const remuneracion = Number(v.remuneracion || 0);
    const dias = Number(v.dias || 0);
    const diario = remuneracion / 30;
    const total = diario * dias;
    const result = {
      main: "$" + Math.round(total).toLocaleString("es-CL"),
      extra: [{ label: "Subsidio diario", value: "$" + Math.round(diario).toLocaleString("es-CL") }],
    };
    if (dias > 728) {
      result.alert = { type: "warn", text: "Superaste las 104 semanas (728 días) de cobertura máxima. Corresponde evaluar incapacidad permanente." };
    }
    return result;
  },

  // --------------------------------------------------------------------
  // LOTE 2 — migradas desde HTML estático
  // --------------------------------------------------------------------
  "calculadora-costo-no-calidad": (v) => {
    const p = Number(v.prevencion || 0);
    const e = Number(v.evaluacion || 0);
    const fi = Number(v.fallasInternas || 0);
    const fe = Number(v.fallasExternas || 0);
    const total = p + e + fi + fe;
    const fallas = fi + fe;
    const pctFallas = total > 0 ? (fallas / total) * 100 : 0;
    let interpretacion;
    if (pctFallas > 70) interpretacion = "La mayor parte del costo son fallas evitables: prioriza prevención.";
    else if (pctFallas > 40) interpretacion = "Balance intermedio; hay espacio para invertir más en prevención y evaluación.";
    else interpretacion = "Buen balance: la inversión en prevención está conteniendo las fallas.";
    const fmt = (n) => "$" + Math.round(n).toLocaleString("es-CL");
    return {
      main: fmt(total),
      extra: [
        { label: "% del costo total que son fallas", value: pctFallas.toFixed(1) + "%" },
        { label: "Prevención / Evaluación / Fallas internas / Fallas externas", value: `${fmt(p)} / ${fmt(e)} / ${fmt(fi)} / ${fmt(fe)}` },
        { label: "Interpretación", value: interpretacion },
      ],
    };
  },

  "calculadora-huella-hidrica": (v) => {
    const consumo = Number(v.consumo || 0);
    const unidad = v.unidad || "m3";
    const periodo = v.periodo || "mensual";
    const denominador = Number(v.denominador || 0);
    const m3 = unidad === "litros" ? consumo / 1000 : consumo;
    const litros = m3 * 1000;
    const anualizado = periodo === "mensual" ? m3 * 12 : m3;
    const extra = [
      { label: "Anualizado", value: anualizado.toFixed(2) + " m³/año" },
      { label: "Equivalente en litros", value: litros.toLocaleString("es-CL", { maximumFractionDigits: 0 }) + " L" },
    ];
    if (denominador > 0) {
      extra.push({ label: "Intensidad hídrica", value: (m3 / denominador).toFixed(3) + " m³ por unidad" });
    }
    return { main: m3.toFixed(2) + " m³", extra };
  },

  "calculadora-rotacion-personal": (v) => {
    const inicio = Number(v.inicio || 0);
    const fin = Number(v.fin || 0);
    const vol = Number(v.voluntarias || 0);
    const invol = Number(v.involuntarias || 0);
    const periodo = v.periodo || "anual";
    const dotacionProm = (inicio + fin) / 2;
    if (dotacionProm <= 0) return { main: "—", alert: { type: "warn", text: "Ingresa una dotación válida." } };
    const totalSalidas = vol + invol;
    const tasaTotal = (totalSalidas / dotacionProm) * 100;
    const tasaVol = (vol / dotacionProm) * 100;
    const tasaInvol = (invol / dotacionProm) * 100;
    const benchmarkAlto = periodo === "anual" ? 20 : 1.7;
    let interpretacion;
    if (tasaTotal < benchmarkAlto * 0.6) interpretacion = "Rotación baja, dentro de rangos saludables.";
    else if (tasaTotal < benchmarkAlto) interpretacion = "Rotación moderada, dentro del benchmark de industria.";
    else interpretacion = "Rotación alta, sobre el benchmark típico de industria.";
    return {
      main: tasaTotal.toFixed(1) + "%",
      extra: [
        { label: "Dotación promedio", value: dotacionProm.toFixed(1) + " personas" },
        { label: "Tasa voluntaria / involuntaria", value: `${tasaVol.toFixed(1)}% / ${tasaInvol.toFixed(1)}%` },
        { label: "Interpretación", value: interpretacion },
      ],
    };
  },

  // --------------------------------------------------------------------
  // LOTE 3 — migradas desde HTML estático
  // --------------------------------------------------------------------
  "calculadora-capacidad-proceso": (v) => {
    const lie = Number(v.lie);
    const lse = Number(v.lse);
    const media = Number(v.media);
    const sigma = Number(v.sigma);
    if (![lie, lse, media, sigma].every((n) => !isNaN(n)) || sigma <= 0 || lse <= lie) {
      return { main: "—", alert: { type: "danger", text: "Verifica los valores: LSE debe ser mayor que LIE, y σ debe ser mayor que 0." } };
    }
    const cp = (lse - lie) / (6 * sigma);
    const cpuSup = (lse - media) / (3 * sigma);
    const cpuInf = (media - lie) / (3 * sigma);
    const cpk = Math.min(cpuSup, cpuInf);
    let interpretacion;
    if (cpk >= 1.33) interpretacion = "Proceso capaz y centrado. Cumple especificaciones de forma consistente.";
    else if (cpk >= 1.0) interpretacion = "Proceso marginalmente capaz. Requiere monitoreo cercano.";
    else interpretacion = "Proceso no capaz. Genera defectos frecuentes frente a la especificación.";
    if (cp > 0 && cp - cpk > 0.2) interpretacion += " Además, el proceso está descentrado (Cp bastante mayor que Cpk).";
    return {
      main: `Cpk = ${cpk.toFixed(2)}`,
      extra: [
        { label: "Cp (capacidad potencial)", value: cp.toFixed(2) },
        { label: "Distancia a LIE / LSE (en σ)", value: `${cpuInf.toFixed(2)} σ / ${cpuSup.toFixed(2)} σ` },
        { label: "Interpretación", value: interpretacion },
      ],
    };
  },

  "calculadora-costo-rotacion": (v) => {
    const sueldo = Number(v.sueldo || 0);
    const salidas = Number(v.salidas || 0);
    const complejidad = v.complejidad || "media";
    if (sueldo <= 0 || salidas <= 0) {
      return { main: "—", alert: { type: "warn", text: "Ingresa un sueldo y un número de salidas válidos." } };
    }
    const multiplicadores = { baja: 6, media: 7.5, alta: 9 };
    const mult = multiplicadores[complejidad] ?? 7.5;
    const costoPorSalida = sueldo * mult;
    const costoTotal = costoPorSalida * salidas;
    const fmt = (n) => "$" + Math.round(n).toLocaleString("es-CL");
    return {
      main: fmt(costoTotal),
      extra: [
        { label: "Costo por salida", value: fmt(costoPorSalida) },
        { label: "Multiplicador usado (benchmark)", value: `${mult} sueldos base` },
      ],
    };
  },
};

export function computeFor(slug, values) {
  const fn = COMPUTE_MAP[slug];
  if (!fn) return null;
  return fn(values);
}
