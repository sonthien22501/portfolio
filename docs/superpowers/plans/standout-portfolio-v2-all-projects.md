# Standout Portfolio v2 — 5 Core Systems, Plain-English CV PDF & Recruiter Conversion Upgrade

> **Shipped Scope Note (2026-12-29):** Final shipped scope intentionally focuses on the **5 core solo/upstream systems** (`TripPulse`, `Event Ticket Booking v2`, `JabRef PR #14963`, `DeutschCompanion`, `Usagi Buddy v0.6.3`), plain-English copy, and the LLM Requirements Ambiguity survey (`mlx-lora-reranker`, `aetherslice-reqforge`, and the secondary `AWD` card were excluded from the main showcase per user direction).

> **For agentic workers:** REQUIRED SUB-SKILL: Use `auto-ship` / `executing-plans` and `frontend-design` + `karpathy-guidelines` to implement this plan cleanly.

Complexity: Medium
Worker Engine: gemini-helium-high
Base SHA: 622fef72a675be8fe25a1d7762248563ed4d5ba3
Surface Mode: Experience (existing DIN 6771 / ISO 5457 Technical Blueprint Sheet design system in `DESIGN.md` & `src/app/globals.css`)

## Goal
Upgrade Son Thien Nguyen's Next.js 16.4 portfolio (`feat/full-standout-portfolio-v2`) to showcase **all 6 standout engineering systems**, upgrade Event Ticket Booking to its actual v2 6-service Saga/RabbitMQ/Redis architecture, restore a prominent 1-click **Download CV (PDF)** action (`/Son_Thien_Nguyen_CV.pdf`), add immediate German recruiter availability clarity (`Available Immediately · Working Student (20h/wk) / Junior Backend & Full-Stack`), link `aetherslice-reqforge` in the Program Slicing R&D card, and reframe Section 4 around **Contract-First Verification, OpenAPI Schema Gates & Automated Concurrency Testing** so German engineering leads see rigorous systems ownership first.

