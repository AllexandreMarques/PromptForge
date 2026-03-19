import { create } from "zustand";
import { persist } from "zustand/middleware";
import { COMMUNITY_PROMPTS, type CommunityPrompt } from "@/data/community";
import { TEMPLATE_CATEGORIES, type TemplateCategory, type Template } from "@/data/templates";

/* ═══════════════════════════════════════════════════════
   PromptForge — Zustand Store
   Central state for all configurator options + prompt generation
   ═══════════════════════════════════════════════════════ */

export type ProjectType =
  | "landing-page"
  | "saas-website"
  | "portfolio"
  | "dashboard-ui"
  | "web-app";

export type StyleOption =
  | "minimal"
  | "modern-saas"
  | "apple-inspired"
  | "futuristic"
  | "glassmorphism";

export type TypographyOption =
  | "modern-sans"
  | "tech"
  | "editorial"
  | "startup-bold";

export type SectionOption =
  | "hero"
  | "feature-grid"
  | "pricing"
  | "testimonials"
  | "faq"
  | "cta"
  | "footer";

export type AnimationOption =
  | "hover-effects"
  | "scroll-reveal"
  | "micro-interactions"
  | "parallax";

export type ReferenceStyle =
  | "vercel"
  | "linear"
  | "raycast"
  | "notion"
  | "stripe";

export type ColorPaletteId =
  | "midnight"
  | "forest"
  | "sunset"
  | "ocean"
  | "monochrome"
  | "custom";

export interface ColorPalette {
  id: ColorPaletteId;
  name: string;
  colors: string[];
  labels: string[];
}

export type PromptStrength = "basic" | "professional" | "advanced" | "insane";

export type ActivePage = "builder" | "templates" | "library" | "saved" | "settings";

export type ThemeOption = "dark" | "light" | "system";

export type AccentColorId = "amber" | "blue" | "green" | "purple" | "red" | "cyan" | "rose";

export interface SavedPrompt {
  id: string;
  title: string;
  projectType: ProjectType;
  style: StyleOption;
  typography: TypographyOption;
  colorPalette: ColorPaletteId;
  customColors: string[];
  sections: SectionOption[];
  animations: AnimationOption[];
  referenceStyle: ReferenceStyle;
  promptStrength: PromptStrength;
  promptText: string;
  createdAt: string;
}

interface PromptState {
  activePage: ActivePage;
  theme: ThemeOption;
  accentColor: AccentColorId;
  projectType: ProjectType;
  style: StyleOption;
  typography: TypographyOption;
  sections: SectionOption[];
  animations: AnimationOption[];
  referenceStyle: ReferenceStyle;
  colorPalette: ColorPaletteId;
  customColors: string[];
  promptStrength: PromptStrength;
  savedPrompts: SavedPrompt[];
  
  exportFormat: "markdown" | "text" | "json";
  autoSave: boolean;
  showWordCount: boolean;
  animationsEnabled: boolean;
  defaultStrength: PromptStrength;
  confirmDelete: boolean;

  setActivePage: (page: ActivePage) => void;
  setTheme: (theme: ThemeOption) => void;
  setAccentColor: (accent: AccentColorId) => void;
  setProjectType: (type: ProjectType) => void;
  setStyle: (style: StyleOption) => void;
  setTypography: (typography: TypographyOption) => void;
  toggleSection: (section: SectionOption) => void;
  toggleAnimation: (animation: AnimationOption) => void;
  setReferenceStyle: (ref: ReferenceStyle) => void;
  setColorPalette: (palette: ColorPaletteId) => void;
  setCustomColor: (index: number, color: string) => void;
  setPromptStrength: (strength: PromptStrength) => void;
  applyTemplate: (config: {
    projectType: ProjectType;
    style: StyleOption;
    typography: TypographyOption;
    colorPalette: ColorPaletteId;
    sections: SectionOption[];
    animations: AnimationOption[];
    referenceStyle: ReferenceStyle;
    promptStrength: PromptStrength;
  }) => void;
  savePrompt: (title: string) => void;
  deletePrompt: (id: string) => void;
  duplicatePrompt: (id: string) => void;
  loadPrompt: (id: string) => void;
  getGeneratedPrompt: () => string;

