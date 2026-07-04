import { FileText, CheckCircle2, Loader2, Trash2 } from "lucide-react";
import PipelineDetail from "./PipelineDetail";

interface DocumentCardProps {
  filename: string;
  pageCount: number;
  sizeMb: number;
  uploadedAt: string;
  status: "processing" | "ready" | "error";
  pipelineStats?: {
    chunksIndexed: number;
    chunksTotal: number;
    pagesEmbedded: number;
    pagesTotal: number;
    bm25Ready: boolean;
  };
  onDelete?: () => void;
}

export default function DocumentCard({
  filename,
  pageCount,
  sizeMb,
  uploadedAt,
  status,
  pipelineStats,
  onDelete
}: DocumentCardProps) {
  const date = new Date(uploadedAt).toLocaleDateString(undefined, { 
    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
  });

  return (
    <div className="bg-panel-raised border border-border rounded-lg p-4 flex flex-col group">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-panel border border-border-soft rounded-md text-text-dim shrink-0">
            <FileText size={20} />
          </div>
          <div>
            <h3 className="text-[14px] font-medium text-text mb-0.5 truncate max-w-[300px]">
              {filename}
            </h3>
            <div className="flex items-center gap-2 text-[12px] text-text-faint font-mono">
              <span>{sizeMb}MB</span>
              <span>·</span>
              <span>{pageCount} Pages</span>
              <span>·</span>
              <span>{date}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {status === "ready" && (
            <div className="flex items-center gap-1.5 text-sage text-[12px] font-medium">
              <CheckCircle2 size={14} />
              <span>Ready</span>
            </div>
          )}
          {status === "processing" && (
            <div className="flex items-center gap-1.5 text-accent text-[12px] font-medium">
              <Loader2 size={14} className="animate-spin" />
              <span>Processing...</span>
            </div>
          )}
          {status === "error" && (
            <div className="flex items-center gap-1.5 text-red-500 text-[12px] font-medium">
              <span>Failed</span>
            </div>
          )}
          
          <button 
            onClick={onDelete}
            className="text-text-faint hover:text-red-400 hover:bg-red-400/10 opacity-0 group-hover:opacity-100 transition-all p-1.5 rounded-full cursor-pointer"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {pipelineStats && status === "processing" && (
        <PipelineDetail {...pipelineStats} />
      )}
    </div>
  );
}
