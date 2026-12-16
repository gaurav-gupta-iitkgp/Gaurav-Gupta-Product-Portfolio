import { ArrowDown, ArrowRight, ArrowUpRight, FileText, Linkedin, Play } from 'lucide-react';
import { MEDIA, PROFILE } from '../config/media';
import { hasOptionalUrl } from '../utils/mediaHelpers';
import type { AppRoute } from '../utils/navigation';
import { MediaFrame } from '../components/MediaFrame';
import type { VideoModalPayload } from '../components/VideoModal';

interface HomePageProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onOpenVideo: (video: VideoModalPayload) => void;
}

const PROOF_METRICS = [
  {
    kpi: '$20.55B Scale',
    context: (
      <>
        Unified cloud analytics product consolidating{' '}
        <strong className="font-semibold text-[#102026]">30+ workflows</strong> at Wells Fargo{' '}
        <em className="text-[#4A626B]">(Manager Spotlight Award)</em>
      </>
    ),
  },
  {
    kpi: '6 Global Markets',
    context: (
      <>
        Supported digital B2B marketplace operations across{' '}
        <strong className="font-semibold text-[#102026]">6,000+ retail outlets</strong> and{' '}
        <strong className="font-semibold text-[#102026]">18 teams</strong> at Accenture
      </>
    ),
  },
  {
    kpi: '100% Migrated',
    context: (
      <>
        Led a <strong className="font-semibold text-[#102026]">16-member India–US team</strong> to
        migrate legacy reporting workflows to cloud infrastructure
      </>
    ),
  },
  {
    kpi: 'Two 0 to 1 Products',
    context: (
      <>
        Shipped a voice-first AI assistant for managers and a Nashik city bus app in collaboration
        with MSRTC and NMC.
      </>
    ),
  },
] as const;

const PHILOSOPHY_PRINCIPLES = [
  {
    index: '01',
    title: "Products don't fail in code—they fail in the ecosystem around them.",
    body: "Solving a real user pain point is only half the job; if operational workflows, stakeholder incentives, or real-world infrastructure constraints aren't aligned, even well-built product sits on the shelf. I map the full system and validate adoption paths before committing engineering time.",
    proofLabel: 'How a city transit handover stalled a working beta in Nashik Bus Assistant',
    proofRoute: '/work/nashik-bus-assistant' as AppRoute,
  },
  {
    index: '02',
    title: 'Earn user trust with control before adding automation.',
    body: 'Smart features and AI should remove repetitive friction, never force users to gamble on a black box. Keeping humans in the loop—with clear source grounding, easy manual overrides, and simple fallbacks—is what turns a clever demo into a tool people rely on daily.',
    proofLabel: 'How I built grounded controls for sensitive manager notes in Jarvis',
    proofRoute: '/work/jarvis' as AppRoute,
  },
  {
    index: '03',
    title: 'Nail one recurring habit instead of chasing feature checklists.',
    body: 'Delivering one core workflow at a 9/10 beats shipping ten workflows at a 7/10. I start by cutting scope down to the sharpest daily pain point, pair every success metric with an explicit guardrail, and expand only after the core loop proves itself.',
    proofLabel: 'Why I cut 70% of v1 features to ship one daily loop in Jarvis',
    proofRoute: '/work/jarvis' as AppRoute,
  },
] as const;

