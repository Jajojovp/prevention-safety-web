"use client";

import { useState, useMemo } from "react";

export default function SimuladorISOGenerico({ preguntas }) {
  const [respuestas, setRespuestas] = useState({});
  const [mostrar, setMostrar] = useState(false);

  const resultado = useMemo(() => {
    const valores = Object.values(respuestas);
    const total = valores.length;
    const cumplen = valores.filter((v) => v === "cumple").length;
    const noCumplen = total - cumplen;
    const pct = total > 0 ? (cumplen / total) * 100 : 0;
    let madurez = "";
    if (pct >= 85) madurez = "Alto — sistema maduro, listo para auditoría de certificación";
    else if (pct >= 60) madurez = "Medio — hay brechas relevantes que cerrar antes de certificar";
    else madurez = "Inicial — se requiere trabajo importante antes de una auditoría formal";
    const brechas = preguntas.filter((p, i) => respuestas[i] === "no_cumple").map((p) => p);
    return { total, cumplen, noCumplen, pct, madurez, brechas };
  }, [respuestas, preguntas]);

  function responder(i, valor) {
    setRespuestas((prev) => ({ ...prev, [i]: valor }));
  }

  function calcular() {
    if (Object.keys(respuestas).length === 0) return;
    setMostrar(true);
  }

  return (
    <div className="rounded-2xl border border-gold/10 bg-surface p-6 md:p-8">
      <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
        {preguntas.map((texto, i) => (
          <div key={i} className="rounded-xl border border-gold/10 p-4">
            <p className="text-[13.5px] text-cream leading-snug">{texto}</p>
            <div className="mt-3 flex gap-4 text-sm">
              <label className="flex items-center gap-1.5">
                <input type="radio" name={`q${i}`} checked={respuestas[i] === "cumple"} onChange={() => responder(i, "cumple")} className="accent-gold" />
                Cumple
              </label>
              <label className="flex items-center gap-1.5">
                <input type="radio" name={`q${i}`} checked={respuestas[i] === "no_cumple"} onChange={() => responder(i, "no_cumple")} className="accent-gold" />
                No cumple
              </label>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={calcular}
        className="mt-6 w-full sm:w-auto rounded-full bg-coal px-7 py-3.5 font-semibold text-gold hover:bg-ink transition-colors"
      >
        Ver resultado
      </button>

      {mostrar && (
        <div className="mt-6 space-y-3">
          <div className="rounded-xl bg-gold/10 border border-gold/40 p-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em]" style={{ color: "#9c7a10" }}>
              % de cumplimiento
            </span>
            <p className="mt-2 font-display text-2xl font-bold text-cream">{resultado.pct.toFixed(0)}%</p>
            <p className="mt-2 text-sm text-cream/70">{resultado.madurez}</p>
          </div>
          <div className="rounded-xl border border-gold/10 p-4 text-sm text-cream">
            Cumple {resultado.cumplen} de {resultado.total} · No cumple {resultado.noCumplen} de {resultado.total}
          </div>
          {resultado.brechas.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
              <p className="text-sm font-semibold text-amber-800">Principales brechas detectadas</p>
              <ul className="mt-2 list-disc pl-5 text-[13px] text-amber-800 space-y-1">
                {resultado.brechas.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
