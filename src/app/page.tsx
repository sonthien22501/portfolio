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
    sheetCode: 'PROJECT 1 // JAVA 21 & SPRING BOOT 3.4',
    title: 'TripPulse — European Train & Trip Planning Platform',
    headline: '4-Service Java 21 Platform with Graceful Fallbacks',
    subtitle: 'Java 21 · Spring Boot 3.4 · MOTIS EU Rail & D-Ticket · PostgreSQL 16 · Caffeine · OpenAPI 3.0',
    primaryMetric: {
      value: '4 SERVICES',
      label: 'SPRING BOOT 3.4 BACKEND',
      desc: 'API gateway calling mobility, context, and itinerary services in parallel.',
    },
    secondaryMetric: {
      value: 'PARTIAL',
      label: 'GRACEFUL FALLBACKS',
      desc: 'Returns working partial trip plans if a live external API goes down, with clear error tracking.',
    },
    route: '/projects/trippulse',
    githubUrl: 'https://github.com/sonthien22501/Mashup-Project',
    githubLabel: 'GitHub Repo ↗',
    badge: 'Microservices · Java 21',
    stack: ['Java 21', 'Spring Boot 3.4', 'PostgreSQL 16', 'Flyway', 'Caffeine Cache', 'OpenAPI 3.0', 'React 19', 'Leaflet'],
    concurrencySpecs: {
      protocol: 'REST / OpenAPI 3.0 Parallel Requests',
      lockModel: 'Circuit Breaker + Caffeine Cache',
      isolation: 'Per-Service Fallback (status: PARTIAL)',
      latency: '23 test files · 31 Vitest frontend tests',
    },
    summary:
      'Planning a trip across Europe combines live train schedules, weather forecasts, public holidays, and local landmarks. Calling external APIs one by one is slow, and if one third-party provider goes down, the whole trip search fails.',
    solution:
      'Built 4 Spring Boot 3.4 (Java 21) services inside Docker Compose: an API gateway that fetches data in parallel, a mobility service for European rail and Deutschland-Ticket routes with Caffeine caching, a context service for weather, holidays, and landmarks, and an itinerary service backed by PostgreSQL 16 and Flyway. If an external API times out, the app degrades cleanly and still shows a partial trip plan instead of crashing.',
    verified: 'VERIFIED: 4 SERVICES · PARTIAL FALLBACKS · 31 VITEST · 23 TEST FILES',
  },
  'ticket-booking': {
    id: 'ticket-booking',
    sheetCode: 'PROJECT 2 // GO MICROSERVICES & CONCURRENCY',
    title: 'Event Ticket Booking System (v2)',
    headline: '6-Service Go Booking Backend Tested Under 50x Seat Contention',
    subtitle: 'Go 1.22 · PostgreSQL 16 (5 Schemas) · Redis 7 · RabbitMQ Queues · NGINX JWT Gateway',
    primaryMetric: {
      value: '1 / 50',
      label: 'SEAT LOCK TEST',
      desc: '50 simultaneous requests for the exact same seat: 1 succeeds, 49 get clean conflict errors, 0 double-bookings.',
    },
    secondaryMetric: {
      value: '64 FILES',
      label: 'AUTOMATED TESTS',
      desc: '64 test files covering concurrent seat locking, payment rollbacks, login security, and OpenAPI checks.',
    },
    route: '/projects/ticket-booking',
    githubUrl: 'https://github.com/sonthien22501/ticket_booking_system',
    githubLabel: 'GitHub Repo ↗',
    badge: 'Microservices · Go',
    stack: ['Go 1.22', 'PostgreSQL 16 (5 Schemas)', 'Redis 7', 'RabbitMQ', 'NGINX JWT Gateway', 'OpenAPI 3.0.3', 'React', 'TypeScript'],
    concurrencySpecs: {
      protocol: 'REST / NGINX Central JWT Auth',
      lockModel: 'PostgreSQL SELECT ... FOR UPDATE + Redis TTL',
      isolation: 'Separate PostgreSQL Schema per Service (5)',
      latency: '24ms p99 under 50 concurrent requests',
    },
    summary:
      'When dozens of people try to buy the last concert seat at the exact same millisecond, simple backend code sells the same seat twice, leaves stale holds behind when payments fail, or leaks other users’ bookings.',
    solution:
      'Built 6 Dockerized Go services behind an NGINX gateway with central JWT checks: catalog, inventory (PostgreSQL row locks + Redis temporary holds), booking (automatic rollback if payment fails + PDF VAT invoice generator), auth (prevents role escalation and cross-user data leaks), and a RabbitMQ background worker with dead-letter retry queues for notifications. Each service owns its own PostgreSQL schema, verified by 64 test files.',
    verified: 'VERIFIED: 1 BOOKED · 49 CONFLICTS · 0 DOUBLE-BOOKED · 24MS P99 · 64 TESTS',
  },
  'researcher-cockpit': {
    id: 'researcher-cockpit',
    sheetCode: 'PROJECT 3 // MERGED OPEN-SOURCE PR',
    title: 'JabRef Researcher Cockpit (Merged PR #14963)',
    headline: 'Merged Java Contribution to JabRef & Browser Metadata Importer',
    subtitle: 'Java (JDK 25) · JabRef Core · WebExtensions API · JavaScript · IEEE / arXiv / Scholar',
    primaryMetric: {
      value: 'MERGED',
      label: 'UPSTREAM PR #14963',
      desc: 'Added a new PDF Upload endpoint to JabRef’s EntryResource API, reviewed and merged by maintainers.',
    },
    secondaryMetric: {
      value: 'JDK 25',
      label: 'DESKTOP JAVA API',
      desc: 'Local REST bridge connecting browser extensions safely to the JabRef desktop app.',
    },
    route: '/projects/researcher-cockpit',
    githubUrl: 'https://github.com/JabRef/jabref/pull/14963',
    githubLabel: 'Merged PR #14963 ↗',
    badge: 'Open Source · Java',
    stack: ['Java (JDK 25)', 'JabRef Core', 'WebExtensions API', 'JavaScript (ESNext)', 'DOM Scrapers'],
    concurrencySpecs: {
      protocol: 'Local Loopback REST API',
      lockModel: 'Queued Reference Import',
      isolation: 'Browser Sandbox Origin Isolation',
      latency: '< 15ms local payload transfer',
    },
    summary:
      'Researchers lose hours manually copying paper titles, authors, DOIs, and PDFs from IEEE Xplore, arXiv, and Google Scholar into their local bibliography manager.',
    solution:
      'Built a browser extension that extracts paper details directly from academic websites and sends them to the local JabRef desktop app over a local REST API. Contributed and merged upstream Pull Request #14963 (feat: Add PDF Upload endpoint to EntryResource) directly into the official JabRef Java codebase.',
    verified: 'VERIFIED: MERGED PR #14963 · JDK 25 · LOCAL REST BRIDGE',
  },
  'deutsch-companion': {
    id: 'deutsch-companion',
    sheetCode: 'PROJECT 4 // MACOS, PYTHON & EXTENSION',
    title: 'DeutschCompanion — Local-First German Study Suite',
    headline: 'macOS Swift Menu-Bar App, PDF Textbook OCR & YouTube Subtitle Dock',
    subtitle: 'Swift 6 · Python 3.13 · FastAPI · SQLite · macOS Vision OCR · Chrome/Brave Extension · React 19',
    primaryMetric: {
      value: '4 APPS',
      label: 'SYNCED LOCAL SUITE',
      desc: 'macOS Swift menu-bar app, Python FastAPI + SQLite backend, YouTube subtitle extension, and React web app.',
    },
    secondaryMetric: {
      value: '56 FILES',
      label: 'AUTOMATED TESTS',
      desc: '56 test files across Python (pytest), Swift (swift test), and TypeScript (vitest).',
    },
    route: '/projects/deutsch-companion',
    githubUrl: 'https://github.com/sonthien22501/German-Learning',
    githubLabel: 'GitHub Repo ↗',
    badge: 'Swift · Python · React',
    stack: ['Swift 6 (macOS AppKit)', 'Python 3.13', 'FastAPI', 'SQLite', 'macOS Vision OCR', 'PyMuPDF', 'Manifest V3 Extension', 'React 19'],
    concurrencySpecs: {
      protocol: 'Local HTTP API · FastAPI :8765',
      lockModel: 'SQLite Local Study Database',
      isolation: '100% Offline-Capable Local Storage',
      latency: '56 test files across pytest · swift test · vitest',
    },
    summary:
      'Learning German alongside university and coding splits study time across PDF textbooks, YouTube videos, and flashcard apps. Switching tools breaks focus and makes it hard to build a daily habit.',
    solution:
      'Built an offline-first German study suite linking 4 apps: a native macOS Swift 6 menu-bar ticker and fullscreen-aware overlay, a Python FastAPI + SQLite backend on port 8765, a PDF textbook importer using PyMuPDF and macOS Vision OCR to turn A1–B1 textbook pages into flashcards, a browser extension showing German/English/Vietnamese YouTube subtitles side-by-side, and a React 19 practice web app.',
    verified: 'VERIFIED: 4 CONNECTED APPS · FASTAPI :8765 · 56 TEST FILES',
  },
  'usagi-buddy': {
    id: 'usagi-buddy',
    sheetCode: 'PROJECT 5 // DESKTOP APP & CANVAS',
    title: 'Usagi Buddy — Desktop Companion App',
    headline: 'Cross-Platform Electron Companion with 60 FPS Canvas & Click-Through',
    subtitle: 'Electron 33 · TypeScript 5 · HTML5 Canvas 2D · Node.js · 17 Vitest Suites',
    primaryMetric: {
      value: '60 FPS',
      label: 'SMOOTH ANIMATION',
      desc: 'Smooth 60 FPS canvas movement with cursor tracking across multi-monitor setups.',
    },
    secondaryMetric: {
      value: '17 SUITES',
      label: 'UNIT TEST SUITES',
      desc: '17 Vitest test suites verifying animations, saved notes, 8-language support, and click-through.',
    },
    route: '/projects/usagi-buddy',
    githubUrl: 'https://github.com/sonthien22501/usagi-buddy',
    githubLabel: 'GitHub Repo ↗',
    badge: 'Desktop App · Electron',
    stack: ['Electron 33', 'TypeScript 5', 'HTML5 Canvas 2D', 'Node.js', 'esbuild', 'Vitest'],
    concurrencySpecs: {
      protocol: 'Electron Multi-Window IPC',
      lockModel: 'Synchronized Main/Renderer State',
      isolation: 'Per-Pixel Transparent Click-Through',
      latency: '< 16.6ms per frame (60 FPS)',
    },
    summary:
      'Transparent desktop overlays often block mouse clicks meant for your editor or browser, and keeping sticky notes, timers, and settings in sync across multiple windows easily causes stale state.',
    solution:
      'Built a packaged macOS and Windows desktop app in Electron and TypeScript with per-pixel transparent click-through so empty screen space never blocks your work, a 60 FPS HTML5 Canvas animation loop, 4 synchronized windows, and a natural-language recurring task parser in 8 languages — verified by 17 Vitest test suites.',
    verified: 'VERIFIED: 60 FPS CANVAS · 17 VITEST SUITES · MACOS & WINDOWS',
  },
  'slicer4j-research': {
    id: 'slicer4j-research',
    sheetCode: 'RESEARCH 1 // AUTOMATED BUG FIXING',
    title: 'Program Slicing for Automated Bug Fixing',
    headline: 'Trimming Unrelated Java Code to Help LLMs Fix Bugs Accurately',
    subtitle: 'Java · Slicer4J · Soot · JUnit 5 · Defects4J',
    primaryMetric: {
      value: '-68.4%',
      label: 'SMALLER PROMPTS',
      desc: 'Cuts out 68.4% of unrelated source code before sending failing Java code to an LLM.',
    },
    secondaryMetric: {
      value: 'Slicer4J',
      label: 'EXECUTION TRACING',
      desc: 'Traces which lines actually ran during a failing test to isolate the root cause.',
    },
    route: '#research',
    githubUrl: 'https://github.com/sonthien22501',
    githubLabel: 'GitHub Profile ↗',
    badge: 'Research · Java',
    stack: ['Java', 'Slicer4J', 'Soot', 'JUnit 5', 'Defects4J'],
    concurrencySpecs: {
      protocol: 'JVM Dynamic Execution Tracer',
      lockModel: 'Thread-Local Trace Collection',
      isolation: 'Sandboxed Bug Reproduction Runner',
      latency: 'Linear backward trace traversal',
    },
    summary:
      'Pasting thousands of lines of Java code into an LLM to fix a bug wastes context limits and causes the model to edit unrelated parts of the codebase.',
    solution:
      'Built an evaluation pipeline using Slicer4J, Soot, and JUnit on real Defects4J bugs to extract only the lines of code that actually affected the failing test — shrinking prompt size by 68.4% while keeping the buggy lines intact.',
    verified: 'VERIFIED: SLICER4J · SOOT · DEFECTS4J · 68.4% SMALLER PROMPTS',
  },
};

