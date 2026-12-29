'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Code2,
  MapPin,
  X,
  Play,
  GitPullRequest,
  CheckCircle2,
  FileText,
  Mail,
  Sparkles,
  Download,
} from 'lucide-react';

interface SheetData {
  id: string;
  sheetCode: string;
  title: string;
  headline: string;
  subtitle: string;
  primaryMetric: { value: string; label: string; desc: string };
  secondaryMetric: { value: string; label: string; desc: string };
  route: string;
  githubUrl: string;
  githubLabel: string;
  badge: string;
  stack: string[];
  concurrencySpecs: {
    protocol: string;
    lockModel: string;
    isolation: string;
    latency: string;
  };
  summary: string;
  solution: string;
  verified: string;
}

const SHEETS: Record<string, SheetData> = {
  trippulse: {
    id: 'trippulse',
    sheetCode: 'PROJECT 1 // DISTRIBUTED MICROSERVICES TOPOLOGY',
    title: 'TripPulse — EU Multimodal Mobility Platform',
    headline: 'Fault-Isolated 4-Service BFF Fan-Out with Explicit PARTIAL Degradation',
    subtitle: 'Java 21 · Spring Boot 3.4 · MOTIS/Transitous GTFS · PostgreSQL 16 · Caffeine · OpenAPI 3.0',
    primaryMetric: {
      value: '4 SERVICES',
      label: 'SPRING BOOT 3.4 TOPOLOGY',
      desc: 'Gateway BFF with parallel fan-out to mobility, context, and itinerary services.',
    },
    secondaryMetric: {
      value: 'PARTIAL',
      label: 'CIRCUIT-BREAKER CONTRACT',
      desc: 'Explicit degraded status with correlation-ID error envelopes and never HTTP 200 on error.',
    },
    route: '/projects/trippulse',
    githubUrl: 'https://github.com/sonthien22501/Mashup-Project',
    githubLabel: 'GitHub Repo ↗',
    badge: 'Microservices · Java 21',
    stack: ['Java 21', 'Spring Boot 3.4', 'PostgreSQL 16', 'Flyway', 'Caffeine Cache', 'OpenAPI 3.0', 'React 19', 'Leaflet'],
    concurrencySpecs: {
      protocol: 'REST / OpenAPI 3.0 BFF Fan-Out',
      lockModel: 'Circuit Breaker + Caffeine Cache',
      isolation: 'Per-Service Failure Isolation (PARTIAL)',
      latency: '23 test files · 31 Vitest frontend tests',
    },
    summary:
      'EU multimodal trip planning joins heterogeneous GTFS transit, weather, holiday, and POI APIs. Sequential composition adds tail latency and lets one failing third-party upstream cascade into a total planning failure.',
    solution:
      'Engineered four Spring Boot 3.4 services: api-gateway parallel BFF fan-out, mobility-service MOTIS/Transitous GTFS and D-Ticket rail+street routing with Caffeine, context-service Open-Meteo + Nager.Date + Wikipedia/Overpass POIs, and itinerary-ai-service JPA persistence with PostgreSQL 16, Flyway, and grounded Spot Story generation. Circuit breakers return status: PARTIAL and @RestControllerAdvice guarantees correlation-ID error envelopes — never HTTP 200 on error.',
    verified: 'VERIFIED: 4 SERVICES · PARTIAL DEGRADATION · 31 VITEST · 23 TEST FILES',
  },
  'ticket-booking': {
    id: 'ticket-booking',
    sheetCode: 'PROJECT 2 // DISTRIBUTED SAGA & ACID CONCURRENCY',
    title: 'Event Ticket Booking System (v2 Distributed Saga)',
    headline: 'Zero-Overselling 6-Service Saga under 50x Row-Lock Contention',
    subtitle: 'Go 1.22 · PostgreSQL 16 (5 Schemas) · Redis 7 · RabbitMQ DLX/DLQ · NGINX auth_request',
    primaryMetric: {
      value: '1 / 50',
      label: 'CONCURRENCY INVARIANT',
      desc: 'Row-level lock resolution under 50 simultaneous seat requests. 0 oversold tickets and 24ms p99.',
    },
    secondaryMetric: {
      value: '64 FILES',
      label: 'AUTOMATED TEST SUITE',
      desc: '64 test files covering the 1/50 seat invariant, Saga compensation, OWASP anti-IDOR, and OpenAPI 3.0.3 CI gate.',
    },
    route: '/projects/ticket-booking',
    githubUrl: 'https://github.com/sonthien22501/ticket_booking_system',
    githubLabel: 'GitHub Repo ↗',
    badge: 'Microservices · Go',
    stack: ['Go 1.22', 'PostgreSQL 16 (5 Schemas)', 'Redis 7', 'RabbitMQ (DLX/DLQ)', 'NGINX auth_request', 'OpenAPI 3.0.3', 'React', 'TypeScript'],
    concurrencySpecs: {
      protocol: 'REST / NGINX auth_request JWT',
      lockModel: 'SELECT ... FOR UPDATE + Redis 7 TTL Leases',
      isolation: 'Database-per-Service · 5 PostgreSQL Schemas',
      latency: '24ms p99 at 50 concurrent requests',
    },
    summary:
      'High-traffic ticketing platforms suffer catastrophic race conditions when simultaneous requests target the same seat. The v2 system also needs distributed transaction consistency, expired-hold cleanup, asynchronous notifications, strict service data ownership, and centralized identity verification.',
    solution:
      'Upgraded the platform to six containerized Go services: api-gateway with central NGINX auth_request JWT verification, catalog-service, inventory-service with SELECT ... FOR UPDATE row locks plus Redis 7 atomic TTL hold leases, booking-service with a compensating Saga orchestrator and pure-Go %PDF-1.4 multi-currency VAT invoices, auth-service enforcing OWASP anti-IDOR and anti-privilege-escalation rules, and notification-service consuming RabbitMQ with Dead-Letter Exchanges/Queues (DLX/DLQ). Strict database-per-service isolation spans 5 PostgreSQL schemas with an OpenAPI 3.0.3 CI gate and 64 test files.',
    verified: 'VERIFIED: 1 COMMITTED · 49 REJECTED · 0 OVERSOLD · 24MS P99 · 64 TESTS',
  },
  'researcher-cockpit': {
    id: 'researcher-cockpit',
    sheetCode: 'PROJECT 3 // MERGED UPSTREAM OPEN SOURCE',
    title: 'JabRef Researcher Cockpit (Merged Upstream PR #14963)',
    headline: 'Merged Upstream JabRef PR #14963 & Loopback WebExtension Bridge',
    subtitle: 'Java (JDK 25) · JabRef Core · WebExtensions API · ESNext DOM Scrapers · IEEE / arXiv / Scholar',
    primaryMetric: {
      value: 'MERGED',
      label: 'UPSTREAM PR #14963',
      desc: 'feat: Add PDF Upload endpoint to EntryResource merged into the official JabRef repository.',
    },
    secondaryMetric: {
      value: 'JDK 25',
      label: 'RUNTIME COMPATIBILITY',
      desc: 'Local desktop loopback REST IPC bridging browser sandboxes with JabRef core.',
    },
    route: '/projects/researcher-cockpit',
    githubUrl: 'https://github.com/JabRef/jabref/pull/14963',
    githubLabel: 'Merged PR #14963 ↗',
    badge: 'Open Source · Java',
    stack: ['Java (JDK 25)', 'JabRef Core', 'WebExtensions API', 'JavaScript (ESNext)', 'DOM Scrapers'],
    concurrencySpecs: {
      protocol: 'Local Loopback REST IPC',
      lockModel: 'Synchronized Reference Ingestion Queue',
      isolation: 'Browser Sandbox Origin Isolation',
      latency: '< 15ms payload serialization & transfer',
    },
    summary:
      'Academic researchers waste hundreds of hours manually copying metadata and organizing bibliographies across disparate portals like IEEE Xplore, arXiv, and Google Scholar.',
    solution:
      'Constructed a client-server bridge injecting WebExtension DOM scrapers into academic publishers, communicating over local loopback REST IPC with the JabRef desktop application. Contributed the official MERGED upstream pull request JabRef/jabref#14963 (feat: Add PDF Upload endpoint to EntryResource) directly into the JabRef core codebase.',
    verified: 'VERIFIED: MERGED PR #14963 · JDK 25 · LOOPBACK REST IPC',
  },
  'deutsch-companion': {
    id: 'deutsch-companion',
    sheetCode: 'PROJECT 4 // 4-SURFACE LOCAL-FIRST PLATFORM',
    title: 'DeutschCompanion — 4-Surface German Learning Ecosystem',
    headline: 'Swift 6 macOS Daemon, OCR Ledger & Trilingual YouTube Subtitle Dock',
    subtitle: 'Swift 6 · Python 3.13 · FastAPI · SQLite · Vision OCR · PyMuPDF · Manifest V3 · React 19',
    primaryMetric: {
      value: '4 SURFACES',
      label: 'LOCAL-FIRST PLATFORM',
      desc: 'Swift menu-bar/HUD daemon, FastAPI :8765 brain, OCR textbook ledger, MV3 YouTube dock + React 19 studio.',
    },
    secondaryMetric: {
      value: '56 SUITES',
      label: 'AUTOMATED TEST FILES',
      desc: '56 automated test files verified across pytest, swift test, and vitest.',
    },
    route: '/projects/deutsch-companion',
    githubUrl: 'https://github.com/sonthien22501/German-Learning',
    githubLabel: 'GitHub Repo ↗',
    badge: 'Native + Local AI',
    stack: ['Swift 6 (AppKit/WKWebView)', 'Python 3.13', 'FastAPI', 'SQLite', 'macOS Vision OCR', 'PyMuPDF', 'Manifest V3 Extension', 'React 19'],
    concurrencySpecs: {
      protocol: 'Local HTTP IPC · FastAPI :8765',
      lockModel: 'SQLite Single-Writer Ledger',
      isolation: 'On-Device Local-First Data Boundary',
      latency: '56 test files across pytest · swift test · vitest',
    },
    summary:
      'Learning German alongside daily work and media creates constant context-switching friction across textbooks, subtitle players, flashcard apps, and desktop lookups. Cloud-only tools fragment progress and break offline study workflows.',
    solution:
      'Built a local-first 4-surface ecosystem: a native Swift 6 menu-bar word ticker and fullscreen game-aware click-through HUD daemon (NSWorkspace + CGWindowListCopyWindowInfo + launchd KeepAlive + WKWebView), a Python 3.13 FastAPI + SQLite local brain on :8765, a zero-skip PDF textbook ingestor covering A1.1–B1.2 with PyMuPDF + macOS Vision de-DE OCR and Anna TTS, a Manifest V3 YouTube Shadow-DOM trilingual DE/EN/VI subtitle dock with [der/die/das] grammar tagging, and a React 19 study/exam studio. Verified by 56 test files across pytest, swift test, and vitest.',
    verified: 'VERIFIED: 4 SURFACES · FASTAPI :8765 · 56 TEST FILES',
  },
  'mlx-lora-reranker': {
    id: 'mlx-lora-reranker',
    sheetCode: 'PROJECT 5 // APPLIED ML SYSTEMS & GUARDRAILS',
    title: 'Offline Academic MLX LoRA & NLI Reranker',
    headline: '4-Bit MLX LoRA with Deterministic Citation Locks & NLI Guardrails',
    subtitle: 'Python · Apple MLX (4-bit LoRA & RFT) · Mistral-Nemo-4bit · PyTorch MPS · DeBERTa-v3 NLI',
    primaryMetric: {
      value: '100% LOCKED',
      label: 'DETERMINISTIC MULTISET FIDELITY',
      desc: 'KeywordLocker __LOCK_k__ bijection preserves citations, signed metrics, and technical standards.',
    },
    secondaryMetric: {
      value: '91 TESTS',
      label: 'OFFLINE UNIT TESTS',
      desc: 'Deterministic offline tests cover multiset locking, temperature retry cascade, and NLI guardrails.',
    },
    route: '/projects/mlx-lora-reranker',
    githubUrl: 'https://github.com/sonthien22501/academic-mlx-lora-reranker',
    githubLabel: 'GitHub Repo ↗',
    badge: 'Applied ML · MLX',
    stack: ['Python', 'Apple MLX (4-bit LoRA & RFT)', 'Mistral-Nemo-4bit', 'PyTorch MPS', 'DeBERTa-v3 NLI', 'Sentence-Transformers'],
    concurrencySpecs: {
      protocol: 'Offline Batch Pipeline · MLX → PyTorch MPS',
      lockModel: 'KeywordLocker __LOCK_k__ Multiset Bijection',
      isolation: '2-Stage Memory Unload · mx.clear_cache()',
      latency: '91 offline unit tests',
    },
    summary:
      'LLM rewriting corrupts citations, signed metrics like +20.2%, and technical standards while co-loading generators and neural evaluators exceeds unified Apple-Silicon RAM.',
    solution:
      'Built an end-to-end offline LLM fine-tuning and verification pipeline: 4-bit masked-prompt MLX LoRA (rank=16, iters=1200) plus Round-2 Rejection-Sampled Fine-Tuning (RFT), deterministic multiset placeholder locking (KeywordLocker __LOCK_k__) preserving 100% of citations, metrics, and standards across a 2-tier adaptive temperature retry cascade (0.30 → 0.18), and memory-safe two-stage execution — Stage 1 MLX batch generation followed by mx.clear_cache() unload, then Stage 2 PyTorch MPS DeBERTa-v3 NLI entailment/contradiction and MPNet semantic guardrails. Verified by 91 unit tests.',
    verified: 'VERIFIED: 100% LOCKED TOKENS · 2-STAGE UNLOAD · 91 TESTS',
  },
  'usagi-buddy': {
    id: 'usagi-buddy',
    sheetCode: 'PROJECT 6 // MULTI-WINDOW IPC & CANVAS PHYSICS',
    title: 'Usagi Buddy',
    headline: 'Multi-Window Transparent Desktop Companion & 60 FPS Physics Engine',
    subtitle: 'Electron 33 · TypeScript 5 · HTML5 Canvas 2D · Node.js · 17 Vitest Suites',
    primaryMetric: {
      value: '60 FPS',
      label: 'PHYSICS ANIMATION',
      desc: 'Real-time kick-and-glide swimming and cursor attraction physics loop.',
    },
    secondaryMetric: {
      value: '17 SUITES',
      label: 'TEST COVERAGE',
      desc: '17 Vitest unit test suites validating physics, stores, i18n localization, and hit-testing.',
    },
    route: '/projects/usagi-buddy',
    githubUrl: 'https://github.com/sonthien22501/usagi-buddy',
    githubLabel: 'GitHub Repo ↗',
    badge: 'Desktop App · Electron',
    stack: ['Electron 33', 'TypeScript 5', 'HTML5 Canvas 2D', 'Node.js', 'esbuild', 'Vitest'],
    concurrencySpecs: {
      protocol: 'Asynchronous Electron IPC Bridge',
      lockModel: 'Event-Driven Main/Renderer State Synchronization',
      isolation: 'Context-Isolated Preload Scripts with Per-Pixel Alpha Hit-Testing',
      latency: '< 16.6ms per-frame render deadline (60 FPS)',
    },
    summary:
      'Transparent desktop companions frequently cause severe usability degradation: full-screen overlays intercept clicks meant for underlying productivity apps, while multi-window synchronization (settings, timers, sticky notes) leads to stale window state and high CPU load.',
    solution:
      'Engineered an event-driven Electron architecture with dynamic per-pixel click-through hit-testing (setIgnoreMouseEvents forward mode via ghostModeController.ts), an HTML5 Canvas 2D physics engine running at 60 FPS, a synchronized 4-window IPC topology, and an 8-locale natural-language recurring quest parser verified across 17 Vitest test suites.',
    verified: 'VERIFIED: 60 FPS CANVAS · 17 VITEST SUITES · ALPHA HIT-TEST',
  },
  'slicer4j-research': {
    id: 'slicer4j-research',
    sheetCode: 'RESEARCH 1 // EMPIRICAL SE PIPELINE',
    title: 'Program Slicing in Automated Program Repair',
    headline: 'Dynamic Bytecode Slicing for LLM Token Context Optimization',
    subtitle: 'Slicer4J · Soot Intermediate Representation · JUnit · Token Pruning',
    primaryMetric: {
      value: '-68.4%',
      label: 'TOKEN REDUCTION',
      desc: 'Context window reduction feeding dynamic slices to repair LLMs without signal loss.',
    },
    secondaryMetric: {
      value: 'Slicer4J',
      label: 'BYTECODE INSTRUMENTATION',
      desc: 'Dynamic backward slicing isolating minimal fault-relevant execution traces.',
    },
    route: '#research',
    githubUrl: 'https://github.com/sonthien22501/aetherslice-reqforge',
    githubLabel: 'AetherSlice & ReqForge ↗',
    badge: 'Empirical SE · Java',
    stack: ['Java', 'Slicer4J', 'Soot IR', 'JUnit 5', 'LLM Prompt Engineering'],
    concurrencySpecs: {
      protocol: 'JVM Dynamic Execution Tracer',
      lockModel: 'Thread-Local Trace Collection',
      isolation: 'Sandboxed Fault Reproduction Harness',
      latency: 'Deterministic backward traversal in O(E)',
    },
    summary:
      'Feeding entire multi-thousand line enterprise codebases to LLMs for automated program repair exhausts prompt context limits and induces hallucinated modifications.',
    solution:
      'Engineered an empirical evaluation pipeline combining Slicer4J, Soot, and JUnit to isolate exact dynamic backward slices for failing tests, pruning 68.4% of irrelevant tokens while retaining 100% of causal defect statements. Companion TypeScript AST/CFG/PDG slicer and ISO-29148 BM25 traceability tooling is published in AetherSlice & ReqForge.',
    verified: 'VERIFIED: SLICER4J · SOOT · DEFECTS4J · 68.4% TOKEN REDUCTION',
  },
};

