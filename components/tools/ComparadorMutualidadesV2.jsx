"use client";

import { useState, useMemo } from "react";

const MUTUALIDADES = [
  {
    nombre: "ACHS",
    rubros: ["Industrial", "Servicios", "Forestal"],
    fortalezas: [
      "Amplia red de centros médicos y hospitales propios",
      "Fuerte presencia en Región Metropolitana y regiones industriales",
      "Programas de capacitación online (plataformas propias)",
    ],
  },
  {
    nombre: "Mutual de Seguridad CChC",
    rubros: ["Construcción", "Industrial", "Servicios"],
    fortalezas: [
      "Origen y fuerte especialización en el rubro construcción",
      "Red de clínicas y centros de rehabilitación propios",
      "Programas de prevención orientados a obra y faena",
    ],
  },
  {
    nombre: "IST",
    rubros: ["Servicios", "Forestal", "Industrial"],
    fortalezas: [
      "Fuerte presencia histórica en regiones del sur de Chile",
      "Enfoque en PyMEs y empresas medianas",
      "Atención de salud ocupacional regionalizada",
    ],
  },
];

const RUBROS = ["", "Industrial", "Construcción", "Servicios", "Forestal"];

export default function ComparadorMutualidadesV2() {
  const [rubro, setRubro] = useState("");

  const filtradas = useMemo(
    () => MUTUALIDADES.filter((m) => !rubro || m.rubros.includes(rubro)),
    [rubro]
  );

  return (
    <div className="rounded-2xl border border-gold/10 bg-surface p-6 md:p-8">
      <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-4">
        ⚠️ Información general y referencial. La tasa de cotización adicional específica de tu empresa depende de tu
        siniestralidad efectiva y tu actividad económica — debe cotizarse directamente con cada organismo.
      </p>

      <label className="mt-5 flex flex-col gap-1.5 text-sm max-w-xs">
        <span className="font-medium text-cream">Rubro</span>
        <select value={rubro} onChange={(e) => setRubro(e.target.value)} className="rounded-xl border border-gold/15 px-4 py-3 bg-surface focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20">
          <option value="">Cualquier rubro</option>
          {RUBROS.slice(1).map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
      </label>

      <div className="mt-6 grid sm:grid-cols-3 gap-4">
        {filtradas.map((m) => (
          <div key={m.nombre} className="rounded-xl border border-gold/10 p-5">
            <h3 className="font-display font-bold text-cream">{m.nombre}</h3>
            <ul className="mt-3 list-disc pl-4 text-[12.5px] text-cream/70 space-y-1.5">
              {m.fortalezas.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-coal border border-gold/10 p-5">
        <h3 className="font-display font-bold text-cream text-[15px]">¿Qué define tu tasa de cotización adicional?</h3>
        <p className="mt-2 text-[13px] text-cream/70 leading-relaxed">
          La Ley 16.744 establece una cotización básica más una cotización adicional diferenciada según el riesgo de
          la actividad y la siniestralidad efectiva de la empresa. Cambiarse de mutualidad no cambia por sí solo esta
          tasa: lo que puede variar son los servicios de prevención, capacitación y atención médica incluidos.
        </p>
      </div>
    </div>
  );
}
