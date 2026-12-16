import { useEffect, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  CASE_STUDY_TOC,
  getNextCaseStudy,
  resolveActiveSection,
  type AppRoute,
} from '../utils/navigation';

export interface MetadataBarItem {
  label: string;
  content: ReactNode;
}

interface CaseStudyLayoutProps {
  route: Exclude<AppRoute, '/'>;
  title: string;
  subtitle: string;
  eyebrow: string;
  blufSummary: ReactNode;
  oneSentencePitch: ReactNode;
  metadataItems: readonly MetadataBarItem[];
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  children: ReactNode;
}

export function CaseStudyLayout({
  route,
  title,
  subtitle,
  eyebrow,
  blufSummary,
  oneSentencePitch,
  metadataItems,
  onNavigate,
  children,
}: CaseStudyLayoutProps) {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const nextStudy = getNextCaseStudy(route);

  useEffect(() => {
    const updateActive = () => {
      const positions = CASE_STUDY_TOC.map((item) => {
        const el = document.getElementById(item.id);
        return {
          id: item.id,
          top: el ? el.getBoundingClientRect().top + window.scrollY : Number.MAX_SAFE_INTEGER,
        };
      }).filter((entry) => entry.top < Number.MAX_SAFE_INTEGER);

      setActiveSection(resolveActiveSection(positions, window.scrollY, 150));
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [route]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-6 sm:px-6 lg:px-8 lg:pt-12">
      {/* Back link */}
      <div className="mb-8">
        <a
          href="/#selected-work"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/', 'selected-work');
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#4A626B] transition-colors hover:text-[#0F4C5C]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Work</span>
        </a>
      </div>

      {/* Main 2-column layout with Sticky Left TOC on desktop */}
      <div className="lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[220px_minmax(0,1fr)] xl:gap-16">
        {/* Desktop Sticky Table of Contents */}
        <aside aria-label="Case study sections" className="hidden lg:block">
          <div className="sticky top-24">
            <p className="mb-3 font-mono text-[11px] font-medium tracking-wide text-[#4A626B]">
              Contents
            </p>
            <nav className="flex flex-col gap-1 border-t border-[#D6DFE2] pt-3">
              {CASE_STUDY_TOC.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`rounded-md px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#E3F1F2] font-semibold text-[#0F4C5C]'
                        : 'text-[#4A626B] hover:bg-[#EBF0F2] hover:text-[#102026]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Primary Case Study Column */}
        <article className="min-w-0">
          {/* Overview Header */}
          <section id="overview" className="scroll-mt-24">
            <p className="mb-3 font-mono text-xs font-medium text-[#B45A32]">{eyebrow}</p>
            <h1 className="text-3xl font-bold tracking-tight text-[#102026] sm:text-4xl lg:text-[2.625rem] lg:leading-[1.15]">
              {title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#4A626B]">
              {subtitle}
            </p>

            {/* Mobile/Tablet Quick Section Nav */}
            <nav
              aria-label="Jump to section"
              className="mt-6 flex items-center gap-2 overflow-x-auto pb-2 lg:hidden"
            >
              {CASE_STUDY_TOC.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'border-[#0F4C5C] bg-[#0F4C5C] text-white'
                        : 'border-[#D6DFE2] bg-[#FFFFFF] text-[#4A626B]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* BLUF Callout Box */}
            <div className="mt-8 rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-6 sm:p-7">
              <div className="mb-3 inline-flex items-center rounded-md bg-[#E3F1F2] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0F4C5C]">
                Bottom Line Up Front
              </div>
              <div className="text-[15px] leading-relaxed text-[#102026]">{blufSummary}</div>
              <div className="mt-5 border-t border-[#D6DFE2] pt-5">
                <p className="mb-1.5 font-mono text-[11px] font-semibold text-[#B45A32]">
                  The 1-Sentence Pitch
                </p>
                <div className="text-sm italic leading-relaxed text-[#4A626B]">
                  {oneSentencePitch}
                </div>
              </div>
            </div>

            {/* Metadata Summary Bar (4-column grid) */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.85fr)_minmax(0,1fr)_max-content]">
              {metadataItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-4"
                >
                  <p className="mb-2 font-mono text-[11px] font-semibold text-[#4A626B]">
                    {item.label}
                  </p>
                  <div className="text-xs leading-relaxed text-[#102026]">{item.content}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Scenes 1-5 */}
          <div className="mt-14 space-y-16">{children}</div>

          {/* Next Case Study Footer Banner */}
          <section className="mt-20 border-t border-[#D6DFE2] pt-10">
            <button
              type="button"
              onClick={() => onNavigate(nextStudy.route)}
              className="group flex w-full flex-col gap-3 rounded-xl border border-[#D6DFE2] bg-[#FFFFFF] p-6 text-left transition-colors duration-150 hover:border-[#0F4C5C] sm:flex-row sm:items-center sm:justify-between sm:p-8 cursor-pointer"
            >
              <div>
                <p className="font-mono text-xs font-medium text-[#B45A32]">
                  {nextStudy.label}
                </p>
                <p className="mt-1.5 text-lg font-bold tracking-tight text-[#102026] transition-colors group-hover:text-[#0F4C5C] sm:text-xl">
                  {nextStudy.title}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 self-start rounded-lg bg-[#0F4C5C] px-4 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-[#0B3B48] sm:self-center whitespace-nowrap shrink-0">
                <span>Read Case Study</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </button>
          </section>
        </article>
      </div>
    </div>
  );
}
