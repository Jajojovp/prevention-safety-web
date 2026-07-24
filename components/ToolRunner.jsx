"use client";

import { useState } from "react";
import { computeFor } from "@/lib/computeMap";

export default function ToolRunner({ tool }) {
  const initial = Object.fromEntries(tool.inputs.map((i) => [i.key, ""]));
  const [values, setValues] = useState(initial);
  const [result, setResult] = useState(null);

  function handleChange(key, val) {
    setValues((prev) => ({ ...prev, [key]: val }));
    setResult(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setResult(computeFor(tool.slug, values));
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-gold/10 bg-surface p-6 md:p-8">
      {tool.inputs.length === 0 ? (
        <div className="text-center py-6">
          <p className="text-cream/70 mb-6">Este recurso está listo para descargar directamente.</p>
          <button
            type="submit"
            className="rounded-full bg-coal px-7 py-3.5 font-semibold text-gold hover:bg-ink transition-colors"
          >
            Generar y descargar
          </button>
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 gap-5">
            {tool.inputs.map((input) => (
              <label key={input.key} className={`flex flex-col gap-1.5 text-sm ${input.type === "textarea" ? "sm:col-span-2" : ""}`}>
                <span className="font-medium text-cream">
                  {input.label} {input.unit && <span className="text-cream/70 font-normal">({input.unit})</span>}
                </span>
                {input.type === "textarea" ? (
                  <textarea
                    value={values[input.key]}
                    onChange={(e) => handleChange(input.key, e.target.value)}
                    rows={4}
                    className="rounded-xl border border-gold/15 px-4 py-3 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                    placeholder="Describe con el mayor detalle posible…"
                  />
                ) : input.type === "select" ? (
                  <select
                    value={values[input.key]}
                    onChange={(e) => handleChange(input.key, e.target.value)}
                    className="rounded-xl border border-gold/15 px-4 py-3 bg-surface focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                  >
                    <option value="" disabled>Selecciona…</option>
                    {input.options?.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                ) : input.type === "text" ? (
                  <input
                    type="text"
                    value={values[input.key]}
                    onChange={(e) => handleChange(input.key, e.target.value)}
                    className="rounded-xl border border-gold/15 px-4 py-3 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                    placeholder="…"
                  />
                ) : (
                  <input
                    type="number"
                    step="any"
                    value={values[input.key]}
                    onChange={(e) => handleChange(input.key, e.target.value)}
                    className="rounded-xl border border-gold/15 px-4 py-3 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                    placeholder="0"
                  />
                )}
              </label>
            ))}
          </div>

          <button
            type="submit"
            className="mt-6 w-full sm:w-auto rounded-full bg-coal px-7 py-3.5 font-semibold text-gold hover:bg-ink transition-colors"
          >
            {tool.aiPowered ? "Generar con IA" : "Calcular"}
          </button>
        </>
      )}

      {result && (
        <div className="mt-8 space-y-3">
          <div className="rounded-xl bg-gold/10 border border-gold/40 p-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em]" style={{ color: "#9c7a10" }}>
              Resultado
            </span>
            <p className="mt-2 font-display text-2xl font-bold text-cream">
              {typeof result === "string" ? result : result.main}
            </p>
          </div>

          {typeof result === "object" && result.extra?.map((item, i) => (
            <div key={i} className="rounded-xl border border-gold/10 bg-surface p-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-cream/70">{item.label}</span>
              <p className="mt-1 text-cream font-medium">{item.value}</p>
            </div>
          ))}

          {typeof result === "object" && result.alert && (
            <div
              className={`rounded-xl p-4 text-sm font-medium ${
                result.alert.type === "danger"
                  ? "bg-red-50 text-red-800 border border-red-200"
                  : result.alert.type === "warn"
                  ? "bg-amber-50 text-amber-800 border border-amber-200"
                  : "bg-green-50 text-green-800 border border-green-200"
              }`}
            >
              {result.alert.text}
            </div>
          )}
        </div>
      )}
    </form>
  );
}
