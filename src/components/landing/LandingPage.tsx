"use client";

import Link from "next/link";

const FEATURES = [
  { icon: "⚡", title: "Visual Prompt Builder", desc: "Configure prompts through an intuitive visual interface with real-time output." },
  { icon: "📚", title: "Template Library", desc: "20+ professionally crafted prompt templates across 5 categories." },
  { icon: "🌐", title: "Community Picks", desc: "Discover the most-used prompts from the PromptForge community." },
  { icon: "💾", title: "Prompt Library", desc: "Save, organize, and reuse your best prompts across sessions." },
  { icon: "⚡", title: "Instant Generation", desc: "Real-time prompt generation that updates as you configure." },
  { icon: "🎨", title: "Design System", desc: "Built for developers and designers with a clean, modern aesthetic." },
];

const TEMPLATES_PREVIEW = [
  { name: "SaaS Landing Page", category: "SaaS", style: "Modern SaaS" },
  { name: "Portfolio Showcase", category: "Portfolio", style: "Apple-inspired" },
  { name: "E-commerce Store", category: "E-commerce", style: "Minimal" },
  { name: "Dashboard App", category: "Dashboard", style: "Futuristic" },
  { name: "Agency Website", category: "Agency", style: "Glassmorphism" },
  { name: "Blog Platform", category: "Blog", style: "Editorial" },
];

