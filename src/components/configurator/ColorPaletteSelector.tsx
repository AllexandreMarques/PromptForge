"use client";

import { usePromptStore, PALETTE_DATA, type ColorPaletteId } from "@/store/usePromptStore";

const PALETTE_IDS: ColorPaletteId[] = [
  "midnight",
  "forest",
  "sunset",
  "ocean",
  "monochrome",
  "custom",
];

export function ColorPaletteSelector() {
  const { colorPalette, customColors, setColorPalette, setCustomColor } =
    usePromptStore();

  return (
    <section>
      <h2 className="font-mono text-xs font-medium text-text-muted tracking-widest uppercase mb-3">
        Color Palette
      </h2>

      {/* Palette Options */}
      <div className="space-y-1.5">
        {PALETTE_IDS.map((id) => {
          const isCustom = id === "custom";
          const palette = isCustom ? null : PALETTE_DATA[id];
          const isActive = colorPalette === id;

          return (
            <button
              key={id}
              id={`palette-${id}`}
              onClick={() => setColorPalette(id)}
              className={`group flex items-center gap-3 w-full px-3 py-2.5 transition-all duration-200 border ${
                isActive
                  ? "bg-accent-dim border-accent/30"
                  : "border-transparent hover:bg-panel-hover"
              }`}
            >
              {/* Color Swatches */}
              <div className="flex items-center gap-0.5 flex-shrink-0">
                {(isCustom ? customColors : palette!.colors).map(
                  (color, i) => (
                    <div
                      key={i}
                      className={`w-4 h-4 border border-border/50 transition-transform duration-200 ${
                        isActive ? "scale-110" : "group-hover:scale-105"
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  )
                )}
              </div>

              {/* Label */}
              <span
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-accent"
                    : "text-text-secondary group-hover:text-text"
                }`}
              >
                {isCustom ? "Custom" : palette!.name}
              </span>

              {/* Active Indicator */}
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 bg-accent flex-shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Custom Color Pickers (when custom is selected) */}
      {colorPalette === "custom" && (
        <div className="mt-3 p-3 bg-panel border border-border space-y-2 animate-fade-in-up">
          <span className="text-[10px] font-mono text-text-muted tracking-wider uppercase">
            Custom Colors
          </span>
          <div className="grid grid-cols-5 gap-2">
            {["Background", "Surface", "Primary", "Accent", "Text"].map(
              (label, i) => (
                <div key={label} className="flex flex-col items-center gap-1.5">
                  <label
                    htmlFor={`custom-color-${i}`}
                    className="relative w-full aspect-square border border-border cursor-pointer overflow-hidden group"
                  >
                    <input
                      id={`custom-color-${i}`}
                      type="color"
                      value={customColors[i]}
                      onChange={(e) => setCustomColor(i, e.target.value)}
                      className="absolute inset-0 w-full h-full cursor-pointer opacity-0"
                    />
                    <div
                      className="w-full h-full transition-transform duration-200 group-hover:scale-110"
                      style={{ backgroundColor: customColors[i] }}
                    />
                  </label>
                  <span className="text-[9px] font-mono text-text-muted text-center leading-tight">
                    {label}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </section>
  );
}
