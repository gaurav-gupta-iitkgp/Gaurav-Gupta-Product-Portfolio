import { ArrowUpRight, Play } from 'lucide-react';
import { EXTERNAL_REFERENCES, MEDIA, type MediaAsset } from '../config/media';
import { hasOptionalUrl } from '../utils/mediaHelpers';
import type { AppRoute } from '../utils/navigation';
import { CaseStudyLayout, type MetadataBarItem } from '../components/CaseStudyLayout';
import { MediaFrame } from '../components/MediaFrame';

interface JarvisCaseStudyProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onInspectMedia: (asset: MediaAsset, resolvedSrc: string | null) => void;
}

export function JarvisCaseStudy({ onNavigate, onInspectMedia }: JarvisCaseStudyProps) {
  const scrollToDemo = () => {
    const el = document.getElementById('jarvis-demo-player');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const metadataItems: MetadataBarItem[] = [
    {
      label: 'Role & Scope',
      content:
        'Product Manager & Builder (0 to 1 prototype) — problem discovery, PRD/JTBD specs, MVP scoping, system prompt design, UI flows, Cloud Run deployment',
    },
    {
      label: 'Team & Timeline',
      content: 'Solo build · Dec 2025 – Jan 2026 (~4 weeks)',
    },
    {
      label: 'Status',
      content:
        'Live Cloud Run competition prototype (self-tested across realistic manager scenarios; pilot cohort planned next)',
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
          {hasOptionalUrl(MEDIA.jarvis.livePrototypeUrl) && (
            <a
              href={MEDIA.jarvis.livePrototypeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#4A626B] hover:text-[#0F4C5C]"
            >
              <span>Try Live Prototype</span>
              <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
      ),
    },
  ];

  return (
    <CaseStudyLayout
      route="/work/jarvis"
      eyebrow="0 to 1 AI Product · Voice-First UX · Google Cloud Run"
      title="Jarvis"
      subtitle="A Voice-First AI Memory Assistant Helping People Managers Capture Context Between Back-to-Back Meetings"
      blufSummary={
        <p>
          Built and deployed a working 0-to-1 voice-first AI web app on Google Cloud Run during{' '}
          <a
            href={EXTERNAL_REFERENCES.jarvis.toiStartupSchool}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#0F4C5C] underline decoration-[#0F4C5C]/40 underline-offset-4 hover:decoration-[#0F4C5C]"
          >
            Google for Startups’ <em>Startup School: Prompt to Prototype</em> (Times of India)
          </a>
          , shipping 1 of 1,600 working prototypes submitted across 90,000+ learners. Jarvis turns
          quick post-meeting voice notes into structured, searchable team profiles and grounded
          reminders—paired with human-in-the-loop editing controls built for sensitive people data.
        </p>
      }
      oneSentencePitch={
        <p>
          My hypothesis was that fast voice capture into structured team timelines would stop busy
          managers from losing critical 1:1 context; I built a voice-and-click AI assistant (Jarvis)
          backed by individual people profiles and grounded retrieval; it worked in solo testing
          because spoken updates became clean, dated profile entries that powered instant
          pre-meeting answers; and my guardrail was strict source-only prompting, explicit refusal
          when facts are missing, and one-click manual editing with zero automatic email sending.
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
            People managers leading <strong className="font-semibold">8–12 direct reports</strong>{' '}
            spend <strong className="font-semibold">30–40% of their week</strong> on people admin
            while jumping between back-to-back meetings. Because typing structured notes rarely fits
            between calls, key details—wins, blockers, personal milestones, and verbal
            promises—scatter across sticky notes, chat threads, and memory.
          </p>
          <p>
            The result: unprepared 1:1s, forgotten commitments, and performance reviews driven by
            recent memory instead of six months of facts—eroding team trust and fueling manager
            burnout.
          </p>
        </div>

        <MediaFrame
          asset={MEDIA.jarvis.scene1Diagram}
          aspectClass="aspect-video"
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
              Decision 1: Narrow v1 to One Daily Loop Instead of an All-in-One Manager Suite
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-lg bg-[#EBF0F2] p-4">
                <span className="inline-flex rounded-md bg-[#FBECEF] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#A62639]">
                  What I Said “No” To
                </span>
                <p className="mt-2.5 text-sm leading-relaxed text-[#102026]">
                  Slack/Teams ingestion, an HR policy bot, negotiation coaching, and auto-generated
                  promo packets.
                </p>
              </div>
              <div className="rounded-lg bg-[#EBF0F2] p-4">
                <span className="inline-flex rounded-md bg-[#E6F5F1] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0E7C66]">
                  What I Built Instead
                </span>
                <p className="mt-2.5 text-sm leading-relaxed text-[#102026]">
                  One core habit—
                  <em>
                    speak after a meeting → file structured notes to a person’s timeline → query
                    context before the next 1:1
                  </em>
                  .
                </p>
              </div>
              <div className="rounded-lg bg-[#EBF0F2] p-4">
                <span className="inline-flex rounded-md bg-[#FDF4E7] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#B4690E]">
                  The Trade-off
                </span>
                <p className="mt-2.5 text-sm leading-relaxed text-[#102026]">
                  Managers must trigger Jarvis manually without chat integrations, but cutting 70%
                  of scope avoided enterprise security blockers and delivered one reliable daily
                  loop in 4 weeks.
                </p>
              </div>
            </div>
          </div>

          {/* Decision 2 */}
          <div className="rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-6">
            <h3 className="text-lg font-bold text-[#102026]">
              Decision 2: Hybrid Voice + Click Controls Over a Hands-Free Autonomous Agent
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-lg bg-[#EBF0F2] p-4">
                <span className="inline-flex rounded-md bg-[#FBECEF] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#A62639]">
                  What I Said “No” To
                </span>
                <p className="mt-2.5 text-sm leading-relaxed text-[#102026]">
                  A voice-only interface and automated email sending.
                </p>
              </div>
              <div className="rounded-lg bg-[#EBF0F2] p-4">
                <span className="inline-flex rounded-md bg-[#E6F5F1] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0E7C66]">
                  What I Built Instead
                </span>
                <p className="mt-2.5 text-sm leading-relaxed text-[#102026]">
                  Editable, deletable timeline cards, full click navigation across workspaces, and
                  human-reviewed email drafts.
                </p>
              </div>
              <div className="rounded-lg bg-[#EBF0F2] p-4">
                <span className="inline-flex rounded-md bg-[#FDF4E7] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#B4690E]">
                  The Trade-off
                </span>
                <p className="mt-2.5 text-sm leading-relaxed text-[#102026]">
                  Slightly less hands-free speed, but essential trust and safety when handling
                  sensitive HR and employee feedback.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scene 3: Solution Walkthrough & Execution Challenge */}
      <section id="walkthrough" className="scroll-mt-24 space-y-8 border-t border-[#D6DFE2] pt-12">
        <div>
          <p className="font-mono text-xs font-semibold text-[#B45A32]">Scene 3</p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#102026]">
            Solution Walkthrough & Execution Challenge
          </h2>
        </div>

        {/* Full-Width 16:9 Dark-Framed YouTube Player */}
        <div
          id="jarvis-demo-player"
          className="scroll-mt-24 overflow-hidden rounded-xl border border-[#1C343D] bg-[#0B161B] p-5 sm:p-7"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#1C343D] pb-4">
            <p className="font-mono text-xs font-medium text-[#E3F1F2]">
              Jarvis | 70-Second Narrated Product Walkthrough
            </p>
            <a
              href={MEDIA.jarvis.demoVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#9DC4D1] hover:text-white"
            >
              <span>Watch on YouTube</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#1C343D] bg-black">
            <div className="aspect-video w-full">
              <iframe
                src={MEDIA.jarvis.demoVideoEmbedUrl}
                title="Jarvis 70-Second Narrated Product Walkthrough"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>

        {/* Annotated Web App Screens (2x2 dark-framed gallery) */}
        <div>
          <h3 className="mb-4 text-lg font-bold text-[#102026]">
            Annotated Web App Screens (Click Any Screen to Inspect)
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {MEDIA.jarvis.screens.map((screen) => (
              <div
                key={screen.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#D6DFE2] bg-[#FFFFFF]"
              >
                <div className="bg-[#0B161B] p-3">
                  <MediaFrame
                    asset={screen.asset}
                    aspectClass="aspect-[21/10]"
                    fit="contain"
                    onInspect={onInspectMedia}
                    compactFooter
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#102026]">{screen.title}</h4>
                    {'badge' in screen && screen.badge && (
                      <span className="rounded-md bg-[#E6F5F1] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0E7C66]">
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
            Stopping AI Guesswork & Moving Beyond Local Scripts
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#102026]">
            My first prototype ran as a local script saving notes in basic folders—too clunky for
            fast voice capture between meetings. Rebuilding it as a responsive web app via Google AI
            Studio and Cloud Run fixed the experience, but exposed a bigger risk: when a profile had
            few notes, the AI tried to be &quot;helpful&quot; by filling in the blanks. Because
            guesswork breaks trust with sensitive employee data, I tightened the AI&apos;s core
            rules to pull strictly from relevant profiles, refuse to invent missing facts, and ask
            one clear follow-up question instead.
          </p>
        </div>
      </section>

      {/* Section 4: Pilot Metrics, Guardrails & AI Production Readiness */}
      <section id="metrics" className="scroll-mt-24 space-y-8 border-t border-[#D6DFE2] pt-12">
        <div>
          <p className="font-mono text-xs font-semibold text-[#B45A32]">Section 4</p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#102026]">
            Pilot Metrics, Guardrails & AI Production Readiness
          </h2>
          <p className="mt-3 text-sm italic leading-relaxed text-[#4A626B]">
            Because Jarvis is currently a self-tested competition prototype, these targets define
            the evaluation framework and production safeguards required before onboarding external
            pilot managers.
          </p>
        </div>

        {/* Metrics & Stop Conditions (3-column row) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-5">
            <span className="inline-flex rounded-md bg-[#E6F5F1] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0E7C66]">
              North Star Metric
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[#102026]">
              <strong className="font-semibold">Weekly Active Pre-Meeting Briefings</strong> — % of
              scheduled 1:1s where a manager logs or retrieves context in Jarvis within 24 hours of
              the meeting. Repeat pre-1:1 usage proves Jarvis actually replaces scattered notes.
            </p>
          </div>

          <div className="rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-5">
            <span className="inline-flex rounded-md bg-[#E3F1F2] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0F4C5C]">
              Tracking Metrics
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[#102026]">
              Voice-to-note save rate, manual edit/correction rate on AI summaries, and 4-week
              manager retention.
            </p>
          </div>

          <div className="rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-5">
            <span className="inline-flex rounded-md bg-[#FBECEF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#A62639]">
              Guardrail & Stop Condition
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[#102026]">
              Track <strong className="font-semibold">ungrounded/hallucinated answer rate</strong>{' '}
              and <strong className="font-semibold">wrong-person filing rate</strong> during pilot
              reviews. Pause rollout and fall back to keyword search + raw transcript storage if
              ungrounded answers exceed <strong className="font-semibold">2%</strong> on weekly spot
              checks or if users edit/delete <strong className="font-semibold">&gt;30%</strong> of
              summarized notes.
            </p>
          </div>
        </div>

        {/* AI Production Readiness Block ("Close the Doors") */}
        <div className="rounded-xl border border-[#D6DFE2] bg-[#EBF0F2] p-6">
          <div className="mb-5">
            <p className="font-mono text-xs font-semibold text-[#0F4C5C]">
              AI Production Readiness · “Close the Doors”
            </p>
            <h3 className="mt-1 text-lg font-bold text-[#102026]">
              Architecture, Economics & Safety Controls Before External Pilot
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-[#D6DFE2] bg-[#FFFFFF] p-5">
              <h4 className="text-sm font-bold text-[#102026]">Why AI Over Deterministic Logic</h4>
              <p className="mt-2 text-xs leading-relaxed text-[#4A626B]">
                Standard forms fail between meetings because managers won’t manually tag messy
                spoken thoughts into profiles, dates, and action items; LLMs excel at turning
                unstructured speech into clean structured entries and synthesizing themes across
                months of notes.
              </p>
            </div>

            <div className="rounded-lg border border-[#D6DFE2] bg-[#FFFFFF] p-5">
              <h4 className="text-sm font-bold text-[#102026]">Latency–Cost–Quality Trade-off</h4>
              <p className="mt-2 text-xs leading-relaxed text-[#4A626B]">
                Route fast, high-volume tasks (voice cleanup, bullet filing, reminder lookup) to{' '}
                <strong className="font-semibold text-[#102026]">Gemini Flash</strong> for low
                latency and token cost, reserving{' '}
                <strong className="font-semibold text-[#102026]">Gemini Pro</strong> for deeper
                multi-month synthesis (like quarterly review prep)—paired with low temperature for
                factual consistency and Cloud Run billing alerts.
              </p>
            </div>

            <div className="rounded-lg border border-[#D6DFE2] bg-[#FFFFFF] p-5">
              <h4 className="text-sm font-bold text-[#102026]">Evals, Privacy & Staged Rollout</h4>
              <p className="mt-2 text-xs leading-relaxed text-[#4A626B]">
                Build a 50-query offline{' '}
                <strong className="font-semibold text-[#102026]">“golden set”</strong> (covering
                multi-person recall, missing-data refusals, and sensitive HR edge cases) before
                external launch; add authentication, server-side API keys via Secret Manager, and
                rate limiting; then roll out to a{' '}
                <strong className="font-semibold text-[#102026]">
                  5–10 manager internal opt-in pilot
                </strong>{' '}
                before broader release.
              </p>
            </div>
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
            <h3 className="text-base font-bold text-[#102026]">Validation & Competition Outcome</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#102026]">
              Completed Google for Startups’ <em>Startup School: Prompt to Prototype</em>{' '}
              certification and shipped a working Cloud Run web app—becoming{' '}
              <strong className="font-semibold">
                1 of 1,600 working prototypes submitted out of 90,000+ enrolled learners
              </strong>
              . Across structured solo test scenarios (multi-profile voice logging, cross-profile
              challenge recall, and schedule lookups), Jarvis reliably structured spoken updates and
              returned context-grounded answers with editable records.
            </p>
          </div>

          <div className="rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-6">
            <h3 className="text-base font-bold text-[#102026]">What Changed & Retrospective</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#102026]">
              Reviewing the top 5 Showcase winners reinforced a clear lesson: for AI products,{' '}
              <strong className="font-semibold">focus beats breadth</strong>—winning one workflow at
              9/10 quality matters far more than covering ten at 7/10. Next time, I would{' '}
              <strong className="font-semibold">
                start with a 1-week manual test with 5 people managers
              </strong>{' '}
              to check whether speaking sensitive feedback aloud feels natural in an office, and
              pair v1 with a 50-scenario test set to measure AI accuracy from day one.
            </p>
          </div>
        </div>
      </section>
    </CaseStudyLayout>
  );
}
