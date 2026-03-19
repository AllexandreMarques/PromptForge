"use client";

import { useState, useCallback } from "react";
import { usePromptStore, type ThemeOption, type AccentColorId, type PromptStrength } from "@/store/usePromptStore";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { AvatarUpload } from "@/components/ui/AvatarUpload";
import { useUsage } from "@/context/UsageContext";
import { useToast } from "@/context/ToastContext";

/* ── Reusable Components ── */

function SettingRow({
  label,
  description,
  children,
  isProFeature,
  isLocked,
}: {
  label: string;
  description?: string;
  children: React.ReactNode;
  isProFeature?: boolean;
  isLocked?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between py-3 gap-6 ${isLocked ? "opacity-75" : ""}`}>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <div className="text-sm font-medium text-text">{label}</div>
          {isProFeature && (
            <span className="text-[9px] font-mono px-1.5 py-0.5 bg-accent/10 text-accent border border-accent/20 tracking-wider">
              PRO
            </span>
          )}
        </div>
        {description && (
          <div className="text-[11px] text-text-muted mt-0.5">{description}</div>
        )}
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  id,
  label,
  disabled
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  id: string;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      id={id}
      disabled={disabled}
      role="switch"
      aria-checked={checked}
      aria-label={label}
      title={label}
      onClick={() => onChange(!checked)}
      className={`relative w-10 h-5 transition-colors duration-200 ${
        checked ? "bg-accent" : "bg-border"
      } ${disabled ? "opacity-40 cursor-not-allowed" : ""}`}
    >
      <div
        className={`absolute top-0.5 w-4 h-4 bg-bg transition-transform duration-200 ${
          checked ? "translate-x-5" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}

function SelectPill({
  options,
  value,
  onChange,
  disabled
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}) {
  return (
    <div className={`flex items-center gap-0.5 bg-panel border border-border p-0.5 ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}>
      {options.map((opt) => (
        <button
          key={opt.value}
          disabled={disabled}
          onClick={() => onChange(opt.value)}
          className={`px-3 py-1 text-[11px] font-mono font-medium transition-all duration-200 ${
            value === opt.value
              ? "bg-accent-dim text-accent"
              : "text-text-muted hover:text-text"
          } ${disabled ? "pointer-events-none" : ""}`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function Kbd({ children }: { children: string }) {
  return (
    <kbd className="inline-flex items-center justify-center min-w-[24px] h-6 px-1.5 text-[10px] font-mono font-semibold text-text-secondary bg-surface border border-border">
      {children}
    </kbd>
  );
}

function ShortcutRow({ keys, action }: { keys: string[]; action: string }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-[12px] text-text-secondary">{action}</span>
      <div className="flex items-center gap-1">
        {keys.map((k, i) => (
          <span key={i} className="flex items-center gap-1">
            <Kbd>{k}</Kbd>
            {i < keys.length - 1 && (
              <span className="text-[10px] text-text-muted">+</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Constants ── */

const ACCENT_COLORS = [
  { id: "amber", color: "#F59E0B", label: "Forge Gold" },
  { id: "blue", color: "#3B82F6", label: "Electric" },
  { id: "green", color: "#22C55E", label: "Terminal" },
  { id: "purple", color: "#8B5CF6", label: "Cosmic" },
  { id: "red", color: "#EF4444", label: "Signal" },
  { id: "cyan", color: "#06B6D4", label: "Cryo" },
  { id: "rose", color: "#F43F5E", label: "Neon Rose" },
];



/* ── Settings Page ── */

export function SettingsPage() {
  const { savedPrompts } = usePromptStore();
  const clearLibrary = usePromptStore((s) => s.deletePrompt);
  const allPrompts = usePromptStore((s) => s.savedPrompts);

  const theme = usePromptStore((s) => s.theme);
  const setTheme = usePromptStore((s) => s.setTheme);
  const accentColor = usePromptStore((s) => s.accentColor);
  const setAccentColor = usePromptStore((s) => s.setAccentColor);

  const { profile, updateProfile, limit } = useUsage();
  const isFreePlan = limit !== Infinity;

  // Profile editing
  const [editingProfile, setEditingProfile] = useState(false);
  const [editName, setEditName] = useState("");
  const [editDob, setEditDob] = useState("");
  const [editAvatarUrl, setEditAvatarUrl] = useState("");
  
  const displayName = profile?.full_name || "PromptForge User";
  const displayEmail = profile?.email || "user@promptforge.dev";
  const displayAvatar = profile?.avatar_url || "";

  // Settings state from store
  const exportFormat = usePromptStore((s) => s.exportFormat);
  const setExportFormat = usePromptStore((s) => s.setExportFormat);
  const autoSave = usePromptStore((s) => s.autoSave);
  const setAutoSave = usePromptStore((s) => s.setAutoSave);
  const showWordCount = usePromptStore((s) => s.showWordCount);
  const setShowWordCount = usePromptStore((s) => s.setShowWordCount);
  const animationsEnabled = usePromptStore((s) => s.animationsEnabled);
  const setAnimationsEnabled = usePromptStore((s) => s.setAnimationsEnabled);
  const defaultStrength = usePromptStore((s) => s.defaultStrength);
  const setDefaultStrength = usePromptStore((s) => s.setDefaultStrength);
  const confirmDelete = usePromptStore((s) => s.confirmDelete);
  const setConfirmDelete = usePromptStore((s) => s.setConfirmDelete);

  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const handleClearLibrary = useCallback(() => {
    allPrompts.forEach((p) => clearLibrary(p.id));
    setShowClearConfirm(false);
  }, [allPrompts, clearLibrary]);

  const handleSaveProfile = useCallback(async () => {
    await updateProfile({
      full_name: editName,
      dob: editDob,
      avatar_url: editAvatarUrl,
    });
    setEditingProfile(false);
  }, [editName, editDob, editAvatarUrl, updateProfile]);

  const handleCancelEdit = useCallback(() => {
    setEditingProfile(false);
  }, []);

  const handleStartEdit = useCallback(() => {
    setEditName(profile?.full_name || "");
    setEditDob(profile?.dob || "");
    setEditAvatarUrl(profile?.avatar_url || "");
    setEditingProfile(true);
  }, [profile]);

  const handleReset = useCallback(() => {
    setTheme("dark");
    setAccentColor("amber");
    setExportFormat("markdown");
    setAutoSave(true);
    setShowWordCount(true);
    setAnimationsEnabled(true);
    setDefaultStrength("professional");
    setConfirmDelete(true);
    setResetDone(true);
    setTimeout(() => setResetDone(false), 2000);
  }, [setTheme, setAccentColor, setExportFormat, setAutoSave, setShowWordCount, setAnimationsEnabled, setDefaultStrength, setConfirmDelete]);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-8 h-14 border-b border-border flex-shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="font-mono text-sm font-semibold text-text tracking-tight">
            Settings
          </h1>
          <span className="text-[10px] font-mono text-text-muted bg-panel px-2 py-0.5 border border-border tracking-wider uppercase">
            v1.0.0
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-8 py-8 space-y-8">

          {/* ── Profile ── */}
          <section className="animate-fade-in-up">
            <h2 className="font-mono text-xs font-medium text-text-muted tracking-widest uppercase mb-4">
              Profile
            </h2>
            <div className="bg-panel border border-border p-5">
              {!editingProfile ? (
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-accent-dim border border-accent/20 flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {displayAvatar ? (
                      <img src={displayAvatar} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-xl font-mono font-bold text-accent uppercase">
                        {displayName[0]}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-text">
                      {displayName}
                    </div>
                    <div className="text-[12px] text-text-muted mt-0.5 max-w-sm truncate">
                      {displayEmail} {profile?.dob ? ` • Born ${profile.dob}` : ""}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[9px] font-mono font-semibold text-accent bg-accent-dim px-2 py-0.5 tracking-wider uppercase">
                        {isFreePlan ? "Free Plan" : "Pro Plan"}
                      </span>
                      <span className="text-[10px] font-mono text-text-muted">
                        {savedPrompts.length} prompts saved
                      </span>
                    </div>
                  </div>
                  <button
                    id="btn-edit-profile"
                    onClick={handleStartEdit}
                    className="px-3 py-1.5 text-[11px] font-medium text-text-secondary bg-surface border border-border hover:bg-panel-hover hover:text-text transition-all duration-200 flex-shrink-0"
                  >
                    Edit Profile
                  </button>
                </div>
              ) : (
                <div className="space-y-4 animate-fade-in-up">
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="edit-name" className="text-[10px] font-mono text-text-muted uppercase tracking-wider block mb-1">
                          Name
                        </label>
                        <input
                          id="edit-name"
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-surface border border-border text-text placeholder:text-text-muted focus:outline-none focus:border-accent/40 transition-colors duration-200 font-mono"
                        />
                      </div>
                      <div>
                        <label htmlFor="edit-dob" className="text-[10px] font-mono text-text-muted uppercase tracking-wider block mb-1">
                          Date of Birth
                        </label>
                        <input
                          id="edit-dob"
                          type="date"
                          value={editDob}
                          onChange={(e) => setEditDob(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-surface border border-border text-text placeholder:text-text-muted focus:outline-none focus:border-accent/40 transition-colors duration-200 font-mono"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-[10px] font-mono text-text-muted uppercase tracking-wider block mb-2">
                        Profile Picture
                      </label>
                      <AvatarUpload 
                        currentUrl={editAvatarUrl}
                        onUploadSuccess={async (url) => {
                          setEditAvatarUrl(url);
                          await updateProfile({ avatar_url: url });
                        }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-border mt-2">
                    <button
                      onClick={handleCancelEdit}
                      className="px-3 py-1.5 text-[11px] font-medium text-text-muted hover:text-text transition-colors duration-200"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveProfile}
                      className="px-4 py-1.5 text-[11px] font-medium bg-accent text-bg hover:bg-accent-hover transition-all duration-200"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* ── Appearance ── */}
          <section className="animate-fade-in-up" style={{ animationDelay: "60ms" }}>
            <h2 className="font-mono text-xs font-medium text-text-muted tracking-widest uppercase mb-4">
              Appearance
            </h2>
            <div className="bg-panel border border-border divide-y divide-border px-5">
              <SettingRow label="Theme" description="Interface color scheme">
                <SelectPill
                  options={[
                    { value: "dark", label: "Dark" },
                    { value: "light", label: "Light" },
                    { value: "system", label: "System" },
                  ]}
                  value={theme}
                  onChange={(val) => setTheme(val as "dark" | "light" | "system")}
                />
              </SettingRow>

              <SettingRow label="Accent Color" description="Primary brand color across the UI">
                <div className="flex items-center gap-1.5">
                  {ACCENT_COLORS.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setAccentColor(c.id as AccentColorId)}
                      title={c.label}
                      className={`w-6 h-6 border transition-all duration-200 ${
                        accentColor === c.id
                          ? "border-text scale-110"
                          : "border-border/50 hover:scale-105"
                      }`}
                      style={{ backgroundColor: c.color }}
                    />
                  ))}
                </div>
              </SettingRow>



              <SettingRow label="Animations" description="Enable entrance and hover animations">
                <Toggle id="toggle-animations" checked={animationsEnabled} onChange={setAnimationsEnabled} label="Toggle animations" />
              </SettingRow>
            </div>
          </section>

          {/* ── Builder Preferences ── */}
          <section className="animate-fade-in-up" style={{ animationDelay: "120ms" }}>
            <h2 className="font-mono text-xs font-medium text-text-muted tracking-widest uppercase mb-4">
              Builder Preferences
            </h2>
            <div className="bg-panel border border-border divide-y divide-border px-5">
              <SettingRow isProFeature isLocked={isFreePlan} label="Default Prompt Strength" description="Starting strength for new prompts">
                <SelectPill
                  options={[
                    { value: "basic", label: "Basic" },
                    { value: "professional", label: "Pro" },
                    { value: "advanced", label: "Adv" },
                    { value: "insane", label: "Insane" },
                  ]}
                  value={defaultStrength}
                  onChange={(val) => setDefaultStrength(val as PromptStrength)}
                  disabled={isFreePlan}
                />
              </SettingRow>

              <SettingRow isProFeature isLocked={isFreePlan} label="Auto-Save" description="Automatically save prompts when configuration changes">
                <Toggle id="toggle-autosave" checked={autoSave} onChange={setAutoSave} label="Toggle auto-save" disabled={isFreePlan} />
              </SettingRow>

              <SettingRow isProFeature isLocked={isFreePlan} label="Show Word Count" description="Display word and character count in the output panel">
                <Toggle id="toggle-wordcount" checked={showWordCount} onChange={setShowWordCount} label="Toggle word count" disabled={isFreePlan} />
              </SettingRow>

              <SettingRow isProFeature isLocked={isFreePlan} label="Export Format" description="Default file format for exported prompts">
                <SelectPill
                  options={[
                    { value: "markdown", label: ".md" },
                    { value: "text", label: ".txt" },
                    { value: "json", label: ".json" },
                  ]}
                  value={exportFormat}
                  onChange={(val) => setExportFormat(val as any)}
                  disabled={isFreePlan}
                />
              </SettingRow>
            </div>
          </section>



          {/* ── Danger Zone ── */}
          <section className="animate-fade-in-up" style={{ animationDelay: "240ms" }}>
            <h2 className="font-mono text-xs font-medium text-red tracking-widest uppercase mb-4">
              Danger Zone
            </h2>
            <div className="bg-panel border border-red/20 px-5">
              <SettingRow label="Confirm before deleting" description="Show a confirmation dialog before deleting prompts">
                <Toggle id="toggle-confirm-delete" checked={confirmDelete} onChange={setConfirmDelete} label="Toggle delete confirmation" />
              </SettingRow>

              <div className="py-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-text">Clear Prompt Library</div>
                  <div className="text-[11px] text-text-muted mt-0.5">
                    Permanently delete all {savedPrompts.length} saved prompts
                  </div>
                </div>
                {!showClearConfirm ? (
                  <button
                    id="btn-clear-library"
                    onClick={() => setShowClearConfirm(true)}
                    className="px-4 py-1.5 text-[11px] font-medium text-red bg-red/10 border border-red/20 hover:bg-red/20 transition-all duration-200"
                  >
                    Clear All
                  </button>
                ) : (
                  <div className="flex items-center gap-2 animate-fade-in-up">
                    <span className="text-[11px] text-red font-medium">Are you sure?</span>
                    <button
                      onClick={handleClearLibrary}
                      className="px-3 py-1.5 text-[11px] font-medium text-bg bg-red hover:bg-red/80 transition-all duration-200"
                    >
                      Yes, delete all
                    </button>
                    <button
                      onClick={() => setShowClearConfirm(false)}
                      className="px-3 py-1.5 text-[11px] font-medium text-text-muted hover:text-text transition-colors duration-200"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>

              <div className="py-4 border-t border-red/10 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-text">Reset All Settings</div>
                  <div className="text-[11px] text-text-muted mt-0.5">
                    Restore all preferences to their default values
                  </div>
                </div>
                <button
                  id="btn-reset-settings"
                  onClick={handleReset}
                  className={`px-4 py-1.5 text-[11px] font-medium transition-all duration-200 ${
                    resetDone
                      ? "bg-green-dim text-green border border-green/20"
                      : "text-text-secondary bg-surface border border-border hover:bg-panel-hover hover:text-text"
                  }`}
                >
                  {resetDone ? "✓ Reset!" : "Reset"}
                </button>
              </div>
            </div>
          </section>

          {/* ── Footer ── */}
          <div className="text-center py-6 space-y-1 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
            <div className="text-[11px] font-mono text-text-muted">
              PromptForge v1.0.0 · Built with Next.js + Zustand
            </div>
            <div className="text-[10px] text-text-muted/50">
              © 2026 PromptForge. Craft better prompts.
            </div>
          </div>

          <div className="h-4" />
        </div>
      </div>
    </div>
  );
}