  setExportFormat: (f: "markdown" | "text" | "json") => void;
  setAutoSave: (b: boolean) => void;
  setShowWordCount: (b: boolean) => void;
  setAnimationsEnabled: (b: boolean) => void;
  setDefaultStrength: (s: PromptStrength) => void;
  setConfirmDelete: (b: boolean) => void;

  communityPrompts: CommunityPrompt[];
  deleteCommunityPrompt: (id: string) => void;

  templateCategories: TemplateCategory[];
  addTemplate: (categoryId: string, template: Template) => void;
  editTemplate: (categoryId: string, templateId: string, template: Template) => void;
  deleteTemplate: (categoryId: string, templateId: string) => void;
}

const PROJECT_LABELS: Record<ProjectType, string> = {
  "landing-page": "Landing Page",
  "saas-website": "SaaS Website",
  portfolio: "Portfolio",
  "dashboard-ui": "Dashboard UI",
  "web-app": "Web Application",
};

const STYLE_LABELS: Record<StyleOption, string> = {
  minimal: "Minimal",
  "modern-saas": "Modern SaaS",
  "apple-inspired": "Apple-inspired",
  futuristic: "Futuristic",
  glassmorphism: "Glassmorphism",
};

const TYPO_LABELS: Record<TypographyOption, string> = {
  "modern-sans": "Modern Sans-Serif",
  tech: "Technical/Monospace",
  editorial: "Editorial/Serif",
  "startup-bold": "Startup Bold",
};

const SECTION_LABELS: Record<SectionOption, string> = {
  hero: "Hero Section",
  "feature-grid": "Feature Grid",
  pricing: "Pricing Table",
  testimonials: "Testimonials",
  faq: "FAQ",
  cta: "Call to Action",
  footer: "Footer",
};

const ANIMATION_LABELS: Record<AnimationOption, string> = {
  "hover-effects": "Hover Effects",
  "scroll-reveal": "Scroll Reveal",
  "micro-interactions": "Micro Interactions",
  parallax: "Parallax",
};

const REFERENCE_LABELS: Record<ReferenceStyle, string> = {
  vercel: "Vercel",
  linear: "Linear",
  raycast: "Raycast",
  notion: "Notion",
  stripe: "Stripe",
};

const PALETTE_DATA: Record<Exclude<ColorPaletteId, "custom">, ColorPalette> = {
  midnight: {
    id: "midnight",
    name: "Midnight",
    colors: ["#0F172A", "#1E293B", "#6366F1", "#818CF8", "#E2E8F0"],
    labels: ["Background", "Surface", "Primary", "Accent", "Text"],
  },
  forest: {
    id: "forest",
    name: "Forest",
    colors: ["#052E16", "#14532D", "#22C55E", "#4ADE80", "#F0FDF4"],
    labels: ["Background", "Surface", "Primary", "Accent", "Text"],
  },
  sunset: {
    id: "sunset",
    name: "Sunset",
    colors: ["#1C1917", "#292524", "#F97316", "#FB923C", "#FEF3C7"],
    labels: ["Background", "Surface", "Primary", "Accent", "Text"],
  },
  ocean: {
    id: "ocean",
    name: "Ocean",
    colors: ["#0C1222", "#172033", "#0EA5E9", "#38BDF8", "#E0F2FE"],
    labels: ["Background", "Surface", "Primary", "Accent", "Text"],
  },
  monochrome: {
    id: "monochrome",
    name: "Monochrome",
    colors: ["#0A0A0A", "#171717", "#FAFAFA", "#A3A3A3", "#E5E5E5"],
    labels: ["Background", "Surface", "Primary", "Accent", "Text"],
  },
};