const STAGE_TABS = [
  { key: 'trippulse', num: '1.', label: 'TRIPPULSE (JAVA 21)' },
  { key: 'ticket-booking', num: '2.', label: 'TICKET BOOKING (GO SAGA)' },
  { key: 'researcher-cockpit', num: '3.', label: 'JABREF PR #14963 (MERGED)' },
  { key: 'deutsch-companion', num: '4.', label: 'DEUTSCH COMPANION (SWIFT/PY)' },
  { key: 'mlx-lora-reranker', num: '5.', label: 'MLX LORA & NLI (AI/ML)' },
  { key: 'usagi-buddy', num: '6.', label: 'USAGI BUDDY (ELECTRON)' },
] as const;

const STAGE_SHEETS = Object.values(SHEETS).filter((sheet) => sheet.id !== 'slicer4j-research');

interface FeaturedSystem {
  key: string;
  title: string;
  kicker: string;
  summary: React.ReactNode;
  proof: { badge: string; text: string; tone?: 'vermilion' | 'cobalt' | 'emerald' };
  specs: { label: string; value: string; valueClass?: string }[];
}

const FEATURED_SYSTEMS: FeaturedSystem[] = [
  {
    key: 'trippulse',
    title: 'TripPulse — EU Multimodal Mobility Platform',
    kicker: 'DISTRIBUTED MICROSERVICES · JAVA 21 · SPRING BOOT 3.4 · OPENAPI 3.0',
    summary: (
      <>
        Engineered four Spring Boot 3.4 services behind a parallel BFF fan-out:{' '}
        <code className="font-mono font-bold text-[var(--ink)] bg-[var(--paper)] px-1.5 py-0.5 border border-[var(--rule-strong)]">api-gateway</code>{' '}
        aggregates <strong className="text-[var(--ink)]">mobility-service</strong> (MOTIS / Transitous GTFS rail+street routing, D-Ticket, Caffeine cache),{' '}
        <strong className="text-[var(--ink)]">context-service</strong> (Open-Meteo weather, Nager.Date holidays, Wikipedia / Overpass POIs), and{' '}
        <strong className="text-[var(--ink)]">itinerary-ai-service</strong> (PostgreSQL 16, Flyway, JPA, grounded Spot Story).
      </>
    ),
    proof: {
      badge: 'PARTIAL-FAILURE CONTRACT',
      text: 'Circuit breakers degrade failing branches with status: PARTIAL, while @RestControllerAdvice guarantees { code, message, correlationId } error envelopes — never HTTP 200 on error.',
      tone: 'vermilion',
    },
    specs: [
      { label: 'Core Stack:', value: 'Java 21 / Spring Boot 3.4' },
      { label: 'Services:', value: '4 Spring Boot Modules' },
      { label: 'Data Layer:', value: 'PostgreSQL 16 · Flyway · Caffeine' },
      { label: 'Contracts:', value: 'OpenAPI 3.0 · React 19 + Leaflet' },
      { label: 'Verification:', value: '23 test files · 31 Vitest tests', valueClass: 'text-emerald-700' },
    ],
  },
  {
    key: 'ticket-booking',
    title: 'Event Ticket Booking System (v2 Distributed Saga)',
    kicker: 'DISTRIBUTED SAGA · GO 1.22 · POSTGRESQL 16 (5 SCHEMAS) · REDIS 7 · RABBITMQ DLX/DLQ',
    summary: (
      <>
        Upgraded to <strong className="text-[var(--ink)]">6 containerized Go services</strong> behind centralized NGINX{' '}
        <code className="font-mono font-bold text-[var(--ink)] bg-[var(--paper)] px-1.5 py-0.5 border border-[var(--rule-strong)]">auth_request</code> JWT verification:{' '}
        catalog, inventory (<code className="font-mono font-bold text-[var(--ink)] bg-[var(--paper)] px-1.5 py-0.5 border border-[var(--rule-strong)]">SELECT ... FOR UPDATE</code> row locks + Redis 7 atomic TTL hold leases), booking (compensating Saga + pure-Go %PDF-1.4 VAT tax invoices), auth (OWASP anti-IDOR/anti-escalation), and notification (RabbitMQ worker with DLX/DLQ fault isolation). Strict database-per-service isolation spans 5 PostgreSQL schemas with an OpenAPI 3.0.3 CI gate.
      </>
    ),
    proof: {
      badge: 'LOAD TEST RESOLUTION: 50 SIMULTANEOUS REQUESTS',
      text: 'Exactly 1 booking commits (200 OK), 49 are rejected with conflict status, 0 seats are oversold, and p99 latency holds at 24ms — verified across 64 test files.',
      tone: 'vermilion',
    },
    specs: [
      { label: 'Core Stack:', value: 'Go 1.22 · 6 Services' },
      { label: 'Data Layer:', value: 'PostgreSQL 16 (5 Schemas) + Redis 7' },
      { label: 'Messaging:', value: 'RabbitMQ DLX/DLQ Workers' },
      { label: 'Gateway:', value: 'NGINX auth_request JWT' },
      { label: 'Verification:', value: '64 test files · OpenAPI 3.0.3 gate', valueClass: 'text-emerald-700' },
    ],
  },
  {
    key: 'researcher-cockpit',
    title: 'JabRef Researcher Cockpit (Merged Upstream PR #14963)',
    kicker: 'MERGED OPEN SOURCE · JABREF CORE · JAVA JDK 25 · WEBEXTENSIONS API',
    summary: (
      <>
        Official <strong className="text-emerald-700">MERGED upstream contribution</strong>{' '}
        <code className="font-mono font-bold text-[var(--ink)] bg-[var(--paper)] px-1.5 py-0.5 border border-[var(--rule-strong)]">JabRef/jabref#14963 — feat: Add PDF Upload endpoint to EntryResource</code>, paired with a browser WebExtension scraping IEEE Xplore, arXiv, and Google Scholar. DOM scrapers extract metadata, PDFs, and citations over local loopback REST IPC into the JDK 25 JabRef desktop core.
      </>
    ),
    proof: {
      badge: 'MERGED UPSTREAM PR #14963',
      text: 'PDF Upload endpoint to EntryResource merged into the official JabRef codebase via public pull request #14963.',
      tone: 'emerald',
    },
    specs: [
      { label: 'Upstream Status:', value: 'MERGED PR #14963', valueClass: 'font-mono text-emerald-700' },
      { label: 'Backend Daemon:', value: 'Java (JDK 25 / JabRef Core)' },
      { label: 'Client Sandbox:', value: 'JavaScript (ESNext) WebExtension' },
      { label: 'Scraper Targets:', value: 'IEEE Xplore · arXiv · Scholar' },
      { label: 'Transport:', value: 'Local Loopback REST IPC' },
    ],
  },
  {
    key: 'deutsch-companion',
    title: 'DeutschCompanion — 4-Surface German Learning Ecosystem',
    kicker: 'MULTI-SURFACE NATIVE & LOCAL AI · SWIFT 6 + FASTAPI + MANIFEST V3',
    summary: (
      <>
        Local-first four-surface platform: a native <strong className="text-[var(--ink)]">Swift 6</strong> menu-bar word ticker and fullscreen game-aware click-through HUD daemon (NSWorkspace + CGWindowListCopyWindowInfo + launchd KeepAlive + WKWebView), a <strong className="text-[var(--ink)]">Python 3.13 FastAPI + SQLite</strong> local brain on :8765, a zero-skip PDF textbook OCR ledger (A1.1–B1.2, PyMuPDF + macOS Vision de-DE + Anna TTS), a <strong className="text-[var(--ink)]">Manifest V3</strong> YouTube Shadow-DOM trilingual DE/EN/VI subtitle dock with [der/die/das] grammar tagging, and a React 19 study/exam studio.
      </>
    ),
    proof: {
      badge: '56 AUTOMATED TEST FILES',
      text: 'Verified across three runtimes — pytest, swift test, and vitest — with every vocabulary and OCR state persisted locally in SQLite.',
      tone: 'cobalt',
    },
    specs: [
      { label: 'Native Daemon:', value: 'Swift 6 AppKit / WKWebView' },
      { label: 'Local Brain:', value: 'Python 3.13 FastAPI + SQLite :8765' },
      { label: 'OCR Ingest:', value: 'PyMuPDF + Vision de-DE + TTS' },
      { label: 'Surfaces:', value: 'MV3 Subtitle Dock + React 19 Studio' },
      { label: 'Verification:', value: '56 test files · 3 runtimes', valueClass: 'text-emerald-700' },
    ],
  },
  {
    key: 'mlx-lora-reranker',
    title: 'Offline Academic MLX LoRA & NLI Reranker',
    kicker: 'APPLIED ML SYSTEMS · 4-BIT MLX LORA · DEBERTA-V3 NLI GUARDRAILS',
    summary: (
      <>
        End-to-end offline LLM fine-tuning and verification pipeline: 4-bit masked-prompt MLX LoRA (<code className="font-mono font-bold text-[var(--ink)] bg-[var(--paper)] px-1.5 py-0.5 border border-[var(--rule-strong)]">rank=16, iters=1200</code>) plus Round-2 Rejection-Sampled Fine-Tuning (RFT), deterministic multiset placeholder locking (<strong className="text-[var(--ink)]">KeywordLocker __LOCK_k__</strong>) preserving 100% of citations, metrics, and standards, and memory-safe execution: Stage 1 MLX batch generation → <code className="font-mono font-bold text-[var(--ink)] bg-[var(--paper)] px-1.5 py-0.5 border border-[var(--rule-strong)]">mx.clear_cache()</code> → Stage 2 PyTorch MPS DeBERTa-v3 NLI entailment/contradiction and MPNet semantic guardrails.
      </>
    ),
    proof: {
      badge: '91 OFFLINE UNIT TESTS · 2-TIER TEMPERATURE RETRY',
      text: 'Deterministic locking preserves every citation and signed metric across a 0.30 → 0.18 adaptive temperature cascade, validated by 91 offline unit tests.',
      tone: 'cobalt',
    },
    specs: [
      { label: 'Fine-Tuning:', value: 'Apple MLX 4-bit LoRA + RFT' },
      { label: 'Generator:', value: 'Mistral-Nemo-4bit' },
      { label: 'Locking:', value: 'KeywordLocker __LOCK_k__ multiset' },
      { label: 'Evaluators:', value: 'DeBERTa-v3 NLI + MPNet cosine' },
      { label: 'Verification:', value: '91 offline unit tests', valueClass: 'text-emerald-700' },
    ],
  },
  {
    key: 'usagi-buddy',
    title: 'Usagi Buddy — Multi-Window Desktop Companion',
    kicker: 'DESKTOP SYSTEMS · ELECTRON 33 · TYPESCRIPT 5 · HTML5 CANVAS 2D',
    summary: (
      <>
        Architected a cross-platform desktop companion with a 60 FPS HTML5 Canvas 2D physics loop (kick-and-glide swimming, cursor attraction, multi-monitor boundary clamping) and zero-latency per-pixel alpha hit-testing via{' '}
        <code className="font-mono font-bold text-[var(--ink)] bg-[var(--paper)] px-1.5 py-0.5 border border-[var(--rule-strong)]">setIgnoreMouseEvents(true, &#123; forward: true &#125;)</code>, ensuring transparent overlay pixels never capture IDE or browser clicks. Synchronizes 4 windows over Electron IPC with an 8-locale natural-language recurring quest parser.
      </>
    ),
    proof: {
      badge: '17 VITEST SUITES PASSED',
      text: 'Deterministic coverage for physics equations, per-pixel alpha hit-testing, state persistence, and 8-locale i18n.',
      tone: 'emerald',
    },
    specs: [
      { label: 'Framework:', value: 'Electron 33 / TypeScript 5' },
      { label: 'Physics Engine:', value: 'HTML5 Canvas 2D (60 FPS)' },
      { label: 'Hit-Testing:', value: 'Per-Pixel Alpha Forwarding' },
      { label: 'IPC Topology:', value: '4 Windows · Preload Isolation' },
      { label: 'Verification:', value: '17 Vitest test suites', valueClass: 'text-emerald-700' },
    ],
  },
];

export default function Home() {
  const [activeSheetKey, setActiveSheetKey] = useState<string>('trippulse');
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [committedCount, setCommittedCount] = useState<number>(1);
  const [rejectedCount, setRejectedCount] = useState<number>(49);
  const [isGhostActive, setIsGhostActive] = useState<boolean>(false);
  const [drawerSheet, setDrawerSheet] = useState<SheetData | null>(null);

  const activeSheet = SHEETS[activeSheetKey] || SHEETS['trippulse'];
  const stageClass = (id: string) =>
    `col-start-1 row-start-1 min-w-0 ${activeSheetKey === id ? '' : 'hidden sm:block sm:invisible'}`;

  // Handle ESC key to close drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerSheet(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const triggerSpikeSimulation = () => {
    setIsSimulating(true);
    setCommittedCount(0);
    setRejectedCount(0);

    setTimeout(() => {
      setCommittedCount(1);
      setRejectedCount(49);
      setIsSimulating(false);
    }, 900);
  };

  const toggleGhostMode = () => {
    setIsGhostActive((prev) => !prev);
  };

  return (
    <div className="blueprint-grid min-h-screen text-[var(--ink)] p-2 sm:p-4 md:p-6 lg:p-8 selection:bg-[var(--cobalt)] selection:text-[var(--paper)]">
      {/* Outer Technical Frame */}
      <div className="max-w-[1480px] mx-auto border-2 border-[var(--ink)] bg-[var(--paper)]/95">

        {/* ========================================================================= */}
        {/* FIRST VIEWPORT COMPOSITION: RAIL + HEADER + STAGE + PROOF + TITLE BLOCK */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] border-b-2 border-[var(--ink)]">

          {/* LEFT COORDINATE RAIL */}
          <aside className="border-b-2 lg:border-b-0 lg:border-r-2 border-[var(--ink)] p-5 md:p-6 flex flex-col justify-between gap-6 bg-[var(--paper-elevated)]">
            <div className="space-y-6">
              {/* Identity & Sheet Identification */}
              <div className="pb-5 border-b border-[var(--rule-strong)]">
                <div className="font-mono text-xs font-bold text-[var(--vermilion)] tracking-wider">
                  PORTFOLIO // SYS-ENG
                </div>
                <div className="font-display text-2xl font-black tracking-tight text-[var(--ink)] mt-1">
                  ST. NGUYEN
                </div>
                <div className="flex items-center gap-1.5 font-sans text-xs text-[var(--ink-muted)] mt-1">
                  <MapPin size={13} className="text-[var(--cobalt)] shrink-0" />
                  <span>Hildesheim, Germany</span>
                </div>
                <div className="mt-3 pt-3 border-t border-[var(--rule)] font-mono text-xs font-bold text-emerald-700 leading-relaxed">
                  AVAILABLE IMMEDIATELY · WORKING STUDENT (20H/WK) OR JUNIOR ENGINEER (DE / REMOTE)
                </div>
              </div>

              {/* Coordinate Navigation Links */}
              <nav className="space-y-1.5 font-sans" aria-label="Portfolio Navigation">
                <a
                  href="#systems"
                  className="flex items-center justify-between p-2.5 rounded-none text-sm font-medium hover:bg-[var(--paper)] hover:text-[var(--cobalt)] border border-transparent hover:border-[var(--ink)] transition-colors group"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-[var(--cobalt)] font-mono font-bold text-xs">1.</span>
                    <span className="font-semibold text-[var(--ink)]">Projects &amp; Systems</span>
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)] group-hover:text-[var(--ink)]">06</span>
                </a>
                <a
                  href="#experience"
                  className="flex items-center justify-between p-2.5 rounded-none text-sm font-medium hover:bg-[var(--paper)] hover:text-[var(--cobalt)] border border-transparent hover:border-[var(--ink)] transition-colors group"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-[var(--cobalt)] font-mono font-bold text-xs">2.</span>
                    <span className="font-semibold text-[var(--ink)]">Experience</span>
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)] group-hover:text-[var(--ink)]">02</span>
                </a>
                <a
                  href="#research"
                  className="flex items-center justify-between p-2.5 rounded-none text-sm font-medium hover:bg-[var(--paper)] hover:text-[var(--cobalt)] border border-transparent hover:border-[var(--ink)] transition-colors group"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-[var(--cobalt)] font-mono font-bold text-xs">3.</span>
                    <span className="font-semibold text-[var(--ink)]">SE Research</span>
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)] group-hover:text-[var(--ink)]">02</span>
                </a>
                <a
                  href="#architecture"
                  className="flex items-center justify-between p-2.5 rounded-none text-sm font-medium hover:bg-[var(--paper)] hover:text-[var(--cobalt)] border border-transparent hover:border-[var(--ink)] transition-colors group"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-[var(--cobalt)] font-mono font-bold text-xs">4.</span>
                    <span className="font-semibold text-[var(--ink)]">Contract-First QA</span>
                  </span>
                  <span className="text-[var(--ink-muted)]">↗</span>
                </a>
              </nav>
            </div>

            {/* CTAs and External Verification Links */}
            <div className="pt-6 space-y-2.5 font-sans">
              <a
                href="/Son_Thien_Nguyen_CV.pdf"
                download
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-[var(--vermilion)] text-white hover:bg-[#b82e18] border border-[var(--rule-strong)] font-mono text-xs font-bold tracking-wider transition-colors whitespace-nowrap shrink-0"
                title="Download CV (PDF)"
              >
                <Download size={15} className="shrink-0" />
                <span>Download CV (PDF)</span>
              </a>

              <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
                <a
                  href="https://github.com/sonthien22501"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 border border-[var(--rule-strong)] bg-white hover:bg-[var(--paper)] hover:text-[var(--cobalt)] transition-colors text-[var(--ink)] whitespace-nowrap shrink-0"
                  title="GitHub Profile"
                >
                  <Code2 size={14} className="shrink-0" />
                  <span>GitHub ↗</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/sonthien225/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 border border-[var(--rule-strong)] bg-white hover:bg-[var(--paper)] hover:text-[var(--cobalt)] transition-colors text-[var(--ink)] whitespace-nowrap shrink-0"
                  title="LinkedIn Profile"
                >
                  <span>LinkedIn ↗</span>
                </a>
              </div>

              <a
                href="mailto:thien.rodannguyen@gmail.com"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-3 border border-[var(--rule-strong)] bg-white hover:bg-[var(--paper)] hover:text-[var(--cobalt)] transition-colors text-xs sm:text-sm font-medium text-[var(--ink)]"
                title="Email Direct: thien.rodannguyen@gmail.com"
              >
                <Mail size={14} className="shrink-0 text-[var(--cobalt)]" />
                <span className="truncate">thien.rodannguyen@gmail.com ↗</span>
              </a>
            </div>
          </aside>

          {/* MAIN COLUMN: TOP HEADER + STAGE & TELEMETRY + BOTTOM TITLE BLOCK */}
          <div className="flex flex-col min-w-0">

            {/* TOP HEADER BLOCK */}
            <header className="border-b-2 border-[var(--ink)] p-5 md:p-8 flex flex-col md:flex-row md:items-start justify-between gap-4 bg-[var(--paper)]">
              <div className="min-w-0 space-y-2">
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight text-[var(--ink)] leading-none">
                  SON THIEN NGUYEN
                </h1>
                <div className="flex items-start gap-2 font-mono text-xs sm:text-xs font-bold text-emerald-700 tracking-wide leading-relaxed max-w-xl">
                  <span className="w-2 h-2 bg-emerald-600 inline-block mt-1 shrink-0" />
                  <span>AVAILABLE IMMEDIATELY · WORKING STUDENT (20H/WK) OR JUNIOR ENGINEER (DE / REMOTE)</span>
                </div>
              </div>

              {/* Technical Stack Ledger */}
              <div className="md:text-right space-y-1.5 shrink-0 font-sans">
                <div className="font-mono text-xs font-bold text-[var(--ink)] tracking-wider">
                  BACKEND &amp; DISTRIBUTED SYSTEMS ENGINEER
                </div>
                <div className="text-[var(--cobalt)] text-sm font-semibold">
                  JAVA 21 SPRING BOOT · GO · POSTGRESQL · KAFKA / RABBITMQ · DOCKER &amp; K8S
                </div>
                <div className="text-[var(--ink-muted)] text-xs flex flex-wrap md:justify-end items-center gap-2 font-mono">
                  <span>M.SC. SOFTWARE ENGINEERING · PORTFOLIO</span>
                  <span className="w-2 h-2 bg-[var(--cobalt)] inline-block" />
                </div>
                <div className="flex flex-wrap md:justify-end items-center gap-2 pt-1 font-mono">
                  <a
                    href="/Son_Thien_Nguyen_CV.pdf"
                    download
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-3 py-1.5 bg-[var(--vermilion)] text-white hover:bg-[#b82e18] border border-[var(--rule-strong)] text-xs font-bold tracking-wider transition-colors"
                  >
                    <Download size={14} className="shrink-0" />
                    <span>Download CV (PDF)</span>
                  </a>
                  <a
                    href="mailto:thien.rodannguyen@gmail.com"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-3 py-1.5 bg-white text-[var(--ink)] hover:text-[var(--cobalt)] border border-[var(--rule-strong)] text-xs font-semibold transition-colors"
                  >
                    <span>thien.rodannguyen@gmail.com ↗</span>
                  </a>
                </div>
              </div>
            </header>

            {/* CENTER INTERACTIVE ARCHITECTURE STAGE & RIGHT TELEMETRY PROOF */}
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] flex-1">

              {/* STAGE CONTAINER */}
              <section className="p-5 md:p-8 border-b-2 xl:border-b-0 xl:border-r-2 border-[var(--ink)] flex flex-col justify-between bg-[var(--paper)]">
                <div className="space-y-4">

                  {/* Sheet Switcher Tabs */}
                  <div className="flex flex-wrap items-center gap-2 border-b border-[var(--rule-strong)] pb-4 font-sans">
                    {STAGE_TABS.map((tab) => (
                      <button
                        key={tab.key}
                        className={`whitespace-nowrap shrink-0 px-3 py-1.5 text-xs sm:text-sm font-semibold border transition-all ${
                          activeSheetKey === tab.key
                            ? 'border-[var(--ink)] bg-[var(--cobalt)] text-white shadow-xs'
                            : 'border-[var(--rule-strong)] bg-white text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                        }`}
                        onClick={() => setActiveSheetKey(tab.key)}
                      >
                        <span className="font-mono font-bold mr-1">{tab.num}</span> {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Stage Headline (all sheets stacked so wrapping never shifts the layout) */}
                  <div className="grid">
                    {STAGE_SHEETS.map((sheet) => (
                      <div key={sheet.id} className={stageClass(sheet.id)}>
                        <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink)] tracking-tight text-balance">
                          {sheet.headline}
                        </h2>
                        <div className="font-mono text-xs text-[var(--cobalt)] font-semibold mt-1">
                          {sheet.sheetCode}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Architecture Stage Visualizations */}
                  <div className="relative grid border-1.5 border-[var(--ink)] bg-white p-4 sm:p-6 overflow-hidden">
                    {/* Background grid watermark */}
                    <div className="absolute inset-0 pointer-events-none opacity-20 blueprint-grid" />

                    {/* TICKET BOOKING PANEL */}
                    <div className={`${stageClass('ticket-booking')} space-y-4`}>
                      {/* Interactive SVG Diagram */}
                      <div className="w-full overflow-x-auto">
                        <svg
                          viewBox="0 0 680 200"
                          className="w-full min-w-[560px] h-auto text-[var(--ink)]"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          {/* Static Connection Guides */}
                          <path
                            d="M 120 100 C 180 100, 180 100, 240 100"
                            stroke="var(--rule-strong)"
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                          />
                          <path
                            d="M 370 100 C 420 100, 420 70, 470 70"
                            stroke="var(--cobalt)"
                            strokeWidth="2"
                          />
                          <path
                            d="M 370 100 C 420 100, 420 135, 470 135"
                            stroke="var(--vermilion)"
                            strokeWidth="2"
                            strokeDasharray="3 3"
                          />

                          {/* Animated Curving Trajectories (Spike simulation) */}
                          {isSimulating ? (
                            <>
                              <path
                                d="M 120 100 C 180 85, 200 85, 240 100"
                                stroke="var(--vermilion)"
                                strokeWidth="3"
                                strokeDasharray="8 6"
                                className="animate-pulse"
                              />
                              <path
                                d="M 120 100 C 180 115, 200 115, 240 100"
                                stroke="var(--vermilion)"
                                strokeWidth="3"
                                strokeDasharray="8 6"
                                className="animate-pulse"
                              />
                              <path
                                d="M 370 100 C 410 70, 430 70, 470 70"
                                stroke="var(--cobalt)"
                                strokeWidth="3"
                              />
                              <path
                                d="M 370 100 C 410 135, 430 135, 470 135"
                                stroke="var(--vermilion)"
                                strokeWidth="3"
                                strokeDasharray="4 4"
                              />
                            </>
                          ) : (
                            <>
                              <circle cx="180" cy="100" r="3" fill="var(--cobalt)" />
                              <circle cx="210" cy="100" r="3" fill="var(--vermilion)" />
                            </>
                          )}

                          {/* Node 1: NGINX Gateway */}
                          <g transform="translate(15, 75)">
                            <rect
                              width="115"
                              height="54"
                              fill="#FAF8F3"
                              stroke="var(--ink)"
                              strokeWidth="1.5"
                            />
                            <text x="57" y="24" textAnchor="middle" fontSize="12" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--ink)">
                              NGINX
                            </text>
                            <text x="57" y="42" textAnchor="middle" fontSize="12" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">
                              auth_request JWT
                            </text>
                          </g>

                          {/* Node 2: Go Booking Svc */}
                          <g transform="translate(240, 68)">
                            <rect
                              width="140"
                              height="64"
                              fill="#FAF8F3"
                              stroke="var(--cobalt)"
                              strokeWidth="2"
                            />
                            <text x="70" y="27" textAnchor="middle" fontSize="12" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--cobalt)">
                              Go Booking Svc
                            </text>
                            <text x="70" y="47" textAnchor="middle" fontSize="12" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">
                              Saga · VAT PDF
                            </text>
                          </g>

                          {/* Node 3A: 1 Committed Seat */}
                          <g transform="translate(460, 42)">
                            <rect
                              width="210"
                              height="50"
                              fill="#ecfdf5"
                              stroke="#059669"
                              strokeWidth="1.5"
                            />
                            <text x="105" y="22" textAnchor="middle" fontSize="12" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="#047857">
                              1 COMMITTED SEAT (200 OK)
                            </text>
                            <text x="105" y="38" textAnchor="middle" fontSize="12" fontFamily="var(--font-fira-code)" fill="#065f46">
                              FOR UPDATE + Redis TTL
                            </text>
                          </g>

                          {/* Node 3B: 49 Conflict Rejection */}
                          <g transform="translate(460, 112)">
                            <rect
                              width="210"
                              height="50"
                              fill="#fef2f2"
                              stroke="var(--vermilion)"
                              strokeWidth="1.5"
                            />
                            <text x="105" y="22" textAnchor="middle" fontSize="12" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--vermilion)">
                              49 CONFLICTS (409 / TIMEOUT)
                            </text>
                            <text x="105" y="38" textAnchor="middle" fontSize="12" fontFamily="var(--font-fira-code)" fill="#991b1b">
                              RabbitMQ DLQ · 5 Schemas
                            </text>
                          </g>
                        </svg>
                      </div>

                      {/* Interactive Trigger & Telemetry Status Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--rule)]">
                        <button
                          onClick={triggerSpikeSimulation}
                          disabled={isSimulating}
                          className="whitespace-nowrap shrink-0 px-4 py-2 bg-[var(--ink)] text-white hover:bg-[var(--cobalt)] font-sans text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 border border-[var(--ink)] disabled:opacity-60"
                        >
                          <Play size={14} className={isSimulating ? 'animate-spin' : ''} />
                          <span>{isSimulating ? 'DISPATCHING 50 REQS...' : 'Simulate 50x Contention Spike'}</span>
                        </button>

                        <div className="font-mono text-xs font-bold flex flex-wrap items-center gap-2 bg-[var(--paper)] px-3 py-1.5 border border-[var(--rule-strong)]">
                          <span className="text-emerald-700 tabular-nums">{committedCount} COMMITTED</span>
                          <span className="text-[var(--ink-muted)]">·</span>
                          <span className="text-[var(--vermilion)] tabular-nums">{rejectedCount} CONFLICT REJECTED</span>
                          <span className="text-[var(--ink-muted)]">·</span>
                          <span className="text-[var(--cobalt)]">0 OVERSOLD</span>
                        </div>
                      </div>
                    </div>

                    {/* TRIPPULSE PANEL */}
                    <div className={`${stageClass('trippulse')} space-y-4`}>
                      <div className="p-4 bg-[var(--paper)] border border-[var(--rule-strong)] space-y-3 font-sans">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2 font-mono text-xs">
                          <span className="font-bold text-[var(--cobalt)]">PARALLEL BFF FAN-OUT // 4 SPRING BOOT 3.4 SERVICES</span>
                          <span className="text-[var(--vermilion)] bg-[#fef2f2] px-2 py-0.5 border border-[var(--vermilion)] font-bold whitespace-nowrap shrink-0">
                            status: PARTIAL
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                          <div className="p-3 bg-white border border-[var(--cobalt)] space-y-1">
                            <div className="font-mono font-bold text-[var(--cobalt)]">[1] api-gateway</div>
                            <div className="text-[var(--ink-muted)] leading-relaxed">
                              Parallel BFF fan-out across three services, OpenAPI 3.0 aggregation contract, correlation-ID error envelopes.
                            </div>
                          </div>
                          <div className="p-3 bg-white border border-[var(--ink)] space-y-1">
                            <div className="font-mono font-bold text-[var(--ink)]">[2] mobility-service</div>
                            <div className="text-[var(--ink-muted)] leading-relaxed">
                              MOTIS / Transitous GTFS rail + street routing, D-Ticket integration, Caffeine cache for repeated route queries.
                            </div>
                          </div>
                          <div className="p-3 bg-white border border-[var(--ink)] space-y-1">
                            <div className="font-mono font-bold text-[var(--ink)]">[3] context-service</div>
                            <div className="text-[var(--ink-muted)] leading-relaxed">
                              Open-Meteo weather, Nager.Date public holidays, Wikipedia and Overpass POI enrichment under circuit breakers.
                            </div>
                          </div>
                          <div className="p-3 bg-white border border-[var(--ink)] space-y-1">
                            <div className="font-mono font-bold text-[var(--ink)]">[4] itinerary-ai-service</div>
                            <div className="text-[var(--ink-muted)] leading-relaxed">
                              PostgreSQL 16 + Flyway + JPA persistence for generated itineraries and grounded Spot Stories.
                            </div>
                          </div>
                        </div>
                        <div className="font-mono text-xs text-[var(--ink-muted)] border-t border-[var(--rule)] pt-2">
                          ERROR ENVELOPE: {'{ code, message, correlationId }'} · NEVER HTTP 200 ON ERROR
                        </div>
                      </div>
                      <div className="font-sans text-xs text-[var(--ink-muted)] flex items-center gap-2">
                        <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                        <span>Graceful degradation: failing branches yield explicit status: PARTIAL instead of cascading failure.</span>
                      </div>
                    </div>

                    {/* RESEARCHER COCKPIT PANEL */}
                    <div className={`${stageClass('researcher-cockpit')} space-y-4`}>
                      <div className="p-4 bg-[var(--paper)] border border-[var(--rule-strong)] space-y-3 font-sans text-xs sm:text-sm">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2 font-mono text-xs">
                          <span className="font-bold text-[var(--cobalt)]">CROSS-ORIGIN CLIENT/SERVER ARCHITECTURE</span>
                          <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-300 font-bold whitespace-nowrap shrink-0">
                            PR #14963 MERGED
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="p-3 bg-white border border-[var(--ink)] space-y-1">
                            <div className="font-bold text-[var(--ink)] font-mono text-xs">[1] WebExtension</div>
                            <div className="text-[var(--ink-muted)] leading-relaxed">
                              Content scripts on IEEE Xplore, arXiv, and Google Scholar parsing live DOM nodes.
                            </div>
                          </div>
                          <div className="p-3 bg-white border border-[var(--cobalt)] space-y-1">
                            <div className="font-bold text-[var(--cobalt)] font-mono text-xs">[2] Loopback REST IPC</div>
                            <div className="text-[var(--ink-muted)] leading-relaxed">
                              Secure cross-origin payload transmission to local desktop port with token auth.
                            </div>
                          </div>
                          <div className="p-3 bg-white border border-[var(--ink)] space-y-1">
                            <div className="font-bold text-[var(--ink)] font-mono text-xs">[3] JabRef JDK 25</div>
                            <div className="text-[var(--ink-muted)] leading-relaxed">
                              Java desktop daemon parses BibTeX entries, deduplicates, and links uploaded PDFs.
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="font-sans text-xs text-[var(--ink-muted)] flex items-center gap-2">
                        <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                        <span>Factual Proof: MERGED upstream PR #14963 — feat: Add PDF Upload endpoint to EntryResource.</span>
                      </div>
                    </div>

                    {/* DEUTSCH COMPANION PANEL */}
                    <div className={`${stageClass('deutsch-companion')} space-y-4`}>
                      <div className="p-4 bg-[var(--paper)] border border-[var(--rule-strong)] space-y-3 font-sans">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2 font-mono text-xs">
                          <span className="font-bold text-[var(--cobalt)]">4-SURFACE LOCAL-FIRST TOPOLOGY // FASTAPI :8765</span>
                          <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-300 font-bold whitespace-nowrap shrink-0">
                            56 TEST FILES
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                          <div className="p-3 bg-white border border-[var(--cobalt)] space-y-1">
                            <div className="font-mono font-bold text-[var(--cobalt)]">[1] Swift 6 macOS Daemon</div>
                            <div className="text-[var(--ink-muted)] leading-relaxed">
                              Menu-bar word ticker + game-aware click-through HUD (NSWorkspace · CGWindowListCopyWindowInfo · launchd KeepAlive · WKWebView).
                            </div>
                          </div>
                          <div className="p-3 bg-white border border-[var(--ink)] space-y-1">
                            <div className="font-mono font-bold text-[var(--ink)]">[2] FastAPI + SQLite Brain</div>
                            <div className="text-[var(--ink-muted)] leading-relaxed">
                              Python 3.13 local brain on :8765 owning vocabulary, review history, and study state on-device.
                            </div>
                          </div>
                          <div className="p-3 bg-white border border-[var(--ink)] space-y-1">
                            <div className="font-mono font-bold text-[var(--ink)]">[3] Zero-Skip OCR Ledger</div>
                            <div className="text-[var(--ink-muted)] leading-relaxed">
                              PyMuPDF + macOS Vision de-DE OCR ingests A1.1–B1.2 textbook pages without skipping, with Anna TTS.
                            </div>
                          </div>
                          <div className="p-3 bg-white border border-[var(--ink)] space-y-1">
                            <div className="font-mono font-bold text-[var(--ink)]">[4] MV3 YouTube Dock + Studio</div>
                            <div className="text-[var(--ink-muted)] leading-relaxed">
                              Shadow-DOM trilingual DE/EN/VI subtitles with [der/die/das] grammar tags, plus React 19 study/exam studio.
                            </div>
                          </div>
                        </div>
                        <div className="font-mono text-xs text-[var(--ink-muted)] border-t border-[var(--rule)] pt-2">
                          ON-DEVICE SQLITE :8765 · PYTEST + SWIFT TEST + VITEST · ZERO CLOUD DEPENDENCY
                        </div>
                      </div>
                      <div className="font-sans text-xs text-[var(--ink-muted)] flex items-center gap-2">
                        <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                        <span>Verified by 56 automated test files across native Swift, Python FastAPI, and web surfaces.</span>
                      </div>
                    </div>

                    {/* MLX LORA RERANKER PANEL */}
                    <div className={`${stageClass('mlx-lora-reranker')} space-y-4`}>
                      <div className="p-4 bg-[var(--paper)] border border-[var(--rule-strong)] space-y-3 font-sans">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2 font-mono text-xs">
                          <span className="font-bold text-[var(--cobalt)]">LOCK → 4-BIT MLX LORA → CLEAR CACHE → DEBERTA-V3 NLI</span>
                          <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-300 font-bold whitespace-nowrap shrink-0">
                            91 OFFLINE TESTS
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                          <div className="p-3 bg-white border border-[var(--cobalt)] space-y-1">
                            <div className="font-mono font-bold text-[var(--cobalt)]">[1] KeywordLocker</div>
                            <div className="text-[var(--ink-muted)] leading-relaxed">
                              __LOCK_k__ multiset bijection preserves citations and metrics; retry temp 0.30 → 0.18.
                            </div>
                          </div>
                          <div className="p-3 bg-white border border-[var(--ink)] space-y-1">
                            <div className="font-mono font-bold text-[var(--ink)]">[2] 4-Bit MLX LoRA</div>
                            <div className="text-[var(--ink-muted)] leading-relaxed">
                              Mistral-Nemo-4bit masked-prompt LoRA, rank=16, iters=1200, plus Round-2 RFT.
                            </div>
                          </div>
                          <div className="p-3 bg-white border border-[var(--ink)] space-y-1">
                            <div className="font-mono font-bold text-[var(--ink)]">[3] mx.clear_cache()</div>
                            <div className="text-[var(--ink-muted)] leading-relaxed">
                              Explicit cache eviction unloads the generator before evaluators load on MPS.
                            </div>
                          </div>
                          <div className="p-3 bg-white border border-[var(--ink)] space-y-1">
                            <div className="font-mono font-bold text-[var(--ink)]">[4] PyTorch MPS Guardrails</div>
                            <div className="text-[var(--ink-muted)] leading-relaxed">
                              DeBERTa-v3 NLI entailment/contradiction and MPNet semantic cosine reranking.
                            </div>
                          </div>
                        </div>
                        <div className="font-mono text-xs text-[var(--ink-muted)] border-t border-[var(--rule)] pt-2">
                          100% CITATIONS / METRICS / STANDARDS RESTORED · 2-STAGE MEMORY-SAFE EXECUTION
                        </div>
                      </div>
                      <div className="font-sans text-xs text-[var(--ink-muted)] flex items-center gap-2">
                        <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                        <span>Verified by 91 offline unit tests covering multiset locking, retry cascade, and guardrails.</span>
                      </div>
                    </div>

                    {/* USAGI BUDDY PANEL */}
                    <div className={`${stageClass('usagi-buddy')} space-y-4`}>
                      {/* Interactive Multi-Window IPC Topology Diagram */}
                      <div className="p-4 bg-[var(--paper)] border border-[var(--rule-strong)] space-y-3 font-sans">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2 font-mono text-xs">
                          <span className="font-bold text-[var(--cobalt)]">4-WINDOW ELECTRON IPC &amp; CANVAS HIT-TESTING</span>
                          <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-300 font-bold whitespace-nowrap shrink-0">
                            60 FPS CANVAS ENGINE
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-xs">
                          <div className="p-3 bg-white border border-[var(--ink)] space-y-1">
                            <div className="font-mono font-bold text-[var(--ink)]">[1] Overlay Window</div>
                            <div className="text-[var(--ink-muted)] leading-snug">
                              Transparent Canvas 2D at 60 FPS. Swimming &amp; cursor-hug attraction vectors.
                            </div>
                          </div>
                          <div className="p-3 bg-white border border-[var(--cobalt)] space-y-1">
                            <div className="font-mono font-bold text-[var(--cobalt)]">[2] Main Process</div>
                            <div className="text-[var(--ink-muted)] leading-snug">
                              ghostModeController.ts handles click-through setIgnoreMouseEvents forwarding.
                            </div>
                          </div>
                          <div className="p-3 bg-white border border-[var(--ink)] space-y-1">
                            <div className="font-mono font-bold text-[var(--ink)]">[3] Dashboard GUI</div>
                            <div className="text-[var(--ink-muted)] leading-snug">
                              Character skins, Pomodoro timers, and physics drag coefficient settings.
                            </div>
                          </div>
                          <div className="p-3 bg-white border border-[var(--ink)] space-y-1">
                            <div className="font-mono font-bold text-[var(--ink)]">[4] Sticky &amp; Tray</div>
                            <div className="text-[var(--ink-muted)] leading-snug">
                              Desktop-pinned quests, calendarStore.ts, and multi-monitor trayPositioner.
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Interactive Ghost Mode Simulation */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--rule)]">
                        <button
                          className="whitespace-nowrap shrink-0 px-4 py-2 bg-[var(--ink)] text-white hover:bg-[var(--cobalt)] font-sans text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 border border-[var(--ink)]"
                          onClick={toggleGhostMode}
                        >
                          <Sparkles size={14} />
                          <span>Toggle Hit-Test Simulator ({isGhostActive ? 'Cursor on Sprite' : 'Cursor on Transparency'})</span>
                        </button>

                        <div className="font-mono text-xs font-bold flex items-center gap-2 bg-[var(--paper)] px-3 py-1.5 border border-[var(--rule-strong)]">
                          {isGhostActive ? (
                            <span className="text-emerald-700">SPRITE OPAQUE (Alpha &gt; 20) → INTERACTIVE CLICK ENGAGED</span>
                          ) : (
                            <span className="text-[var(--cobalt)]">GHOST MODE → setIgnoreMouseEvents(true, forward: true)</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stage Bottom Verified Stamp */}
                <div className="mt-4 pt-3 border-t border-[var(--rule)] font-sans text-xs flex flex-wrap items-center justify-between gap-2 text-[var(--ink-muted)]">
                  <span className="font-mono">{activeSheet.verified}</span>
                  <span className="text-[var(--cobalt)] font-mono font-semibold">VERIFIED ARCHITECTURE</span>
                </div>
              </section>

              {/* RIGHT STRESS TELEMETRY & BATCH PROOF COLUMN */}
              <aside className="p-5 md:p-8 flex flex-col justify-between bg-[var(--paper-elevated)] space-y-6 font-sans">
                <div className="space-y-4">
                  {/* Proof Header */}
                  <div className="pb-3 border-b border-[var(--rule-strong)] flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--ink)] tracking-wider">
                      STRESS TELEMETRY &amp; PROOF
                    </span>
                    <span className="font-mono text-xs text-[var(--cobalt)] font-semibold">KEY METRICS</span>
                  </div>

                  {/* Metric cards stacked across all sheets so wrapping never shifts the layout */}
                  <div className="grid">
                    {STAGE_SHEETS.map((sheet) => (
                      <div
                        key={sheet.id}
                        className={`${stageClass(sheet.id)} space-y-4`}
                      >
                        {/* Metric Card 1 */}
                        <div className="p-4 bg-transparent border border-[var(--ink)] space-y-1">
                          <div className="font-mono text-xs font-bold text-[var(--cobalt)] tracking-wider">
                            {sheet.primaryMetric.label}
                          </div>
                          <div className="font-mono text-3xl lg:text-4xl font-black text-[var(--cobalt)] tabular-nums">
                            {sheet.primaryMetric.value}
                          </div>
                          <div className="text-sm text-[var(--ink-muted)] leading-relaxed pt-1">
                            {sheet.primaryMetric.desc}
                          </div>
                        </div>

                        {/* Metric Card 2 */}
                        <div className="p-4 bg-transparent border border-[var(--ink)] space-y-1">
                          <div className="font-mono text-xs font-bold text-[var(--ink)] tracking-wider">
                            {sheet.secondaryMetric.label}
                          </div>
                          <div className="font-mono text-3xl lg:text-4xl font-black text-[var(--ink)] tabular-nums">
                            {sheet.secondaryMetric.value}
                          </div>
                          <div className="text-sm text-[var(--ink-muted)] leading-relaxed pt-1">
                            {sheet.secondaryMetric.desc}
                          </div>
                        </div>

                        {/* Metric Card 3: Architecture Spec Parameters */}
                        <div className="p-4 bg-[var(--paper)] border border-[var(--rule-strong)] space-y-1.5 text-xs">
                          <div className="font-mono font-bold text-[var(--ink)] pb-1 border-b border-[var(--rule)]">
                            SPECIFICATION AUDIT // PARAMETERS
                          </div>
                          <div className="flex justify-between gap-2">
                            <span className="text-[var(--ink-muted)] shrink-0">Protocol:</span>
                            <span className="font-mono font-bold text-[var(--ink)] text-right">{sheet.concurrencySpecs.protocol}</span>
                          </div>
                          <div className="flex justify-between gap-2">
                            <span className="text-[var(--ink-muted)] shrink-0">Lock Model:</span>
                            <span className="font-mono font-bold text-[var(--cobalt)] text-right">{sheet.concurrencySpecs.lockModel}</span>
                          </div>
                          <div className="flex justify-between gap-2">
                            <span className="text-[var(--ink-muted)] shrink-0">Isolation:</span>
                            <span className="font-mono font-bold text-[var(--ink)] text-right">{sheet.concurrencySpecs.isolation}</span>
                          </div>
                          <div className="flex justify-between gap-2">
                            <span className="text-[var(--ink-muted)] shrink-0">Latency:</span>
                            <span className="font-mono font-bold text-[var(--vermilion)] text-right">{sheet.concurrencySpecs.latency}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inspect Drawer and Route Actions */}
                <div className="space-y-2 pt-2">
                  <button
                    className="w-full whitespace-nowrap shrink-0 py-3 px-4 bg-white hover:bg-[var(--paper)] text-[var(--ink)] text-sm font-semibold border border-[var(--ink)] hover:border-[var(--cobalt)] hover:text-[var(--cobalt)] transition-colors flex items-center justify-center gap-2"
                    onClick={() => setDrawerSheet(activeSheet)}
                  >
                    <FileText size={16} />
                    <span>Quick Spec Drawer</span>
                  </button>

                  <Link
                    href={activeSheet.route}
                    className="w-full whitespace-nowrap shrink-0 py-3 px-4 bg-[var(--ink)] hover:bg-[var(--cobalt)] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Full Case Study ↗</span>
                  </Link>
                </div>
              </aside>
            </div>

            {/* BOTTOM DIN TITLE-BLOCK LEDGER (3-COLUMN SUMMARY ROW) */}
            <footer className="grid grid-cols-1 md:grid-cols-3 border-t-2 border-[var(--ink)] bg-[var(--paper)] font-sans">
              {/* Cell 1: Netcompany */}
              <div className="p-4 md:p-5 border-b md:border-b-0 md:border-r border-[var(--ink)] flex flex-col justify-between space-y-2">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">
                  EXPERIENCE // NETCOMPANY
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[var(--ink)]">
                    IT Consultant — Spring Boot, Kafka, K8s
                  </div>
                  <div className="text-xs text-[var(--ink-muted)] mt-0.5">
                    Dec 2024 – Jan 2025 · Hanoi, Vietnam
                  </div>
                </div>
              </div>

              {/* Cell 2: TMA Solutions */}
              <div className="p-4 md:p-5 border-b md:border-b-0 md:border-r border-[var(--ink)] flex flex-col justify-between space-y-2">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">
                  EXPERIENCE // TMA SOLUTIONS
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[var(--ink)]">
                    Backend Intern — REST APIs &amp; Microservices
                  </div>
                  <div className="text-xs text-[var(--ink-muted)] mt-0.5">
                    Oct 2023 – Jan 2024 · Ho Chi Minh City, Vietnam
                  </div>
                </div>
              </div>

              {/* Cell 3: Education */}
              <div className="p-4 md:p-5 bg-[var(--ink)] text-[var(--paper)] flex flex-col justify-between space-y-2">
                <div className="font-mono text-xs font-bold text-slate-300">
                  EDUCATION // M.SC. SOFTWARE ENGINEERING
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-white">
                    University of Hildesheim, Germany
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    Expected 2027 · Software Product Lines &amp; Systems
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* BELOW-THE-FOLD SECTIONS: 1..4                                             */}
        {/* ========================================================================= */}
        <div className="p-5 sm:p-8 md:p-12 space-y-16 md:space-y-24 bg-[var(--paper)]">

          {/* SECTION 1: SYSTEMS ENGINEERING SPECIFICATIONS */}
          <section id="systems" className="scroll-mt-8 space-y-8 font-sans">
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 border-b-2 border-[var(--ink)] pb-3">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[var(--ink)]">
                Systems Engineering &amp; Distributed Architecture
              </h2>
              <span className="font-mono text-xs font-bold text-[var(--cobalt)] tracking-wider shrink-0">
                1. PROJECTS &amp; SYSTEMS · 6 FEATURED SYSTEMS
              </span>
            </div>

            <div className="space-y-8">
              {FEATURED_SYSTEMS.map((system) => {
                const sheet = SHEETS[system.key];
                const proofTone =
                  system.proof.tone === 'emerald'
                    ? 'text-emerald-700'
                    : system.proof.tone === 'cobalt'
                      ? 'text-[var(--cobalt)]'
                      : 'text-[var(--vermilion)]';
                return (
                  <article key={system.key} className="border border-[var(--ink)] bg-white p-6 md:p-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--rule-strong)] pb-4">
                      <div className="min-w-0">
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink)] text-balance">
                          {system.title}
                        </h3>
                        <div className="font-mono text-xs text-[var(--cobalt)] font-semibold mt-1">
                          {system.kicker}
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          className="whitespace-nowrap shrink-0 px-3 py-2 text-sm font-semibold border border-[var(--ink)] bg-[var(--paper)] hover:bg-[var(--ink)] hover:text-white transition-colors"
                          onClick={() => setDrawerSheet(sheet)}
                        >
                          Quick Spec Drawer
                        </button>
                        <Link
                          href={sheet.route}
                          className="whitespace-nowrap shrink-0 px-3 py-2 text-sm font-semibold bg-[var(--cobalt)] text-white hover:bg-[#0c3c66] transition-colors"
                        >
                          Full Case Study ↗
                        </Link>
                        <a
                          href={sheet.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`whitespace-nowrap shrink-0 px-3 py-2 text-sm font-semibold border transition-colors inline-flex items-center gap-1.5 ${
                            system.key === 'researcher-cockpit'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                              : 'border-[var(--rule-strong)] hover:border-[var(--ink)] text-[var(--ink)]'
                          }`}
                        >
                          {system.key === 'researcher-cockpit' ? (
                            <GitPullRequest size={15} className="shrink-0" />
                          ) : (
                            <Code2 size={15} className="shrink-0" />
                          )}
                          <span>{sheet.githubLabel}</span>
                        </a>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-6">
                      <div className="lg:col-span-2 space-y-4">
                        <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
                          {system.summary}
                        </p>
                        <div className="hatch-zone p-4 border border-[var(--rule-strong)] space-y-1">
                          <div className={`font-mono text-xs font-bold ${proofTone}`}>{system.proof.badge}</div>
                          <div className="text-sm text-[var(--ink)] max-w-prose text-pretty">
                            {system.proof.text}
                          </div>
                        </div>
                      </div>

                      <div className="border-t lg:border-t-0 lg:border-l border-[var(--rule-strong)] pt-4 lg:pt-0 lg:pl-6 space-y-2 text-sm">
                        <div className="font-mono text-xs font-bold text-[var(--ink)] pb-1 border-b border-[var(--rule)]">
                          {system.kicker.split(' · ')[0]}{' // TECH SPECS'}
                        </div>
                        {system.specs.map((spec) => (
                          <div key={spec.label}>
                            <span className="text-[var(--ink-muted)] text-xs">{spec.label}</span>{' '}
                            <span className={`font-bold ${spec.valueClass ?? ''}`}>{spec.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}

              {/* ADDITIONAL TEAM & PROGRAM ANALYSIS REPOSITORIES */}
              <div className="border-2 border-[var(--ink)] bg-[var(--paper-elevated)] p-5 md:p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-[var(--rule-strong)] pb-2">
                  <h3 className="font-display font-bold text-lg text-[var(--ink)]">
                    Additional Team &amp; Program Analysis Repositories
                  </h3>
                  <span className="font-mono text-xs font-bold text-[var(--cobalt)] tracking-wider">
                    SECONDARY LEDGER · FULL SAAS &amp; RESEARCH RANGE
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 bg-white border border-[var(--ink)] space-y-2">
                    <div className="font-mono text-xs font-bold text-[var(--cobalt)]">RESEARCH TOOLING // TYPESCRIPT</div>
                    <div className="font-display font-bold text-base text-[var(--ink)]">AetherSlice &amp; ReqForge</div>
                    <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                      TypeScript AST/CFG/PDG Slicer &amp; ISO-29148 BM25 Traceability Monorepo.
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <a
                        href="https://github.com/sonthien22501/aetherslice-reqforge"
                        target="_blank"
                        rel="noreferrer"
                        className="whitespace-nowrap shrink-0 px-3 py-2 text-sm font-semibold border border-[var(--rule-strong)] hover:border-[var(--ink)] text-[var(--ink)] transition-colors inline-flex items-center gap-1.5"
                      >
                        <Code2 size={15} />
                        <span>GitHub ↗</span>
                      </a>
                    </div>
                  </div>
                  <div className="p-4 bg-white border border-[var(--ink)] space-y-2">
                    <div className="font-mono text-xs font-bold text-[var(--cobalt)]">TEAM PROJECT // FULL-STACK</div>
                    <div className="font-display font-bold text-base text-[var(--ink)]">AWD Full-Stack Platform</div>
                    <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                      Decoupled TypeScript / Node.js platform delivered as Core Team Member in a 3-person agile team.
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <Link
                        href="/projects/awd-project"
                        className="whitespace-nowrap shrink-0 px-3 py-2 text-sm font-semibold bg-[var(--cobalt)] text-white hover:bg-[#0c3c66] transition-colors"
                      >
                        Full Case Study ↗
                      </Link>
                      <a
                        href="https://github.com/Avnish-Raut/AWD_Project"
                        target="_blank"
                        rel="noreferrer"
                        className="whitespace-nowrap shrink-0 px-3 py-2 text-sm font-semibold border border-[var(--rule-strong)] hover:border-[var(--ink)] text-[var(--ink)] transition-colors inline-flex items-center gap-1.5"
                      >
                        <Code2 size={15} />
                        <span>GitHub ↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: PROFESSIONAL EXPERIENCE */}
          <section id="experience" className="scroll-mt-8 space-y-8 font-sans">
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 border-b-2 border-[var(--ink)] pb-3">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[var(--ink)]">
                Professional Engineering Ledger
              </h2>
              <span className="font-mono text-xs font-bold text-[var(--cobalt)] tracking-wider shrink-0">
                2. EXPERIENCE · ENTERPRISE BACKEND &amp; SYSTEMS
              </span>
            </div>

            <div className="border-2 border-[var(--ink)] bg-white overflow-hidden">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {/* Role 1: Netcompany */}
                  <tr className="border-b border-[var(--ink)] flex flex-col md:table-row">
                    <td className="p-5 md:p-6 md:w-1/4 bg-[var(--paper-elevated)] border-b md:border-b-0 md:border-r border-[var(--ink)] align-top font-sans">
                      <div className="font-display font-bold text-base text-[var(--cobalt)]">NETCOMPANY</div>
                      <div className="text-xs text-[var(--ink-muted)] mt-1">Hanoi, Vietnam</div>
                      <div className="text-xs font-semibold text-[var(--ink)] mt-2">Dec 2024 – Jan 2025</div>
                      <div className="text-xs text-[var(--vermilion)] font-mono font-bold mt-1">IT CONSULTANT</div>
                    </td>
                    <td className="p-5 md:p-6 md:w-3/4 space-y-3 align-top">
                      <h3 className="font-display font-bold text-lg text-[var(--ink)] text-balance">
                        Enterprise Java Spring Boot, Kafka Event Streaming &amp; Cloud Deployments
                      </h3>
                      <ul className="space-y-2 text-sm md:text-base text-[var(--ink-muted)] leading-relaxed list-disc list-inside">
                        <li>
                          Architected and implemented enterprise-grade solutions utilizing <strong className="text-[var(--ink)]">Java Spring Boot</strong>, integrating <strong className="text-[var(--ink)]">Apache Kafka</strong> for resilient event-driven message queuing.
                        </li>
                        <li>
                          Managed robust relational schema migrations and database state tracking using <strong className="text-[var(--ink)]">Liquibase</strong>.
                        </li>
                        <li>
                          Containerized distributed microservices with <strong className="text-[var(--ink)]">Docker</strong> and configured orchestration manifests for deployment onto <strong className="text-[var(--ink)]">Kubernetes</strong> clusters.
                        </li>
                      </ul>
                      <div className="flex flex-wrap gap-1.5 pt-2 text-xs font-medium">
                        <span className="px-2.5 py-1 bg-[var(--paper)] border border-[var(--rule-strong)]">Java Spring Boot</span>
                        <span className="px-2.5 py-1 bg-[var(--paper)] border border-[var(--rule-strong)]">Apache Kafka</span>
                        <span className="px-2.5 py-1 bg-[var(--paper)] border border-[var(--rule-strong)]">Liquibase</span>
                        <span className="px-2.5 py-1 bg-[var(--paper)] border border-[var(--rule-strong)]">Docker</span>
                        <span className="px-2.5 py-1 bg-[var(--paper)] border border-[var(--rule-strong)]">Kubernetes</span>
                      </div>
                    </td>
                  </tr>

                  {/* Role 2: TMA Solutions */}
                  <tr className="flex flex-col md:table-row">
                    <td className="p-5 md:p-6 md:w-1/4 bg-[var(--paper-elevated)] border-b md:border-b-0 md:border-r border-[var(--ink)] align-top font-sans">
                      <div className="font-display font-bold text-base text-[var(--cobalt)]">TMA SOLUTIONS</div>
                      <div className="text-xs text-[var(--ink-muted)] mt-1">Ho Chi Minh City, Vietnam</div>
                      <div className="text-xs font-semibold text-[var(--ink)] mt-2">Oct 2023 – Jan 2024</div>
                      <div className="text-xs text-[var(--ink-muted)] font-mono font-bold mt-1">SOFTWARE DEV INTERN</div>
                    </td>
                    <td className="p-5 md:p-6 md:w-3/4 space-y-3 align-top">
                      <h3 className="font-display font-bold text-lg text-[var(--ink)] text-balance">
                        Backend RESTful Services &amp; Agile Enterprise Development
                      </h3>
                      <ul className="space-y-2 text-sm md:text-base text-[var(--ink-muted)] leading-relaxed list-disc list-inside">
                        <li>
                          Engineered backend services by defining and building scalable CRUD and custom RESTful APIs utilizing <strong className="text-[var(--ink)]">Java Spring Boot</strong> and <strong className="text-[var(--ink)]">PHP</strong>.
                        </li>
                        <li>
                          Collaborated in an Agile (Scrum) sprint lifecycle, participating in daily standups, code reviews, and cross-functional integration testing.
                        </li>
                      </ul>
                      <div className="flex flex-wrap gap-1.5 pt-2 text-xs font-medium">
                        <span className="px-2.5 py-1 bg-[var(--paper)] border border-[var(--rule-strong)]">Java Spring Boot</span>
                        <span className="px-2.5 py-1 bg-[var(--paper)] border border-[var(--rule-strong)]">PHP</span>
                        <span className="px-2.5 py-1 bg-[var(--paper)] border border-[var(--rule-strong)]">RESTful APIs</span>
                        <span className="px-2.5 py-1 bg-[var(--paper)] border border-[var(--rule-strong)]">Agile Scrum</span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 3: EMPIRICAL SE RESEARCH & EDUCATION */}
          <section id="research" className="scroll-mt-8 space-y-8 font-sans">
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 border-b-2 border-[var(--ink)] pb-3">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[var(--ink)] text-balance">
                Empirical Software Engineering &amp; Research
              </h2>
              <span className="font-mono text-xs font-bold text-[var(--cobalt)] tracking-wider shrink-0">
                3. ACADEMIC RESEARCH · EMPIRICAL SOFTWARE ENGINEERING
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Research 01: Slicer4J Dynamic APR */}
              <div className="border border-[var(--ink)] bg-white p-6 space-y-4">
                <div className="border-b border-[var(--rule-strong)] pb-3 flex justify-between items-baseline gap-2">
                  <h3 className="font-display font-bold text-lg text-[var(--ink)] text-balance">
                    Program Slicing in Automated Program Repair (APR)
                  </h3>
                  <span className="font-mono text-xs font-bold text-[var(--cobalt)] shrink-0">R&amp;D PROJECT</span>
                </div>
                <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-[70ch] text-pretty">
                  Orchestrated an empirical evaluation pipeline combining <strong className="text-[var(--ink)]">Slicer4J</strong>, <strong className="text-[var(--ink)]">Soot</strong>, <strong className="text-[var(--ink)]">JUnit</strong>, and <strong className="text-[var(--ink)]">Defects4J</strong> to extract minimal, fault-relevant execution traces from legacy Java codebases.
                </p>
                <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-[70ch] text-pretty">
                  Designed a token-optimization methodology feeding dynamic program slices into Large Language Models (LLMs), reducing prompt context consumption by 68.4% and eliminating hallucinated edits in automated patch generation. Companion TypeScript static analysis tooling lives in <strong className="text-[var(--ink)]">AetherSlice &amp; ReqForge</strong> — a TypeScript AST/CFG/PDG slicer and ISO-29148 BM25 traceability monorepo.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--rule)]">
                  <button
                    className="whitespace-nowrap shrink-0 px-3 py-2 text-xs font-semibold border border-[var(--ink)] bg-[var(--paper)] hover:bg-[var(--ink)] hover:text-white transition-colors"
                    onClick={() => setDrawerSheet(SHEETS['slicer4j-research'])}
                  >
                    Quick Spec Drawer
                  </button>
                  <a
                    href="https://github.com/sonthien22501/aetherslice-reqforge"
                    target="_blank"
                    rel="noreferrer"
                    className="whitespace-nowrap shrink-0 px-3 py-2 text-xs font-semibold bg-[var(--cobalt)] text-white hover:bg-[#0c3c66] transition-colors inline-flex items-center gap-1.5"
                  >
                    <Code2 size={14} />
                    <span>AetherSlice &amp; ReqForge ↗</span>
                  </a>
                </div>
                <div className="text-xs font-semibold text-[var(--cobalt)] pt-2 border-t border-[var(--rule)]">
                  Stack: Java · Slicer4J · Soot IR · JUnit 5 · Defects4J · TypeScript AST/CFG/PDG
                </div>
              </div>

              {/* Research 02: LLMs in Requirements Elicitation */}
              <div className="border border-[var(--ink)] bg-white p-6 space-y-4">
                <div className="border-b border-[var(--rule-strong)] pb-3 flex justify-between items-baseline gap-2">
                  <h3 className="font-display font-bold text-lg text-[var(--ink)] text-balance">
                    LLMs in Software Requirements Elicitation
                  </h3>
                  <span className="font-mono text-xs font-bold text-[var(--cobalt)] shrink-0">SEMINAR PAPER</span>
                </div>
                <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-[70ch] text-pretty">
                  Conducted a rigorous empirical assessment analyzing the reasoning boundaries and hallucination modes of Large Language Models when applied to natural-language software requirements engineering.
                </p>
                <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-[70ch] text-pretty">
                  Established criteria for validating machine-generated software specifications against ISO/IEC/IEEE 29148 standards, proposing deterministic prompt constraints for ambiguity reduction.
                </p>
                <div className="text-xs font-semibold text-[var(--cobalt)] pt-2 border-t border-[var(--rule)]">
                  Focus: Requirements Engineering · Ambiguity Analysis · Prompt Constraints
                </div>
              </div>
            </div>

            {/* Education Ledger Block */}
            <div className="border-2 border-[var(--ink)] bg-[var(--paper-elevated)] p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h3 className="font-display font-bold text-xl text-[var(--ink)]">
                  M.Sc. in Software Engineering
                </h3>
                <div className="font-sans text-sm text-[var(--cobalt)] font-semibold mt-1">
                  University of Hildesheim · Lower Saxony, Germany
                </div>
                <div className="text-sm md:text-base text-[var(--ink-muted)] mt-2 max-w-2xl leading-relaxed">
                  Specialization: Distributed Systems, Advanced Web Development, Software Product Lines (SPL), and Empirical Software Engineering Research.
                </div>
              </div>

              <div className="font-sans text-right shrink-0 bg-white p-4 border border-[var(--ink)] space-y-1">
                <div className="text-[var(--ink-muted)] text-xs font-mono">STATUS // DEGREE</div>
                <div className="text-lg font-black font-mono text-[var(--ink)]">EXPECTED 2027</div>
                <div className="text-emerald-700 text-xs font-bold font-mono">ACTIVE ENROLLMENT</div>
              </div>
            </div>
          </section>

          {/* SECTION 4: CONTRACT-FIRST ENGINEERING & VERIFICATION */}
          <section id="architecture" className="scroll-mt-8 space-y-8 font-sans">
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 border-b-2 border-[var(--ink)] pb-3">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[var(--ink)] text-balance">
                Contract-First Engineering &amp; Automated Verification Methodology
              </h2>
              <span className="font-mono text-xs font-bold text-[var(--cobalt)] tracking-wider shrink-0">
                4. CONTRACT-FIRST QA · OPENAPI GATES · CONCURRENCY STRESS
              </span>
            </div>

            <div className="border border-[var(--ink)] bg-white p-6 md:p-8 space-y-6">
              <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
                Architecture, database locking, OpenAPI contracts, and security invariants are authored and verified deterministically. AI orchestration is used as disciplined engineering leverage — accelerating implementation while contracts, concurrency proofs, and release sign-off remain rigorous, reproducible engineering gates.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Gate 1 */}
                <div className="p-4 bg-[var(--paper)] border border-[var(--ink)] space-y-2">
                  <div className="font-mono text-xs font-bold text-[var(--cobalt)] pb-1 border-b border-[var(--rule)]">
                    1. OPENAPI &amp; SCHEMA CONTRACTS
                  </div>
                  <div className="font-bold text-sm text-[var(--ink)]">Interface &amp; Data Authority</div>
                  <div className="text-xs text-[var(--ink-muted)] leading-relaxed">
                    OpenAPI specifications, PostgreSQL schemas, and strict Go/TypeScript boundaries are defined before implementation.
                  </div>
                </div>

                {/* Gate 2 */}
                <div className="p-4 bg-[var(--paper)] border border-[var(--ink)] space-y-2">
                  <div className="font-mono text-xs font-bold text-[var(--cobalt)] pb-1 border-b border-[var(--rule)]">
                    2. TDD &amp; AI-ACCELERATED IMPLEMENTATION
                  </div>
                  <div className="font-bold text-sm text-[var(--ink)]">Failing Tests First</div>
                  <div className="text-xs text-[var(--ink-muted)] leading-relaxed">
                    Requirements are reproduced as failing tests first; orchestrated workers execute RED→GREEN cycles inside contracted boundaries.
                  </div>
                </div>

                {/* Gate 3 */}
                <div className="p-4 bg-[var(--paper)] border border-[var(--ink)] space-y-2">
                  <div className="font-mono text-xs font-bold text-[var(--cobalt)] pb-1 border-b border-[var(--rule)]">
                    3. CONCURRENCY &amp; ANTI-IDOR STRESS GATES
                  </div>
                  <div className="font-bold text-sm text-[var(--ink)]">Deterministic Invariants</div>
                  <div className="text-xs text-[var(--ink-muted)] leading-relaxed">
                    Row-lock contention races (50x seat spikes), Saga compensation, and OWASP anti-IDOR/anti-escalation rules are stress-verified.
                  </div>
                </div>

                {/* Gate 4 */}
                <div className="p-4 bg-[var(--paper)] border border-[var(--ink)] space-y-2">
                  <div className="font-mono text-xs font-bold text-[var(--vermilion)] pb-1 border-b border-[var(--rule)]">
                    4. CI/CD &amp; PRODUCTION SIGN-OFF
                  </div>
                  <div className="font-bold text-sm text-[var(--ink)]">Clean Release</div>
                  <div className="text-xs text-[var(--ink-muted)] leading-relaxed">
                    OpenAPI 3.0.3 CI gates, typecheck, lint, build, test suites, and static UI audits form the definition of done before commit.
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>

        {/* ========================================================================= */}
        {/* FOOTER TITLE BLOCK                                                       */}
        {/* ========================================================================= */}
        <footer className="border-t-2 border-[var(--ink)] p-6 bg-[var(--paper-elevated)] flex flex-col md:flex-row justify-between items-center gap-4 font-sans text-xs text-[var(--ink-muted)]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-bold text-[var(--ink)]">SON THIEN NGUYEN</span>
            <span>·</span>
            <span className="font-mono">SOFTWARE ENGINEER PORTFOLIO</span>
            <span>·</span>
            <span className="text-[var(--cobalt)] font-semibold">HILDESHEIM, GERMANY</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
            <a
              href="/Son_Thien_Nguyen_CV.pdf"
              download
              target="_blank"
              rel="noreferrer"
              className="text-[var(--vermilion)] hover:underline whitespace-nowrap shrink-0"
            >
              Download CV (PDF)
            </a>
            <a href="#systems" className="hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0">
              ↑ Back to Top
            </a>
          </div>
        </footer>

      </div>

      {/* ========================================================================= */}
      {/* TRANSLUCENT SLIDE-OVER SPECIFICATION SHEET DRAWER                        */}
      {/* ========================================================================= */}
      {drawerSheet && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop with blur and keyboard dismiss */}
          <div
            onClick={() => setDrawerSheet(null)}
            className="fixed inset-0 bg-[var(--ink)]/40 backdrop-blur-xs transition-opacity duration-300"
            aria-hidden="true"
          />

          {/* Specification Sheet Panel */}
          <div
            className="relative w-full max-w-2xl h-full bg-[var(--paper-elevated)] border-l-2 border-[var(--ink)] drawer-elevation p-6 sm:p-8 flex flex-col justify-between overflow-y-auto z-10 transition-transform duration-300 ease-out font-sans"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
          >
            <div className="space-y-6">
              {/* Drawer Header */}
              <div className="flex items-start justify-between gap-4 border-b-2 border-[var(--ink)] pb-4">
                <div className="min-w-0">
                  <div className="font-mono text-xs font-bold text-[var(--cobalt)]">
                    {drawerSheet.sheetCode}
                  </div>
                  <h2 id="drawer-title" className="font-display text-2xl font-bold text-[var(--ink)] mt-1">
                    {drawerSheet.title}
                  </h2>
                </div>
                <button
                  className="whitespace-nowrap shrink-0 p-2 border border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-colors text-xs font-semibold flex items-center gap-1"
                  onClick={() => setDrawerSheet(null)}
                  aria-label="Close Specification Sheet"
                >
                  <X size={16} />
                  <span className="hidden sm:inline font-mono">ESC</span>
                </button>
              </div>

              {/* Architectural Summary */}
              <div className="space-y-3">
                <div className="font-mono text-xs font-bold text-[var(--ink)] tracking-wider">
                  ARCHITECTURAL PROBLEM &amp; REQUIREMENT
                </div>
                <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed">
                  {drawerSheet.summary}
                </p>
              </div>

              <div className="space-y-3">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)] tracking-wider">
                  ENGINEERED SOLUTION &amp; VERIFIED INVARIANT
                </div>
                <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed">
                  {drawerSheet.solution}
                </p>
              </div>

              {/* Cross-Hatch Contention Zone Callout */}
              <div className="hatch-zone p-4 border border-[var(--rule-strong)] space-y-2">
                <div className="font-mono text-xs font-bold text-[var(--vermilion)]">
                  CONCURRENCY SPECIFICATION AUDIT
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[var(--ink-muted)]">Lock Strategy:</span>
                    <div className="font-mono font-bold text-[var(--ink)]">{drawerSheet.concurrencySpecs.lockModel}</div>
                  </div>
                  <div>
                    <span className="text-[var(--ink-muted)]">Isolation Level:</span>
                    <div className="font-mono font-bold text-[var(--ink)]">{drawerSheet.concurrencySpecs.isolation}</div>
                  </div>
                  <div>
                    <span className="text-[var(--ink-muted)]">Protocol:</span>
                    <div className="font-mono font-bold text-[var(--ink)]">{drawerSheet.concurrencySpecs.protocol}</div>
                  </div>
                  <div>
                    <span className="text-[var(--ink-muted)]">Observed Latency:</span>
                    <div className="font-mono font-bold text-[var(--cobalt)]">{drawerSheet.concurrencySpecs.latency}</div>
                  </div>
                </div>
              </div>

              {/* Stack Badges */}
              <div className="space-y-2">
                <div className="font-mono text-xs font-bold text-[var(--ink)]">
                  VERIFIED RUNTIME STACK
                </div>
                <div className="flex flex-wrap gap-1.5 text-xs font-medium">
                  {drawerSheet.stack.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Drawer Actions */}
            <div className="pt-6 border-t-2 border-[var(--ink)] flex flex-col sm:flex-row items-center gap-3">
              <Link
                href={drawerSheet.route}
                onClick={() => setDrawerSheet(null)}
                className="w-full sm:w-1/2 py-3 px-4 bg-[var(--cobalt)] text-white text-center text-sm font-semibold hover:bg-[#0c3c66] transition-colors whitespace-nowrap shrink-0"
              >
                Open Full Case Study ↗
              </Link>
              <a
                href={drawerSheet.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-1/2 py-3 px-4 bg-white text-[var(--ink)] text-center text-sm font-semibold border border-[var(--ink)] hover:bg-[var(--paper)] transition-colors flex items-center justify-center gap-1.5"
              >
                <span>{drawerSheet.githubLabel}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
