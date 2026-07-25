"use client";

import { useEffect, useRef, useState } from "react";

// ── Replace these two before deploying ──────────────────────────────
const CALENDLY_URL = "#"; // ← YOUR_CALENDLY_LINK
const VIDEO_EMBED_URL = ""; // ← YOUR_LOOM_OR_YOUTUBE_URL (leave "" for placeholder)
// ────────────────────────────────────────────────────────────────────

const heroStats = [
  { value: "29+", label: "accounts managed" },
  { value: "$500K+", label: "monthly spend" },
  { value: "6+", label: "verticals" },
  { value: "<$30", label: "avg CPL target" },
];

const caseStudies = [
  {
    tab: "Concrete Coatings",
    headline: "Killed a $93 CPL video and found a $27 static hiding underneath.",
    problem:
      "Account bleeding money. A video ad was eating 60% of budget at $93/lead while a winning static image sat starved at $27/lead. Nobody noticed because the dashboard averages hid it.",
    did: "Paused the video. Shifted full budget to the static winner. Launched three new angles testing financing hooks and local job-site proof. Set up a CPL watchdog alert so this kind of waste gets caught within hours, not weeks.",
    metricLabel: "Cost per lead",
    before: "$93",
    beforeBar: 100,
    after: "$27",
    afterBar: 29,
    resultBig: "$27 CPL",
    resultSmall: "62% reduction in 14 days",
    tags: ["Creative Testing", "Budget Reallocation", "CPL Monitoring"],
  },
  {
    tab: "ADU Construction",
    headline: "Spanish creative outperformed English by 40%. So we doubled down.",
    problem:
      "English-only campaigns in a bilingual market. CPL stuck above $32. Missing an entire qualified audience segment that competitors weren't reaching either.",
    did: "Built Spanish-language ad creative and landing pages from scratch. Tested bilingual funnels side by side. Scaled the winning Spanish ads across two states while keeping English as secondary coverage.",
    metricLabel: "Cost per lead",
    before: "$32+",
    beforeBar: 100,
    after: "$20",
    afterBar: 62,
    resultBig: "$20 CPL",
    resultSmall: "Across bilingual funnels at scale",
    tags: ["Bilingual Strategy", "Market Expansion", "Funnel Architecture"],
  },
  {
    tab: "Garden Rooms (UK)",
    headline: "Sub-£10 qualified leads on an £1,800/mo budget. Every pound working.",
    problem:
      "New market entry with no proven creative. Monthly budget was tight enough that a single bad week of testing could burn the whole month's allocation with nothing to show for it.",
    did: "Built two parallel funnels — an automated quote calculator and a typeform qualifier. Used real named case studies in every ad instead of stock imagery. Tracked every angle tested so nothing repeated and no budget went to concepts already proven to fail.",
    metricLabel: "Monthly budget",
    before: "£1,800/mo",
    beforeBar: null,
    after: "£8",
    afterBar: null,
    resultBig: "£8 CPL",
    resultSmall: "Qualified leads, not just form fills",
    tags: ["Funnel Design", "Case Study Creative", "Budget Efficiency"],
  },
  {
    tab: "Multi-Location",
    headline: "3× lead volume by making each city's ads actually feel local.",
    problem:
      "Same generic ads running across three locations. No local relevance. Prospects scrolled past because nothing felt like it was for them or their area specifically.",
    did: "Built location-specific angle banks — military community hooks for base towns, storm and moisture education for humid markets, first responder trust messaging for suburban areas. Each location got its own creative strategy instead of recycled national copy.",
    metricLabel: "Lead volume",
    before: "1×",
    beforeBar: 33,
    after: "3×",
    afterBar: 100,
    resultBig: "3× leads",
    resultSmall: "With location-specific creative",
    tags: ["Local Targeting", "Angle Diversification", "Multi-Location Strategy"],
  },
];

