# Changelog

All notable changes to `greta-studio-web` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.1.1] - 2026-12-09

### Changed
- **Web Performance & LCP Optimization (`GRETA-26`):**
  - Generated compressed WebP web variants for brand marks and app icon (`gretastudio_light.webp` `31.2 KB`, `gretastudio_dark.webp` `27.0 KB`, `gretastudio_app_icon.webp` `7.4 KB` — ~98% smaller than the original 1.6 MB SVGs / 621 KB PNG).
  - Added responsive `sizes`, `fetchPriority="high"` on the `Hero.tsx` LCP image, and explicit `width`/`height` attributes across `Hero.tsx`, `Navbar.tsx`, `Footer.tsx`, `BentoFeatures.tsx`, `AppShowcase.tsx`, and `not-found.tsx`.
- **Tag-Gated Production Deployments (`.github/workflows/deploy-on-tag.yml`):**
  - Added GitHub Actions workflow to trigger Vercel production deployments strictly on `v*` release tags (`VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`).

## [1.1.0] - 2026-12-08

### Added
- **Multilingual SEO (`hreflang` `/es` Routes), Rich Structured Data & Cookie-Free Umami Analytics (`GRETA-25`):**
  - Added dedicated Spanish pre-rendered routes (`/es`, `/es/terms`, `/es/privacy`) alongside English canonical routes (`/`, `/terms`, `/privacy`) with bidirectional `hreflang` (`en`, `es`, `x-default`), localized `keywords`, and route-aware navigation in `I18nProvider.tsx`, `Navbar.tsx`, `Footer.tsx`, and `LegalDocumentView.tsx`.
  - Enriched JSON-LD structured data (`src/lib/seo.ts`) with localized `SoftwareApplication` (`Covado Labs` publisher + support contact point) and `FAQPage` schemas on both `/` and `/es`, added `noindex` protection on `/success`, and expanded `sitemap.ts` with `alternates.languages`.
  - Integrated privacy-first, cookie-free Umami Analytics (`UmamiAnalytics.tsx`, `src/lib/analytics.ts`) tracking `download_installer`, `begin_checkout`, and `hero_try_custom_logo` conversion events, added `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` support in `layout.tsx`, and updated `/privacy` (`en.json`, `es.json`).

## [1.0.0] - 2026-12-06

### Added
- **Design Audit Phases 4 & 5 — Strict i18n Parity, Interactive Showcase & Micro-Interactions (`GRETA-24`):**
  - **Phase 4 (`AppShowcase.tsx`, `Hero.tsx`, `Navbar.tsx`):** Localized all remaining hardcoded strings (`showcase.app.exportMeta`) and image `alt` attributes across `Hero.tsx` and `AppShowcase.tsx` in `en.json` and `es.json`; converted the 3 step pills in `AppShowcase.tsx` into tactile interactive buttons (`min-h-9`, `aria-pressed`, `text-[#9CA3AF]` WCAG AA contrast) with hover pause and `prefers-reduced-motion` JS timer awareness; added a compact mobile summary strip (`md:hidden`) for active Light/Dark logo and 9-point anchor state; and upgraded the mobile drawer in `Navbar.tsx` to a smooth CSS Grid `0fr -> 1fr` transition (`180ms cubic-bezier(0.16, 1, 0.3, 1)`).
  - **Phase 5 (`Hero.tsx`, `UseCases.tsx`, `DownloadSection.tsx`):** Coupled the Hero comparison `<input type="range" className="peer">` with the divider handle for `peer-hover:scale-110`, `peer-active:scale-95`, and `peer-focus-visible` ring feedback (`150ms cubic-bezier(0.16, 1, 0.3, 1)`); added a dedicated editorial `useCases.subtitle` in `en.json` and `es.json`; and added immediate download confirmation feedback (`startingDownload` + auto-expanding first-time OS install guide) in `DownloadSection.tsx`.
- **Creem Merchant of Record Checkout, Automated Licensing Webhook & Legal Compliance (`GRETA-23`):**
  - Added bilingual `/terms` and `/privacy` routes (`LegalDocumentView.tsx`), support contact (`support@gretastudio.app`) and legal links in `Footer.tsx`, and first-time Windows SmartScreen / macOS Gatekeeper installation guidance in `DownloadSection.tsx` and `FAQ.tsx`.
  - Added `/api/checkout`, `/api/pricing-status`, `/api/license-lookup`, and `/api/webhooks/creem` with constant-time HMAC-SHA256 `creem-signature` verification, idempotent `GRETA-XXXX-XXXX-CCCC` license key provisioning in Supabase, live 100-spot `GRETAOPENING` early-bird pricing sync across `Hero.tsx` and `Pricing.tsx`, post-checkout `/success` confirmation page, and bilingual transactional license delivery emails via Resend (`src/lib/email.ts`).
