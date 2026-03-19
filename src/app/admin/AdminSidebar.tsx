"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUsage } from "@/context/UsageContext";

export function AdminSidebar() {
  const pathname = usePathname();
  const { profile } = useUsage();

  const links = [
    { label: "Overview", href: "/admin", icon: "📊" },
    { label: "Users", href: "/admin/users", icon: "👥" },
    { label: "Shared Prompts", href: "/admin/prompts", icon: "🔗" },
    { label: "Community", href: "/admin/community", icon: "🌐" },
    { label: "Settings", href: "/admin/settings", icon: "⚙️" },
  ];

  return (
    <aside className="w-64 flex-shrink-0 border-r border-border bg-panel flex flex-col h-full z-20 transition-all duration-300">
      {/* Header */}
      <div className="h-14 flex items-center px-4 border-b border-border">
        <Link href="/" className="flex flex-col">
          <span className="font-mono text-xs font-bold text-accent tracking-tighter uppercase flex items-center gap-2">
            PromptForge
            <span className="text-[9px] font-mono text-bg bg-accent px-1.5 py-0.5 tracking-wider uppercase ml-1">
              Admin
            </span>
          </span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        {links.map((link) => {
          const isActive = pathname === link.href || (link.href !== "/admin" && pathname.startsWith(link.href));
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2 text-sm font-mono transition-all duration-200 group ${
                isActive
                  ? "bg-accent-dim text-accent border border-accent/20 shadow-[inset_2px_0_0_0_rgba(var(--accent-rgb),1)]"
                  : "text-text-muted hover:text-text hover:bg-surface border border-transparent"
              }`}
            >
              <span className="text-base opacity-80 group-hover:opacity-100 transition-opacity">
                {link.icon}
              </span>
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border mt-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-accent-dim border border-accent/20 flex items-center justify-center flex-shrink-0 overflow-hidden">
            {profile?.avatar_url ? (
              <img src={profile.avatar_url} alt="Admin Avatar" className="w-full h-full object-cover" />
            ) : (
              <span className="text-xs font-mono font-bold text-accent uppercase">
                {profile?.full_name?.[0] || "A"}
              </span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] font-semibold text-text truncate">
              {profile?.full_name || "Admin"}
            </div>
            <div className="text-[9px] text-text-muted font-mono uppercase tracking-wider">
              Superadmin
            </div>
          </div>
        </div>
        
        <Link
          href="/"
          className="flex items-center justify-center gap-2 w-full px-3 py-2 text-[10px] font-mono font-medium text-text-muted hover:text-text hover:bg-surface border border-border transition-colors duration-200 uppercase tracking-widest"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 14 4 9l5-5" />
            <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11" />
          </svg>
          Exit Admin
        </Link>
      </div>
    </aside>
  );
}