const STRENGTH_DETAILS: Record<PromptStrength, { label: string; desc: string }> = {
  basic: {
    label: "Basic",
    desc: "Simple, concise prompt with core requirements",
  },
  professional: {
    label: "Professional",
    desc: "Detailed prompt with specific design guidelines and best practices",
  },
  advanced: {
    label: "Advanced",
    desc: "Comprehensive prompt with technical specs, accessibility, and performance considerations",
  },
  insane: {
    label: "Insane",
    desc: "Ultra-detailed prompt with pixel-perfect specs, advanced animations, micro-interactions, and full design system",
  },
};

function getActiveColors(state: { colorPalette: ColorPaletteId; customColors: string[] }): { name: string; colors: string[]; labels: string[] } {
  if (state.colorPalette === "custom") {
    return { name: "Custom", colors: state.customColors, labels: ["Background", "Surface", "Primary", "Accent", "Text"] };
  }
  const p = PALETTE_DATA[state.colorPalette];
  return { name: p.name, colors: p.colors, labels: p.labels };
}

function generatePrompt(state: Omit<PromptState, "setProjectType" | "setStyle" | "setTypography" | "toggleSection" | "toggleAnimation" | "setReferenceStyle" | "setColorPalette" | "setCustomColor" | "setPromptStrength" | "getGeneratedPrompt">): string {
  const { projectType, style, typography, sections, animations, referenceStyle, promptStrength } = state;

  const projectLabel = PROJECT_LABELS[projectType];
  const styleLabel = STYLE_LABELS[style];
  const typoLabel = TYPO_LABELS[typography];
  const sectionList = sections.map((s) => SECTION_LABELS[s]);
  const animationList = animations.map((a) => ANIMATION_LABELS[a]);
  const refLabel = REFERENCE_LABELS[referenceStyle];
  const strengthInfo = STRENGTH_DETAILS[promptStrength];
  const palette = getActiveColors(state);

  const colorLine = `Color palette: ${palette.name} (${palette.colors.join(", ")})`;

  if (promptStrength === "basic") {
    return `Create a ${styleLabel.toLowerCase()} ${projectLabel.toLowerCase()} with ${typoLabel.toLowerCase()} typography.

${colorLine}.

Sections: ${sectionList.length > 0 ? sectionList.join(", ") : "Default layout"}.

Style reference: ${refLabel}.${animationList.length > 0 ? `\nAnimations: ${animationList.join(", ")}.` : ""}`;
  }

  if (promptStrength === "professional") {
    return `Design and build a ${projectLabel.toLowerCase()} with the following specifications:

## Visual Style
- Design approach: ${styleLabel}
- Typography system: ${typoLabel}
- Design reference: Inspired by ${refLabel}'s design language
- Color palette: ${palette.name}
  ${palette.labels.map((l, i) => `- ${l}: ${palette.colors[i]}`).join("\n  ")}

## Page Structure
${sectionList.length > 0 ? sectionList.map((s, i) => `${i + 1}. ${s}`).join("\n") : "Use a standard page layout"}

## Interactions & Motion
${animationList.length > 0 ? animationList.map((a) => `- ${a}`).join("\n") : "- Subtle transitions on interactive elements"}

## Requirements
- Fully responsive (mobile-first approach)
- Clean, semantic HTML structure
- Consistent spacing and visual rhythm
- Accessible color contrast ratios`;
  }

  if (promptStrength === "advanced") {
    return `You are a senior frontend engineer and UI designer. Create a production-ready ${projectLabel.toLowerCase()} with meticulous attention to detail.

## Project Overview
Build a ${styleLabel.toLowerCase()} ${projectLabel.toLowerCase()} that draws inspiration from ${refLabel}'s design ecosystem while maintaining a unique brand identity.

## Design System
- **Typography**: ${typoLabel} — establish a clear type scale (display, heading, body, caption) with proper line-heights and letter-spacing
- **Color Palette**: ${palette.name}
  ${palette.labels.map((l, i) => `- ${l}: \`${palette.colors[i]}\``).join("\n  ")}
  - Derive secondary shades, hover states, and dimmed variants from these base colors
