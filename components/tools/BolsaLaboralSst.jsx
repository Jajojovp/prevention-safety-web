"use client";

import { useState, useMemo } from "react";

const VACANTES = [
  { cargo: "Prevencionista de Riesgos", empresa: "Forestal Los Ríos SpA", region: "Los Ríos", area: "SST", modalidad: "Presencial", renta: "$900.000 - $1.100.000" },
  { cargo: "Ingeniero en Prevención Senior", empresa: "Minera del Norte S.A.", region: "Antofagasta", area: "SST", modalidad: "Presencial (turnos)", renta: "$1.800.000 - $2.400.000" },
  { cargo: "Auditor Interno ISO 9001", empresa: "Grupo Industrial Biobío", region: "Biobío", area: "Calidad", modalidad: "Híbrido", renta: "$1.200.000 - $1.500.000" },
  { cargo: "Coordinador de Medio Ambiente", empresa: "Agroindustrial Valdivia Ltda.", region: "Los Ríos", area: "Ambiente", modalidad: "Presencial", renta: "$1.100.000 - $1.400.000" },
  { cargo: "Encargado SGI (Calidad + SST)", empresa: "Logística Central RM", region: "Metropolitana", area: "Calidad", modalidad: "Presencial", renta: "$1.300.000 - $1.600.000" },
  { cargo: "Técnico en Prevención de Riesgos", empresa: "Construcciones del Sur", region: "Los Ríos", area: "SST", modalidad: "Presencial", renta: "$700.000 - $850.000" },
];

const REGIONES = ["", "Los Ríos", "Antofagasta", "Biobío", "Metropolitana"];
const AREAS = ["", "SST", "Calidad", "Ambiente"];

export default function BolsaLaboralSst() {
  const [region, setRegion] = useState("");
  const [area, setArea] = useState("");

  const filtradas = useMemo(
    () => VACANTES.filter((v) => (!region || v.region === region) && (!area || v.area === area)),
    [region, area]
  );

  return (
    <div className="rounded-2xl border border-gold/10 bg-surface p-6 md:p-8">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-cream">Región</span>
          <select value={region} onChange={(e) => setRegion(e.target.value)} className="rounded-xl border border-gold/15 px-4 py-3 bg-surface focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20">
            <option value="">Todas las regiones</option>
            {REGIONES.slice(1).map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-cream">Área</span>
          <select value={area} onChange={(e) => setArea(e.target.value)} className="rounded-xl border border-gold/15 px-4 py-3 bg-surface focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20">
            <option value="">Todas las áreas</option>
            {AREAS.slice(1).map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-6 space-y-4">
        {filtradas.length === 0 ? (
          <p className="text-center text-cream/70 py-10">No hay vacantes con esos filtros.</p>
        ) : (
          filtradas.map((v) => (
            <div key={v.cargo + v.empresa} className="rounded-xl border border-gold/10 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-cream">{v.cargo}</h3>
                <p className="mt-1 text-[13px] text-cream/70">{v.empresa} · {v.region} · {v.modalidad}</p>
                <span className="mt-2 inline-flex rounded-full bg-gold/10 px-2.5 py-0.5 text-[11px] font-mono" style={{ color: "#9c7a10" }}>{v.area}</span>
              </div>
              <div className="text-right">
                <p className="font-bold" style={{ color: "#9c7a10" }}>{v.renta}</p>
                <button
                  onClick={() => alert("Postulación de ejemplo. En producción esto abre el formulario real o redirige al portal de la empresa.")}
                  className="mt-2 rounded-full bg-coal px-5 py-2.5 text-sm font-semibold text-gold hover:bg-ink transition-colors"
                >
                  Postular
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <p className="mt-5 text-xs text-cream/70">
        Vacantes de ejemplo — pendiente cargar ofertas reales mediante alianzas comerciales.
      </p>
    </div>
  );
}
