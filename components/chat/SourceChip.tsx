import { ExternalLink } from "lucide-react";

interface SourceChipProps {
  filename: string;
  page: number;
  section?: string;
  onClick?: () => void;
}

export default function SourceChip({ filename, page, section, onClick }: SourceChipProps) {
  return (
    <button 
      onClick={onClick}
      className="inline-flex items-center gap-1.5 px-2 py-1 rounded border border-sage-dim bg-panel-raised text-sage hover:bg-sage/10 transition-colors text-[11px] font-mono group cursor-default"
    >
      <span>{filename}</span>
      <span className="text-sage-dim">·</span>
      <span>p.{page}</span>
      {section && (
        <>
          <span className="text-sage-dim">—</span>
          <span className="truncate max-w-[120px]">{section}</span>
        </>
      )}
      <ExternalLink size={10} className="opacity-0 group-hover:opacity-100 transition-opacity ml-1" />
    </button>
  );
}
