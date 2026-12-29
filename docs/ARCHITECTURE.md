# Architecture Cache — Portfolio (`portfolio`)

## 1. Tech Stack & Runtime
- **Framework:** Next.js 16.4 (App Router, React 19.3, TypeScript 5)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`, CSS custom properties in `src/app/globals.css`)
- **Icons:** `lucide-react` (`^1.55.0`)
- **Design System:** DIN 6771 / ISO 5457 Technical Blueprint Sheet (`DESIGN.md`, `src/app/globals.css`)
- **Product & Surface Contracts:** `PRODUCT.md`, `.impeccable/surfaces/src-app-page-tsx.md`, `DESIGN.md`

## 2. Exact Commands (Silent-On-Success Compatible)
- **Typecheck:** `npx --no-install -p typescript tsc --noEmit --pretty false`
- **Build:** `npx --no-install next build`
- **Lint:** `npx --no-install eslint`
- **UI Detector:** `/Users/thiennguyen/.gemini/skills/impeccable/scripts/impeccable detect src`
- **UI Audit:** `python3 ~/.gemini/skills/ui-ux-pro-max/scripts/ui_audit.py src`

## 3. Directory & Route Map
- `src/app/layout.tsx` — Root layout loading display (`Archivo`), humanist sans (`Public Sans`), and technical monospace (`Fira Code`) fonts + metadata (`Java 21 Spring Boot, Go Microservices, Distributed Systems & Applied ML — Son Thien Nguyen (Hildesheim, Germany)`).
- `src/app/globals.css` — DIN 6771 / ISO 5457 Blueprint token system (`--cell`, `--paper`, `--ink`, `--cobalt`, `--vermilion`, `--rule`, custom `::selection`, focus ring, scrollbar, cross-hatch utilities).
- `src/app/page.tsx` — Main DIN Technical Blueprint Sheet portfolio surface: left coordinate rail with Download CV (PDF) CTA, availability banner, 6-system stage switcher with height-stabilized stacked panels (`[grid-area:1/1]` via `col-start-1 row-start-1`), telemetry proof column, slide-over spec drawer, 6 featured system specifications, additional team/research repository ledger, experience table, empirical SE research, and Contract-First Engineering methodology.
- `src/app/projects/trippulse/page.tsx` — TripPulse EU Multimodal Mobility Platform (4 Spring Boot 3.4 services, PARTIAL degradation, OpenAPI 3.0, 31 Vitest tests / 23 test files).
- `src/app/projects/ticket-booking/page.tsx` — Event Ticket Booking System v2 Distributed Saga (6 Go services, 5 PostgreSQL schemas, Redis 7 TTL leases, RabbitMQ DLX/DLQ, NGINX `auth_request`, OpenAPI 3.0.3 CI gate, 64 test files).
- `src/app/projects/researcher-cockpit/page.tsx` — Researcher Cockpit (JabRef JDK 25 + WebExtension, MERGED upstream PR `#14963`).
- `src/app/projects/deutsch-companion/page.tsx` — DeutschCompanion 4-Surface German Learning Ecosystem (Swift 6 + FastAPI + SQLite + PyMuPDF/Vision OCR + Manifest V3 + React 19, 56 test files).
- `src/app/projects/mlx-lora-reranker/page.tsx` — Offline Academic MLX LoRA & DeBERTa-v3 Neural Reranker (KeywordLocker multiset locks, 2-stage MLX → PyTorch MPS pipeline, 91 offline unit tests).
- `src/app/projects/usagi-buddy/page.tsx` — Usagi Buddy Desktop Companion (Electron, 60 FPS Canvas Physics, Alpha Hit-Testing, 17 Vitest suites).
- `src/app/projects/awd-project/page.tsx` — Advanced Web Development (TypeScript/Node.js decoupled architecture · Core Team Member 3-Person Team).
- `public/Son_Thien_Nguyen_CV.pdf` — Downloadable CV PDF linked from left rail, header, and footer CTAs.

## 4. Milestone Progress Checklist
- [x] Initial Next.js portfolio & case study pages
- [x] `PRODUCT.md` and `.impeccable/surfaces/src-app-page-tsx.md` initialized
- [x] DIN 6771 / ISO 5457 Technical Blueprint Sheet design (`src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, case study routes)
- [x] Usagi-Buddy desktop companion & AWD agile team case studies added
- [x] Button overflow and font readability fixes implemented
- [x] Finish review & `DESIGN.md` documentation
- [x] Standout Portfolio v2: 6 featured systems, 3 new case study routes, Ticket Booking v2 Saga upgrade, Download CV PDF CTAs, recruiter availability banner, AetherSlice & ReqForge links, Contract-First Engineering methodology.
