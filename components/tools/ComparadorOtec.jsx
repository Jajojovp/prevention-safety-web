"use client";

import { useState, useMemo } from "react";

const OTECS = [
  { nombre: "OTEC Austral Capacitación", region: "los-rios", especialidad: "prevencion", desc: "Cursos DS 44 y prevención de riesgos para PyMEs del sur." },
  { nombre: "OTEC Alturas Seguras", region: "metropolitana", especialidad: "alturas", desc: "Especialistas en trabajo en altura y rescate." },
  { nombre: "OTEC Confinado Sur", region: "biobio", especialidad: "confinados", desc: "Certificación en espacios confinados para industria forestal." },
  { nombre: "OTEC Química Industrial", region: "antofagasta", especialidad: "quimicos", desc: "Manejo seguro de sustancias peligrosas para minería." },
  { nombre: "OTEC Prevención Total", region: "metropolitana", especialidad: "prevencion", desc: "Formación de comités paritarios y delegados de prevención." },
];

const REGIONES = [
  { value: "todas", label: "Todas las regiones" },
  { value: "los-rios", label: "Los Ríos" },
  { value: "metropolitana", label: "Metropolitana" },
  { value: "biobio", label: "Biobío" },
  { value: "antofagasta", label: "Antofagasta" },
];

const ESPECIALIDADES = [
  { value: "todas", label: "Todas las especialidades" },
  { value: "prevencion", label: "Prevención de riesgos" },
  { value: "alturas", label: "Trabajo en altura" },
  { value: "confinados", label: "Espacios confinados" },
  { value: "quimicos", label: "Manejo de químicos" },
];

export default function ComparadorOtec() {
  const [region, setRegion] = useState("todas");
  const [especialidad, setEspecialidad] = useState("todas");

  const filtrados = useMemo(
    () =>
      OTECS.filter(
        (o) =>
          (region === "todas" || o.region === region) &&
          (especialidad === "todas" || o.especialidad === especialidad)
      ),
    [region, especialidad]
  );

  return (
    <div className="rounded-2xl border border-gold/10 bg-surface p-6 md:p-8">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-cream">Región</span>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="rounded-xl border border-gold/15 px-4 py-3 bg-surface focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
          >
            {REGIONES.map((r) => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-cream">Especialidad</span>
          <select
            value={especialidad}
            onChange={(e) => setEspecialidad(e.target.value)}
            className="rounded-xl border border-gold/15 px-4 py-3 bg-surface focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
          >
            {ESPECIALIDADES.map((e) => (
              <option key={e.value} value={e.value}>{e.label}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 space-y-3">
        {filtrados.length === 0 ? (
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-800">
            No hay resultados de ejemplo para ese filtro. Amplía la búsqueda.
          </div>
        ) : (
          filtrados.map((o) => (
            <div key={o.nombre} className="rounded-xl border border-gold/10 p-4">
              <div className="font-semibold text-[14px] text-cream">{o.nombre}</div>
              <div className="mt-1 text-[13px] text-cream/70">{o.desc}</div>
            </div>
          ))
        )}
      </div>

      <p className="mt-5 text-xs text-cream/70">
        Directorio de ejemplo con fines ilustrativos. Para el listado oficial y actualizado de
        OTEC vigentes en Chile, consulta el{" "}
        <a
          href="https://sence.gob.cl/organismos/otec"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-cream"
        >
          registro público de SENCE
        </a>{" "}
        (incluye un archivo descargable con el listado completo, actualizado periódicamente).
      </p>
    </div>
  );
}
