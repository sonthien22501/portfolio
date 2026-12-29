# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary Audience:** Engineering Hiring Managers, Backend/Systems Tech Leads, and Technical Recruiters in Germany and the EU evaluating candidates for Software Engineer, Backend Developer, and Systems Engineer roles.
- **Secondary Audience:** Open-source maintainers and empirical Software Engineering researchers reviewing technical depth, architectural rigor, and R&D contributions.
- **Situation & Job:** Scanning the portfolio in 60–90 seconds to verify production-grade backend/systems engineering fundamentals (concurrency, distributed microservices, event-driven architecture, Java/Go/PostgreSQL/Docker) before clicking into deep-dive architecture case studies, GitHub repositories, or downloading the CV.

## Product Purpose

Personal engineering portfolio and case-study showcase for **Son Thien Nguyen** (Software Engineer based in Hildesheim, Germany, available immediately as Working Student 20h/wk or Junior Engineer DE/Remote). Its purpose is to convert technical visitors into interview invitations by proving systems-level engineering competence through concrete architectural artifacts, concurrency benchmarks, merged open-source PR evidence, applied ML pipelines, and empirical SE research.

## Positioning

A **Backend & Distributed Systems Engineer** who combines enterprise-grade backend fundamentals (Java 21 Spring Boot, Go, Kafka/RabbitMQ, PostgreSQL row-level locking, Redis leases, Docker/Kubernetes) with disciplined **Contract-First Verification, OpenAPI Schema Gates, and Applied ML Systems** (MLX LoRA, NLI guardrails, empirical SE research, and merged upstream open-source contributions to JabRef). AI orchestration is positioned as disciplined engineering leverage built on top of deterministic architecture—never a substitute for it.

## Operating Context

- **Framework & Runtime:** Next.js 16.4 (App Router), React 19.3, TypeScript 5, Tailwind CSS v4 (`@tailwindcss/turbopack`), Lucide icons.
- **Evaluation Flow:** Visitors land on `/` (Hero, 6-system interactive stage, experience ledger, 6 featured systems, academic research, contract-first methodology) and drill into project case studies, inspect specification drawers, download the CV PDF, and verify GitHub/PR links.

## Capabilities and Constraints

