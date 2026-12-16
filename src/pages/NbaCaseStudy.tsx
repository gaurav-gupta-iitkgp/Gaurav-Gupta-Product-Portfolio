import { ArrowUpRight, Play } from 'lucide-react';
import { EXTERNAL_REFERENCES, MEDIA, type MediaAsset } from '../config/media';
import { hasOptionalUrl } from '../utils/mediaHelpers';
import type { AppRoute } from '../utils/navigation';
import { CaseStudyLayout, type MetadataBarItem } from '../components/CaseStudyLayout';
import { MediaFrame } from '../components/MediaFrame';

interface NbaCaseStudyProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onInspectMedia: (asset: MediaAsset, resolvedSrc: string | null) => void;
}

export function NbaCaseStudy({ onNavigate, onInspectMedia }: NbaCaseStudyProps) {
  const scrollToDemo = () => {
    const el = document.getElementById('nba-demo-player');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const metadataItems: MetadataBarItem[] = [
    {
      label: 'Role & Scope',
      content:
        'Product Lead & Scrum Master (0-to-1 build) — user discovery, product specs, 90-route data design, UI prototypes, cloud sync, agency coordination',
    },
    {
      label: 'Team & Timeline',
      content: '7-member cross-functional team · May 2018 – May 2019',
    },
    {
      label: 'Status',
      content:
        'Pilot beta deployed on Google Play Store; city-wide rollout paused during Nashik’s transit governance transition',
    },
    {
      label: 'Primary Links',
      content: (
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={scrollToDemo}
            className="inline-flex items-center gap-1 font-semibold text-[#0F4C5C] animate-[walkthrough-blink_1.4s_ease-in-out_infinite] hover:[animation-play-state:paused] hover:text-[#B45A32] text-left lg:whitespace-nowrap cursor-pointer"
          >
            <Play className="h-3 w-3 fill-current shrink-0" aria-hidden="true" />
            <span>1-Min Product Walkthrough</span>
            <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
          </button>
          {hasOptionalUrl(MEDIA.nba.projectPageUrl) && (
            <a
              href={MEDIA.nba.projectPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#4A626B] hover:text-[#0F4C5C]"
            >
              <span>Project Page</span>
              <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
      ),
    },
  ];

  return (
    <CaseStudyLayout
      route="/work/nashik-bus-assistant"
      eyebrow="0 to 1 Mobile Apps · Public Mobility · Consumer + Ops"
      title="Nashik Bus Assistant (NBA)"
      subtitle="Making City Bus Travel Reliable for 70,000+ Daily Commuters Without GPS Hardware"
      blufSummary={
        <p>
          Led a 7-member team to design and deploy a Google Play pilot beta of a connected Android
          transit system covering 90 Nashik city bus routes. Built to work without GPS hardware, it
          paired a commuter schedule app with a staff operations tool—demonstrating how low-cost
          software can improve daily travel predictability within real-world public infrastructure
          constraints.
        </p>
      }
      oneSentencePitch={
        <p>
          My hypothesis was that reliable, easy-to-access arrival estimates would reduce daily
          travel uncertainty for Nashik bus commuters; I built paired commuter and staff Android
          apps (<code className="font-mono not-italic text-xs text-[#0F4C5C]">NBA</code> and{' '}
          <code className="font-mono not-italic text-xs text-[#0F4C5C]">NBA Manage</code>) that
          delivered route timings without GPS hardware; it worked technically because digitized data
          for 90 routes and offline cloud sync gave riders instant schedule visibility; and my
          guardrail was capping daily staff edits with 7-day activity logs and defaulting to static
          schedules whenever live updates were unavailable.
        </p>
      }
      metadataItems={metadataItems}
      onNavigate={onNavigate}
    >
      {/* Scene 1: The Stakes & User Problem */}
      <section id="stakes" className="scroll-mt-24 space-y-6">
        <div>
          <p className="font-mono text-xs font-semibold text-[#B45A32]">Scene 1</p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#102026]">
            The Stakes & User Problem
          </h2>
        </div>

        <div className="space-y-4 text-[15px] leading-relaxed text-[#102026]">
          <p>
            Between 2016 and 2018, Nashik’s city bus service was operating under tight financial and
            operational constraints—carrying ₹17.72 crore and ₹11.8 crore in annual operating losses
            while{' '}
            <a
              href={EXTERNAL_REFERENCES.nba.toiBuses2018}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0F4C5C] underline decoration-[#0F4C5C]/40 underline-offset-4 hover:decoration-[#0F4C5C]"
            >
              running 110 active buses for a city of 1.7 million residents (Times of India, May
              2018)
            </a>
            . At the same time, city transit responsibility was in the middle of a formal multi-year
            transition as the Nashik Municipal Corporation (NMC){' '}
            <a
              href={EXTERNAL_REFERENCES.nba.toiTakeover2018}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0F4C5C] underline decoration-[#0F4C5C]/40 underline-offset-4 hover:decoration-[#0F4C5C]"
            >
              finalized its blueprint to take over urban bus operations from MSRTC (Times of India,
              Aug 2018)
            </a>
            .
          </p>

          <p>
            This environment created acute daily friction for two connected user groups. First,{' '}
            <strong className="font-semibold">students and daily commuters</strong>—part of a
            70,000+ daily rider base—regularly faced 30-to-90-minute waits at stops without knowing
            which bus was coming or when it would arrive. Second,{' '}
            <strong className="font-semibold">depot controllers and bus conductors</strong> tracked
            schedules across 90 routes using manual registers and phone calls. Without digital
            visibility, commuters relied on word-of-mouth or shifted to private vehicles and autos,
            adding pressure to public transit ridership.
          </p>
        </div>

        <MediaFrame
          asset={MEDIA.nba.scene1Diagram}
          aspectClass="aspect-[3/2]"
          fit="contain"
          onInspect={onInspectMedia}
          showCaptionBar
        />
      </section>

      {/* Scene 2: Key Decisions & Trade-offs */}
      <section id="decisions" className="scroll-mt-24 space-y-6 border-t border-[#D6DFE2] pt-12">
        <div>
          <p className="font-mono text-xs font-semibold text-[#B45A32]">Scene 2</p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#102026]">
            Key Decisions & Trade-offs
          </h2>
        </div>

        <div className="space-y-5">
          {/* Decision 1 */}
          <div className="rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-6">
            <h3 className="text-lg font-bold text-[#102026]">
              Decision 1: Estimated Arrival Times Over Live GPS Tracking
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4A626B]">
              After 50+ commuter interviews and depot visits, we discovered our initial live-GPS
              concept was not feasible: buses did not have GPS hardware, bus-stop coordinates were
              incomplete, and adding tracking hardware across the fleet was outside the available
              budget.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-lg bg-[#EBF0F2] p-4">
                <span className="inline-flex rounded-md bg-[#FBECEF] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#A62639]">
                  What We Said “No” To
                </span>
                <p className="mt-2.5 text-sm leading-relaxed text-[#102026]">
                  Waiting for GPS infrastructure or building a static timetable viewer. Instead, we
                  structured data for 90 routes and designed an estimate-based arrival model powered
                  by route distances and staff departure updates.
                </p>
              </div>
              <div className="rounded-lg bg-[#EBF0F2] p-4">
                <span className="inline-flex rounded-md bg-[#FDF4E7] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#B4690E]">
                  The Trade-off
                </span>
                <p className="mt-2.5 text-sm leading-relaxed text-[#102026]">
                  Estimated arrivals assume typical travel speeds and are less precise during heavy
                  traffic than live GPS; it remained the right call because it delivered immediate,
                  zero-hardware predictability that could work with existing city resources.
                </p>
              </div>
            </div>
          </div>

          {/* Decision 2 */}
          <div className="rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-6">
            <h3 className="text-lg font-bold text-[#102026]">
              Decision 2: Paired Commuter & Staff Apps Over a Commuter-Only App
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-lg bg-[#EBF0F2] p-4">
                <span className="inline-flex rounded-md bg-[#FBECEF] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#A62639]">
                  What We Said “No” To
                </span>
                <p className="mt-2.5 text-sm leading-relaxed text-[#102026]">
                  Launching a standalone commuter app using unmaintained schedules or unverified
                  crowdsourced reports. Accurate rider information depended entirely on the depot
                  teams managing departures. We built a paired operational app (
                  <code className="font-mono text-xs text-[#0F4C5C]">NBA Manage</code>) with offline
                  sync so controllers and conductors could update departure changes directly from
                  the field, while keeping the commuter app zero-login for instant access.
                </p>
              </div>
              <div className="rounded-lg bg-[#EBF0F2] p-4">
                <span className="inline-flex rounded-md bg-[#FDF4E7] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#B4690E]">
                  The Trade-off
                </span>
                <p className="mt-2.5 text-sm leading-relaxed text-[#102026]">
                  Supporting a second user group added onboarding complexity, but it was essential
                  to keep commuter data trustworthy.
                </p>
              </div>
            </div>
          </div>
        </div>

        <MediaFrame
          asset={MEDIA.nba.scene2Diagram}
          aspectClass="aspect-[3/2]"
          fit="contain"
          onInspect={onInspectMedia}
          showCaptionBar
        />
      </section>

      {/* Scene 3: Solution Walkthrough & Execution Challenge */}
      <section id="walkthrough" className="scroll-mt-24 space-y-8 border-t border-[#D6DFE2] pt-12">
        <div>
          <p className="font-mono text-xs font-semibold text-[#B45A32]">Scene 3</p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#102026]">
            Solution Walkthrough & Execution Challenge
          </h2>
        </div>

        {/* Centered Vertical 9:16 YouTube Player in Dark Container */}
        <div
          id="nba-demo-player"
          className="scroll-mt-24 overflow-hidden rounded-xl border border-[#1C343D] bg-[#0B161B] p-6 sm:p-8"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#1C343D] pb-4">
            <p className="font-mono text-xs font-medium text-[#E3F1F2]">
              Nashik Bus Assistant | 60-Second Product Walkthrough
            </p>
            <a
              href={MEDIA.nba.demoVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#9DC4D1] hover:text-white"
            >
              <span>Watch on YouTube</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mx-auto w-full max-w-[310px] overflow-hidden rounded-2xl border border-[#1C343D] bg-black">
            <div className="aspect-[9/16] w-full">
              <iframe
                src={MEDIA.nba.demoVideoEmbedUrl}
                title="Nashik Bus Assistant 60-Second Product Walkthrough"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>

        {/* Annotated Mobile Screens Gallery (4-card responsive grid) */}
        <div>
          <h3 className="mb-4 text-lg font-bold text-[#102026]">
            Annotated Mobile Screens (Click Any Screen to Inspect)
          </h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {MEDIA.nba.screens.map((screen) => (
              <div
                key={screen.id}
                className="flex flex-col rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-4"
              >
                <div className="mx-auto w-full max-w-[235px]">
                  <MediaFrame
                    asset={screen.asset}
                    aspectClass="aspect-[9/16]"
                    fit="contain"
                    onInspect={onInspectMedia}
                    compactFooter
                  />
                </div>
                <div className="mt-4 flex flex-1 flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#102026]">{screen.title}</h4>
                    {'badge' in screen && screen.badge && (
                      <span className="rounded-md bg-[#E3F1F2] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F4C5C]">
                        {screen.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#4A626B]">
                    {screen.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Execution Challenge Callout Card */}
        <div className="rounded-xl border border-[#D6DFE2] bg-[#EBF0F2] p-6">
          <span className="inline-flex rounded-md bg-[#FBF0EA] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#B45A32]">
            Execution Challenge
          </span>
          <h3 className="mt-3 text-lg font-bold text-[#102026]">
            Navigating an Institutional Transition
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#102026]">
            Local depot leadership and transit staff were supportive during discovery, sharing
            operational route data and reviewing early prototypes. After securing college funding
            and deploying our pilot beta on the Google Play Store, we explored a broader city
            rollout. However, because Nashik’s city bus service was actively transitioning from
            MSRTC to NMC, long-term governance and formal launch approvals—including budgeting
            reviews and headquarters sign-off—naturally paused while municipal ownership was
            finalized. The challenge taught us that solving a real user problem still requires
            alignment with an organization’s active transition timeline and decision-making mandate.
          </p>
        </div>
      </section>

      {/* Section 4: Pilot Metrics, Guardrails & Launch Readiness */}
      <section id="metrics" className="scroll-mt-24 space-y-6 border-t border-[#D6DFE2] pt-12">
        <div>
          <p className="font-mono text-xs font-semibold text-[#B45A32]">Section 4</p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#102026]">
            Pilot Metrics, Guardrails & Launch Readiness
          </h2>
          <p className="mt-3 text-sm italic leading-relaxed text-[#4A626B]">
            Because NBA paused at the Play Store pilot beta stage prior to public launch, these
            metrics represent the measurement plan and operational safeguards designed for a
            proposed city pilot.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-5">
            <span className="inline-flex rounded-md bg-[#E6F5F1] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0E7C66]">
              Primary Success Metric (North Star)
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[#102026]">
              <strong className="font-semibold">Weekly Repeat Commuter Lookups</strong> (paired with{' '}
              <strong className="font-semibold">Arrival Estimate Reliability</strong>—the share of
              spot-checked buses arriving within ±10 minutes of the displayed estimate). Repeat
              usage proves riders trust the estimates enough to change how they plan daily commutes.
            </p>
          </div>

          <div className="rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-5">
            <span className="inline-flex rounded-md bg-[#E3F1F2] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0F4C5C]">
              Leading Indicators (Pilot Tracking)
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[#102026]">
              Daily staff update rate (% of pilot-route departures confirmed in{' '}
              <code className="font-mono text-xs text-[#0F4C5C]">NBA Manage</code>), saved-route
              adoption, and Marathi vs. English search completion rate.
            </p>
          </div>

          <div className="rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-5">
            <span className="inline-flex rounded-md bg-[#FDF4E7] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#B4690E]">
              Guardrails Built Into the Beta
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[#102026]">
              Role-based access control (OTP + 2-step controller login), a{' '}
              <strong className="font-semibold">10-edit daily token cap</strong> for conductors,{' '}
              <strong className="font-semibold">7-day audit logs</strong> to trace errors, and
              offline local caching for low-network areas.
            </p>
          </div>

          <div className="rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-5">
            <span className="inline-flex rounded-md bg-[#FBECEF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#A62639]">
              Pilot Pause / Fallback Condition
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[#102026]">
              If daily staff update compliance on a pilot route dropped below{' '}
              <strong className="font-semibold">70% for 5 consecutive days</strong>, or spot-checked
              arrivals drifted by{' '}
              <strong className="font-semibold">more than 10 minutes on &gt;25% of trips</strong>,
              pause live updates on that route and revert riders to a clearly labeled{' '}
              <em>“Standard Timetable”</em> view to preserve user trust.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: Impact & Transferable Insight */}
      <section id="impact" className="scroll-mt-24 space-y-6 border-t border-[#D6DFE2] pt-12">
        <div>
          <p className="font-mono text-xs font-semibold text-[#B45A32]">Section 5</p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#102026]">
            Impact & Transferable Insight
          </h2>
        </div>

        <div className="space-y-5">
          <div className="rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-6">
            <h3 className="text-base font-bold text-[#102026]">Quantified Outcomes & Validation</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#102026]">
              Earned college funding and deployed a working Google Play{' '}
              <strong className="font-semibold">pilot beta</strong> covering{' '}
              <strong className="font-semibold">90 cleaned and structured bus routes</strong> built
              for Nashik’s <strong className="font-semibold">70,000+ daily commuter</strong>{' '}
              ecosystem. Engineering optimizations to our route query and JSON data structure cut
              in-app data processing time by <strong className="font-semibold">~2 minutes</strong>,
              and the project was selected for the{' '}
              <strong className="font-semibold">
                CSI Nashik / DISQ Regional Level Project Competition (2019)
              </strong>
              .{' '}
              <em className="text-[#4A626B]">
                (Our Smart City proposal modeled a target 20% reduction in wait uncertainty and 15%
                ridership/revenue upside at scale, though live city impact remained unmeasured due
                to the governance transition.)
              </em>
            </p>
          </div>

          <div className="rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-6">
            <h3 className="text-base font-bold text-[#102026]">What Changed & Retrospective</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#102026]">
              When NMC formally{' '}
              <a
                href={EXTERNAL_REFERENCES.nba.toiCitilinc2021}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0F4C5C] underline decoration-[#0F4C5C]/40 underline-offset-4 hover:decoration-[#0F4C5C]"
              >
                launched its independent municipal bus service (<em>Citilinc</em>) in July 2021
              </a>
              , it reinforced our core takeaway about transit ownership. Next time, I would{' '}
              <strong className="font-semibold">
                validate long-term institutional ownership before writing code
              </strong>
              —mapping MSRTC and NMC decision rights upfront and securing a scoped 2-route pilot
              agreement with the incoming municipal operator as a prerequisite to full development.
            </p>
          </div>
        </div>
      </section>
    </CaseStudyLayout>
  );
}
