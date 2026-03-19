"use client";

import { useCallback } from "react";
import { usePromptStore } from "@/store/usePromptStore";
import { TEMPLATE_CATEGORIES } from "@/data/templates";
import { ProjectTypeSelector } from "./ProjectTypeSelector";
import { StyleSelector } from "./StyleSelector";
import { TypographySelector } from "./TypographySelector";
import { ColorPaletteSelector } from "./ColorPaletteSelector";
import { SectionsSelector } from "./SectionsSelector";
import { AnimationsSelector } from "./AnimationsSelector";
import { ReferenceStyleSelector } from "./ReferenceStyleSelector";
import { PromptStrengthSlider } from "./PromptStrengthSlider";

export function ConfiguratorPanel() {
  const applyTemplate = usePromptStore((s) => s.applyTemplate);

  const handleRandomize = useCallback(() => {
    const allTemplates = TEMPLATE_CATEGORIES.flatMap((c) => c.templates);
    const random = allTemplates[Math.floor(Math.random() * allTemplates.length)];
    applyTemplate(random.config);
  }, [applyTemplate]);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-6 h-14 border-b border-border flex-shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="font-mono text-sm font-semibold text-text tracking-tight">
            Prompt Configurator
          </h1>
          <span className="text-[10px] font-mono text-accent bg-accent-dim px-2 py-0.5 tracking-wider uppercase">
            Builder
          </span>
        </div>
        <button
          id="btn-randomize"
          onClick={handleRandomize}
          className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono font-medium text-text-secondary bg-panel border border-border hover:bg-accent hover:text-bg hover:border-accent transition-all duration-200"
          title="Load a random template"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 3 21 3 21 8" />
            <line x1="4" y1="20" x2="21" y2="3" />
            <polyline points="21 16 21 21 16 21" />
            <line x1="15" y1="15" x2="21" y2="21" />
            <line x1="4" y1="4" x2="9" y2="9" />
          </svg>
          Shuffle
        </button>
      </div>

      {/* Scrollable Config Sections */}
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
        <div className="animate-fade-in-up stagger-1">
          <ProjectTypeSelector />
        </div>
        <div className="animate-fade-in-up stagger-2">
          <StyleSelector />
        </div>
        <div className="animate-fade-in-up stagger-3">
          <TypographySelector />
        </div>
        <div className="animate-fade-in-up stagger-4">
          <ColorPaletteSelector />
        </div>
        <div className="animate-fade-in-up stagger-5">
          <SectionsSelector />
        </div>
        <div className="animate-fade-in-up stagger-5">
          <AnimationsSelector />
        </div>
        <div className="animate-fade-in-up stagger-6">
          <ReferenceStyleSelector />
        </div>
        <div className="animate-fade-in-up stagger-7">
          <PromptStrengthSlider />
        </div>

        {/* Bottom Spacer */}
        <div className="h-8" />
      </div>
    </div>
  );
}
