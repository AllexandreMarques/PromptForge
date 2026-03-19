"use client";

import { usePromptStore, type TypographyOption, TYPO_LABELS } from "@/store/usePromptStore";

const TYPO_OPTIONS: { value: TypographyOption; sample: string }[] = [
  { value: "modern-sans", sample: "Aa" },
  { value: "tech", sample: "0x" },
  { value: "editorial", sample: "Tt" },
  { value: "startup-bold", sample: "AB" },
];

export function TypographySelector() {
  const { typography, setTypography } = usePromptStore();

  return (
    <section>
      <h2 className="font-mono text-xs font-medium text-text-muted tracking-widest uppercase mb-3">
        Typography
      </h2>
      <div className="grid grid-cols-4 gap-2">
        {TYPO_OPTIONS.map((item) => (
          <button
            key={item.value}
            id={`typo-${item.value}`}
            onClick={() => setTypography(item.value)}
            className={`group flex flex-col items-center py-3 px-2 transition-all duration-200 border ${
              typography === item.value
                ? "bg-accent-dim border-accent/30"
                : "bg-panel border-border hover:bg-panel-hover"
            }`}
          >
            <span
              className={`text-lg font-mono mb-1.5 transition-colors duration-200 ${
                typography === item.value ? "text-accent" : "text-text-secondary"
              }`}
            >
              {item.sample}
            </span>
            <span
              className={`text-[10px] text-center leading-tight transition-colors duration-200 ${
                typography === item.value
                  ? "text-accent/80"
                  : "text-text-muted"
              }`}
            >
              {TYPO_LABELS[item.value].split("/")[0]}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
