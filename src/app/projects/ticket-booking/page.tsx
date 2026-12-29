import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Code2, ShieldCheck, CheckCircle2, Layers } from 'lucide-react';

export default function TicketBookingCaseStudy() {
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
            PROJECT 2 // DISTRIBUTED SAGA &amp; ACID CONCURRENCY
          </span>
        </div>

        {/* HEADER */}
        <header className="p-6 md:p-8 border-b-2 border-[var(--ink)] bg-[var(--paper)] space-y-4">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-2 min-w-0">
              <div className="font-mono text-xs font-bold text-[var(--vermilion)] tracking-wider">
                DISTRIBUTED SAGA &amp; CONCURRENCY // GO 1.22 &amp; POSTGRESQL 16
              </div>
              <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-[var(--ink)] leading-tight">
                Event Ticket Booking System (v2 Distributed Saga)
              </h1>
              <div className="font-sans text-sm md:text-base text-[var(--cobalt)] font-semibold">
                6-Service Go Microservices · 5 PostgreSQL Schemas · Redis 7 TTL Leases · RabbitMQ DLX/DLQ · NGINX auth_request
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href="https://github.com/sonthien22501/ticket_booking_system"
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
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">Go 1.22</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">PostgreSQL 16 (5 Schemas)</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">Redis 7</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">RabbitMQ (DLX/DLQ)</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">NGINX auth_request</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">OpenAPI 3.0.3</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">React</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">TypeScript</span>
            <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-300 font-semibold font-mono">64 Test Files Passed</span>
          </div>
        </header>

        {/* TELEMETRY METRIC GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b-2 border-[var(--ink)] bg-[var(--paper-elevated)] font-sans">
          <div className="p-4 sm:p-6 border-b lg:border-b-0 sm:border-r border-[var(--ink)] space-y-1">
            <div className="font-mono text-xs font-bold text-[var(--cobalt)] tracking-wider">
              CONCURRENCY INVARIANT
            </div>
            <div className="font-mono text-3xl sm:text-4xl font-black text-[var(--cobalt)] tabular-nums">
              1 / 50
            </div>
            <div className="text-xs text-[var(--ink-muted)] leading-relaxed pt-1">
              Exactly 1 ticket committed under 50 simultaneous competing seat requests.
            </div>
          </div>

          <div className="p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[var(--ink)] space-y-1">
            <div className="font-mono text-xs font-bold text-emerald-700 tracking-wider">
              ACID &amp; LEASE GUARANTEE
            </div>
            <div className="font-mono text-3xl sm:text-4xl font-black text-emerald-700 tabular-nums">
              0 OVERSOLD
            </div>
            <div className="text-xs text-[var(--ink-muted)] leading-relaxed pt-1">
              PostgreSQL <code className="font-mono font-semibold text-[var(--ink)]">SELECT ... FOR UPDATE</code> row locks plus Redis 7 atomic TTL hold leases.
            </div>
          </div>

          <div className="p-4 sm:p-6 border-b sm:border-b-0 sm:border-r border-[var(--ink)] space-y-1">
            <div className="font-mono text-xs font-bold text-[var(--ink)] tracking-wider">
              TAIL LATENCY
            </div>
            <div className="font-mono text-3xl sm:text-4xl font-black text-[var(--ink)] tabular-nums">
              24ms P99
            </div>
            <div className="text-xs text-[var(--ink-muted)] leading-relaxed pt-1">
              Measured p99 latency under the 50-request concurrent contention benchmark.
            </div>
          </div>

          <div className="p-4 sm:p-6 space-y-1">
            <div className="font-mono text-xs font-bold text-[var(--vermilion)] tracking-wider">
              VERIFICATION SUITE
            </div>
            <div className="font-mono text-3xl sm:text-4xl font-black text-[var(--vermilion)] tabular-nums">
              64 FILES
            </div>
            <div className="text-xs text-[var(--ink-muted)] leading-relaxed pt-1">
              64 automated test files across the six services, concurrency invariants, and OpenAPI gates.
            </div>
          </div>
        </div>

        {/* MAIN BODY SECTIONS */}
        <div className="p-6 md:p-10 space-y-12 bg-[var(--paper)]">

          {/* SECTION 1: THE PROBLEM */}
          <section className="space-y-4 font-sans">
            <div className="border-b border-[var(--rule-strong)] pb-2 flex justify-between items-baseline gap-4">
              <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                1. Architectural Problem &amp; Concurrency Challenge
              </h2>
              <span className="font-mono text-xs font-semibold text-[var(--cobalt)] shrink-0">[SPEC 1.0]</span>
            </div>
            <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
              In high-traffic ticketing scenarios such as stadium concerts or flash sales, hundreds or thousands of simultaneous HTTP requests target the exact same high-demand seat within milliseconds. Without strict concurrency controls at the storage engine level, standard database transactions experience race conditions: multiple requests read the seat as available before any one commits, causing catastrophic overselling and inconsistent inventory records.
            </p>
            <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
              The v2 architecture upgrades the system to six containerized Go services with strict database-per-service PostgreSQL schema isolation, Redis 7 TTL hold leases, a compensating Saga orchestrator, RabbitMQ dead-letter fault isolation, centralized NGINX <code className="font-mono font-bold text-[var(--ink)] bg-white px-1.5 py-0.5 border border-[var(--rule-strong)]">auth_request</code> JWT verification, and an OpenAPI 3.0.3 CI contract gate.
            </p>
          </section>

          {/* SECTION 2: 6-SERVICE ARCHITECTURE */}
          <section className="space-y-6 font-sans">
            <div className="border-b border-[var(--rule-strong)] pb-2 flex justify-between items-baseline gap-4">
              <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                2. 6-Service Distributed v2 Architecture
              </h2>
              <span className="font-mono text-xs font-semibold text-[var(--cobalt)] shrink-0">[SPEC 2.0]</span>
            </div>

            <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
              The platform splits identity, catalog, inventory, booking orchestration, and asynchronous notifications behind a single gateway. Each service owns its own PostgreSQL schema, preventing cross-domain database coupling:
            </p>

            {/* Blueprint topology diagram */}
            <div className="border border-[var(--ink)] bg-white p-4 md:p-6 overflow-x-auto">
              <svg
                viewBox="0 0 760 330"
                className="w-full min-w-[620px] h-auto text-[var(--ink)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Ticket booking v2 six-service architecture: NGINX auth_request gateway, auth-service, catalog-service, inventory-service with Redis, booking-service Saga, notification-service RabbitMQ, and PostgreSQL 16 five schema isolation"
              >
                <rect width="760" height="330" fill="#FAF8F3" stroke="var(--rule-strong)" strokeWidth="1" />

                <g transform="translate(270, 14)">
                  <rect width="220" height="62" fill="white" stroke="var(--cobalt)" strokeWidth="2" />
                  <text x="110" y="24" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--cobalt)">NGINX api-gateway</text>
                  <text x="110" y="41" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--ink)">auth_request JWT verification</text>
                  <text x="110" y="54" textAnchor="middle" fontSize="9" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">Central reverse proxy boundary</text>
                </g>

                <g transform="translate(560, 14)">
                  <rect width="180" height="62" fill="white" stroke="var(--ink)" strokeWidth="1.5" />
                  <text x="90" y="24" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--ink)">auth-service</text>
                  <text x="90" y="41" textAnchor="middle" fontSize="9" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">OWASP anti-IDOR</text>
                  <text x="90" y="54" textAnchor="middle" fontSize="9" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">anti-privilege-escalation</text>
                </g>

                <g transform="translate(20, 116)">
                  <rect width="165" height="66" fill="white" stroke="var(--ink)" strokeWidth="1.5" />
                  <text x="82" y="24" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--ink)">catalog-service</text>
                  <text x="82" y="41" textAnchor="middle" fontSize="9" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">Events, venues, tiers</text>
                  <text x="82" y="55" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">schema: catalog</text>
                </g>

                <g transform="translate(202, 116)">
                  <rect width="175" height="66" fill="white" stroke="var(--vermilion)" strokeWidth="1.5" />
                  <text x="87" y="24" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--vermilion)">inventory-service</text>
                  <text x="87" y="41" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--ink)">FOR UPDATE + Redis 7 TTL</text>
                  <text x="87" y="55" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">schema: inventory</text>
                </g>

                <g transform="translate(394, 116)">
                  <rect width="180" height="66" fill="white" stroke="var(--cobalt)" strokeWidth="2" />
                  <text x="90" y="24" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--cobalt)">booking-service</text>
                  <text x="90" y="41" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--ink)">Compensating Saga + VAT PDF</text>
                  <text x="90" y="55" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">schema: booking</text>
                </g>

                <g transform="translate(590, 116)">
                  <rect width="150" height="66" fill="white" stroke="var(--ink)" strokeWidth="1.5" />
                  <text x="75" y="24" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--ink)">notification</text>
                  <text x="75" y="41" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--ink)">RabbitMQ worker</text>
                  <text x="75" y="55" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--vermilion)">DLX / DLQ isolation</text>
                </g>

                <g transform="translate(150, 228)">
                  <rect width="460" height="76" fill="white" stroke="var(--ink)" strokeWidth="2" />
                  <text x="230" y="24" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--ink)">POSTGRESQL 16 — 5 ISOLATED SCHEMAS</text>
                  <text x="230" y="43" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">auth · catalog · inventory · booking · notification</text>
                  <text x="230" y="60" textAnchor="middle" fontSize="9" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">Database-per-service ownership with zero cross-schema table access</text>
                </g>

                <path d="M 380 76 L 380 116" stroke="var(--cobalt)" strokeWidth="1.5" />
                <path d="M 490 45 L 560 45" stroke="var(--vermilion)" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="500" y="38" fontSize="8" fontFamily="var(--font-fira-code)" fill="var(--vermilion)">auth_request</text>
                <path d="M 102 182 L 102 228" stroke="var(--rule-strong)" strokeWidth="1.5" />
                <path d="M 290 182 L 290 228" stroke="var(--rule-strong)" strokeWidth="1.5" />
                <path d="M 484 182 L 484 228" stroke="var(--rule-strong)" strokeWidth="1.5" />
                <path d="M 665 182 L 550 238" stroke="var(--vermilion)" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="612" y="206" fontSize="8" fontFamily="var(--font-fira-code)" fill="var(--vermilion)">DLX</text>
              </svg>
              <div className="font-mono text-xs text-[var(--ink-muted)] mt-3 text-center">
                FIG 1.0 // 6-SERVICE TOPOLOGY &amp; 5-SCHEMA POSTGRESQL ISOLATION
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-white border border-[var(--cobalt)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">api-gateway — NGINX auth_request</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  Central reverse proxy performing JWT verification through NGINX <code className="font-mono font-semibold text-[var(--ink)]">auth_request</code> before routing any request to internal services.
                </div>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">inventory-service — Locks + Redis Leases</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  Owns seat availability with <code className="font-mono font-semibold text-[var(--ink)]">SELECT ... FOR UPDATE</code> row locks plus Redis 7 atomic TTL hold leases to expire abandoned reservations.
                </div>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">booking-service — Saga + VAT PDFs</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  Orchestrates the compensating Saga across inventory and payment steps and generates multi-currency VAT invoices with a pure-Go <code className="font-mono font-semibold text-[var(--ink)]">%PDF-1.4</code> writer.
                </div>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">notification-service — RabbitMQ DLX/DLQ</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  Consumes booking events asynchronously from RabbitMQ; failed deliveries route through Dead-Letter Exchanges into Dead-Letter Queues to isolate poison messages.
                </div>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">auth-service — OWASP Boundaries</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  Enforces anti-IDOR and anti-privilege-escalation checks on identity and account state, preventing horizontal and vertical authorization bypasses.
                </div>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">catalog-service — Event Metadata</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  Manages events, venues, and pricing tiers in its own PostgreSQL schema without coupling to transactional inventory throughput.
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: CONCURRENCY, SAGA & SCHEMA ISOLATION */}
          <section className="space-y-6 font-sans">
            <div className="border-b border-[var(--rule-strong)] pb-2 flex justify-between items-baseline gap-4">
              <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                3. Concurrency Control, Saga Compensation &amp; Schema Isolation
              </h2>
              <span className="font-mono text-xs font-semibold text-[var(--cobalt)] shrink-0">[SPEC 3.0]</span>
            </div>

            <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
              To guarantee zero overselling, inventory-service executes an explicit PostgreSQL row lock and pairs it with an atomic Redis TTL hold lease:
            </p>

            <div className="p-4 bg-[var(--ink)] text-[var(--paper)] font-mono text-xs sm:text-sm overflow-x-auto border border-[var(--ink)]">
              <code>
                {`BEGIN;
SELECT id, seat_number, status
FROM seats
WHERE id = $1 AND status = 'AVAILABLE'
FOR UPDATE;

-- Atomic Redis 7 hold lease with TTL (expires abandoned holds)
SET hold:seat:{id} {bookingId} NX PX 300000;

UPDATE seats SET status = 'RESERVED', reserved_by = $2 WHERE id = $1;
COMMIT;`}
              </code>
            </div>

            <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
              If a downstream Saga step fails, booking-service emits compensating actions to release the seat and clear the Redis lease. Notifications are decoupled through RabbitMQ with Dead-Letter Exchanges, and PostgreSQL 16 keeps five isolated schemas — <code className="font-mono font-bold text-[var(--ink)] bg-white px-1.5 py-0.5 border border-[var(--rule-strong)]">auth</code>, <code className="font-mono font-bold text-[var(--ink)] bg-white px-1.5 py-0.5 border border-[var(--rule-strong)]">catalog</code>, <code className="font-mono font-bold text-[var(--ink)] bg-white px-1.5 py-0.5 border border-[var(--rule-strong)]">inventory</code>, <code className="font-mono font-bold text-[var(--ink)] bg-white px-1.5 py-0.5 border border-[var(--rule-strong)]">booking</code>, and <code className="font-mono font-bold text-[var(--ink)] bg-white px-1.5 py-0.5 border border-[var(--rule-strong)]">notification</code> — so ownership boundaries are enforced at the database level.
            </p>

            {/* Cross-Hatch Contention Proof Banner */}
            <div className="hatch-zone p-5 border-2 border-[var(--ink)] space-y-3">
              <div className="flex items-center gap-2 text-[var(--vermilion)] font-bold text-sm font-sans">
                <ShieldCheck size={18} className="shrink-0" />
                <span>LOAD TEST VERIFICATION: 50 SIMULTANEOUS CONFLICT REQUESTS</span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--ink)] leading-relaxed">
                Automated concurrency tests fire 50 simultaneous reservation requests at Seat #A1 within a single contention window.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                <div className="p-3 bg-white border border-[var(--rule-strong)]">
                  <div className="text-[var(--ink-muted)] text-xs font-mono">COMMITTED</div>
                  <div className="font-mono text-2xl font-bold text-emerald-700">1 (200 OK)</div>
                </div>
                <div className="p-3 bg-white border border-[var(--rule-strong)]">
                  <div className="text-[var(--ink-muted)] text-xs font-mono">CONFLICT REJECTIONS</div>
                  <div className="font-mono text-2xl font-bold text-[var(--vermilion)]">49</div>
                </div>
                <div className="p-3 bg-white border border-[var(--rule-strong)]">
                  <div className="text-[var(--ink-muted)] text-xs font-mono">OVERSOLD SEATS</div>
                  <div className="font-mono text-2xl font-bold text-[var(--cobalt)]">0</div>
                </div>
                <div className="p-3 bg-white border border-[var(--rule-strong)]">
                  <div className="text-[var(--ink-muted)] text-xs font-mono">TAIL LATENCY</div>
                  <div className="font-mono text-2xl font-bold text-[var(--ink)]">24ms p99</div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: VERIFICATION & CONTRACT GATE */}
          <section className="space-y-6 font-sans">
            <div className="border-b border-[var(--rule-strong)] pb-2 flex justify-between items-baseline gap-4">
              <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                4. Verification, Security &amp; OpenAPI 3.0.3 Contract Gate
              </h2>
              <span className="font-mono text-xs font-semibold text-[var(--cobalt)] shrink-0">[SPEC 4.0]</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-white border border-[var(--ink)] space-y-2">
                <Layers size={18} className="text-[var(--cobalt)]" />
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">CONTRACT GATE</div>
                <div className="font-bold text-sm text-[var(--ink)]">OpenAPI 3.0.3 CI</div>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  OpenAPI 3.0.3 specifications are validated in CI as a contract gate, preventing schema drift across the six services.
                </p>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-2">
                <ShieldCheck size={18} className="text-[var(--cobalt)]" />
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">SECURITY INVARIANTS</div>
                <div className="font-bold text-sm text-[var(--ink)]">OWASP Anti-IDOR</div>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  Auth-service tests enforce anti-IDOR object ownership and anti-privilege-escalation rules on every protected route.
                </p>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-2">
                <CheckCircle2 size={18} className="text-emerald-700" />
                <div className="font-mono text-xs font-bold text-emerald-700">VERIFICATION SUITE</div>
                <div className="font-bold text-sm text-[var(--ink)]">64 Test Files</div>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  Includes the <code className="font-mono font-semibold text-[var(--ink)]">1 / 50</code> concurrent seat invariant, Saga compensation tests, and DLQ routing checks.
                </p>
              </div>
            </div>

            <ul className="space-y-2.5 text-sm md:text-base text-[var(--ink-muted)] leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-[var(--cobalt)] shrink-0 mt-1" />
                <span><strong className="text-[var(--ink)]">Schema-First Contracts:</strong> Authored OpenAPI 3.0.3 endpoints, Saga state transitions, PostgreSQL schemas, and concurrency tests before implementation.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-[var(--cobalt)] shrink-0 mt-1" />
                <span><strong className="text-[var(--ink)]">Deterministic Verification:</strong> Concurrency stress tests and Saga compensation paths are verified against real PostgreSQL and Redis rather than mocked invariants.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-[var(--cobalt)] shrink-0 mt-1" />
                <span><strong className="text-[var(--ink)]">AI as Disciplined Leverage:</strong> AI orchestration accelerated Go service scaffolding while architecture, locking, security rules, and contracts remained authored and verified deterministically.</span>
              </li>
            </ul>

            <div className="hatch-zone p-4 border border-[var(--rule-strong)] flex items-start gap-3">
              <CheckCircle2 size={18} className="text-emerald-700 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[var(--ink)] font-sans leading-relaxed">
                <strong>Factual Proof:</strong> Complete Go monorepo with Docker Compose topology, OpenAPI 3.0.3 contracts, and 64 test files published at{' '}
                <a
                  href="https://github.com/sonthien22501/ticket_booking_system"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--cobalt)] font-semibold hover:underline"
                >
                  github.com/sonthien22501/ticket_booking_system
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
            href="https://github.com/sonthien22501/ticket_booking_system"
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
