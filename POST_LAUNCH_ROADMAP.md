# 🚀 Greta Studio Web — Post-Launch Roadmap: SEO & Observabilidad

> **Estado:** Pendiente (para ejecutar tras la aprobación de Creem / lanzamiento oficial).  
> **Repositorio:** `greta-studio-web` (`https://gretastudio.app`)

---

## 🔍 1. Google Search Console & Posicionamiento SEO (Primeros Resultados)

### 1.1 Verificación e Indexación en Google Search Console
- [ ] **Alta de propiedad:** Registrar la propiedad de dominio `gretastudio.app` en [Google Search Console](https://search.google.com/search-console) mediante verificación por registro DNS `TXT` en Cloudflare.
- [ ] **Envío de Sitemap:** Enviar `https://gretastudio.app/sitemap.xml` y validar que `/`, `/terms` y `/privacy` estén indexados sin errores ni bloqueos en `robots.txt`.
- [ ] **Inspección de URL & Rich Results:** Validar con *Rich Results Test* el bloque JSON-LD `SoftwareApplication` ya presente en `layout.tsx` (`offers`, `operatingSystem`, `PhotographyApplication`).

### 1.2 Estrategia para Posicionar en los Primeros Resultados
- [ ] **Auditoría SEO On-Page (skill `seo`):**
  - Revisar `<h1>`, `<h2>`, densidad de palabras clave de alta intención (*"batch watermark software for photographers"*, *"marca de agua por lotes para fotógrafos"*, *"photo watermarking app Windows Mac offline"*) y etiquetas `<meta>` / Open Graph.
- [ ] **Soporte SEO Multilingüe Real (`hreflang` + rutas `/es` y `/en` o landing pages por idioma):**
  - *Hallazgo importante:* Actualmente la web usa `localStorage` en cliente para cambiar entre ES y EN, por lo que Googlebot solo indexa la versión inicial en inglés (`lang="en"`). Evaluar añadir rutas indexables (`/es` y `/en`) o páginas dedicadas por nicho (deportes, bodas, agencias) para rankear en búsquedas tanto en español como en inglés.
- [ ] **Core Web Vitals & Performance:**
  - Medir LCP, CLS e INP con PageSpeed Insights sobre `https://gretastudio.app`.
- [ ] **Estrategia de Contenido & Backlinks (Off-Page):**
  - Páginas de comparación/casos de uso específicos (ej. *Lightroom vs Greta Studio para marcas de agua masivas*), directorios de software indie (Product Hunt, AlternativeTo, BetaList) y enlaces desde GitHub Releases y redes de Covado Labs.

---

## 📊 2. Evaluación de Observabilidad: Better Stack, Sentry y Umami

Evaluar qué herramientas realmente aportan valor sin inflar costos ni comprometer la filosofía *privacy-first* de Greta Studio:

| Herramienta | Qué resuelve | ¿Es necesaria ahora? | Veredicto preliminar |
| :--- | :--- | :--- | :--- |
| **Umami Analytics** | Analítica web ligera, sin cookies invasivas, GDPR-friendly (visitas, clics en descarga, origen de tráfico, conversiones). | 🟡 Muy recomendable | Ideal para medir cuántos visitantes llegan a `gretastudio.app`, qué idioma usan y cuántos hacen clic en Descargar o Comprar Pro sin necesitar banner de cookies. |
| **Sentry** | Monitoreo de errores JS en tiempo real y fallos en API Routes (`/api/checkout`, `/api/webhooks/creem`, `/api/download`). | 🟡 Recomendable (Free tier) | Muy útil en las rutas críticas de pagos y webhooks para enterarse al instante si Creem, Resend o Supabase fallan en producción. |
| **Better Stack** | Monitoreo de *uptime* (pings cada X min) + logs centralizados + página de estado (`status.gretastudio.app`). | 🟢 Opcional / Secundaria | Vercel ya ofrece logs básicos y alta disponibilidad; Better Stack (Free tier) sirve principalmente para recibir alerta inmediata por correo/Slack si `gretastudio.app` o `/api/pricing-status` llegan a caer. |

### Checklist de Decisión e Implementación
- [ ] Revisar los planes gratuitos vigentes de **Umami** (Cloud vs self-hosted), **Sentry** (Developer Free) y **Better Stack** (Free Uptime Monitor).
- [ ] Decidir cuáles se activan en `greta-studio-web` (y si alguno aplica también a `greta-studio-app` respetando cero telemetría invasiva).
- [ ] Integrar las elegidas en producción y actualizar la Política de Privacidad (`/privacy`) si se añade analítica web.
