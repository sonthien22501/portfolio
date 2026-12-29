import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Code2, CheckCircle2, ShieldCheck, Cpu, Layers } from 'lucide-react';

export default function MlxLoraRerankerCaseStudy() {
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
            PROJECT 5 // APPLIED ML SYSTEMS &amp; GUARDRAILS
          </span>
        </div>

        {/* HEADER */}
        <header className="p-6 md:p-8 border-b-2 border-[var(--ink)] bg-[var(--paper)] space-y-4">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-2 min-w-0">
              <div className="font-mono text-xs font-bold text-[var(--vermilion)] tracking-wider">
                APPLIED ML SYSTEMS // 4-BIT MLX LORA &amp; NLI GUARDRAILS
              </div>
              <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-[var(--ink)] leading-tight">
                Academic MLX LoRA &amp; DeBERTa-v3 Neural Reranker
              </h1>
              <div className="font-sans text-sm md:text-base text-[var(--cobalt)] font-semibold">
                Offline Fine-Tuning &amp; Reranking Pipeline · Deterministic Citation Locking · Memory-Safe Two-Stage Execution
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href="https://github.com/sonthien22501/academic-mlx-lora-reranker"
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
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">Python</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">Apple MLX (4-bit LoRA &amp; RFT)</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">Mistral-Nemo-4bit</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">PyTorch MPS</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">DeBERTa-v3 NLI</span>
            <span className="px-3 py-1 bg-white border border-[var(--rule-strong)] text-[var(--ink)]">Sentence-Transformers</span>
            <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-300 font-semibold font-mono">91 Offline Unit Tests</span>
          </div>
        </header>

        {/* TELEMETRY METRIC GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-3 border-b-2 border-[var(--ink)] bg-[var(--paper-elevated)] font-sans">
          <div className="p-4 sm:p-6 border-b sm:border-b-0 sm:border-r border-[var(--ink)] space-y-1">
            <div className="font-mono text-xs font-bold text-[var(--cobalt)] tracking-wider">
              CITATION INTEGRITY
            </div>
            <div className="font-mono text-3xl sm:text-4xl font-black text-[var(--cobalt)] tabular-nums">
              100%
            </div>
            <div className="text-xs text-[var(--ink-muted)] leading-relaxed pt-1">
              Citations, signed metrics, and technical standards preserved through KeywordLocker multiset bijection.
            </div>
          </div>

          <div className="p-4 sm:p-6 border-b sm:border-b-0 sm:border-r border-[var(--ink)] space-y-1">
            <div className="font-mono text-xs font-bold text-[var(--ink)] tracking-wider">
              ADAPTATION CONFIG
            </div>
            <div className="font-mono text-3xl sm:text-4xl font-black text-[var(--ink)] tabular-nums">
              RANK 16
            </div>
            <div className="text-xs text-[var(--ink-muted)] leading-relaxed pt-1">
              4-bit masked-prompt MLX LoRA over 1200 iterations plus Round-2 Rejection-Sampled Fine-Tuning.
            </div>
          </div>

          <div className="p-4 sm:p-6 space-y-1">
            <div className="font-mono text-xs font-bold text-emerald-700 tracking-wider">
              OFFLINE VERIFICATION
            </div>
            <div className="font-mono text-3xl sm:text-4xl font-black text-emerald-700 tabular-nums">
              91 TESTS
            </div>
            <div className="text-xs text-[var(--ink-muted)] leading-relaxed pt-1">
              Deterministic offline unit tests covering locking, retry cascade, and guardrail logic.
            </div>
          </div>
        </div>

        {/* MAIN BODY SECTIONS */}
        <div className="p-6 md:p-10 space-y-12 bg-[var(--paper)]">

          {/* SECTION 1: THE PROBLEM */}
          <section className="space-y-4 font-sans">
            <div className="border-b border-[var(--rule-strong)] pb-2 flex justify-between items-baseline gap-4">
              <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                1. Engineering Problem &amp; Memory Boundary
              </h2>
              <span className="font-mono text-xs font-semibold text-[var(--cobalt)] shrink-0">[SPEC 1.0]</span>
            </div>
            <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
              Applying an LLM to rewrite or normalize academic search results risks corrupting the very evidence that makes the ranking useful: citations, signed metrics such as <code className="font-mono font-bold text-[var(--ink)] bg-white px-1.5 py-0.5 border border-[var(--rule-strong)]">+20.2%</code>, and named technical standards. Simultaneously, co-loading a generator model with neural evaluators exceeds unified Apple-Silicon memory budgets.
            </p>
            <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
              The pipeline therefore treats fidelity and memory as first-class architectural constraints: deterministic placeholders protect non-negotiable tokens, and the generator and evaluator are separated into sequential stages with explicit cache eviction between them.
            </p>
          </section>

          {/* SECTION 2: DETERMINISTIC MULTISET LOCKING */}
          <section className="space-y-6 font-sans">
            <div className="border-b border-[var(--rule-strong)] pb-2 flex justify-between items-baseline gap-4">
              <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                2. Deterministic Multiset Locking (KeywordLocker)
              </h2>
              <span className="font-mono text-xs font-semibold text-[var(--cobalt)] shrink-0">[SPEC 2.0]</span>
            </div>

            <p className="text-sm md:text-base text-[var(--ink-muted)] leading-relaxed max-w-prose text-pretty">
              Before generation, <code className="font-mono font-bold text-[var(--ink)] bg-white px-1.5 py-0.5 border border-[var(--rule-strong)]">KeywordLocker</code> replaces protected tokens with unique <code className="font-mono font-bold text-[var(--ink)] bg-white px-1.5 py-0.5 border border-[var(--rule-strong)]">__LOCK_k__</code> placeholders in a deterministic multiset bijection. The generator only sees opaque placeholders; restoration maps every placeholder back to its exact original token so citations, numeric metrics, and standards survive intact.
            </p>

            <div className="p-4 bg-[var(--ink)] text-[var(--paper)] font-mono text-xs sm:text-sm overflow-x-auto border border-[var(--ink)]">
              <code>
                {`# Deterministic placeholder bijection (multiset-safe)
"+20.2% accuracy on ISO/IEC/IEEE 29148 [12]"
  -> "__LOCK_0__ accuracy on __LOCK_1__ __LOCK_2__"
  -> restore exact multiset tokens after generation`}
              </code>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-white border border-[var(--cobalt)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">2-TIER ADAPTIVE TEMPERATURE CASCADE</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  Generation starts at <code className="font-mono font-semibold text-[var(--ink)]">0.30</code>; if any placeholder is missing or duplicated in the output, the retry tier drops to <code className="font-mono font-semibold text-[var(--ink)]">0.18</code> before accepting a result.
                </div>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--ink)]">FIDELITY INVARIANT</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  100% of protected citations, signed metrics, and standards are restored exactly; no model rewrite can silently mutate evidence.
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: 2-STAGE PIPELINE */}
          <section className="space-y-6 font-sans">
            <div className="border-b border-[var(--rule-strong)] pb-2 flex justify-between items-baseline gap-4">
              <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                3. 2-Stage Memory-Safe MLX → PyTorch MPS Pipeline
              </h2>
              <span className="font-mono text-xs font-semibold text-[var(--cobalt)] shrink-0">[SPEC 3.0]</span>
            </div>

            <div className="border border-[var(--ink)] bg-white p-4 md:p-6 overflow-x-auto">
              <svg
                viewBox="0 0 760 220"
                className="w-full min-w-[620px] h-auto text-[var(--ink)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="MLX LoRA and NLI reranker pipeline: KeywordLocker, 4-bit MLX LoRA generation, cache clear unload, DeBERTa-v3 NLI and MPNet reranking"
              >
                <rect width="760" height="220" fill="#FAF8F3" stroke="var(--rule-strong)" strokeWidth="1" />

                <g transform="translate(16, 76)">
                  <rect width="145" height="68" fill="white" stroke="var(--ink)" strokeWidth="1.5" />
                  <text x="72" y="24" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--ink)">KeywordLocker</text>
                  <text x="72" y="41" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--cobalt)">__LOCK_k__ multiset</text>
                  <text x="72" y="56" textAnchor="middle" fontSize="9" fontFamily="var(--font-public-sans)" fill="var(--ink-muted)">Temp 0.30 → 0.18 retry</text>
                </g>

                <g transform="translate(190, 76)">
                  <rect width="150" height="68" fill="white" stroke="var(--cobalt)" strokeWidth="2" />
                  <text x="75" y="24" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--cobalt)">STAGE 1 · MLX</text>
                  <text x="75" y="41" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--ink)">4-bit LoRA · rank 16</text>
                  <text x="75" y="55" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--ink)">iters 1200 + RFT</text>
                </g>

                <g transform="translate(368, 76)">
                  <rect width="118" height="68" fill="var(--ink)" stroke="var(--ink)" strokeWidth="1.5" />
                  <text x="59" y="24" textAnchor="middle" fontSize="10" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="white">mx.clear_cache()</text>
                  <text x="59" y="41" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="#cbd5e1">UNLOAD GENERATOR</text>
                  <text x="59" y="56" textAnchor="middle" fontSize="8" fontFamily="var(--font-public-sans)" fill="#cbd5e1">Free unified memory</text>
                </g>

                <g transform="translate(514, 76)">
                  <rect width="230" height="68" fill="white" stroke="var(--cobalt)" strokeWidth="2" />
                  <text x="115" y="24" textAnchor="middle" fontSize="11" fontFamily="var(--font-fira-code)" fontWeight="bold" fill="var(--cobalt)">STAGE 2 · PYTORCH MPS</text>
                  <text x="115" y="41" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--ink)">DeBERTa-v3 NLI entailment / contradiction</text>
                  <text x="115" y="56" textAnchor="middle" fontSize="9" fontFamily="var(--font-fira-code)" fill="var(--ink)">MPNet cosine semantic guardrail rerank</text>
                </g>

                <path d="M 161 110 L 190 110" stroke="var(--rule-strong)" strokeWidth="1.5" />
                <path d="M 340 110 L 368 110" stroke="var(--rule-strong)" strokeWidth="1.5" />
                <path d="M 486 110 L 514 110" stroke="var(--rule-strong)" strokeWidth="1.5" />
              </svg>
              <div className="font-mono text-xs text-[var(--ink-muted)] mt-3 text-center">
                FIG 1.0 // TWO-STAGE MEMORY-SAFE GENERATION → EVALUATION PIPELINE
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-white border border-[var(--cobalt)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">STAGE 1 — 4-BIT MLX GENERATION</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  4-bit masked-prompt MLX LoRA (<code className="font-mono font-semibold text-[var(--ink)]">rank=16</code>, <code className="font-mono font-semibold text-[var(--ink)]">iters=1200</code>) and Round-2 Rejection-Sampled Fine-Tuning (RFT) over <code className="font-mono font-semibold text-[var(--ink)]">Mistral-Nemo-4bit</code>. After batch generation, <code className="font-mono font-semibold text-[var(--ink)]">mx.clear_cache()</code> explicitly unloads the generator.
                </div>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-1.5">
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">STAGE 2 — PYTORCH MPS EVALUATION</div>
                <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  DeBERTa-v3 NLI scores entailment and contradiction against source context, while MPNet semantic cosine guardrails rerank candidates on PyTorch MPS once unified memory has been released.
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: VERIFICATION PROOF */}
          <section className="space-y-6 font-sans">
            <div className="border-b border-[var(--rule-strong)] pb-2 flex justify-between items-baseline gap-4">
              <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                4. Verification Proof
              </h2>
              <span className="font-mono text-xs font-semibold text-[var(--cobalt)] shrink-0">[SPEC 4.0]</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-white border border-[var(--ink)] space-y-2">
                <ShieldCheck size={18} className="text-[var(--cobalt)]" />
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">LOCKING TESTS</div>
                <div className="font-bold text-sm text-[var(--ink)]">Multiset Bijection</div>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  Verifies exact restoration of duplicated tokens, signed numbers, and citation markers.
                </p>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-2">
                <Cpu size={18} className="text-[var(--cobalt)]" />
                <div className="font-mono text-xs font-bold text-[var(--cobalt)]">PIPELINE TESTS</div>
                <div className="font-bold text-sm text-[var(--ink)]">Retry Cascade &amp; Stages</div>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  Covers temperature fallback from 0.30 to 0.18 and stage-boundary memory cleanup.
                </p>
              </div>
              <div className="p-4 bg-white border border-[var(--ink)] space-y-2">
                <Layers size={18} className="text-emerald-700" />
                <div className="font-mono text-xs font-bold text-emerald-700">SUITE TOTALS</div>
                <div className="font-bold text-sm text-[var(--ink)]">91 Offline Unit Tests</div>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  Offline deterministic tests validate locking, guardrails, and reranking logic without network access.
                </p>
              </div>
            </div>

            <div className="hatch-zone p-4 border border-[var(--rule-strong)] flex items-start gap-3">
              <CheckCircle2 size={18} className="text-emerald-700 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[var(--ink)] font-sans leading-relaxed">
                <strong>Factual Proof:</strong> Complete offline pipeline source published at{' '}
                <a
                  href="https://github.com/sonthien22501/academic-mlx-lora-reranker"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--cobalt)] font-semibold hover:underline"
                >
                  github.com/sonthien22501/academic-mlx-lora-reranker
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
            href="https://github.com/sonthien22501/academic-mlx-lora-reranker"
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
