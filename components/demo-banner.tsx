"use client";

import { RotateCcw, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { isDemoMode } from "@/lib/demo";
import { resetDemoSandbox } from "@/lib/demoSandbox";

export function DemoBanner() {
  if (!isDemoMode()) return null;

  const handleReset = () => {
    resetDemoSandbox();
    toast.success("Demo sandbox restored to initial seed data.");
    window.location.reload();
  };

  return (
    <div className="border-b border-emerald-500/30 bg-emerald-950/95 px-4 py-2 text-xs text-emerald-100">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-medium">
            Interactive Sandbox Mode · Edits are stored locally in your browser (Production DB untouched)
          </span>
        </div>
        <div className="flex items-center gap-3 text-[11px]">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-md bg-emerald-500/20 px-2.5 py-1 font-medium text-emerald-200 hover:bg-emerald-500/30 transition cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset Sandbox</span>
          </button>
          <a
            href="https://www.smart-th.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-emerald-200/90 hover:text-white underline underline-offset-2"
          >
            <span>Portfolio</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
