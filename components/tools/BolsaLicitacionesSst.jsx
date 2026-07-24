"use client";

import { useState, useMemo } from "react";

const LICITACIONES = [
  { titulo: "Auditoría de certificación ISO 45001", organismo: "Municipalidad de Valdivia", categoria: "Auditoría", monto: "$3.500.000", cierre: "28-07-2026" },
  { titulo: "Capacitación en trabajo en altura (curso OTEC)", organismo: "Empresa Forestal Regional", categoria: "Capacitación", monto: "$2.200.000", cierre: "05-08-2026" },
  { titulo: "Consultoría implementación DS 44", organismo: "PyME Industrial Los Ríos", categoria: "Consultoría SST", monto: "$1.800.000", cierre: "20-07-2026" },
  { titulo: "Suministro anual de EPP para faena minera", organismo: "Minera Regional S.A.", categoria: "EPP", monto: "$12.000.000", cierre: "10-08-2026" },
  { titulo: "Auditoría interna ISO 14001 y 9001 combinada", organismo: "Agroindustrial del Sur", categoria: "Auditoría", monto: "$2.900.000", cierre: "01-08-2026" },
];

const CATEGORIAS = ["", "Auditoría", "Capacitación", "Consultoría SST", "EPP"];

export default function BolsaLicitacionesSst() {
  const [categoria, setCategoria] = useState("");

  const filtradas = useMemo(
    () => LICITACIONES.filter((l) => !categoria || l.categoria === categoria),
    [categoria]
  );

  return (
    <div className="rounded-2xl border border-gold/10 bg-surface p-6 md:p-8">
      <label className="flex flex-col gap-1.5 text-sm max-w-xs">
        <span className="font-medium text-cream">Categoría</span>
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)} className="rounded-xl border border-gold/15 px-4 py-3 bg-surface focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20">
          <option value="">Todas las categorías</option>
          {CATEGORIAS.slice(1).map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>

      <div className="mt-6 space-y-4">
        {filtradas.length === 0 ? (
          <p className="text-center text-cream/70 py-10">No hay licitaciones con esa categoría.</p>
        ) : (
          filtradas.map((l) => (
            <div key={l.titulo} className="rounded-xl border border-gold/10 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-cream">{l.titulo}</h3>
                <p className="mt-1 text-[13px] text-cream/70">{l.organismo}</p>
                <span className="mt-2 inline-flex rounded-full bg-gold/10 px-2.5 py-0.5 text-[11px] font-mono" style={{ color: "#9c7a10" }}>{l.categoria}</span>
              </div>
              <div className="text-right">
                <p className="font-bold" style={{ color: "#9c7a10" }}>{l.monto}</p>
                <p className="mt-0.5 text-[12px] text-cream/70">Cierra: {l.cierre}</p>
                <button
                  onClick={() => alert("Detalle de ejemplo. En producción redirige a la ficha completa o a Mercado Público.")}
                  className="mt-2 rounded-full bg-coal px-5 py-2.5 text-sm font-semibold text-gold hover:bg-ink transition-colors"
                >
                  Ver bases
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <p className="mt-5 text-xs text-cream/70">
        Licitaciones de ejemplo — pendiente integración real con Mercado Público.
      </p>
    </div>
  );
}
