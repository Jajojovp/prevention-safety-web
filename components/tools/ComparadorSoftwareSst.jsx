"use client";

import { useState, useMemo } from "react";

const SOFTWARES = [
  { nombre: "SafetyPro (Prevention & Safety)", tamano: "Mediana", norma: "ISO 45001/14001/9001/27001", precioDesde: "Desde USD 199/mes", destacado: ["IA predictiva", "Gestión financiera SST", "BSC alineado a objetivos"] },
  { nombre: "Plataforma Genérica A", tamano: "PyME", norma: "ISO 45001", precioDesde: "Desde USD 49/mes", destacado: ["Matriz IPER básica", "Registro de incidentes", "App móvil simple"] },
  { nombre: "Plataforma Genérica B", tamano: "Grande", norma: "ISO 45001/14001/9001", precioDesde: "Cotización a medida", destacado: ["Multi-planta", "Integraciones ERP", "Soporte dedicado 24/7"] },
  { nombre: "Plataforma Genérica C", tamano: "PyME", norma: "ISO 45001", precioDesde: "Desde USD 29/mes", destacado: ["Checklist digital", "Reportes básicos en PDF", "Sin app móvil"] },
];

const TAMANOS = ["", "PyME", "Mediana", "Grande"];

export default function ComparadorSoftwareSst() {
  const [tamano, setTamano] = useState("");

  const filtrados = useMemo(
    () => SOFTWARES.filter((s) => !tamano || s.tamano === tamano),
    [tamano]
  );

  return (
    <div className="rounded-2xl border border-gold/10 bg-surface p-6 md:p-8">
      <label className="flex flex-col gap-1.5 text-sm max-w-xs">
        <span className="font-medium text-cream">Tamaño de empresa</span>
        <select
          value={tamano}
          onChange={(e) => setTamano(e.target.value)}
          className="rounded-xl border border-gold/15 px-4 py-3 bg-surface focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
        >
          <option value="">Todos los tamaños</option>
          {TAMANOS.slice(1).map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </label>

      <div className="mt-6 space-y-4">
        {filtrados.length === 0 ? (
          <p className="text-center text-cream/70 py-10">No hay resultados para ese filtro.</p>
        ) : (
          filtrados.map((s) => (
            <div key={s.nombre} className="rounded-xl border border-gold/10 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display font-bold text-cream">{s.nombre}</h3>
                  <div className="mt-1.5 flex gap-2">
                    <span className="inline-flex rounded-full bg-gold/10 px-2.5 py-0.5 text-[11px] font-mono" style={{ color: "#9c7a10" }}>{s.tamano}</span>
                    <span className="inline-flex rounded-full bg-gold/10 px-2.5 py-0.5 text-[11px] font-mono" style={{ color: "#9c7a10" }}>{s.norma}</span>
                  </div>
                </div>
                <p className="font-bold" style={{ color: "#9c7a10" }}>{s.precioDesde}</p>
              </div>
              <ul className="mt-3 list-disc pl-5 text-[13px] text-cream/70 space-y-1">
                {s.destacado.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>

      <p className="mt-5 text-xs text-cream/70">
        Precios referenciales de mercado. Verifica condiciones directamente con cada proveedor antes de decidir.
      </p>
    </div>
  );
}
