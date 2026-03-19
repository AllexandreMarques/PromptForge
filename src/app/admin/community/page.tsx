"use client";

import { useAdmin } from "@/hooks/useAdmin";
import { usePromptStore } from "@/store/usePromptStore";
import { useToast } from "@/context/ToastContext";
import { useState } from "react";
import type { Template, TemplateCategory } from "@/data/templates";

// Generate a random ID for new templates
function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

export default function AdminCommunityPage() {
  const { isAdmin, loading } = useAdmin();
  const { addToast } = useToast();
  
  const templateCategories = usePromptStore((s) => s.templateCategories);
  const addTemplate = usePromptStore((s) => s.addTemplate);
  const deleteTemplate = usePromptStore((s) => s.deleteTemplate);

  const [activeTab, setActiveTab] = useState<"templates" | "community">("templates");
  
  // New/Edit Template Form State
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTemplateId, setEditingTemplateId] = useState<string | null>(null);
  const [newTemplate, setNewTemplate] = useState<Partial<Template>>({
    name: "",
    description: "",
    category: templateCategories[0]?.id || "",
    icon: "✨",
    previewUrl: "",
    tags: [],
  });

  if (loading) return null;

  function handleAddTemplate(e: React.FormEvent) {
    e.preventDefault();
    if (!newTemplate.name || !newTemplate.description || !newTemplate.category) {
      addToast("Please fill all required fields", "error");
      return;
    }

    const defaultConfig = {
      projectType: "landing-page" as const,
      style: "minimal" as const,
      typography: "modern-sans" as const,
      colorPalette: "ocean" as const,
      sections: ["hero", "feature-grid", "cta"] as any,
      animations: ["hover-effects"] as any,
      referenceStyle: "linear" as const,
      promptStrength: "professional" as const
    };

    const existingConfig = editingTemplateId 
      ? templateCategories.flatMap(c => c.templates).find(t => t.id === editingTemplateId)?.config
      : null;

    const templateToSave: Template = {
      id: editingTemplateId || generateId(),
      name: newTemplate.name,
      description: newTemplate.description,
      category: newTemplate.category,
      icon: newTemplate.icon || "✨",
      previewUrl: newTemplate.previewUrl,
      tags: newTemplate.tags,
      config: existingConfig || defaultConfig
    };

    if (editingTemplateId) {
      usePromptStore.getState().editTemplate(templateToSave.category, editingTemplateId, templateToSave);
      addToast("Template updated successfully!", "success");
    } else {
      addTemplate(templateToSave.category, templateToSave);
      addToast("Template added successfully!", "success");
    }
    
    setShowAddModal(false);
    setNewTemplate({ ...newTemplate, name: "", description: "", previewUrl: "", tags: [] });
    setEditingTemplateId(null);
  }

  function handleEditClick(categoryId: string, template: Template) {
    setNewTemplate({
      name: template.name,
      description: template.description,
      category: categoryId,
      icon: template.icon,
      previewUrl: template.previewUrl || "",
      tags: template.tags || [],
    });
    setEditingTemplateId(template.id);
    setShowAddModal(true);
  }

  function handleAddClick() {
    setNewTemplate({ ...newTemplate, name: "", description: "", previewUrl: "", tags: [] });
    setEditingTemplateId(null);
    setShowAddModal(true);
  }

  function handleDelete(categoryId: string, templateId: string) {
    if (confirm("Are you sure you want to delete this template?")) {
      deleteTemplate(categoryId, templateId);
      addToast("Template deleted", "success");
    }
  }

  return (
    <div className="flex flex-col h-full animate-fade-in-up relative">
      <div className="flex items-center justify-between p-8 border-b border-border flex-shrink-0">
        <div>
          <h1 className="text-2xl font-mono font-bold text-text tracking-tight mb-2">
            Asset Management
          </h1>
          <p className="text-sm text-text-muted">
            Manage built-in builder templates and community recommendations.
          </p>
        </div>
        
        <div className="flex items-center gap-2 bg-panel p-1 border border-border">
          <button
            onClick={() => setActiveTab("templates")}
            className={`px-4 py-1.5 text-sm font-mono transition-colors ${
              activeTab === "templates" ? "bg-accent/10 text-accent" : "text-text-muted hover:text-text"
            }`}
          >
            Templates
          </button>
          <button
            onClick={() => setActiveTab("community")}
            className={`px-4 py-1.5 text-sm font-mono transition-colors ${
              activeTab === "community" ? "bg-accent/10 text-accent" : "text-text-muted hover:text-text"
            }`}
            disabled
            title="Coming Soon - Community management handled in shared prompts"
          >
            Community Picks
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        {activeTab === "templates" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-mono font-semibold text-text border-b border-accent pb-1">
                System Templates
              </h2>
              <button
                onClick={handleAddClick}
                className="px-4 py-2 bg-accent text-bg font-mono text-sm font-bold hover:bg-accent-hover transition-colors flex items-center gap-2"
              >
                <span>+</span> Add Template
              </button>
            </div>

            <div className="space-y-8">
              {templateCategories.map((category) => (
                <div key={category.id} className="bg-panel border border-border p-5">
                  <h3 className="text-sm font-mono font-bold text-accent mb-4 uppercase tracking-widest">
                    {category.name} ({category.templates.length})
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {category.templates.map((tpl) => (
                      <div key={tpl.id} className="bg-surface border border-border p-4 flex flex-col group hover:border-accent/40 transition-colors">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-accent">{tpl.icon}</span>
                            <h4 className="font-semibold text-text text-sm truncate" title={tpl.name}>{tpl.name}</h4>
                          </div>
                          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => handleEditClick(category.id, tpl)}
                              className="text-text-muted hover:text-accent text-xs"
                              title="Edit"
                            >
                              ✎
                            </button>
                            <button
                              onClick={() => handleDelete(category.id, tpl.id)}
                              className="text-text-muted hover:text-red text-xs"
                              title="Delete"
                            >
                              ×
                            </button>
                          </div>
                        </div>
                        <p className="text-xs text-text-muted line-clamp-2 mb-3">{tpl.description}</p>
                        
                        {tpl.previewUrl && (
                          <div className="w-full h-24 bg-bg border border-border/50 mb-3 overflow-hidden flex items-center justify-center">
                            <img src={tpl.previewUrl} alt="Preview" className="w-full h-full object-cover opacity-80" />
                          </div>
                        )}
                        
                        <div className="mt-auto flex flex-wrap gap-1">
                          {tpl.tags?.map(tag => (
                            <span key={tag} className="text-[9px] font-mono text-text bg-panel border border-border px-1.5 py-0.5">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {showAddModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-bg/80 backdrop-blur-sm p-4">
          <form onSubmit={handleAddTemplate} className="w-full max-w-md bg-panel border border-border shadow-2xl animate-fade-in-up">
            <div className="p-4 border-b border-border flex justify-between items-center">
              <h3 className="font-mono font-bold text-text">{editingTemplateId ? "Edit Template" : "Add New Template"}</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-text-muted hover:text-text">×</button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-mono text-text-muted mb-1">Name</label>
                <input
                  type="text"
                  required
                  value={newTemplate.name}
                  onChange={e => setNewTemplate({...newTemplate, name: e.target.value})}
                  className="w-full p-2 bg-surface border border-border text-sm text-text focus:outline-none focus:border-accent font-mono"
                  placeholder="E.g., Dark Analytics Dashboard"
                />
              </div>
              
              <div>
                <label className="block text-xs font-mono text-text-muted mb-1">Description</label>
                <textarea
                  required
                  value={newTemplate.description}
                  onChange={e => setNewTemplate({...newTemplate, description: e.target.value})}
                  className="w-full p-2 bg-surface border border-border text-sm text-text focus:outline-none focus:border-accent font-mono h-20 resize-none"
                  placeholder="A short description of this template"
                />
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-xs font-mono text-text-muted mb-1">Category</label>
                  <select
                    value={newTemplate.category}
                    onChange={e => setNewTemplate({...newTemplate, category: e.target.value})}
                    className="w-full p-2 bg-surface border border-border text-sm text-text focus:outline-none focus:border-accent font-mono"
                  >
                    {templateCategories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="w-24">
                  <label className="block text-xs font-mono text-text-muted mb-1">Icon</label>
                  <input
                    type="text"
                    value={newTemplate.icon}
                    onChange={e => setNewTemplate({...newTemplate, icon: e.target.value})}
                    className="w-full p-2 bg-surface border border-border text-sm text-text text-center focus:outline-none focus:border-accent font-mono"
                    maxLength={2}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-accent mb-1">Preview Image URL (Optional)</label>
                <input
                  type="url"
                  value={newTemplate.previewUrl}
                  onChange={e => setNewTemplate({...newTemplate, previewUrl: e.target.value})}
                  className="w-full p-2 bg-surface border border-accent/30 text-sm text-text focus:outline-none focus:border-accent font-mono"
                  placeholder="https://example.com/preview.png"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-accent mb-1">Tags (Comma separated, Optional)</label>
                <input
                  type="text"
                  value={newTemplate.tags?.join(", ")}
                  onChange={e => {
                    const val = e.target.value;
                    setNewTemplate({...newTemplate, tags: val ? val.split(",").map(t => t.trim()) : []});
                  }}
                  className="w-full p-2 bg-surface border border-accent/30 text-sm text-text focus:outline-none focus:border-accent font-mono"
                  placeholder="saas, modern, dark"
                />
              </div>
              
              <p className="text-[10px] text-text-muted italic border-l-2 border-accent/50 pl-2">
                Note: Template configuration settings (Theme, Options, etc) will use fallback defaults for now. Editor functionality coming soon.
              </p>
            </div>
            
            <div className="p-4 border-t border-border flex justify-end gap-3 bg-surface/50">
              <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 text-sm font-mono text-text-muted hover:text-text">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-accent text-bg font-mono text-sm font-bold hover:bg-accent-hover">Save Template</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
