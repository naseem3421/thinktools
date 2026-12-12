import React from "react";
import type { SampleRow } from "@/config/services";
import { ElevationSketch } from "./PenMarks";

interface SampleSheetProps {
  title: string;
  subtitle?: string;
  rows: SampleRow[];
  totalRow?: SampleRow;
  insertionNote?: string;
  caption?: string;
  hasElevationSketch?: boolean;
}

export default function SampleSheet({
  title,
  subtitle,
  rows,
  totalRow,
  insertionNote,
  caption,
  hasElevationSketch = false,
}: SampleSheetProps) {
  return (
    <div>
      <div className="bg-white border border-slate-200 rounded-2xl shadow-md p-5 sm:p-6 text-slate-900">
        {/* Card Header */}
        <div className="flex items-center justify-between gap-3 pb-3.5 mb-3.5 border-b border-slate-200">
          <div>
            <span className="inline-block rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 mb-1">
              Sample output
            </span>
            <p className="font-heading text-base sm:text-lg font-extrabold text-slate-950">
              {title}
            </p>
          </div>
          {subtitle && (
            <p className="text-xs font-medium text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 shrink-0">
              {subtitle}
            </p>
          )}
        </div>

        {/* Optional elevation sketch */}
        {hasElevationSketch && <ElevationSketch />}

        {/* Rows */}
        <div className="divide-y divide-slate-100">
          {rows.map((row, idx) => {
            const hasFlag = Boolean(row.note) || row.mark === "circle" || row.mark === "highlight" || row.mark === "underline";
            return (
              <div key={`${row.item}-${idx}`} className="py-2.5">
                <div className="flex items-start justify-between gap-4 text-sm leading-snug">
                  <div className="text-slate-800 font-medium">{row.item}</div>
                  <div className="shrink-0 text-right font-bold text-slate-950 flex items-center gap-1.5">
                    {row.value ? (
                      <span
                        className={
                          row.mark === "highlight"
                            ? "bg-amber-100 text-amber-950 px-1.5 py-0.5 rounded"
                            : undefined
                        }
                      >
                        {row.value}
                      </span>
                    ) : null}
                    {row.mark === "tick" && (
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold"
                      >
                        ✓
                      </span>
                    )}
                  </div>
                </div>
                {row.note && (
                  <p
                    className={`mt-1.5 inline-block rounded-md px-2 py-0.5 text-xs font-medium ${
                      hasFlag
                        ? "bg-amber-50 text-amber-900 border border-amber-200"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    Note: {row.note}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Optional missing-item callout */}
        {insertionNote && (
          <div className="mt-2 py-2 px-3 rounded-xl bg-amber-50 border border-amber-200">
            <p className="text-xs font-semibold text-amber-900">
              {insertionNote.replace(/^\^\s*/, "Missing item flagged: ")}
            </p>
          </div>
        )}

        {/* Optional total row */}
        {totalRow && (
          <div className="pt-3.5 mt-3 border-t border-slate-200">
            <div className="flex items-baseline justify-between gap-4 font-extrabold text-base text-slate-950">
              <span>{totalRow.item}</span>
              <span>{totalRow.value}</span>
            </div>
            {totalRow.note && (
              <p className="mt-1.5 inline-block rounded-md bg-amber-50 border border-amber-200 px-2 py-0.5 text-xs font-medium text-amber-900">
                Note: {totalRow.note}
              </p>
            )}
          </div>
        )}
      </div>

      {caption && (
        <p className="mt-3 text-xs sm:text-sm text-slate-500 leading-relaxed">
          {caption}
        </p>
      )}
    </div>
  );
}
