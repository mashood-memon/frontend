import { FileText } from "lucide-react";

interface DocPillProps {
  filename: string;
}

export default function DocPill({ filename }: DocPillProps) {
  return (
    <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-panel border border-border rounded-md text-[11px] font-mono text-text-dim">
      <FileText size={12} className="text-text-faint" />
      <span className="truncate max-w-[150px]">{filename}</span>
    </div>
  );
}
