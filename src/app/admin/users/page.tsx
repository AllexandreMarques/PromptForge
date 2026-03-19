"use client";

import { useAdmin } from "@/hooks/useAdmin";
import { createClient } from "@/lib/supabase";
import { useToast } from "@/context/ToastContext";
import { useEffect, useState } from "react";
import type { Profile } from "@/context/UsageContext";

export default function AdminUsersPage() {
  const { isAdmin, loading } = useAdmin();
  const { addToast } = useToast();
  
  const [users, setUsers] = useState<Profile[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!isAdmin) return;
    fetchUsers();
  }, [isAdmin]);

  async function fetchUsers() {
    setUsersLoading(true);
    const supabase = createClient();
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .order("usage_reset_date", { ascending: false });

    if (error) {
      addToast("Failed to load users", "error");
    } else if (data) {
      setUsers(data as Profile[]);
    }
    setUsersLoading(false);
  }

  async function togglePlan(userId: string, currentPlan: string) {
    const newPlan = currentPlan === "free" ? "pro" : "free";
    const supabase = createClient();
    const { error } = await supabase
      .from("profiles")
      .update({ plan: newPlan })
      .eq("id", userId);

    if (error) {
      addToast(`Error updating plan: ${error.message}`, "error");
    } else {
      addToast(`User plan updated to ${newPlan.toUpperCase()}`, "success");
      setUsers((prev) => prev.map(u => u.id === userId ? { ...u, plan: newPlan } : u));
    }
  }

  async function toggleAdmin(userId: string, currentStatus: boolean | undefined) {
    const newStatus = !currentStatus;
    const supabase = createClient();
    const { error } = await supabase
      .from("profiles")
      .update({ is_admin: newStatus })
      .eq("id", userId);

    if (error) {
      addToast(`Error updating admin status: ${error.message}`, "error");
    } else {
      addToast(`User is now ${newStatus ? 'Admin' : 'Regular User'}`, "success");
      setUsers((prev) => prev.map(u => u.id === userId ? { ...u, is_admin: newStatus } : u));
    }
  }

  const filteredUsers = users.filter((u) => 
    u.email.toLowerCase().includes(search.toLowerCase()) || 
    (u.full_name && u.full_name.toLowerCase().includes(search.toLowerCase()))
  );

  if (loading || usersLoading) {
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
            User Management
          </h1>
          <p className="text-sm text-text-muted">
            View, search, and manage user accounts and subscription plans.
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
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-panel border border-border text-text placeholder:text-text-muted focus:outline-none focus:border-accent/40 font-mono transition-colors"
          />
        </div>
      </div>

      {/* Table Content */}
      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-panel/50 border-b border-border text-xs font-mono text-text-muted uppercase tracking-wider">
              <th className="px-6 py-4 font-medium">User</th>
              <th className="px-6 py-4 font-medium">Plan</th>
              <th className="px-6 py-4 font-medium">Prompts Used</th>
              <th className="px-6 py-4 font-medium">Role</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-text-muted text-sm">
                  {search ? "No users found matching your search." : "No users to display."}
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-surface/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-accent-dim border border-accent/20 flex items-center justify-center flex-shrink-0 overflow-hidden">
                        {user.avatar_url ? (
                          <img src={user.avatar_url} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-xs font-mono font-bold text-accent uppercase">
                            {user.full_name?.[0] || user.email[0]}
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-text">{user.full_name || "Unnamed"}</div>
                        <div className="text-xs text-text-muted">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider ${
                      user.plan === "pro" 
                        ? "bg-accent/10 text-accent border border-accent/20" 
                        : "bg-surface text-text-muted border border-border"
                    }`}>
                      {user.plan}
                    </span>
                  </td>
                  
                  <td className="px-6 py-4 font-mono text-sm text-text-muted">
                    {user.plan === "pro" ? "∞" : `${user.prompt_usage_count}/30`}
                  </td>

                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider ${
                      user.is_admin 
                        ? "bg-red/10 text-red border border-red/20" 
                        : "bg-surface text-text-muted border border-border"
                    }`}>
                      {user.is_admin ? "Admin" : "User"}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => togglePlan(user.id, user.plan)}
                        className="px-2 py-1 text-[10px] font-medium font-mono text-text bg-panel border border-border hover:border-accent hover:text-accent transition-colors"
                      >
                        Toggle Plan
                      </button>
                      <button
                        onClick={() => toggleAdmin(user.id, user.is_admin)}
                        className="px-2 py-1 text-[10px] font-medium font-mono text-red bg-panel border border-border hover:bg-red/10 border-transparent transition-colors"
                      >
                        {user.is_admin ? "Revoke Admin" : "Make Admin"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
