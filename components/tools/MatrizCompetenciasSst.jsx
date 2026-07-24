"use client";

import { useState, useMemo } from "react";

const MAX_FILAS_GRATIS = 6;

const FILAS_INICIALES = [
  { nombre: "Conocimiento de la Ley 16.744 y reglamentos asociados", req: "3", act: "2" },
  { nombre: "Elaboración de matrices de riesgo (IPER)", req: "4", act: "3" },
  { nombre: "Investigación de accidentes (5 porqués, árbol de causas)", req: "3", act: "2" },
  { nombre: "Capacitación y liderazgo con trabajadores en terreno", req: "4", act: "4" },
  { nombre: "Manejo de indicadores SST (TRIR, LTIFR, etc.)", req: "3", act: "2" },
];

export default function MatrizCompetenciasSst() {
  const [cargo, setCargo] = useState("Prevencionista de Riesgos");
  const [filas, setFilas] = useState(FILAS_INICIALES);
  const [mostrar, setMostrar] = useState(false);
  const [aviso, setAviso] = useState("");

  function agregarFila() {
    if (filas.length >= MAX_FILAS_GRATIS) {
      setAviso("Límite de 6 competencias en la versión gratuita. Premium permite competencias ilimitadas.");
      return;
    }
    setFilas((prev) => [...prev, { nombre: "", req: "3", act: "3" }]);
  }

  function actualizarFila(i, campo, valor) {
    setFilas((prev) => prev.map((f, idx) => (idx === i ? { ...f, [campo]: valor } : f)));
  }

  function eliminarFila(i) {
    setFilas((prev) => prev.filter((_, idx) => idx !== i));
  }

  const { datos, pct } = useMemo(() => {
    const validos = filas
      .filter((f) => f.nombre.trim())
      .map((f) => {
        const req = Number(f.req);
        const act = Number(f.act);
        return { nombre: f.nombre.trim(), req, act, brecha: req - act };
      });
    const totalReq = validos.reduce((s, d) => s + d.req, 0);
    const totalAct = validos.reduce((s, d) => s + Math.min(d.act, d.req), 0);
    const pct = totalReq > 0 ? (totalAct / totalReq) * 100 : 0;
    return { datos: validos, pct };
  }, [filas]);

  function calcular() {
    if (datos.length === 0) return;
    setMostrar(true);
  }

  return (
    <div className="rounded-2xl border border-gold/10 bg-surface p-6 md:p-8">
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-cream">Nombre del cargo</span>
        <input
          type="text"
          value={cargo}
          onChange={(e) => setCargo(e.target.value)}
          className="rounded-xl border border-gold/15 px-4 py-2.5 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
        />
      </label>

      <div className="mt-5 space-y-2.5">
        {filas.map((f, i) => (
          <div key={i} className="flex flex-wrap items-center gap-2.5">
            <input
              type="text"
              placeholder="Competencia"
              value={f.nombre}
              onChange={(e) => actualizarFila(i, "nombre", e.target.value)}
              className="flex-[2] min-w-[200px] rounded-xl border border-gold/15 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
            <select
              value={f.req}
              onChange={(e) => actualizarFila(i, "req", e.target.value)}
              className="rounded-xl border border-gold/15 px-3 py-2.5 text-sm bg-surface"
            >
              {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>Requerido: {n}</option>)}
            </select>
            <select
              value={f.act}
              onChange={(e) => actualizarFila(i, "act", e.target.value)}
              className="rounded-xl border border-gold/15 px-3 py-2.5 text-sm bg-surface"
            >
              {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>Actual: {n}</option>)}
            </select>
            <button onClick={() => eliminarFila(i)} className="px-2 text-cream/70 hover:text-red-600" aria-label="Eliminar fila">✕</button>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button onClick={agregarFila} className="rounded-full border border-gold/15 px-5 py-2.5 text-sm font-semibold text-cream hover:border-gold/60 transition-colors">
          + Agregar competencia
        </button>
        <button onClick={calcular} className="rounded-full bg-coal px-7 py-2.5 text-sm font-semibold text-gold hover:bg-ink transition-colors">
          Calcular brechas
        </button>
      </div>

      {aviso && <p className="mt-3 text-sm text-amber-700">{aviso}</p>}

      {mostrar && datos.length > 0 && (
        <div className="mt-8 space-y-4">
          <div className="rounded-xl bg-gold/10 border border-gold/40 p-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em]" style={{ color: "#9c7a10" }}>
              Cumplimiento del perfil — {cargo}
            </span>
            <p className="mt-2 font-display text-2xl font-bold text-cream">{pct.toFixed(0)}%</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[13px] border-collapse">
              <thead>
                <tr className="border-b-2 border-gold/10 text-left">
                  <th className="py-2 pr-3">Competencia</th>
                  <th className="py-2 pr-3 text-right">Requerido</th>
                  <th className="py-2 pr-3 text-right">Actual</th>
                  <th className="py-2 text-right">Brecha</th>
                </tr>
              </thead>
              <tbody>
                {datos.map((d, i) => (
                  <tr key={i} className="border-b border-ink/5">
                    <td className="py-2 pr-3">{d.nombre}</td>
                    <td className="py-2 pr-3 text-right">{d.req}</td>
                    <td className="py-2 pr-3 text-right">{d.act}</td>
                    <td className={`py-2 text-right font-semibold ${d.brecha > 0 ? "text-red-600" : "text-green-600"}`}>
                      {d.brecha > 0 ? `-${d.brecha}` : "OK"}
                    </td>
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
