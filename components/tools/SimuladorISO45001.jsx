"use client";

import { useState, useMemo } from "react";

const CLAUSULAS = [
  { id: "c4", nombre: "Contexto de la organización", desc: "Partes interesadas, alcance del SGSST definidos" },
  { id: "c5", nombre: "Liderazgo y participación", desc: "Política SST, roles y consulta a trabajadores" },
  { id: "c6", nombre: "Planificación", desc: "Matriz IPER, objetivos SST, gestión del cambio" },
  { id: "c7", nombre: "Apoyo", desc: "Recursos, competencias, comunicación, documentación" },
  { id: "c8", nombre: "Operación", desc: "Control operacional, contratistas, emergencias" },
  { id: "c9", nombre: "Evaluación del desempeño", desc: "Seguimiento, auditoría interna, revisión por la dirección" },
  { id: "c10", nombre: "Mejora", desc: "Incidentes, no conformidades, acciones correctivas" },
];

export default function SimuladorISO45001() {
  const [valores, setValores] = useState(Object.fromEntries(CLAUSULAS.map((c) => [c.id, "0"])));

  const porcentaje = useMemo(() => {
    const total = Object.values(valores).reduce((sum, v) => sum + parseFloat(v), 0);
    return Math.round((total / CLAUSULAS.length) * 100);
  }, [valores]);

  const mensaje =
    porcentaje < 40
      ? "Preparación baja: prioriza matriz IPER y política SST antes de agendar auditoría."
      : porcentaje < 75
      ? "Preparación media: revisa evidencia documental de las cláusulas parciales."
      : "Buena preparación: enfócate en cerrar hallazgos menores antes de la auditoría externa.";

  return (
    <div className="rounded-2xl border border-gold/10 bg-surface p-6 md:p-8">
      <div className="space-y-3">
        {CLAUSULAS.map((c) => (
          <div key={c.id} className="rounded-xl border border-gold/10 p-4">
            <div className="font-semibold text-[14px] text-cream">{c.nombre}</div>
            <div className="mt-1 text-[13px] text-cream/70">{c.desc}</div>
            <select
              value={valores[c.id]}
              onChange={(e) => setValores((prev) => ({ ...prev, [c.id]: e.target.value }))}
              className="mt-3 w-full rounded-xl border border-gold/15 px-4 py-2.5 bg-surface text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            >
              <option value="0">No implementado</option>
              <option value="0.5">Parcialmente implementado</option>
              <option value="1">Implementado y con evidencia</option>
            </select>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-gold/10 border border-gold/40 p-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.15em]" style={{ color: "#9c7a10" }}>
          Puntaje de preparación
        </span>
        <p className="mt-2 font-display text-2xl font-bold text-cream">{porcentaje}%</p>
        <p className="mt-2 text-sm text-cream/70">{mensaje}</p>
      </div>
    </div>
  );
}
