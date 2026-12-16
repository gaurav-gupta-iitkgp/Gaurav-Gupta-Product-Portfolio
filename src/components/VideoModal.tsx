import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

export interface VideoModalPayload {
  title: string;
  embedUrl: string;
  watchUrl: string;
  aspect: '16:9' | '9:16';
}

interface VideoModalProps {
  video: VideoModalPayload | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!video) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [video, onClose]);

  if (!video) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Video demo: ${video.title}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B161B]/85 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`flex max-h-[90vh] w-full flex-col overflow-hidden rounded-xl border border-[#1C343D] bg-[#0B161B] text-white ${
          video.aspect === '9:16' ? 'max-w-md' : 'max-w-4xl'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#1C343D] px-5 py-3.5">
          <h2 className="truncate text-sm font-semibold text-[#F4F6F7]">{video.title}</h2>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={video.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#9DC4D1] transition-colors hover:text-white whitespace-nowrap"
            >
              <span>Open on YouTube</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video demo"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#1C343D] bg-[#102026] text-[#F4F6F7] transition-colors hover:border-[#0F4C5C] hover:bg-[#0F4C5C] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Video Frame */}
        <div className="flex items-center justify-center bg-[#0B161B] p-4">
          <div
            className={`w-full overflow-hidden rounded-lg border border-[#1C343D] bg-black ${
              video.aspect === '9:16'
                ? 'aspect-[9/16] max-h-[70vh] w-auto mx-auto'
                : 'aspect-video'
            }`}
          >
            <iframe
              src={video.embedUrl}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