const services = [
  {
    title: "Meta Ads Management",
    body: 'Full-funnel campaign architecture, daily optimization, and structured creative testing. I\'m in the account every day, not checking a dashboard once a week and calling it "managed."',
  },
  {
    title: "Creative Strategy & Production",
    body: "I identify which angles to test, produce the ad concepts, and kill creative fatigue before it spikes your CPL. Every hook and visual direction is backed by what the data says works in your specific vertical — not recycled templates.",
  },
  {
    title: "Landing Page Funnels",
    body: "Custom lead funnels with ZIP code qualifiers, multi-step forms, and full Meta Pixel + Conversions API tracking. Built to convert home service prospects, not just collect emails that go nowhere.",
  },
  {
    title: "CPL Diagnostics & Recovery",
    body: "Cost per lead spiking? I diagnose whether it's creative fatigue, audience saturation, landing page bleed, or budget misallocation. Then I fix it — usually within a week, not a quarter.",
  },
];

const process = [
  {
    title: "Audit",
    body: "I tear your account apart — creative performance, audience overlap, funnel leaks, tracking integrity. Everything that's costing you money gets surfaced before I spend a dollar of your budget.",
  },
  {
    title: "Build",
    body: "Campaign structure, creative testing framework, landing page funnel, and tracking stack. All purpose-built for your vertical and your market before anything goes live.",
  },
  {
    title: "Test",
    body: "Structured creative tests with hard kill criteria. Winners get budget. Losers get cut. No emotional attachment to any ad, no matter how clever it seemed on paper.",
  },
  {
    title: "Compound",
    body: "Daily monitoring. Weekly reporting you'll actually read. Automated CPL alerts that catch problems at $50 wasted, not $500.",
  },
];

const verticals = [
  "Concrete Coatings",
  "Garage Floor Coatings",
  "ADU Construction",
  "Garden Rooms",
  "Bathroom Remodeling",
  "Floor Coatings",
  "Epoxy Flooring",
  "Home Services",
];

function CtaButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-block cursor-pointer rounded-md bg-accent px-6 py-3.5 font-sans text-[15px] font-semibold text-[#0C1016] transition-all duration-200 ease-out hover:-translate-y-px hover:bg-accent-hover ${className}`}
    >
      {children}
    </a>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-accent">
      {children}
    </p>
  );
}

