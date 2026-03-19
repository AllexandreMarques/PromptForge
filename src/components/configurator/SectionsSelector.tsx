"use client";

import { usePromptStore, type SectionOption, SECTION_LABELS } from "@/store/usePromptStore";

const ALL_SECTIONS: SectionOption[] = [
  "hero",
  "feature-grid",
  "pricing",
  "testimonials",
  "faq",
  "cta",
  "footer",
];

export function SectionsSelector() {
  const { sections, toggleSection } = usePromptStore();

  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-mono text-xs font-medium text-text-muted tracking-widest uppercase">
          Page Sections
        </h2>
        <span className="text-[10px] font-mono text-text-muted">
          {sections.length}/{ALL_SECTIONS.length}
        </span>
      </div>
      <div className="space-y-0.5">
        {ALL_SECTIONS.map((sectionId) => {
          const isActive = sections.includes(sectionId);
          return (
            <button
              key={sectionId}
              id={`section-${sectionId}`}
              onClick={() => toggleSection(sectionId)}
              className={`group flex items-center gap-3 w-full px-3 py-2 text-sm transition-all duration-200 ${
                isActive
                  ? "text-text"
                  : "text-text-muted hover:text-text-secondary"
              }`}
            >
              {/* Custom Checkbox */}
              <div
                className={`w-4 h-4 flex items-center justify-center border transition-all duration-200 flex-shrink-0 ${
                  isActive
                    ? "bg-accent border-accent"
                    : "border-border group-hover:border-text-muted"
                }`}
              >
                {isActive && (
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-bg"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </div>
              <span className="font-medium">
                {SECTION_LABELS[sectionId]}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
