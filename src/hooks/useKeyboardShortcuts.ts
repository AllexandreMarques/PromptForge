import { useEffect, useCallback } from "react";
import { usePromptStore } from "@/store/usePromptStore";
import { useToast } from "@/context/ToastContext";

interface Options {
  onSave?: () => void;
  onCopy?: () => void;
}

export function useKeyboardShortcuts({ onSave, onCopy }: Options = {}) {
  const activePage = usePromptStore((s) => s.activePage);
  const { addToast } = useToast();

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const ctrl = e.ctrlKey || e.metaKey;
      if (!ctrl) return;

      const tag = (e.target as HTMLElement).tagName;
      const isInput = tag === "INPUT" || tag === "TEXTAREA" || (e.target as HTMLElement).isContentEditable;

      // Ctrl+S → Save Prompt (only in builder context)
      if (e.key === "s" && activePage === "builder") {
        e.preventDefault();
        onSave?.();
      }

      // Ctrl+/ → Shortcuts help
      if (e.key === "/") {
        e.preventDefault();
        addToast("Shortcuts: Ctrl+S (Save), Ctrl+C (Copy), Ctrl+/ (Help)", "info");
      }

      // Ctrl+C in builder → copy prompt (only when not in an input)
      if (e.key === "c" && activePage === "builder" && !isInput) {
        e.preventDefault();
        onCopy?.();
      }
    },
    [activePage, onSave, onCopy, addToast]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);
}
