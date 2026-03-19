"use client";

import { usePromptStore } from "@/store/usePromptStore";
import { TEMPLATE_CATEGORIES, type Template } from "@/data/templates";
import { PALETTE_DATA } from "@/store/usePromptStore";

function TemplateCard({ template }: { template: Template }) {
  const applyTemplate = usePromptStore((s) => s.applyTemplate);
  const paletteId = template.config.colorPalette;
  const colors =
    paletteId !== "custom" ? PALETTE_DATA[paletteId].colors : [];

  return (
    <div
      id={`template-${template.id}`}
      className="group flex flex-col bg-panel border border-border transition-all duration-300 hover:border-accent/30 hover:-translate-y-0.5 hover:shadow-[0_4px_24px_rgba(245,158,11,0.06)]"
    >
      {/* Preview Bar */}
      <div className="h-20 bg-surface border-b border-border relative overflow-hidden flex items-center justify-center">
        {/* Mini color preview dots */}
        <div className="flex items-center gap-1.5 mb-1">
          {colors.map((c, i) => (
            <div
              key={i}
              className="w-3 h-3 border border-border/30"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        {/* Icon overlay */}
        <span className="absolute top-2 right-3 text-2xl text-text-muted/20 group-hover:text-accent/30 transition-colors duration-300">
          {template.icon}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        <h3 className="text-sm font-semibold text-text mb-1 group-hover:text-accent transition-colors duration-200">
          {template.name}
        </h3>
        <p className="text-[11px] text-text-muted leading-relaxed mb-4 flex-1">
          {template.description}
        </p>

        {/* Meta Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          <span className="text-[9px] font-mono text-text-muted bg-surface px-1.5 py-0.5 border border-border">
            {template.config.style}
          </span>
          <span className="text-[9px] font-mono text-text-muted bg-surface px-1.5 py-0.5 border border-border">
            {template.config.promptStrength}
          </span>
        </div>

        {/* Action */}
        <button
          onClick={() => applyTemplate(template.config)}
          className="w-full py-2 text-xs font-medium text-text-secondary bg-surface border border-border transition-all duration-200 hover:bg-accent hover:text-bg hover:border-accent"
        >
          Use Template
        </button>
      </div>
    </div>
  );
}

export function TemplatesPage() {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-8 h-14 border-b border-border flex-shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="font-mono text-sm font-semibold text-text tracking-tight">
            Templates
          </h1>
          <span className="text-[10px] font-mono text-accent bg-accent-dim px-2 py-0.5 tracking-wider uppercase">
            {TEMPLATE_CATEGORIES.reduce((a, c) => a + c.templates.length, 0)} presets
          </span>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-10">
        {TEMPLATE_CATEGORIES.map((category, catIdx) => (
          <section
            key={category.id}
            className="animate-fade-in-up"
            style={{ animationDelay: `${catIdx * 80}ms` }}
          >
            {/* Category Header */}
            <div className="flex items-center gap-3 mb-4">
              <h2 className="font-mono text-xs font-medium text-text-muted tracking-widest uppercase">
                {category.name}
              </h2>
              <div className="flex-1 h-px bg-border" />
              <span className="text-[10px] font-mono text-text-muted">
                {category.templates.length}
              </span>
            </div>

            {/* Template Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {category.templates.map((template) => (
                <TemplateCard key={template.id} template={template} />
              ))}
            </div>
          </section>
        ))}

        {/* Bottom Spacer */}
        <div className="h-8" />
      </div>
    </div>
  );
}
