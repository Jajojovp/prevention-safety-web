"use client";

import { useState, useMemo } from "react";
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";

const MAX_FILAS_GRATIS = 8;

const FILAS_INICIALES = [
  { nombre: "Rayaduras", valor: "42" },
  { nombre: "Dimensiones fuera de tolerancia", valor: "28" },
  { nombre: "Empaque dañado", valor: "15" },
  { nombre: "Color incorrecto", valor: "8" },
  { nombre: "Etiquetado erróneo", valor: "5" },
];

export default function ParetoDefectos() {
  const [filas, setFilas] = useState(FILAS_INICIALES);
  const [mostrar, setMostrar] = useState(false);
  const [aviso, setAviso] = useState("");

  function agregarFila() {
    if (filas.length >= MAX_FILAS_GRATIS) {
      setAviso("Límite de 8 categorías en la versión gratuita. Premium permite categorías ilimitadas.");
      return;
    }
    setFilas((prev) => [...prev, { nombre: "", valor: "" }]);
  }

  function actualizarFila(i, campo, valor) {
    setFilas((prev) => prev.map((f, idx) => (idx === i ? { ...f, [campo]: valor } : f)));
  }

  function eliminarFila(i) {
    setFilas((prev) => prev.filter((_, idx) => idx !== i));
  }

  const { datos, causas80, total } = useMemo(() => {
    const validos = filas
      .map((f) => ({ nombre: f.nombre.trim(), valor: parseFloat(f.valor) || 0 }))
      .filter((f) => f.nombre && f.valor > 0)
      .sort((a, b) => b.valor - a.valor);

    const total = validos.reduce((s, d) => s + d.valor, 0);
    let acumulado = 0;
    let causas80 = 0;
    let alcanzado80 = false;

    const datos = validos.map((d) => {
      acumulado += d.valor;
      const pct = total > 0 ? (d.valor / total) * 100 : 0;
      const pctAcum = total > 0 ? (acumulado / total) * 100 : 0;
      if (!alcanzado80) causas80++;
      if (pctAcum >= 80 && !alcanzado80) alcanzado80 = true;
      return { ...d, pct, pctAcum };
    });

    return { datos, causas80, total };
  }, [filas]);

  function calcular() {
    if (datos.length === 0) return;
    setMostrar(true);
  }

  return (
    <div className="rounded-2xl border border-gold/10 bg-surface p-6 md:p-8">
      <div className="space-y-2.5">
        {filas.map((f, i) => (
          <div key={i} className="flex gap-2.5">
            <input
              type="text"
              placeholder="Tipo de defecto"
              value={f.nombre}
              onChange={(e) => actualizarFila(i, "nombre", e.target.value)}
              className="flex-[2] rounded-xl border border-gold/15 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
            <input
              type="number"
              min="0"
              placeholder="Cantidad"
              value={f.valor}
              onChange={(e) => actualizarFila(i, "valor", e.target.value)}
              className="flex-1 rounded-xl border border-gold/15 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
            <button onClick={() => eliminarFila(i)} className="px-2 text-cream/70 hover:text-red-600" aria-label="Eliminar fila">
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          onClick={agregarFila}
          className="rounded-full border border-gold/15 px-5 py-2.5 text-sm font-semibold text-cream hover:border-gold/60 transition-colors"
        >
          + Agregar defecto
        </button>
        <button
          onClick={calcular}
          className="rounded-full bg-coal px-7 py-2.5 text-sm font-semibold text-gold hover:bg-ink transition-colors"
        >
          Calcular Pareto
        </button>
      </div>

      {aviso && <p className="mt-3 text-sm text-amber-700">{aviso}</p>}

      {mostrar && datos.length > 0 && (
        <div className="mt-8 space-y-5">
          <div className="rounded-xl bg-gold/10 border border-gold/40 p-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em]" style={{ color: "#9c7a10" }}>
              Causas que explican el 80% de los defectos
            </span>
            <p className="mt-2 font-display text-2xl font-bold text-cream">
              {causas80} {causas80 === 1 ? "causa" : "causas"} de {datos.length}
            </p>
          </div>

          <div className="rounded-xl border border-gold/10 p-4" style={{ height: 320 }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={datos} margin={{ top: 10, right: 10, left: -20, bottom: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="nombre" tick={{ fontSize: 10 }} angle={-25} textAnchor="end" interval={0} />
                <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
                <YAxis yAxisId="right" orientation="right" domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <ReferenceLine yAxisId="right" y={80} stroke="#B3261E" strokeDasharray="5 4" label={{ value: "80%", fill: "#B3261E", fontSize: 11, position: "right" }} />
                <Bar yAxisId="left" dataKey="valor" fill="#D4A017" radius={[4, 4, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="pctAcum" stroke="#0F0D0A" strokeWidth={2} dot={{ r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[13px] border-collapse">
              <thead>
                <tr className="border-b-2 border-gold/10 text-left">
                  <th className="py-2 pr-3">Defecto</th>
                  <th className="py-2 pr-3 text-right">Cant.</th>
                  <th className="py-2 pr-3 text-right">%</th>
                  <th className="py-2 text-right">% Acum.</th>
                </tr>
              </thead>
              <tbody>
                {datos.map((d, i) => (
                  <tr key={i} className="border-b border-ink/5">
                    <td className="py-2 pr-3">{d.nombre}</td>
                    <td className="py-2 pr-3 text-right">{d.valor}</td>
                    <td className="py-2 pr-3 text-right">{d.pct.toFixed(1)}%</td>
                    <td className="py-2 text-right">{d.pctAcum.toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
