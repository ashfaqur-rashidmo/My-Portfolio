"use client";

import { Logo } from "./logo";

export function Loader({
  visible,
  label,
}: {
  visible: boolean;
  label: string;
}) {
  return (
    <div
      aria-hidden={!visible}
      aria-live="polite"
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-[#080b18] transition-opacity duration-500 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-[0.18]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4f46e5]/20 blur-[100px]" />

      <div className="relative flex flex-col items-center px-6 text-center">
        <div className="relative size-28 sm:size-32">
          <span className="absolute inset-0 rounded-full border border-white/10" />
          <span className="loader-ring absolute inset-0 rounded-full border-2 border-transparent border-t-[#a78bfa] border-r-[#f0abfc]" />
          <span className="absolute inset-3 rounded-full border border-dashed border-white/15" />
          <span className="absolute inset-0 grid place-items-center">
            <Logo size={56} />
          </span>
        </div>

        <p className="loader-shimmer mt-9 font-display text-[13px] font-bold uppercase tracking-[0.42em] sm:text-sm">
          MD. ASHFAQUR RASHID
        </p>

        <div className="mt-5 h-px w-52 overflow-hidden bg-white/15 sm:w-64">
          <span className="loader-bar block h-full w-full bg-gradient-to-r from-[#818cf8] via-[#c4b5fd] to-[#f9a8d4]" />
        </div>

        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.24em] text-white/45 sm:text-[11px]">
          {label}
        </p>
        <p className="mt-10 text-[9px] uppercase tracking-[0.3em] text-white/25">
          Portfolio · Chattogram, Bangladesh
        </p>
      </div>
    </div>
  );
}
