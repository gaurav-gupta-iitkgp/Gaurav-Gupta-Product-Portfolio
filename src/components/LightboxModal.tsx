import { useEffect, useRef, useState, type FormEvent } from 'react';
import { RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { MediaAsset } from '../config/media';
import { calculatePinchZoom, parseZoomPercent } from '../utils/mediaHelpers';
import { PlaceholderSchematic } from './PlaceholderSchematic';

export interface LightboxPayload {
  asset: MediaAsset;
  resolvedSrc: string | null;
}

interface LightboxModalProps {
  payload: LightboxPayload | null;
  onClose: () => void;
}

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.15;

export function LightboxModal({ payload, onClose }: LightboxModalProps) {
  const [zoom, setZoom] = useState(1);
  const [zoomInput, setZoomInput] = useState('100');
  const [isPinching, setIsPinching] = useState(false);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const zoomRef = useRef(1);
  const pinchStateRef = useRef<{ distance: number; zoom: number } | null>(null);
  const lastPinchEndRef = useRef(0);

  useEffect(() => {
    setZoom(1);
    setZoomInput('100');
    setIsPinching(false);
    zoomRef.current = 1;
    pinchStateRef.current = null;
    lastPinchEndRef.current = 0;
  }, [payload]);

  useEffect(() => {
    zoomRef.current = zoom;
    setZoomInput(String(Math.round(zoom * 100)));
  }, [zoom]);

  useEffect(() => {
    if (!payload) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditingInput = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA';
      if (isEditingInput) {
        return;
      }
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === '+' || e.key === '=') {
        setZoom((z) => Math.min(MAX_ZOOM, Math.round((z + ZOOM_STEP) * 100) / 100));
      } else if (e.key === '-') {
        setZoom((z) => Math.max(MIN_ZOOM, Math.round((z - ZOOM_STEP) * 100) / 100));
      } else if (e.key === '0') {
        setZoom(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [payload, onClose]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!payload || !canvas) return;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const distance = Math.hypot(dx, dy);
        if (distance > 0) {
          pinchStateRef.current = {
            distance,
            zoom: zoomRef.current,
          };
          setIsPinching(true);
        }
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && pinchStateRef.current) {
        // Prevent the mobile browser from zooming the entire page/modal chrome
        e.preventDefault();
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const currentDistance = Math.hypot(dx, dy);
        const nextZoom = calculatePinchZoom(
          pinchStateRef.current.zoom,
          pinchStateRef.current.distance,
          currentDistance,
          MIN_ZOOM,
          MAX_ZOOM
        );
        setZoom(nextZoom);
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (pinchStateRef.current && e.touches.length < 2) {
        pinchStateRef.current = null;
        lastPinchEndRef.current = Date.now();
        setIsPinching(false);
      }
    };

    const handleSafariGesture = (e: Event) => {
      e.preventDefault();
    };

    canvas.addEventListener('touchstart', handleTouchStart, { passive: true });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    canvas.addEventListener('touchend', handleTouchEnd, { passive: true });
    canvas.addEventListener('touchcancel', handleTouchEnd, { passive: true });
    canvas.addEventListener('gesturestart', handleSafariGesture, { passive: false });
    canvas.addEventListener('gesturechange', handleSafariGesture, { passive: false });

    return () => {
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
      canvas.removeEventListener('touchcancel', handleTouchEnd);
      canvas.removeEventListener('gesturestart', handleSafariGesture);
      canvas.removeEventListener('gesturechange', handleSafariGesture);
    };
  }, [payload]);

  if (!payload) {
    return null;
  }

  const { asset, resolvedSrc } = payload;
  const isZoomedIn = zoom > 1;
  const isZoomedOut = zoom < 1;
  const zoomPercent = Math.round(zoom * 100);

  const zoomIn = () => setZoom((z) => Math.min(MAX_ZOOM, Math.round((z + ZOOM_STEP) * 100) / 100));
  const zoomOut = () => setZoom((z) => Math.max(MIN_ZOOM, Math.round((z - ZOOM_STEP) * 100) / 100));

  const toggleImageZoom = () => {
    if (Date.now() - lastPinchEndRef.current < 300) {
      return;
    }
    setZoom((z) => (z > 1 ? 1 : 1.75));
  };

  const commitZoomInput = () => {
    const nextZoom = parseZoomPercent(zoomInput, zoom, MIN_ZOOM * 100, MAX_ZOOM * 100);
    setZoom(nextZoom);
    setZoomInput(String(Math.round(nextZoom * 100)));
  };

  const handleZoomSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    commitZoomInput();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Visual preview: ${asset.alt}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B161B]/90 p-0 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#0B161B] text-[#F4F6F7] sm:h-auto sm:max-h-[92vh] sm:max-w-6xl sm:rounded-xl sm:border sm:border-[#1C343D]"
      >
        {/* Floating close button on top right */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close visual preview"
          className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#2C4B57] bg-[#102026]/95 text-[#F4F6F7] shadow-md backdrop-blur-sm transition-colors hover:border-[#0F4C5C] hover:bg-[#0F4C5C] sm:h-9 sm:w-9 sm:border-[#1C343D] cursor-pointer"
        >
          <X className="h-5 w-5 sm:h-4 sm:w-4" aria-hidden="true" />
        </button>

        {/* Media canvas with two-finger pinch-to-zoom and single-finger pan */}
        <div
          ref={canvasRef}
          className={`flex min-h-0 flex-1 overflow-auto overscroll-contain touch-pan-x touch-pan-y bg-[#0B161B] p-3 pt-14 sm:p-6 ${
            isZoomedIn ? 'items-start justify-start' : 'items-center justify-center'
          }`}
        >
          {resolvedSrc ? (
            <img
              src={resolvedSrc}
              alt={asset.alt}
              referrerPolicy="no-referrer"
              onClick={toggleImageZoom}
              title={isZoomedIn ? 'Tap or click to reset zoom' : 'Tap or click to zoom in'}
              style={
                isZoomedIn
                  ? { width: `${zoomPercent}%`, maxWidth: 'none', maxHeight: 'none' }
                  : isZoomedOut
                    ? { maxHeight: `${Math.round(zoom * 72)}vh` }
                    : undefined
              }
              className={`rounded-lg border border-[#1C343D] object-contain select-none touch-pan-x touch-pan-y ${
                isPinching ? '' : 'transition-[width,max-height] duration-150'
              } ${
                isZoomedIn
                  ? 'h-auto cursor-zoom-out'
                  : 'max-h-[68dvh] w-auto max-w-full cursor-zoom-in sm:max-h-[78vh]'
              }`}
            />
          ) : (
            <div className="w-full max-w-3xl overflow-hidden rounded-lg border border-[#1C343D]">
              <PlaceholderSchematic variant={asset.variant} />
            </div>
          )}
        </div>

        {/* Caption & zoom slider controls */}
        <div className="flex flex-col gap-3 border-t border-[#1C343D] bg-[#102026] px-4 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-5 sm:py-3">
          <p className="min-w-0 flex-1 text-xs leading-relaxed text-[#EBF0F2] sm:text-sm">
            {asset.caption}
          </p>

          {resolvedSrc && (
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:shrink-0 sm:flex-row sm:items-center sm:gap-3">
              {/* Mobile tactile zoom slider row */}
              <div className="flex items-center gap-1.5 sm:hidden">
                <button
                  type="button"
                  onClick={zoomOut}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label="Zoom out"
                  title="Zoom out"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#8EB3BF] transition-colors active:bg-[#1C343D] active:text-white disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ZoomOut className="h-4 w-4" aria-hidden="true" />
                </button>
                <input
                  type="range"
                  min={MIN_ZOOM * 100}
                  max={MAX_ZOOM * 100}
                  step={5}
                  value={zoomPercent}
                  aria-label="Zoom level"
                  onChange={(e) => setZoom(Number(e.target.value) / 100)}
                  className="h-2.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-lg bg-[#1C343D] accent-[#2EA3B7]"
                />
                <button
                  type="button"
                  onClick={zoomIn}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label="Zoom in"
                  title="Zoom in"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#8EB3BF] transition-colors active:bg-[#1C343D] active:text-white disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Mobile second row: gesture hint + editable % + Fit reset */}
              <div className="flex items-center justify-between gap-2 sm:hidden">
                <span className="text-[11px] text-[#8EB3BF]">
                  Pinch, tap image, or slide to zoom
                </span>
                <div className="flex items-center gap-1.5">
                  <form
                    onSubmit={handleZoomSubmit}
                    className="inline-flex h-9 items-center rounded-lg border border-[#2C4B57] bg-[#0B161B] px-2.5 focus-within:border-[#2EA3B7]"
                  >
                    <input
                      type="text"
                      inputMode="numeric"
                      aria-label="Zoom percentage"
                      title="Type a zoom percentage (50–300%) and press Enter"
                      value={zoomInput}
                      onChange={(e) => setZoomInput(e.target.value.replace(/[^0-9%]/g, ''))}
                      onFocus={(e) => e.currentTarget.select()}
                      onBlur={commitZoomInput}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') {
                          e.stopPropagation();
                          setZoomInput(String(zoomPercent));
                          e.currentTarget.blur();
                        }
                      }}
                      className="w-10 bg-transparent text-right font-mono text-xs text-[#EBF0F2] focus:outline-none"
                    />
                    <span className="ml-0.5 select-none font-mono text-xs text-[#8EB3BF]">%</span>
                  </form>
                  {zoom !== 1 && (
                    <button
                      type="button"
                      onClick={() => setZoom(1)}
                      aria-label="Reset zoom to 100%"
                      className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#2C4B57] bg-[#0F4C5C] px-2.5 text-xs font-medium text-white transition-colors active:bg-[#0B3B48] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Fit</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Desktop zoom slider + editable % + reset */}
              <div className="hidden sm:flex sm:items-center sm:gap-2.5">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={zoomOut}
                    disabled={zoom <= MIN_ZOOM}
                    aria-label="Zoom out"
                    title="Zoom out (-15%)"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#8EB3BF] transition-colors hover:bg-[#1C343D] hover:text-white disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <input
                    type="range"
                    min={MIN_ZOOM * 100}
                    max={MAX_ZOOM * 100}
                    step={5}
                    value={zoomPercent}
                    aria-label="Zoom level"
                    onChange={(e) => setZoom(Number(e.target.value) / 100)}
                    className="h-1.5 w-32 cursor-pointer appearance-none rounded-lg bg-[#1C343D] accent-[#2EA3B7] md:w-40"
                  />
                  <button
                    type="button"
                    onClick={zoomIn}
                    disabled={zoom >= MAX_ZOOM}
                    aria-label="Zoom in"
                    title="Zoom in (+15%)"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#8EB3BF] transition-colors hover:bg-[#1C343D] hover:text-white disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <form
                  onSubmit={handleZoomSubmit}
                  className="inline-flex h-8 items-center rounded-md border border-[#1C343D] bg-[#0B161B] px-2 transition-colors focus-within:border-[#2EA3B7]"
                >
                  <input
                    type="text"
                    inputMode="numeric"
                    aria-label="Zoom percentage"
                    title="Type a zoom percentage (50–300%) and press Enter"
                    value={zoomInput}
                    onChange={(e) => setZoomInput(e.target.value.replace(/[^0-9%]/g, ''))}
                    onFocus={(e) => e.currentTarget.select()}
                    onBlur={commitZoomInput}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') {
                        e.stopPropagation();
                        setZoomInput(String(zoomPercent));
                        e.currentTarget.blur();
                      }
                    }}
                    className="w-9 bg-transparent text-right font-mono text-xs text-[#EBF0F2] focus:outline-none"
                  />
                  <span className="ml-0.5 select-none font-mono text-xs text-[#8EB3BF]">%</span>
                </form>

                {zoom !== 1 && (
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label="Reset zoom to 100%"
                    title="Reset zoom to 100%"
                    className="inline-flex h-8 items-center gap-1 rounded-md border border-[#2C4B57] bg-[#0F4C5C] px-2.5 text-xs font-medium text-white transition-colors hover:bg-[#0B3B48] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Fit</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