export default function LandingPage() {
  return (
    <div className="bg-bg text-text" style={{ minHeight: "100vh" }}>
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-bg/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-accent flex items-center justify-center">
              <span className="text-bg font-bold text-xs font-mono">PF</span>
            </div>
            <span className="font-mono font-semibold text-text tracking-tight">PromptForge</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-text-muted">
            <a href="#features" className="hover:text-text transition-colors">Features</a>
            <a href="#templates" className="hover:text-text transition-colors">Templates</a>
            <a href="#pricing" className="hover:text-text transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-text-muted hover:text-text transition-colors font-medium">
              Login
            </Link>
            <Link href="/signup" className="bg-accent hover:bg-accent-hover text-bg text-sm font-mono font-semibold px-4 py-1.5 transition-colors duration-200">
              Get Started →
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-accent-dim border border-accent/20 px-3 py-1 mb-8">
            <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
            <span className="text-xs font-mono text-accent">Now in beta — free to use</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-text tracking-tight leading-tight mb-6">
            Build AI prompts
            <br />
            <span className="text-accent">visually</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
            PromptForge is a visual configuration tool for creating high-quality, production-ready AI prompts.
            Design systems, refine outputs, and ship faster.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/signup"
              className="bg-accent hover:bg-accent-hover text-bg font-mono font-semibold px-6 py-3 text-sm transition-colors duration-200 w-full sm:w-auto text-center"
            >
              Start Building Prompts
            </Link>
            <Link
              href="/signup"
              className="border border-border hover:border-accent/50 text-text-secondary hover:text-text font-mono text-sm px-6 py-3 transition-all duration-200 w-full sm:w-auto text-center"
            >
              Explore Templates →
            </Link>
          </div>
          <p className="text-xs text-text-muted mt-4">Free plan — 30 prompts/month. No credit card.</p>
        </div>
      </section>

      {/* Product Preview */}
      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-panel border border-border p-1">
            {/* Mock browser bar */}
            <div className="bg-surface border-b border-border px-4 py-2.5 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red/50" />
                <div className="w-3 h-3 rounded-full bg-accent/50" />
                <div className="w-3 h-3 rounded-full bg-green/50" />
              </div>
              <div className="flex-1 bg-bg border border-border px-3 py-0.5 text-center">
                <span className="text-xs text-text-muted font-mono">promptforge.app/builder</span>
              </div>
            </div>
            {/* Mock builder */}
            <div className="flex h-72 overflow-hidden">
              {/* Sidebar mock */}
              <div className="w-12 bg-bg border-r border-border flex flex-col items-center py-4 gap-3">
                {["⚡","📋","💾","👥","⚙"].map((icon, i) => (
                  <div key={i} className={`w-8 h-8 flex items-center justify-center text-sm ${i === 0 ? "bg-accent-dim border border-accent/30 text-accent" : "text-text-muted hover:text-text"}`}>
                    {icon}
                  </div>
                ))}
              </div>
              {/* Configurator mock */}
              <div className="flex-1 bg-surface p-4 border-r border-border">
                <div className="text-xs font-mono text-accent mb-3 uppercase tracking-wider">Builder</div>
                {["Project Type", "Visual Style", "Typography", "Color Palette", "Sections"].map((label, i) => (
                  <div key={i} className="mb-2">
                    <div className="text-[10px] font-mono text-text-muted mb-1">{label}</div>
                    <div className="bg-bg border border-border px-2 py-1 text-[10px] text-text-secondary">
                      {["Landing Page", "Minimal", "Modern Sans", "Midnight", "Hero + Features"][i]}
                    </div>
                  </div>
                ))}
              </div>
              {/* Output mock */}
              <div className="flex-1 bg-bg p-4">
                <div className="text-xs font-mono text-accent mb-3 uppercase tracking-wider">Output</div>
                <div className="text-[10px] text-text-secondary font-mono leading-relaxed">
                  <p className="mb-1">Design and build a landing page</p>
                  <p className="mb-1">with the following specifications:</p>
                  <p className="mb-1 text-accent">## Visual Style</p>
                  <p className="mb-1">- Approach: Minimal</p>
                  <p className="mb-1">- Typography: Modern Sans</p>
                  <p className="mb-1 text-accent">## Color Palette</p>
                  <p className="mb-0.5">- Background: #0F172A</p>
                  <p className="mb-0.5">- Surface: #1E293B</p>
                  <p className="mb-0.5">- Primary: #6366F1</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 border-t border-border">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-xs font-mono text-accent uppercase tracking-widest mb-3">Features</div>
            <h2 className="text-3xl font-bold text-text">Everything you need to craft better prompts</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f, i) => (
              <div key={i} className="bg-panel border border-border p-5 hover:border-accent/30 transition-colors duration-300">
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="text-sm font-semibold text-text mb-2">{f.title}</h3>
                <p className="text-xs text-text-muted leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates */}
      <section id="templates" className="py-24 px-6 border-t border-border">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-xs font-mono text-accent uppercase tracking-widest mb-3">Templates</div>
            <h2 className="text-3xl font-bold text-text">Start from a proven template</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {TEMPLATES_PREVIEW.map((t, i) => (
              <div key={i} className="bg-panel border border-border p-4 hover:border-accent/30 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group">
                <div className="w-full h-20 bg-surface border border-border mb-3 flex items-center justify-center">
                  <span className="text-text-muted text-xs font-mono">{t.style}</span>
                </div>
                <div className="text-xs font-mono text-accent mb-0.5">{t.category}</div>
                <div className="text-sm font-medium text-text">{t.name}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/signup" className="text-sm text-accent hover:text-accent-hover font-mono transition-colors">
              View all 20 templates →
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 border-t border-border">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-xs font-mono text-accent uppercase tracking-widest mb-3">Pricing</div>
            <h2 className="text-3xl font-bold text-text">Simple, transparent pricing</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Free */}
            <div className="bg-panel border border-border p-6">
              <div className="text-xs font-mono text-text-muted uppercase tracking-widest mb-2">Free</div>
              <div className="text-4xl font-bold text-text mb-1">$0</div>
              <div className="text-xs text-text-muted mb-6">per month</div>
              <ul className="space-y-2 mb-6">
                {["30 prompts/month", "All configurators", "Template library", "Community picks"].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-text-secondary">
                    <span className="text-green text-xs">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block text-center border border-border hover:border-accent/50 text-text font-mono text-sm py-2.5 transition-all duration-200">
                Get Started Free
              </Link>
            </div>
            {/* Pro */}
            <div className="bg-panel border border-accent/30 p-6 relative">
              <div className="absolute top-3 right-3 bg-accent text-bg text-[10px] font-mono font-bold px-2 py-0.5">POPULAR</div>
              <div className="text-xs font-mono text-accent uppercase tracking-widest mb-2">Pro</div>
              <div className="text-4xl font-bold text-text mb-1">$10</div>
              <div className="text-xs text-text-muted mb-6">per month</div>
              <ul className="space-y-2 mb-6">
                {["Unlimited prompts", "All Free features", "Prompt sharing", "Priority support", "Early access to features"].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-text-secondary">
                    <span className="text-accent text-xs">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block text-center bg-accent hover:bg-accent-hover text-bg font-mono text-sm font-semibold py-2.5 transition-colors duration-200">
                Upgrade to Pro →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 border-t border-border">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-text mb-4">Ready to build better prompts?</h2>
          <p className="text-text-muted mb-8">Join developers and designers crafting production-ready AI prompts with PromptForge.</p>
          <Link href="/signup" className="inline-block bg-accent hover:bg-accent-hover text-bg font-mono font-semibold px-8 py-3 text-sm transition-colors duration-200">
            Start Building for Free →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-accent flex items-center justify-center">
                <span className="text-bg font-bold text-[10px] font-mono">PF</span>
              </div>
              <span className="font-mono text-sm font-semibold text-text">PromptForge</span>
            </div>
            <p className="text-xs text-text-muted max-w-xs">Visual AI prompt builder for developers and designers.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
            <div>
              <div className="text-xs font-mono text-text-muted uppercase tracking-wider mb-3">Product</div>
              <ul className="space-y-2">
                <li><Link href="/signup" className="text-text-secondary hover:text-text transition-colors">Builder</Link></li>
                <li><Link href="/signup" className="text-text-secondary hover:text-text transition-colors">Templates</Link></li>
                <li><Link href="/signup" className="text-text-secondary hover:text-text transition-colors">Community</Link></li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-mono text-text-muted uppercase tracking-wider mb-3">Pricing</div>
              <ul className="space-y-2">
                <li><a href="#pricing" className="text-text-secondary hover:text-text transition-colors">Free Plan</a></li>
                <li><a href="#pricing" className="text-text-secondary hover:text-text transition-colors">Pro Plan</a></li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-mono text-text-muted uppercase tracking-wider mb-3">Account</div>
              <ul className="space-y-2">
                <li><Link href="/login" className="text-text-secondary hover:text-text transition-colors">Login</Link></li>
                <li><Link href="/signup" className="text-text-secondary hover:text-text transition-colors">Sign Up</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-5xl mx-auto mt-12 pt-6 border-t border-border flex items-center justify-between">
          <span className="text-xs text-text-muted">© 2025 PromptForge. All rights reserved.</span>
          <span className="text-xs text-text-muted font-mono">v2.0</span>
        </div>
      </footer>
    </div>
  );
}
