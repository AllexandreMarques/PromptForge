import type {
  ProjectType,
  StyleOption,
  TypographyOption,
  SectionOption,
  AnimationOption,
  ReferenceStyle,
  ColorPaletteId,
  PromptStrength,
} from "@/store/usePromptStore";

export interface TemplateConfig {
  projectType: ProjectType;
  style: StyleOption;
  typography: TypographyOption;
  colorPalette: ColorPaletteId;
  sections: SectionOption[];
  animations: AnimationOption[];
  referenceStyle: ReferenceStyle;
  promptStrength: PromptStrength;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  config: TemplateConfig;
  previewUrl?: string;
  tags?: string[];
}

export interface TemplateCategory {
  id: string;
  name: string;
  templates: Template[];
}

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  {
    id: "saas-landing",
    name: "SaaS Landing Page",
    templates: [
      {
        id: "modern-saas-landing",
        name: "Modern SaaS Landing Page",
        description: "Clean, conversion-focused landing with bold typography and feature highlights",
        category: "saas-landing",
        icon: "◆",
        config: {
          projectType: "landing-page",
          style: "modern-saas",
          typography: "startup-bold",
          colorPalette: "ocean",
          sections: ["hero", "feature-grid", "pricing", "testimonials", "cta", "footer"],
          animations: ["hover-effects", "scroll-reveal", "micro-interactions"],
          referenceStyle: "stripe",
          promptStrength: "advanced",
        },
      },
      {
        id: "ai-product-landing",
        name: "AI Product Landing Page",
        description: "Dark, futuristic design with neon accents for AI/ML products",
        category: "saas-landing",
        icon: "⬡",
        config: {
          projectType: "landing-page",
          style: "futuristic",
          typography: "tech",
          colorPalette: "midnight",
          sections: ["hero", "feature-grid", "pricing", "faq", "cta", "footer"],
          animations: ["hover-effects", "scroll-reveal", "micro-interactions", "parallax"],
          referenceStyle: "linear",
          promptStrength: "insane",
        },
      },
      {
        id: "startup-growth-landing",
        name: "Startup Growth Landing Page",
        description: "Energetic, growth-oriented design with social proof and metrics",
        category: "saas-landing",
        icon: "△",
        config: {
          projectType: "landing-page",
          style: "modern-saas",
          typography: "startup-bold",
          colorPalette: "sunset",
          sections: ["hero", "feature-grid", "testimonials", "pricing", "cta", "footer"],
          animations: ["hover-effects", "scroll-reveal"],
          referenceStyle: "vercel",
          promptStrength: "professional",
        },
      },
      {
        id: "minimal-devtool-landing",
        name: "Minimal Developer Tool Landing Page",
        description: "Stripped-down, code-focused landing for dev tools and CLIs",
        category: "saas-landing",
        icon: "▣",
        config: {
          projectType: "landing-page",
          style: "minimal",
          typography: "tech",
          colorPalette: "monochrome",
          sections: ["hero", "feature-grid", "faq", "cta", "footer"],
          animations: ["hover-effects", "scroll-reveal"],
          referenceStyle: "raycast",
          promptStrength: "advanced",
        },
      },
    ],
  },
  {
    id: "startup-website",
    name: "Startup Website",
    templates: [
      {
        id: "tech-startup",
        name: "Tech Startup Website",
        description: "Multi-page startup site with product demos and team sections",
        category: "startup-website",
        icon: "⬢",
        config: {
          projectType: "saas-website",
          style: "modern-saas",
          typography: "modern-sans",
          colorPalette: "ocean",
          sections: ["hero", "feature-grid", "testimonials", "pricing", "faq", "cta", "footer"],
          animations: ["hover-effects", "scroll-reveal", "micro-interactions"],
          referenceStyle: "vercel",
          promptStrength: "advanced",
        },
      },
      {
        id: "product-launch",
        name: "Product Launch Website",
        description: "High-impact launch page with countdown, waitlist, and feature reveals",
        category: "startup-website",
        icon: "◇",
        config: {
          projectType: "saas-website",
          style: "futuristic",
          typography: "startup-bold",
          colorPalette: "sunset",
          sections: ["hero", "feature-grid", "cta", "faq", "footer"],
          animations: ["hover-effects", "scroll-reveal", "parallax"],
          referenceStyle: "linear",
          promptStrength: "professional",
        },
      },
      {
        id: "venture-startup",
        name: "Venture Startup Website",
        description: "Investor-ready website with traction metrics and vision narrative",
        category: "startup-website",
        icon: "△",
        config: {
          projectType: "saas-website",
          style: "apple-inspired",
          typography: "editorial",
          colorPalette: "monochrome",
          sections: ["hero", "feature-grid", "testimonials", "cta", "footer"],
          animations: ["hover-effects", "scroll-reveal"],
          referenceStyle: "stripe",
          promptStrength: "advanced",
        },
      },
      {
        id: "early-stage-startup",
        name: "Early-Stage Startup Website",
        description: "Simple, trust-building site with clear value proposition",
        category: "startup-website",
        icon: "◆",
        config: {
          projectType: "saas-website",
          style: "minimal",
          typography: "modern-sans",
          colorPalette: "forest",
          sections: ["hero", "feature-grid", "cta", "footer"],
          animations: ["hover-effects", "scroll-reveal"],
          referenceStyle: "notion",
          promptStrength: "professional",
        },
      },
    ],
  },
  {
    id: "portfolio",
    name: "Portfolio Website",
    templates: [
      {
        id: "developer-portfolio",
        name: "Developer Portfolio",
        description: "Terminal-aesthetic portfolio with project showcases and code samples",
        category: "portfolio",
        icon: "▣",
        config: {
          projectType: "portfolio",
          style: "minimal",
          typography: "tech",
          colorPalette: "monochrome",
          sections: ["hero", "feature-grid", "testimonials", "cta", "footer"],
          animations: ["hover-effects", "micro-interactions"],
          referenceStyle: "raycast",
          promptStrength: "advanced",
        },
      },
      {
        id: "designer-portfolio",
        name: "Designer Portfolio",
        description: "Visual-first portfolio with project grids and case study layouts",
        category: "portfolio",
        icon: "◇",
        config: {
          projectType: "portfolio",
          style: "apple-inspired",
          typography: "editorial",
          colorPalette: "midnight",
          sections: ["hero", "feature-grid", "testimonials", "footer"],
          animations: ["hover-effects", "scroll-reveal", "parallax"],
          referenceStyle: "linear",
          promptStrength: "advanced",
        },
      },
      {
        id: "creative-portfolio",
        name: "Creative Portfolio",
        description: "Bold, expressive portfolio with experimental layouts and rich media",
        category: "portfolio",
        icon: "⬡",
        config: {
          projectType: "portfolio",
          style: "futuristic",
          typography: "startup-bold",
          colorPalette: "sunset",
          sections: ["hero", "feature-grid", "cta", "footer"],
          animations: ["hover-effects", "scroll-reveal", "micro-interactions", "parallax"],
          referenceStyle: "stripe",
          promptStrength: "insane",
        },
      },
      {
        id: "minimal-personal",
        name: "Minimal Personal Portfolio",
        description: "Ultra-clean single-page portfolio focused on content",
        category: "portfolio",
        icon: "△",
        config: {
          projectType: "portfolio",
          style: "minimal",
          typography: "modern-sans",
          colorPalette: "monochrome",
          sections: ["hero", "feature-grid", "footer"],
          animations: ["hover-effects"],
          referenceStyle: "notion",
          promptStrength: "professional",
        },
      },
    ],
  },
  {
    id: "dev-docs",
    name: "Developer Documentation",
    templates: [
      {
        id: "api-docs",
        name: "API Documentation",
        description: "Structured API docs with endpoint references and code examples",
        category: "dev-docs",
        icon: "▣",
        config: {
          projectType: "web-app",
          style: "minimal",
          typography: "tech",
          colorPalette: "monochrome",
          sections: ["hero", "feature-grid", "faq", "footer"],
          animations: ["hover-effects"],
          referenceStyle: "raycast",
          promptStrength: "advanced",
        },
      },
      {
        id: "dev-docs-portal",
        name: "Developer Docs Portal",
        description: "Full documentation site with sidebar navigation and search",
        category: "dev-docs",
        icon: "⬢",
        config: {
          projectType: "web-app",
          style: "minimal",
          typography: "tech",
          colorPalette: "ocean",
          sections: ["hero", "feature-grid", "faq", "cta", "footer"],
          animations: ["hover-effects", "scroll-reveal"],
          referenceStyle: "vercel",
          promptStrength: "advanced",
        },
      },
      {
        id: "product-docs",
        name: "Product Documentation Website",
        description: "User-friendly docs with guides, tutorials, and API reference",
        category: "dev-docs",
        icon: "◇",
        config: {
          projectType: "web-app",
          style: "apple-inspired",
          typography: "modern-sans",
          colorPalette: "midnight",
          sections: ["hero", "feature-grid", "faq", "footer"],
          animations: ["hover-effects", "scroll-reveal"],
          referenceStyle: "notion",
          promptStrength: "professional",
        },
      },
      {
        id: "technical-kb",
        name: "Technical Knowledge Base",
        description: "Searchable knowledge base with categorized articles",
        category: "dev-docs",
        icon: "◆",
        config: {
          projectType: "web-app",
          style: "minimal",
          typography: "modern-sans",
          colorPalette: "forest",
          sections: ["hero", "feature-grid", "faq", "footer"],
          animations: ["hover-effects"],
          referenceStyle: "notion",
          promptStrength: "professional",
        },
      },
    ],
  },
  {
    id: "web-app-ui",
    name: "Web App UI",
    templates: [
      {
        id: "saas-dashboard",
        name: "SaaS Dashboard UI",
        description: "Data-rich dashboard with charts, tables, and metric cards",
        category: "web-app-ui",
        icon: "▣",
        config: {
          projectType: "dashboard-ui",
          style: "modern-saas",
          typography: "modern-sans",
          colorPalette: "midnight",
          sections: ["hero", "feature-grid", "cta", "footer"],
          animations: ["hover-effects", "micro-interactions"],
          referenceStyle: "linear",
          promptStrength: "insane",
        },
      },
      {
        id: "admin-dashboard",
        name: "Admin Dashboard",
        description: "Full admin panel with user management, settings, and analytics",
        category: "web-app-ui",
        icon: "⬢",
        config: {
          projectType: "dashboard-ui",
          style: "minimal",
          typography: "modern-sans",
          colorPalette: "monochrome",
          sections: ["hero", "feature-grid", "footer"],
          animations: ["hover-effects", "micro-interactions"],
          referenceStyle: "notion",
          promptStrength: "advanced",
        },
      },
      {
        id: "ai-tool-interface",
        name: "AI Tool Interface",
        description: "Chat-based AI interface with conversation history and settings",
        category: "web-app-ui",
        icon: "⬡",
        config: {
          projectType: "web-app",
          style: "futuristic",
          typography: "tech",
          colorPalette: "midnight",
          sections: ["hero", "feature-grid", "cta", "footer"],
          animations: ["hover-effects", "micro-interactions", "scroll-reveal"],
          referenceStyle: "raycast",
          promptStrength: "insane",
        },
      },
      {
        id: "productivity-webapp",
        name: "Productivity Web App UI",
        description: "Task management app with boards, lists, and calendar views",
        category: "web-app-ui",
        icon: "◆",
        config: {
          projectType: "web-app",
          style: "apple-inspired",
          typography: "modern-sans",
          colorPalette: "ocean",
          sections: ["hero", "feature-grid", "pricing", "cta", "footer"],
          animations: ["hover-effects", "micro-interactions"],
          referenceStyle: "notion",
          promptStrength: "advanced",
        },
      },
    ],
  },
];
