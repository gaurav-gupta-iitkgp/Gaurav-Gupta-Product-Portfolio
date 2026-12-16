export type MediaLoadStage = 'primary' | 'fallback' | 'placeholder';

/**
 * Advances media load stage when an image fails to load.
 * primary -> fallback (if fallbackSrc is non-empty and different) -> placeholder
 */
export function getNextMediaStage(
  currentStage: MediaLoadStage,
  primarySrc: string,
  fallbackSrc?: string
): MediaLoadStage {
  if (
    currentStage === 'primary' &&
    fallbackSrc &&
    fallbackSrc.trim().length > 0 &&
    fallbackSrc !== primarySrc
  ) {
    return 'fallback';
  }
  return 'placeholder';
}

/**
 * Resolves the active `src` string for the given stage, or null when in placeholder mode.
 */
export function resolveActiveMediaSrc(
  stage: MediaLoadStage,
  primarySrc: string,
  fallbackSrc?: string
): string | null {
  if (stage === 'primary') {
    return primarySrc;
  }
  if (stage === 'fallback' && fallbackSrc) {
    return fallbackSrc;
  }
  return null;
}

/**
 * Extracts the filename from a local asset path or URL for clear display in fallback cards.
 */
export function extractAssetFilename(path: string): string {
  const withoutQuery = path.split('?')[0].split('#')[0];
  const segments = withoutQuery.split('/').filter(Boolean);
  return segments.length > 0 ? segments[segments.length - 1] : path;
}

/**
 * Checks whether an optional configured URL should render a link.
 */
export function hasOptionalUrl(url: string | undefined | null): boolean {
  return typeof url === 'string' && url.trim().length > 0;
}

/**
 * Parses a user-entered zoom percentage string (e.g. "150" or "150%") into a clamped scale factor.
 * Returns fallbackZoom when the input is empty or non-numeric.
 */
export function parseZoomPercent(
  raw: string,
  fallbackZoom: number,
  minPercent: number = 50,
  maxPercent: number = 300
): number {
  const cleaned = raw.trim().replace(/%$/, '').trim();
  if (!cleaned || !/^\d+(\.\d+)?$/.test(cleaned)) {
    return fallbackZoom;
  }
  const parsed = Number(cleaned);
  if (!Number.isFinite(parsed)) {
    return fallbackZoom;
  }
  const clamped = Math.max(minPercent, Math.min(maxPercent, Math.round(parsed)));
  return clamped / 100;
}

/**
 * Computes a clamped zoom scale factor from a two-finger pinch gesture distance ratio.
 */
export function calculatePinchZoom(
  initialZoom: number,
  initialDistance: number,
  currentDistance: number,
  minZoom: number = 0.5,
  maxZoom: number = 3
): number {
  if (
    !Number.isFinite(initialDistance) ||
    !Number.isFinite(currentDistance) ||
    initialDistance <= 0 ||
    currentDistance <= 0
  ) {
    return initialZoom;
  }
  const scaled = initialZoom * (currentDistance / initialDistance);
  const clamped = Math.max(minZoom, Math.min(maxZoom, scaled));
  return Math.round(clamped * 100) / 100;
}
