"use client";

import { useState, useCallback } from "react";
import { usePromptStore, PROJECT_LABELS } from "@/store/usePromptStore";
import type { SavedPrompt } from "@/store/usePromptStore";
import { useToast } from "@/context/ToastContext";

function PromptCard({ prompt }: { prompt: SavedPrompt }) {
  const { deletePrompt, duplicatePrompt, loadPrompt } = usePromptStore();
  const [copied, setCopied] = useState(false);
  const { addToast } = useToast();

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(prompt.promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      addToast("Prompt copied!", "success");
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = prompt.promptText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      addToast("Prompt copied!", "success");
    }
  }, [prompt.promptText, addToast]);

  const date = new Date(prompt.createdAt);
  const dateStr = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="group flex flex-col bg-panel border border-border transition-all duration-300 hover:border-accent/30 hover:-translate-y-0.5 hover:shadow-[0_4px_24px_rgba(245,158,11,0.06)]">
      {/* Card Header */}
      <div className="px-4 pt-4 pb-3">
        <h3 className="text-sm font-semibold text-text mb-1 truncate group-hover:text-accent transition-colors duration-200">
          {prompt.title}
        </h3>
        <div className="flex items-center gap-2 text-[10px] font-mono text-text-muted">
          <span className="bg-surface px-1.5 py-0.5 border border-border">
            {PROJECT_LABELS[prompt.projectType]}
          </span>
          <span>{dateStr}</span>
        </div>
      </div>

      {/* Preview */}
      <div className="px-4 pb-3 flex-1">
        <p className="text-[11px] text-text-muted leading-relaxed line-clamp-3 font-mono">
          {prompt.promptText.slice(0, 150)}...
        </p>
      </div>

      {/* Actions */}
      <div className="border-t border-border px-3 py-2 flex items-center gap-1">
        <button
          onClick={() => { loadPrompt(prompt.id); addToast(`"${prompt.title}" opened in Builder`, "success"); }}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-text-secondary hover:bg-accent hover:text-bg transition-all duration-200"
          title="Open in Builder"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
          </svg>
          Open
        </button>

        <button
          onClick={handleCopy}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium transition-all duration-200 ${
            copied
              ? "text-green bg-green-dim"
              : "text-text-secondary hover:bg-panel-hover hover:text-text"
          }`}
          title="Copy to clipboard"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {copied ? (
              <polyline points="20 6 9 17 4 12" />
            ) : (
              <>
                <rect x="9" y="9" width="13" height="13" rx="0" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </>
            )}
          </svg>
          {copied ? "Copied" : "Copy"}
        </button>

        <button
          onClick={() => { duplicatePrompt(prompt.id); addToast("Prompt duplicated!", "success"); }}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-text-secondary hover:bg-panel-hover hover:text-text transition-all duration-200"
          title="Duplicate"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="8" y="8" width="14" height="14" rx="0" />
            <path d="M4 16H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v1" />
          </svg>
          Dupe
        </button>

        <button
          onClick={() => { deletePrompt(prompt.id); addToast("Prompt deleted", "error"); }}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-text-secondary hover:bg-red/10 hover:text-red transition-all duration-200 ml-auto"
          title="Delete"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6h18" />
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
          </svg>
          Delete
        </button>
      </div>
    </div>
  );
}

export function PromptLibraryPage() {
  const { savedPrompts, setActivePage } = usePromptStore();
  const [search, setSearch] = useState("");

  const filtered = savedPrompts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      PROJECT_LABELS[p.projectType]
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-8 h-14 border-b border-border flex-shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="font-mono text-sm font-semibold text-text tracking-tight">
            Prompt Library
          </h1>
          <span className="text-[10px] font-mono text-accent bg-accent-dim px-2 py-0.5 tracking-wider uppercase">
            {savedPrompts.length} saved
          </span>
        </div>
      </div>

      {/* Search */}
      {savedPrompts.length > 0 && (
        <div className="px-8 pt-5 pb-2">
          <div className="relative">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              id="library-search"
              type="text"
              placeholder="Search by title or project type..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-panel border border-border text-text placeholder:text-text-muted focus:outline-none focus:border-accent/40 transition-colors duration-200 font-mono"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-8 py-5">
        {savedPrompts.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center h-full animate-fade-in-up">
            <div className="w-16 h-16 flex items-center justify-center bg-panel border border-border mb-4">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-text-muted"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
              </svg>
            </div>
            <h2 className="font-mono text-sm font-semibold text-text mb-1">
              Your Prompt Library is empty.
            </h2>
            <p className="text-xs text-text-muted mb-6 text-center max-w-[280px]">
              Save prompts from the Prompt Builder to start building your
              library.
            </p>
            <button
              onClick={() => setActivePage("builder")}
              className="px-5 py-2.5 text-sm font-medium bg-accent text-bg hover:bg-accent-hover transition-all duration-200"
            >
              Go to Prompt Builder
            </button>
          </div>
        ) : filtered.length === 0 ? (
          /* No Search Results */
          <div className="flex flex-col items-center justify-center h-64 animate-fade-in-up">
            <div className="text-2xl mb-2 text-text-muted">◇</div>
            <p className="text-xs text-text-muted">
              No prompts match &ldquo;{search}&rdquo;
            </p>
          </div>
        ) : (
          /* Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {filtered.map((prompt) => (
              <PromptCard key={prompt.id} prompt={prompt} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