- **Design Audit Phase 3 — CRO, OS Detection & Technical SEO (`GRETA-21`):**
  - Added client-side OS detection in `DownloadSection.tsx` to highlight the matching Windows or macOS installer with a localized *"Recommended for your device"* badge.
  - Added localized trust & instant-delivery note in `Pricing.tsx`.
  - Removed technical jargon from `layout.tsx` metadata, added dedicated 1200x630 Open Graph & Twitter banner (`og-image.jpg`), injected `SoftwareApplication` JSON-LD structured data, synchronized `document.title` with `I18nProvider.tsx`, and added `robots.ts`, `sitemap.ts`, and a Studio Dark `not-found.tsx` page.
  - Added global `cursor: pointer` rule for interactive buttons in `globals.css`, localized tagline refinement for professional photographers, and added a micro-animated back-to-top button in `Footer.tsx`.
- **Design Audit Phase 2 — Visual Craft, Motion & Mobile Parity (`GRETA-21`):**
  - Clamped the `Hero.tsx` comparison slider handle (`clamp(16px, ..., calc(100% - 16px))`) to prevent edge clipping at `0%`/`100%` and surfaced a compact mobile drag hint pill.
  - Added a mobile summary bar in `AppShowcase.tsx` (`md:hidden`) displaying active Light/Dark logo state and live 9-point anchor transitions, plus alternating `bg-[#101217]/80` surface depth across `AppShowcase`, `UseCases`, and `FAQ`.
  - Upgraded `FAQ.tsx` accordion to smooth CSS Grid `0fr -> 1fr` transitions (`200ms cubic-bezier(0.16, 1, 0.3, 1)`).
- **Design Audit Phase 1 — WCAG 2.2 Accessibility & Mobile Navigation (`GRETA-21`):**
  - Added accessible responsive mobile navigation drawer in `Navbar.tsx` (`aria-expanded`, `Escape` dismissal, `44px` touch targets, localized labels in `en.json` / `es.json`).
  - Upgraded secondary text contrast to WCAG 2.2 AA (`≥ 4.5:1`) across `Hero.tsx`, `BentoFeatures.tsx`, `Pricing.tsx`, and `Footer.tsx`, standardized `focus-visible` rings, added `scroll-mt-16` to all anchored sections, increased mobile touch padding on `Hero.tsx` controls, and added `prefers-reduced-motion` support in `globals.css`.
- **High-Conversion Landing Redesign (`GRETA-19`):**
  - Upgraded `Hero.tsx` with a real editorial sports action photograph (`hero-sport-sample.jpg`), draggable Before/After comparison slider (`ORIGINAL` vs `GRETA PRO`), and live mode switcher (`Signature` with `gretastudio_light.svg`, `Pattern` with `DSC_0452` frosted vector capsule, and `Sponsor Ribbon`).
  - Replaced standard feature cards with an asymmetric 12-column `BentoFeatures.tsx` grid featuring a live auto-contrast split demonstration (`bento-portrait-sample.jpg` pairing `gretastudio_dark.svg` and `gretastudio_light.svg`), Rust + Rayon batch speed benchmark bar, proofing mesh preview, sponsor ribbon preview, and shortest-edge geometry visual.
  - Added `UseCases.tsx` targeting Sports & Marathons, Weddings & Events, and Studios & Agencies.
  - Added `FAQ.tsx` interactive accordion addressing one-time pricing, 30-day offline licensing, device seat transfers, and Apple Silicon / Windows 11 compatibility.
  - Added `AppShowcase.tsx` animated 3-step studio workspace preview faithfully recreating Greta Studio's 3-pane layout (`LeftSidebar`, live canvas + `BatchFilmstrip`, `RightInspector` with 9-point anchor grid, and animated 200-photo batch export progress).
  - Created `SponsorMarks.tsx` with 6 distinct Costa Rican butterfly genus athletic sponsor marks (`MORPHO`, `URANIA`, `CALIGO`, `DANAUS`, `ITHOMIA`, `ANARTIA`), added a delivery workflow strip below the Hero, and alternated 2-column visual rhythm across `UseCases.tsx` and `FAQ.tsx`.
  - Added `/api/download` route handler resolving the latest Windows (`.exe`) and macOS (`.dmg`) installer assets from `greta-studio-releases` for direct one-click browser downloads.
  - Added local browser-only custom logo & multi-sponsor (up to 6) live preview uploaders in `Hero.tsx` using `URL.createObjectURL` with automatic cleanup and reset.
  - Replaced technical jargon across `en.json` and `es.json` with photographer-oriented copy, enabled full `0%–100%` Hero comparison slider travel, and updated Watermark & 6-logo Sponsor Ribbon previews to use official Greta Studio SVG logo assets.
- **Initial Commercial Web Scaffold (`GRETA-18`):**
  - Initialized Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS v4 in Studio Dark (`#0D0E11`, `#15171C`) + Aperture Orange (`#F97316`) theme.
  - Implemented `I18nProvider.tsx` with automatic browser locale detection (`navigator.language`), `localStorage` persistence, and ES/EN toggle.
  - Added `Pricing.tsx` (`Free Trial $0`, `Greta Studio Pro $29`, `Studio Pack $69`), `DownloadSection.tsx` linked to `greta-studio-releases`, and `Footer.tsx`.
