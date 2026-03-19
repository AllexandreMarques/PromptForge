"use client";

import { useAdmin } from "@/hooks/useAdmin";
import { createClient } from "@/lib/supabase";
import { useEffect, useState } from "react";

interface KPIStats {
  totalUsers: number;
  totalPrompts: number;
  totalCommunity: number; // Placeholder for now since it's local state
}

export default function AdminOverviewPage() {
  const { isAdmin, loading } = useAdmin();
  const [stats, setStats] = useState<KPIStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    if (!isAdmin) return;

    async function fetchStats() {
      const supabase = createClient();
      
      const { count: usersCount } = await supabase
        .from("profiles")
        .select("*", { count: "exact", head: true });

      const { count: promptsCount } = await supabase
        .from("shared_prompts")
        .select("*", { count: "exact", head: true });

      setStats({
        totalUsers: usersCount || 0,
        totalPrompts: promptsCount || 0,
        totalCommunity: 12, // Number of built-in community prompts for now
      });
      setStatsLoading(false);
    }

    fetchStats();
  }, [isAdmin]);

  if (loading || statsLoading) {
    return (
      <div className="flex-1 flex items-center justify-center h-full">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-8 h-full overflow-y-auto animate-fade-in-up">
      <div className="mb-8">
        <h1 className="text-2xl font-mono font-bold text-text tracking-tight mb-2">
          Overview
        </h1>
        <p className="text-sm text-text-muted">
          High-level metrics and system status for PromptForge.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard
          label="Total Users"
          value={stats?.totalUsers || 0}
          icon="👥"
          trend="+12% this week"
        />
        <KpiCard
          label="Shared Prompts"
          value={stats?.totalPrompts || 0}
          icon="🔗"
          trend="+5% this week"
        />
        <KpiCard
          label="Community Picks"
          value={stats?.totalCommunity || 0}
          icon="🌐"
          trend="Stable"
        />
      </div>

      {/* Placeholder for future charts or logs */}
      <div className="mt-8 bg-panel border border-border p-6 h-64 flex flex-col items-center justify-center text-text-muted border-dashed">
        <span className="text-2xl mb-2">📈</span>
        <span className="text-sm font-mono">Analytics Chart (Coming Soon)</span>
      </div>
    </div>
  );
}

function KpiCard({ label, value, icon, trend }: { label: string; value: number | string; icon: string; trend: string }) {
  return (
    <div className="bg-panel border border-border p-6 relative overflow-hidden group hover:border-accent/40 transition-colors duration-300">
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-accent/10 to-transparent pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity" />
      
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest">
          {label}
        </h3>
        <span className="text-xl opacity-80">{icon}</span>
      </div>
      
      <div className="text-3xl font-bold text-text mb-2">
        {value}
      </div>
      
      <div className="text-[10px] font-mono text-accent bg-accent-dim w-fit px-2 py-0.5 uppercase tracking-wider">
        {trend}
      </div>
    </div>
  );
}
