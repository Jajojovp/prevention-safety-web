"use client";

import { useEffect, useRef } from "react";

/**
 * Espacio de anuncio Google AdSense reutilizable.
 * Colocar en: página de catálogo (entre filas de tarjetas), página de detalle
 * de cada herramienta (bajo la descripción) y página de uso (bajo el resultado).
 *
 * Client ID real de producción: ca-pub-5762937947172696.
 * PENDIENTE: reemplazar cada `data-ad-slot` de ejemplo (números repetidos como
 * "0000000000") por el ID de bloque de anuncio real creado en la consola de
 * AdSense para cada ubicación, una vez el sitio esté aprobado.
 */
export default function AdSlot({ slot = "0000000000", format = "auto", label = "Publicidad", className = "" }) {
  const insRef = useRef(null);

  useEffect(() => {
    try {
      if (window && window.adsbygoogle && insRef.current && !insRef.current.dataset.adsbygoogleStatus) {
        window.adsbygoogle.push({});
      }
    } catch (e) {
      // AdSense no disponible en este entorno (ej. desarrollo local) — no bloquear el render.
    }
  }, []);

  return (
    <div className={`w-full flex flex-col items-center gap-1 ${className}`}>
      <span className="text-[10px] uppercase tracking-[0.2em] text-ink-soft/60 font-mono">
        {label}
      </span>
      <ins
        ref={insRef}
        className="adsbygoogle block w-full"
        style={{ display: "block", minHeight: "90px" }}
        data-ad-client="ca-pub-5762937947172696"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
