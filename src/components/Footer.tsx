import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../config/media';
import type { AppRoute } from '../utils/navigation';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function Footer({ onNavigate, onCopyEmail, emailCopied }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-[#D6DFE2] bg-[#FFFFFF] lg:mt-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-9 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-6 md:py-10 lg:px-8">
        {/* Left Identity */}
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5 min-w-0">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="text-sm font-bold text-[#102026] hover:text-[#0F4C5C] whitespace-nowrap shrink-0"
          >
            {PROFILE.name}
          </a>
          <span className="hidden text-[#94A6AD] sm:inline shrink-0" aria-hidden="true">
            ·
          </span>
          <p className="text-xs leading-relaxed text-[#4A626B] lg:text-sm">{PROFILE.locationStatus}</p>
        </div>

        {/* Right Actions */}
        <div className="flex flex-wrap items-center gap-4 lg:gap-6 shrink-0">
          <button
            type="button"
            onClick={onCopyEmail}
            aria-label={`Copy email ${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D6DFE2] bg-[#F4F6F7] px-3 py-1.5 font-mono text-xs font-medium text-[#102026] transition-colors hover:border-[#0F4C5C] hover:text-[#0F4C5C] cursor-pointer"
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

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-[#102026] transition-colors hover:text-[#0F4C5C] whitespace-nowrap"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#4A626B]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
