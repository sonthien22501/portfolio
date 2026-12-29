import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Code2, CheckCircle2, ShieldCheck, Monitor, Layers } from 'lucide-react';

export default function DeutschCompanionCaseStudy() {
  return (
    <main className="blueprint-grid min-h-screen text-[var(--ink)] p-3 sm:p-6 md:p-8 lg:p-12 selection:bg-[var(--cobalt)] selection:text-[var(--paper)]">
      <div className="max-w-4xl mx-auto border-2 border-[var(--ink)] bg-[var(--paper)]/95 shadow-sm">

        {/* TOP TECHNICAL NAVIGATION RAIL */}
        <div className="flex items-center justify-between gap-4 p-4 border-b-2 border-[var(--ink)] bg-[var(--paper-elevated)] font-sans text-xs sm:text-sm">
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold text-[var(--ink)] hover:text-[var(--cobalt)] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft size={16} />
            <span>← Back to Portfolio</span>
          </Link>
          <span className="font-mono text-xs text-[var(--cobalt)] font-semibold hidden sm:inline truncate">
            PROJECT 4 // 4-SURFACE LOCAL-FIRST PLATFORM
          </span>
        </div>

        {/* HEADER */}
        <header className="p-6 md:p-8 border-b-2 border-[var(--ink)] bg-[var(--paper)] space-y-4">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-2 min-w-0">
              <div className="font-mono text-xs font-bold text-[var(--vermilion)] tracking-wider">
                MULTI-SURFACE NATIVE &amp; LOCAL AI // SWIFT 6 + FASTAPI + MV3
              </div>
              <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-[var(--ink)] leading-tight">
                DeutschCompanion — 4-Surface German Learning Ecosystem
              </h1>
              <div className="font-sans text-sm md:text-base text-[var(--cobalt)] font-semibold">
                Swift 6 macOS Daemon · FastAPI + SQLite Brain · Vision OCR Ledger · MV3 YouTube Dock · React 19 Studio
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href="https://github.com/sonthien22501/German-Learning"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--ink)] text-white hover:bg-[var(--cobalt)] font-sans text-sm font-semibold transition-colors border border-[var(--ink)] whitespace-nowrap shrink-0"
              >
                <Code2 size={16} />
                <span>GitHub Repository ↗</span>
              </a>
            </div>
          </div>

          {/* Stack Specification Badges */}
          <div className="flex flex-wrap gap-2 pt-2 font-sans text-xs sm:text-sm font-medium">
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">Swift 6 (AppKit / WKWebView)</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">Python 3.13</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">FastAPI</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">SQLite</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">macOS Vision OCR</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">PyMuPDF</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">Manifest V3 Extension</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">React 19</span>
            <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-300 font-semibold font-mono">56 Test Files Passed</span>
          </div>
        </header>

        {/* TELEMETRY METRIC GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-3 border-b-2 border-[var(--ink)] bg-[var(--paper-elevated)] font-sans">
          <div className="p-4 sm:p-6 border-b sm:border-b-0 sm:border-r border-[var(--ink)] space-y-1">
            <div className="font-mono text-xs font-bold text-[var(--cobalt)] tracking-wider">
              PLATFORM SURFACES
            </div>
            <div className="font-mono text-3xl sm:text-4xl font-black text-[var(--cobalt)] tabular-nums">
              4 SURFACES
            </div>
            <div className="text-xs text-[var(--ink-muted)] leading-relaxed pt-1">
              Swift menu-bar daemon, local FastAPI brain, OCR textbook ledger, and YouTube subtitle dock.
            </div>
          </div>

          <div className="p-4 sm:p-6 border-b sm:border-b-0 sm:border-r border-[var(--ink)] space-y-1">
            <div className="font-mono text-xs font-bold text-[var(--ink)] tracking-wider">
              LOCAL IPC ENDPOINT
            </div>
            <div className="font-mono text-3xl sm:text-4xl font-black text-[var(--ink)] tabular-nums">
              :8765
            </div>
            <div className="text-xs text-[var(--ink-muted)] leading-relaxed pt-1">
              FastAPI + SQLite local brain keeping all vocabulary, OCR, and study state on-device.
            </div>
          </div>

          <div className="p-4 sm:p-6 space-y-1">
            <div className="font-mono text-xs font-bold text-emerald-700 tracking-wider">
              AUTOMATED VERIFICATION
            </div>
            <div className="font-mono text-3xl sm:text-4xl font-black text-emerald-700 tabular-nums">
              56 SUITES
            </div>
            <div className="text-xs text-[var(--ink-muted)] leading-relaxed pt-1">
              56 automated test files across <code className="font-mono font-semibold text-[var(--ink)]">pytest</code>, <code className="font-mono font-semibold text-[var(--ink)]">swift test</code>, and <code className="font-mono font-semibold text-[var(--ink)]">vitest</code>.
            </div>
          </div>
        </div>

        {/* MAIN BODY SECTIONS */}
        <div className="p-6 md:p-10 space-y-12 bg-[var(--paper)]">

          {/* SECTION 1: THE PROBLEM */}
          <section className="space-y-4 font-sans">
            <div className="border-b border-[var(--rule-strong)] pb-2 flex justify-between items-baseline gap-4">
              <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                1. Engineering Motivation &amp; Context-Switching Friction
              </h2>
              <span className="font-mono text-xs font-semibold text-[var(--cobalt)] shrink-0">[SPEC 1.0]</span>
            </div>
            <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
              Learning German alongside a full-time engineering schedule is fragmented across browser tabs, PDF textbooks, flashcard apps, and YouTube videos. Every lookup interrupts deep work, and cloud-only study tools break offline focus while scattering learner progress across incompatible silos.
            </p>
            <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
              DeutschCompanion eliminates that context-switching friction by embedding vocabulary capture, textbook ingestion, and grammar tagging directly into the daily desktop and media surfaces the learner already uses — all persisted locally in SQLite.
            </p>
          </section>

          {/* SECTION 2: 4-PROCESS TOPOLOGY */}
          <section className="space-y-6 font-sans">
            <div className="border-b border-[var(--rule-strong)] pb-2 flex justify-between items-baseline gap-4">
              <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                2. 4-Surface Local-First Topology
              </h2>
              <span className="font-mono text-xs font-semibold text-[var(--cobalt)] shrink-0">[SPEC 2.0]</span>
            </div>

            <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
              The system is split into four cooperating surfaces around a single local FastAPI + SQLite core, allowing native macOS automation and browser extensions to share one vocabulary ledger without cloud dependencies:
            </p>

            {/* Blueprint topology diagram */}
            <div className="border border-[var(--ink)] bg-white p-4 md:p-6 overflow-x-auto">
              <svg
                viewBox="0 0 760 300"
                className="w-full min-w-[620px] h-auto text-[var(--ink)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="DeutschCompanion four-surface topology: Swift 6 HUD, FastAPI SQLite brain on port 8765, PyMuPDF and Vision OCR ledger, and Manifest V3 YouTube subtitle dock plus React 19 studio"
              >
                <rect width="760" height="300" fill="#FAF8F3" stroke="var(--rule-strong)" strokeWidth="1" />

                <g transform="translate(250, 108)">
                  <rect width="260" height="84" fill="white" stroke="var(--cobalt)" strokeWidth="2" />
                  <text x="130" y="28" textAnchor="middle" fontSize="12" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--cobalt)">FASTAPI + SQLITE BRAIN</text>
                  <text x="130" y="46" textAnchor="middle" fontSize="10" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">Local-first vocabulary &amp; study ledger</text>
                  <text x="130" y="62" textAnchor="middle" fontSize="10" fontFamily="var(--font-fira-code)" fill="var(--ink)">localhost:8765 · Python 3.13</text>
                  <text x="130" y="76" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--vermilion)">Zero cloud dependency</text>
                </g>

                <g transform="translate(20, 18)">
                  <rect width="200" height="84" fill="white" stroke="var(--ink)" strokeWidth="1.5" />
                  <text x="100" y="25" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--ink)">[1] Swift 6 Daemon</text>
                  <text x="100" y="42" textAnchor="middle" fontSize="10" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">Menu-bar ticker + HUD</text>
                  <text x="100" y="56" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">NSWorkspace · CGWindowList</text>
                  <text x="100" y="70" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">launchd KeepAlive · WKWebView</text>
                </g>

                <g transform="translate(540, 18)">
                  <rect width="200" height="84" fill="white" stroke="var(--ink)" strokeWidth="1.5" />
                  <text x="100" y="25" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--ink)">[2] OCR Ledger</text>
                  <text x="100" y="42" textAnchor="middle" fontSize="10" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">Zero-skip textbook ingest</text>
                  <text x="100" y="56" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">PyMuPDF + Vision de-DE</text>
                  <text x="100" y="70" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">A1.1–B1.2 · Anna TTS</text>
                </g>

                <g transform="translate(20, 198)">
                  <rect width="200" height="84" fill="white" stroke="var(--ink)" strokeWidth="1.5" />
                  <text x="100" y="25" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--ink)">[3] MV3 YouTube Dock</text>
                  <text x="100" y="42" textAnchor="middle" fontSize="10" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">Shadow-DOM subtitle overlay</text>
                  <text x="100" y="56" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">Trilingual DE / EN / VI</text>
                  <text x="100" y="70" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">[der/die/das] grammar tags</text>
                </g>

                <g transform="translate(540, 198)">
                  <rect width="200" height="84" fill="white" stroke="var(--ink)" strokeWidth="1.5" />
                  <text x="100" y="25" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--ink)">[4] React 19 Studio</text>
                  <text x="100" y="42" textAnchor="middle" fontSize="10" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">Study &amp; exam workspace</text>
                  <text x="100" y="56" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">Vocabulary review sessions</text>
                  <text x="100" y="70" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">Local API client</text>
                </g>

                <path d="M 220 60 C 250 60, 250 130, 250 130" stroke="var(--cobalt)" strokeWidth="2" strokeDasharray="4 3" />
                <path d="M 540 60 C 510 60, 510 130, 510 130" stroke="var(--cobalt)" strokeWidth="2" strokeDasharray="4 3" />
                <path d="M 220 240 C 250 240, 250 170, 250 170" stroke="var(--cobalt)" strokeWidth="2" strokeDasharray="4 3" />
                <path d="M 540 240 C 510 240, 510 170, 510 170" stroke="var(--cobalt)" strokeWidth="2" strokeDasharray="4 3" />
              </svg>
              <div className="font-mono text-xs text-[var(--ink-muted)] mt-3 text-center">
                FIG 1.0 // FOUR-SURFACE LOCAL-FIRST PLATFORM AROUND FASTAPI :8765
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-white border border-[var(--cobalt)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">[1] Native Swift 6 Menu-Bar Daemon &amp; Game-Aware HUD</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  AppKit menu-bar word ticker plus a fullscreen click-through HUD rendered in WKWebView. Uses <code className="font-mono font-semibold text-[var(--ink)]">NSWorkspace</code> and <code className="font-mono font-semibold text-[var(--ink)]">CGWindowListCopyWindowInfo</code> to detect fullscreen games before overlaying, kept alive by <code className="font-mono font-semibold text-[var(--ink)]">launchd</code> KeepAlive.
                </div>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">[2] FastAPI + SQLite Local Brain</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  Python 3.13 FastAPI daemon listening on <code className="font-mono font-semibold text-[var(--ink)]">:8765</code>, owning the SQLite vocabulary ledger, review history, and textbook OCR state for every surface.
                </div>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">[3] Zero-Skip PDF Textbook OCR Ledger</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  PyMuPDF extraction paired with macOS Vision <code className="font-mono font-semibold text-[var(--ink)]">de-DE</code> OCR for image-heavy pages, covering <code className="font-mono font-semibold text-[var(--ink)]">A1.1</code>–<code className="font-mono font-semibold text-[var(--ink)]">B1.2</code> without skipping pages, plus Anna TTS audio.
                </div>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">[4] Manifest V3 YouTube Dock &amp; React 19 Studio</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  Shadow-DOM subtitle dock on YouTube with trilingual DE / EN / VI lines and <code className="font-mono font-semibold text-[var(--ink)]">[der/die/das]</code> grammar tagging, paired with a React 19 study and exam studio consuming the local API.
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: VERIFICATION PROOF */}
          <section className="space-y-6 font-sans">
            <div className="border-b border-[var(--rule-strong)] pb-2 flex justify-between items-baseline gap-4">
              <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                3. Verification Proof Across Three Runtimes
              </h2>
              <span className="font-mono text-xs font-semibold text-[var(--cobalt)] shrink-0">[SPEC 3.0]</span>
            </div>

            <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
              Because the ecosystem spans native Swift, Python services, and browser/React surfaces, every runtime is guarded by its own automated suite:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-white border border-[var(--ink)] space-y-2">
                <Monitor size={18} className="text-[var(--cobalt)]" />
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">NATIVE MACOS</div>
                <div className="font-bold text-sm text-[var(--ink)]">swift test</div>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  Validates Swift 6 daemon lifecycle, window detection, and HUD state transitions.
                </p>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-2">
                <Layers size={18} className="text-[var(--cobalt)]" />
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">LOCAL BRAIN</div>
                <div className="font-bold text-sm text-[var(--ink)]">pytest</div>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  Covers FastAPI endpoints, SQLite persistence, OCR ingestion ledger, and vocabulary state.
                </p>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-2">
                <CheckCircle2 size={18} className="text-emerald-700" />
                <div className="font-mono text-xs font-bold text-emerald-700">WEB SURFACES</div>
                <div className="font-bold text-sm text-[var(--ink)]">vitest</div>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  Verifies extension subtitle parsing, grammar tagging, and React 19 studio interactions.
                </p>
              </div>
            </div>

            <div className="hatch-zone p-5 border-2 border-[var(--ink)] space-y-3">
              <div className="flex items-center gap-2 text-[var(--vermilion)] font-bold text-sm font-sans">
                <ShieldCheck size={18} className="shrink-0" />
                <span>VERIFICATION SUMMARY</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-white border border-[var(--rule-strong)]">
                  <div className="text-[var(--ink-muted)] text-xs font-mono">SUITE COUNT</div>
                  <div className="font-mono text-2xl font-bold text-emerald-700 tabular-nums">56 FILES</div>
                </div>
                <div className="p-3 bg-white border border-[var(--rule-strong)]">
                  <div className="text-[var(--ink-muted)] text-xs font-mono">RUNTIMES</div>
                  <div className="font-mono text-lg font-bold text-[var(--cobalt)]">pytest · swift · vitest</div>
                </div>
                <div className="p-3 bg-white border border-[var(--rule-strong)]">
                  <div className="text-[var(--ink-muted)] text-xs font-mono">DATA BOUNDARY</div>
                  <div className="font-mono text-lg font-bold text-[var(--ink)]">Local SQLite</div>
                </div>
              </div>
            </div>

            <div className="hatch-zone p-4 border border-[var(--rule-strong)] flex items-start gap-3">
              <CheckCircle2 size={18} className="text-emerald-700 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[var(--ink)] font-sans leading-relaxed">
                <strong>Factual Proof:</strong> Full local-first platform source published at{' '}
                <a
                  href="https://github.com/sonthien22501/German-Learning"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--cobalt)] font-semibold hover:underline"
                >
                  github.com/sonthien22501/German-Learning
                </a>.
              </div>
            </div>
          </section>

        </div>

        {/* BOTTOM TITLE BLOCK LEDGER */}
        <footer className="p-6 border-t-2 border-[var(--ink)] bg-[var(--paper-elevated)] flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-sm">
          <Link
            href="/"
            className="font-semibold text-[var(--ink)] hover:text-[var(--cobalt)] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <ArrowLeft size={16} />
            <span>← Back to Portfolio</span>
          </Link>
          <a
            href="https://github.com/sonthien22501/German-Learning"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--cobalt)] font-semibold hover:underline flex items-center gap-1.5"
          >
            <span>View Source Code on GitHub ↗</span>
          </a>
        </footer>

      </div>
    </main>
  );
}
