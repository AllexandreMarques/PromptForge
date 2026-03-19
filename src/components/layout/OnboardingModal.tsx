"use client";

import { useState } from "react";
import { useUsage } from "@/context/UsageContext";
import { AvatarUpload } from "@/components/ui/AvatarUpload";

export function OnboardingModal() {
  const { profile, updateProfile, loading } = useUsage();
  
  const needsOnboarding = !loading && profile && !profile.full_name;

  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [avatar, setAvatar] = useState("");
  const [saving, setSaving] = useState(false);

  if (!needsOnboarding) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    await updateProfile({
      full_name: name.trim(),
      dob,
      avatar_url: avatar.trim() || null,
    });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg/90 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-sm bg-panel border border-border shadow-2xl p-6 relative overflow-hidden animate-fade-in-up">
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-accent/20 to-transparent pointer-events-none" />

        <h2 className="text-xl font-mono font-bold text-text mb-1 tracking-tight">
          Welcome to PromptForge
        </h2>
        <p className="text-[12px] text-text-muted mb-6 max-w-[280px]">
          Let's set up your profile before you start building.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="onboard-name" className="text-[10px] font-mono text-text-muted uppercase tracking-wider block mb-1">
              Your Name *
            </label>
            <input
              id="onboard-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. John Doe"
              className="w-full px-3 py-2 text-sm bg-surface border border-border text-text placeholder:text-text-muted focus:outline-none focus:border-accent/40 transition-colors duration-200 font-mono"
            />
          </div>

          <div>
            <label htmlFor="onboard-dob" className="text-[10px] font-mono text-text-muted uppercase tracking-wider block mb-1">
              Date of Birth <span className="text-text-muted/50 lowercase tracking-normal">(optional)</span>
            </label>
            <input
              id="onboard-dob"
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-surface border border-border text-text placeholder:text-text-muted focus:outline-none focus:border-accent/40 transition-colors duration-200 font-mono"
            />
          </div>

          <div>
            <label className="text-[10px] font-mono text-text-muted uppercase tracking-wider block mb-2">
              Profile Picture <span className="text-text-muted/50 lowercase tracking-normal">(optional)</span>
            </label>
            <AvatarUpload 
              currentUrl={avatar}
              onUploadSuccess={(url) => setAvatar(url)}
            />
          </div>

          <div className="pt-4 border-t border-border mt-6">
            <button
              type="submit"
              disabled={saving || !name.trim()}
              className="w-full px-4 py-2.5 text-[11px] font-bold bg-accent text-bg hover:bg-accent-hover transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest shadow-[0_0_15px_rgba(var(--accent-rgb),0.2)]"
            >
              {saving ? "Saving..." : "Complete Setup"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