const STAGE_TABS = [
  { key: 'trippulse', num: '1.', label: 'TRIPPULSE (JAVA 21)' },
  { key: 'ticket-booking', num: '2.', label: 'TICKET BOOKING (GO SAGA)' },
  { key: 'researcher-cockpit', num: '3.', label: 'JABREF PR #14963 (MERGED)' },
  { key: 'deutsch-companion', num: '4.', label: 'DEUTSCH COMPANION (SWIFT/PY)' },
  { key: 'usagi-buddy', num: '5.', label: 'USAGI BUDDY (ELECTRON)' },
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
    title: 'TripPulse — European Train & Trip Planning Platform',
    kicker: 'JAVA 21 · SPRING BOOT 3.4 · POSTGRESQL 16 · OPENAPI 3.0',
    summary: (
      <>
        Built four Spring Boot 3.4 services running together in Docker Compose:{' '}
        <code className="font-mono font-bold text-[var(--ink)] bg-[var(--paper)] px-1.5 py-0.5 border border-[var(--rule-strong)]">api-gateway</code>{' '}
        fetches data in parallel from <strong className="text-[var(--ink)]">mobility-service</strong> (live European train &amp; Deutschland-Ticket routing via MOTIS with Caffeine caching),{' '}
        <strong className="text-[var(--ink)]">context-service</strong> (Open-Meteo weather, public holidays, and local landmarks), and{' '}
        <strong className="text-[var(--ink)]">itinerary-ai-service</strong> (PostgreSQL 16, Flyway migrations, and saved trip plans).
      </>
    ),
    proof: {
      badge: 'GRACEFUL FALLBACKS',
      text: 'If a live external API goes down, circuit breakers return a working partial trip plan (status: PARTIAL) and clear error responses instead of crashing the whole search.',
      tone: 'vermilion',
    },
    specs: [
      { label: 'Core Stack:', value: 'Java 21 / Spring Boot 3.4' },
      { label: 'Services:', value: '4 Spring Boot Modules' },
      { label: 'Data Layer:', value: 'PostgreSQL 16 · Flyway · Caffeine' },
      { label: 'Frontend:', value: 'React 19 · TypeScript · Leaflet' },
      { label: 'Tests:', value: '23 test files · 31 Vitest tests', valueClass: 'text-emerald-700' },
    ],
  },
  {
    key: 'ticket-booking',
    title: 'Event Ticket Booking System (v2)',
    kicker: 'GO 1.22 · POSTGRESQL 16 (5 SCHEMAS) · REDIS 7 · RABBITMQ · NGINX JWT',
    summary: (
      <>
        Built <strong className="text-[var(--ink)]">6 Dockerized Go services</strong> behind an NGINX gateway with centralized{' '}
        <code className="font-mono font-bold text-[var(--ink)] bg-[var(--paper)] px-1.5 py-0.5 border border-[var(--rule-strong)]">auth_request</code> JWT login checks: catalog, inventory (<code className="font-mono font-bold text-[var(--ink)] bg-[var(--paper)] px-1.5 py-0.5 border border-[var(--rule-strong)]">SELECT ... FOR UPDATE</code> row locks + Redis temporary seat holds), booking (automatic rollback if payment fails + PDF tax invoices), auth (prevents role escalation and cross-user booking access), and a RabbitMQ background worker with retry/dead-letter queues.
      </>
    ),
    proof: {
      badge: 'LOAD TEST: 50 REQUESTS FOR 1 SEAT AT ONCE',
      text: 'Exactly 1 booking succeeds (200 OK), 49 get clean conflict errors, 0 seats are double-booked, and p99 response time stays at 24ms — verified across 64 test files.',
      tone: 'vermilion',
    },
    specs: [
      { label: 'Core Stack:', value: 'Go 1.22 · 6 Services' },
      { label: 'Data Layer:', value: 'PostgreSQL 16 (5 Schemas) + Redis 7' },
      { label: 'Background Jobs:', value: 'RabbitMQ + Dead-Letter Queues' },
      { label: 'Gateway:', value: 'NGINX Central JWT Verification' },
      { label: 'Tests:', value: '64 test files · OpenAPI CI check', valueClass: 'text-emerald-700' },
    ],
  },
  {
    key: 'researcher-cockpit',
    title: 'JabRef Researcher Cockpit (Merged PR #14963)',
    kicker: 'MERGED OPEN SOURCE · JAVA JDK 25 · JABREF · BROWSER EXTENSION',
    summary: (
      <>
        Contributed and merged upstream pull request{' '}
        <code className="font-mono font-bold text-[var(--ink)] bg-[var(--paper)] px-1.5 py-0.5 border border-[var(--rule-strong)]">JabRef/jabref#14963 — feat: Add PDF Upload endpoint to EntryResource</code>{' '}
        into the official JabRef Java desktop application, paired with a browser extension that pulls paper metadata and PDFs from IEEE Xplore, arXiv, and Google Scholar over a local REST API.
      </>
    ),
    proof: {
      badge: 'MERGED UPSTREAM PR #14963',
      text: 'Reviewed and merged into the official JabRef open-source repository (Java JDK 25).',
      tone: 'emerald',
    },
    specs: [
      { label: 'Status:', value: 'MERGED PR #14963', valueClass: 'font-mono text-emerald-700' },
      { label: 'Desktop Backend:', value: 'Java (JDK 25 / JabRef Core)' },
      { label: 'Browser Client:', value: 'JavaScript WebExtension' },
      { label: 'Supported Sites:', value: 'IEEE Xplore · arXiv · Scholar' },
      { label: 'Connection:', value: 'Local Loopback REST API' },
    ],
  },
  {
    key: 'deutsch-companion',
    title: 'DeutschCompanion — Local-First German Study Suite',
    kicker: 'SWIFT 6 MACOS APP · PYTHON FASTAPI · VISION OCR · YOUTUBE EXTENSION · REACT 19',
    summary: (
      <>
        Built my own offline-first German study tool connecting four apps: a native <strong className="text-[var(--ink)]">Swift 6</strong> macOS menu-bar word ticker and fullscreen-aware overlay, a <strong className="text-[var(--ink)]">Python 3.13 FastAPI + SQLite</strong> backend on port 8765, a PDF textbook importer (PyMuPDF + macOS Vision OCR) turning A1–B1 textbook pages into searchable flashcards, a Chrome/Brave extension showing German, English, and Vietnamese subtitles side-by-side on YouTube, and a React 19 web app.
      </>
    ),
    proof: {
      badge: '56 AUTOMATED TEST FILES',
      text: 'Tested across all three languages (pytest, swift test, and vitest), with all vocabulary and textbook data stored locally in SQLite.',
      tone: 'cobalt',
    },
    specs: [
      { label: 'macOS App:', value: 'Swift 6 AppKit / WKWebView' },
      { label: 'Backend API:', value: 'Python 3.13 FastAPI + SQLite :8765' },
      { label: 'Textbook OCR:', value: 'PyMuPDF + macOS Vision + TTS' },
      { label: 'Web & Browser:', value: 'YouTube Extension + React 19 App' },
      { label: 'Tests:', value: '56 test files across 3 runtimes', valueClass: 'text-emerald-700' },
    ],
  },
  {
    key: 'usagi-buddy',
    title: 'Usagi Buddy — Desktop Companion App',
    kicker: 'ELECTRON 33 · TYPESCRIPT 5 · HTML5 CANVAS 2D · MACOS & WINDOWS',
    summary: (
      <>
        Built and packaged a cross-platform desktop companion with smooth 60 FPS HTML5 Canvas animations and per-pixel transparent click-through via{' '}
        <code className="font-mono font-bold text-[var(--ink)] bg-[var(--paper)] px-1.5 py-0.5 border border-[var(--rule-strong)]">setIgnoreMouseEvents(true, &#123; forward: true &#125;)</code>, so empty overlay space never blocks clicks in your browser or IDE. Keeps 4 windows (overlay, dashboard, sticky notes, tray menu) in sync with a recurring task parser in 8 languages.
      </>
    ),
    proof: {
      badge: '17 VITEST SUITES PASSED',
      text: 'Automated tests cover canvas animations, transparent click-through, persistent notes, and 8-language support.',
      tone: 'emerald',
    },
    specs: [
      { label: 'Framework:', value: 'Electron 33 / TypeScript 5' },
      { label: 'Graphics:', value: 'HTML5 Canvas 2D (60 FPS)' },
      { label: 'Click-Through:', value: 'Per-Pixel Alpha Hit-Testing' },
      { label: 'Windows:', value: '4 Synced Windows via IPC' },
      { label: 'Tests:', value: '17 Vitest test suites', valueClass: 'text-emerald-700' },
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
                  <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)] group-hover:text-[var(--ink)]">05</span>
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
                    <span className="font-semibold text-[var(--ink)]">How I Build</span>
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
                    IT Consultant (Training) — Spring Boot, Kafka, K8s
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
                    Software Developer Intern — Java Spring Boot &amp; PHP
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
                    66 / 120 ECTS · Expected 2027 · B.Sc. AUT (GPA 3.57)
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
                Featured Projects &amp; Systems
              </h2>
              <span className="font-mono text-xs font-bold text-[var(--cobalt)] tracking-wider shrink-0">
                1. PROJECTS &amp; SYSTEMS · 5 FEATURED SYSTEMS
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

              {/* ADDITIONAL TEAM PROJECT */}
              <div className="border-2 border-[var(--ink)] bg-[var(--paper-elevated)] p-5 md:p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-[var(--rule-strong)] pb-2">
                  <h3 className="font-display font-bold text-lg text-[var(--ink)]">
                    Additional Agile Team Project
                  </h3>
                  <span className="font-mono text-xs font-bold text-[var(--cobalt)] tracking-wider">
                    SECONDARY LEDGER · COLLABORATIVE DELIVERY
                  </span>
                </div>
                <div className="p-4 bg-white border border-[var(--ink)] flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm">
                  <div className="space-y-1">
                    <div className="font-mono text-xs font-bold text-[var(--cobalt)]">TEAM PROJECT // FULL-STACK</div>
                    <div className="font-display font-bold text-base text-[var(--ink)]">AWD Full-Stack Platform</div>
                    <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                      Decoupled TypeScript / Node.js platform delivered as Core Team Member in a 3-person agile team.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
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
                      <div className="text-xs text-[var(--vermilion)] font-mono font-bold mt-1">IT CONSULTANT (TRAINING)</div>
                    </td>
                    <td className="p-5 md:p-6 md:w-3/4 space-y-3 align-top">
                      <h3 className="font-display font-bold text-lg text-[var(--ink)] text-balance">
                        Java Spring Boot Services, Kafka Messaging &amp; Kubernetes
                      </h3>
                      <ul className="space-y-2 text-sm md:text-base text-[var(--ink-muted)] leading-relaxed list-disc list-inside">
                        <li>
                          Built enterprise backend services in <strong className="text-[var(--ink)]">Java Spring Boot</strong> during a full-time engineering programme, using <strong className="text-[var(--ink)]">Apache Kafka</strong> for asynchronous messaging between services.
                        </li>
                        <li>
                          Managed versioned relational database schema updates with <strong className="text-[var(--ink)]">Liquibase</strong>.
                        </li>
                        <li>
                          Packaged services into <strong className="text-[var(--ink)]">Docker</strong> containers and deployed them onto <strong className="text-[var(--ink)]">Kubernetes</strong> clusters.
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
                        Backend REST APIs &amp; Agile Scrum Delivery
                      </h3>
                      <ul className="space-y-2 text-sm md:text-base text-[var(--ink-muted)] leading-relaxed list-disc list-inside">
                        <li>
                          Built and maintained CRUD and custom REST APIs using <strong className="text-[var(--ink)]">Java Spring Boot</strong> and <strong className="text-[var(--ink)]">PHP</strong> for enterprise web applications.
                        </li>
                        <li>
                          Worked inside an Agile Scrum team — joining daily standups, code reviews, and integration testing across backend and frontend teams.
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
                  Built a Java code-slicing pipeline using <strong className="text-[var(--ink)]">Slicer4J</strong>, <strong className="text-[var(--ink)]">Soot</strong>, and <strong className="text-[var(--ink)]">JUnit</strong> on real <strong className="text-[var(--ink)]">Defects4J</strong> bugs to extract only the lines of code that actually affected a failing test.
                </p>
                <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-[70ch] text-pretty">
                  Trimmed out 68.4% of unrelated source code before sending bugs to an LLM, keeping prompts inside context limits and reducing wrong edits during automated bug fixing.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--rule)]">
                  <button
                    className="whitespace-nowrap shrink-0 px-3 py-2 text-xs font-semibold border border-[var(--ink)] bg-[var(--paper)] hover:bg-[var(--ink)] hover:text-white transition-colors"
                    onClick={() => setDrawerSheet(SHEETS['slicer4j-research'])}
                  >
                    Quick Spec Drawer
                  </button>
                </div>
                <div className="text-xs font-semibold text-[var(--cobalt)] pt-2 border-t border-[var(--rule)]">
                  Stack: Java · Slicer4J · Soot IR · JUnit 5 · Defects4J
                </div>
              </div>

              {/* Research 02: Ambiguity Checking in Natural Language Requirements with LLMs */}
              <div className="border border-[var(--ink)] bg-white p-6 space-y-4">
                <div className="border-b border-[var(--rule-strong)] pb-3 flex justify-between items-baseline gap-2">
                  <h3 className="font-display font-bold text-lg text-[var(--ink)] text-balance">
                    Ambiguity Checking in Natural Language Requirements with LLMs
                  </h3>
                  <span className="font-mono text-xs font-bold text-[var(--cobalt)] shrink-0">SEMINAR PAPER</span>
                </div>
                <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-[70ch] text-pretty">
                  Reviewed <strong className="text-[var(--ink)]">10 peer-reviewed studies</strong> on using LLMs to find unclear or ambiguous wording in software specifications and agile user stories.
                </p>
                <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-[70ch] text-pretty">
                  Compared small fine-tuned models against long-context LLMs, showing that giving an LLM a <strong className="text-[var(--ink)]">short, structured project summary</strong> cuts false alarms by 42%, while pasting entire long specification PDFs actually lowers accuracy.
                </p>
                <div className="text-xs font-semibold text-[var(--cobalt)] pt-2 border-t border-[var(--rule)]">
                  Focus: Requirements Engineering · Ambiguity Checking · Context Design · LLM Evaluation
                </div>
              </div>
            </div>

            {/* Education Ledger Block */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-2 border-[var(--ink)] bg-[var(--paper-elevated)] p-6 flex flex-col justify-between gap-4">
                <div>
                  <div className="font-mono text-xs font-bold text-emerald-700">M.SC. · 66 / 120 ECTS · EXPECTED 2027</div>
                  <h3 className="font-display font-bold text-xl text-[var(--ink)] mt-1">
                    M.Sc. in Software Engineering
                  </h3>
                  <div className="font-sans text-sm text-[var(--cobalt)] font-semibold mt-1">
                    University of Hildesheim · Lower Saxony, Germany
                  </div>
                  <div className="text-sm text-[var(--ink-muted)] mt-2 leading-relaxed">
                    Key grades: 1.7 Processes &amp; Management, 2.0 Advanced Web Development, 2.3 Software Architectures &amp; Requirements Engineering. Spoken languages: English (C1), Vietnamese (Native), German (A1.2 completed; actively learning toward B1).
                  </div>
                </div>
              </div>

              <div className="border-2 border-[var(--ink)] bg-white p-6 flex flex-col justify-between gap-4">
                <div>
                  <div className="font-mono text-xs font-bold text-[var(--cobalt)]">B.SC. · GPA 3.57 / 4.0 · 2019 – 2023</div>
                  <h3 className="font-display font-bold text-xl text-[var(--ink)] mt-1">
                    B.Sc. in Computer &amp; Information Sciences
                  </h3>
                  <div className="font-sans text-sm text-[var(--cobalt)] font-semibold mt-1">
                    Auckland University of Technology · New Zealand
                  </div>
                  <div className="text-sm text-[var(--ink-muted)] mt-2 leading-relaxed">
                    4 consecutive years on the Dean&apos;s Excellent-Student List · Gold (2018) &amp; Silver (2017) Medals in the STEM Olympiad 30/4.
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: ENGINEERING WORKFLOW & AI-ASSISTED DELIVERY */}
          <section id="architecture" className="scroll-mt-8 space-y-8 font-sans">
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 border-b-2 border-[var(--ink)] pb-3">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[var(--ink)] text-balance">
                How I Build &amp; Verify Software
              </h2>
              <span className="font-mono text-xs font-bold text-[var(--cobalt)] tracking-wider shrink-0">
                4. ENGINEERING WORKFLOW · CONTRACTS · TDD · CI/CD
              </span>
            </div>

            <div className="border border-[var(--ink)] bg-white p-6 md:p-8 space-y-6">
              <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
                I use AI coding tools to move faster on repetitive code, but I never let them guess the architecture or skip tests. Every feature follows a clear, repeatable four-step workflow where I own the design, API contracts, security checks, and final review:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Step 1 */}
                <div className="p-4 bg-[var(--paper)] border border-[var(--ink)] space-y-2">
                  <div className="font-mono text-xs font-bold text-[var(--cobalt)] pb-1 border-b border-[var(--rule)]">
                    1. PLAN &amp; API CONTRACTS
                  </div>
                  <div className="font-bold text-sm text-[var(--ink)]">Design Before Coding</div>
                  <div className="text-xs text-[var(--ink-muted)] leading-relaxed">
                    Define database schemas, OpenAPI specs, and clear service boundaries before writing implementation code.
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-4 bg-[var(--paper)] border border-[var(--ink)] space-y-2">
                  <div className="font-mono text-xs font-bold text-[var(--cobalt)] pb-1 border-b border-[var(--rule)]">
                    2. TEST-DRIVEN CODING
                  </div>
                  <div className="font-bold text-sm text-[var(--ink)]">Failing Tests First</div>
                  <div className="text-xs text-[var(--ink-muted)] leading-relaxed">
                    Write failing unit or integration tests first, then use AI-assisted TDD loops to implement clean, minimal solutions.
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-4 bg-[var(--paper)] border border-[var(--ink)] space-y-2">
                  <div className="font-mono text-xs font-bold text-[var(--cobalt)] pb-1 border-b border-[var(--rule)]">
                    3. LOAD &amp; SECURITY CHECKS
                  </div>
                  <div className="font-bold text-sm text-[var(--ink)]">Prove Edge Cases</div>
                  <div className="text-xs text-[var(--ink-muted)] leading-relaxed">
                    Stress-test concurrent seat locks, check rollback paths, verify auth/role permissions, and audit tests for weak assertions.
                  </div>
                </div>

                {/* Step 4 */}
                <div className="p-4 bg-[var(--paper)] border border-[var(--ink)] space-y-2">
                  <div className="font-mono text-xs font-bold text-[var(--vermilion)] pb-1 border-b border-[var(--rule)]">
                    4. CI &amp; CODE REVIEW
                  </div>
                  <div className="font-bold text-sm text-[var(--ink)]">Clean Release</div>
                  <div className="text-xs text-[var(--ink-muted)] leading-relaxed">
                    Run type checks, linters, full builds, OpenAPI validation, and manual diff review before committing or opening a PR.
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
