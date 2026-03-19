"use client";

import { useAdmin } from "@/hooks/useAdmin";
import { useState } from "react";
import { useToast } from "@/context/ToastContext";

export default function AdminSettingsPage() {
  const { isAdmin, loading } = useAdmin();
  const { addToast } = useToast();
  
  // Local state for demo purposes. 
  // In a full implementation, this could be stored in a 'system_settings' table or edge config.
  const [settings, setSettings] = useState({
    maintenanceMode: false,
    newRegistrationEnabled: true,
    freeTierLimit: 30,
    systemNotice: "",
  });

  if (loading) return null;

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    // Simulate API call to save settings
    setTimeout(() => {
      addToast("System settings saved successfully.", "success");
    }, 500);
  }

  return (
    <div className="flex flex-col h-full animate-fade-in-up flex-1 overflow-y-auto">
      <div className="flex items-center justify-between p-8 border-b border-border flex-shrink-0">
        <div>
          <h1 className="text-2xl font-mono font-bold text-text tracking-tight mb-2">
            System Settings
          </h1>
          <p className="text-sm text-text-muted">
            Global configuration and preferences for the PromptForge platform.
          </p>
        </div>
      </div>

      <div className="p-8 max-w-3xl">
        <form onSubmit={handleSave} className="space-y-8">
          
          {/* General Settings */}
          <div className="bg-panel border border-border p-6 space-y-6">
            <h2 className="text-sm font-mono font-bold text-accent uppercase tracking-widest border-b border-accent/20 pb-2">
              General Configuration
            </h2>
            
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-text mb-1">Maintenance Mode</div>
                <div className="text-xs text-text-muted max-w-sm">
                  When enabled, non-admin users will see a maintenance screen and cannot access the builder.
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={settings.maintenanceMode}
                  onChange={(e) => setSettings({...settings, maintenanceMode: e.target.checked})}
                />
                <div className="w-11 h-6 bg-surface border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-accent/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-text-muted peer-checked:after:bg-bg after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent peer-checked:border-accent"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-text mb-1">New User Registrations</div>
                <div className="text-xs text-text-muted max-w-sm">
                  Allow new users to sign up and create accounts.
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={settings.newRegistrationEnabled}
                  onChange={(e) => setSettings({...settings, newRegistrationEnabled: e.target.checked})}
                />
                <div className="w-11 h-6 bg-surface border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-accent/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-text-muted peer-checked:after:bg-bg after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent peer-checked:border-accent"></div>
              </label>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-text mb-1">System Notice Banner</label>
              <p className="text-xs text-text-muted mb-2">
                Display a global announcement banner at the top of the application.
              </p>
              <input
                type="text"
                value={settings.systemNotice}
                onChange={(e) => setSettings({...settings, systemNotice: e.target.value})}
                placeholder="E.g., We will be performing scheduled maintenance on Saturday..."
                className="w-full p-2.5 bg-surface border border-border text-sm text-text focus:outline-none focus:border-accent font-mono transition-colors"
              />
            </div>
          </div>

          {/* Limits & Quotas */}
          <div className="bg-panel border border-border p-6 space-y-6">
            <h2 className="text-sm font-mono font-bold text-accent uppercase tracking-widest border-b border-accent/20 pb-2">
              Limits & Quotas
            </h2>
            
            <div>
              <label className="block text-sm font-semibold text-text mb-1">Free Tier Prompt Limit</label>
              <p className="text-xs text-text-muted mb-2">
                Number of prompts a free user can generate per month.
              </p>
              <select
                value={settings.freeTierLimit}
                onChange={(e) => setSettings({...settings, freeTierLimit: parseInt(e.target.value)})}
                className="w-full max-w-xs p-2.5 bg-surface border border-border text-sm text-text focus:outline-none focus:border-accent font-mono cursor-pointer"
              >
                <option value={10}>10 prompts/month</option>
                <option value={30}>30 prompts/month</option>
                <option value={50}>50 prompts/month</option>
                <option value={100}>100 prompts/month</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-4 pt-4">
            <button 
              type="button" 
              className="px-6 py-2.5 text-sm font-mono font-medium text-text-muted hover:text-text transition-colors"
            >
              Reset Changes
            </button>
            <button 
              type="submit" 
              className="px-6 py-2.5 bg-accent text-bg font-mono text-sm font-bold hover:bg-accent-hover transition-colors shadow-[0_0_15px_rgba(var(--accent-rgb),0.3)]"
            >
              Save Configuration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
