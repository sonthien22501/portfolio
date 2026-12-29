import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Code2, CheckCircle2, ShieldCheck, Layers } from 'lucide-react';

export default function TripPulseCaseStudy() {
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
            PROJECT 1 // DISTRIBUTED MICROSERVICES TOPOLOGY
          </span>
        </div>

        {/* HEADER */}
        <header className="p-6 md:p-8 border-b-2 border-[var(--ink)] bg-[var(--paper)] space-y-4">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-2 min-w-0">
              <div className="font-mono text-xs font-bold text-[var(--vermilion)] tracking-wider">
                DISTRIBUTED MICROSERVICES // JAVA 21 &amp; SPRING BOOT 3.4
              </div>
              <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-[var(--ink)] leading-tight">
                TripPulse — EU Multimodal Mobility Platform
              </h1>
              <div className="font-sans text-sm md:text-base text-[var(--cobalt)] font-semibold">
                4-Service BFF Fan-Out · MOTIS / Transitous GTFS · Circuit-Breaker Degradation · React 19
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href="https://github.com/sonthien22501/Mashup-Project"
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
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">Java 21</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">Spring Boot 3.4</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">PostgreSQL 16</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">Flyway</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">Caffeine Cache</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">OpenAPI 3.0</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">React 19</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">Leaflet</span>
            <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-300 font-semibold font-mono">31 Vitest Tests · 34 Test/Spec Files</span>
          </div>
        </header>

        {/* TELEMETRY METRIC GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-3 border-b-2 border-[var(--ink)] bg-[var(--paper-elevated)] font-sans">
          <div className="p-4 sm:p-6 border-b sm:border-b-0 sm:border-r border-[var(--ink)] space-y-1">
            <div className="font-mono text-xs font-bold text-[var(--cobalt)] tracking-wider">
              SERVICE TOPOLOGY
            </div>
            <div className="font-mono text-3xl sm:text-4xl font-black text-[var(--cobalt)] tabular-nums">
              4 SERVICES
            </div>
            <div className="text-xs text-[var(--ink-muted)] leading-relaxed pt-1">
              Gateway BFF, Mobility, Context, and Itinerary AI services on Spring Boot 3.4.
            </div>
          </div>

          <div className="p-4 sm:p-6 border-b sm:border-b-0 sm:border-r border-[var(--ink)] space-y-1">
            <div className="font-mono text-xs font-bold text-[var(--ink)] tracking-wider">
              DEGRADATION CONTRACT
            </div>
            <div className="font-mono text-3xl sm:text-4xl font-black text-[var(--ink)] tabular-nums">
              PARTIAL
            </div>
            <div className="text-xs text-[var(--ink-muted)] leading-relaxed pt-1">
              Circuit-breaker degradation returns explicit <code className="font-mono font-semibold text-[var(--ink)]">status: PARTIAL</code> instead of failing the whole trip.
            </div>
          </div>

          <div className="p-4 sm:p-6 space-y-1">
            <div className="font-mono text-xs font-bold text-emerald-700 tracking-wider">
              VERIFICATION SUITE
            </div>
            <div className="font-mono text-3xl sm:text-4xl font-black text-emerald-700 tabular-nums">
              31 VITEST
            </div>
            <div className="text-xs text-[var(--ink-muted)] leading-relaxed pt-1">
              34 Maven, Vitest, and OpenAPI test/spec files covering backend contracts and frontend flows.
            </div>
          </div>
        </div>

        {/* MAIN BODY SECTIONS */}
        <div className="p-6 md:p-10 space-y-12 bg-[var(--paper)]">

          {/* SECTION 1: THE PROBLEM */}
          <section className="space-y-4 font-sans">
            <div className="border-b border-[var(--rule-strong)] pb-2 flex justify-between items-baseline gap-4">
              <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                1. Architectural Problem &amp; Cascading Failure Risk
              </h2>
              <span className="font-mono text-xs font-semibold text-[var(--cobalt)] shrink-0">[SPEC 1.0]</span>
            </div>
            <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
              Planning a cross-border trip in Europe requires joining heterogeneous upstream providers: GTFS rail and street transit feeds, live weather, public holidays, and points of interest from Wikipedia and Overpass. Calling these services sequentially from a single backend creates high tail latency, while a single slow or unavailable third-party API can cascade into a total trip-planning failure.
            </p>
            <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
              The engineering requirement was a fault-isolated microservice topology that performs parallel fan-out, caches volatile external context, persists grounded AI itineraries, and degrades partial results explicitly instead of returning misleading success responses.
            </p>
          </section>

          {/* SECTION 2: 4-SERVICE TOPOLOGY */}
          <section className="space-y-6 font-sans">
            <div className="border-b border-[var(--rule-strong)] pb-2 flex justify-between items-baseline gap-4">
              <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                2. 4-Service Spring Boot 3.4 Topology
              </h2>
              <span className="font-mono text-xs font-semibold text-[var(--cobalt)] shrink-0">[SPEC 2.0]</span>
            </div>

            <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
              The platform separates request orchestration, routing computation, external context enrichment, and persisted itinerary generation behind a single API gateway:
            </p>

            {/* Blueprint topology diagram */}
            <div className="border border-[var(--ink)] bg-white p-4 md:p-6 overflow-x-auto">
              <svg
                viewBox="0 0 760 260"
                className="w-full min-w-[620px] h-auto text-[var(--ink)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="TripPulse 4-service topology with gateway BFF parallel fan-out to mobility, context, and itinerary services"
              >
                <rect width="760" height="260" fill="#FAF8F3" stroke="var(--rule-strong)" strokeWidth="1" />

                <g transform="translate(20, 95)">
                  <rect width="130" height="70" fill="white" stroke="var(--ink)" strokeWidth="1.5" />
                  <text x="65" y="28" textAnchor="middle" fontSize="12" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--ink)">REACT 19</text>
                  <text x="65" y="46" textAnchor="middle" fontSize="10" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">Leaflet Map UI</text>
                  <text x="65" y="60" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">Vite / Vitest</text>
                </g>

                <g transform="translate(225, 85)">
                  <rect width="160" height="90" fill="white" stroke="var(--cobalt)" strokeWidth="2" />
                  <text x="80" y="28" textAnchor="middle" fontSize="12" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--cobalt)">api-gateway BFF</text>
                  <text x="80" y="46" textAnchor="middle" fontSize="10" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">Parallel Fan-Out</text>
                  <text x="80" y="60" textAnchor="middle" fontSize="10" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">OpenAPI 3.0</text>
                  <text x="80" y="76" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--vermilion)">Correlation-ID Envelope</text>
                </g>

                <g transform="translate(470, 16)">
                  <rect width="265" height="66" fill="white" stroke="var(--ink)" strokeWidth="1.5" />
                  <text x="132" y="25" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--ink)">mobility-service</text>
                  <text x="132" y="42" textAnchor="middle" fontSize="10" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">MOTIS / Transitous GTFS · D-Ticket</text>
                  <text x="132" y="56" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">Rail + Street Routing · Caffeine</text>
                </g>

                <g transform="translate(470, 97)">
                  <rect width="265" height="66" fill="white" stroke="var(--ink)" strokeWidth="1.5" />
                  <text x="132" y="25" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--ink)">context-service</text>
                  <text x="132" y="42" textAnchor="middle" fontSize="10" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">Open-Meteo · Nager.Date · Wikipedia</text>
                  <text x="132" y="56" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">Holiday &amp; POI Context · Overpass</text>
                </g>

                <g transform="translate(470, 178)">
                  <rect width="265" height="66" fill="white" stroke="var(--ink)" strokeWidth="1.5" />
                  <text x="132" y="25" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--ink)">itinerary-ai-service</text>
                  <text x="132" y="42" textAnchor="middle" fontSize="10" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">PostgreSQL 16 · Flyway · JPA</text>
                  <text x="132" y="56" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">Grounded Spot Story Persistence</text>
                </g>

                <path d="M 150 130 L 225 130" stroke="var(--rule-strong)" strokeWidth="1.5" />
                <path d="M 385 115 C 425 115, 425 49, 470 49" stroke="var(--cobalt)" strokeWidth="2" />
                <path d="M 385 130 L 470 130" stroke="var(--cobalt)" strokeWidth="2" />
                <path d="M 385 145 C 425 145, 425 211, 470 211" stroke="var(--cobalt)" strokeWidth="2" />
                <text x="410" y="76" fontSize="8" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">fan-out</text>
                <text x="410" y="126" fontSize="8" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">fan-out</text>
                <text x="410" y="190" fontSize="8" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">fan-out</text>
              </svg>
              <div className="font-mono text-xs text-[var(--ink-muted)] mt-3 text-center">
                FIG 1.0 // PARALLEL BFF FAN-OUT ACROSS FOUR SPRING BOOT 3.4 SERVICES
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-white border border-[var(--cobalt)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">[1] api-gateway — BFF Fan-Out</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  Aggregates mobility, context, and itinerary responses in parallel and exposes a single OpenAPI 3.0 contract to the React 19 client.
                </div>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">[2] mobility-service</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  Integrates MOTIS / Transitous GTFS feeds for D-Ticket-aware rail and street routing, with Caffeine caching to absorb repeated route queries.
                </div>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">[3] context-service</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  Enriches routes with Open-Meteo weather, Nager.Date public holidays, and Wikipedia / Overpass points of interest while isolating third-party latency.
                </div>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">[4] itinerary-ai-service</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  Persists generated itineraries and grounded Spot Stories through JPA, PostgreSQL 16, and versioned Flyway migrations.
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: PARTIAL FAILURE & OPENAPI CONTRACT */}
          <section className="space-y-6 font-sans">
            <div className="border-b border-[var(--rule-strong)] pb-2 flex justify-between items-baseline gap-4">
              <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                3. Partial-Failure &amp; OpenAPI 3.0 Contract
              </h2>
              <span className="font-mono text-xs font-semibold text-[var(--cobalt)] shrink-0">[SPEC 3.0]</span>
            </div>

            <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
              External mobility and context providers are treated as fallible dependencies. Circuit breakers isolate slow or failing upstreams and allow the gateway to return a degraded but truthful response with <code className="font-mono font-bold text-[var(--ink)] bg-white px-1.5 py-0.5 border border-[var(--rule-strong)]">status: PARTIAL</code> when one fan-out branch fails.
            </p>

            <div className="p-4 bg-[var(--ink)] text-[var(--paper)] font-mono text-xs sm:text-sm overflow-x-auto border border-[var(--ink)]">
              <code>
                {`// Success envelope
{ "status": "OK", "itinerary": {...}, "context": {...} }

// Degraded envelope when an upstream breaker opens
{ "status": "PARTIAL", "itinerary": {...}, "degraded": ["context-service"] }

// Centralized @RestControllerAdvice error envelope (never HTTP 200 on error)
{ "code": "UPSTREAM_TIMEOUT", "message": "...", "correlationId": "req-7f3a..." }`}
              </code>
            </div>

            <div className="hatch-zone p-5 border-2 border-[var(--ink)] space-y-3">
              <div className="flex items-center gap-2 text-[var(--vermilion)] font-bold text-sm font-sans">
                <ShieldCheck size={18} className="shrink-0" />
                <span>CONTRACT INVARIANTS</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs sm:text-sm">
                <div className="p-3 bg-white border border-[var(--rule-strong)]">
                  <div className="text-[var(--ink-muted)] text-xs font-mono">DEGRADATION</div>
                  <div className="font-mono text-base font-bold text-[var(--cobalt)]">status: PARTIAL</div>
                </div>
                <div className="p-3 bg-white border border-[var(--rule-strong)]">
                  <div className="text-[var(--ink-muted)] text-xs font-mono">ERROR SHAPE</div>
                  <div className="font-mono text-base font-bold text-[var(--ink)]">code · message · correlationId</div>
                </div>
                <div className="p-3 bg-white border border-[var(--rule-strong)]">
                  <div className="text-[var(--ink-muted)] text-xs font-mono">ERROR STATUS</div>
                  <div className="font-mono text-base font-bold text-[var(--vermilion)]">Never HTTP 200</div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: VERIFICATION PROOF */}
          <section className="space-y-6 font-sans">
            <div className="border-b border-[var(--rule-strong)] pb-2 flex justify-between items-baseline gap-4">
              <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                4. Verification Proof &amp; Automated Gates
              </h2>
              <span className="font-mono text-xs font-semibold text-[var(--cobalt)] shrink-0">[SPEC 4.0]</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-white border border-[var(--ink)] space-y-2">
                <Layers size={18} className="text-[var(--cobalt)]" />
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">BACKEND CONTRACTS</div>
                <div className="font-bold text-sm text-[var(--ink)]">Maven JUnit 5</div>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  Service-level tests validate gateway aggregation, error envelopes, and degradation paths across the four Spring Boot modules.
                </p>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-2">
                <CheckCircle2 size={18} className="text-[var(--cobalt)]" />
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">PERSISTENCE MIGRATIONS</div>
                <div className="font-bold text-sm text-[var(--ink)]">H2 + Flyway V1–V3</div>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  Repository integration tests run against H2 with versioned Flyway schema migrations to verify itinerary persistence.
                </p>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-2">
                <CheckCircle2 size={18} className="text-emerald-700" />
                <div className="font-mono text-xs font-bold text-emerald-700">FRONTEND VERIFICATION</div>
                <div className="font-bold text-sm text-[var(--ink)]">31 Vitest Tests</div>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  React 19 and Leaflet UI behavior verified by 31 Vitest tests across 34 total Maven/Vitest/OpenAPI test and spec files.
                </p>
              </div>
            </div>

            <div className="hatch-zone p-4 border border-[var(--rule-strong)] flex items-start gap-3">
              <CheckCircle2 size={18} className="text-emerald-700 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[var(--ink)] font-sans leading-relaxed">
                <strong>Factual Proof:</strong> Complete Java 21 / Spring Boot 3.4 monorepo with OpenAPI 3.0 documentation and React 19 client published at{' '}
                <a
                  href="https://github.com/sonthien22501/Mashup-Project"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--cobalt)] font-semibold hover:underline"
                >
                  github.com/sonthien22501/Mashup-Project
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
            href="https://github.com/sonthien22501/Mashup-Project"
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
