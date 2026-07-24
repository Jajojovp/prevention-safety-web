"use client";

import { useState, useMemo } from "react";

export default function WidgetCalculadoraTrir() {
  const [incidentes, setIncidentes] = useState("");
  const [horas, setHoras] = useState("");
  const [mostrar, setMostrar] = useState(false);
  const [copiado, setCopiado] = useState(false);

  const resultado = useMemo(() => {
    const inc = Number(incidentes) || 0;
    const hh = Number(horas) || 0;
    if (hh <= 0) return null;
    const trir = (inc * 200000) / hh;
    let interpretacion;
    if (trir === 0) interpretacion = "Sin incidentes registrables en el período.";
    else if (trir < 1) interpretacion = "Desempeño destacado frente al promedio de industria.";
    else if (trir < 3) interpretacion = "Desempeño dentro de rangos habituales de industria.";
    else interpretacion = "TRIR elevado; conviene revisar causas raíz de los incidentes.";
    return { trir, interpretacion };
  }, [incidentes, horas]);

  const codigoEmbed = `<!-- Widget Calculadora TRIR — Prevention & Safety (versión gratuita, con marca de agua) -->
<iframe
  src="https://preventionandsafety.com/widgets/trir-embed.html"
  width="100%"
  height="420"
  style="border:1px solid #E7DCC2;border-radius:14px;"
  loading="lazy"
  title="Calculadora TRIR — Prevention & Safety">
</iframe>`;

  function calcular() {
    if (Number(horas) > 0) setMostrar(true);
  }

  async function copiarCodigo() {
    try {
      await navigator.clipboard.writeText(codigoEmbed);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      // silencioso: el textarea sigue disponible para copiar manualmente
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gold/10 bg-surface p-6 md:p-8">
        <p className="text-sm text-cream/70 -mt-1 mb-5">
          Prueba la calculadora abajo. Cuando quieras insertarla en tu propio sitio, copia el código generado.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-cream">N° de incidentes registrables</span>
            <input
              type="number" min="0" placeholder="Ej: 4"
              value={incidentes} onChange={(e) => setIncidentes(e.target.value)}
              className="rounded-xl border border-gold/15 px-4 py-3 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-cream">Horas hombre trabajadas</span>
            <input
              type="number" min="0" placeholder="Ej: 480000"
              value={horas} onChange={(e) => setHoras(e.target.value)}
              className="rounded-xl border border-gold/15 px-4 py-3 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
          </label>
        </div>
        <button onClick={calcular} className="mt-5 rounded-full bg-coal px-7 py-3.5 font-semibold text-gold hover:bg-ink transition-colors">
          Calcular TRIR
        </button>

        {mostrar && resultado && (
          <div className="mt-6 rounded-xl bg-gold/10 border border-gold/40 p-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em]" style={{ color: "#9c7a10" }}>TRIR</span>
            <p className="mt-2 font-display text-2xl font-bold text-cream">{resultado.trir.toFixed(2)}</p>
            <p className="mt-1 text-xs text-cream/70 font-mono">(Incidentes × 200.000) / Horas hombre</p>
            <p className="mt-2 text-sm text-cream/70">{resultado.interpretacion}</p>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-gold/10 bg-surface p-6 md:p-8">
        <h3 className="font-display font-bold text-cream">📋 Código para embeber este widget en tu sitio</h3>
        <p className="mt-1.5 text-[13px] text-cream/70">
          Copia y pega este fragmento donde quieras que aparezca la calculadora. La versión gratuita muestra la marca
          &ldquo;Powered by Prevention &amp; Safety&rdquo;.
        </p>
        <textarea
          readOnly
          value={codigoEmbed}
          className="mt-4 w-full h-28 rounded-xl border border-gold/15 bg-coal px-4 py-3 font-mono text-xs"
        />
        <button onClick={copiarCodigo} className="mt-3 rounded-full bg-coal px-6 py-2.5 text-sm font-semibold text-gold hover:bg-ink transition-colors">
          {copiado ? "¡Copiado!" : "Copiar código"}
        </button>
        <p className="mt-3 text-xs text-cream/70">
          Premium: elimina la marca de agua, personaliza el color de acento y accede a analítica de uso del widget.
        </p>
      </div>
    </div>
  );
}