## Canonical Contact & Public Repositories
- **Canonical Email:** `thien.rodannguyen@gmail.com` (preserve across all pages)
- **Downloadable CV PDF:** `/Son_Thien_Nguyen_CV.pdf` (already rendered to `public/Son_Thien_Nguyen_CV.pdf`)
- **6 Featured Engineering Systems (Main Stage Tabs + Section 1 Cards + Dedicated Case Study Routes):**
  1. **`trippulse`** — *TripPulse: EU Multimodal Mobility Microservices*
     - Stack: `Java 21`, `Spring Boot 3.4`, `PostgreSQL 16`, `Flyway`, `Caffeine Cache`, `OpenAPI 3.0`, `React 19`, `Leaflet`
     - Architecture: 4 Spring Boot 3.4 services (`api-gateway` BFF parallel fan-out, `mobility-service` MOTIS/Transitous GTFS & D-Ticket rail+street routing, `context-service` Open-Meteo + Nager.Date + Wikipedia/Overpass POIs, `itinerary-ai-service` JPA + grounded Spot Story) with `status: PARTIAL` circuit-breaker degradation and `@RestControllerAdvice` correlation-ID error envelopes (`23` Maven/Vitest test files, `31` Vitest tests).
     - Route: `/projects/trippulse`
     - GitHub: `https://github.com/sonthien22501/Mashup-Project`
  2. **`ticket-booking`** — *Event Ticket Booking System (v2 Distributed Saga)*
     - Stack: `Go 1.22`, `PostgreSQL 16 (5 Schemas)`, `Redis 7`, `RabbitMQ (DLX/DLQ)`, `NGINX auth_request`, `OpenAPI 3.0.3`, `React`, `TypeScript`
     - Architecture: Upgraded from 3 to **6 containerized services** (`api-gateway` with central NGINX `auth_request` JWT verification, `catalog-service`, `inventory-service` with `SELECT ... FOR UPDATE` row locks + Redis 7 TTL leases, `booking-service` compensating Saga + pure-Go `%PDF-1.4` VAT tax invoices, `auth-service` OWASP anti-IDOR/anti-escalation, `notification-service` consuming RabbitMQ with Dead-Letter Exchanges `DLX/DLQ`), strict database-per-service PostgreSQL schema isolation, and **64 test files** (`1 / 50` concurrent seat invariant, `0` oversold, `24ms` p99).
     - Route: `/projects/ticket-booking` (update existing page to reflect full 6-service v2 architecture!)
     - GitHub: `https://github.com/sonthien22501/ticket_booking_system`
  3. **`deutsch-companion`** — *DeutschCompanion: 4-Surface macOS Daemon & OCR Ecosystem*
     - Stack: `Swift 6 (macOS AppKit/WKWebView)`, `Python 3.13`, `FastAPI`, `SQLite`, `macOS Vision OCR`, `PyMuPDF`, `Manifest V3 Extension`, `React 19`
     - Architecture: Local-first 4-surface platform: (1) Native Swift 6 menu-bar word ticker & fullscreen game-aware click-through HUD daemon (`NSWorkspace` + `CGWindowListCopyWindowInfo` + `launchd` KeepAlive), (2) FastAPI + SQLite local brain with zero-skip PDF textbook ingestor (`A1.1`–`B1.2`, PyMuPDF + Vision `de-DE` OCR + Anna TTS), (3) Manifest V3 YouTube Shadow-DOM trilingual `DE/EN/VI` subtitle dock with `[der/die/das]` grammar tagging, and (4) React 19 study/exam studio — verified by **56 test suites** across Pytest, Swift Test, and Vitest.
     - Route: `/projects/deutsch-companion`
     - GitHub: `https://github.com/sonthien22501/German-Learning`
  4. **`researcher-cockpit`** — *JabRef Researcher Cockpit (Merged Upstream PR #14963)*
     - Stack: `Java (JDK 25)`, `JabRef Core`, `WebExtensions API`, `JavaScript (ESNext)`, `DOM Scrapers`
     - Architecture: Official **MERGED** upstream open-source contribution (`JabRef/jabref#14963` — `feat: Add PDF Upload endpoint to EntryResource`) + browser WebExtension scraping IEEE Xplore, arXiv, and Google Scholar over local loopback REST IPC.
     - Route: `/projects/researcher-cockpit` (keep & explicitly highlight `MERGED UPSTREAM PR #14963`)
     - GitHub: `https://github.com/JabRef/jabref/pull/14963`
  5. **`mlx-lora-reranker`** — *Offline Academic MLX LoRA & NLI Reranker*
     - Stack: `Python`, `Apple MLX (4-bit LoRA & RFT)`, `Mistral-Nemo-4bit`, `PyTorch MPS`, `DeBERTa-v3 NLI`, `Sentence-Transformers`
     - Architecture: End-to-end offline LLM fine-tuning & verification pipeline: 4-bit masked-prompt MLX LoRA (`rank=16`, `iters=1200`) + Round-2 Rejection-Sampled Fine-Tuning (RFT), deterministic multiset placeholder locking (`KeywordLocker` `__LOCK_k__` preserving 100% of citations, metrics, and standards), and memory-safe 2-stage execution (Stage 1 MLX batch generation + `mx.clear_cache()` → Stage 2 PyTorch MPS DeBERTa-v3 NLI entailment & MPNet semantic guardrails), verified by **91 unit tests**.
     - Route: `/projects/mlx-lora-reranker`
     - GitHub: `https://github.com/sonthien22501/academic-mlx-lora-reranker`
  6. **`usagi-buddy`** — *Usagi Buddy: Multi-Window Desktop Companion*
     - Stack: `Electron 33`, `TypeScript 5`, `HTML5 Canvas 2D`, `Node.js`, `Vitest`
     - Architecture: 60 FPS Canvas 2D physics loop, zero-latency per-pixel alpha hit-testing (`setIgnoreMouseEvents` forward mode), 4-window IPC synchronization, 8-locale natural-language recurring quest parser, verified by **17 Vitest suites**.
     - Route: `/projects/usagi-buddy`
     - GitHub: `https://github.com/sonthien22501/usagi-buddy`

  *(Note: Keep `src/app/projects/awd-project/page.tsx` intact so existing deep links never 404, and mention AWD + AetherSlice (`https://github.com/sonthien22501/aetherslice-reqforge`) cleanly in the Secondary/Research ledger so zero projects are lost while the 6 strongest solo/upstream systems command the main showcase!)*

---

## Tasks & File Changes

### Task 1: Add New Standalone DIN Case Study Routes (`trippulse`, `deutsch-companion`, `mlx-lora-reranker`) & Upgrade `ticket-booking`
Create 3 new standalone DIN specification sheet pages matching the exact visual tokens (`blueprint-grid`, `var(--paper)`, `var(--ink)`, `var(--cobalt)`, `var(--vermilion)`, `hatch-zone`) and responsive layout of `src/app/projects/ticket-booking/page.tsx` and `src/app/projects/usagi-buddy/page.tsx`:
1. **Create `src/app/projects/trippulse/page.tsx`**:
   - Header: `DISTRIBUTED MICROSERVICES // JAVA 21 & SPRING BOOT 3.4` · `TripPulse — EU Multimodal Mobility Platform` · link to `https://github.com/sonthien22501/Mashup-Project`.
   - Sections: Architectural Problem (cascading failures & high latency across heterogeneous EU GTFS transit, weather, holiday, and POI APIs), 4-Service Spring Boot 3.4 Topology (`api-gateway` parallel BFF fan-out, `mobility-service` MOTIS/D-Ticket + Caffeine, `context-service` Open-Meteo/Nager.Date/Wikipedia, `itinerary-ai-service` PostgreSQL 16 + Flyway + grounded Spot Story), Partial-Failure & OpenAPI 3.0 Contract (`status: PARTIAL` circuit-breaker degradation + `{ code, message, correlationId }` error envelope, never HTTP 200 on error), and Verification Proof (`Maven JUnit 5` + `H2/Flyway V1–V3` + `31 Vitest` frontend suites).
2. **Create `src/app/projects/deutsch-companion/page.tsx`**:
   - Header: `MULTI-SURFACE NATIVE & LOCAL AI // SWIFT 6 + FASTAPI + MV3` · `DeutschCompanion — 4-Surface German Learning Ecosystem` · link to `https://github.com/sonthien22501/German-Learning`.
   - Sections: Engineering Motivation & Problem (context-switching friction while learning German during daily work/media), 4-Process Local-First Topology (Swift 6 `NSStatusItem` & `CGWindowListCopyWindowInfo` fullscreen game-aware click-through HUD + `WKWebView`, Python 3.13 FastAPI + SQLite `:8765`, PyMuPDF + macOS Vision `de-DE` zero-skip PDF textbook OCR ledger, Manifest V3 YouTube Shadow-DOM trilingual `DE/EN/VI` subtitle dock, React 19 Studio), and Verification Proof (**56 automated test files** across `pytest`, `swift test`, and `vitest`).
3. **Create `src/app/projects/mlx-lora-reranker/page.tsx`**:
   - Header: `APPLIED ML SYSTEMS // 4-BIT MLX LORA & NLI GUARDRAILS` · `Academic MLX LoRA & DeBERTa-v3 Neural Reranker` · link to `https://github.com/sonthien22501/academic-mlx-lora-reranker`.
   - Sections: Engineering Problem (LLM rewriting corrupts citations, signed metrics like `+20.2%`, and technical standards while exceeding unified Apple-Silicon RAM when co-loading generators and neural evaluators), Deterministic Multiset Locking (`KeywordLocker` `__LOCK_k__` placeholder bijection + 2-tier adaptive temperature retry cascade `0.30` → `0.18`), 2-Stage Memory-Safe MLX → PyTorch MPS Pipeline (4-bit `Mistral-Nemo-Instruct` LoRA + RFT generation → `mx.clear_cache()` unload → DeBERTa-v3 NLI entailment/contradiction + MPNet cosine reranking), and Verification Proof (**91 offline unit tests**).
4. **Update `src/app/projects/ticket-booking/page.tsx`**:
   - Upgrade from the older 3-service description to the full **6-service Go distributed architecture**: `api-gateway` (NGINX `auth_request` central JWT verification), `catalog-service`, `inventory-service` (`SELECT ... FOR UPDATE` + Redis 7 atomic TTL hold leases), `booking-service` (compensating Saga orchestrator + pure-Go `%PDF-1.4` multi-currency VAT invoice generator), `auth-service` (OWASP anti-IDOR & anti-privilege-escalation), and `notification-service` (RabbitMQ worker with `DLX/DLQ` fault isolation), plus strict database-per-service PostgreSQL 16 schema isolation (`5` schemas), OpenAPI 3.0.3 CI gate, and **64 test files**.

### Task 2: Upgrade Main Blueprint Sheet (`src/app/page.tsx`) & Metadata (`src/app/layout.tsx`, `PRODUCT.md`, `docs/ARCHITECTURE.md`)
1. **Left Rail & Top Header Conversion Fixes (`src/app/page.tsx`)**:
   - Update navigation project count badge from `04` to `06` (`Projects & Systems`).
   - Add a high-contrast primary **Download CV (PDF)** CTA button (`href="/Son_Thien_Nguyen_CV.pdf"`, `download`, `target="_blank"`) in the Left Coordinate Rail right above the GitHub / LinkedIn buttons, AND a compact `Download CV (PDF)` link in the Top Header block so recruiters on both desktop and mobile find it in `<3 seconds`.
   - Add a crisp recruiter availability line in the Top Header / Left Rail: `AVAILABLE IMMEDIATELY · WORKING STUDENT (20H/WK) OR JUNIOR ENGINEER (DE / REMOTE)` and update technical stack ledger to: `JAVA 21 SPRING BOOT · GO · POSTGRESQL · KAFKA / RABBITMQ · DOCKER & K8S`.
   - Keep `thien.rodannguyen@gmail.com` as the single canonical email everywhere.
2. **Interactive Stage & Telemetry Proof (`SHEETS` in `src/app/page.tsx`)**:
   - Include all **6 standout projects** in `SHEETS` and the Stage Switcher Tabs (ordered for maximum German hiring impact: `1. TRIPPULSE (JAVA 21)`, `2. TICKET BOOKING (GO SAGA)`, `3. JABREF PR #14963 (MERGED)`, `4. DEUTSCH COMPANION (SWIFT/PY)`, `5. MLX LORA & NLI (AI/ML)`, `6. USAGI BUDDY (ELECTRON)`), keeping `slicer4j-research` accessible from the research trigger if referenced, and ensuring stage height stabilization (`grid` overlap technique from PR `#4` where inactive stage panels use `hidden sm:block sm:invisible` in `[grid-area:1/1]`) works cleanly for all tabs with zero layout jump!
   - Craft clean, blueprint-authentic interactive/diagrammatic stage cards for the 3 new tabs (`trippulse` 4-service BFF fan-out & `PARTIAL` circuit breaker diagram, `deutsch-companion` 4-surface Swift HUD ↔ FastAPI `:8765` ↔ MV3 YouTube Dock topology, `mlx-lora-reranker` Lock → 4-bit MLX LoRA → `mx.clear_cache()` → DeBERTa-v3 NLI pipeline) and update `ticket-booking`'s stage labels to show Redis TTL + RabbitMQ DLQ + 5-schema Postgres isolation.
3. **Section 1 (`#systems` — Featured Engineering Case Studies)**:
   - Render all **6 Featured Systems** as full specification blocks (each with `Quick Spec Drawer`, `Full Case Study ↗`, and `GitHub ↗` / `Merged PR #14963 ↗`), plus a compact **"Additional Team & Program Analysis Repositories"** bar linking `AetherSlice & ReqForge` (`https://github.com/sonthien22501/aetherslice-reqforge` — TypeScript AST/CFG/PDG Slicer & ISO-29148 BM25 Traceability Monorepo) and `AWD Full-Stack Platform` (`/projects/awd-project`) so **every single project** is accessible without cluttering the top 6!
4. **Section 3 (`#research`) & Section 4 (`#architecture`)**:
   - In Section 3 (`Program Slicing in Automated Program Repair`), add a direct repository link to `AetherSlice & ReqForge` (`https://github.com/sonthien22501/aetherslice-reqforge`) alongside the `Slicer4J / Soot / Defects4J` empirical study.
   - In Section 4, refine the framing to **"Contract-First Engineering & Automated Verification Methodology"** (`1. OpenAPI & Schema Contracts`, `2. TDD & AI-Accelerated Implementation`, `3. Concurrency & Anti-IDOR Stress Gates`, `4. CI/CD & Production Sign-Off`) — highlighting that architecture, database locking, OpenAPI contracts, and security invariants are authored and verified deterministically, using AI orchestration as disciplined engineering leverage.
5. **Update `src/app/layout.tsx`, `PRODUCT.md`, and `docs/ARCHITECTURE.md`**:
   - Update `<title>` and OpenGraph description in `src/app/layout.tsx` to mention `Java 21 Spring Boot, Go Microservices, Distributed Systems & Applied ML — Son Thien Nguyen (Hildesheim, Germany)`.
   - Sync `PRODUCT.md` and `docs/ARCHITECTURE.md` route maps with the new routes (`/projects/trippulse`, `/projects/deutsch-companion`, `/projects/mlx-lora-reranker`, `/Son_Thien_Nguyen_CV.pdf`).

---

## Review Focus (Top 5 Verification Gates)
1. **Stage Height Stability (Zero CLS):** All stage tabs in `src/app/page.tsx` must share the `[grid-area:1/1]` stack properly (`sheet.id === activeSheetKey ? '' : 'hidden sm:block sm:invisible'`) so switching tabs never jumps the page height on desktop.
2. **Zero Broken Links or Missing Assets:** Every route (`/projects/trippulse`, `/projects/ticket-booking`, `/projects/deutsch-companion`, `/projects/researcher-cockpit`, `/projects/mlx-lora-reranker`, `/projects/usagi-buddy`, `/projects/awd-project`) and `/Son_Thien_Nguyen_CV.pdf` must resolve cleanly and build statically via `npx --no-install next build`.
3. **Button & Pill Layout Discipline:** Multi-word buttons (`Download CV (PDF)`, `Full Case Study ↗`, `Quick Spec Drawer`) must have `whitespace-nowrap shrink-0`, flex rows must use `flex-wrap` with `gap > 0`, and mobile (`390px`) must have zero horizontal overflow.
4. **Typecheck & Lint Cleanliness:** `npx --no-install -p typescript tsc --noEmit --pretty false` and `npx --no-install eslint` must exit `0` with zero warnings/errors.
5. **Static UI & Design Audits:** Run `/Users/thiennguyen/.gemini/skills/impeccable/scripts/impeccable detect src` and `python3 /Users/thiennguyen/.gemini/skills/ui-ux-pro-max/scripts/ui_audit.py src` plus headless browser screenshot inspection of `/` and new project routes.
