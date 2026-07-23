# Prevention & Safety — Sitio Web

> Plataforma web integral de prevención de riesgos laborales: blog especializado + 53 micro aplicaciones SST gratuitas + landings de productos premium.

---

## ¿Qué es?

Prevention & Safety es un ecosistema digital diseñado para la industria chilena que unifica **conocimiento, herramientas y soluciones** en prevención de riesgos laborales en un solo lugar.

### Pilares del ecosistema

| Pilar | Descripción |
|-------|-------------|
| **Conocimiento** | Blog con artículos especializados en SST, normativa chilena (Ley 16.744, DS 44), ISO 45001/14001/9001/27001, psicosocial, ambiental y tecnología |
| **Herramientas** | 53 micro aplicaciones gratuitas: calculadoras SST, generadores, simuladores de auditoría ISO, directorios filtrables, verificadores normativos |
| **Soluciones** | Landings de productos premium: SafetyPro SaaS (gestión SGI multi-ISO) y App Android con 7 agentes IA |

---

## Stack técnico

- **Framework:** Next.js 15.5.18 (App Router)
- **UI:** React 18 + Tailwind CSS 3
- **Gráficos:** Recharts
- **SEO:** Sitemap dinámico, robots.txt, datos estructurados JSON-LD (Schema.org)
- **Monetización:** Google AdSense (client ID `ca-pub-5762937947172696`)
- **Seguridad:** CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Permissions-Policy, Referrer-Policy
- **Dependencias:** 0 vulnerabilidades conocidas (npm audit)

---

## Problemáticas identificadas y soluciones aplicadas

### 1. Next.js 14 sin soporte (fin de vida octubre 2025)
- **Problema:** La versión 14 llegó a fin de soporte con varios CVEs de severidad alta sin parche disponible en esa rama.
- **Solución:** Migración a Next.js 15.5.18. Build limpio — 133 páginas estáticas generadas sin cambios de código.

### 2. Ausencia de SEO técnico
- **Problema:** El sitio no tenía `robots.txt` ni `sitemap.xml` — problema crítico para indexación en buscadores.
- **Solución:** Implementación de `app/robots.js` y `app/sitemap.js` (convención App Router) que se regeneran automáticamente con cada build incluyendo las 53 herramientas y 10 artículos. Datos estructurados JSON-LD de tipo Organization agregados al layout raíz.

### 3. Vulnerabilidades en dependencias
- **Problema:** `npm audit` reportaba 5 vulnerabilidades (algunas altas) en `sharp` y `postcss`.
- **Solución:** Versiones forzadas vía `overrides` en `package.json`. `npm audit` → 0 vulnerabilidades.

### 4. Generadores IA con texto fijo (sin uso real del input)
- **Problema:** 7 herramientas marcadas como `aiPowered` devolvían un string de ejemplo sin procesar el input del usuario.
- **Solución:** Construcción de `lib/riskRules.js` — motor de reglas por palabras clave (altura, electricidad, químicos, espacios confinados, etc.) que detecta peligros reales del texto ingresado y devuelve controles sugeridos específicos.

### 5. Ausencia de headers de seguridad
- **Problema:** El sitio no aplicaba headers de seguridad HTTP, exponiéndolo a clickjacking, MIME-sniffing, y otras vulnerabilidades.
- **Solución:** Headers CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy y Permissions-Policy configurados en `next.config.mjs` para todas las rutas.

### 6. AdSense sin configurar
- **Problema:** El client ID de AdSense era de ejemplo, sin monetización real.
- **Solución:** Client ID real `ca-pub-5762937947172696` integrado vía `next/script` con estrategia `afterInteractive` en 53 fichas, 53 páginas de uso y 10 artículos.

### 7. Cifras normativas sin verificar
- **Problema:** Las cifras legales usadas en calculadoras (Ley 16.744, DS 44, factores GHG) no estaban validadas contra fuentes oficiales.
- **Solución:** Verificación contra fuentes SUSESO, Dirección del Trabajo, EPA y MITECO. Ajustes de transparencia agregados donde aplica.

---

## Inicio rápido

```bash
npm install
npm run build
npm start
```

Desarrollo:
```bash
npm run dev
```

Sirve en `http://localhost:3000`.

---

## Despliegue

Diseñado para **Vercel**. Detección automática de Next.js 15. Headers de seguridad aplicados desde `next.config.mjs`.

---

## Estado del proyecto

- 53 micro aplicaciones unificadas y funcionales
- 10 artículos de blog con SEO individual
- Generadores IA con motor de reglas real
- Cifras normativas verificadas
- AdSense real integrado
- Headers de seguridad y SEO técnico implementados
- Migrado a Next.js 15.5.18 (0 vulnerabilidades)

**Pendiente:** reemplazar `data-ad-slot` de ejemplo por IDs reales de AdSense.

---

*Prevention & Safety · Valdivia, Chile*
