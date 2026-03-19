"use client";

import { useState } from "react";
import { usePromptStore, type ActivePage } from "@/store/usePromptStore";
import { useAuth } from "@/context/AuthContext";
import { useUsage } from "@/context/UsageContext";
import { useAdmin } from "@/hooks/useAdmin";
import Link from "next/link";

const NAV_ITEMS: {
  id: ActivePage;
  label: string;
  icon: React.ReactNode;
  divider?: boolean;
}[] = [
  {
    id: "builder",
    label: "Prompt Builder",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
      </svg>
    ),
  },
  {
    id: "templates",
    label: "Templates",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    id: "library",
    label: "Prompt Library",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </svg>
    ),
  },
  {
    id: "saved",
    label: "Community Picks",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: "settings",
    label: "Account Settings",
    divider: true,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { activePage, setActivePage } = usePromptStore();
  const { user, signOut } = useAuth();
  const { usage, limit, plan } = useUsage();
  const { isAdmin } = useAdmin();

  const displayName = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "User";
  const initial = displayName[0]?.toUpperCase() ?? "U";
  const usageLabel = plan === "pro" ? "∞ prompts" : `${usage}/${limit} prompts`;

  return (
    <aside
      className={`flex flex-col h-full bg-surface border-r border-border transition-all duration-300 ease-out ${
        collapsed ? "w-[60px]" : "w-[240px]"
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-14 border-b border-border flex-shrink-0">
        <div className="w-7 h-7 flex items-center justify-center bg-accent/10 border border-accent/20 flex-shrink-0">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            className="text-accent"
          >
            <path
              d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
              fill="currentColor"
            />
          </svg>
        </div>
        {!collapsed && (
          <span className="font-mono text-sm font-semibold text-text tracking-tight animate-fade-in-up">
            PromptForge
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          return (
            <div key={item.id}>
              {item.divider && (
                <div className="h-px bg-border my-3 mx-2" />
              )}
              <button
                id={`nav-${item.id}`}
                onClick={() => setActivePage(item.id)}
                className={`group flex items-center gap-3 w-full px-3 py-2 text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-accent-dim text-accent border-l-2 border-accent"
                    : "text-text-secondary hover:text-text hover:bg-panel-hover border-l-2 border-transparent"
                } ${collapsed ? "justify-center px-0" : ""}`}
                title={collapsed ? item.label : undefined}
              >
                <span
                  className={`flex-shrink-0 transition-transform duration-200 ${
                    isActive
                      ? ""
                      : "group-hover:translate-x-0.5"
                  }`}
                >
                  {item.icon}
                </span>
                {!collapsed && (
                  <span className="truncate font-medium">{item.label}</span>
                )}
              </button>
            </div>
          );
        })}
      </nav>

      {/* Admin Link — only shown to admin users */}
      {isAdmin && (
        <div className={`border-t border-border px-2 py-2 flex-shrink-0 ${collapsed ? "flex justify-center" : ""}`}>
          <Link
            href="/admin"
            className={`flex items-center gap-2 px-3 py-2 text-xs font-mono font-medium text-red hover:bg-red/5 transition-colors w-full ${collapsed ? "justify-center" : ""}`}
            title="Admin Panel"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            {!collapsed && <span>Admin Panel</span>}
          </Link>
        </div>
      )}
      <div className="border-t border-border flex-shrink-0">
        <button
          onClick={() => setActivePage("settings")}
          className="w-full px-3 py-3 hover:bg-panel-hover transition-colors duration-200 text-left"
          title="Open Settings"
        >
          {collapsed ? (
            <div className="flex items-center justify-center">
              <div className="w-8 h-8 bg-accent-dim border border-accent/20 flex items-center justify-center">
                <span className="text-xs font-bold text-accent">{initial}</span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-accent-dim border border-accent/20 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-accent">{initial}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[12px] font-medium text-text truncate">
                  {displayName}
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[8px] font-mono font-semibold text-accent bg-accent-dim px-1.5 py-px tracking-wider uppercase">
                    {plan}
                  </span>
                  <span className="text-[9px] font-mono text-text-muted">
                    {usageLabel}
                  </span>
                </div>
              </div>
            </div>
          )}
        </button>
        {/* Logout button */}
        {user && (
          <button
            onClick={() => signOut()}
            title="Sign out"
            className={`w-full flex items-center gap-2 px-3 py-2 text-text-muted hover:text-red hover:bg-red/5 transition-colors duration-200 border-t border-border/50 ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            {!collapsed && <span className="text-xs font-mono">Sign out</span>}
          </button>
        )}
      </div>

      {/* Collapse Toggle */}
      <div className="border-t border-border p-2 flex-shrink-0">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center w-full py-2 text-text-muted hover:text-text transition-colors duration-200"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-transform duration-300 ${
              collapsed ? "rotate-180" : ""
            }`}
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
