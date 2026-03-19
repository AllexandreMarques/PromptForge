"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { useToast } from "@/context/ToastContext";
import Link from "next/link";

interface SharedPrompt {
  id: string;
  title: string;
  content: string;
  tags: string[] | null;
  created_at: string;
}

export default function SharedPromptPage({ params }: { params: { id: string } }) {
  const [prompt, setPrompt] = useState<SharedPrompt | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const { addToast } = useToast();
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("shared_prompts")
        .select("*")
        .eq("id", params.id)
        .single();
      setPrompt(data ?? null);
      setLoading(false);
    })();
  }, [params.id, supabase]);

  const handleCopy = async () => {
    if (!prompt) return;
    await navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    addToast("Prompt copied!", "success");
  };

  const handleUse = () => {
    if (!prompt) return;
    // Store prompt text in sessionStorage for builder to pick up
    sessionStorage.setItem("preload_prompt_text", prompt.content);
    sessionStorage.setItem("preload_prompt_title", prompt.title);
    router.push("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
          <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
          <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    );
  }

  if (!prompt) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-4">🔍</p>
          <h1 className="text-xl font-semibold text-text mb-2">Prompt not found</h1>
          <p className="text-text-muted text-sm mb-6">This shared prompt may have been removed or the link is invalid.</p>
          <Link href="/" className="text-accent hover:text-accent-hover text-sm font-mono transition-colors">
            ← Back to PromptForge
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Nav */}
      <nav className="border-b border-border px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-accent flex items-center justify-center">
            <span className="text-bg font-bold text-xs font-mono">PF</span>
          </div>
          <span className="font-mono font-semibold text-text tracking-tight hidden sm:block">PromptForge</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/signup" className="text-xs font-mono text-text-muted hover:text-text transition-colors">
            Create account
          </Link>
          <Link href="/login" className="bg-accent hover:bg-accent-hover text-bg text-xs font-mono font-semibold px-3 py-1.5 transition-colors">
            Sign in
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="text-xs font-mono text-accent uppercase tracking-widest mb-3">Shared Prompt</div>
          <h1 className="text-2xl font-bold text-text mb-2">{prompt.title}</h1>
          <div className="flex items-center gap-3 text-xs text-text-muted font-mono">
            <span>Shared via PromptForge</span>
            <span>·</span>
            <span>{new Date(prompt.created_at).toLocaleDateString()}</span>
          </div>
          {prompt.tags && prompt.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {prompt.tags.map((tag) => (
                <span key={tag} className="bg-surface border border-border text-text-muted text-xs font-mono px-2 py-0.5">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="bg-panel border border-border p-5 mb-6">
          <pre className="font-mono text-[13px] text-text-secondary leading-relaxed whitespace-pre-wrap break-words select-none">
            {prompt.content}
          </pre>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleUse}
            className="flex-1 bg-accent hover:bg-accent-hover text-bg font-mono text-sm font-semibold py-2.5 transition-colors duration-200"
          >
            Use This Prompt →
          </button>
          <button
            onClick={handleCopy}
            className="px-5 border border-border hover:border-accent/50 text-text-secondary hover:text-text font-mono text-sm py-2.5 transition-all duration-200"
          >
            {copied ? "✓ Copied!" : "Copy Prompt"}
          </button>
        </div>

        <p className="text-xs text-text-muted mt-4 text-center">
          This is a read-only shared prompt.{" "}
          <Link href="/signup" className="text-accent hover:text-accent-hover transition-colors">
            Sign up free
          </Link>{" "}
          to create your own.
        </p>
      </div>
    </div>
  );
}