- **Spacing**: 8-point grid system for consistent rhythm
- **Border radius**: Match the ${styleLabel.toLowerCase()} style character
- **Shadows/Depth**: Layered elevation system

## Page Architecture
${sectionList.length > 0 ? sectionList.map((s, i) => `### ${i + 1}. ${s}\n- Clear content hierarchy\n- Purposeful use of whitespace\n- Responsive layout breakpoints`).join("\n\n") : "Use a thoughtfully structured page layout"}

## Motion & Interaction Design
${animationList.length > 0 ? animationList.map((a) => `- **${a}**: Smooth, purposeful animations using CSS transitions and transforms\n  - Use cubic-bezier easing for natural motion\n  - Respect \`prefers-reduced-motion\` preferences`).join("\n") : "- Implement subtle, meaningful transitions"}

## Technical Standards
- Semantic HTML5 elements throughout
- WCAG 2.1 AA compliance (contrast, focus states, ARIA labels)
- Mobile-first responsive design (320px to 1440px+)
- Optimized asset loading and Core Web Vitals
- Cross-browser compatibility
- Clean component architecture with reusable patterns`;
  }

  // insane
  return `You are an elite frontend architect and product designer. Your task is to create an award-worthy ${projectLabel.toLowerCase()} that would be featured on Awwwards or CSS Design Awards.

## 🎯 Project Vision
Build a ${styleLabel.toLowerCase()} ${projectLabel.toLowerCase()} that redefines the standard for modern web design. Draw deep inspiration from ${refLabel}'s design philosophy — their attention to detail, typographic precision, and interaction quality — while forging a completely original identity.

## 🎨 Design System Specification

### Typography
- **System**: ${typoLabel}
- **Scale**: Establish a modular scale using a 1.25 ratio (or Golden Ratio for display sizes)
  - Display: 48-72px, tight letter-spacing (-0.02em), bold weight
  - H1: 36-48px, -0.01em letter-spacing
  - H2: 28-36px
  - H3: 22-28px
  - Body: 16-18px, 1.6 line-height for readability
  - Caption/Label: 12-14px, 0.04em letter-spacing, medium weight
- **Font loading**: Use \`font-display: swap\`, preload critical fonts
- **Fallback chain**: System font stack for zero-CLS

### Color Architecture — ${palette.name} Palette
- **Base colors**:
  ${palette.labels.map((l, i) => `- ${l}: \`${palette.colors[i]}\``).join("\n  ")}
- Implement a semantic token-based color system derived from the palette:
  - \`--color-bg\`, \`--color-surface\`, \`--color-panel\` (background layers)
  - \`--color-text\`, \`--color-text-secondary\`, \`--color-text-muted\` (text hierarchy)
  - \`--color-accent\`, \`--color-accent-hover\`, \`--color-accent-dim\` (interactive)
  - \`--color-border\`, \`--color-border-subtle\` (structural)
  - \`--color-success\`, \`--color-error\` (feedback)
- All colors must pass WCAG 2.1 AA contrast requirements
- Create hover/focus/active state color variants for all interactive elements

### Spacing & Layout Grid
- 8-point spatial system: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128px
- Max content width: 1280px with responsive padding
- CSS Grid for page layout, Flexbox for component internals
- Consistent gap values based on content relationship (tighter = related, wider = separate)

### Micro-Design Details
- Border radius: Consistent across the design system (match ${styleLabel.toLowerCase()} character)
- Focus rings: 2px offset, accent-colored, visible on keyboard navigation
- Custom selection colors matching brand
- Custom scrollbar styling (thin, subtle)
- Grain/noise textures for depth where appropriate

## 📐 Page Architecture
${sectionList.length > 0 ? sectionList.map((s, i) => {
    const details: Record<string, string> = {
      "Hero Section": `### ${i + 1}. Hero Section
- **Layout**: Asymmetric composition — NOT the standard left-text/right-image split
- **Headline**: Display typography with character-level animation on load
- **Subtext**: Secondary color, max 60ch width for readability
- **CTA**: High-contrast button with hover micro-animation (scale + shadow shift)
- **Visual element**: Abstract or branded graphic element (gradient mesh, 3D, or SVG animation)
- **Trust bar**: Subtle logo cloud or metrics below the fold line`,
      "Feature Grid": `### ${i + 1}. Feature Grid
