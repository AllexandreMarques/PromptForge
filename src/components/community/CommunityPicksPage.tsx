"use client";

import { useState } from "react";
import { usePromptStore } from "@/store/usePromptStore";
import { COMMUNITY_PROMPTS, type CommunityPrompt } from "@/data/community";
import { useToast } from "@/context/ToastContext";
import { useUsage } from "@/context/UsageContext";

function formatNumber(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
}

function CommunityCard({ prompt }: { prompt: CommunityPrompt }) {
  const applyTemplate = usePromptStore((s) => s.applyTemplate);
  const setActivePage = usePromptStore((s) => s.setActivePage);
  const deleteCommunityPrompt = usePromptStore((s) => s.deleteCommunityPrompt);
  const { addToast } = useToast();
  const { profile } = useUsage();

  const isAuthor = profile?.full_name === prompt.author;
  const isAdmin = profile?.is_admin === true;
  const canDelete = isAuthor || isAdmin;

  return (
    <div className="group flex flex-col bg-panel border border-border transition-all duration-300 hover:border-accent/30 hover:-translate-y-0.5 hover:shadow-[0_4px_24px_rgba(245,158,11,0.06)]">
      {/* Header */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-sm font-semibold text-text group-hover:text-accent transition-colors duration-200 leading-tight">
            {prompt.title}
          </h3>
          {/* Likes Badge */}
          <div className="flex items-center gap-1 text-[10px] font-mono text-text-muted flex-shrink-0">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" className="text-red/60">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {formatNumber(prompt.likes)}
          </div>
        </div>
        <p className="text-[11px] text-text-muted leading-relaxed mb-3">
          {prompt.description}
        </p>
      </div>

      {/* Tags */}
      <div className="px-4 pb-3 flex flex-wrap gap-1">
        {prompt.tags.map((tag) => (
          <span
            key={tag}
            className="text-[9px] font-mono text-text-muted bg-surface px-1.5 py-0.5 border border-border"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-auto border-t border-border px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-3 text-[10px] font-mono text-text-muted">
          {/* Author */}
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-surface border border-border flex items-center justify-center text-[8px] font-bold text-text-muted uppercase">
              {prompt.author[0]}
            </div>
            <span>@{prompt.author}</span>
          </div>
          {/* Uses */}
          <div className="flex items-center gap-1">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {formatNumber(prompt.uses)}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {canDelete && (
            <button
              onClick={() => {
                deleteCommunityPrompt(prompt.id);
                addToast("Prompt deleted from community", "success");
              }}
              className="px-3 py-1.5 text-[11px] font-medium text-red hover:bg-red/10 border border-transparent hover:border-red/20 transition-all duration-200"
            >
              Delete
            </button>
          )}
          <button
            onClick={() => { applyTemplate(prompt.config); setActivePage("builder"); addToast(`"${prompt.title}" applied!`, "success"); }}
            className="px-3 py-1.5 text-[11px] font-medium text-text-secondary bg-surface border border-border transition-all duration-200 hover:bg-accent hover:text-bg hover:border-accent"
          >
            Use This
          </button>
        </div>
      </div>
    </div>
  );
}

type SortOption = "popular" | "most-used" | "newest";

export function CommunityPicksPage() {
  const [sort, setSort] = useState<SortOption>("popular");
  const [search, setSearch] = useState("");
  const communityPrompts = usePromptStore((s) => s.communityPrompts);

  const filtered = communityPrompts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "popular") return b.likes - a.likes;
    if (sort === "most-used") return b.uses - a.uses;
    return 0;
  });

  const SORT_OPTIONS: { value: SortOption; label: string }[] = [
    { value: "popular", label: "Most Liked" },
    { value: "most-used", label: "Most Used" },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-8 h-14 border-b border-border flex-shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="font-mono text-sm font-semibold text-text tracking-tight">
            Community Picks
          </h1>
          <span className="text-[10px] font-mono text-accent bg-accent-dim px-2 py-0.5 tracking-wider uppercase">
            {communityPrompts.length} prompts
          </span>
        </div>

        {/* Sort Tabs */}
        <div className="flex items-center gap-0.5">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setSort(opt.value)}
              className={`px-3 py-1.5 text-[11px] font-mono font-medium transition-all duration-200 ${
                sort === opt.value
                  ? "bg-accent-dim text-accent"
                  : "text-text-muted hover:text-text"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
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
            id="community-search"
            type="text"
            placeholder="Search prompts, tags, or descriptions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm bg-panel border border-border text-text placeholder:text-text-muted focus:outline-none focus:border-accent/40 transition-colors duration-200 font-mono"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto px-8 py-5">
        {sorted.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 animate-fade-in-up">
            <div className="text-2xl mb-2 text-text-muted">◇</div>
            <p className="text-xs text-text-muted">
              No prompts match &ldquo;{search}&rdquo;
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {sorted.map((prompt, i) => (
              <div
                key={prompt.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <CommunityCard prompt={prompt} />
              </div>
            ))}
          </div>
        )}
        <div className="h-8" />
      </div>
    </div>
  );
}
