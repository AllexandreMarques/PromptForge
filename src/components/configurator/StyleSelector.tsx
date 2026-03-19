"use client";

import { usePromptStore, type StyleOption, STYLE_LABELS } from "@/store/usePromptStore";

const STYLE_OPTIONS: { value: StyleOption; desc: string }[] = [
  { value: "minimal", desc: "Clean lines, whitespace, restraint" },
  { value: "modern-saas", desc: "Bold gradients, cards, metrics" },
  { value: "apple-inspired", desc: "Precision, elegance, focus" },
  { value: "futuristic", desc: "Neon accents, dark, tech-forward" },
  { value: "glassmorphism", desc: "Blur, transparency, depth" },
];

export function StyleSelector() {
  const { style, setStyle } = usePromptStore();

  return (
    <section>
      <h2 className="font-mono text-xs font-medium text-text-muted tracking-widest uppercase mb-3">
        Style
      </h2>
      <div className="grid grid-cols-2 gap-2">
        {STYLE_OPTIONS.map((item) => (
          <button
            key={item.value}
            id={`style-${item.value}`}
            onClick={() => setStyle(item.value)}
            className={`group relative flex flex-col items-start p-3 text-left transition-all duration-200 border ${
              style === item.value
                ? "bg-accent-dim border-accent/30"
                : "bg-panel border-border hover:border-border hover:bg-panel-hover"
            }`}
          >
            {style === item.value && (
              <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-accent" />
            )}
            <span
              className={`text-sm font-medium mb-1 transition-colors duration-200 ${
                style === item.value ? "text-accent" : "text-text group-hover:text-text"
              }`}
            >
              {STYLE_LABELS[item.value]}
            </span>
            <span className="text-[11px] text-text-muted leading-tight">
              {item.desc}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