- **Layout**: Staggered asymmetric grid (NOT equal columns) — use CSS Grid with varied spans
- **Cards**: Surface color with subtle border, icon + title + description
- **Icons**: Consistent stroke weight, accent-highlighted
- **Hover**: Card lifts with shadow increase + border accent transition
- **Content**: Concise copy (title ≤6 words, description ≤20 words)`,
      "Pricing Table": `### ${i + 1}. Pricing Table
- **Layout**: 3-tier with the recommended plan visually elevated
- **Popular badge**: Accent color with subtle glow animation
- **Features list**: Checkmarks for included, muted dash for excluded
- **CTA per tier**: Primary button on featured, ghost buttons on others
- **Toggle**: Monthly/Annual switch with savings callout`,
      "Testimonials": `### ${i + 1}. Testimonials
- **Layout**: Horizontal scroll marquee OR staggered card grid
- **Card content**: Quote, avatar, name, role, company
- **Visual treatment**: Subtle quote marks as background decorative element
- **Social proof**: Star rating or metric callout`,
      "FAQ": `### ${i + 1}. FAQ
- **Component**: Accordion with smooth height animation (not display:none toggle)
- **Expand icon**: Animated rotation on open/close
- **Content**: Rich text support, links styled
- **Grouping**: Categories if >8 questions`,
      "Call to Action": `### ${i + 1}. Call to Action
- **Layout**: Full-width section with contrasting background
- **Headline**: Strong, action-oriented copy
- **CTA Button**: Largest button on page, accent with glow on hover
- **Supporting text**: Risk reducers (free trial, no credit card, etc.)`,
      "Footer": `### ${i + 1}. Footer
- **Layout**: Multi-column link grid with logo + tagline
- **Columns**: Product, Resources, Company, Legal
- **Bottom bar**: Copyright + social icons
- **Style**: Muted text, subtle borders between sections`,
    };
    return details[s] || `### ${i + 1}. ${s}\n- Thoughtfully designed with clear hierarchy and purpose`;
  }).join("\n\n") : "Design a thoughtfully structured page architecture"}

## ✨ Motion & Interaction Design
${animationList.length > 0 ? animationList.map((a) => {
    const motionDetails: Record<string, string> = {
      "Hover Effects": `### Hover Effects
- **Buttons**: Scale(1.02) + translateY(-1px) + shadow increase, 200ms cubic-bezier(0.16, 1, 0.3, 1)
- **Cards**: Border-color transition to accent + subtle lift
- **Links**: Underline animation (width expansion from left)
- **Icons**: Color shift + optional rotation for arrows/chevrons
- All hover states must use GPU-accelerated properties (transform, opacity)`,
      "Scroll Reveal": `### Scroll Reveal
- **Implementation**: Intersection Observer API with staggered animations
- **Pattern**: Fade-up with translateY(20px→0) per element, 400ms with stagger delay of 80ms
- **Threshold**: Trigger at 0.15 intersection ratio
- **Once**: Animations play once, don't reset on scroll up
- **Easing**: cubic-bezier(0.16, 1, 0.3, 1) — smooth deceleration`,
      "Micro Interactions": `### Micro Interactions
- **Checkboxes/Toggles**: Spring animation on state change
- **Buttons**: Subtle press effect (scale 0.97) on mousedown
- **Form inputs**: Border glow on focus, smooth label transitions
- **Tooltips**: Fade + translateY with 150ms delay
- **Copy button**: Success state with checkmark morphing animation`,
      "Parallax": `### Parallax
- **Background elements**: Subtle translateY at 0.3-0.5x scroll speed
- **Implementation**: CSS transform3d for GPU acceleration
- **Depth layers**: 2-3 layers maximum (foreground, midground, background)
- **Performance**: Use will-change: transform, throttle scroll handler
- **Mobile**: Disable parallax on touch devices (prefers-reduced-motion)`,
    };
    return motionDetails[a] || `### ${a}\n- Implement with smooth, purposeful motion`;
  }).join("\n\n") : "Implement subtle, meaningful transitions on all interactive elements"}

