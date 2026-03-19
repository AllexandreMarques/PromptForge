"use client";

import { usePromptStore, type ReferenceStyle, REFERENCE_LABELS } from "@/store/usePromptStore";

const REFERENCES: { value: ReferenceStyle; desc: string }[] = [
  { value: "vercel", desc: "Developer-first, sharp, monochrome" },
  { value: "linear", desc: "Fluid animations, purple-dark" },
  { value: "raycast", desc: "Keyboard-centric, speed-focused" },
  { value: "notion", desc: "Content-first, clean, modular" },
  { value: "stripe", desc: "Polished gradients, premium feel" },
];

export function ReferenceStyleSelector() {
  const { referenceStyle, setReferenceStyle } = usePromptStore();

  return (
    <section>
      <h2 className="font-mono text-xs font-medium text-text-muted tracking-widest uppercase mb-3">
        Reference Style
      </h2>
      <div className="space-y-1">
        {REFERENCES.map((ref) => (
          <button
            key={ref.value}
            id={`ref-${ref.value}`}
            onClick={() => setReferenceStyle(ref.value)}
            className={`group flex items-center justify-between w-full px-3 py-2.5 text-sm transition-all duration-200 border ${
              referenceStyle === ref.value
                ? "bg-accent-dim border-accent/30"
                : "border-transparent hover:bg-panel-hover"
            }`}
          >
            <div className="flex flex-col items-start">
              <span
                className={`font-medium transition-colors duration-200 ${
                  referenceStyle === ref.value
                    ? "text-accent"
                    : "text-text-secondary group-hover:text-text"
                }`}
              >
                {REFERENCE_LABELS[ref.value]}
              </span>
              <span className="text-[11px] text-text-muted leading-tight">
                {ref.desc}
              </span>
            </div>
            {referenceStyle === ref.value && (
              <div className="w-1.5 h-1.5 bg-accent flex-shrink-0" />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
