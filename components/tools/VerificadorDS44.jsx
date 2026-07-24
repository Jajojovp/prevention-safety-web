"use client";

import { useState, useMemo } from "react";

function Fila({ titulo, activo, detalle }) {
  if (activo) {
    return (
      <div className="rounded-xl bg-green-50 border border-green-200 p-4 text-sm text-green-800">
        <strong className="block font-semibold">{titulo}</strong>
        {detalle}
      </div>
    );
  }
  return (
    <div className="rounded-xl border border-gold/10 p-4">
      <div className="font-semibold text-[14px] text-cream/70">{titulo}</div>
      <div className="mt-1 text-[13px] text-cream/70">{detalle}</div>
    </div>
  );
}

export default function VerificadorDS44() {
  const [n, setN] = useState(15);

  const filas = useMemo(() => {
    const delegado = n >= 10 && n < 25;
    const comite = n > 25;
    const depto = n > 100;
    return [
      { titulo: "Encargado de prevención", activo: true, detalle: "Obligatorio en todas las entidades empleadoras, capacitado según normas SUSESO." },
      { titulo: "Delegado de seguridad y salud en el trabajo", activo: delegado, detalle: delegado ? "Exigido: entre 10 y 25 trabajadores sin comité paritario." : "No aplica a esta dotación (rango 10 a 25 sin comité paritario)." },
      { titulo: "Comité paritario de higiene y seguridad", activo: comite, detalle: comite ? "Exigido: más de 25 trabajadores." : "No aplica todavía (se activa sobre 25 trabajadores)." },
      { titulo: "Departamento de prevención de riesgos", activo: depto, detalle: depto ? "Exigido: más de 100 trabajadores." : "No aplica todavía (se activa sobre 100 trabajadores)." },
      { titulo: "Curso base DS 44 (mínimo 8 horas)", activo: true, detalle: "Obligatorio para todas las personas trabajadoras, sin importar la dotación." },
    ];
  }, [n]);

  return (
    <div className="rounded-2xl border border-gold/10 bg-surface p-6 md:p-8">
      <label className="flex flex-col gap-2 text-sm">
        <span className="font-medium text-cream">
          N° de trabajadores: <span className="font-mono text-cream">{n}</span>
        </span>
        <input
          type="range"
          min={1}
          max={200}
          value={n}
          onChange={(e) => setN(Number(e.target.value))}
          className="accent-gold"
        />
      </label>

      <div className="mt-6 space-y-3">
        {filas.map((f) => (
          <Fila key={f.titulo} {...f} />
        ))}
      </div>
    </div>
  );
}