## 🛠️ Technical Excellence
- **Semantic HTML5**: Use \`<header>\`, \`<main>\`, \`<section>\`, \`<nav>\`, \`<footer>\`, \`<article>\`
- **Accessibility**: WCAG 2.1 AA — proper heading hierarchy, focus management, ARIA labels, skip navigation, screen reader support
- **Responsive**: Fluid design from 320px to 2560px — use clamp() for fluid typography and spacing
- **Performance**: <2s LCP, <100ms FID, <0.1 CLS — lazy load images, optimize fonts, minimize JS
- **Code quality**: Component-based architecture, CSS custom properties for theming, no inline styles
- **Cross-browser**: Test Chrome, Firefox, Safari, Edge
- **SEO**: Meta tags, Open Graph, structured data, semantic markup

## 💎 The Standard
This is not a template. This is not a minimum viable product. This is a showcase piece that demonstrates mastery of modern web design and frontend engineering. Every pixel, every transition, every interaction should feel intentional and polished.

**Prompt Strength: ${strengthInfo.label}** — ${strengthInfo.desc}`;
}

export const usePromptStore = create<PromptState>()(
  persist(
    (set, get) => ({
  activePage: "builder" as ActivePage,
  theme: "dark" as ThemeOption,
  accentColor: "amber" as AccentColorId,
  projectType: "landing-page",
  style: "minimal",
  typography: "modern-sans",
  sections: ["hero", "feature-grid", "pricing", "cta", "footer"],
  animations: ["hover-effects", "scroll-reveal"],
  referenceStyle: "linear",
  colorPalette: "midnight",
  customColors: ["#0F172A", "#1E293B", "#6366F1", "#818CF8", "#E2E8F0"],
  promptStrength: "professional",
  savedPrompts: [],

  exportFormat: "markdown",
  autoSave: true,
  showWordCount: true,
  animationsEnabled: true,
  defaultStrength: "professional",
  confirmDelete: true,
  communityPrompts: COMMUNITY_PROMPTS,
  templateCategories: TEMPLATE_CATEGORIES,

  setActivePage: (page) => set({ activePage: page }),
  setTheme: (theme) => set({ theme }),
  setAccentColor: (accentColor) => set({ accentColor }),
  setProjectType: (type) => set({ projectType: type }),
  setStyle: (style) => set({ style }),
  setTypography: (typography) => set({ typography }),

  toggleSection: (section) =>
    set((state) => ({
      sections: state.sections.includes(section)
        ? state.sections.filter((s) => s !== section)
        : [...state.sections, section],
    })),

  toggleAnimation: (animation) =>
    set((state) => ({
      animations: state.animations.includes(animation)
        ? state.animations.filter((a) => a !== animation)
        : [...state.animations, animation],
    })),

  setReferenceStyle: (ref) => set({ referenceStyle: ref }),
  setColorPalette: (palette) => {
    if (palette !== "custom") {
      set({ colorPalette: palette, customColors: PALETTE_DATA[palette].colors });
    } else {
      set({ colorPalette: palette });
    }
  },
  setCustomColor: (index, color) =>
    set((state) => {
      const next = [...state.customColors];
      next[index] = color;
      return { customColors: next, colorPalette: "custom" as ColorPaletteId };
    }),
  setPromptStrength: (strength) => set({ promptStrength: strength }),

  applyTemplate: (config) => {
    const paletteId = config.colorPalette;
    const colors = paletteId !== "custom" ? PALETTE_DATA[paletteId].colors : get().customColors;
    set({
      ...config,
      customColors: colors,
      activePage: "builder",
    });
  },

  savePrompt: (title) => {
    const s = get();
    const newPrompt: SavedPrompt = {
      id: crypto.randomUUID(),
      title,
      projectType: s.projectType,
      style: s.style,
      typography: s.typography,
      colorPalette: s.colorPalette,
      customColors: [...s.customColors],
      sections: [...s.sections],
      animations: [...s.animations],
      referenceStyle: s.referenceStyle,
      promptStrength: s.promptStrength,
      promptText: s.getGeneratedPrompt(),
      createdAt: new Date().toISOString(),
    };
    set({ savedPrompts: [newPrompt, ...s.savedPrompts] });
  },

  deletePrompt: (id) =>
    set((s) => ({ savedPrompts: s.savedPrompts.filter((p) => p.id !== id) })),

  deleteCommunityPrompt: (id) =>
    set((s) => ({ communityPrompts: s.communityPrompts.filter((p) => p.id !== id) })),

  addTemplate: (categoryId, template) =>
    set((s) => ({
      templateCategories: s.templateCategories.map(cat => 
        cat.id === categoryId 
          ? { ...cat, templates: [template, ...cat.templates] } 
          : cat
      )
    })),

  editTemplate: (categoryId, templateId, updatedTemplate) =>
    set((s) => ({
      templateCategories: s.templateCategories.map(cat => 
        cat.id === categoryId 
          ? { ...cat, templates: cat.templates.map(t => t.id === templateId ? updatedTemplate : t) } 
          : cat
      )
    })),

  deleteTemplate: (categoryId, templateId) =>
    set((s) => ({
      templateCategories: s.templateCategories.map(cat => 
        cat.id === categoryId 
          ? { ...cat, templates: cat.templates.filter(t => t.id !== templateId) } 
          : cat
      )
    })),

  duplicatePrompt: (id) => {
    const s = get();
    const original = s.savedPrompts.find((p) => p.id === id);
    if (!original) return;
    const dupe: SavedPrompt = {
      ...original,
      id: crypto.randomUUID(),
      title: `${original.title} (Copy)`,
      createdAt: new Date().toISOString(),
    };
    set({ savedPrompts: [dupe, ...s.savedPrompts] });
  },

  loadPrompt: (id) => {
    const s = get();
    const prompt = s.savedPrompts.find((p) => p.id === id);
    if (!prompt) return;
    const colors = prompt.colorPalette !== "custom"
      ? PALETTE_DATA[prompt.colorPalette].colors
      : prompt.customColors;
    set({
      projectType: prompt.projectType,
      style: prompt.style,
      typography: prompt.typography,
      colorPalette: prompt.colorPalette,
      customColors: colors,
      sections: [...prompt.sections],
      animations: [...prompt.animations],
      referenceStyle: prompt.referenceStyle,
      promptStrength: prompt.promptStrength,
      activePage: "builder",
    });
  },

    getGeneratedPrompt: () => {
      const state = get();
      return generatePrompt(state);
    },

    setExportFormat: (exportFormat) => set({ exportFormat }),
    setAutoSave: (autoSave) => set({ autoSave }),
    setShowWordCount: (showWordCount) => set({ showWordCount }),
    setAnimationsEnabled: (animationsEnabled) => set({ animationsEnabled }),
    setDefaultStrength: (defaultStrength) => set({ defaultStrength }),
    setConfirmDelete: (confirmDelete) => set({ confirmDelete }),
  }),
  {
    name: "promptforge-storage",
    partialize: (state) => ({
      theme: state.theme,
      accentColor: state.accentColor,
      savedPrompts: state.savedPrompts,
      exportFormat: state.exportFormat,
      autoSave: state.autoSave,
      showWordCount: state.showWordCount,
      animationsEnabled: state.animationsEnabled,
      defaultStrength: state.defaultStrength,
      confirmDelete: state.confirmDelete,
      communityPrompts: state.communityPrompts,
      templateCategories: state.templateCategories,
    }),
  }
));

export { PROJECT_LABELS, STYLE_LABELS, TYPO_LABELS, SECTION_LABELS, ANIMATION_LABELS, REFERENCE_LABELS, PALETTE_DATA, STRENGTH_DETAILS };