export function HomePage({ onNavigate, onOpenVideo }: HomePageProps) {
  const showJarvisLiveLink = hasOptionalUrl(MEDIA.jarvis.livePrototypeUrl);

  const scrollToSelectedWork = () => {
    const el = document.getElementById('selected-work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* 3.2 Hero Section */}
      <section className="pt-14 pb-12 sm:pt-20 sm:pb-14 lg:pt-24 lg:pb-16">
        <div className="max-w-4xl">
          <p className="inline-flex items-center rounded-md bg-[#FBF0EA] px-2.5 py-1 font-mono text-[11px] font-medium leading-snug text-[#B45A32] sm:px-3 sm:text-xs">
            Based in Bengaluru
          </p>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-[#102026] sm:text-4xl lg:text-[2.875rem] lg:leading-[1.12]">
            Product Manager turning complex, real world problems into simple, reliable products —
            from <span className="whitespace-nowrap">0 to 1</span> builds to global enterprise
            scale.
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#4A626B] sm:text-lg sm:leading-relaxed">
            I&apos;m an IIT Kharagpur MBA and Computer Science engineer who takes messy user and
            business problems from discovery to shipped products. My experience spans enterprise
            platforms at Wells Fargo, global retail marketplaces at Accenture, and public transit
            and AI apps built from scratch.
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={scrollToSelectedWork}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F4C5C] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0B3B48] whitespace-nowrap cursor-pointer"
            >
              <span>View Products</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-lg border border-[#C6D3D8] bg-[#FFFFFF] px-4 py-3 text-sm font-semibold text-[#102026] shadow-[0_1px_2px_rgba(16,32,38,0.04)] transition-all duration-150 hover:border-[#0F4C5C] hover:bg-[#F3F8F9] hover:text-[#0F4C5C] whitespace-nowrap"
            >
              <FileText className="h-4 w-4 text-[#0F4C5C]" aria-hidden="true" />
              <span>Resume (PDF)</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#647D87] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F4C5C]"
                aria-hidden="true"
              />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-lg border border-[#C6D3D8] bg-[#FFFFFF] px-4 py-3 text-sm font-semibold text-[#102026] shadow-[0_1px_2px_rgba(16,32,38,0.04)] transition-all duration-150 hover:border-[#0F4C5C] hover:bg-[#F3F8F9] hover:text-[#0F4C5C] whitespace-nowrap"
            >
              <Linkedin className="h-4 w-4 text-[#0F4C5C]" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#647D87] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F4C5C]"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* 3.3 Credibility Proof Strip (4-Column Metric Grid) */}
        <div
          aria-label="Career impact highlights"
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.02fr)_minmax(0,0.9fr)_minmax(0,1.22fr)]"
        >
          {PROOF_METRICS.map((item) => (
            <div
              key={item.kpi}
              className="flex flex-col rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-5"
            >
              <p className="font-mono text-lg font-bold tracking-tight text-[#0F4C5C] tabular-nums whitespace-nowrap xl:text-[1.35rem]">
                {item.kpi}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#4A626B] sm:text-[13px]">
                {item.context}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Structural Divider */}
      <hr className="border-[#D6DFE2]" />

      {/* 3.4 Selected Work Grid */}
      <section id="selected-work" className="scroll-mt-24 py-16 lg:py-20">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold text-[#B45A32]">Selected Work</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102026] sm:text-3xl">
              Flagship 0 to 1 Shipped Products
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#4A626B]">
            Deep dives covering discovery, constraint-driven trade-offs, guardrails, and shipped
            working products.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Card A: Nashik Bus Assistant */}
          <article className="flex flex-col overflow-hidden rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] transition-colors duration-150 hover:border-[#0F4C5C]/50">
            <a
              href="/work/nashik-bus-assistant"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work/nashik-bus-assistant');
              }}
              aria-label="Read Nashik Bus Assistant Case Study"
              className="block border-b border-[#D6DFE2]"
            >
              <MediaFrame
                asset={MEDIA.nba.cardThumbnail}
                aspectClass="aspect-video"
                compactFooter
              />
            </a>

            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs font-medium text-[#B45A32]">
                <span>0 to 1 Mobile Apps</span>
                <span aria-hidden="true">·</span>
                <span>Public Mobility</span>
                <span aria-hidden="true">·</span>
                <span>Consumer + Ops</span>
              </div>

              <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-[#102026]">
                <a
                  href="/work/nashik-bus-assistant"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/work/nashik-bus-assistant');
                  }}
                  className="transition-colors hover:text-[#0F4C5C]"
                >
                  Making City Bus Travel Reliable for 70,000+ Daily Commuters | Nashik Bus
                  Assistant
                </a>
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#4A626B]">
                Amid ₹11.8 Cr+ annual transit losses, 110 buses for 1.7M residents, and zero GPS
                budget, Nashik commuters endured 30–90 minute daily waits. To help MSRTC and NMC
                improve city bus reliability, I led a 7-member team to build paired commuter and
                staff Android apps across 90 routes — deployed as a Google Play beta.
              </p>

              <div className="mt-auto flex flex-wrap items-center gap-4 pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('/work/nashik-bus-assistant')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F4C5C] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0B3B48] whitespace-nowrap cursor-pointer"
                >
                  <span>Product Deep Dive</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenVideo({
                      title: 'Nashik Bus Assistant',
                      embedUrl: MEDIA.nba.demoVideoEmbedUrl,
                      watchUrl: MEDIA.nba.demoVideoUrl,
                      aspect: '9:16',
                    })
                  }
                  className="group inline-flex items-center gap-2 rounded-lg border border-[#0F4C5C]/25 bg-[#F3F8F9] px-4 py-[9px] text-sm font-semibold text-[#0F4C5C] transition-all duration-150 hover:border-[#0F4C5C] hover:bg-[#E3F1F2] hover:text-[#0B3B48] whitespace-nowrap cursor-pointer"
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#0F4C5C]/12 text-[#0F4C5C] transition-colors duration-150 group-hover:bg-[#0F4C5C] group-hover:text-white">
                    <Play className="h-2.5 w-2.5 translate-x-[0.5px] fill-current" aria-hidden="true" />
                  </span>
                  <span>See It in Action</span>
                </button>
              </div>
            </div>
          </article>

          {/* Card B: Jarvis */}
          <article className="flex flex-col overflow-hidden rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] transition-colors duration-150 hover:border-[#0F4C5C]/50">
            <a
              href="/work/jarvis"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work/jarvis');
              }}
              aria-label="Read Jarvis Case Study"
              className="block border-b border-[#D6DFE2]"
            >
              <MediaFrame
                asset={MEDIA.jarvis.cardThumbnail}
                aspectClass="aspect-video"
                compactFooter
              />
            </a>

            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs font-medium text-[#B45A32]">
                <span>0 to 1 AI Product</span>
                <span aria-hidden="true">·</span>
                <span>Voice-First UX</span>
                <span aria-hidden="true">·</span>
                <span>Google Cloud Run</span>
              </div>

              <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-[#102026]">
                <a
                  href="/work/jarvis"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/work/jarvis');
                  }}
                  className="transition-colors hover:text-[#0F4C5C]"
                >
                  Voice-First AI Assistant for People Managers | Jarvis
                </a>
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#4A626B]">
                Managers leading 8–12 people spend 30–40% of their week on admin, often walking into
                1:1s unprepared and writing reviews from recent memory. I solo-built a voice-first
                AI app that turns quick spoken notes into organized, editable team timelines—shipping
                1 of 1,600 working prototypes out of 90,000+ Google for Startups learners.
              </p>

              <div className="mt-auto flex flex-wrap items-center gap-4 pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('/work/jarvis')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F4C5C] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0B3B48] whitespace-nowrap cursor-pointer"
                >
                  <span>Product Deep Dive</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenVideo({
                      title: 'Jarvis',
                      embedUrl: MEDIA.jarvis.demoVideoEmbedUrl,
                      watchUrl: MEDIA.jarvis.demoVideoUrl,
                      aspect: '16:9',
                    })
                  }
                  className="group inline-flex items-center gap-2 rounded-lg border border-[#0F4C5C]/25 bg-[#F3F8F9] px-4 py-[9px] text-sm font-semibold text-[#0F4C5C] transition-all duration-150 hover:border-[#0F4C5C] hover:bg-[#E3F1F2] hover:text-[#0B3B48] whitespace-nowrap cursor-pointer"
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#0F4C5C]/12 text-[#0F4C5C] transition-colors duration-150 group-hover:bg-[#0F4C5C] group-hover:text-white">
                    <Play className="h-2.5 w-2.5 translate-x-[0.5px] fill-current" aria-hidden="true" />
                  </span>
                  <span>See It in Action</span>
                </button>

                {showJarvisLiveLink && (
                  <a
                    href={MEDIA.jarvis.livePrototypeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#4A626B] transition-colors hover:text-[#0F4C5C] whitespace-nowrap"
                  >
                    <span>Try Live Prototype</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Structural Divider */}
      <hr className="border-[#D6DFE2]" />

      {/* 3.5 Product Philosophy */}
      <section id="philosophy" className="scroll-mt-24 py-16 lg:py-20">
        <div className="max-w-4xl">
          <p className="font-mono text-xs font-semibold text-[#B45A32]">Product Philosophy</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102026] sm:text-3xl">
            How I Build Products
          </h2>
          <p className="mt-3 text-sm italic text-[#4A626B] sm:text-[15px]">
            Three principles shaped by shipping products across enterprise platforms, public transit
            and AI prototypes.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PHILOSOPHY_PRINCIPLES.map((principle) => (
            <div
              key={principle.index}
              className="flex flex-col rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-6 sm:p-7"
            >
              <span className="font-mono text-xs font-semibold text-[#B45A32]">
                Principle {principle.index}
              </span>
              <h3 className="mt-3 text-lg font-bold leading-snug text-[#102026] lg:min-h-[4.85rem]">
                {principle.title}
              </h3>
              <p className="mt-3 pb-6 text-sm leading-relaxed text-[#4A626B]">{principle.body}</p>
              <div className="mt-auto border-t border-[#D6DFE2] pt-4">
                <a
                  href={principle.proofRoute}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(principle.proofRoute);
                  }}
                  className="group inline-flex items-start justify-between gap-2 w-full text-xs font-semibold leading-relaxed text-[#0F4C5C] transition-colors hover:text-[#0B3B48]"
                >
                  <span>{principle.proofLabel}</span>
                  <ArrowRight
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
