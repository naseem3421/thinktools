import React from "react";
import type { PenMarkType } from "@/config/services";

interface AnimatedMarkProps {
  animated?: boolean;
  delayMs?: number;
}

export function PenTick({ animated = false, delayMs = 200 }: AnimatedMarkProps) {
  return (
    <svg
      viewBox="0 0 24 20"
      className="inline-block w-5 h-4 shrink-0 text-[#C62828] align-middle"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 10.5L9 16.5L21 3.5"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? "pen-draw-path" : undefined}
        style={
          animated
            ? ({
                "--pen-delay": `${delayMs}ms`,
                "--pen-length": 36,
              } as React.CSSProperties)
            : undefined
        }
      />
    </svg>
  );
}

export function PenCross() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="inline-block w-4 h-4 shrink-0 text-[#C62828] mt-1"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PenCircle({
  children,
  animated = false,
  delayMs = 600,
}: {
  children: React.ReactNode;
} & AnimatedMarkProps) {
  return (
    <span className="relative inline-block px-1 -mx-1">
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 120 34"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-1.5 -inset-y-1 w-[calc(100%+12px)] h-[calc(100%+8px)] text-[#C62828]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 7C34 2 90 2 110 10C119 14 117 25 103 28C80 33 26 32 9 24C2 20 3 10 18 6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className={animated ? "pen-draw-path" : undefined}
          style={
            animated
              ? ({
                  "--pen-delay": `${delayMs}ms`,
                  "--pen-length": 280,
                } as React.CSSProperties)
              : undefined
          }
        />
      </svg>
    </span>
  );
}

export function PenUnderline({
  children,
  animated = false,
  delayMs = 800,
}: {
  children: React.ReactNode;
} & AnimatedMarkProps) {
  return (
    <span className="relative inline-block pb-0.5">
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 140 12"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 -bottom-1 w-full h-2.5 text-[#C62828]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 7.5C38 4 98 3.5 138 7"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          className={animated ? "pen-draw-path" : undefined}
          style={
            animated
              ? ({
                  "--pen-delay": `${delayMs}ms`,
                  "--pen-length": 150,
                } as React.CSSProperties)
              : undefined
          }
        />
      </svg>
    </span>
  );
}

export function HighlighterMark({
  children,
  animated = false,
  delayMs = 1100,
}: {
  children: React.ReactNode;
} & AnimatedMarkProps) {
  return (
    <span className="relative inline-block px-1 -mx-0.5">
      <span
        aria-hidden="true"
        className={`absolute inset-0 bg-[#FFE36E] rounded-[2px] -rotate-[0.6deg] ${
          animated ? "pen-highlight-mark" : ""
        }`}
        style={
          animated
            ? ({ "--pen-delay": `${delayMs}ms` } as React.CSSProperties)
            : undefined
        }
      />
      <span className="relative z-10">{children}</span>
    </span>
  );
}

export function MarkedText({
  text,
  mark,
  markTarget,
  animated = false,
  delayMs = 500,
}: {
  text: string;
  mark: PenMarkType;
  markTarget?: string;
  animated?: boolean;
  delayMs?: number;
}) {
  if (!markTarget || mark === "none" || mark === "tick") {
    return <>{text}</>;
  }

  const index = text.indexOf(markTarget);
  if (index === -1) {
    return <>{text}</>;
  }

  const before = text.slice(0, index);
  const target = text.slice(index, index + markTarget.length);
  const after = text.slice(index + markTarget.length);

  let wrapped: React.ReactNode = target;
  if (mark === "circle") {
    wrapped = (
      <PenCircle animated={animated} delayMs={delayMs}>
        {target}
      </PenCircle>
    );
  } else if (mark === "underline") {
    wrapped = (
      <PenUnderline animated={animated} delayMs={delayMs}>
        {target}
      </PenUnderline>
    );
  } else if (mark === "highlight") {
    wrapped = (
      <HighlighterMark animated={animated} delayMs={delayMs}>
        {target}
      </HighlighterMark>
    );
  }

  return (
    <>
      {before}
      {wrapped}
      {after}
    </>
  );
}

