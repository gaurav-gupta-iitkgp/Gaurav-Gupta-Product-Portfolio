export type AppRoute = '/' | '/work/nashik-bus-assistant' | '/work/jarvis';

export interface TocItem {
  id: string;
  label: string;
}

export const CASE_STUDY_TOC: readonly TocItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'stakes', label: '1. Stakes' },
  { id: 'decisions', label: '2. Key Decisions & Trade-offs' },
  { id: 'walkthrough', label: '3. Walkthrough' },
  { id: 'metrics', label: '4. Metrics & Guardrails' },
  { id: 'impact', label: '5. Impact' },
] as const;

/**
 * Resolves a browser pathname and optional hash string into a valid AppRoute.
 * Supports clean paths (`/work/jarvis`) and hash paths (`#/work/jarvis`) for static host compatibility.
 */
export function resolveRoute(pathname: string, hash: string = ''): AppRoute {
  const normalizedHash = hash.replace(/^#/, '').trim();
  const candidate = normalizedHash.startsWith('/work/') ? normalizedHash : pathname;
  const cleaned = candidate.replace(/\/+$/, '') || '/';

  if (cleaned === '/work/nashik-bus-assistant') {
    return '/work/nashik-bus-assistant';
  }
  if (cleaned === '/work/jarvis') {
    return '/work/jarvis';
  }
  return '/';
}

/**
 * Clamps reading progress percentage between 0 and 100.
 */
export function calculateReadingProgress(
  scrollY: number,
  documentHeight: number,
  viewportHeight: number
): number {
  const scrollable = documentHeight - viewportHeight;
  if (scrollable <= 0) {
    return 0;
  }
  const raw = (scrollY / scrollable) * 100;
  return Math.max(0, Math.min(100, Math.round(raw * 10) / 10));
}

export interface SectionPosition {
  id: string;
  top: number;
}

/**
 * Determines the currently active TOC section given current scroll offset and section top coordinates.
 */
export function resolveActiveSection(
  sections: readonly SectionPosition[],
  scrollY: number,
  offsetPx: number = 140
): string {
  if (sections.length === 0) {
    return 'overview';
  }
  const probe = scrollY + offsetPx;
  let active = sections[0].id;
  for (const section of sections) {
    if (section.top <= probe) {
      active = section.id;
    } else {
      break;
    }
  }
  return active;
}

export interface NextCaseStudyMeta {
  route: AppRoute;
  label: string;
  title: string;
}

export function getNextCaseStudy(current: Exclude<AppRoute, '/'>): NextCaseStudyMeta {
  if (current === '/work/nashik-bus-assistant') {
    return {
      route: '/work/jarvis',
      label: 'Next Case Study',
      title: 'Voice-First AI Assistant for People Managers (Jarvis)',
    };
  }
  return {
    route: '/work/nashik-bus-assistant',
    label: 'Next Case Study',
    title: 'Making City Bus Travel Predictable (Nashik Bus Assistant)',
  };
}
