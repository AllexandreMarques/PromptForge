"use client";

import { useAdmin } from "@/hooks/useAdmin";
import { createClient } from "@/lib/supabase";
import { useToast } from "@/context/ToastContext";
import { useEffect, useState } from "react";
import Link from "next/link";

interface SharedPrompt {
  id: string;
  user_id: string;
  title: string;
  content: string;
  tags: string[];
  created_at: string;
  profiles?: {
    email: string;
    full_name: string;
    avatar_url: string;
  };
}

export default function AdminPromptsPage() {
  const { isAdmin, loading } = useAdmin();
  const { addToast } = useToast();
  
  const [prompts, setPrompts] = useState<SharedPrompt[]>([]);
  const [promptsLoading, setPromptsLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!isAdmin) return;
    fetchPrompts();
  }, [isAdmin]);

  async function fetchPrompts() {
    setPromptsLoading(true);
    const supabase = createClient();
    // Fetch prompts and join with profiles to get author info
    const { data, error } = await supabase
      .from("shared_prompts")
      .select(`
        *,
        profiles (email, full_name, avatar_url)
      `)
      .order("created_at", { ascending: false });

    if (error) {
      addToast("Failed to load shared prompts", "error");
    } else if (data) {
      setPrompts(data as unknown as SharedPrompt[]);
    }
    setPromptsLoading(false);
  }

  async function deletePrompt(id: string) {
    if (!confirm("Are you sure you want to delete this shared prompt?")) return;
    
    const supabase = createClient();
    const { error } = await supabase
      .from("shared_prompts")
      .delete()
      .eq("id", id);

    if (error) {
      addToast(`Error deleting prompt: ${error.message}`, "error");
    } else {
      addToast("Prompt deleted successfully", "success");
      setPrompts((prev) => prev.filter((p) => p.id !== id));
    }
  }

  const filteredPrompts = prompts.filter((p) => 
    p.title.toLowerCase().includes(search.toLowerCase()) || 
    p.content.toLowerCase().includes(search.toLowerCase()) ||
    (p.profiles?.full_name && p.profiles.full_name.toLowerCase().includes(search.toLowerCase())) ||
    (p.profiles?.email && p.profiles.email.toLowerCase().includes(search.toLowerCase()))
  );

  if (loading || promptsLoading) {
    return (
      <div className="flex-1 flex items-center justify-center h-full">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center justify-between p-8 border-b border-border flex-shrink-0">
        <div>
          <h1 className="text-2xl font-mono font-bold text-text tracking-tight mb-2">
            Shared Prompts
          </h1>
          <p className="text-sm text-text-muted">
            Manage prompts that users have shared publicly via links.
          </p>
        </div>
        
        {/* Search */}
        <div className="relative w-64">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="Search prompts or authors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-panel border border-border text-text placeholder:text-text-muted focus:outline-none focus:border-accent/40 font-mono transition-colors"
          />
        </div>
      </div>

      {/* Grid Content */}
      <div className="flex-1 overflow-y-auto p-8">
        {filteredPrompts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 border border-dashed border-border bg-panel/30">
            <span className="text-2xl mb-2 text-text-muted">📁</span>
            <p className="text-sm text-text-muted font-mono">
              {search ? "No prompts match your search." : "No shared prompts yet."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrompts.map((prompt) => (
              <div key={prompt.id} className="bg-panel border border-border flex flex-col hover:border-accent/30 transition-colors group">
                <div className="p-4 border-b border-border flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-text truncate mb-1">
                      {prompt.title}
                    </h3>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-text-muted uppercase tracking-wider">
                      <span>{new Date(prompt.created_at).toLocaleDateString()}</span>
                      <span>•</span>
                      <span className="truncate max-w-[100px]">{prompt.profiles?.full_name || "Unknown User"}</span>
                    </div>
                  </div>
                  
                  {/* Actions Dropdown / Buttons */}
                  <div className="flex items-center gap-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => deletePrompt(prompt.id)}
                      title="Delete Prompt"
                      className="w-7 h-7 flex items-center justify-center text-text-muted hover:text-red hover:bg-red/10 border border-transparent hover:border-red/20 transition-all"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 6h18" />
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                      </svg>
                    </button>
                    <Link
                      href={`/p/${prompt.id}`}
                      target="_blank"
                      title="View Public Page"
                      className="w-7 h-7 flex items-center justify-center text-text-muted hover:text-accent hover:bg-accent/10 border border-transparent hover:border-accent/20 transition-all"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </Link>
                  </div>
                </div>
                
                <div className="p-4 flex-1">
                  <div className="relative">
                    <p className="text-xs text-text-muted font-mono line-clamp-4 leading-relaxed bg-surface p-3 border border-border/50">
                      {prompt.content}
                    </p>
                    <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-surface to-transparent" />
                  </div>
                </div>
                
                <div className="p-3 border-t border-border flex flex-wrap gap-1 bg-surface/50">
                  {prompt.tags && prompt.tags.length > 0 ? (
                    prompt.tags.map(tag => (
                      <span key={tag} className="px-1.5 py-0.5 text-[9px] font-mono text-text-muted border border-border/50 bg-panel">
                        {tag}
                      </span>
                    ))
                  ) : (
                    <span className="text-[9px] font-mono text-text-muted/50 italic">No tags</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