export function ElevationSketch() {
  return (
    <div className="mb-4 rounded-sm border border-[#E4E9ED] bg-[#FAFBFC] p-3">
      <svg
        viewBox="0 0 380 210"
        className="w-full h-auto"
        fill="none"
        role="img"
        aria-label="Line sketch of a two-storey house front with red-pen notes"
      >
        {/* Ground line */}
        <line x1="20" y1="184" x2="356" y2="184" stroke="#1B2A3A" strokeWidth="1.6" />

        {/* Main two-storey outline */}
        <rect x="64" y="64" width="212" height="120" stroke="#1B2A3A" strokeWidth="1.8" />
        {/* Floor slab line */}
        <line x1="64" y1="124" x2="276" y2="124" stroke="#1B2A3A" strokeWidth="1.4" />
        {/* Parapet */}
        <rect x="64" y="52" width="144" height="12" stroke="#1B2A3A" strokeWidth="1.4" />
        {/* Staircase headroom on right */}
        <rect x="208" y="30" width="68" height="34" stroke="#1B2A3A" strokeWidth="1.6" />

        {/* Ground floor door + two windows */}
        <rect x="86" y="138" width="28" height="46" stroke="#1B2A3A" strokeWidth="1.4" />
        <circle cx="109" cy="162" r="1.5" fill="#1B2A3A" />
        <rect x="134" y="142" width="38" height="24" stroke="#1B2A3A" strokeWidth="1.3" />
        <line x1="153" y1="142" x2="153" y2="166" stroke="#1B2A3A" strokeWidth="1" />
        <rect x="198" y="142" width="44" height="24" stroke="#1B2A3A" strokeWidth="1.3" />
        <line x1="220" y1="142" x2="220" y2="166" stroke="#1B2A3A" strokeWidth="1" />

        {/* First floor two windows + balcony railing on right */}
        <rect x="86" y="80" width="38" height="24" stroke="#1B2A3A" strokeWidth="1.3" />
        <line x1="105" y1="80" x2="105" y2="104" stroke="#1B2A3A" strokeWidth="1" />
        <rect x="142" y="80" width="38" height="24" stroke="#1B2A3A" strokeWidth="1.3" />
        <line x1="161" y1="80" x2="161" y2="104" stroke="#1B2A3A" strokeWidth="1" />

        {/* Balcony railing on right */}
        <rect x="196" y="96" width="80" height="28" stroke="#1B2A3A" strokeWidth="1.4" />
        <line x1="212" y1="96" x2="212" y2="124" stroke="#1B2A3A" strokeWidth="1" />
        <line x1="228" y1="96" x2="228" y2="124" stroke="#1B2A3A" strokeWidth="1" />
        <line x1="244" y1="96" x2="244" y2="124" stroke="#1B2A3A" strokeWidth="1" />
        <line x1="260" y1="96" x2="260" y2="124" stroke="#1B2A3A" strokeWidth="1" />

        {/* Red-pen note 1: Sloped roof here? pointing at staircase headroom */}
        <text x="278" y="20" fill="#C62828" className="font-kalam" fontSize="13">
          Sloped roof here?
        </text>
        <path
          d="M286 25C276 26 266 29 258 34"
          stroke="#C62828"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M262 30L257 35L264 36" stroke="#C62828" strokeWidth="1.5" strokeLinecap="round" />

        {/* Red-pen note 2: Grey cladding pointing at left wall */}
        <text x="6" y="92" fill="#C62828" className="font-kalam" fontSize="13">
          Grey
        </text>
        <text x="6" y="106" fill="#C62828" className="font-kalam" fontSize="13">
          cladding
        </text>
        <path
          d="M46 98C55 98 61 95 66 91"
          stroke="#C62828"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M61 89L67 90L63 95" stroke="#C62828" strokeWidth="1.5" strokeLinecap="round" />

        {/* Red-pen note 3: Wood slats pointing at balcony */}
        <text x="288" y="114" fill="#C62828" className="font-kalam" fontSize="13">
          Wood slats
        </text>
        <path
          d="M285 110C276 110 269 111 262 112"
          stroke="#C62828"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M267 108L261 112L267 115" stroke="#C62828" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
