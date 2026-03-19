"use client";

import { useState, useCallback, useMemo, useEffect, useRef } from "react";
import { usePromptStore } from "@/store/usePromptStore";
import { useToast } from "@/context/ToastContext";
import { useAuth } from "@/context/AuthContext";
import { useUsage } from "@/context/UsageContext";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { createClient } from "@/lib/supabase";

export function PromptOutputPanel() {
  const getGeneratedPrompt = usePromptStore((s) => s.getGeneratedPrompt);
  const projectType = usePromptStore((s) => s.projectType);
  const style = usePromptStore((s) => s.style);
  const typography = usePromptStore((s) => s.typography);
  const sections = usePromptStore((s) => s.sections);
  const animations = usePromptStore((s) => s.animations);
  const referenceStyle = usePromptStore((s) => s.referenceStyle);
  const colorPalette = usePromptStore((s) => s.colorPalette);
  const customColors = usePromptStore((s) => s.customColors);
  const promptStrength = usePromptStore((s) => s.promptStrength);

  const { addToast } = useToast();
  const { user } = useAuth();
  const { isLocked, usage, limit, increment } = useUsage();

  const [copied, setCopied] = useState(false);
  const [showSave, setShowSave] = useState(false);
  const [saveTitle, setSaveTitle] = useState("");
  const [saved, setSaved] = useState(false);
  const [sharing, setSharing] = useState(false);
  const savePrompt = usePromptStore((s) => s.savePrompt);

  const prompt = useMemo(
    () => getGeneratedPrompt(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [projectType, style, typography, sections, animations, referenceStyle, colorPalette, customColors, promptStrength]
  );

  // Reset saved state when prompt changes
  useEffect(() => {
    setSaved(false);
  }, [prompt]);

  const wordCount = prompt.split(/\s+/).filter(Boolean).length;
  const charCount = prompt.length;

  const lastIncrementedRef = useRef("");

  const trackUsage = useCallback(async () => {
    if (prompt === lastIncrementedRef.current) return true;
    const ok = await increment();
    if (ok) lastIncrementedRef.current = prompt;
    return ok;
  }, [prompt, increment]);

  const handleCopy = useCallback(async () => {
    if (isLocked) {
      addToast("Free plan limit reached — upgrade to Pro!", "error");
      return;
    }
    const ok = await trackUsage();
    if (!ok) {
      addToast("Monthly limit reached. Upgrade for unlimited prompts.", "error");
      return;
    }
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = prompt;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    addToast("Prompt copied!", "success");
  }, [prompt, isLocked, trackUsage, addToast]);

  const handleExport = useCallback(async () => {
    if (isLocked) {
      addToast("Free plan limit reached — upgrade to Pro!", "error");
      return;
    }
    const ok = await trackUsage();
    if (!ok) {
      addToast("Monthly limit reached. Upgrade for unlimited prompts.", "error");
      return;
    }
    const blob = new Blob([prompt], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `promptforge-${promptStrength}-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
    addToast("Prompt exported!", "success");
  }, [prompt, promptStrength, isLocked, trackUsage, addToast]);

  const handleSave = useCallback(async () => {
    if (isLocked) {
      addToast("Free plan limit reached — upgrade to Pro!", "error");
      return;
    }
    const ok = await trackUsage();
    if (!ok) {
      addToast("Monthly limit reached. Upgrade for unlimited prompts.", "error");
      return;
    }
    const title = saveTitle.trim() || `Prompt ${new Date().toLocaleString()}`;
    savePrompt(title);
    setSaveTitle("");
    setShowSave(false);
    setSaved(true);
    addToast(`"${title}" saved to your library!`, "success");
  }, [saveTitle, savePrompt, isLocked, trackUsage, addToast]);

  const handleShare = useCallback(async () => {
    if (!user) {
      addToast("Sign in to share prompts", "error");
      return;
    }
    setSharing(true);
    const supabase = createClient();
    const { data, error } = await supabase
      .from("shared_prompts")
      .insert({
        user_id: user.id,
        title: saveTitle || `Prompt by ${user.email}`,
        content: prompt,
        tags: [],
      })
      .select()
      .single();

    if (error || !data) {
      addToast("Failed to share prompt", "error");
    } else {
      const url = `${window.location.origin}/p/${data.id}`;
      await navigator.clipboard.writeText(url);
      addToast("Share link copied to clipboard!", "success");
    }
    setSharing(false);
  }, [user, prompt, saveTitle, addToast]);

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onSave: () => setShowSave(true),
    onCopy: handleCopy,
  });

  // Reset Ctrl+C handling on isLocked change
  useEffect(() => {}, [isLocked]);

  return (
    <div className="flex flex-col h-full bg-surface">
      {/* Header */}
      <div className="flex items-center justify-between px-5 h-14 border-b border-border flex-shrink-0">
        <div className="flex items-center gap-3">
          <h2 className="font-mono text-sm font-semibold text-text tracking-tight">
            Output
          </h2>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-green animate-pulse" />
            <span className="text-[10px] font-mono text-green">Live</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Usage badge */}
          {user && (
            <span className={`text-[10px] font-mono px-2 py-0.5 border ${isLocked ? "border-red/30 text-red bg-red/5" : "border-border text-text-muted"}`}>
              {limit === Infinity ? "∞" : isLocked ? "Locked" : `${usage}/${limit}`}
            </span>
          )}
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-text-muted">
            <span>{wordCount} words</span>
            <span className="text-border">·</span>
            <span>{charCount} chars</span>
          </div>
        </div>
      </div>

      {/* Prompt Display */}
      <div className="flex-1 overflow-y-auto relative">
        <div className="p-5">
          <pre
            className={`font-mono text-[13px] text-text-secondary leading-relaxed whitespace-pre-wrap break-words select-none transition-all duration-300 ${
              isLocked ? "blur-sm" : ""
            }`}
          >
            {prompt || (
              <span className="text-text-muted italic">
                Configure your prompt settings to generate output...
              </span>
            )}
          </pre>
        </div>

        {/* Lock Overlay */}
        {isLocked && (
          <div className="absolute inset-0 flex items-center justify-center bg-bg/70 backdrop-blur-sm">
            <div className="text-center px-6 py-5 bg-panel border border-border max-w-xs">
              <div className="text-2xl mb-3">🔒</div>
              <p className="text-sm text-text font-medium mb-1">Free plan limit reached</p>
              <p className="text-xs text-text-muted mb-4">
                Upgrade to Pro to continue copying prompts.
              </p>
              <a
                href="#pricing"
                className="inline-block bg-accent hover:bg-accent-hover text-bg font-mono text-xs font-semibold px-4 py-2 transition-colors duration-200"
              >
                Upgrade to Pro →
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Save Title Input (inline) */}
      {showSave && (
        <div className="border-t border-border px-5 py-3 flex items-center gap-2 animate-fade-in-up">
          <input
            id="save-title-input"
            type="text"
            placeholder="Prompt title..."
            value={saveTitle}
            onChange={(e) => setSaveTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            autoFocus
            className="flex-1 px-3 py-2 text-sm bg-panel border border-border text-text placeholder:text-text-muted focus:outline-none focus:border-accent/40 transition-colors duration-200 font-mono"
          />
          <button
            onClick={handleSave}
            className="px-4 py-2 text-sm font-medium bg-accent text-bg hover:bg-accent-hover transition-all duration-200"
          >
            Save
          </button>
          <button
            onClick={() => { setShowSave(false); setSaveTitle(""); }}
            className="px-3 py-2 text-sm font-medium text-text-muted hover:text-text transition-colors duration-200"
          >
            ✕
          </button>
        </div>
      )}

      {/* Action Bar */}
      <div className="border-t border-border px-5 py-3 flex items-center gap-2 flex-shrink-0 flex-wrap">
        <button
          id="copy-prompt"
          onClick={handleCopy}
          disabled={isLocked}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-200 ${
            isLocked
              ? "opacity-40 cursor-not-allowed bg-panel border border-border text-text-muted"
              : copied
              ? "bg-green-dim text-green border border-green/20"
              : "bg-accent text-bg hover:bg-accent-hover"
          }`}
        >
          {copied ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Copied
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="0" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copy
            </>
          )}
        </button>

        <button
          id="save-prompt"
          onClick={() => setShowSave(!showSave)}
          disabled={isLocked}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-200 ${
            isLocked
              ? "opacity-40 cursor-not-allowed text-text-muted bg-panel border border-border"
              : saved
              ? "bg-green-dim text-green border border-green/20 hover:bg-green-dim/80 hover:text-green-light"
              : "text-text-secondary bg-panel border border-border hover:bg-panel-hover hover:text-text"
          }`}
        >
          {saved ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          )}
          {saved ? "Saved" : "Save"}
        </button>

        <button
          id="export-prompt"
          onClick={handleExport}
          disabled={isLocked}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-200 ${
            isLocked
              ? "opacity-40 cursor-not-allowed text-text-muted bg-panel border border-border"
              : "text-text-secondary bg-panel border border-border hover:bg-panel-hover hover:text-text"
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Export
        </button>

        {/* Share button */}
        {user && (
          <button
            id="share-prompt"
            onClick={handleShare}
            disabled={sharing}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-text-secondary bg-panel border border-border hover:bg-panel-hover hover:text-text transition-all duration-200 disabled:opacity-60"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
              <polyline points="16 6 12 2 8 6" />
              <line x1="12" y1="2" x2="12" y2="15" />
            </svg>
            {sharing ? "Sharing…" : "Share"}
          </button>
        )}
      </div>
    </div>
  );
}
