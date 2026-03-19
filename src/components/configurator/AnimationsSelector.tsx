"use client";

import { usePromptStore, type AnimationOption, ANIMATION_LABELS } from "@/store/usePromptStore";

const ALL_ANIMATIONS: AnimationOption[] = [
  "hover-effects",
  "scroll-reveal",
  "micro-interactions",
  "parallax",
];

const ANIM_ICONS: Record<AnimationOption, string> = {
  "hover-effects": "↗",
  "scroll-reveal": "▼",
  "micro-interactions": "✦",
  parallax: "≡",
};

export function AnimationsSelector() {
  const { animations, toggleAnimation } = usePromptStore();

  return (
    <section>
      <h2 className="font-mono text-xs font-medium text-text-muted tracking-widest uppercase mb-3">
        Animations
      </h2>
      <div className="grid grid-cols-2 gap-2">
        {ALL_ANIMATIONS.map((anim) => {
          const isActive = animations.includes(anim);
          return (
            <button
              key={anim}
              id={`anim-${anim}`}
              onClick={() => toggleAnimation(anim)}
              className={`group flex items-center gap-2.5 px-3 py-2.5 text-sm transition-all duration-200 border ${
                isActive
                  ? "bg-accent-dim border-accent/30 text-accent"
                  : "bg-panel border-border text-text-secondary hover:bg-panel-hover hover:text-text"
              }`}
            >
              <span
                className={`text-base transition-transform duration-300 ${
                  isActive ? "scale-110" : "group-hover:scale-105"
                }`}
              >
                {ANIM_ICONS[anim]}
              </span>
              <span className="font-medium text-xs">
                {ANIMATION_LABELS[anim]}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
