"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { ConfiguratorPanel } from "@/components/configurator/ConfiguratorPanel";
import { PromptOutputPanel } from "@/components/output/PromptOutputPanel";
import { TemplatesPage } from "@/components/templates/TemplatesPage";
import { PromptLibraryPage } from "@/components/library/PromptLibraryPage";
import { CommunityPicksPage } from "@/components/community/CommunityPicksPage";
import { SettingsPage } from "@/components/settings/SettingsPage";
import { usePromptStore } from "@/store/usePromptStore";
import { OnboardingModal } from "@/components/layout/OnboardingModal";

export function DashboardLayout() {
  const activePage = usePromptStore((s) => s.activePage);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-bg">
      <OnboardingModal />
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex flex-1 min-w-0">
        {activePage === "builder" && (
          <>
            {/* Configurator Panel */}
            <div className="flex-1 min-w-0 border-r border-border">
              <ConfiguratorPanel />
            </div>

            {/* Prompt Output Panel */}
            <div className="w-[420px] flex-shrink-0">
              <PromptOutputPanel />
            </div>
          </>
        )}

        {activePage === "templates" && (
          <div className="flex-1 min-w-0">
            <TemplatesPage />
          </div>
        )}

        {activePage === "library" && (
          <div className="flex-1 min-w-0">
            <PromptLibraryPage />
          </div>
        )}

        {activePage === "saved" && (
          <div className="flex-1 min-w-0">
            <CommunityPicksPage />
          </div>
        )}

        {activePage === "settings" && (
          <div className="flex-1 min-w-0">
            <SettingsPage />
          </div>
        )}
      </div>
    </div>
  );
}
