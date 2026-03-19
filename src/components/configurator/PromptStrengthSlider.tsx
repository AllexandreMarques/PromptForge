"use client";

import { usePromptStore, type PromptStrength, STRENGTH_DETAILS } from "@/store/usePromptStore";
import { useUsage } from "@/context/UsageContext";
import { useToast } from "@/context/ToastContext";

const STRENGTHS: PromptStrength[] = [
  "basic",
  "professional",
  "advanced",
  "insane",
];

export function PromptStrengthSlider() {
  const { promptStrength, setPromptStrength } = usePromptStore();
  const { limit } = useUsage();
  const { addToast } = useToast();
  
  const isFreePlan = limit !== Infinity;

  const currentIndex = STRENGTHS.indexOf(promptStrength);
  const strengthInfo = STRENGTH_DETAILS[promptStrength];

  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-mono text-xs font-medium text-text-muted tracking-widest uppercase">
          Prompt Strength
        </h2>
        <span
          className={`text-[10px] font-mono font-semibold tracking-wider uppercase px-2 py-0.5 transition-all duration-300 ${
            currentIndex === 3
              ? "bg-red/10 text-red border border-red/20"
              : currentIndex === 2
              ? "bg-accent/10 text-accent border border-accent/20"
              : currentIndex === 1
              ? "bg-green-dim text-green border border-green/20"
              : "bg-panel text-text-muted border border-border"
          }`}
        >
          {strengthInfo.label}
        </span>
      </div>

      {/* Custom Slider Track */}
      <div className="relative">
        {/* Track background */}
        <div className="h-1.5 bg-panel border border-border w-full relative">
          {/* Fill */}
          <div
            className="absolute inset-y-0 left-0 transition-all duration-300 ease-out"
            style={{
              width: `${((currentIndex + 1) / STRENGTHS.length) * 100}%`,
              background:
                currentIndex === 3
                  ? "var(--red)"
                  : currentIndex === 2
                  ? "var(--accent)"
                  : currentIndex === 1
                  ? "var(--green)"
                  : "var(--text-muted)",
            }}
          />
        </div>

        {/* Steps */}
        <div className="flex justify-between mt-3">
          {STRENGTHS.map((strength, index) => {
            const isProStrength = strength === "advanced" || strength === "insane";
            const lockedState = isFreePlan && isProStrength;

            return (
              <button
                key={strength}
                id={`strength-${strength}`}
                onClick={() => {
                  if (lockedState) {
                    addToast("Upgrade to Pro to unlock this strength", "error");
                    return;
                  }
                  setPromptStrength(strength);
                }}
                className={`group flex flex-col items-center gap-1.5 ${lockedState ? "opacity-40 cursor-not-allowed" : ""}`}
              >
                <div
                  className={`w-3 h-3 border transition-all duration-200 flex items-center justify-center ${
                    lockedState
                      ? "bg-panel border-border"
                      : index <= currentIndex
                      ? index === 3
                        ? "bg-red border-red"
                        : index === 2
                        ? "bg-accent border-accent"
                        : index === 1
                        ? "bg-green border-green"
                        : "bg-text-muted border-text-muted"
                      : "border-border group-hover:border-text-muted"
                  }`}
                >
                  {lockedState && <span className="text-[6px]">🔒</span>}
                </div>
                <span
                  className={`text-[10px] font-mono transition-colors duration-200 ${
                    index === currentIndex
                      ? "text-text"
                      : "text-text-muted group-hover:text-text-secondary"
                  }`}
                >
                  {STRENGTH_DETAILS[strength].label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Description */}
      <p className="text-[11px] text-text-muted mt-3 leading-relaxed">
        {strengthInfo.desc}
      </p>
    </section>
  );
}
