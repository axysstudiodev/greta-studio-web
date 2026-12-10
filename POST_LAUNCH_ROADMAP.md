# 🚀 Greta Studio Web — Post-Launch Roadmap: SEO & Observabilidad

> **Estado:** Pendiente (para ejecutar tras la aprobación de Creem / lanzamiento oficial).  
> **Repositorio:** `greta-studio-web` (`https://gretastudio.app`)

---

## 🔍 1. Google Search Console & Posicionamiento SEO (Primeros Resultados)

### 1.1 Verificación e Indexación en Google Search Console

- [x] **Alta de propiedad:** Registrar la propiedad de dominio `gretastudio.app` en [Google Search Console](https://search.google.com/search-console) mediante verificación por registro DNS `TXT` en Cloudflare.
- [x] **Envío de Sitemap:** Enviar `https://gretastudio.app/sitemap.xml` y pedir indexación de `/` y `/es`.
- [ ] **Inspección de URL & Rich Results:** Validar con _Rich Results Test_ el bloque JSON-LD `SoftwareApplication` ya presente en `layout.tsx` (`offers`, `operatingSystem`, `PhotographyApplication`).

### 1.2 Estrategia para Posicionar en los Primeros Resultados

- [x] **Auditoría SEO On-Page (skill `seo`):**
  - Revisar `<h1>`, `<h2>`, densidad de palabras clave de alta intención (_"batch watermark software for photographers"_, _"marca de agua por lotes para fotógrafos"_, _"photo watermarking app Windows Mac offline"_), etiquetas `<meta>` / Open Graph, bloqueo `/success` en `robots.ts` y esquemas JSON-LD enriquecidos (`SoftwareApplication` + `Organization` + `FAQPage`).
- [x] **Soporte SEO Multilingüe Real (`hreflang` + rutas `/` y `/es`):**
  - Añadidas rutas estáticas pre-renderizadas en español (`/es`, `/es/terms`, `/es/privacy`) junto a las inglesas (`/`, `/terms`, `/privacy`), etiquetas `canonical` y `hreflang` bidireccionales (`en`, `es`, `x-default`) y `sitemap.xml` multilingüe.
- [x] **Core Web Vitals & Performance:**
  - Medidos LCP, CLS e INP en PageSpeed Insights (`Accessibility/Best Practices/SEO: 100`, `Desktop: 94`, `Mobile: 75` por peso de SVGs/imágenes). Optimizados logos/icono a `.webp` (~98% más ligeros), `sizes` y `fetchPriority="high"` en Hero. _(Pendiente re-medir tras deploy)_.
- [ ] **Estrategia de Contenido & Backlinks (Off-Page):**
  - Páginas de comparación/casos de uso específicos (ej. _Lightroom vs Greta Studio para marcas de agua masivas_), directorios de software indie (Product Hunt, AlternativeTo, BetaList) y enlaces desde GitHub Releases y redes de Covado Labs.

---

## 📊 2. Evaluación de Observabilidad: Better Stack, Sentry y Umami

Evaluar qué herramientas realmente aportan valor sin inflar costos ni comprometer la filosofía _privacy-first_ de Greta Studio:

| Herramienta         | Qué resuelve                                                                                                              | ¿Es necesaria ahora?        | Veredicto preliminar                                                                                                                                                                                          |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------ | :-------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Umami Analytics** | Analítica web ligera, sin cookies invasivas, GDPR-friendly (visitas, clics en descarga, origen de tráfico, conversiones). | 🟡 Muy recomendable         | Ideal para medir cuántos visitantes llegan a `gretastudio.app`, qué idioma usan y cuántos hacen clic en Descargar o Comprar Pro sin necesitar banner de cookies.                                              |
| **Sentry**          | Monitoreo de errores JS en tiempo real y fallos en API Routes (`/api/checkout`, `/api/webhooks/creem`, `/api/download`).  | 🟡 Recomendable (Free tier) | Muy útil en las rutas críticas de pagos y webhooks para enterarse al instante si Creem, Resend o Supabase fallan en producción.                                                                               |
| **Better Stack**    | Monitoreo de _uptime_ (pings cada X min) + logs centralizados + página de estado (`status.gretastudio.app`).              | 🟢 Opcional / Secundaria    | Vercel ya ofrece logs básicos y alta disponibilidad; Better Stack (Free tier) sirve principalmente para recibir alerta inmediata por correo/Slack si `gretastudio.app` o `/api/pricing-status` llegan a caer. |

### Checklist de Decisión e Implementación

- [x] Revisar los planes gratuitos vigentes de **Umami** (Cloud vs self-hosted), **Sentry** (Developer Free) y **Better Stack** (Free Uptime Monitor).
- [x] Decidir cuáles se activan en `greta-studio-web`: elegido **Umami Analytics** (cookie-free, `< 2 KB`), dejando Sentry y Better Stack como opcionales sin peso extra en el bundle.
- [x] Integrar **Umami** en código (`UmamiAnalytics.tsx` + eventos `download_installer`, `begin_checkout`, `hero_try_custom_logo`) y actualizar la Política de Privacidad (`/privacy` y `/es/privacy`). _(Activo en producción con `NEXT_PUBLIC_UMAMI_WEBSITE_ID` en Vercel)_.

---

## 📣 3. Plan de Marketing y Adquisición de Usuarios

- [ ] **Lanzamiento en Directorios & Comunidades Indie:** Product Hunt, AlternativeTo, Indie Hackers, Hacker News (_Show HN_), Reddit (`r/photography`, `r/weddingphotography`, `r/sportsphotography`).
- [ ] **Demostraciones Cortas de Alto Impacto (Reels / TikTok / Shorts):** Videos de 15–30s mostrando 500–2,000 fotos procesadas en segundos con auto-contraste y cintillo de patrocinadores frente a herramientas lentas.
- [ ] **Outreach Directo B2B (Nicho Deportes & Eventos):** Contacto con organizadores de maratones, torneos, ligas y agencias fotográficas usando el gancho de _Sponsor Ribbon_ + _Studio Pack (5 equipos)_ + prueba gratuita sin tarjeta.
- [ ] **Campaña de Lanzamiento "Primeros 100" (`GRETAOPENING`):** Copy, calendario de publicaciones y programa de afiliados/referidos en Creem para fotógrafos creadores de contenido.
