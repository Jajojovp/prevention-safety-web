"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) setVisible(true);
  }, []);

  const acceptAll = () => {
    localStorage.setItem("cookie_consent", "all");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 9999,
      background: "#201C14", borderTop: "1px solid rgba(212,160,23,0.15)",
      padding: "16px 24px", display: "flex", flexWrap: "wrap",
      alignItems: "center", justifyContent: "space-between", gap: 12
    }}>
      <p style={{ color: "#C8B080", fontSize: 13, margin: 0, flex: 1, minWidth: 260 }}>
        Usamos cookies para mejorar tu experiencia en nuestro sitio. 
        Al continuar navegando, aceptas nuestra{" "}
        <Link href="/privacidad" style={{ color: "#D4A017", textDecoration: "underline" }}>
          política de privacidad
        </Link>.
      </p>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={acceptAll} style={{
          padding: "8px 20px", background: "#D4A017", border: "none",
          borderRadius: 8, color: "#0F0D0A", fontWeight: 600, fontSize: 13, cursor: "pointer"
        }}>
          Aceptar
        </button>
        <button onClick={acceptAll} style={{
          padding: "8px 20px", background: "transparent", border: "1px solid rgba(212,160,23,0.3)",
          borderRadius: 8, color: "#C8B080", fontSize: 13, cursor: "pointer"
        }}>
          Configurar
        </button>
      </div>
    </div>
  );
}