function Scoreboard({ study }: { study: (typeof caseStudies)[number] }) {
  const hasBars = study.beforeBar !== null && study.afterBar !== null;
  return (
    <div className="grid items-center gap-8 rounded-lg border border-line bg-surface px-6 py-6 md:grid-cols-[1fr_auto] md:px-8">
      <div>
        <p className="mb-4 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-dim">
          {study.metricLabel}
        </p>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="w-14 shrink-0 font-sans text-[11px] uppercase tracking-[0.06em] text-dim">
              Before
            </span>
            {hasBars && (
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-problem/70"
                  style={{ width: `${study.beforeBar}%` }}
                />
              </div>
            )}
            <span className="shrink-0 font-display text-xl font-semibold text-dim md:text-2xl">
              {study.before}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="w-14 shrink-0 font-sans text-[11px] uppercase tracking-[0.06em] text-success">
              After
            </span>
            {hasBars && (
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-success"
                  style={{ width: `${study.afterBar}%` }}
                />
              </div>
            )}
            <span className="shrink-0 font-display text-xl font-semibold text-success md:text-2xl">
              {study.after}
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-line pt-6 text-left md:border-l md:border-t-0 md:pl-8 md:pt-0 md:text-right">
        <p className="font-display text-4xl font-bold text-success md:text-5xl">
          {study.resultBig}
        </p>
        <p className="mt-2 font-sans text-sm text-success/80">
          {study.resultSmall}
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const study = caseStudies[activeTab];

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      {/* ── Nav ── */}
      <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <span className="font-display text-lg font-semibold text-heading">
            Muddi
          </span>
          <a
            href={CALENDLY_URL}
            className="cursor-pointer rounded-md bg-accent px-4 py-2 font-sans text-sm font-semibold text-[#0C1016] transition-all duration-200 ease-out hover:-translate-y-px hover:bg-accent-hover"
          >
            Book a Free Audit Call
          </a>
        </div>
      </header>

      <main id="main">
        {/* ── Section 1: Hero ── */}
        <section ref={heroRef} className="relative overflow-hidden border-b border-line">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[720px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(167,139,250,0.1),transparent_65%)]"
          />
          <div className="relative mx-auto max-w-5xl px-5 pb-16 pt-16 md:pt-24">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-accent">
              Meta Ads · Home Services
            </p>
            <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.1] text-heading md:text-6xl">
              Your ads should be{" "}
              <span className="text-success">printing leads</span>, not{" "}
              <span className="text-accent">burning cash</span>.
            </h1>

            <div className="mt-6 flex max-w-2xl items-start gap-4">
              <img
                src="/headshot.svg"
                alt="Muddi, Meta Ads specialist for home service companies"
                width={56}
                height={56}
                className="mt-1 h-14 w-14 shrink-0 rounded-full border border-line object-cover"
              />
              <p className="text-lg leading-relaxed">
                I manage Meta Ads for concrete coatings, ADU builders,
                remodelers, and home service companies.{" "}
                <span className="font-semibold text-heading">29+ accounts.</span>{" "}
                One focus: cost per lead goes{" "}
                <span className="font-semibold text-success">down</span>, lead
                quality goes{" "}
                <span className="font-semibold text-success">up</span>.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <CtaButton
                href={CALENDLY_URL}
                className="w-full text-center sm:w-auto md:px-8 md:py-4 md:text-base"
              >
                Book a Free Audit Call →
              </CtaButton>
              <a
                href="#results"
                className="cursor-pointer text-[15px] text-body underline decoration-dim underline-offset-4 transition-colors duration-200 hover:text-heading"
              >
                See what I&apos;ve done for companies like yours ↓
              </a>
            </div>
            <p className="mt-4 font-sans text-[13px] text-dim">
              30 minutes
              <span className="mx-2">·</span>No pitch deck
              <span className="mx-2">·</span>No pressure
            </p>

            {/* Video + proof stats */}
            <div className="mt-14 overflow-hidden rounded-lg border border-line bg-surface transition-colors duration-200 hover:border-[#2A3242]">
              <div className="relative aspect-video w-full">
                {VIDEO_EMBED_URL ? (
                  <iframe
                    src={VIDEO_EMBED_URL}
                    title="Watch: What I check in the first 5 minutes of auditing your ad account"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center">
                    <span
                      aria-hidden="true"
                      className="flex h-16 w-16 items-center justify-center rounded-full border border-line bg-bg"
                    >
                      <svg
                        width="20"
                        height="24"
                        viewBox="0 0 20 24"
                        fill="none"
                        className="ml-1"
                      >
                        <path d="M0 0L20 12L0 24V0Z" fill="#A78BFA" />
                      </svg>
                    </span>
                    <p className="max-w-md font-sans text-[15px] text-dim">
                      Watch: What I check in the first 5 minutes of auditing
                      your ad account
                    </p>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 border-t border-line md:grid-cols-4">
                {heroStats.map((s, i) => (
                  <div
                    key={s.label}
                    className={`px-5 py-5 text-center ${
                      i > 0 ? "border-l border-line" : ""
                    } ${i === 2 ? "max-md:border-l-0" : ""} ${
                      i >= 2 ? "max-md:border-t max-md:border-line" : ""
                    }`}
                  >
                    <p className="font-display text-2xl font-bold text-heading md:text-3xl">
                      {s.value}
                    </p>
                    <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.08em] text-dim">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 flex justify-center" aria-hidden="true">
              <svg
                width="20"
                height="12"
                viewBox="0 0 20 12"
                fill="none"
                className="scroll-hint"
              >
                <path
                  d="M2 2L10 10L18 2"
                  stroke="#5A6070"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </section>

        {/* ── Section 2: Case studies ── */}
        <section id="results" className="border-b border-line">
          <div className="mx-auto max-w-5xl px-5 py-20 md:py-28">
            <Eyebrow>Results</Eyebrow>
            <h2 className="max-w-3xl font-display text-3xl font-semibold leading-tight text-heading md:text-4xl">
              Here&apos;s what happens when someone who actually knows Meta Ads
              touches your account.
            </h2>

            <div
              role="tablist"
              aria-label="Case studies"
              className="mt-10 flex flex-wrap gap-2 border-b border-line"
            >
              {caseStudies.map((cs, i) => (
                <button
                  key={cs.tab}
                  role="tab"
                  id={`tab-${i}`}
                  aria-selected={activeTab === i}
                  aria-controls={`panel-${i}`}
                  onClick={() => setActiveTab(i)}
                  className={`cursor-pointer border-b-2 px-4 py-3 font-sans text-sm font-medium transition-colors duration-200 ${
                    activeTab === i
                      ? "border-accent text-heading"
                      : "border-transparent text-dim hover:text-body"
                  }`}
                >
                  {cs.tab}
                </button>
              ))}
            </div>

            <div
              key={activeTab}
              role="tabpanel"
              id={`panel-${activeTab}`}
              aria-labelledby={`tab-${activeTab}`}
              className="panel-in pt-10"
            >
              <blockquote className="border-l-2 border-accent pl-5 font-display text-xl font-medium leading-snug text-heading md:text-2xl">
                {study.headline}
              </blockquote>

              <div className="mt-8">
                <Scoreboard study={study} />
              </div>

              <div className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
                <div className="bg-surface p-6 md:p-8">
                  <p className="mb-3 font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-problem">
                    The Problem
                  </p>
                  <p className="text-[15px] leading-relaxed">{study.problem}</p>
                </div>
                <div className="bg-surface p-6 md:p-8">
                  <p className="mb-3 font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-action">
                    What I Did
                  </p>
                  <p className="text-[15px] leading-relaxed">{study.did}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-x-2 gap-y-1 font-sans text-[12px] uppercase tracking-[0.06em] text-dim">
                {study.tags.map((tag, i) => (
                  <span key={tag}>
                    {tag}
                    {i < study.tags.length - 1 && (
                      <span className="ml-2">·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Section 3: Services ── */}
        <section className="border-b border-line">
          <div className="mx-auto max-w-5xl px-5 py-20 md:py-28">
            <h2 className="font-display text-3xl font-semibold leading-tight text-heading md:text-4xl">
              What I actually do inside your ad account.
            </h2>
            <ul className="mt-12">
              {services.map((s, i) => (
                <li
                  key={s.title}
                  className="border-t border-line py-8 transition-[padding] duration-200 ease-out last:border-b hover:pl-2"
                >
                  <div className="grid gap-2 md:grid-cols-[80px_1fr] md:gap-6">
                    <span
                      aria-hidden="true"
                      className="font-display text-sm font-medium text-dim"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-heading">
                        {s.title}
                      </h3>
                      <p className="mt-3 max-w-3xl text-[15px] leading-relaxed">
                        {s.body}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Section 4: Process ── */}
        <section className="border-b border-line">
          <div className="mx-auto max-w-5xl px-5 py-20 md:py-28">
            <h2 className="font-display text-3xl font-semibold leading-tight text-heading md:text-4xl">
              How I work. No mystery.
            </h2>
            <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
              {process.map((p, i) => (
                <div
                  key={p.title}
                  className="bg-bg p-6 transition-colors duration-200 hover:bg-surface md:p-8"
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      aria-hidden="true"
                      className="font-display text-sm font-medium text-dim"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-heading">
                      {p.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Verticals bar ── */}
        <section className="border-b border-line bg-surface">
          <div className="mx-auto max-w-5xl px-5 py-6">
            <p className="text-center font-sans text-[13px] tracking-wide text-dim">
              {verticals.map((v, i) => (
                <span key={v}>
                  {v}
                  {i < verticals.length - 1 && (
                    <span className="mx-2 md:mx-3">·</span>
                  )}
                </span>
              ))}
            </p>
          </div>
        </section>

        {/* ── Section 5: About ── */}
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-5xl items-start gap-10 px-5 py-20 md:grid-cols-[1fr_320px] md:gap-16 md:py-28">
            <div>
              <h2 className="font-display text-3xl font-semibold leading-tight text-heading md:text-4xl">
                I&apos;m Muddi.
              </h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed">
                <p>
                  I run a Meta Ads practice focused entirely on home service
                  companies — the kind of businesses where a lead isn&apos;t a
                  newsletter signup, it&apos;s a $5,000-$50,000 job.
                </p>
                <p>
                  I&apos;ve managed 29+ ad accounts across concrete coatings,
                  ADU construction, remodeling, garden rooms, and more.
                  I&apos;ve built bilingual funnels that outperformed
                  English-only campaigns by 40%. I&apos;ve caught budget leaks
                  that saved clients thousands in wasted spend within days.
                </p>
                <p>
                  I&apos;m not an agency with a sales team and a roster of
                  junior media buyers. When you hire me, I&apos;m the one in
                  your ad account. Every day.
                </p>
              </div>
            </div>
            <img
              src="/headshot.svg"
              alt="Muddi"
              width={320}
              height={380}
              className="w-full max-w-[320px] rounded-lg border border-line object-cover transition-colors duration-200 hover:border-[#2A3242]"
            />
          </div>
        </section>

        {/* ── Section 6: Final CTA ── */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_bottom,rgba(167,139,250,0.09),transparent_65%)]"
          />
          <div className="relative mx-auto max-w-3xl px-5 py-24 text-center md:py-32">
            <h2 className="font-display text-4xl font-bold leading-tight text-heading md:text-5xl">
              Stop guessing. Let&apos;s{" "}
              <span className="text-accent">fix your ads</span>.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed">
              Book a 30-minute audit call. I&apos;ll look at your account, tell
              you exactly what I&apos;d change, what I&apos;d test first, and
              whether we&apos;re a fit. You&apos;ll leave the call with a clear
              picture of what&apos;s wrong and what to do about it — whether
              you hire me or not.
            </p>
            <div className="mt-10">
              <CtaButton
                href={CALENDLY_URL}
                className="w-full text-center sm:w-auto md:px-10 md:py-4 md:text-base"
              >
                Book Your Free Audit Call →
              </CtaButton>
            </div>
            <p className="mt-5 font-sans text-sm text-dim">
              No pitch deck. No pressure. Just a straight answer about your
              ads.
            </p>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-line pb-24 md:pb-20">
        <div className="mx-auto max-w-5xl px-5 py-8 text-center font-sans text-sm text-dim">
          © 2026 Muddi · Meta Ads for Home Services
        </div>
      </footer>

      {/* ── Sticky bottom bar ── */}
      <div
        aria-hidden={!showStickyBar}
        className={`fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface/95 backdrop-blur transition-transform duration-200 ease-out ${
          showStickyBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3">
          <p className="hidden font-sans text-[15px] text-body sm:block">
            Ready to stop wasting ad spend?
          </p>
          <a
            href={CALENDLY_URL}
            tabIndex={showStickyBar ? 0 : -1}
            className="w-full cursor-pointer rounded-md bg-accent px-5 py-2.5 text-center font-sans text-sm font-semibold text-[#0C1016] transition-all duration-200 ease-out hover:-translate-y-px hover:bg-accent-hover sm:w-auto"
          >
            Book a Free Audit Call
          </a>
        </div>
      </div>
    </>
  );
}
