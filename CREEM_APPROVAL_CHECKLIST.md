# 📋 Checklist de Aprobación de Creem & Integración de Pagos (Greta Studio)

Este checklist consolida todos los requisitos oficiales de **Creem Merchant of Record** junto con las tareas técnicas necesarias en `greta-studio-web` para pasar la revisión de cuenta y empezar a procesar pagos en vivo.

---

## 🏛️ 1. Requisitos Legales y de Cumplimiento (Creem Review)

- [x] **1.1 Página de Términos de Servicio (`/terms`):**
  - Crear la ruta `/terms` en `greta-studio-web/src/app/terms/page.tsx`.
  - Definir términos de licencia perpetua, política de reembolsos de bienes digitales y límites de dispositivos (2 para Pro, 5 para Studio).
  - Mantener paridad bilingüe (`es` y `en`).

- [x] **1.2 Página de Política de Privacidad (`/privacy`):**
  - Crear la ruta `/privacy` en `greta-studio-web/src/app/privacy/page.tsx`.
  - Especificar la arquitectura offline-first de Greta Studio (las fotos nunca se suben a la nube; el procesamiento es 100% local en Rust).
  - Detallar el manejo de datos de pago por parte de Creem (Merchant of Record) y datos de licencia en Supabase.

- [x] **1.3 Correo de Soporte Visible en el Footer (`Footer.tsx`):**
  - Añadir enlace visible `mailto:` de soporte en el pie de página de la web (debe coincidir con el correo de contacto registrado en Creem).
  - Enlazar `/terms` y `/privacy` en el footer junto a los derechos reservados.

---

## 🌐 2. Infraestructura y Dominio Oficial

- [ ] **2.1 Despliegue en Vercel con Dominio Propio:**
  - Desplegar la rama o build de producción en Vercel.
  - Conectar el dominio personalizado (`gretastudio.app`) y verificar SSL activo (Creem rechaza dominios temporales `.vercel.app`).

---

## 💳 3. Integración Técnica de Checkout y Webhook en Next.js

- [x] **3.1 Enlace de los Botones de Checkout (`Pricing.tsx`):**
  - Conectar el botón de **Greta Studio Pro** al checkout link de Creem con el cupón de $10 USD pre-aplicado ($29).
  - Conectar el botón de **Greta Studio Pack** al checkout link de Creem ($69).

- [x] **3.2 Endpoint Seguro de Webhook Creem + Entrega por Correo (`/api/webhooks/creem` & `email.ts`):**
  - Crear `src/app/api/webhooks/creem/route.ts` y `src/lib/email.ts`.
  - Verificar la firma criptográfica `creem-signature` usando HMAC-SHA256 con `CREEM_WEBHOOK_SECRET`.
  - Manejar el evento `checkout.completed`.
  - Generar la clave de licencia criptográfica `GRETA-XXXX-XXXX-CCCC`.
  - Insertar la licencia en la tabla `public.license_keys` de Supabase (`payment_source: 'creem'`, `max_seats: 2` o `5`).
  - Enviar automáticamente el correo transaccional con la clave y enlaces de descarga vía **Resend**.

- [x] **3.3 Página de Agradecimiento y Éxito (`/success`):**
  - Crear `src/app/success/page.tsx` con diseño Studio Dark.
  - Mostrar confirmación de compra, instrucciones para descargar la app y activar la licencia recibida por correo.

- [ ] **3.4 Variables de Entorno en Producción (`.env.local` y Vercel):**
  - Configurar `CREEM_API_KEY`, `CREEM_WEBHOOK_SECRET`, `GRETA_KEYGEN_SECRET`, `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY` y `RESEND_FROM_EMAIL`.

---

## 🚀 4. Envío a Revisión Final en Creem

- [ ] **4.1 Verificación de Enlaces Vivos:**
  - Probar que los botones de la web abran el checkout de Creem sin errores 404 ni redirecciones rotas.
- [ ] **4.2 Enviar Formulario de Aprobación en Creem Dashboard:**
  - Enviar la solicitud con la URL `https://gretastudio.app` una vez que todo el checklist esté completado.
