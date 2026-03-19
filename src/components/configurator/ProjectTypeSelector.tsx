"use client";

import { usePromptStore, type ProjectType, PROJECT_LABELS } from "@/store/usePromptStore";

const PROJECT_TYPES: { value: ProjectType; icon: string }[] = [
  { value: "landing-page", icon: "◇" },
  { value: "saas-website", icon: "⬡" },
  { value: "portfolio", icon: "△" },
  { value: "dashboard-ui", icon: "▣" },
  { value: "web-app", icon: "⬢" },
];

export function ProjectTypeSelector() {
  const { projectType, setProjectType } = usePromptStore();

  return (
    <section>
      <h2 className="font-mono text-xs font-medium text-text-muted tracking-widest uppercase mb-3">
        Project Type
      </h2>
      <div className="space-y-1">
        {PROJECT_TYPES.map((item) => (
          <button
            key={item.value}
            id={`project-type-${item.value}`}
            onClick={() => setProjectType(item.value)}
            className={`group flex items-center gap-3 w-full px-3 py-2.5 text-sm transition-all duration-200 border ${
              projectType === item.value
                ? "bg-accent-dim border-accent/30 text-accent"
                : "border-transparent text-text-secondary hover:text-text hover:bg-panel-hover"
            }`}
          >
            <span
              className={`text-base transition-transform duration-200 ${
                projectType === item.value
                  ? "scale-110"
                  : "group-hover:scale-105"
              }`}
            >
              {item.icon}
            </span>
            <span className="font-medium">{PROJECT_LABELS[item.value]}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
