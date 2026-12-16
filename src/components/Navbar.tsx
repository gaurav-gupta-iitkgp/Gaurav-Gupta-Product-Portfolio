import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Menu, X } from 'lucide-react';
import { PROFILE } from '../config/media';
import type { AppRoute } from '../utils/navigation';

interface NavbarProps {
  currentRoute: AppRoute;
  readingProgress?: number;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function Navbar({
  currentRoute,
  readingProgress,
  onNavigate,
  onCopyEmail,
  emailCopied,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route: AppRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, sectionId);
  };

  const isCaseStudy = currentRoute !== '/';

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6DFE2] bg-[#F4F6F7]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Identity */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            className="text-base font-bold tracking-tight text-[#102026] transition-colors hover:text-[#0F4C5C] whitespace-nowrap shrink-0"
          >
            {PROFILE.name}
          </a>
          <span className="hidden sm:inline-flex items-center rounded-md bg-[#E3F1F2] px-2 py-0.5 font-mono text-[11px] font-medium text-[#0F4C5C] whitespace-nowrap shrink-0">
            {PROFILE.role}
          </span>
        </div>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A626B]"
        >
          <a
            href="/#selected-work"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/', 'selected-work');
            }}
            className={`transition-colors hover:text-[#0F4C5C] whitespace-nowrap shrink-0 ${
              isCaseStudy ? 'text-[#0F4C5C] font-semibold' : ''
            }`}
          >
            Selected Work
          </a>
          <a
            href="/#philosophy"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/', 'philosophy');
            }}
            className="transition-colors hover:text-[#0F4C5C] whitespace-nowrap shrink-0"
          >
            Product Philosophy
          </a>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#0F4C5C] whitespace-nowrap shrink-0"
          >
            <span>Resume (PDF)</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#4A626B]" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#0F4C5C] whitespace-nowrap shrink-0"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#4A626B]" aria-hidden="true" />
          </a>
        </nav>

        {/* Zone 3: Primary Action (Copy Email) + Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onCopyEmail}
            aria-label={`Copy email address ${PROFILE.email}`}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-[#D6DFE2] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#102026] transition-colors duration-150 hover:border-[#0F4C5C] hover:text-[#0F4C5C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {emailCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#0E7C66]" aria-hidden="true" />
                <span className="text-[#0E7C66]">Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#4A626B]" aria-hidden="true" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D6DFE2] bg-[#FFFFFF] text-[#102026] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#D6DFE2] bg-[#FFFFFF] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <a
              href="/#selected-work"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/', 'selected-work');
              }}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#102026] hover:bg-[#EBF0F2]"
            >
              Selected Work
            </a>
            <a
              href="/#philosophy"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/', 'philosophy');
              }}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#102026] hover:bg-[#EBF0F2]"
            >
              Product Philosophy
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[#102026] hover:bg-[#EBF0F2]"
            >
              <span>Resume (PDF)</span>
              <ArrowUpRight className="h-4 w-4 text-[#4A626B]" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[#102026] hover:bg-[#EBF0F2]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 text-[#4A626B]" aria-hidden="true" />
            </a>
            <div className="mt-2 border-t border-[#D6DFE2] pt-3">
              <button
                type="button"
                onClick={() => {
                  onCopyEmail();
                  setMobileMenuOpen(false);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F4C5C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3B48] cursor-pointer"
              >
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Email</span>
              </button>
            </div>
          </div>
        </nav>
      )}

      {/* Case Study Reading Progress Bar */}
      {isCaseStudy && typeof readingProgress === 'number' && (
        <div
          role="progressbar"
          aria-label="Case study reading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(readingProgress)}
          className="h-[3px] w-full bg-[#D6DFE2]/70"
        >
          <div
            className="h-full bg-[#0F4C5C] transition-[width] duration-75 ease-out"
            style={{ width: `${readingProgress}%` }}
          />
        </div>
      )}
    </header>
  );
}
