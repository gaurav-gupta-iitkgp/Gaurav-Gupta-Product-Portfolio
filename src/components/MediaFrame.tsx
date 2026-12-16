import { useEffect, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { MediaAsset } from '../config/media';
import {
  getNextMediaStage,
  resolveActiveMediaSrc,
  type MediaLoadStage,
} from '../utils/mediaHelpers';
import { PlaceholderSchematic } from './PlaceholderSchematic';

interface MediaFrameProps {
  asset: MediaAsset;
  aspectClass?: string;
  fit?: 'cover' | 'contain';
  onInspect?: (asset: MediaAsset, resolvedSrc: string | null) => void;
  showCaptionBar?: boolean;
  compactFooter?: boolean;
}

export function MediaFrame({
  asset,
  aspectClass = 'aspect-video',
  fit = 'contain',
  onInspect,
  showCaptionBar = false,
  compactFooter = false,
}: MediaFrameProps) {
  const [stage, setStage] = useState<MediaLoadStage>('primary');

  useEffect(() => {
    setStage('primary');
  }, [asset.src, asset.fallbackSrc]);

  const activeSrc = resolveActiveMediaSrc(stage, asset.src, asset.fallbackSrc);
  const isDark = Boolean(asset.darkSurface);

  const handleImageError = () => {
    setStage((prev) => getNextMediaStage(prev, asset.src, asset.fallbackSrc));
  };

  const mediaContent = (
    <div
      className={`relative w-full overflow-hidden ${aspectClass} ${
        isDark ? 'bg-[#0B161B]' : fit === 'contain' ? 'bg-[#FFFFFF]' : 'bg-[#EBF0F2]'
      }`}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt={asset.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={handleImageError}
          className={`h-full w-full ${fit === 'cover' ? 'object-cover' : 'object-contain'}`}
        />
      ) : (
        <div className="relative flex h-full w-full flex-col">
          <div className="min-h-0 flex-1 overflow-hidden">
            <PlaceholderSchematic variant={asset.variant} />
          </div>
          {!compactFooter && (
            <div
              className={`border-t px-3 py-2 text-left ${
                isDark
                  ? 'border-[#1C343D] bg-[#0B161B]/95 text-[#B5CDD4]'
                  : 'border-[#D6DFE2] bg-[#FFFFFF]/95 text-[#4A626B]'
              }`}
            >
              <span className="block truncate text-[11px] opacity-85">{asset.caption}</span>
            </div>
          )}
        </div>
      )}

      {onInspect && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-medium opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 ${
            isDark
              ? 'border-[#1C343D] bg-[#0B161B]/90 text-[#F4F6F7]'
              : 'border-[#D6DFE2] bg-[#FFFFFF]/95 text-[#102026]'
          }`}
        >
          <Maximize2 className="h-3 w-3" />
          <span>Inspect</span>
        </span>
      )}
    </div>
  );

  if (onInspect) {
    return (
      <figure
        className={`overflow-hidden rounded-xl border ${
          isDark
            ? 'border-[#1C343D] bg-[#0B161B]'
            : 'border-[#D6DFE2] bg-[#FFFFFF]'
        }`}
      >
        <button
          type="button"
          onClick={() => onInspect(asset, activeSrc)}
          aria-label={`Inspect visual: ${asset.caption}`}
          className="group block w-full text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] focus-visible:ring-inset"
        >
          {mediaContent}
        </button>
        {showCaptionBar && (
          <figcaption
            className={`border-t px-4 py-3 text-xs leading-relaxed ${
              isDark
                ? 'border-[#1C343D] bg-[#0B161B] text-[#B5CDD4]'
                : 'border-[#D6DFE2] bg-[#FFFFFF] text-[#4A626B]'
            }`}
          >
            {asset.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <div
      className={`overflow-hidden border ${
        isDark
          ? 'border-[#1C343D] bg-[#0B161B]'
          : 'border-[#D6DFE2] bg-[#FFFFFF]'
      }`}
    >
      {mediaContent}
    </div>
  );
}