- **Confirmed Routes:**
  - `/` — Main portfolio index and 6-system showcase
  - `/projects/trippulse` — TripPulse EU Multimodal Mobility Platform (4 Spring Boot 3.4 services, PARTIAL degradation, OpenAPI 3.0)
  - `/projects/ticket-booking` — Event Ticket Booking System v2 Distributed Saga (6 Go services, 5 PostgreSQL schemas, Redis 7 TTL leases, RabbitMQ DLX/DLQ, 64 test files)
  - `/projects/researcher-cockpit` — JabRef Researcher Cockpit (MERGED upstream PR #14963, Java JDK 25 + WebExtension loopback IPC)
  - `/projects/deutsch-companion` — DeutschCompanion (4-surface Swift 6 / FastAPI / SQLite / Vision OCR / MV3 / React 19 ecosystem, 56 test files)
  - `/projects/mlx-lora-reranker` — Offline Academic MLX LoRA & DeBERTa-v3 NLI Reranker (KeywordLocker, 2-stage MLX → PyTorch MPS pipeline, 91 unit tests)
  - `/projects/usagi-buddy` — Multi-Window Desktop Companion (Electron 33, Canvas 2D 60 FPS physics, per-pixel alpha hit-testing, 17 Vitest suites)
  - `/projects/awd-project` — Full-stack TypeScript/Node.js agile architecture case study (Core Team Member · 3-Person Agile Team)
  - `/Son_Thien_Nguyen_CV.pdf` — Downloadable CV PDF
- **Technical Constraints:** Fast static/SSR rendering via Next.js App Router, zero broken links, responsive across mobile and desktop viewports.

## Brand Commitments

- **Identity:** Son Thien Nguyen — Backend & Distributed Systems Engineer, M.Sc. Software Engineering at University of Hildesheim (Expected 2027).
- **Availability:** Available Immediately · Working Student (20h/wk) or Junior Engineer (DE / Remote).
- **Links & Contact:**
  - GitHub: `https://github.com/sonthien22501`
  - LinkedIn: `https://www.linkedin.com/in/sonthien225/`
  - Email: `mailto:thien.rodannguyen@gmail.com`
  - CV PDF: `/Son_Thien_Nguyen_CV.pdf`

## Evidence on Hand

- **Industry Experience:**
  - **IT Consultant @ Netcompany (Vietnam)** (Dec 2024 – Jan 2025): Enterprise solutions with Java Spring Boot, Kafka event-driven messaging, Liquibase schema migrations, Docker, and Kubernetes.
  - **Software Developer Intern @ TMA Solutions (Vietnam)** (Oct 2023 – Jan 2024): Scalable CRUD and custom RESTful APIs with Java Spring Boot and PHP in an Agile Scrum team.
- **6 Featured Engineering Systems:**
  - **TripPulse — EU Multimodal Mobility Platform:** 4 Spring Boot 3.4 services (`api-gateway` BFF fan-out, `mobility-service` MOTIS/Transitous GTFS & D-Ticket + Caffeine, `context-service` Open-Meteo + Nager.Date + Wikipedia/Overpass POIs, `itinerary-ai-service` PostgreSQL 16 + Flyway + grounded Spot Story), `status: PARTIAL` circuit-breaker degradation, `{ code, message, correlationId }` error envelope, 23 Maven/Vitest test files and 31 Vitest tests. GitHub: `https://github.com/sonthien22501/Mashup-Project`.
  - **Event Ticket Booking System (v2 Distributed Saga):** 6 Go services (`api-gateway` with NGINX `auth_request` JWT, `catalog-service`, `inventory-service` with `SELECT ... FOR UPDATE` + Redis 7 TTL leases, `booking-service` compensating Saga + pure-Go `%PDF-1.4` VAT invoices, `auth-service` OWASP anti-IDOR/anti-escalation, `notification-service` RabbitMQ DLX/DLQ), 5 PostgreSQL schemas, OpenAPI 3.0.3 CI gate, 64 test files, `1 / 50` concurrent seat invariant, 0 oversold, 24ms p99. GitHub: `https://github.com/sonthien22501/ticket_booking_system`.
  - **DeutschCompanion:** 4-surface local-first platform (Swift 6 macOS daemon with NSWorkspace/CGWindowListCopyWindowInfo/launchd HUD + WKWebView, Python 3.13 FastAPI + SQLite `:8765`, PyMuPDF + macOS Vision `de-DE` zero-skip OCR ledger A1.1–B1.2 + Anna TTS, Manifest V3 YouTube Shadow-DOM trilingual DE/EN/VI dock with [der/die/das] tags, React 19 studio), 56 test files across pytest, swift test, and vitest. GitHub: `https://github.com/sonthien22501/German-Learning`.
  - **JabRef Researcher Cockpit:** Official MERGED upstream PR `JabRef/jabref#14963` (`feat: Add PDF Upload endpoint to EntryResource`) plus WebExtension DOM scrapers for IEEE Xplore, arXiv, and Google Scholar over local loopback REST IPC. GitHub: `https://github.com/JabRef/jabref/pull/14963`.
  - **Offline Academic MLX LoRA & NLI Reranker:** 4-bit masked-prompt MLX LoRA (`rank=16`, `iters=1200`) + RFT, deterministic `KeywordLocker` `__LOCK_k__` multiset locking with 0.30 → 0.18 temperature retry cascade, memory-safe 2-stage pipeline (MLX batch generation + `mx.clear_cache()` → PyTorch MPS DeBERTa-v3 NLI + MPNet cosine guardrails), 91 offline unit tests. GitHub: `https://github.com/sonthien22501/academic-mlx-lora-reranker`.
  - **Usagi Buddy:** Cross-platform desktop companion built with Electron 33, TypeScript, and HTML5 2D Canvas. 60 FPS physics engine, per-pixel click-through hit-testing (`setIgnoreMouseEvents` forward mode), 4-window IPC synchronization, 8-locale recurring quest parser, 17 Vitest test suites. GitHub: `https://github.com/sonthien22501/usagi-buddy`.
- **Additional Team & Program Analysis Repositories:**
  - **AetherSlice & ReqForge:** TypeScript AST/CFG/PDG Slicer & ISO-29148 BM25 Traceability Monorepo. GitHub: `https://github.com/sonthien22501/aetherslice-reqforge`.
  - **Advanced Web Development (AWD):** End-to-end TypeScript & Node.js decoupled frontend/backend architecture built in a 3-person agile team (Core Team Member alongside Avnish Raut and peers). GitHub: `https://github.com/Avnish-Raut/AWD_Project`.
- **Academic Research:**
  - **Program Slicing in Automated Program Repair (R&D Group Project):** Slicer4J, Soot, JUnit, and Defects4J empirical pipeline extracting dynamic backward slices for LLM token-context pruning (68.4% reduction).
  - **LLMs in Requirements Elicitation (Seminar Paper):** Critical assessment of LLM capabilities and limitations in requirements elicitation and ISO/IEC/IEEE 29148 validation.
- **Absences Not to Fabricate:** Do not invent unverified company metrics, fake testimonials, or commercial SaaS pricing.

## Product Principles

1. **Systems Proof Over Buzzwords:** Lead every claim with concrete engineering mechanisms (`SELECT ... FOR UPDATE`, Redis TTL leases, RabbitMQ DLX/DLQ, `auth_request`, `KeywordLocker __LOCK_k__`, `mx.clear_cache()`, merged PR `#14963`) rather than generic adjectives.
2. **Architectural Clarity at First Glance:** A hiring manager or tech lead must immediately see backend/systems rigor, availability, and a 1-click CV download in the first viewport.
3. **Contract-First Verification:** Present OpenAPI contracts, concurrency stress tests, AI orchestration, and anti-cheat QA as rigorous software engineering discipline.
4. **Effortless Deep-Dive Navigation:** Transitioning from the overview index into architectural case studies, source code, and the CV must feel seamless, fast, and deliberate.
