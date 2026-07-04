"use client";

import { useState } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";
import { TraceData, Source } from "@/lib/types";
import SourceChip from "./SourceChip";

interface TraceBarProps {
  traceData: TraceData;
  sources?: Source[];
}

export default function TraceBar({ traceData, sources }: TraceBarProps) {
  const steps = traceData.steps ?? [];
  const retries = traceData.retries ?? 0;
  const maxRetries = traceData.maxRetries ?? 0;
  const relevanceScore = traceData.relevanceScore ?? 0;

  // Default to expanded if there was a retry
  const [isExpanded, setIsExpanded] = useState(retries > 0);

  return (
    <div className="mt-4 mb-8">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between px-4 py-2.5 bg-panel-raised border border-border rounded-md hover:border-border-soft transition-colors cursor-pointer group"
      >
        <div className="flex items-center gap-2 font-mono text-[11px] text-text-dim flex-wrap">
          {steps.map((step, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className={step.status === "retry" ? "text-accent" : "text-sage"}>●</span>
              <span>{step.name}</span>
              {idx < steps.length - 1 && <span className="text-border-soft ml-2">→</span>}
            </div>
          ))}
        </div>
        <div className="text-text-faint group-hover:text-text-dim transition-colors ml-4 shrink-0">
          {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </div>
      </button>

      {isExpanded && (
        <div className="mt-2 p-4 border border-border-soft rounded-md bg-bg text-[11px] font-mono flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-border-soft pb-2">
            <div className="flex flex-col gap-1">
              <span className="text-text-faint uppercase tracking-wider text-[10px]">Retries</span>
              <span className={retries > 0 ? "text-accent font-medium" : "text-text"}>
                {retries} of {maxRetries}
              </span>
            </div>
            <div className="flex flex-col gap-1 text-right">
              <span className="text-text-faint uppercase tracking-wider text-[10px]">Relevance Score</span>
              <span className="text-text">{relevanceScore.toFixed(2)}</span>
            </div>
          </div>

          {traceData.rewrittenQuery && (
            <div className="flex flex-col gap-1 pb-2 border-b border-border-soft">
              <span className="text-text-faint uppercase tracking-wider text-[10px]">Query Used</span>
              <span className="text-text text-wrap">{traceData.rewrittenQuery}</span>
            </div>
          )}

          {sources && sources.length > 0 && (
            <div className="flex flex-col gap-2">
              <span className="text-text-faint uppercase tracking-wider text-[10px]">Sources Retrieved</span>
              <div className="flex flex-wrap gap-2">
                {sources.map((src, i) => (
                  <SourceChip key={i} {...src} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
