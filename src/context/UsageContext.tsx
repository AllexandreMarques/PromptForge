"use client";

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import { createClient } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";

export interface Profile {
  id: string;
  email: string;
  plan: "free" | "pro";
  prompt_usage_count: number;
  usage_reset_date: string;
  is_admin?: boolean;
  full_name?: string | null;
  avatar_url?: string | null;
  dob?: string | null;
}

interface UsageContextType {
  profile: Profile | null;
  loading: boolean;
  isLocked: boolean;
  usage: number;
  limit: number;
  plan: string;
  increment: () => Promise<boolean>;
  updateProfile: (updates: Partial<Profile>) => Promise<boolean>;
  refetch: () => Promise<void>;
}

const UsageContext = createContext<UsageContextType | null>(null);

export function UsageProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetchProfile = useCallback(async () => {
    if (!user) { setLoading(false); return; }
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();
    if (data) {
      // Auto-reset if >30 days
      const resetDate = new Date(data.usage_reset_date);
      const now = new Date();
      const diffDays = (now.getTime() - resetDate.getTime()) / (1000 * 60 * 60 * 24);
      if (diffDays >= 30) {
        const { data: updated } = await supabase
          .from("profiles")
          .update({ prompt_usage_count: 0, usage_reset_date: now.toISOString() })
          .eq("id", user.id)
          .select()
          .single();
        setProfile(updated ?? data);
      } else {
        setProfile(data);
      }
    } else {
      // First time — create profile
      const { data: created } = await supabase
        .from("profiles")
        .insert({
          id: user.id,
          email: user.email,
          plan: "free",
          prompt_usage_count: 0,
          usage_reset_date: new Date().toISOString(),
        })
        .select()
        .single();
      setProfile(created ?? null);
    }
    setLoading(false);
  }, [supabase, user]);

  useEffect(() => { fetchProfile(); }, [fetchProfile]);

  const increment = useCallback(async () => {
    if (!user || !profile) return false;
    if (profile.plan === "pro") return true;
    if (profile.prompt_usage_count >= 30) return false;

    const newCount = profile.prompt_usage_count + 1;
    await supabase
      .from("profiles")
      .update({ prompt_usage_count: newCount })
      .eq("id", user.id);
    setProfile((prev) => prev ? { ...prev, prompt_usage_count: newCount } : prev);
    return true;
  }, [supabase, user, profile]);

  const updateProfile = useCallback(async (updates: Partial<Profile>) => {
    if (!user || !profile) return false;
    const { data, error } = await supabase
      .from("profiles")
      .update(updates)
      .eq("id", user.id)
      .select()
      .single();
    
    if (error) {
      console.error("Error updating profile:", error);
      return false;
    }
    
    setProfile(data);
    return true;
  }, [supabase, user, profile]);

  const isLocked =
    !!user &&
    profile?.plan === "free" &&
    (profile?.prompt_usage_count ?? 0) >= 30;

  const usage = profile?.prompt_usage_count ?? 0;
  const limit = profile?.plan === "pro" ? Infinity : 30;
  const plan = profile?.plan ?? "free";

  return (
    <UsageContext.Provider
      value={{
        profile,
        loading,
        isLocked,
        usage,
        limit,
        plan,
        increment,
        updateProfile,
        refetch: fetchProfile,
      }}
    >
      {children}
    </UsageContext.Provider>
  );
}

export function useUsage() {
  const ctx = useContext(UsageContext);
  if (!ctx) throw new Error("useUsage must be used inside UsageProvider");
  return ctx;
}
