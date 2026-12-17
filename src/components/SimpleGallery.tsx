"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { CALCULATOR_SCREENSHOTS } from "@/components/CalculatorGallery";

const QUICK_GROUPS = [
  { id: "start", label: "Setup" },
  { id: "measure", label: "Measurements" },
  { id: "budget", label: "BOQ & Budget" },
  { id: "track", label: "Site Trackers" },
  { id: "rates", label: "Rates" },
  { id: "overview", label: "Client Reports" },
] as const;

function getTouchDistance(t1: React.Touch, t2: React.Touch) {
  const dx = t1.clientX - t2.clientX;
  const dy = t1.clientY - t2.clientY;
  return Math.hypot(dx, dy);
}

export default function SimpleGallery({
  onUnlockClick,
}: {
  onUnlockClick?: () => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  // Lightbox pinch-to-zoom & pan state
  const [zoomScale, setZoomScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const pinchStartDist = useRef<number | null>(null);
  const pinchStartScale = useRef<number>(1);
  const panStart = useRef<{ x: number; y: number } | null>(null);

  const pointerStartX = useRef<number | null>(null);
  const didSwipe = useRef(false);

  const current = CALCULATOR_SCREENSHOTS[activeIndex] || CALCULATOR_SCREENSHOTS[0];
  const total = CALCULATOR_SCREENSHOTS.length;

  const resetZoom = () => {
    setZoomScale(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    resetZoom();
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    resetZoom();
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const onPointerStart = (clientX: number) => {
    pointerStartX.current = clientX;
    didSwipe.current = false;
    setDragOffset(0);
  };

  const onPointerMove = (clientX: number) => {
    if (pointerStartX.current === null) return;
    const diff = clientX - pointerStartX.current;
    if (Math.abs(diff) > 8) {
      didSwipe.current = true;
    }
    setDragOffset(Math.max(-90, Math.min(90, diff)));
  };

  const onPointerEnd = (clientX: number) => {
    if (pointerStartX.current === null) return;
    const diff = clientX - pointerStartX.current;
    if (diff < -30) {
      handleNext();
    } else if (diff > 30) {
      handlePrev();
    }
    pointerStartX.current = null;
    setDragOffset(0);
  };

  // Lightbox touch handler supporting 2-finger pinch-to-zoom + 1-finger pan (when zoomed) or swipe (at 1x)
  const handleLightboxTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      pointerStartX.current = null;
      panStart.current = null;
      pinchStartDist.current = getTouchDistance(e.touches[0], e.touches[1]);
      pinchStartScale.current = zoomScale;
      return;
    }
    if (e.touches.length === 1) {
      if (zoomScale > 1) {
        panStart.current = {
          x: e.touches[0].clientX - pan.x,
          y: e.touches[0].clientY - pan.y,
        };
      } else {
        onPointerStart(e.touches[0].clientX);
      }
    }
  };

  const handleLightboxTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchStartDist.current) {
      const dist = getTouchDistance(e.touches[0], e.touches[1]);
      const nextScale = Math.min(3, Math.max(1, pinchStartScale.current * (dist / pinchStartDist.current)));
      setZoomScale(nextScale);
      if (nextScale <= 1.02) setPan({ x: 0, y: 0 });
      return;
    }
    if (e.touches.length === 1) {
      if (zoomScale > 1 && panStart.current) {
        setPan({
          x: e.touches[0].clientX - panStart.current.x,
          y: e.touches[0].clientY - panStart.current.y,
        });
      } else if (zoomScale === 1) {
        onPointerMove(e.touches[0].clientX);
      }
    }
  };

  const handleLightboxTouchEnd = (e: React.TouchEvent) => {
    if (e.touches.length < 2) {
      pinchStartDist.current = null;
    }
    if (zoomScale > 1) {
      panStart.current = null;
      return;
    }
    if (e.changedTouches.length === 1 && pointerStartX.current !== null) {
      onPointerEnd(e.changedTouches[0].clientX);
    }
  };

  useEffect(() => {
    if (!isLightboxOpen) {
      resetZoom();
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsLightboxOpen(false);
      if (e.key === "ArrowLeft") {
        resetZoom();
        setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
      }
      if (e.key === "ArrowRight") {
        resetZoom();
        setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isLightboxOpen, total]);

  return (
    <>
      <div className="rounded-2xl bg-slate-900 border border-slate-700/80 shadow-2xl overflow-hidden">
        {/* Clean Header */}
        <div className="px-3 sm:px-4 py-2.5 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-400/30 text-amber-300 font-mono text-[11px] font-bold truncate max-w-[180px] sm:max-w-none">
              {current.shortLabel}
            </span>
            <span className="hidden sm:inline text-xs text-slate-300 truncate">{current.categoryLabel}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-mono text-slate-400">
              {activeIndex + 1} / {total}
            </span>
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label="Expand screenshot"
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Swipeable Screenshot Stage (Touch + Mouse Drag) */}
        <div
          onTouchStart={(e) => onPointerStart(e.touches[0].clientX)}
          onTouchMove={(e) => onPointerMove(e.touches[0].clientX)}
          onTouchEnd={(e) => onPointerEnd(e.changedTouches[0].clientX)}
          onMouseDown={(e) => onPointerStart(e.clientX)}
          onMouseMove={(e) => {
            if (pointerStartX.current !== null) onPointerMove(e.clientX);
          }}
          onMouseUp={(e) => onPointerEnd(e.clientX)}
          onMouseLeave={() => {
            pointerStartX.current = null;
            setDragOffset(0);
          }}
          className="relative aspect-[16/10] bg-slate-950 flex items-center justify-center overflow-hidden touch-pan-y select-none group cursor-grab active:cursor-grabbing"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={current.id}
            src={current.imageSrc}
            alt={current.altText}
            width={1280}
            height={800}
            draggable={false}
            style={{
              transform: `translateX(${dragOffset}px)`,
              transition: dragOffset === 0 ? "transform 180ms ease-out" : "none",
            }}
            onClick={() => {
              if (!didSwipe.current) setIsLightboxOpen(true);
            }}
            className="w-full h-full object-contain"
          />

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous screenshot"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-900/85 hover:bg-amber-500 hover:text-slate-950 text-white border border-slate-700 flex items-center justify-center shadow-lg transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next screenshot"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-900/85 hover:bg-amber-500 hover:text-slate-950 text-white border border-slate-700 flex items-center justify-center shadow-lg transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Clean Footer: Headline + 6 Quick-Jump Section Pills */}
        <div className="px-4 py-3 bg-slate-900/95 border-t border-slate-800 space-y-2.5">
          <p className="text-xs sm:text-sm font-semibold text-white leading-snug line-clamp-1">
            {current.headline}
          </p>

          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
            {QUICK_GROUPS.map((group) => {
              const isActive = current.category === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => {
                    const idx = CALCULATOR_SCREENSHOTS.findIndex((s) => s.category === group.id);
                    if (idx !== -1) setActiveIndex(idx);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-amber-500 text-slate-950 font-bold"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Clean Lightbox Modal (Swipe + Pinch-to-Zoom) */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="bg-slate-900 border border-slate-800 rounded-2xl max-w-5xl w-full overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 font-mono text-xs font-bold shrink-0">
                  {current.shortLabel}
                </span>
                <p className="text-xs sm:text-sm font-bold text-white truncate">
                  {current.headline}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const next = Math.max(1, Number((zoomScale - 0.5).toFixed(1)));
                    setZoomScale(next);
                    if (next === 1) setPan({ x: 0, y: 0 });
                  }}
                  aria-label="Zoom out"
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-[11px] font-mono text-slate-300 w-9 text-center">
                  {Math.round(zoomScale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoomScale((s) => Math.min(3, Number((s + 0.5).toFixed(1))))}
                  aria-label="Zoom in"
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                {onUnlockClick && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsLightboxOpen(false);
                      onUnlockClick();
                    }}
                    className="hidden sm:inline-flex ml-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
                  >
                    Get Instant Access
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  aria-label="Close preview"
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              onTouchStart={handleLightboxTouchStart}
              onTouchMove={handleLightboxTouchMove}
              onTouchEnd={handleLightboxTouchEnd}
              onMouseDown={(e) => {
                if (zoomScale === 1) onPointerStart(e.clientX);
              }}
              onMouseMove={(e) => {
                if (zoomScale === 1 && pointerStartX.current !== null) onPointerMove(e.clientX);
              }}
              onMouseUp={(e) => {
                if (zoomScale === 1) onPointerEnd(e.clientX);
              }}
              onMouseLeave={() => {
                pointerStartX.current = null;
                setDragOffset(0);
              }}
              onDoubleClick={() => {
                if (zoomScale > 1) resetZoom();
                else setZoomScale(2);
              }}
              className="relative bg-slate-950 flex items-center justify-center max-h-[75vh] touch-none select-none cursor-grab active:cursor-grabbing overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.imageSrc}
                alt={current.altText}
                draggable={false}
                style={{
                  transform:
                    zoomScale > 1
                      ? `translate(${pan.x}px, ${pan.y}px) scale(${zoomScale})`
                      : `translateX(${dragOffset}px)`,
                  transition:
                    dragOffset === 0 && !pinchStartDist.current ? "transform 160ms ease-out" : "none",
                }}
                className="max-h-[75vh] w-auto object-contain"
              />
              {zoomScale === 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/90 hover:bg-amber-500 hover:text-slate-950 text-white border border-slate-700 flex items-center justify-center shadow-lg cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/90 hover:bg-amber-500 hover:text-slate-950 text-white border border-slate-700 flex items-center justify-center shadow-lg cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
