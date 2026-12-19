"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Check,
  Plus,
  ArrowRight,
  ArrowLeft,
  FileSpreadsheet,
  AlertCircle,
  Eye,
  EyeOff,
  Maximize2
} from "lucide-react";
import { ReelVideo, REEL_VIDEOS, HOMEOWNER_ADDON_IDS, CONTRACTOR_ADDON_IDS } from "@/data/products";

interface ReelPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeReelId: string;
  onSelectReel: (reelId: string) => void;
  selectedAddonIds: string[];
  onToggleAddon: (addonId: string) => void;
  onOpenCheckout: () => void;
  targetAudience?: "homeowner" | "contractor";
}

export default function ReelPreviewModal({
  isOpen,
  onClose,
  activeReelId,
  onSelectReel,
  selectedAddonIds,
  onToggleAddon,
  onOpenCheckout,
  targetAudience
}: ReelPreviewModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(false); // Volume always ON by default
  const [progress, setProgress] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(294); // Default 4m 54s
  const [videoError, setVideoError] = useState<boolean>(false);
  const [showCenterIcon, setShowCenterIcon] = useState<boolean>(false);
  const [showControls, setShowControls] = useState<boolean>(false); // Texts around OFF by default

  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [showOverlayControls, setShowOverlayControls] = useState(true);
  const hideControlsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const revealControls = () => {
    setShowOverlayControls(true);
    if (hideControlsTimerRef.current) clearTimeout(hideControlsTimerRef.current);
    hideControlsTimerRef.current = setTimeout(() => {
      setShowOverlayControls(false);
    }, 3000);
  };

  useEffect(() => {
    if (isOpen) {
      revealControls();
    }
    return () => {
      if (hideControlsTimerRef.current) clearTimeout(hideControlsTimerRef.current);
    };
  }, [isOpen, activeReelId]);

  const handleClose = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    onClose();
  };

  // When viewing add-ons, 40 sheets (main calculator) is completely removed from the add-on player
  const isMainProductReel = activeReelId === "main-calculator";
  const isHomeownerReel =
    targetAudience === "homeowner" || HOMEOWNER_ADDON_IDS.includes(activeReelId);
  const isContractorReel =
    targetAudience === "contractor" || CONTRACTOR_ADDON_IDS.includes(activeReelId);

  const reelList = isMainProductReel
    ? [REEL_VIDEOS["main-calculator"]].filter(Boolean)
    : isHomeownerReel
    ? HOMEOWNER_ADDON_IDS.map((id) => REEL_VIDEOS[id]).filter(Boolean)
    : isContractorReel
    ? CONTRACTOR_ADDON_IDS.map((id) => REEL_VIDEOS[id]).filter(Boolean)
    : Object.values(REEL_VIDEOS).filter((r) => !r.isMainProduct);

  const currentIndex = reelList.findIndex((r) => r.id === activeReelId);
  const currentReel = reelList[currentIndex] || reelList[0] || REEL_VIDEOS["main-calculator"];
  const [videoSrc, setVideoSrc] = useState<string>(currentReel ? currentReel.src : "");

  const ADDON_SHORT_TITLES: Record<string, string> = {
    "site-expense-profit-tracker": "Site Expense",
    "labour-attendance-weekly-wage-sheet": "Labour & Wage",
    "payment-collection-tracker": "Payment Tracker",
    "house-budget-expense-tracker": "House Budget",
    "stage-payment-planner": "Payment Plan",
    "stage-quality-checklist": "Quality Check"
  };

  const showControlsTemporarily = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3500);
    }
  };

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + reelList.length) % reelList.length;
    onSelectReel(reelList[prevIndex].id);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % reelList.length;
    onSelectReel(reelList[nextIndex].id);
  };

  const togglePlayPause = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
      setShowControls(false);
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
      setShowControls(true);
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    }
    setShowCenterIcon(true);
    setTimeout(() => setShowCenterIcon(false), 500);
  };

  // Body scroll lock and player defaults when it opens
  useEffect(() => {
    if (!isOpen) return;

    // When player opens: texts around are OFF and volume is ON
    setShowControls(false);
    setIsMuted(false);

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  // Keyboard controls. Re-subscribed on every render so the arrows act on the current video.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === " ") {
        e.preventDefault();
        togglePlayPause();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  // Reset video state on reel switch or open
  useEffect(() => {
    if (!isOpen) return;
    setVideoError(false);
    setVideoSrc(currentReel.src);
    setProgress(0);
    setIsPlaying(true);
    setShowControls(false); // keep surrounding texts OFF
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);

    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.muted = false; // Volume always ON
      videoRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsMuted(false);
        })
        .catch(() => {
          // If browser policy requires user gesture for audio, temporarily mute to start playback,
          // then auto-unmute on the very first touch/click
          if (videoRef.current) {
            videoRef.current.muted = true;
            setIsMuted(true);
            videoRef.current
              .play()
              .then(() => {
                setIsPlaying(true);
                // Attempt to auto-unmute on first user touch/click anywhere in window
                const unmuteOnUserAction = () => {
                  if (videoRef.current) {
                    videoRef.current.muted = false;
                    setIsMuted(false);
                  }
                  window.removeEventListener("pointerdown", unmuteOnUserAction);
                  window.removeEventListener("touchstart", unmuteOnUserAction);
                  window.removeEventListener("click", unmuteOnUserAction);
                };
                window.addEventListener("pointerdown", unmuteOnUserAction, { once: true });
                window.addEventListener("touchstart", unmuteOnUserAction, { once: true });
                window.addEventListener("click", unmuteOnUserAction, { once: true });
              })
              .catch(() => setIsPlaying(false));
          }
        });
    }
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, [activeReelId, isOpen, currentReel.src]);


  const handleVideoError = () => {
    if (videoSrc === currentReel.src && !videoSrc.endsWith(".mp4.mp4")) {
      // Auto-fallback: Windows frequently appends an extra .mp4
      setVideoSrc(`${currentReel.src}.mp4`);
    } else {
      setVideoError(true);
    }
  };

  if (!isOpen || !currentReel) return null;

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    const newMuted = !videoRef.current.muted;
    videoRef.current.muted = newMuted;
    setIsMuted(newMuted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const dur = videoRef.current.duration;
    setCurrentTime(current);
    if (dur > 0) {
      setDuration(dur);
      setProgress((current / dur) * 100);
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!videoRef.current || !videoRef.current.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickX / rect.width));
    videoRef.current.currentTime = percentage * videoRef.current.duration;
    setProgress(percentage * 100);
  };

  const isAddonInCart = currentReel.addonId
    ? selectedAddonIds.includes(currentReel.addonId)
    : false;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className={`fixed inset-0 z-[60] flex items-center justify-center ${
        isMainProductReel ? "p-0 sm:p-4 bg-black sm:bg-slate-950/95" : "p-1 sm:p-4 bg-slate-950/92"
      } backdrop-blur-md animate-in fade-in duration-200`}
      onClick={handleClose}
      onTouchStart={revealControls}
      onMouseMove={revealControls}
    >
      {/* Outer Wrapper centering player and exterior controls */}
      <div
        className={`relative flex flex-col items-center justify-center ${
          isMainProductReel ? "w-full h-[100dvh] sm:h-auto sm:w-[min(94vw,1100px)]" : ""
        }`}
        onClick={(e) => {
          e.stopPropagation();
          revealControls();
        }}
      >
        {/* Close Button (shows on touch/tap/move, always easy to tap at top-right) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleClose();
          }}
          aria-label="Close video player"
          className={`fixed sm:absolute top-4 right-4 sm:-top-12 sm:-right-2 z-[70] p-2.5 sm:p-2 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white transition-all duration-200 cursor-pointer border border-white/25 shadow-xl hover:scale-110 flex items-center justify-center ${
            showOverlayControls ? "opacity-100" : "opacity-0 pointer-events-none sm:opacity-100 sm:pointer-events-auto"
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Side Nav Arrows (Desktop - Placed outside 9:16 frame, only when multiple reels exist) */}
        {reelList.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reel"
              className="hidden md:flex absolute -left-14 top-1/2 -translate-y-1/2 z-[60] p-2.5 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white border border-white/20 transition-all cursor-pointer shadow-xl hover:scale-110"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reel"
              className="hidden md:flex absolute -right-14 top-1/2 -translate-y-1/2 z-[60] p-2.5 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white border border-white/20 transition-all cursor-pointer shadow-xl hover:scale-110"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* REELS CONTAINER: FULLSCREEN 16:9 FOR MAIN PRODUCT DEMO, 9:16 FOR ADDONS */}
        <div
          className={`relative ${
            isMainProductReel
              ? "w-full h-full sm:h-auto sm:aspect-video sm:w-[min(94vw,1100px)] sm:max-h-[82vh] rounded-none sm:rounded-3xl"
              : "aspect-[9/16] h-[min(90vh,760px)] w-auto max-w-[94vw] rounded-2xl sm:rounded-3xl"
          } bg-black overflow-hidden shadow-2xl ring-1 ring-white/15 flex items-center justify-center select-none`}
        >
          {/* Top Video Progress & Scrub Bar (For 9:16 Addon reels only; 5-min demo uses dedicated playing bar below) */}
          {!isMainProductReel && (
            <div
              onClick={handleSeek}
              className="absolute top-0 left-0 right-0 h-3 z-30 cursor-pointer group flex items-start"
              title="Click to jump forward/back"
            >
              <div className="w-full h-1 group-hover:h-2 bg-white/20 transition-all">
                <div
                  className="h-full bg-amber-400 transition-all duration-100 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Top Floating Controls Bar */}
          <div
            className={`absolute top-2.5 left-2.5 right-2.5 z-30 flex items-center justify-between text-white transition-opacity duration-300 ${
              showControls ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs shadow-md">
              <span className="font-black text-amber-400 font-mono text-[11px]">
                {currentReel.priceTag}
              </span>
              <span className="text-white/30">|</span>
              <span className="font-semibold text-slate-200 text-[11px] truncate max-w-[130px] sm:max-w-[190px]">
                {currentReel.title}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Eye toggle to instantly hide/reveal overlays so zero content is blocked */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowControls((prev) => !prev);
                }}
                className="p-1.5 rounded-full bg-black/60 hover:bg-black/85 text-slate-200 hover:text-white backdrop-blur-md border border-white/10 transition-colors cursor-pointer shadow-md"
                title="Hide overlay to view full video"
              >
                <EyeOff className="w-4 h-4" />
              </button>

              {/* Mute toggle */}
              <button
                type="button"
                onClick={toggleMute}
                className="p-1.5 rounded-full bg-black/60 hover:bg-black/85 text-white backdrop-blur-md border border-white/10 transition-colors cursor-pointer shadow-md"
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-slate-300" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
              </button>

              {/* Mobile Close Button */}
              <button
                type="button"
                onClick={handleClose}
                className="p-1.5 rounded-full bg-black/60 hover:bg-black/85 text-white backdrop-blur-md border border-white/10 transition-colors cursor-pointer md:hidden shadow-md"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Persistent Eye Toggle when controls are hidden */}
          {!showControls && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowControls(true);
              }}
              className="absolute top-2.5 right-2.5 z-30 p-1.5 rounded-full bg-black/40 hover:bg-black/75 text-white/80 hover:text-white backdrop-blur-xs border border-white/10 transition-opacity animate-in fade-in cursor-pointer"
              title="Show info & controls"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Full-bleed 9:16 Video Area */}
          <div
            className="w-full h-full flex items-center justify-center cursor-pointer bg-black"
            onClick={togglePlayPause}
          >
            {videoError ? (
              <div className="px-6 text-center text-slate-300 space-y-3 max-w-xs">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <FileSpreadsheet className="w-7 h-7" />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold font-mono">
                    <Sparkles className="w-3 h-3" /> Reel Ready
                  </span>
                  <h4 className="text-sm font-bold text-white mt-1.5">
                    {currentReel.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                    {currentReel.subtitle}
                  </p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[10px] text-slate-400 font-mono text-left">
                  <span>File: </span>
                  <span className="text-emerald-400 break-all">{currentReel.src}</span>
                </div>
              </div>
            ) : (
              <video
                ref={videoRef}
                src={videoSrc}
                playsInline
                autoPlay
                loop
                muted={isMuted}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={() => {
                  if (videoRef.current && videoRef.current.duration > 0) {
                    setDuration(videoRef.current.duration);
                  }
                }}
                onError={handleVideoError}
                className="w-full h-full object-contain bg-black"
              />
            )}

            {/* Tap to Unmute Banner (shows whenever muted so mobile users can tap for audio) */}
            {isMuted && isPlaying && !videoError && (
              <div
                onClick={toggleMute}
                className="absolute top-14 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/85 hover:bg-black text-white text-xs font-semibold backdrop-blur-md border border-amber-400/40 transition-all shadow-xl cursor-pointer hover:scale-105 animate-pulse"
              >
                <VolumeX className="w-4 h-4 text-amber-400" />
                <span>Tap for Audio 🔊</span>
              </div>
            )}

            {/* Center Animated Play/Pause indicator */}
            {showCenterIcon && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
                <div className="p-3.5 rounded-full bg-black/70 text-white backdrop-blur-xs animate-in zoom-in-75 duration-150">
                  {isPlaying ? (
                    <Play className="w-7 h-7 fill-current ml-0.5" />
                  ) : (
                    <Pause className="w-7 h-7 fill-current" />
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Floating Reel Switcher & Action Bar - ONLY for Add-on Reels (!isMainProductReel) so 5-min video captions are NEVER covered */}
          {!isMainProductReel && (
            <div
              className="absolute bottom-3 left-2.5 right-2.5 z-30 space-y-2 pointer-events-auto select-none"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Reel Switcher Pills (Only shown for the 3 Add-on tools; 40 Sheets is excluded) */}
              {reelList.length > 1 && (
                <div className="flex items-center justify-center gap-1 overflow-x-auto p-1 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 scrollbar-none shadow-lg">
                  {reelList.map((reel) => {
                    const isActive = reel.id === activeReelId;
                    const label = ADDON_SHORT_TITLES[reel.id] || reel.title;
                    return (
                      <button
                        key={reel.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectReel(reel.id);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-tight whitespace-nowrap transition-all cursor-pointer ${
                          isActive
                            ? "bg-amber-500 text-slate-950 shadow-sm"
                            : "text-slate-300 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        {label} ({reel.priceTag})
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Bottom Row: BACK button to close player + Action CTA */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClose();
                  }}
                  className="py-2.5 px-3.5 sm:px-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white font-black text-xs min-[360px]:text-sm flex items-center justify-center gap-1.5 border border-white/20 shadow-xl backdrop-blur-md transition-all cursor-pointer hover:scale-105 active:scale-95 shrink-0"
                  aria-label="Close video player and go back"
                >
                  <ArrowLeft className="w-4 h-4 text-amber-400 stroke-[2.5]" />
                  <span>BACK</span>
                </button>

                {currentReel.addonId ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleAddon(currentReel.addonId!);
                    }}
                    className={`flex-1 py-2.5 px-3 rounded-xl font-black text-xs min-[360px]:text-sm flex items-center justify-center gap-1.5 shadow-xl shadow-black/50 transition-all cursor-pointer hover:scale-[1.02] active:scale-95 truncate ${
                      isAddonInCart
                        ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                        : "bg-amber-500 hover:bg-amber-400 text-slate-950"
                    }`}
                  >
                    {isAddonInCart ? (
                      <>
                        <Check className="w-4 h-4 stroke-[3] shrink-0" />
                        <span className="truncate">
                          <span className="hidden min-[380px]:inline">✓ Added to Order (₹99)</span>
                          <span className="min-[380px]:hidden">✓ Added (₹99)</span>
                        </span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 stroke-[3] shrink-0" />
                        <span className="truncate">
                          <span className="hidden min-[380px]:inline">+ Add to Order (₹99)</span>
                          <span className="min-[380px]:hidden">+ Add (₹99)</span>
                        </span>
                      </>
                    )}
                  </button>
                ) : null}
              </div>
            </div>
          )}
        </div>

        {/* Two Yellow Action/Hint Boxes Directly Under Video (Never covers video captions) */}
        {isMainProductReel && (
          <div
            className="w-full mt-2 grid grid-cols-2 gap-2 select-none pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Yellow Box 1: Pinch to Zoom on video */}
            <div className="px-2.5 py-1.5 rounded-xl bg-amber-400 border-2 border-amber-300 text-slate-950 text-[10px] min-[360px]:text-[11px] sm:text-xs font-black flex items-center justify-center gap-1.5 shadow-md text-center leading-tight">
              <span>🤏</span>
              <span>Pinch to Zoom on video</span>
            </div>

            {/* Yellow Box 2: Clickable Tap for Full Screen */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const vid = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
                if (!vid) return;
                if (vid.requestFullscreen) {
                  vid.requestFullscreen().catch(() => {});
                } else if (vid.webkitEnterFullscreen) {
                  vid.webkitEnterFullscreen();
                }
              }}
              className="px-2.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-95 border-2 border-amber-300 text-slate-950 text-[10px] min-[360px]:text-[11px] sm:text-xs font-black flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-all text-center leading-tight"
            >
              <Maximize2 className="w-3.5 h-3.5 shrink-0 stroke-[2.5]" />
              <span>Tap for Full Screen</span>
            </button>
          </div>
        )}

        {/* DEDICATED DURATION BAR / VIDEO PLAYING BAR (Below the video, above the action buttons) */}
        {isMainProductReel && (
          <div
            className="w-full mt-2 px-3 py-2 rounded-xl bg-slate-900/95 border border-white/15 backdrop-blur-md flex flex-col gap-1.5 shadow-xl select-none pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Interactive Timeline Progress Scrubber */}
            <div
              onClick={handleSeek}
              className="w-full h-3 cursor-pointer group flex items-center"
              title="Click or drag to seek"
            >
              <div className="relative w-full h-1.5 group-hover:h-2.5 rounded-full bg-slate-700/80 overflow-hidden transition-all">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Play Controls + Live Time + Audio */}
            <div className="flex items-center justify-between text-xs text-slate-300">
              <div className="flex items-center gap-3">
                {/* Play/Pause Button */}
                <button
                  type="button"
                  onClick={togglePlayPause}
                  className="p-1 rounded-lg hover:bg-white/10 text-white transition-colors cursor-pointer flex items-center gap-1.5 font-bold"
                  title={isPlaying ? "Pause video" : "Play video"}
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-amber-400 text-amber-400 ml-0.5" />
                  )}
                  <span className="text-[11px] text-amber-400 font-mono font-bold">
                    {isPlaying ? "PAUSE" : "PLAY"}
                  </span>
                </button>

                {/* Duration Display: 01:23 / 04:54 */}
                <div className="font-mono text-[11px] text-slate-300 flex items-center gap-1 font-semibold">
                  <span className="text-white font-bold">{formatTime(currentTime)}</span>
                  <span className="text-slate-500">/</span>
                  <span>{formatTime(duration || 294)}</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {/* Volume / Mute Toggle */}
                <button
                  type="button"
                  onClick={toggleMute}
                  className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/5 hover:bg-white/15 text-slate-200 hover:text-white transition-colors cursor-pointer"
                  title={isMuted ? "Unmute audio" : "Mute audio"}
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-rose-400" />
                      <span className="text-[10px] font-bold text-rose-300 hidden min-[360px]:inline">MUTED</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-[10px] font-bold text-emerald-300 hidden min-[360px]:inline">AUDIO ON</span>
                    </>
                  )}
                </button>

                {/* Native Fullscreen Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const vid = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
                    if (!vid) return;
                    if (vid.requestFullscreen) {
                      vid.requestFullscreen().catch(() => {});
                    } else if (vid.webkitEnterFullscreen) {
                      vid.webkitEnterFullscreen();
                    }
                  }}
                  className="flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 text-amber-300 transition-colors cursor-pointer"
                  title="Full Screen"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-bold hidden sm:inline">FULL SCREEN</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* EXTERNAL ACTION BAR (Placed BELOW the duration bar) */}
        {isMainProductReel && (
          <div
            className="w-full mt-2 flex items-center gap-2.5 pointer-events-auto select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleClose();
              }}
              className="py-2.5 px-3.5 sm:px-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white font-black text-xs min-[360px]:text-sm flex items-center justify-center gap-1.5 border border-white/20 shadow-xl backdrop-blur-md transition-all cursor-pointer hover:scale-105 active:scale-95 shrink-0"
              aria-label="Close video player and go back"
            >
              <ArrowLeft className="w-4 h-4 text-amber-400 stroke-[2.5]" />
              <span>BACK</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleClose();
                onOpenCheckout();
              }}
              className="flex-1 py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs min-[360px]:text-sm flex items-center justify-center gap-2 shadow-xl shadow-amber-500/25 transition-all cursor-pointer hover:scale-[1.01] active:scale-95 truncate"
            >
              <span className="truncate">
                <span className="hidden min-[380px]:inline">Get Construction Calculator Pro — ₹299</span>
                <span className="min-[380px]:hidden">Get Calculator — ₹299</span>
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
